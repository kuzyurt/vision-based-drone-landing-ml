![The FE-1 carrier board, rendered from the KiCad project](media/pcb_render_iso.png)

# Flight electronics

Onboard hardware design for running the landing policy on the real drone, plus a
hardware-in-the-loop simulation plugged into the realistic simulator.

**Nothing here has been built or flown.** Parts are chosen, the circuit and PCB
are drawn and simulated, the firmware compiles and passes tests, and the policy
flies through the simulated hardware. Every number comes from a datasheet, the
existing drone model, or an explicit assumption.

## System overview

![Power and data paths](media/system_overview.png)

Compared to the [simulated X500 baseline](../px4-mujoco-drone-simulation/docs/hardware.md),
the airframe, D-80Pro camera, and LoRa radio stay the same. Three things change:

- **Orange Pi 5 replaces the Khadas Edge2.** Same RK3588S chip, but with native
  Ethernet for the camera, three free UARTs, and plain 5 V power—no USB adapters
  or USB-PD supply.
- **17 V boost for the camera.** The D-80Pro needs **14–53 V**, while a 4S
  Li-ion pack (16.8 V full) sags below 14 V under load long before it is empty
  ([simulation results](#simulation-results)).
- **One carrier board (FE-1 rev B)** combining power protection, both
  regulators, the radio module, and all connectors instead of loose modules.

| Link | Connection | Protocol |
|---|---|---|
| Camera video | GCU Ethernet → Orange Pi 5 RJ45 | RTSP 1080p, HW-decoded to 640 × 360 |
| Gimbal | UART4 ↔ GCU | ALLXF GCU V2.0.6, 50 Hz rate control |
| Autopilot | UART1 ↔ Pixhawk 6C TELEM2 | MAVLink 2, 921 600 baud |
| Boat radio | UART3 ↔ XIAO ESP32S3 | COBS + CRC-16, 921 600 baud |
| Boat link | SX1262 ↔ boat transmitter | LoRa 868 MHz, SF7, 125 kHz, 32-byte beacon |

## Circuit and PCB

![Schematic of the FE-1 carrier board](media/schematic.png)

[Schematic PDF](circuit/kicad/fe_carrier_schematic.pdf) · [BOM](circuit/kicad/fe_carrier_bom.csv) · [Circuit & PCB notes](docs/circuit.md)

| Block | Parts | Notes |
|---|---|---|
| Input | XT30, 10 A fuse, AOD4185 P-MOSFET, SMBJ16A | Reverse-polarity protection without diode drop; transient clamp |
| 5 V / 5 A | TPS54560B, 6.8 µH, B560C, 3 × 47 µF | TI 5 V / 5 A reference design |
| 17 V boost | TPS55340, 6.8 µH, B560C, 4 × 22 µF, LC filter | 3 V above camera min; 32 V rating handles battery spikes |
| Radio | XIAO ESP32S3 + Wio-SX1262, SS14 | Castellated mount; diode blocks USB back-feeding |
| Connectors | 2 × 13 header, JST-GH (TELEM2, GCU), XT30 | 100 Ω series resistors on all UART lines |

| Top | Bottom |
|---|---|
| ![Top](media/pcb_render_top.png) | ![Bottom](media/pcb_render_bottom.png) |

100 × 62 mm, 2 layers, zero ERC/DRC errors. Battery input sits on the left, 5 V
buck across the top, 17 V boost in the centre, radio bottom left, and
GCU/TELEM2/camera connectors on the right. The board matches the Orange Pi 5
footprint and flips 180° over it so a short ribbon cable folds through the
bottom notch. Pinout and routing details are in [docs/circuit.md](docs/circuit.md).

## Enclosure and wiring

![The case on the drone](media/frame_on_drone.png)

| Exploded | Lid off |
|---|---|
| ![Exploded view](media/frame_exploded.png) | ![Lid off](media/frame_open.png) |

| Stack assembled | Stack exploded |
|---|---|
| ![Stack assembled](media/stack_assembled.png) | ![Stack exploded](media/stack_exploded.png) |

The 46 mm stack is too tall for the X500's 28 mm deck gap, so a vented PETG box
(84 g) hangs from the payload rails behind the gimbal on four printed clamps. It
holds the Orange Pi 5 with a passive heatsink, the FE-1 carrier above it, and a
downward 868 MHz whip antenna.

| Top deck | Underside |
|---|---|
| ![Flight controller, battery and charge socket](media/drone_wiring_top.png) | ![Case, GCU and camera](media/drone_wiring_below.png) |

The rest of the airframe hardware—foam-damped Pixhawk 6C tray, mast-mounted M10
GPS/compass, four 20 A ESCs on bottom trays, PM06 distribution with an in-place
XT60 charge port, and a pylon mount for the camera GCU—is modelled alongside it
(~119 g of wiring and PETG mounts). These parts also appear in the realistic
game's operator view without changing the policy camera or flight physics. The policy may need to be finetuned with the new weight distribution. Print
files, fastener BOM, interactive 3D viewer, and harness routing are in
[docs/mechanical.md](docs/mechanical.md).

## Hardware simulation

Every 40 ms, the simulator passes ground-truth state into a standalone hardware
layer and gets back what the companion computer would actually observe and
command ([model details](docs/simulation.md)).

```mermaid
flowchart LR
    W[World: realistic simulator, MuJoCo, or a replay] -->|frame, PX4 state, gimbal, radio packet| H
    subgraph H[flight_electronics.simulation]
      P[Power: ngspice in lockstep] --- C[Camera: RTSP latency, compression, drops]
      C --- M[PX4 link: MAVLink 2 bytes]
      M --- G[GCU: private protocol bytes, limits]
      G --- R[LoRa channel + ESP32 firmware]
      R --- T[RK3588S compute timing]
    end
    H -->|late frame, telemetry, encoder angles, decoded beacon| A[Policy]
    A -->|6 commands| H
    H -->|what PX4 and the gimbal execute| W

```

### Simulation results

| Check | Result |
| --- | --- |
| 5 V buck | 5.00 V, ~9 mV ripple; 1.25 → 3.75 A step dips 136 mV (2.7%, TI target 4%) |
| 17 V boost | 17.2 V at 12 V empty pack, 22 mV ripple; 1 → 2 A step dips 0.52 V (3%) |
| Camera direct on battery | **Cuts out after 13.5 min with 61% charge left.** On the 17 V boost it runs the full flight. |
| 8 V / 50 µs battery spike | Boost input peaks at 27 V, below TPS55340's 32 V limit (rev A's 20 V TPS61288 would have failed). |
| 25 Hz loop on RK3588S | Fits with C++ marker kernel + NPU (~18 ms search, 22 ms track, 47 ms first lock; ~275 ms in Python). |

| 5 V buck | 17 V boost |
|---|---|
| ![5 V buck](media/sim_buck.png) | ![17 V boost](media/sim_boost.png) |

| Input spike | Decision latency |
|---|---|
| ![Input spike](media/sim_surge.png) | ![Decision latency](media/sim_timing.png) |

## Camera latency benchmark

The landing policy flown through the simulated hardware across all 20 benchmark
cases at **0.2 s camera latency** (240 ms average frame age).

|  | Fresh frames | 0.2 s camera latency |
| --- | --- | --- |
| **Score** | **79.9** | **45.2** |
| Landed | 18 / 20 | 11 / 20 |
| Landing | 100 | 50 |
| Wind | 100 | 100 |
| Waves | 50 | 50 |
| Acquisition | 100 | 70 |
| Combined | 50 | 0 |
| Speed | 73.9 | 27.2 |

* **Moving boat (1.5 m/s):** the boat moves 0.36 m between capture and action; both cases failed to lock on.
* **Far visual search:** 3 of 4 cases never confirmed the pad; 1 found it at 82 s and timed out.
* **Slower landings:** across the 10 cases that landed in both runs, median time grew from 58 s to 137 s.

The policy was trained on fresh frames and needs latency in training (or a
latency-compensated controller) before flying on real hardware. Full episode
breakdown in [docs/simulation.md](https://www.google.com/search?q=docs/simulation.md).

## Open points

1. **Battery transients:** measure ESC braking spikes on the real drone to confirm margin below 32 V.
2. **On-board timing:** benchmark the NPU (RKNN FP16) and C++ marker kernel on an Orange Pi 5.
3. **Bench checks:** verify GCU pinout/logic level, gimbal yaw sign, real RTSP latency, Orange Pi 5 power draw, and payload-rail diameter.
4. **Camera latency:** finetune the policy for 0.2 s delay ([benchmark](https://www.google.com/search?q=%23camera-latency-benchmark)).
5. **Thermals:** measure RK3588S temperature in the closed case (~65–70 °C estimated in flight at 8 W; static bench hovering will throttle).
6. **Physical fit:** verify PM06 pads, Pixhawk 6C port locations, and GCU dimensions before printing mounts and cutting cables.

## Running & repo layout

Requires Python 3.10+, `numpy`, `libngspice`, and a C++ compiler (Windows falls
back to a prebuilt radio DLL).

```powershell
python -m unittest flight_electronics.tests -v              # protocols, firmware, circuits, board
python -m flight_electronics.tools.make_figures             # simulations and plots
python -B tidewater-game/hardware_runner/run.py smoke       # byte paths + policy, no MuJoCo/PX4
python -B tidewater-game/hardware_runner/run.py run --name hw_try --case <case id>

```

| Path | Contents |
| --- | --- |
| `docs/` | [circuit](https://www.google.com/search?q=docs/circuit.md), [mechanical](https://www.google.com/search?q=docs/mechanical.md), [simulation](https://www.google.com/search?q=docs/simulation.md) |
| `hardware/` | Design values & sources, carrier board netlist |
| `circuit/kicad/` | KiCad 9 project, BOM, schematic PDF, board generator & router |
| `mechanical/` | CadQuery enclosure & wiring, STL prints, renders, 3D viewer |
| `firmware/esp32_radio_bridge/` | SX1262 LoRa bridge firmware (ESP-IDF + PC host build) |
| `companion/` | Orange Pi 5 camera, MAVLink, GCU, radio, and timing code |
| `simulation/` | ngspice circuits, device models, HIL runner |
| `tools/`, `tests/`, `media/` | Figure scripts, unit tests, renders and raw JSON data |

## Sources

* [Orange Pi 5 manual](https://cdn.shopify.com/s/files/1/0252/6615/9704/files/OrangePi_5_RK3588S_User_Manual_v0.7.pdf) · [ALLXF D-80Pro](https://allxf.com/product/d-80pro-40x-4k-spherical-gimbal-camera/) · [XIAO ESP32S3 + Wio-SX1262](https://wiki.seeedstudio.com/wio_sx1262_with_xiao_esp32s3_kit/)
* [TI TPS54560B](https://www.ti.com/lit/ds/symlink/tps54560b.pdf) · [TI TPS55340](https://www.ti.com/lit/gpn/tps55340) · [TI TPS61288](https://www.ti.com/lit/ds/symlink/tps61288.pdf) (rev A)
* [rk-bench RK3588 NPU](https://github.com/anguoyang/rk-bench) · [ncnn on small boards](https://github.com/nihui/ncnn-small-board)
* Drone CAD & model data: [suspicious link removed]



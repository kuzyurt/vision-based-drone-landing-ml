![The FE-1 carrier board, rendered from the KiCad project](media/pcb_render_iso.png)

# Flight electronics

The onboard electronics that would carry the landing policy onto the real drone,
and a simulation of them that the realistic simulator flies through.

**Nothing here has been built or flown.** The parts are chosen, the circuit is
drawn and simulated, the code compiles and passes its tests, and the policy runs
through the simulated hardware. Every value comes from a data sheet,
from the existing drone model, or is marked as an assumption in
`hardware/design.py`.

| | |
|---|---|
| Computer | **Orange Pi 5** (RK3588S, 46 g), replacing the Khadas Edge2 |
| Board | **FE-1 rev B**, 100 × 62 mm, 2 layers: protection, 5 V / 5 A, 17 V boost, radio, every connector |
| Radio | XIAO ESP32S3 + Wio-SX1262, LoRa 868 MHz, C++ firmware |
| Simulation | ngspice converters, the real firmware and protocol code, RK3588S timing; `tidewater-game/hardware_runner` flies it from the realistic game |

## The system

![Power and data paths](media/system_overview.png)

Against the [simulated X500 baseline](../px4-mujoco-drone-simulation/docs/hardware.md)
the airframe, camera and radio module stay as bought. Three things are new:

- **Orange Pi 5 instead of the Edge2.** Same RK3588S and speed, plus the Ethernet
  port the camera needs, three free UARTs and a 5 V input.
- **A 17 V supply for the camera.** The D-80Pro needs **14 to 53 V**, and a 4S
  pack is 16.8 V full and falls below 14 V under load (see
  [simulation results](#simulation-results)).
- **One carrier board** for the regulators, the radio and the connectors.

| Link | Wiring | Protocol |
|---|---|---|
| Camera video | GCU Ethernet → RJ45 | RTSP 1920 × 1080 sub-stream, hardware-decoded, scaled to 640 × 360 |
| Gimbal | UART4 ↔ GCU (J4) | ALLXF V2.0.6, 50 Hz head-lock |
| Autopilot | UART1 ↔ Pixhawk 6C TELEM2 (J5) | MAVLink 2, 921 600 baud |
| Boat | UART3 ↔ XIAO ↔ SX1262 ↔ transmitter | COBS + CRC-16 at 921 600 baud; LoRa SF7, 125 kHz, 72 ms on air |

## Circuit

![Schematic of the FE-1 carrier board](media/schematic.png)

[Schematic PDF](circuit/kicad/fe_carrier_schematic.pdf) · [BOM](circuit/kicad/fe_carrier_bom.csv) ·
`circuit/kicad/fe_carrier.kicad_pro` · Blocks, pinout and routing: [docs/circuit.md](docs/circuit.md)

The board carries the Orange Pi 5's outline with a notch, so the computer sits
underneath, turned by 180°, and a short ribbon reaches header J2. Protection, the
buck and the boost use TI's design values; every UART line has a 100 Ω series
resistor.

## PCB

| Top | Bottom |
|---|---|
| ![Top](media/pcb_render_top.png) | ![Bottom](media/pcb_render_bottom.png) |

Battery sits on the left, the buck across the top, the boost in the middle, the
connectors on the right. Routed by `circuit/kicad/router.py`
— a 0.1 mm grid A* router with 1.5 mm power traces and stitched ground planes —
with no DRC, ERC or airwire errors. Two warnings note only trimmed XT30
silkscreen at the board edge.

## Case

![The case on the drone](media/frame_on_drone.png)

| Exploded | Lid off |
|---|---|
| ![Exploded view](media/frame_exploded.png) | ![Lid off](media/frame_open.png) |

| Stack, assembled | Stack, exploded |
|---|---|
| ![Stack assembled](media/stack_assembled.png) | ![Stack exploded](media/stack_exploded.png) |

The 46 mm stack does not fit the X500's 28 mm plate gap (camera and gear take
that space), so a printed PETG box hangs from the payload rails behind
the camera on four clamps: the Orange Pi 5 on heat-set inserts, the carrier 18 mm
above it, a 35 × 35 × 10 mm heatsink in line with the side vents, and a downward
868 MHz whip 65 mm above the skids. Everything is clearance-checked in
`mechanical/out/frame_report.json`; print settings and `RAIL_D` are in
[docs/mechanical.md](docs/mechanical.md).

## Flight controller, power and wiring

| Top deck | Underside |
|---|---|
| ![Flight controller, battery and charge socket](media/drone_wiring_top.png) | ![Case, GCU and camera](media/drone_wiring_below.png) |

`mechanical/wiring.py` adds the foam-damped Pixhawk 6C tray, a mast-mounted M10
GPS/compass, four 20 A ESCs, the PM06 with XT60 charge and discharge harnesses
and a pylon-mounted GCU: 73 g of cable and 46 g of printed parts, every wire
checked in `mechanical/out/wiring_report.json`. They also appear in the realistic
game's operator view, with the policy camera and physics unchanged. Harness
detail: [docs/mechanical.md](docs/mechanical.md).

## Simulation

Every 40 ms a world hands it what exists — frame, autopilot estimate, gimbal
angles, radio packet — and receives what the companion computer would see and
what the autopilot and gimbal would execute. Models: [docs/simulation.md](docs/simulation.md).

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
|---|---|
| 5 V supply | 5.00 V, ~9 mV ripple; a 1.25 → 3.75 A step dips 136 mV (2.7 %; TI's target is 4 %) |
| 17 V supply | 17.2 V from an empty pack; a 1 → 2 A step dips 0.52 V, 3.5 A peak switch current (limit 5.25 A) |
| Camera on the battery | **Switches off at 13.5 min with 61 % charge left**; on the boost it runs the whole flight |
| 8 V / 50 µs spike | The boost input reaches 27 V, under the TPS55340's 32 V rating; rev A's 20 V part would have failed |
| 25 Hz on the RK3588S | ~18 ms searching, 22 ms tracking, 47 ms for the first registration (~275 ms in pure Python) |

![Camera supply over a full battery](media/sim_flight_power.png)

| 5 V buck | 17 V boost |
|---|---|
| ![5 V buck](media/sim_buck.png) | ![17 V boost](media/sim_boost.png) |

| Input spike | Decision latency |
|---|---|
| ![Input spike](media/sim_surge.png) | ![Decision latency](media/sim_timing.png) |

All numbers: [`media/simulation_results.json`](media/simulation_results.json).

## Camera latency benchmark

At **0.2 s camera latency** (images 240 ms old) across all 20 cases. These ran on
Linux via `tidewater-game/hardware_runner/linux_compat.py`: working data, not
benchmark evidence ([episodes](media/benchmark_camera_latency.json)).

| | Fresh images | Through the hardware |
|---|---|---|
| **Score** | **79.9** | **45.2** |
| Landed | 18 / 20 | 11 / 20 |
| Landing / Wind / Waves | 100 / 100 / 50 | 50 / 100 / 50 |
| Acquisition / Combined / Speed | 100 / 50 / 73.9 | 70 / 0 / 27.2 |

- **Moving boat (1.5 m/s):** it travels 0.36 m between a picture and its use;
  neither case locked on.
- **Far search:** 3 of 4 cases never confirmed the pad; one found it at 82 s and
  ran out of time.
- **Landings take longer:** across the 10 cases that landed both times, the
  median rose from 58 s to 137 s.

The policy was trained on fresh frames; it needs latency in training, or a
latency-compensated controller, before this hardware can fly it. Episode detail:
[docs/simulation.md](docs/simulation.md).

## Run it

Python 3.10+ with numpy, ngspice (`libngspice0` or `ngspice.dll`), and a C++
compiler (Windows falls back to `firmware/prebuilt/fe_radio_bridge.dll`).

```powershell
python -m unittest flight_electronics.tests -v          # protocols, firmware, circuits, board
python -m flight_electronics.tools.make_figures         # all simulations and figures
python -B tidewater-game/hardware_runner/run.py smoke   # policy and byte paths, no MuJoCo/PX4
python -B tidewater-game/hardware_runner/run.py run --name hw_try --case <case id>
```

KiCad generation, the CAD rebuilds, the 3D viewer and the ESP-IDF build are in
[docs/circuit.md](docs/circuit.md), [docs/mechanical.md](docs/mechanical.md) and
[docs/simulation.md](docs/simulation.md). Values: `hardware/`. Board: `circuit/`.
Case and wiring: `mechanical/`. Code: `companion/`, `firmware/`, `simulation/`.

## Open points

1. **Battery transients:** measure ESC braking spikes against the TPS55340's
   32 V rating.
2. **On-board timing:** benchmark the NPU (RKNN, FP16) and the C++ marker kernel,
   then replace the timing model.
3. **Bench checks:** GCU pinout and logic level, gimbal yaw sign, real sub-stream
   latency, Orange Pi 5 draw, payload-rail diameter.
4. **Camera latency:** train or compensate for 0.2 s
   ([benchmark](#camera-latency-benchmark)).
5. **Thermals:** measure the RK3588S in the closed case (65–70 °C at 8 W in
   flight is an estimate; a static bench throttles).
6. **Physical fit:** confirm the PM06 pads, 6C port positions and GCU size before
   printing mounts.

## Sources

- [Orange Pi 5 user manual](https://cdn.shopify.com/s/files/1/0252/6615/9704/files/OrangePi_5_RK3588S_User_Manual_v0.7.pdf): power, header, weight
- [ALLXF D-80Pro](https://allxf.com/product/d-80pro-40x-4k-spherical-gimbal-camera/): specification, GCU protocol
- [TI TPS54560B](https://www.ti.com/lit/ds/symlink/tps54560b.pdf), [TI TPS55340](https://www.ti.com/lit/gpn/tps55340), [TI TPS61288](https://www.ti.com/lit/ds/symlink/tps61288.pdf) (rev A)
- [Seeed XIAO ESP32S3 + Wio-SX1262](https://wiki.seeedstudio.com/wio_sx1262_with_xiao_esp32s3_kit/); [rk-bench](https://github.com/anguoyang/rk-bench) and [ncnn](https://github.com/nihui/ncnn-small-board) RK3588 measurements
- Drone, battery and CAD data: [`px4-mujoco-drone-simulation`](../px4-mujoco-drone-simulation/README.md); Orange Pi 5 STEP model; viewer with [three.js](https://threejs.org) r147

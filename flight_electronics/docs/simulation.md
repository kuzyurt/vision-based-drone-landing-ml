# Hardware simulation and latency results

The simulation is a library that knows nothing about a particular simulator. A
world hands it, every 40 ms, what really exists: the rendered camera frame, the
autopilot's estimate, the gimbal angles, a boat radio packet. It returns what
the companion computer would really see, and what the autopilot and the gimbal
really execute. Overview: [../README.md](../README.md).

## How each part is simulated

| Part | Model |
|---|---|
| Electrical | ngspice (the same SPICE engine KiCad uses). Cycle-by-cycle models of both converters; an averaged model of the whole aircraft supply solved in lockstep with the flight, every 40 ms. Brown-outs follow from the computed voltages. |
| ESP32 firmware | The firmware sources, compiled for the PC. A behavioral SX1262 answers the same SPI commands as the chip. |
| MAVLink, GCU | The companion code produces and parses the real bytes. The MAVLink encoder matches pymavlink byte for byte; the GCU code reproduces the example packets in the protocol document, CRC included. |
| Camera | 120 ms ± 15 ms network-camera latency (published figures for H.264 RTSP: 100–200 ms), JPEG-like compression, rare drops, and a 25 s reboot after a brown-out (an assumption). |
| Compute | RK3588S timing model. The network runs on the NPU, from published RK3588 measurements of a network with the same amount of computation; the control code's times were measured here and scaled to one Cortex-A76 core. To be replaced by measurements on the board. |

## Full results

| Question | Result |
|---|---|
| Is the 5 V supply clean? | 5.00 V, about 9 mV ripple; a 1.25 → 3.75 A step dips 136 mV (2.7 %). TI's targets: 25 mV and 4 %. |
| Does the camera supply hold? | 17.2 V from a 12 V (empty) pack, 22 mV ripple; a 1 → 2 A step dips 0.52 V (3 %). Soft start through the SS pin, 3.5 A peak switch current (limit 5.25 A). |
| Camera straight on the battery? | **It switches off after 13.5 minutes with 61 % charge left.** On the 17 V boost it stays on for the whole flight. |
| Battery-line spike, 8 V for 50 µs | The boost input reaches 27 V, below the TPS55340's 32 V rating. Rev A's TPS61288 (20 V absolute maximum) would have failed, which is why rev B changed the chip. |
| Does 25 Hz fit on the RK3588S? | Yes with the C++ marker kernel and the network on the NPU: about 18 ms while searching, 22 ms while tracking the pad, 47 ms for the first registration of the pad (one tick late). In pure Python the first registration takes about 275 ms. |

Figures, all written by `python -m flight_electronics.tools.make_figures`:

| Figure | File |
|---|---|
| Camera supply over a full battery | [`../media/sim_flight_power.png`](../media/sim_flight_power.png) |
| 5 V buck step response | [`../media/sim_buck.png`](../media/sim_buck.png) |
| 17 V boost step response | [`../media/sim_boost.png`](../media/sim_boost.png) |
| Battery input spike | [`../media/sim_surge.png`](../media/sim_surge.png) |
| Decision latency | [`../media/sim_timing.png`](../media/sim_timing.png) |

All numbers: [`../media/simulation_results.json`](../media/simulation_results.json).

## Camera latency benchmark

The final policy, flown through the simulated hardware with **0.2 s camera
latency** (images arrive 240 ms old on average), over all 20 benchmark cases and
scored like the final benchmark run.

These runs were made on Linux. The benchmark adapter is pinned to Windows;
`../../tidewater-game/hardware_runner/linux_compat.py` replaces only the
Windows-specific parts and records every deviation, so they are working data,
not benchmark evidence.

| | Final run, fresh images | Through the hardware, 0.2 s latency |
|---|---|---|
| **Score** | **79.9** | **45.2** |
| Landed | 18 / 20 | 11 / 20 |
| Landing | 100 | 50 |
| Wind | 100 | 100 |
| Waves | 50 | 50 |
| Acquisition | 100 | 70 |
| Combined | 50 | 0 |
| Speed | 73.9 | 27.2 |

Every case is in [`../media/benchmark_camera_latency.json`](../media/benchmark_camera_latency.json).
What the episode digests show:

- **Moving boat (1.5 m/s), both cases:** the pad stayed in the image the whole
  time, but the policy never locked on; the mission fell back after 69 s. At
  that speed the boat moves 0.36 m between a picture and its use.
- **Far visual search, 4 cases:** three ended without finding the pad (it was in
  the image about half the time at 45–100 m, never confirmed), one found it at
  82 s and ran out of time.
- **Near the deck:** in one far-radio case the drone came within 0.3 m of the pad
  and hovered there with the lock flickering until the time ran out.
- **Landings take longer:** in the 10 cases that landed both times, the median
  time grew from 58 s to 137 s, which costs most of the speed score.
- **Not repeatable at the edge:** an earlier single run of
  landing-landing-cruise-island-r0 with the same settings ended in a collision
  at 139.9 s; in this run it landed.

The policy was trained with fresh images. It needs latency in training, or a
latency-compensated controller, before this hardware can fly it.

## Running it

```powershell
python -B tidewater-game/hardware_runner/run.py run --name hw_try --case <case id>
python -B tidewater-game/hardware_runner/run.py run --name hw_late --case <case id> --state-of-charge 0.3 --variant camera_on_battery
python -B tidewater-game/hardware_runner/run.py smoke    # no MuJoCo/PX4: the policy and the byte paths only
```

These use the same Windows setup as `benchmark.harness.tidewater_run`. Every
episode gets a `hardware_summary.json` next to its `result.json`: latency, late
decisions, image age, battery and camera voltages, brown-outs and radio packets.
The adapter in `../../tidewater-game/hardware_runner/adapter.py` is the only
code that knows both sides.

## Firmware for the real board

The ESP32 firmware builds with ESP-IDF:

```bash
cd firmware/esp32_radio_bridge/platform/esp32 && idf.py set-target esp32s3 build flash
```

It has not been compiled for the ESP32 in this repository's environment.
`python -m flight_electronics.firmware.build_host` builds the same sources for
the PC and runs their unit tests.

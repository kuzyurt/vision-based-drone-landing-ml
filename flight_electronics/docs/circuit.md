# Carrier board: schematic, PCB and routing

The FE-1 rev B carrier board is 100 × 62 mm on two layers. It holds the battery
protection, the 5 V / 5 A supply for the Orange Pi 5, the 17 V supply for the
D-80Pro camera, the radio module and every connector. Overview:
[../README.md](../README.md).

## Blocks

| Block | Parts | Why |
|---|---|---|
| Input | XT30, 10 A fuse, AOD4185 P-MOSFET, SMBJ16A, 100 µF | Reverse-polarity protection without a diode drop; the TVS clamps line spikes |
| 5 V / 5 A | TPS54560B, 6.8 µH, B560C, 3 × 47 µF | The component values are TI's own 5 V / 5 A design example |
| 17 V | TPS55340, 6.8 µH, B560C, 4 × 22 µF, 1 µH + 100 µF input filter | Above a full pack (16.8 V) and 3 V above the camera minimum; the chip takes 32 V (34 V absolute), so battery-line spikes stay below its limit |
| Radio | XIAO ESP32S3 + Wio-SX1262 on castellated pads, SS14 | The diode stops the board feeding a USB host when the XIAO is plugged in |
| Connectors | 2 × 13 header (ribbon cable to the Orange Pi 5), JST-GH to TELEM2 and the GCU, XT30 to the camera | 100 Ω series resistors on every UART line |

## Pinout

The pin header follows the [Orange Pi 5 user manual](https://cdn.shopify.com/s/files/1/0252/6615/9704/files/OrangePi_5_RK3588S_User_Manual_v0.7.pdf),
section 3.16: 5 V on pins 2 and 4, UART1 on pins 3/5, UART4 on 16/18, UART3 on
19/21, all 3.3 V logic.

The board has the Orange Pi 5's outline and hole pattern with a notch at the
bottom edge. The computer sits underneath it, turned by 180°, so its 26-pin
header lies under the notch and a short ribbon cable reaches the carrier's
header J2.

## Placement

Battery input on the left, the 5 V buck along the top, the 17 V boost in the
middle, the radio bottom left, the GCU and TELEM2 connectors and the camera XT30
on the right.

## Routing

`../circuit/kicad/router.py` is a small grid router written for this board: A*
on both layers, a 0.1 mm grid, the design-rule clearances built in, rip-up and
narrower retries. Every bend costs extra, and each found path is pulled tight
into straight runs and 45° pieces, so tracks are few long straight segments —
about 250 in all, where an unsmoothed grid route needs over 1,300.

The boost's input net is routed first, then its sensitive nets (soft start,
frequency, feedback, compensation) are kept short.

- **Power tracks 1.5 mm wide.** Battery, 5 V, 17 V, both switch nodes and the
  boost input run 1.5 mm wide and only neck down to 0.3 mm for the last fraction
  of a millimetre onto the TPS55340's fine-pitch pins. The decoupling capacitors
  next to both regulators get their ground via first, right at the pad.
- **Ground.** Both layers carry a ground plane, stitched with vias; every plane
  island is either connected or removed.
- **Silkscreen.** Every reference and label is placed automatically where it
  touches no pad, no other text and no courtyard, and stays inside the board.

## Checks

The PCB matches the schematic exactly. No DRC errors and no unconnected pads;
no ERC errors. The two DRC warnings say only that the XT30 footprints differ
from the library copy: their silkscreen was trimmed where it hung over the board
edge.

The XT30s and the XIAO stack have no KiCad 3D models, so boxes stand in for them
in the KiCad renders. The case renders and the 3D viewer use detailed models of
them (`../mechanical/connectors.py`, `../mechanical/frame.py`).

## Rebuild

KiCad 9 is required. The generator writes the project, schematic, PCB, netlist,
BOM, ERC/DRC reports, the PDF and the renders:

```powershell
python3.12 -m flight_electronics.circuit.kicad.generate
```

Outputs sit in `../circuit/kicad/`: `fe_carrier.kicad_pro`, `.kicad_sch`,
`.kicad_pcb`, `.net`, `fe_carrier_bom.csv`, `erc.json`, `drc.json`,
`fe_carrier_schematic.pdf`, and the board-plot images in `../media/`.

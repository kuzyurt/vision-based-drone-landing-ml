# Case, mounting, wiring and the 3D viewer

Every printed part, the CAD clearance checks and the harness model. Overview:
[../README.md](../README.md).

## Orange Pi 5 model

The board outline, holes and connector positions come from a supplied STEP model
(`../mechanical/models/orange_pi_5.step`). Its ports are boxes there;
`../mechanical/connectors.py` replaces them with detailed models in the same
places — RJ45 with contacts and LEDs, stacked and vertical USB-A, USB-C, HDMI,
audio jack, microSD with a card, and pin headers.

## Enclosure

A printed box (106 × 68 × 46 mm; 67 g frame and 17 g lid in PETG) holds the
stack: the Orange Pi 5 on four bosses with heat-set inserts, the carrier 18 mm
above it on M2.5 standoffs, and a lid on 10 mm standoffs above the carrier. The
model is `../mechanical/frame.py` (CadQuery); print files are in
`../mechanical/out/`.

- **Cooling.** A 35 × 35 × 10 mm aluminium heatsink with a 0.5 mm thermal pad
  sits on the RK3588S and both RAM chips, 6.5 mm below the carrier. Its fins run
  across the case, in line with vent slots in both long walls; the base (the top
  side in flight) and the lid have vents too.
- **Lid.** Four M2.5 × 6 screws into the upper standoffs. A lip locates it, and
  tongues close the connector notches down to 1 mm above each plug. It leaves
  1.5 mm above the ribbon cable, which folds over the carrier's header J2
  through the notch to the Orange Pi's header.
- **Openings** for every connector that must be reached: Ethernet (the camera),
  USB, USB-C power, HDMI, audio, the microSD card and the power key on the
  Orange Pi side; the two XT30s, both JST-GH sockets and the XIAO's USB-C on the
  carrier side, and an SMA bulkhead for the LoRa antenna with a U.FL pigtail.
- **Antenna.** An 868 MHz quarter-wave whip (86 mm) on a right-angle SMA plug
  points straight down in flight, vertical like the boat's antenna. Its tip is
  65 mm above the bottom of the landing skids and clear of the propellers, the
  legs and the camera.

## Mounting on the X500

The stack is taller (46 mm) than the gap between the X500's plates (28 mm), and
the space under the centre of the bottom plate is taken by the gimbal camera and
the landing gear. The case therefore hangs from the X500's two payload rails
behind the camera, with four clamps of two printed halves each and 2 × M3 per
clamp. The kit's Intel-camera bracket sits on that part of the rails; this build
does not use it and it comes off.

Checked against the drone's CAD meshes: the nearest part (a rail holder) is
2.8 mm away, the arm screws 5.9 mm; the lid is 150 mm above the ground. The
antenna, the plugs and their cables are checked too: the nearest drone part (the
camera mount plate) is 5.8 mm away. The TELEM2 and GCU cables bend at the plug
and run along the wall; straight, the TELEM2 cable would hit the gimbal camera
17 mm behind the back wall.

The rails are 9.4 mm tubes in the CAD; measure them and set `RAIL_D` before
printing the clamps.

## Clearance report

`../mechanical/out/frame_report.json` records that no part, plug or cable
touches the frame or the lid (every port is checked with its plug, 12 mm in
front of the socket), that the ribbon and the antenna lead touch no part, and
that the tallest Orange Pi component is 2.2 mm below the carrier while the
tallest carrier component is 3.0 mm below the lid.

## Drone model

The renders, the viewer and the clearance check use the realistic game's
detailed drone model (`../../tidewater-game/app/public/landing`, with propellers
and the battery cradle), placed in the drone CAD frame by
`../mechanical/drone_model.py`. The Khadas Edge2 and the old XIAO ESP32S3 +
SX1262 that used to sit on the top plate are replaced. The gimbal camera is
shown in colour; the colours are an assumption, since no verified photographs of
the D-80Pro were found.

## Printing

| Print | Count | Notes |
|---|---|---|
| `../mechanical/out/frame.stl` | 1 | base down, no supports; PETG or ASA, 4 walls |
| `../mechanical/out/lid.stl` | 1 | plate down, no supports |
| `../mechanical/out/rail_clamp_half.stl` | 8 | flat side down |
| `../mechanical/out/fc_tray.stl` | 1 | plate down; four M3 heat-set inserts in the posts |
| `../mechanical/out/fc_lid.stl` | 1 | top face down |
| `../mechanical/out/charge_bracket.stl` | 1 | base down |
| `../mechanical/out/esc_tray_rear.stl`, `esc_tray_front.stl` | 1 each | base down |

Hardware: 4 × M2.5 heat-set insert, 4 × M2.5 male-female standoff 18 mm,
4 × M2.5 male-female standoff 10 mm, 4 × M2.5 × 6 button head screw, 8 × M3 × 18
socket head screw and nut, the 35 × 35 × 10 mm heatsink with a thermal pad, a
26-way ribbon cable of about 70 mm with two 2 × 13 IDC sockets, and an SMA
bulkhead with a 100 mm U.FL pigtail.

## Flight controller, GPS and power

The drone model had no flight controller, no ESCs and no wiring; the green board
between the plates is the Holybro PM06 power board (35 × 35 mm).
`../mechanical/wiring.py` adds them, in the drone's CAD frame:

- **Flight controller.** A Holybro Pixhawk 6C (84.8 × 44 × 12.4 mm, arrow
  forward) is clamped between two printed parts over the four free M3 holes on
  the top deck's right side (x = −33 / −6 mm, y = 143 / 168 mm). The tray stands
  on 4 mm bosses, screwed to the deck with four M3 × 12 screws, washers and
  nyloc nuts under the deck, and has four corner posts with M3 heat-set inserts.
  The lid, a 3 mm frame with a window over the board and open ends over the
  connectors, is held by four M3 × 8 screws in those inserts. The board sits
  between foam pads below and foam strips under the lid, so it is held without
  being hard-mounted. The 6C's port positions are approximate.
- **GPS / compass.** A Holybro M10-type module (50 mm puck) on the mast's tray,
  high above the frame so the compass is away from the battery and motor
  currents. Its 10-wire cable leaves the underside, runs down the mast held by
  three cable ties, and plugs into GPS1.
- **Power.** The battery leads leave through a cable gland in the cradle's side
  rail. The discharge leads (2 × 12 AWG) run down the front edge on two adhesive
  tie bases to an XT60 plug on the frame's XT60 under the bottom plate, which is
  wired with 14 AWG leads to the PM06's battery pads. The charge leads
  (2 × 16 AWG) go to an XT60 panel socket in a printed bracket on the deck's four
  free left-side holes; the socket faces outwards, is held by two M2.5 screws
  with nuts, and covers itself with a tethered dust cap. The pack charges in
  place; its BMS is inside it.

## ESCs and the camera

- **ESCs and motors.** Four 20 A ESCs lie in pairs on two printed trays, screwed
  with countersunk screws into the bottom plate's free holes and held by two
  cable ties each through slots in the tray. Each ESC's power leads and signal
  wire are soldered to its pads on the PM06 in the same order as on the ESC, so
  the leads do not cross. The phase wires run inside the carbon arm tubes.
- **Camera interface.** The D-80Pro's GCU (a separate box in the set; its size
  is assumed) sits on the rear face of the camera pylon, strapped through the
  pylon's two windows. Ethernet (tied under the rail holder), 17 V (XT30) and
  the control cable come from the FE-1 case; the gimbal lead goes round the end
  of the pylon to a connector on the damper head.
- **Data and power for the electronics.** TELEM2 runs from the carrier up the
  rear corner to the 6C. The 6C's power comes from the PM06's power connector,
  and its PWM outputs go to the PM06's PWM input. The two cables run together
  under the deck and up past its rear edge. The carrier's battery input is
  soldered to the PM06's battery pads.
- **Fasteners.** Every screw goes through its part and ends in a nut or an
  insert: tray, bracket and battery-cradle screws in nyloc nuts under the deck,
  ESC-tray screws in nuts under the bottom plate.

## Wiring report

`../mechanical/out/wiring_report.json` is tested: every wire ends on its
terminal (plug back, solder pad, solder cup, cable gland or motor) and leaves it
in the terminal's direction. No cable touches the drone, the case, a new part or
another cable, apart from the last millimetres at a connector or inside an arm
tube. Every cable keeps out of the propeller discs, and no bend is tighter than
the cable's own diameter. Every new part clears the drone, except where it rests
on it.

Weight: about 73 g of cable, 16 cable ties and 46 g of printed PETG parts.

## 3D viewer

`../mechanical/viewer/` is a browser page (three.js r147) of the whole assembly:
the case on the drone with the flight controller and wiring, the case with its
parts, or the parts alone. Every part can be hidden, isolated, cut and exploded
with its own factor and direction, edges can be drawn, and views can be saved.
The drone is shown at full detail.

`python -m flight_electronics.mechanical.assembly` writes the models
(`stack.glb`, `drone.glb`, `parts.json`, meshopt-compressed when `gltfpack` is
installed); serve the folder with `python -m http.server` and open `index.html`.

## Rebuild

```powershell
python -m flight_electronics.mechanical.frame      # case, lid, clamps, fit and clearance report (CadQuery)
python -m flight_electronics.mechanical.render     # case renders (trimesh, pyrender)
python -m flight_electronics.mechanical.wiring     # flight controller, power parts, cables, clearance report
python -m flight_electronics.mechanical.assembly   # models for the 3D viewer
python tidewater-game/app/tools/flight_electronics_parts.py   # the same parts in the realistic game's operator view
```

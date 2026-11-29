"""Draw media/simulation_loop.svg (+ .png): how a world, the hardware
simulation and the policy exchange frames, state and commands.
"""
from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

MEDIA = Path(__file__).resolve().parents[1] / 'media'
BLUE, ORANGE = '#257de0', '#f47230'
INK, MUTED, BOX, BORDER, NEW = '#191919', '#666666', '#f7f7f7', '#b8b8b8', '#fff6e0'

WIDTH, HEIGHT = 1000, 470
WORLD = (30, 150, 210, 110)
HARDWARE = (380, 55, 340, 300)
POLICY = (850, 150, 120, 110)
TILES = (  # (x, y, title, subtitle)
    (395, 109, 'Power', 'ngspice lockstep'),
    (555, 109, 'Camera', 'RTSP latency &amp; drops'),
    (395, 185, 'PX4 link', 'MAVLink 2'),
    (555, 185, 'GCU', 'private protocol'),
    (395, 261, 'Radio', 'LoRa + ESP32 firmware'),
    (555, 261, 'Compute', 'RK3588S timing'),
)
TILE_W, TILE_H = 150, 64


def box(x, y, w, h, fill):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{fill}" '
            f'stroke="{BORDER}" stroke-width="1.5"/>')


def text(x, y, value, size, color=INK, weight=None, anchor=None):
    extra = f' font-weight="{weight}"' if weight else ''
    extra += f' text-anchor="{anchor}"' if anchor else ''
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}"{extra}>{value}</text>'


def arrow(x1, y1, x2, y2, color):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="2.2" '
            f'marker-end="url(#a{color[1:]})"/>')


def svg():
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT}" '
             f'width="{WIDTH}" height="{HEIGHT}" font-family="Inter, Helvetica, Arial, sans-serif">',
             f'<rect width="{WIDTH}" height="{HEIGHT}" fill="white"/>', '<defs>']
    for color in (BLUE, ORANGE):
        parts.append(f'<marker id="a{color[1:]}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" '
                     f'markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="{color}"/></marker>')
    parts.append('</defs>')

    x, y, w, h = WORLD
    parts.append(box(x, y, w, h, BOX))
    parts.append(text(x + 14, y + 40, 'World', 16, weight='700'))
    parts.append(text(x + 14, y + 62, 'Realistic simulator,', 12, MUTED))
    parts.append(text(x + 14, y + 80, 'MuJoCo, or replay', 12, MUTED))

    x, y, w, h = HARDWARE
    parts.append(box(x, y, w, h, NEW))
    parts.append(text(x + 16, y + 28, 'Hardware simulation', 15, weight='700'))
    for tx, ty, title, sub in TILES:
        parts.append(f'<rect x="{tx}" y="{ty}" width="{TILE_W}" height="{TILE_H}" rx="6" fill="white" '
                     f'stroke="{BORDER}"/>')
        parts.append(text(tx + 10, ty + 25, title, 12.5, weight='600'))
        parts.append(text(tx + 10, ty + 44, sub, 10.5, MUTED))

    x, y, w, h = POLICY
    parts.append(box(x, y, w, h, BOX))
    parts.append(text(x + 16, y + 61, 'Policy', 16, weight='700'))

    parts.append(arrow(240, 175, 380, 175, BLUE))
    parts.append(arrow(380, 235, 240, 235, ORANGE))
    parts.append(arrow(720, 175, 850, 175, BLUE))
    parts.append(arrow(850, 235, 720, 235, ORANGE))

    for value, baseline in (('frame, PX4 state,', 148), ('gimbal, radio', 161)):
        parts.append(text(310, baseline, value, 12, anchor='middle'))
    for value, baseline in (('executed PX4 &amp;', 254), ('gimbal commands', 267)):
        parts.append(text(310, baseline, value, 12, anchor='middle'))
    for value, baseline in (('delayed frame,', 125), ('telemetry, angles,', 138), ('beacon', 151)):
        parts.append(text(785, baseline, value, 12, anchor='middle'))
    parts.append(text(785, 254, '6 commands', 12, anchor='middle'))

    parts.append(f'<line x1="30" y1="415" x2="70" y2="415" stroke="{BLUE}" stroke-width="3"/>')
    parts.append(text(78, 420, 'state and data', 13))
    parts.append(f'<line x1="230" y1="415" x2="270" y2="415" stroke="{ORANGE}" stroke-width="3"/>')
    parts.append(text(278, 420, 'commands', 13))

    parts.append('</svg>')
    return '\n'.join(parts)


def main():
    MEDIA.mkdir(exist_ok=True)
    path = MEDIA / 'simulation_loop.svg'
    path.write_text(svg(), encoding='utf-8')
    if shutil.which('rsvg-convert'):
        subprocess.run(['rsvg-convert', '-w', '2000', str(path), '-o', str(MEDIA / 'simulation_loop.png')], check=True)


if __name__ == '__main__':
    main()

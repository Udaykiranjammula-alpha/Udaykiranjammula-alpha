"""Render a dated 90-day contribution chart from the existing public calendar."""
from datetime import date, timedelta
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]


def render(days):
    counts = {date.fromisoformat(d['date']): d['count'] for d in days}
    end = max(counts)
    start = end - timedelta(days=89)
    dates = [start + timedelta(days=i) for i in range(90)]
    values = [counts[d] for d in dates]
    if any(type(x) is not int or x < 0 for x in values):
        raise ValueError('Invalid contribution count')
    peak = max(values)
    rays = []
    for i, (day, value) in enumerate(zip(dates, values)):
        height = 5 + 103 * value / max(peak, 1)
        color = '#ff362c' if value == peak and peak else '#fffaf7' if value else '#666'
        rays.append(f'<path transform="rotate({4*i})" d="M0 -135v-{height:.1f}" stroke="{color}" stroke-width="5"><title>{day}: {value}</title></path>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="960" height="576" viewBox="0 0 960 576">
<title>{sum(values)} contributions in 90 days ending {end}</title>
<desc>Each ray represents one day, clockwise from the top. Longer rays indicate more contributions. Peak {peak}.</desc>
<style>@media(prefers-reduced-motion:no-preference){{.marker{{animation:turn 30s linear infinite}}}}@keyframes turn{{to{{transform:rotate(360deg)}}}}</style>
<defs><radialGradient id="sun" cx="30%" cy="24%" r="82%"><stop stop-color="#ff563f"/><stop offset=".55" stop-color="#fa180b"/><stop offset="1" stop-color="#730000"/></radialGradient></defs>
<rect width="960" height="576" fill="#030303"/>
<g transform="translate(262 285)">
<circle r="219" fill="none" stroke="#343434" stroke-dasharray="2 7"/>
<circle r="177" fill="none" stroke="#262626"/>
{''.join(rays)}
<circle r="103" fill="url(#sun)"/><circle cx="23" cy="-13" r="81" fill="#070707"/>
<circle r="120" fill="none" stroke="#818181"/>
<g class="marker"><circle cy="-120" r="7" fill="white"/></g></g>
<g fill="white" font-family="monospace" font-size="29">
<text x="532" y="85" fill="#ff5449">90 DAYS / GITHUB</text>
<text x="525" y="219" font-family="Georgia,serif" font-size="{110 if sum(values)<10000 else 84}">{sum(values):,}</text>
<text x="532" y="268">CONTRIBUTIONS</text>
<path d="M532 308H915" stroke="#666"/>
<text x="532" y="375">{sum(v>0 for v in values)} ACTIVE DAYS</text>
<text x="532" y="431">{peak} DAILY PEAK</text>
<text x="532" y="511" fill="#cacaca" font-size="26">{start:%d %b} – {end:%d %b %Y}</text>
</g></svg>"""


if __name__ == '__main__':
    data = json.loads((ROOT / 'data/contributions.json').read_text())
    (ROOT / 'assets/orbit.svg').write_text(render(data['days']) + '\n', encoding='utf-8')

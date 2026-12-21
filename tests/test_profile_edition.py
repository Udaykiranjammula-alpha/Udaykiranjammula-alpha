"""Run with python3 tests/test_profile_edition.py from any working directory."""
from pathlib import Path
import re
import unittest
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
MAIN = (ROOT / 'README.md').read_text(encoding='utf-8')
NOTES = (ROOT / 'NOTES.md').read_text(encoding='utf-8')
CARDS = re.findall(r'<img\b[^>]*>', MAIN)
LINK = r'https://github\.com/Udaykiranjammula-alpha/([\w.-]+)'


class ProfileEdition(unittest.TestCase):
    def test_text_access(self):
        intro = MAIN.split('<a href=', 1)[0]
        self.assertIn('/blob/main/NOTES.md)', intro)
        self.assertIn('](mailto:', intro)
        self.assertNotRegex(NOTES, r'!\[|<img')
        self.assertIn('# Jammula Uday Kiran', NOTES)
        self.assertIn('](mailto:', NOTES)
        for anchor in re.findall(r'\]\(#([^)]*)\)', NOTES):
            self.assertIn('## ' + anchor.replace('-', ' '), NOTES.lower())

    def test_every_project_has_a_text_link(self):
        artwork = set(re.findall('<a href="' + LINK, MAIN))
        self.assertGreaterEqual(len(artwork), 11)
        self.assertFalse(artwork - set(re.findall(LINK, NOTES)))

    def test_calendar(self):
        import json
        import runpy
        render = runpy.run_path(str(ROOT / 'scripts/render_orbit.py'))['render']
        days = json.loads((ROOT / 'data/contributions.json').read_text())['days']
        output = render(days)
        self.assertEqual(output.strip(), (ROOT / 'assets/orbit.svg').read_text().strip())
        self.assertEqual(output.count('<path transform="rotate('), 90)
        empty = render([dict(d, count=0) for d in days])
        self.assertIn('0 ACTIVE DAYS', empty)
        ElementTree.fromstring(empty)

    def test_heatmap(self):
        import runpy
        import json
        build = runpy.run_path(str(ROOT / 'scripts/activity.py'))['build']
        data = json.loads((ROOT / 'data/contributions.json').read_text())
        chart, report = build(data)
        self.assertEqual(chart, (ROOT / 'assets/activity.svg').read_text())
        self.assertEqual(report, (ROOT / 'ACTIVITY.md').read_text())
        self.assertEqual(chart.count('<title>'), 366)
        self.assertIn('](assets/activity.svg)', MAIN)
        days = data['days'][-365:]
        for value in [0, 1]:
            chart, report = build(dict(data, days=[dict(d, count=value) for d in days]))
            self.assertIn(f'**{365 * value} contributions**', report)
            self.assertIn(f'**{365 * value} active days**', report)
            self.assertIn(f'**{365 * value} days**', report)
        with self.assertRaises(ValueError):
            build(dict(data, days=days[:-1]))
        with self.assertRaises(ValueError):
            build(dict(data, days=days[:-1]+[days[-2]]))

    def test_artwork(self):
        self.assertEqual(len(CARDS), 14)
        total = 0
        for card in CARDS:
            with self.subTest(card=card):
                self.assertRegex(card, r'alt="[^"]+"')
                self.assertIn('width="100%"', card)
                name = re.search(r'src="(edition/[a-z0-9-]+\.webp)"', card)[1]
                raw = (ROOT / name).read_bytes()
                total += len(raw)
                self.assertEqual(raw[:4], b'RIFF')
                self.assertEqual(raw[8:12], b'WEBP')
                self.assertEqual(int.from_bytes(raw[4:8], 'little') + 8, len(raw))
        footer = ROOT / 'assets/horizon.svg'
        self.assertIn('](assets/horizon.svg)', MAIN)
        for name in ['race', 'flow', 'bytes', 'orbit']:
            asset = ROOT / 'assets' / (name + '.svg')
            self.assertIn(f'](assets/{name}.svg)', MAIN)
            self.assertIn('prefers-reduced-motion', asset.read_text())
            ElementTree.parse(asset)
            total += asset.stat().st_size
        self.assertEqual(MAIN.count('<details>'), 3)
        self.assertEqual(MAIN.count('</details>'), 3)
        ElementTree.parse(footer)
        self.assertLess(total + footer.stat().st_size + (ROOT / "assets/activity.svg").stat().st_size, 1024 * 1024)


if __name__ == '__main__':
    unittest.main()

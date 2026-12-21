"""Run with python3 tests/test_profile_edition.py from any working directory."""
from pathlib import Path
import re
import unittest
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
MAIN = (ROOT / 'README.md').read_text(encoding='utf-8')
NOTES = (ROOT / 'NOTES.md').read_text(encoding='utf-8')
EXHIBIT = (ROOT / 'EXHIBIT.md').read_text(encoding='utf-8')
CARDS = re.findall(r'<img\b[^>]*>', EXHIBIT)
LINK = r'https://github\.com/Udaykiranjammula-alpha/([\w.-]+)'


class ProfileEdition(unittest.TestCase):
    def test_text_access(self):
        intro = MAIN
        self.assertIn('/blob/main/NOTES.md)', intro)
        self.assertIn('](mailto:', intro)
        self.assertNotRegex(NOTES, r'!\[|<img')
        self.assertIn('# Jammula Uday Kiran', NOTES)
        self.assertIn('](mailto:', NOTES)
        for anchor in re.findall(r'\]\(#([^)]*)\)', NOTES):
            self.assertIn('## ' + anchor.replace('-', ' '), NOTES.lower())

    def test_every_project_has_a_text_link(self):
        artwork = set(re.findall('<a href="' + LINK, EXHIBIT))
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
        self.assertIn('/mobile/activity.png?', MAIN)
        self.assertIn(runpy.run_path(str(ROOT / 'scripts/activity.py'))['mobile_summary'](data), MAIN)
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

    def test_mobile_profile_without_images(self):
        text = re.sub(r'!\[[^]]*\]\([^)]+\)', '', MAIN)
        self.assertNotIn('<details', text)
        self.assertNotIn('<img', text)
        for filename in ['portrait.jpg', 'activity.png', 'orbit.png']:
            self.assertIn('/blob/main/mobile/' + filename, text)
        self.assertEqual(len(re.findall(r'`[·░▒▓█]{7}`', text)), 4)
        for item in ['# Jammula Uday Kiran', 'contributions**', 'Longest streak', 'Last four weeks',
                     '22 µs', '3,754 µs', 'Redmi 7A', 'FileDNA', 'Lens of Uday', 'mailto:']:
            self.assertIn(item, text)
        self.assertGreaterEqual(len(set(re.findall(LINK, text))), 12)

    def test_direct_images(self):
        urls = re.findall(r'!\[[^]]+\]\(([^)]+)\)', MAIN)
        self.assertEqual(len(urls), 25)
        urls = [url for url in urls if '/motion/' not in url]
        self.assertEqual(len(urls), 11)
        banners = {'sentinel.gif', 'sorzor.gif', 'music.gif', 'ai.gif', 'amaravati.gif'}
        import runpy, json
        data = json.loads((ROOT / "data/contributions.json").read_text())
        orbit = runpy.run_path(str(ROOT / "scripts/activity.py"))["orbit_name"](data)
        covers = {"chips.gif", "phone.gif", "files.gif", orbit}
        self.assertTrue(covers <= {url.split("/")[-1] for url in urls})
        cover_bytes = 0
        self.assertTrue(banners <= {url.split('/')[-1] for url in urls})
        total = art_bytes = 0
        for url in urls:
            prefix = 'https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/'
            self.assertTrue(url.startswith(prefix))
            name = url[len(prefix):].split('?')[0]
            if name in covers:
                raw = (ROOT / "mobile" / name).read_bytes()
                self.assertTrue(raw.startswith(b"GIF89a"))
                self.assertIn(b"NETSCAPE2.0", raw)
                self.assertEqual(int.from_bytes(raw[6:8], "little"), 720)
                self.assertGreaterEqual(raw.count(bytes.fromhex("21f904")), 150)
                cover_bytes += len(raw)
                continue
            self.assertRegex(name, r'^[a-z]+\.(jpg|png|gif)$')
            raw = (ROOT / 'mobile' / name).read_bytes()
            if name in banners:
                self.assertTrue(raw.startswith(b'GIF89a'))
                self.assertIn(b'NETSCAPE2.0', raw)
                self.assertEqual(int.from_bytes(raw[6:8], 'little'), 720)
                self.assertGreaterEqual(raw.count(bytes.fromhex('21f904')), 135)
                art_bytes += len(raw)
            else:
                self.assertTrue(raw.startswith(bytes.fromhex('89504e470d0a1a0a' if name.endswith('.png') else 'ffd8ff')))
                total += len(raw)
        self.assertLess(cover_bytes, 6300000)
        self.assertLess(art_bytes, 7000000)
        self.assertLess(total, 1200000)

    def test_zor(self):
        for item in ['## ZOR', 'ZOR-SENTINEL', '/sorzor)', 'ZOR Music', 'ZOR AI', 'ZOR Amaravati']:
            self.assertIn(item, MAIN)
        self.assertNotRegex(MAIN, r'(?i)github.com/Udaykiranjammula-alpha/(zor-music|zor-ai-v2)')

    def test_profile_opening(self):
        import json
        import runpy
        data = json.loads((ROOT / 'data/contributions.json').read_text())
        headline = runpy.run_path(str(ROOT / 'scripts/activity.py'))['headline']
        intro = MAIN.split('## ZOR')[0]
        self.assertIn('/motion/signature.gif)', intro)
        self.assertIn('/mobile/cover.jpg)', MAIN)
        self.assertIn('/motion/signal.mp4)', intro)
        self.assertIn(headline(data), intro)
        self.assertIn('170 local runs', intro)
        self.assertIn('/motion/weeks.gif?', intro)
        for option in ('faster-worker', 'wait-loop', 'batch-size'):
            self.assertIn('NOTES.md#' + option, intro)
        sample = dict(data, days=[dict(d, count=2) for d in data['days']])
        self.assertIn('730 contributions', headline(sample))
        self.assertIn('14 in the last 7 days', headline(sample))
        self.assertIn('7/7 days active', headline(sample))

    def test_gallery(self):
        gallery = (ROOT / 'ZOR.md').read_text(encoding='utf-8')
        self.assertIn('/blob/main/ZOR.md)', MAIN)
        for project in ['sentinel', 'sorzor', 'music', 'ai', 'amaravati']:
            path = 'mobile/' + project + '.jpg'
            self.assertEqual(gallery.count('](' + path + ')'), 1)
            self.assertIn(f'](mobile/{project}.gif)', gallery)
            self.assertTrue((ROOT / path).is_file())
        self.assertNotIn('cdn.jsdelivr.net', gallery)

    def test_reading_paths(self):
        for anchor in re.findall(r'\]\(#([^)]+)\)', MAIN):
            self.assertRegex(MAIN.lower(), r'(?m)^#{1,3} ' + re.escape(anchor.replace('-', ' ')) + r'$')
        for anchor in re.findall(r'NOTES.md#([^)]+)', MAIN):
            self.assertIn('## ' + anchor.replace('-', ' '), NOTES.lower())
        self.assertIn('simulated readings', NOTES)
        self.assertIn('simulated cpu', MAIN.lower())

    def test_motion(self):
        import runpy
        import json
        data = json.loads((ROOT / 'data/contributions.json').read_text())
        pulse = runpy.run_path(str(ROOT / 'scripts/activity.py'))['pulse']
        self.assertIn(pulse(data), MAIN)
        self.assertIn('**84 contributions**', pulse(dict(data, days=[dict(d, count=1) for d in data['days']])))
        for name in ('weeks', 'phone', 'radio', 'header', 'sentinel', 'wake', 'vinyl', 'arena', 'curb', 'dial', 'lab', 'dusk'):
            self.assertIn('@main/motion/' + name + '.gif', MAIN)
            raw = (ROOT / 'motion' / (name + '.gif')).read_bytes()
            self.assertTrue(raw.startswith(b'GIF89a'))
            self.assertIn(b'NETSCAPE2.0', raw)
            self.assertGreaterEqual(raw.count(bytes.fromhex('21f904')), 150)
            self.assertLess(len(raw), 512000)

    def test_film(self):
        for name, budget in [('kinetic', 1400000), ('zor', 512000), ('signature', 700000), ('resonance', 3300000), ('avenue', 1500000)]:
            raw = (ROOT / 'motion' / (name + '.gif')).read_bytes()
            self.assertLess(len(raw), budget)
            self.assertTrue(raw.startswith(b'GIF89a'))
            self.assertIn(b'NETSCAPE2.0', raw)
            self.assertGreaterEqual(raw.count(bytes.fromhex('21f904')), 150)
        movie = (ROOT / 'motion/signal.mp4').read_bytes()
        self.assertEqual(movie[4:8], b'ftyp')
        self.assertLess(movie.index(b'moov'), movie.index(b'mdat'))
        self.assertIn(b'avc1', movie)
        self.assertIn(b'mp4a', movie)

    def test_four_forms(self):
        self.assertIn('@main/motion/forms.mp4)', MAIN)
        self.assertIn('@main/motion/kinetic.gif)', MAIN)
        film = (ROOT / 'motion/forms.mp4').read_bytes()
        self.assertLess(len(film), 7000000)
        self.assertEqual(film[4:8], b'ftyp')
        self.assertLess(film.index(b'moov'), film.index(b'mdat'))
        self.assertIn(b'avc1', film)
        self.assertIn(b'mp4a', film)
        for second in (0, 6, 12, 18):
            self.assertIn(f'forms.mp4#t={second})', (ROOT / 'MOTION.md').read_text())

    def test_studio(self):
        gallery = (ROOT / 'ZOR.md').read_text()
        self.assertIn('## Motion index', gallery)
        size = 0
        for name in ['sentinel', 'wake', 'vinyl', 'arena', 'curb']:
            path = f'motion/{name}.gif'
            self.assertIn(f']({path})', gallery)
            self.assertEqual(MAIN.count(f'@main/{path}'), 1)
            size += (ROOT / path).stat().st_size
        self.assertLess(size, 1100000)

    def test_motion_gallery(self):
        page = (ROOT / 'MOTION.md').read_text()
        films = re.findall(r'@main/(motion/[a-z]+\.gif)', MAIN)
        self.assertEqual(len(set(films)), 14)
        self.assertEqual(set(re.findall(r'\((motion/[a-z]+\.gif)\)', page)), set(films) | {'motion/zor.gif', 'motion/reel.gif', 'motion/avenue.gif', 'motion/resonance.gif'})
        self.assertIn('/blob/main/MOTION.md)', MAIN)
        self.assertLess(sum((ROOT / f).stat().st_size for f in films if f not in ('motion/signature.gif', 'motion/kinetic.gif')), 3500000)
        reel = (ROOT / 'motion/reel.gif').read_bytes()
        self.assertTrue(reel.startswith(b'GIF89a'))
        self.assertGreaterEqual(reel.count(bytes.fromhex('21f904')), 150)
        for dest in re.findall(r'\]\(([^)]+)\)', page):
            if dest.startswith('https://'):
                continue
            filename, _, anchor = dest.partition('#')
            path = ROOT / filename
            self.assertTrue(path.is_file(), filename)
            if anchor:
                self.assertIn('## ' + anchor.replace('-', ' '), path.read_text().lower())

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
        self.assertIn('](assets/horizon.svg)', EXHIBIT)
        for name in ['race', 'flow', 'bytes', 'orbit']:
            asset = ROOT / 'assets' / (name + '.svg')
            self.assertIn(f'](assets/{name}.svg)', EXHIBIT)
            self.assertIn('prefers-reduced-motion', asset.read_text())
            ElementTree.parse(asset)
            total += asset.stat().st_size
        self.assertEqual(EXHIBIT.count('<details>'), 3)
        self.assertEqual(EXHIBIT.count('</details>'), 3)
        ElementTree.parse(footer)
        self.assertLess(total + footer.stat().st_size + (ROOT / "assets/activity.svg").stat().st_size, 1024 * 1024)


if __name__ == '__main__':
    unittest.main()

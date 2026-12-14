"""Manifest hashing and published JSON schema checks. No network, no writes to data/."""

import json
import os
import sys
import tempfile
import unittest
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))

import generate_manifest as gm  # noqa: E402

from net_guard import NoNetworkMixin  # noqa: E402

DATA = ROOT / 'data'


def load(name):
    return json.loads((DATA / name).read_text(encoding='utf-8'))


class ManifestTests(NoNetworkMixin, unittest.TestCase):
    def test_compute_file_entry_hash_size_and_counts(self):
        with tempfile.TemporaryDirectory() as tmp:
            listing = os.path.join(tmp, 'list.json')
            Path(listing).write_text('["a","b"]', encoding='utf-8')
            entry = gm.compute_file_entry(listing)
            self.assertEqual(entry['count'], 2)
            self.assertEqual(entry['size'], len(Path(listing).read_bytes()))
            self.assertEqual(len(entry['hash']), 16)

            named = os.path.join(tmp, 'styles.json')
            Path(named).write_text('{"byName":{"甲":1,"乙":2},"byNo":{}}', encoding='utf-8')
            self.assertEqual(gm.compute_file_entry(named)['count'], 2)

            plain = os.path.join(tmp, 'plain.json')
            Path(plain).write_text('{"a":1,"b":2,"c":3}', encoding='utf-8')
            self.assertEqual(gm.compute_file_entry(plain)['count'], 3)

            broken = os.path.join(tmp, 'broken.json')
            Path(broken).write_bytes(b'not-json')
            broken_entry = gm.compute_file_entry(broken)
            self.assertEqual(broken_entry['count'], 0)
            self.assertEqual(broken_entry['size'], 8)

    def test_generate_manifest_is_stable_until_bytes_change(self):
        original_data = gm.DATA_DIR
        original_path = gm.MANIFEST_PATH
        try:
            with tempfile.TemporaryDirectory() as tmp:
                gm.DATA_DIR = tmp
                gm.MANIFEST_PATH = os.path.join(tmp, 'manifest.json')
                for name in gm.TARGET_FILES:
                    Path(tmp, name).write_text('[]', encoding='utf-8')
                first = gm.generate_manifest()
                Path(gm.MANIFEST_PATH).write_text(
                    json.dumps({**first, 'updatedAt': '2000-01-01T00:00:00Z'}, ensure_ascii=False, indent=2) + '\n',
                    encoding='utf-8',
                )
                second = gm.generate_manifest()
                self.assertEqual(second['manifestHash'], first['manifestHash'])
                self.assertEqual(second['updatedAt'], '2000-01-01T00:00:00Z')
                self.assertEqual(second['version'], 1)
                Path(tmp, 'news.json').write_text('[{}]', encoding='utf-8')
                third = gm.generate_manifest()
                self.assertNotEqual(third['manifestHash'], first['manifestHash'])
                self.assertNotEqual(third['updatedAt'], '2000-01-01T00:00:00Z')
                datetime.strptime(third['updatedAt'], '%Y-%m-%dT%H:%M:%SZ')
        finally:
            gm.DATA_DIR = original_data
            gm.MANIFEST_PATH = original_path

    def test_published_manifest_matches_data_files(self):
        manifest = load('manifest.json')
        self.assertEqual(manifest['version'], 1)
        self.assertEqual(set(manifest['files']), set(gm.TARGET_FILES))
        for name, meta in manifest['files'].items():
            entry = gm.compute_file_entry(str(DATA / name))
            self.assertEqual(entry, {'hash': meta['hash'], 'size': meta['size'], 'count': meta['count']}, name)


class SchemaTests(NoNetworkMixin, unittest.TestCase):
    def test_news_schema(self):
        news = load('news.json')
        self.assertIsInstance(news, list)
        self.assertGreaterEqual(len(news), 1)
        ids = []
        required = ['id', 'url', 'date', 'category', 'title', 'title_en', 'debut_pokemon', 'sections']
        for item in news:
            for key in required:
                self.assertIn(key, item)
            ids.append(item['id'])
            self.assertRegex(item['date'], r'^\d{4}-\d{2}-\d{2}$')
            self.assertTrue(item['url'].startswith('https://www.pokemonsleep.net/'))
            self.assertNotRegex(item['title_en'], r'[\u4e00-\u9fff]')
            self.assertIn(item['badge_key'], {'event', 'update', 'maintenance', 'notice'})
            self.assertIsInstance(item['debut_pokemon'], list)
            for section in item['sections']:
                self.assertIn('key', section)
                self.assertIsInstance(section['items'], list)
        self.assertEqual(len(ids), len(set(ids)))

    def test_recipes_schema_and_bonus_table(self):
        sys.path.insert(0, str(ROOT / 'scripts'))
        import build_recipes as br
        recipes = load('recipes.json')
        names = []
        for recipe in recipes:
            names.append(recipe['name_cn'])
            self.assertIn(recipe['category'], {'咖哩', '沙拉', '甜點'})
            self.assertGreater(recipe['base_energy'], 0)
            self.assertEqual(recipe['bonus_pct'], br.get_bonus_pct(recipe['pot_size']))
            total = 0
            for ing in recipe['ingredients']:
                self.assertIsInstance(ing['name'], str)
                self.assertGreater(ing['name'], '')
                self.assertIsInstance(ing['count'], int)
                self.assertGreater(ing['count'], 0)
                total += ing['count']
            self.assertEqual(recipe['pot_size'], total)
        self.assertEqual(len(names), len(set(names)))
        self.assertEqual(br.get_bonus_pct(10), 19)
        self.assertEqual(br.get_bonus_pct(11), 20)
        self.assertEqual(br.get_bonus_pct(15), 20)
        self.assertEqual(br.get_bonus_pct(16), 21)
        self.assertEqual(br.get_bonus_pct(31), 35)
        self.assertEqual(br.get_bonus_pct(46), 48)
        self.assertEqual(br.get_bonus_pct(61), 61)
        self.assertEqual(br.get_bonus_pct(76), 78)

    def test_pokemon_items_and_sleep_styles(self):
        pokemon = load('data.json')
        names = []
        by_id = {}
        for mon in pokemon:
            for key in ('id', 'formatted_no', 'name_cn', 'name_en', 'specialty', 'ingredients', 'release_date'):
                self.assertIn(key, mon)
            names.append(mon['name_cn'])
            self.assertRegex(str(mon['release_date']), r'^\d{4}-\d{2}-\d{2}')
            if not mon.get('stats_pending'):
                self.assertTrue(mon.get('specialty'))
                self.assertTrue(mon.get('main_skill'))
            by_id.setdefault(str(mon['id']), set()).add(mon['name_cn'])
        self.assertEqual(len(names), len(set(names)))
        cross_species = {}
        for dex_id, name_set in by_id.items():
            if len(name_set) < 2:
                continue
            bases = {n.split(' (')[0].split('（')[0] for n in name_set}
            if len(bases) > 1:
                cross_species[dex_id] = name_set
        # 9007 is shared by 皮卡丘（船長） and 利歐路（佳節）. Published dex data is left unchanged.
        self.assertLessEqual(set(cross_species), {'9007'})

        items = load('items.json')
        item_ids = [item['id'] for item in items]
        self.assertEqual(len(item_ids), len(set(item_ids)))
        for item in items:
            for lang in ('zh-TW', 'zh-CN', 'en-US'):
                self.assertTrue(item['name'][lang])

        styles = load('sleep_styles.json')
        self.assertIn('byName', styles)
        self.assertIn('byNo', styles)
        self.assertGreaterEqual(len(styles['byName']), len(styles['byNo']))
        for name, stars in styles['byName'].items():
            self.assertTrue(stars, name)
            for star in stars.values():
                for field in ('star', 'name', 'exp', 'shards', 'candy'):
                    self.assertIn(field, star, name)
                self.assertIsInstance(star['exp'], int)


if __name__ == '__main__':
    unittest.main()

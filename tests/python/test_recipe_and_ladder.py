"""Serebii dish parser and ingredient-ladder helpers. Saved HTML only."""

import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))

import build_ingredient_ladder as ladder  # noqa: E402
import build_recipes as recipes  # noqa: E402

from net_guard import NoNetworkMixin  # noqa: E402

FIXTURES = ROOT / 'tests' / 'fixtures'


class RecipeParserTests(NoNetworkMixin, unittest.TestCase):
    def test_dish_catalog_fixture(self):
        html = (FIXTURES / 'serebii_dishes.html').read_text(encoding='utf-8')
        dishes = recipes.parse_dish_catalog(html)
        by_en = {d['name_en']: d for d in dishes}
        self.assertNotIn('Mixed Curry', by_en)
        apple = by_en['Fancy Apple Curry']
        self.assertEqual(apple['name_cn'], '特選蘋果咖哩')
        self.assertEqual(apple['category'], '咖哩')
        self.assertEqual(apple['pot_size'], 7)
        self.assertEqual(apple['bonus_pct'], 19)
        self.assertEqual(apple['ingredients'], [{
            'name': '特選蘋果',
            'count': 7,
            'icon': 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png',
        }])
        self.assertEqual(apple['base_energy'], 0)
        self.assertTrue(apple['_detail_path'].endswith('fancyapplecurry.shtml'))

        bounce = by_en['Bounce Curry Udon']
        self.assertEqual(bounce['pot_size'], 112)
        self.assertEqual(bounce['bonus_pct'], 78)
        self.assertEqual(
            [(i['name'], i['count']) for i in bounce['ingredients']],
            [('暖暖薑', 39), ('品鮮蘑菇', 31), ('火辣香草', 22), ('豆製肉', 20)],
        )

        mystery = by_en['Mystery Salad']
        self.assertEqual(mystery['category'], '沙拉')
        self.assertEqual(mystery['icon'], 'https://example.test/salad.png')
        self.assertEqual(mystery['ingredients'][0]['name'], 'not_a_real_ing')
        self.assertEqual(mystery['pot_size'], 3)

    def test_base_energy_from_saved_detail_html(self):
        level1 = '<td class="fooinfo">Level 1</td><td class="fooinfo">0</td><td class="fooinfo">7,483</td>'
        self.assertEqual(recipes.parse_base_energy(level1), 7483)
        fallback = 'Separate Base Power</td><td class="fooinfo">748</td>'
        self.assertEqual(recipes.parse_base_energy(fallback), 748)
        self.assertEqual(recipes.parse_base_energy(''), 0)
        self.assertEqual(recipes.parse_base_energy('<td>no energy</td>'), 0)

    def test_missing_catalog_headers_return_no_dishes(self):
        self.assertEqual(recipes.parse_dish_catalog('<html><body>no dish headers</body></html>'), [])
        self.assertEqual(recipes._html_section('abc', '<h2>List of Curry</h2>'), '')

    def test_recipes_payload_guard_rejects_truncated_or_zero_energy(self):
        healthy = [{
            'base_energy': 100,
            'ingredients': [{'name': '特選蘋果', 'count': 7}],
        } for _ in range(recipes.MIN_RECIPE_COUNT)]
        self.assertTrue(recipes.recipes_payload_is_safe(healthy))
        self.assertFalse(recipes.recipes_payload_is_safe(healthy[:-1]))
        broken = [dict(item) for item in healthy]
        broken[0] = {'base_energy': 0, 'ingredients': [{'name': '特選蘋果', 'count': 7}]}
        self.assertFalse(recipes.recipes_payload_is_safe(broken))
        self.assertFalse(recipes.recipes_payload_is_safe(None))


class LadderParseTests(NoNetworkMixin, unittest.TestCase):
    def test_js_round_matches_math_round_half_up(self):
        self.assertEqual(ladder.js_round(1.5), 2)
        self.assertEqual(ladder.js_round(-1.5), -1)
        self.assertEqual(ladder.js_round(2.4), 2)

    def test_interval_and_ingredient_rate(self):
        self.assertEqual(ladder.parse_interval_sec('01:13:20'), 4400)
        self.assertEqual(ladder.parse_interval_sec('55:00'), 3300)
        self.assertEqual(ladder.parse_interval_sec('bad'), 0)
        self.assertEqual(ladder.parse_interval_sec(None), 0)
        self.assertEqual(ladder.parse_interval_sec(90), 90)
        self.assertEqual(ladder.parse_interval_sec(-5), 0)
        self.assertEqual(ladder.parse_interval_sec(float('nan')), 0)
        self.assertEqual(ladder.parse_interval_sec(float('inf')), 0)
        self.assertAlmostEqual(ladder.parse_ing_rate('25.70%'), 0.257)
        self.assertAlmostEqual(ladder.parse_ing_rate(0.25), 0.25)
        self.assertAlmostEqual(ladder.parse_ing_rate(25.7), 0.257)
        self.assertEqual(ladder.parse_ing_rate(''), 0.0)
        self.assertEqual(ladder.parse_ing_rate(float('nan')), 0.0)

    def test_specialty_and_new_ingredient_id(self):
        self.assertEqual(ladder.normalize_specialty('Berries'), '樹果')
        self.assertEqual(ladder.normalize_specialty('Skills'), '技能')
        self.assertEqual(ladder.normalize_specialty('All'), '全部')
        self.assertEqual(ladder.normalize_specialty(''), '食材')
        self.assertTrue(ladder.is_final_evo({'is_final': '〇'}))
        self.assertFalse(ladder.is_final_evo({'is_final': ''}))
        used = {'fancyapple'}
        self.assertEqual(
            ladder.derive_new_ingredient_id('新食材', 'https://example.test/fancyapple.png', used),
            'fancyapple_2',
        )


if __name__ == '__main__':
    unittest.main()

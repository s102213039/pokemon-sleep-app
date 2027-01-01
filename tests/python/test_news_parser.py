"""Behavioral tests for scripts/build_news.py. Fixtures only; no network."""

import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))

import build_news as bn  # noqa: E402
import news_en_helper  # noqa: E402

from net_guard import NoNetworkMixin  # noqa: E402

FIXTURES = ROOT / 'tests' / 'fixtures'


class NewsParserTests(NoNetworkMixin, unittest.TestCase):
    def test_clean_html_strips_script_style_and_decodes_entities(self):
        text = bn.clean_html_text(
            '<script>secret()</script><style>.x{}</style><p>A &amp; B<br>C</p><p></p><p>D</p>'
        )
        self.assertNotIn('secret', text)
        self.assertNotIn('.x', text)
        self.assertIn('A & B', text)
        self.assertIn('C', text)
        self.assertNotIn('<', text)

    def test_news_list_fixture_dedupes_without_fetching(self):
        html = (FIXTURES / 'news_list.html').read_text(encoding='utf-8')
        calls = []

        def fake_fetch(url, timeout=12):
            calls.append(url)
            return html

        original = bn.fetch_url
        bn.fetch_url = fake_fetch
        try:
            urls = bn.extract_news_links(max_pages=2)
        finally:
            bn.fetch_url = original
        self.assertEqual(urls, [
            'https://www.pokemonsleep.net/zh/news/abc123/',
            'https://www.pokemonsleep.net/zh/news/def456/',
        ])
        self.assertEqual(len(calls), 2)

    def test_article_fixture_debut_rateup_and_date(self):
        zh = (FIXTURES / 'news_article_zh.html').read_text(encoding='utf-8')
        en = (FIXTURES / 'news_article_en.html').read_text(encoding='utf-8')

        def fake_fetch(url, timeout=12):
            if '/en/news/' in url:
                return en
            return zh

        original = bn.fetch_url
        bn.fetch_url = fake_fetch
        try:
            article = bn.parse_article('https://www.pokemonsleep.net/zh/news/abc123/')
        finally:
            bn.fetch_url = original

        self.assertEqual(article['id'], 'abc123')
        self.assertEqual(article['date'], '2026-12-09')
        self.assertEqual(article['category'], '活動')
        self.assertEqual(article['badge_key'], 'event')
        self.assertEqual(article['debut_pokemon'], ['雪吞蟲', '利歐路（佳節）', '卡蒂狗（洗翠的樣子）'])
        self.assertEqual(article['mid_rateup_pokemon'], ['皮卡丘（佳節）', '伊布（佳節）'])
        self.assertNotIn('皮卡丘（佳節）', article['debut_pokemon'])
        self.assertNotIn('卡蒂狗', article['debut_pokemon'])
        self.assertNotIn('食材和食譜', article['debut_pokemon'])
        self.assertNotIn('window.secret', article['full_content'])
        self.assertNotIn('.hide', article['full_content'])
        self.assertEqual(article['title_en'], 'Holiday Debut Fixture')
        self.assertTrue(article['full_content_en'])
        keys = [s['key'] for s in article['sections']]
        self.assertIn('schedule', keys)
        self.assertIn('bonus', keys)

    def test_mid_rateup_is_not_debut_and_form_name_drops_base(self):
        text = (
            '【機率中幅提升】皮卡丘、伊布、海豹球（佳節）\n'
            '【機率大幅提升】雪吞蟲\n'
            '能新遇見的寶可夢\n'
            '卡蒂狗（洗翠的樣子）\n'
            '卡蒂狗\n'
            '關於「利歐路（佳節）」\n'
            '開始出現的時間\n'
            '新登場的 食材和食譜 將會更新\n'
        )
        debut, featured, mid = bn.extract_pokemon_highlights('公告', text)
        self.assertEqual(mid, ['皮卡丘', '伊布', '海豹球（佳節）'])
        self.assertEqual(debut, ['卡蒂狗（洗翠的樣子）', '利歐路（佳節）'])
        self.assertIn('雪吞蟲', featured)
        self.assertNotIn('皮卡丘', debut)
        self.assertNotIn('卡蒂狗', debut)
        self.assertNotIn('食材和食譜', debut)

    def test_ordinal_titles(self):
        cases = {
            '【活動】第1次「好眠日」': '[Event] 1st Good Sleep Day',
            '【活動】第2次「好眠日」': '[Event] 2nd Good Sleep Day',
            '【活動】第3次「好眠日」': '[Event] 3rd Good Sleep Day',
            '【活動】第11次「好眠日」': '[Event] 11th Good Sleep Day',
            '【活動】第42次「好眠日」': '[Event] 42nd Good Sleep Day',
            '第22次「新月日」': '22nd New Moon Day',
        }
        for zh, en in cases.items():
            self.assertEqual(bn.translate_title_en(zh, None), en, zh)
        self.assertEqual(bn.translate_title_en('中文標題', 'Official English Title'), 'Official English Title')
        self.assertEqual(bn.translate_title_en('中文標題', '仍有中文'), bn.translate_title_en('中文標題', None))
        self.assertEqual(bn.translate_title_en('【活動】', None), 'Pokemon Sleep Official Update')
        self.assertEqual(bn.translate_title_en('【企畫】「新年2027」', None), '[Campaign] "New Year 2027"')
        self.assertEqual(
            bn.translate_title_en('【把握機會獲得夢之碎片！】佳節2026歡慶包', None),
            '[Special Pack] Holiday 2026 Celebration Bundle',
        )
        self.assertEqual(
            bn.translate_title_en('【活動】「佳節2026：夢之碎片倍增研究」', None),
            '[Event] "Holiday 2026: Double Dream Shard Research"',
        )
        new_year_gift_en = bn.translate_title_en('【特別禮物】橙夢博士的新年賀禮', None)
        self.assertNotRegex(new_year_gift_en, r'[\u4e00-\u9fff]')
        self.assertIn('Special Gift', new_year_gift_en)
        self.assertEqual(bn.translate_title_en('異常問題修復通知', None), 'Bug Fixes Notification')

    def test_fetch_english_counterpart_rejects_cjk_redirect(self):
        zh = (FIXTURES / 'news_article_zh.html').read_text(encoding='utf-8')
        original = bn.fetch_url
        bn.fetch_url = lambda url, timeout=12: zh
        try:
            self.assertIsNone(bn.fetch_english_counterpart('https://www.pokemonsleep.net/zh/news/abc123/'))
        finally:
            bn.fetch_url = original

    def test_resolve_en_news_url_matches_date_category_and_snowflake(self):
        zh_bug_id = '343833353030303535383139343532343233'
        zh_gift_id = '343830343836303737313635393933393930'
        en_index = [
            {
                'url': 'https://www.pokemonsleep.net/en/news/343833353030303535363138313235383236/',
                'dec_id': news_en_helper.decode_news_id('343833353030303535363138313235383236'),
                'date': '2027-01-01',
                'category': 'Performance Issues',
                'title': 'Bug Fix Notice',
            },
            {
                'url': 'https://www.pokemonsleep.net/en/news/343830343836303737313139383536363435/',
                'dec_id': news_en_helper.decode_news_id('343830343836303737313139383536363435'),
                'date': '2027-01-01',
                'category': 'Information',
                'title': "New Year's Gift from Professor Neroli",
            },
        ]
        used = set()
        bug_url = news_en_helper.resolve_en_news_url(
            f'https://www.pokemonsleep.net/zh/news/{zh_bug_id}/',
            '2027-01-01',
            '異常問題',
            en_index,
            used,
        )
        gift_url = news_en_helper.resolve_en_news_url(
            f'https://www.pokemonsleep.net/zh/news/{zh_gift_id}/',
            '2027-01-01',
            '通知',
            en_index,
            used,
        )
        self.assertEqual(bug_url, en_index[0]['url'])
        self.assertEqual(gift_url, en_index[1]['url'])

    def test_translate_item_to_en_removes_cjk_for_common_patterns(self):
        samples = [
            '問題內容：發放報酬時有異常問題。 美夢幣 （於特定條件下發生）',
            '修復進度：已於更新伺服器時修復完畢。 我們日後將發放道具給受到本異常問題影響的玩家。屆時請至禮物盒確認。',
            '發放期間登入遊戲的玩家。',
            '「新月日限定包vol.21」（1,200鑽石） ：高級沙布蕾×1、友好薰香×3',
            '【適用營地】萌綠之島、 灰褐洞窟、 寶藍湖畔、 萌綠之島EX、 天青沙灘EX',
            '料理的最終能量為 1.25倍 （ 漂亮成功時為2.5倍，在週日漂亮成功時為3.75倍 ）。',
            '「新年2027歡慶包L vol.1」（5,000鑽石） ：夢之塊L×1、穿山鼠的薰香×1',
            '登場寶可夢：雪吞蟲（冰屬性）、雪絨蛾（冰屬性）',
        ]
        for sample in samples:
            translated = bn.translate_item_to_en(sample)
            self.assertTrue(translated, sample)
            self.assertNotRegex(translated, r'[\u4e00-\u9fff]', f'{sample} -> {translated}')

    def test_news_payload_guard_rejects_partial_or_short_catalog(self):
        articles = [{'title': '公告'} for _ in range(bn.MIN_NEWS_COUNT)]
        self.assertTrue(bn.news_payload_is_safe(articles, 0))
        self.assertFalse(bn.news_payload_is_safe(articles, 1))
        self.assertFalse(bn.news_payload_is_safe(articles[:-1], 0))
        self.assertFalse(bn.news_payload_is_safe(None, 0))

    def test_badge_type_priority(self):
        self.assertEqual(bn.determine_badge_type('維護', '例行')[0], 'maintenance')
        self.assertEqual(bn.determine_badge_type('更新', 'Ver.1')[0], 'update')
        self.assertEqual(bn.determine_badge_type('通知', '一般公告')[0], 'notice')
        self.assertEqual(bn.determine_badge_type('通知', '好眠日限定包')[0], 'event')
        self.assertEqual(bn.determine_badge_type('活動更新', 'x')[0], 'event')

    def test_published_news_reparse_matches_stored_highlights(self):
        news = json.loads((ROOT / 'data' / 'news.json').read_text(encoding='utf-8'))
        self.assertGreaterEqual(len(news), 1)
        seen = set()
        for item in news:
            self.assertNotIn(item['id'], seen)
            seen.add(item['id'])
            debut, featured, mid = bn.extract_pokemon_highlights(item.get('title', ''), item.get('full_content') or '')
            self.assertEqual(debut, item.get('debut_pokemon') or [], item.get('title'))
            self.assertEqual(featured, item.get('featured_pokemon') or [], item.get('title'))
            self.assertEqual(mid, item.get('mid_rateup_pokemon') or [], item.get('title'))
            parsed = bn.deep_ai_extract_sections(item.get('category', ''), item.get('title', ''), item.get('full_content') or '')
            stored_sections = item.get('sections') or []
            self.assertEqual([s['key'] for s in parsed['sections']], [s['key'] for s in stored_sections], item.get('title'))
            for got, expected in zip(parsed['sections'], stored_sections):
                self.assertEqual(got['items'], expected['items'], item.get('title') + ' ' + got['key'])


if __name__ == '__main__':
    unittest.main()

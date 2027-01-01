"""Compact official display names used after auto-sync."""

import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

import compact_display_names as names  # noqa: E402


class CompactDisplayNameTests(unittest.TestCase):
    def test_compacts_form_costume_and_variety_names(self):
        self.assertEqual(names.compact_en_name("Pikachu (Halloween)"), "Pikachu(Halloween)")
        self.assertEqual(names.compact_en_name("Vulpix (Alolan Form)"), "Vulpix(Alolan)")
        self.assertEqual(names.compact_en_name("Wooper (Paldea Form)"), "Wooper(Paldean)")
        self.assertEqual(names.compact_en_name("Pumpkaboo (Small Variety)"), "Pumpkaboo(Small)")
        self.assertEqual(names.compact_en_name("Toxtricity (Low Key Form)"), "Toxtricity(Low Key)")
        self.assertEqual(names.compact_en_name("Toxicroak (ABB)"), "Toxicroak (ABB)")

    def test_restores_traditional_chinese_names(self):
        self.assertEqual(names.compact_cn_name("大綱蛇"), "大鋼蛇")
        self.assertEqual(names.compact_cn_name("謎擬Q"), "謎擬Ｑ")
        self.assertEqual(names.compact_cn_name("雪绒蛾"), "雪絨蛾")

    def test_compacts_news_english_form_strings(self):
        text = "Growlithe (Hisuian Form) Incense and Pikachu (Halloween)"
        self.assertEqual(
            names.compact_news_en_text(text),
            "Growlithe(Hisuian) Incense and Pikachu(Halloween)",
        )

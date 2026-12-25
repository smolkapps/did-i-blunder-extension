#!/usr/bin/env python3
"""Comprehensive WebExtension i18n & store-listing verification suite for Did I Blunder?."""

from __future__ import annotations

import json
import re
import unittest
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
LOCALES_DIR = ROOT / "_locales"
STORE_DIR = ROOT / "store-listings"
DIST_DIR = ROOT / "dist"
MANIFEST_CONFIG = ROOT / "src" / "manifest.config.ts"
I18N_TS = ROOT / "src" / "lib" / "i18n.ts"

REQUIRED_LOCALES = [
    "en",
    "en_GB",
    "es",
    "es_419",
    "pt_BR",
    "pt_PT",
    "fr",
    "de",
    "it",
    "nl",
    "sv",
    "da",
    "no",
    "fi",
    "pl",
    "cs",
    "sk",
    "hu",
    "ro",
    "hr",
    "sl",
    "ca",
    "el",
    "tr",
    "ru",
    "uk",
    "ar",
    "he",
    "hi",
    "mr",
    "bn",
    "gu",
    "kn",
    "ml",
    "ta",
    "te",
    "th",
    "vi",
    "id",
    "ms",
    "ja",
    "ko",
    "zh_CN",
    "zh_TW",
    "my",
]

PLACEHOLDER_TOKEN_RE = re.compile(r"\$([A-Za-z0-9_@]+)\$")
MSG_REF_RE = re.compile(r"__MSG_([A-Za-z0-9_@]+)__")
BANNED_SLOP_RE = re.compile(
    r"\b(delve|supercharge|unleash|elevate|realm|seamless|game-changer|empower|cutting-edge)\b",
    re.IGNORECASE,
)


def load_json_strict(path: Path) -> dict[str, Any]:
    """Parse UTF-8 JSON while rejecting duplicate object keys."""

    def no_dupes(pairs: list[tuple[str, Any]]) -> dict[str, Any]:
        out: dict[str, Any] = {}
        for k, v in pairs:
            if k in out:
                raise ValueError(f"Duplicate JSON key {k!r} in {path}")
            out[k] = v
        return out

    raw = path.read_text(encoding="utf-8")
    data = json.loads(raw, object_pairs_hook=no_dupes)
    if not isinstance(data, dict):
        raise ValueError(f"Expected JSON object in {path}")
    return data


class TestExtensionI18n(unittest.TestCase):
    def test_manifest_default_locale_and_msg_placeholders(self) -> None:
        src = MANIFEST_CONFIG.read_text(encoding="utf-8")
        self.assertRegex(src, r'default_locale:\s*"en"')
        self.assertRegex(src, r'name:\s*"__MSG_appName__"')
        self.assertRegex(src, r'description:\s*"__MSG_appDesc__"')

        en_catalog = load_json_strict(LOCALES_DIR / "en" / "messages.json")
        for match in MSG_REF_RE.finditer(src):
            msg_key = match.group(1)
            self.assertIn(
                msg_key,
                en_catalog,
                f"Manifest references __MSG_{msg_key}__ missing from _locales/en/messages.json",
            )

        dist_manifest_path = DIST_DIR / "manifest.json"
        if dist_manifest_path.exists():
            dist_manifest = load_json_strict(dist_manifest_path)
            self.assertEqual(dist_manifest.get("default_locale"), "en")
            self.assertEqual(dist_manifest.get("name"), "__MSG_appName__")
            self.assertEqual(dist_manifest.get("description"), "__MSG_appDesc__")
            for loc in REQUIRED_LOCALES:
                built_msg = DIST_DIR / "_locales" / loc / "messages.json"
                self.assertTrue(
                    built_msg.is_file(),
                    f"Built dist/_locales/{loc}/messages.json missing after build",
                )

    def test_required_45_locales_present_and_valid_json(self) -> None:
        self.assertGreaterEqual(len(REQUIRED_LOCALES), 45)
        self.assertIn("my", REQUIRED_LOCALES)

        actual_locales = sorted(
            p.name for p in LOCALES_DIR.iterdir() if p.is_dir()
        )
        for loc in REQUIRED_LOCALES:
            self.assertIn(loc, actual_locales, f"Missing locale folder _locales/{loc}")
            msg_path = LOCALES_DIR / loc / "messages.json"
            self.assertTrue(msg_path.is_file(), f"Missing {msg_path}")
            catalog = load_json_strict(msg_path)
            self.assertGreater(len(catalog), 0)

    def test_key_and_placeholder_parity_across_all_locales(self) -> None:
        en_catalog = load_json_strict(LOCALES_DIR / "en" / "messages.json")
        en_keys = set(en_catalog.keys())

        en_placeholders: dict[str, tuple[set[str], dict[str, Any]]] = {}
        for key, entry in en_catalog.items():
            msg = entry["message"]
            tokens = {m.group(1).lower() for m in PLACEHOLDER_TOKEN_RE.finditer(msg)}
            spec = entry.get("placeholders", {})
            self.assertEqual(
                tokens,
                {k.lower() for k in spec.keys()},
                f"en key {key!r} tokens {tokens} != placeholders spec {set(spec.keys())}",
            )
            en_placeholders[key] = (tokens, spec)

        for loc in REQUIRED_LOCALES:
            catalog = load_json_strict(LOCALES_DIR / loc / "messages.json")
            self.assertEqual(
                set(catalog.keys()),
                en_keys,
                f"Key mismatch in _locales/{loc}/messages.json",
            )

            for key, entry in catalog.items():
                self.assertIn("message", entry, f"{loc}.{key} missing 'message'")
                msg = entry["message"]
                self.assertIsInstance(msg, str)
                self.assertGreater(len(msg.strip()), 0, f"{loc}.{key} is empty")
                self.assertEqual(
                    msg,
                    msg.strip(),
                    f"{loc}.{key} has leading/trailing whitespace: {msg!r}",
                )

                # Verify placeholder token parity and absence of stray '$' chars.
                tokens = {
                    m.group(1).lower() for m in PLACEHOLDER_TOKEN_RE.finditer(msg)
                }
                expected_tokens, expected_spec = en_placeholders[key]
                self.assertEqual(
                    tokens,
                    expected_tokens,
                    f"{loc}.{key} placeholder tokens {tokens} != en {expected_tokens}",
                )
                self.assertEqual(
                    entry.get("placeholders", {}),
                    expected_spec,
                    f"{loc}.{key} placeholders object mismatch",
                )
                stripped_of_valid_tokens = PLACEHOLDER_TOKEN_RE.sub("", msg).replace(
                    "$$", ""
                )
                self.assertNotIn(
                    "$",
                    stripped_of_valid_tokens,
                    f"{loc}.{key} contains unescaped stray '$' in {msg!r}",
                )

    def test_cws_amo_character_limits(self) -> None:
        for loc in REQUIRED_LOCALES:
            catalog = load_json_strict(LOCALES_DIR / loc / "messages.json")
            app_name = catalog["appName"]["message"]
            app_desc = catalog["appDesc"]["message"]

            self.assertLessEqual(
                len(app_name),
                45,
                f"{loc} appName length {len(app_name)} exceeds 45 chars: {app_name!r}",
            )
            self.assertLessEqual(
                len(app_desc),
                132,
                f"{loc} appDesc length {len(app_desc)} exceeds 132 chars: {app_desc!r}",
            )

    def test_typescript_i18n_keys_and_parser_isolation(self) -> None:
        en_catalog = load_json_strict(LOCALES_DIR / "en" / "messages.json")
        en_keys = set(en_catalog.keys())

        i18n_src = I18N_TS.read_text(encoding="utf-8")
        fallback_block = re.search(
            r"FALLBACK_MESSAGES\s*=\s*\{(.*?)\}\s*as const",
            i18n_src,
            re.DOTALL,
        )
        self.assertIsNotNone(fallback_block, "FALLBACK_MESSAGES not found in src/lib/i18n.ts")
        ts_keys = set(
            re.findall(r"^\s*([A-Za-z0-9_]+)\s*:", fallback_block.group(1), re.MULTILINE)
        )
        self.assertEqual(
            ts_keys,
            en_keys,
            "FALLBACK_MESSAGES keys in src/lib/i18n.ts must match _locales/en/messages.json 1:1",
        )

        # Every t("...") call across src/ must reference an existing catalog key.
        call_re = re.compile(r'\bt\(\s*"([A-Za-z0-9_]+)"')
        for ts_file in (ROOT / "src").rglob("*.ts*"):
            text = ts_file.read_text(encoding="utf-8")
            for m in call_re.finditer(text):
                self.assertIn(
                    m.group(1),
                    en_keys,
                    f"{ts_file} calls t({m.group(1)!r}) which is absent from messages.json",
                )

        # PGN/FEN/UCI parsers and Lichess/Chess.com DOM readers must stay locale-invariant.
        invariant_files = [
            ROOT / "src" / "lib" / "fen.ts",
            ROOT / "src" / "lib" / "uci.ts",
            ROOT / "src" / "lib" / "chesscom.ts",
            ROOT / "src" / "lib" / "lichess.ts",
            ROOT / "src" / "lib" / "ocr-fen.ts",
            ROOT / "src" / "lib" / "color-detect.ts",
            ROOT / "src" / "content" / "chessground-reader.ts",
        ]
        for path in invariant_files:
            content = path.read_text(encoding="utf-8")
            self.assertNotIn("i18n", content, f"Parser {path.name} must remain locale-invariant")

        lichess_content = (ROOT / "src" / "content" / "lichess.ts").read_text(encoding="utf-8")
        self.assertIn(".cg-wrap", lichess_content)
        self.assertIn("cg-board", lichess_content)

        generic_content = (ROOT / "src" / "content" / "generic.ts").read_text(encoding="utf-8")
        self.assertIn("wc-chess-board", generic_content)
        self.assertIn("flipped", generic_content)

    def test_native_chess_terminology_and_script_integrity(self) -> None:
        expected_terms = {
            "ru": ("Зевок", "Ошибка", "Неточность", "Лучший ход", "Оценка"),
            "de": ("Patzer", "Fehler", "Ungenauigkeit", "Bester Zug", "Bewertung"),
            "es": ("Error grave", "Error", "Imprecisión", "Mejor jugada", "Evaluación"),
            "zh_CN": ("败着", "失误", "不精确", "最佳着法", "局面评估"),
            "zh_TW": ("敗著", "失誤", "不精確", "最佳著法", "局面評估"),
            "ja": ("大悪手", "悪手", "疑問手", "最善手", "評価値"),
            "fr": ("Gaffe", "Erreur", "Imprécision", "Meilleur coup", "Évaluation"),
            "my": ("အမှားကြီး", "အမှား", "မတိကျမှု", "အကောင်းဆုံးအကွက်", "အကဲဖြတ်ချက်"),
        }
        for loc, (blunder, mistake, inaccuracy, best_move, evaluation) in expected_terms.items():
            cat = load_json_strict(LOCALES_DIR / loc / "messages.json")
            self.assertEqual(cat["severityBlunder"]["message"], blunder, f"{loc} blunder")
            self.assertEqual(cat["severityMistake"]["message"], mistake, f"{loc} mistake")
            self.assertEqual(cat["severityInaccuracy"]["message"], inaccuracy, f"{loc} inaccuracy")
            self.assertEqual(cat["labelBestMove"]["message"], best_move, f"{loc} bestMove")
            self.assertEqual(cat["labelEvaluation"]["message"], evaluation, f"{loc} evaluation")

        # Burmese script verification (U+1000..U+109F).
        my_cat = load_json_strict(LOCALES_DIR / "my" / "messages.json")
        self.assertRegex(my_cat["appName"]["message"], r"[\u1000-\u109F]")

        # Regional variants must not be lazy byte-for-byte clones.
        for loc_a, loc_b in [
            ("en", "en_GB"),
            ("es", "es_419"),
            ("pt_BR", "pt_PT"),
            ("zh_CN", "zh_TW"),
        ]:
            cat_a = (LOCALES_DIR / loc_a / "messages.json").read_text(encoding="utf-8")
            cat_b = (LOCALES_DIR / loc_b / "messages.json").read_text(encoding="utf-8")
            self.assertNotEqual(cat_a, cat_b, f"{loc_a} and {loc_b} should be regionally adapted")

        # Non-CJK/Korean locales must never contain accidental Hangul/Han/Kana leakage.
        cjk_hangul_re = re.compile(r"[\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]")
        for loc in REQUIRED_LOCALES:
            if loc in {"ja", "ko", "zh_CN", "zh_TW"}:
                continue
            raw_cat = (LOCALES_DIR / loc / "messages.json").read_text(encoding="utf-8")
            raw_desc = (STORE_DIR / loc / "description.txt").read_text(encoding="utf-8")
            self.assertIsNone(
                cjk_hangul_re.search(raw_cat),
                f"Unexpected CJK/Hangul character found in _locales/{loc}/messages.json",
            )
            self.assertIsNone(
                cjk_hangul_re.search(raw_desc),
                f"Unexpected CJK/Hangul character found in store-listings/{loc}/description.txt",
            )

    def test_store_listings_parity_and_policy_revision(self) -> None:
        policy = load_json_strict(STORE_DIR / "policy_revision.json")
        expected_rev = policy["policy_revision"]
        self.assertEqual(policy["locales_count"], len(REQUIRED_LOCALES))

        for loc in REQUIRED_LOCALES:
            catalog = load_json_strict(LOCALES_DIR / loc / "messages.json")
            st_dir = STORE_DIR / loc
            self.assertTrue(st_dir.is_dir(), f"Missing store-listings/{loc}")

            title = (st_dir / "title.txt").read_text(encoding="utf-8").strip()
            summary = (st_dir / "summary.txt").read_text(encoding="utf-8").strip()
            desc = (st_dir / "description.txt").read_text(encoding="utf-8").strip()
            meta = load_json_strict(st_dir / "metadata.json")

            self.assertEqual(title, catalog["appName"]["message"])
            self.assertEqual(summary, catalog["appDesc"]["message"])
            self.assertLessEqual(len(title), 45)
            self.assertLessEqual(len(summary), 132)
            self.assertGreaterEqual(len(desc), 200, f"{loc} store description too short")
            self.assertLessEqual(len(desc), 4000, f"{loc} store description exceeds 4000 chars")
            self.assertEqual(meta["policy_revision"], expected_rev)
            self.assertEqual(meta["locale"], loc)

            # Plain text + '•' bullets, zero raw Markdown or AI marketing slop.
            self.assertIn("•", desc, f"{loc} store description should use '•' bullets")
            self.assertNotIn("**", desc, f"{loc} store description contains raw Markdown '**'")
            self.assertNotIn("##", desc, f"{loc} store description contains raw Markdown '##'")
            self.assertNotIn("```", desc, f"{loc} store description contains raw code fence")
            self.assertIsNone(
                BANNED_SLOP_RE.search(desc),
                f"{loc} store description contains banned AI-slop word",
            )

            # Terminology parity: store listing cites the exact localized UI severity labels.
            for sev_key in ("severityInaccuracy", "severityMistake", "severityBlunder"):
                term = catalog[sev_key]["message"]
                self.assertIn(
                    term.lower(),
                    desc.lower(),
                    f"{loc} store description omits UI term {sev_key}={term!r}",
                )


if __name__ == "__main__":
    unittest.main(verbosity=2)

#!/usr/bin/env python3
"""Generate WebExtension `_locales/<locale>/messages.json` and `store-listings/<locale>/` across all 45 global locales."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

from locales_part1 import LOCALES_PART1
from locales_part2 import LOCALES_PART2
from locales_part3 import LOCALES_PART3

ROOT = Path(__file__).resolve().parent.parent
LOCALES_DIR = ROOT / "_locales"
STORE_DIR = ROOT / "store-listings"

EXPECTED_LOCALES = [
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

KEY_DESCRIPTIONS: dict[str, str] = {
    "appName": "Extension name shown in manifest, browser toolbar, and popup heading (max 45 Unicode chars).",
    "appDesc": "Short extension summary in manifest.json and store header (max 132 Unicode chars).",
    "popupSubtitle": "Privacy and local-engine subtitle shown under the popup title.",
    "settingEnabled": "Toggle label enabling or pausing live move evaluation.",
    "settingAnnounceOpponent": "Toggle label enabling toast notifications for opponent mistakes and blunders.",
    "settingEngineDepth": "Range slider label displaying current Stockfish search depth.",
    "thresholdsLegend": "Fieldset legend for centipawn-loss classification thresholds.",
    "severityOk": "Label for a sound move with no significant centipawn loss.",
    "severityInaccuracy": "Chess annotation term for an inaccuracy (?!).",
    "severityMistake": "Chess annotation term for a mistake (?).",
    "severityBlunder": "Chess annotation term for a blunder (??).",
    "playerYou": "Label referring to the user in move judgment toasts.",
    "playerOpponent": "Label referring to the opponent in move judgment toasts.",
    "toastHeadline": "Headline combining mover label and move judgment severity.",
    "labelEvaluation": "Chess term for engine position evaluation.",
    "labelBestMove": "Chess term for the engine's recommended best move.",
    "toastBestMove": "Toast line showing the engine's best UCI move.",
}

PLACEHOLDERS_SPEC: dict[str, dict[str, dict[str, str]]] = {
    "settingEngineDepth": {
        "depth": {
            "content": "$1",
            "example": "13",
        }
    },
    "toastHeadline": {
        "player": {
            "content": "$1",
            "example": "You",
        },
        "judgment": {
            "content": "$2",
            "example": "Blunder",
        },
    },
    "toastBestMove": {
        "move": {
            "content": "$1",
            "example": "e2e4",
        }
    },
}

POLICY_STATEMENT_EN = (
    "100% local in-browser Stockfish analysis; zero board positions, moves, or telemetry leave the browser; free MIT-licensed extension with no paid tiers."
)


def compute_policy_revision() -> str:
    digest = hashlib.sha256(POLICY_STATEMENT_EN.encode("utf-8")).hexdigest()[:12]
    return f"2026-12-25-local-only-{digest}"


def build_messages_json(raw_messages: dict[str, str]) -> dict[str, object]:
    catalog: dict[str, object] = {}
    for key, description in KEY_DESCRIPTIONS.items():
        if key not in raw_messages:
            raise KeyError(f"Missing key {key!r}")
        entry: dict[str, object] = {
            "message": raw_messages[key],
            "description": description,
        }
        if key in PLACEHOLDERS_SPEC:
            entry["placeholders"] = PLACEHOLDERS_SPEC[key]
        catalog[key] = entry
    return catalog


def main() -> None:
    all_locales: dict[str, dict[str, object]] = {}
    for part in (LOCALES_PART1, LOCALES_PART2, LOCALES_PART3):
        overlap = set(all_locales) & set(part)
        if overlap:
            raise ValueError(f"Duplicate locale definitions: {sorted(overlap)}")
        all_locales.update(part)

    missing = [loc for loc in EXPECTED_LOCALES if loc not in all_locales]
    extra = [loc for loc in all_locales if loc not in EXPECTED_LOCALES]
    if missing or extra:
        raise ValueError(f"Locale mismatch: missing={missing}, extra={extra}")

    policy_revision = compute_policy_revision()
    STORE_DIR.mkdir(parents=True, exist_ok=True)
    (STORE_DIR / "policy_revision.json").write_text(
        json.dumps(
            {
                "policy_revision": policy_revision,
                "source_locale": "en",
                "policy_statement": POLICY_STATEMENT_EN,
                "locales_count": len(EXPECTED_LOCALES),
                "locales": EXPECTED_LOCALES,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )

    violations: list[str] = []
    for locale in EXPECTED_LOCALES:
        bundle = all_locales[locale]
        messages_map = bundle["messages"]
        assert isinstance(messages_map, dict)
        store_desc = bundle["store_description"]
        assert isinstance(store_desc, str)

        app_name = messages_map["appName"]
        app_desc = messages_map["appDesc"]
        if len(app_name) > 45:
            violations.append(
                f"{locale}: appName length {len(app_name)} > 45 ({app_name!r})"
            )
        if len(app_desc) > 132:
            violations.append(
                f"{locale}: appDesc length {len(app_desc)} > 132 ({app_desc!r})"
            )

        catalog = build_messages_json(messages_map)
        loc_dir = LOCALES_DIR / locale
        loc_dir.mkdir(parents=True, exist_ok=True)
        (loc_dir / "messages.json").write_text(
            json.dumps(catalog, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )

        st_dir = STORE_DIR / locale
        st_dir.mkdir(parents=True, exist_ok=True)
        (st_dir / "title.txt").write_text(app_name + "\n", encoding="utf-8")
        (st_dir / "summary.txt").write_text(app_desc + "\n", encoding="utf-8")
        (st_dir / "description.txt").write_text(store_desc + "\n", encoding="utf-8")
        (st_dir / "metadata.json").write_text(
            json.dumps(
                {
                    "locale": locale,
                    "policy_revision": policy_revision,
                    "title": app_name,
                    "summary": app_desc,
                    "category": "games",
                    "architecture": "100% local in-browser Stockfish UCI worker",
                },
                ensure_ascii=False,
                indent=2,
            )
            + "\n",
            encoding="utf-8",
        )

    if violations:
        for v in violations:
            print("VIOLATION:", v)
        raise SystemExit(1)

    print(
        f"Generated {len(EXPECTED_LOCALES)} WebExtension locale catalogs in {LOCALES_DIR} "
        f"and {len(EXPECTED_LOCALES)} store listings in {STORE_DIR} (policy_revision={policy_revision})."
    )


if __name__ == "__main__":
    main()

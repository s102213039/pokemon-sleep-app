#!/bin/bash
# 將 Antigravity 與 T3 Code (antigravity-acp) 的 brain/{uuid}/ 文件批次同步到 agent-docs
set -euo pipefail
DRY_RUN="0"
if [[ "${1:-}" == "--dry-run" ]]; then
  DRY_RUN="1"
fi

DRY_RUN="$DRY_RUN" python3 << 'PY'
import json, os, re
from pathlib import Path
from datetime import date

DRY_RUN = os.environ.get("DRY_RUN") == "1"
AGENT_DOCS = (Path.home() / ".gemini/agent-docs").resolve()
PROJECTS_ROOT = (AGENT_DOCS / "projects").resolve()

# 收集所有 brain 來源：標準 Antigravity + T3 Code 內嵌 antigravity-acp
BRAIN_SOURCES = []
primary_brain = (Path.home() / ".gemini/antigravity/brain").resolve()
if primary_brain.is_dir():
    BRAIN_SOURCES.append(("brain", primary_brain))

t3_providers = Path.home() / ".t3/userdata/providers/antigravity"
if t3_providers.is_dir():
    for brain_dir in sorted(t3_providers.glob("*/antigravity-acp/brain")):
        if brain_dir.is_dir():
            BRAIN_SOURCES.append(("t3-brain", brain_dir.resolve()))

registry = json.loads((AGENT_DOCS / "projects.json").read_text(encoding="utf-8"))
brain_map = registry.get("brain_session_map", {})
today = date.today().isoformat()
UUID_PATTERN = re.compile(r'^[0-9a-fA-F-]{36}$')

SINGLE_FILE_ARTIFACTS = ("implementation_plan.md", "FINAL_AUDIT_REPORT.md")


def find_session_dir(uuid: str):
    for label, root in BRAIN_SOURCES:
        candidate = (root / uuid).resolve()
        if not str(candidate).startswith(str(root)):
            continue
        if candidate.is_dir():
            return label, candidate
    return None, None


for proj_name, uuids in brain_map.items():
    proj_dir = (PROJECTS_ROOT / proj_name).resolve()
    if not str(proj_dir).startswith(str(PROJECTS_ROOT)):
        raise ValueError(f"Path traversal detected in project name: {proj_name}")
    if not DRY_RUN:
        proj_dir.mkdir(parents=True, exist_ok=True)
    parts = []
    synced_extras = []

    for uuid in uuids:
        if not UUID_PATTERN.match(str(uuid)):
            continue
        source_label, session_dir = find_session_dir(str(uuid))
        if not session_dir:
            continue

        wt = session_dir / "walkthrough.md"
        if wt.exists():
            parts.append(f"<!-- {source_label}: {uuid} -->\n\n" + wt.read_text(encoding="utf-8"))

        for fname in SINGLE_FILE_ARTIFACTS:
            src = session_dir / fname
            if src.exists():
                dst = proj_dir / fname
                if not dst.exists() or src.stat().st_mtime > dst.stat().st_mtime:
                    if not DRY_RUN:
                        dst.write_text(src.read_text(encoding="utf-8"), encoding="utf-8")
                    synced_extras.append(f"{fname} ({source_label})")

    if parts:
        wt_dst = proj_dir / "walkthrough.md"
        can_write_wt = (
            not wt_dst.exists()
            or wt_dst.read_text(encoding="utf-8").startswith(f"# {proj_name} — 開發紀錄")
        )
        if can_write_wt:
            merged = f"# {proj_name} — 開發紀錄\n\n> 同步: {today}\n\n---\n\n"
            merged += "\n\n---\n\n".join(parts)
            if not DRY_RUN:
                wt_dst.write_text(merged, encoding="utf-8")
            print(f"[v] {proj_name} ({len(parts)} sessions)" + (" [dry-run]" if DRY_RUN else ""))
        else:
            print(f"[skip] {proj_name}/walkthrough.md (已為手動維護版本，保留不覆寫)")

    if synced_extras:
        print(f"[v] {proj_name} artifacts: {', '.join(synced_extras)}" + (" [dry-run]" if DRY_RUN else ""))

print(f"Done. Sources scanned: {[label for label, _ in BRAIN_SOURCES]}")
PY

from __future__ import annotations

import csv
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parents[1]
MASTER_XLSX = ROOT / "source-data" / "JBA1010 Keseluruhan Murid as of 2026-04-25.xlsx"
MASTER_XLSX_SHEET = "Worksheet"
MASTER_XLSX_HEADER_ROW = 6
MASTER_CSV = Path(r"C:\Users\user\Documents\KJO\Data Murid\master_murid_2026.csv")
SOURCE_DIR = Path(r"C:\Users\user\Documents\KJO\Data Murid\rumah sukan koko")
RUMAH_SUKAN_FILES = [
    SOURCE_DIR / "SENARAI NAMA MURID DAN RUMAH SUKAN TAHUN 1 2026 (1).xlsx",
    SOURCE_DIR / "SENARAI NAMA MURID DAN RUMAH SUKAN TAHUN 2 2026.xlsx",
    SOURCE_DIR / "SENARAI NAMA MURID DAN RUMAH SUKAN TAHUN 3 2026 (1).xlsx",
]
KOKO_FILES = [
    SOURCE_DIR / "Borang Pendaftaran KoKo Tahun 4 SKMKJ (2026).xlsx",
    SOURCE_DIR / "Borang Pendaftaran KoKo Tahun 5 SKMKJ (2026).xlsx",
    SOURCE_DIR / "Borang Pendaftaran KoKo Tahun 6 SKMKJ (2026).xlsx",
]
PUBLIC_JS = ROOT / "data" / "murid-public.js"
SYNC_JS = ROOT / "data" / "murid-sync.js"
REPORT_JSON = ROOT / "data" / "murid-import-report.json"
PRIVATE_JSON = Path(r"C:\Users\user\Documents\KJO\Data Murid\processed\murid_master_private.json")
ISSUES_CSV = Path(r"C:\Users\user\Documents\KJO\Data Murid\processed\murid_import_issues.csv")
REVIEW_CSV = Path(r"C:\Users\user\Documents\KJO\Data Murid\processed\murid_perlu_semak.csv")
UNASSIGNED_HOUSE_CSV = Path(r"C:\Users\user\Documents\KJO\Data Murid\processed\murid_belum_assign_rumah.csv")
IGNORED_SOURCE_CSV = Path(r"C:\Users\user\Documents\KJO\Data Murid\processed\murid_sumber_diabaikan_tiada_dalam_master.csv")
TEACHER_REVIEW_CSV = Path(r"C:\Users\user\Documents\KJO\Data Murid\processed\semakan_cikgu_data.csv")

YEAR_LABELS = {
    "PRASEKOLAH": "Prasekolah",
    "TAHUN SATU": "Tahun 1",
    "TAHUN DUA": "Tahun 2",
    "TAHUN TIGA": "Tahun 3",
    "TAHUN EMPAT": "Tahun 4",
    "TAHUN LIMA": "Tahun 5",
    "TAHUN ENAM": "Tahun 6",
}
VALID_HOUSES = {"BIRU", "MERAH", "KUNING", "HIJAU"}
KOKO_HEADER_MARKERS = {"UNIT BERUNIFORM", "SUKAN & PERMAINAN", "SUKAN / PERMAINAN", "KELAB / PERSATUAN"}


def normalize_text(value: object) -> str:
    text = "" if value is None else str(value)
    text = text.strip().upper()
    text = re.sub(r"\s+", " ", text)
    return text


def normalize_name(value: object) -> str:
    text = normalize_text(value)
    text = text.replace("’", "'").replace("`", "'")
    return re.sub(r"\s+", " ", text)


def normalize_class(value: object) -> str:
    text = normalize_text(value)
    text = text.replace("KELAS :", "").strip()
    text = re.sub(r"^[1-6]\s+", "", text)
    text = text.replace("IBNU ", "IBN ")
    text = text.replace("-", " ")
    return re.sub(r"\s+", " ", text)


def normalize_year(value: object) -> str:
    text = normalize_text(value)
    match = re.search(r"\b([1-6])\b", text)
    if match:
        return f"Tahun {match.group(1)}"
    return YEAR_LABELS.get(text, text.title())


def display_class(value: object) -> str:
    text = normalize_class(value)
    if text.startswith("AL "):
        return text.replace("AL ", "AL-", 1)
    return text


def year_number(label: object) -> str:
    match = re.search(r"([1-6])", str(label or ""))
    return match.group(1) if match else str(label or "").strip()


def class_with_year(year: object, class_name: object) -> str:
    year_text = year_number(year)
    class_text = str(class_name or "").strip()
    if not class_text:
        return f"Tahun {year_text}" if year_text else ""
    if year_text in {"1", "2", "3", "4", "5", "6"}:
        return f"{year_text} {class_text}"
    return class_text


def is_short_name_match(source_name: str, master_name: str) -> bool:
    if len(source_name) < 12:
        return False
    return master_name.startswith(source_name + " ")


def cell_text(value: object) -> str:
    if value is None:
        return ""
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).strip()


def read_master_rows_from_xlsx(path: Path) -> list[dict[str, str]]:
    workbook = load_workbook(path, read_only=True, data_only=True)
    sheet = workbook[MASTER_XLSX_SHEET]
    rows = sheet.iter_rows(values_only=True)

    for _ in range(MASTER_XLSX_HEADER_ROW - 1):
        next(rows)

    headers = [cell_text(value) for value in next(rows)]
    records: list[dict[str, str]] = []
    for values in rows:
        row = {
            header: cell_text(values[index]) if index < len(values) else ""
            for index, header in enumerate(headers)
            if header
        }
        if normalize_text(row.get("STATUS PENGAJIAN")) != "BERSEKOLAH":
            continue
        if not normalize_name(row.get("NAMA")):
            continue
        records.append(row)

    return records


def read_master_rows_from_csv(path: Path) -> list[dict[str, str]]:
    try:
        text = path.read_text(encoding="utf-8-sig")
    except UnicodeDecodeError:
        text = path.read_text(encoding="cp1252")

    return list(csv.DictReader(text.splitlines()[5:]))


def read_master_rows() -> list[dict[str, str]]:
    if MASTER_XLSX.exists():
        return read_master_rows_from_xlsx(MASTER_XLSX)
    return read_master_rows_from_csv(MASTER_CSV)


def extract_class_year(sheet) -> tuple[str, str]:
    label = ""
    for row_index in range(1, min(sheet.max_row, 8) + 1):
        value = normalize_text(sheet.cell(row_index, 1).value)
        if value.startswith("KELAS"):
            label = value
            break

    if not label:
        label = sheet.title

    return normalize_year(label), display_class(label)


def read_house_entries_from_file(path: Path) -> list[dict[str, str]]:
    workbook = load_workbook(path, data_only=True)
    entries: list[dict[str, str]] = []

    for sheet in workbook.worksheets:
        header = [normalize_text(sheet.cell(4, col).value) for col in range(1, 4)]
        if header[:3] != ["NO", "NAMA MURID", "RUMAH SUKAN"]:
            continue

        year, class_name = extract_class_year(sheet)
        for row_index in range(5, sheet.max_row + 1):
            name = normalize_name(sheet.cell(row_index, 2).value)
            house = normalize_text(sheet.cell(row_index, 3).value)
            if not name:
                continue

            entries.append(
                {
                    "nama_key": name,
                    "nama": name,
                    "tahun_source": year,
                    "kelas_source": display_class(class_name),
                    "rumah_sukan": house,
                    "unit_beruniform": "",
                    "sukan_permainan": "",
                    "kelab_persatuan": "",
                    "source_sheet": sheet.title,
                    "source_row": str(row_index),
                    "source_file": str(path),
                    "source_id": f"{path}|{sheet.title}|{row_index}|{name}",
                }
            )

    return entries


def find_koko_header_row(sheet) -> int | None:
    for row_index in range(1, min(sheet.max_row, 12) + 1):
        values = {normalize_text(sheet.cell(row_index, col).value) for col in range(1, min(sheet.max_column, 8) + 1)}
        if "NAMA MURID" in values and values.intersection(KOKO_HEADER_MARKERS):
            return row_index
    return None


def read_koko_entries_from_file(path: Path) -> list[dict[str, str]]:
    workbook = load_workbook(path, data_only=True)
    entries: list[dict[str, str]] = []

    for sheet in workbook.worksheets:
        header_row = find_koko_header_row(sheet)
        if not header_row:
            continue

        year, class_name = extract_class_year(sheet)
        class_label = display_class(class_name)

        for row_index in range(header_row + 1, sheet.max_row + 1):
            name = normalize_name(sheet.cell(row_index, 2).value)
            if not name:
                continue

            entries.append(
                {
                    "nama_key": name,
                    "nama": name,
                    "tahun_source": year,
                    "kelas_source": class_label,
                    "rumah_sukan": normalize_text(sheet.cell(row_index, 6).value),
                    "unit_beruniform": normalize_text(sheet.cell(row_index, 3).value),
                    "sukan_permainan": normalize_text(sheet.cell(row_index, 4).value),
                    "kelab_persatuan": normalize_text(sheet.cell(row_index, 5).value),
                    "source_sheet": sheet.title,
                    "source_row": str(row_index),
                    "source_file": str(path),
                    "source_id": f"{path}|{sheet.title}|{row_index}|{name}",
                }
            )

    return entries


def read_activity_entries() -> list[dict[str, str]]:
    entries: list[dict[str, str]] = []
    for path in RUMAH_SUKAN_FILES:
        entries.extend(read_house_entries_from_file(path))
    for path in KOKO_FILES:
        entries.extend(read_koko_entries_from_file(path))
    return entries


def build_database() -> tuple[list[dict[str, object]], dict[str, object]]:
    master_rows = read_master_rows()
    activity_entries = read_activity_entries()

    master_name_counts = Counter(normalize_name(row.get("NAMA")) for row in master_rows)
    activity_by_name: dict[str, list[dict[str, str]]] = defaultdict(list)
    for entry in activity_entries:
        activity_by_name[entry["nama_key"]].append(entry)

    private_records: list[dict[str, object]] = []
    public_records: list[dict[str, object]] = []
    sync_records: list[dict[str, object]] = []
    issues: list[dict[str, object]] = []
    class_differences: list[dict[str, object]] = []
    unassigned_house: list[dict[str, object]] = []
    used_activity_ids: set[str] = set()

    for row in master_rows:
        name = normalize_name(row.get("NAMA"))
        year_raw = normalize_text(row.get("TAHUN / TINGKATAN"))
        year_label = YEAR_LABELS.get(year_raw, year_raw.title())
        class_raw = row.get("NAMA KELAS") or ""
        class_key = normalize_class(class_raw)
        class_label = display_class(class_raw)
        activity_matches = activity_by_name.get(name, [])
        match_method = "exact_name"

        if not activity_matches:
            short_name_matches = [
                entry
                for entry in activity_entries
                if entry["tahun_source"] == year_label
                and entry["kelas_source"] == class_label
                and is_short_name_match(entry["nama_key"], name)
            ]
            if len(short_name_matches) == 1:
                activity_matches = short_name_matches
                match_method = "short_name_to_master"

        house = ""
        activity_status = "not_provided"
        activity_source_class = ""
        activity_source_year = ""
        unit_beruniform = ""
        sukan_permainan = ""
        kelab_persatuan = ""

        if len(activity_matches) == 1 and master_name_counts[name] == 1:
            match = activity_matches[0]
            used_activity_ids.add(match["source_id"])
            house = match["rumah_sukan"]
            activity_source_class = match["kelas_source"]
            activity_source_year = match["tahun_source"]
            unit_beruniform = match["unit_beruniform"]
            sukan_permainan = match["sukan_permainan"]
            kelab_persatuan = match["kelab_persatuan"]
            if activity_source_year != year_label:
                activity_status = "matched_by_name_year_conflict"
            elif activity_source_class != class_label:
                activity_status = "matched_by_name_master_class_used"
            elif not house:
                activity_status = "belum_assign_rumah"
            elif match_method == "short_name_to_master":
                activity_status = "matched_by_short_name"
            else:
                activity_status = "matched_by_name"
        elif len(activity_matches) > 1:
            activity_status = "ambiguous_name"

        if activity_status in {"matched_by_name_year_conflict", "ambiguous_name"}:
            issues.append(
                {
                    "nama": name,
                    "tahun": year_label,
                    "kelas_master": class_label,
                    "rumah_sukan": house,
                    "unit_beruniform": unit_beruniform,
                    "sukan_permainan": sukan_permainan,
                    "kelab_persatuan": kelab_persatuan,
                    "status": activity_status,
                    "tahun_fail_sumber": activity_source_year,
                    "kelas_fail_sumber": activity_source_class,
                }
            )
        elif activity_status == "matched_by_name_master_class_used":
            class_differences.append(
                {
                    "nama": name,
                    "tahun": year_label,
                    "kelas_master": class_label,
                    "kelas_fail_sumber": activity_source_class,
                    "rumah_sukan": house,
                    "unit_beruniform": unit_beruniform,
                    "sukan_permainan": sukan_permainan,
                    "kelab_persatuan": kelab_persatuan,
                    "status": activity_status,
                }
            )
        elif activity_status == "belum_assign_rumah":
            unassigned_house.append(
                {
                    "nama": name,
                    "tahun": year_label,
                    "kelas_master": class_label,
                    "rumah_sukan": house,
                    "status": activity_status,
                    "tahun_fail_sumber": activity_source_year,
                    "kelas_fail_sumber": activity_source_class,
                }
            )

        private_record = {
            "id_murid": row.get("ID MURID", "").strip(),
            "no_pengenalan": str(row.get("NO. PENGENALAN", "")).strip(),
            "nama": name,
            "nama_key": name,
            "tahun": year_label,
            "tahun_raw": year_raw,
            "kelas": class_label,
            "kelas_key": class_key,
            "jantina": normalize_text(row.get("JANTINA")).title(),
            "kaum": normalize_text(row.get("KAUM")).title(),
            "agama": normalize_text(row.get("AGAMA")).title(),
            "penjaga_1": normalize_name(row.get("PENJAGA 1")),
            "no_pengenalan_penjaga_1": str(row.get("NO. PENGENALAN PENJAGA 1", "")).strip(),
            "telefon_penjaga_1": str(row.get("NO. TEL. BIMBIT PENJAGA 1", "")).strip(),
            "penjaga_2": normalize_name(row.get("PENJAGA 2")),
            "no_pengenalan_penjaga_2": str(row.get("NO. PENGENALAN PENJAGA 2", "")).strip(),
            "telefon_penjaga_2": str(row.get("NO. TEL. BIMBIT PENJAGA 2", "")).strip(),
            "rumah_sukan": house,
            "unit_beruniform": unit_beruniform,
            "sukan_permainan": sukan_permainan,
            "kelab_persatuan": kelab_persatuan,
            "aktiviti_status": activity_status,
            "aktiviti_source_year": activity_source_year,
            "aktiviti_source_class": activity_source_class,
        }
        private_records.append(private_record)

        public_records.append(
            {
                "nama": private_record["nama"],
                "nama_key": private_record["nama_key"],
                "tahun": private_record["tahun"],
                "kelas": private_record["kelas"],
                "jantina": private_record["jantina"],
                "rumah_sukan": private_record["rumah_sukan"],
                "unit_beruniform": private_record["unit_beruniform"],
                "sukan_permainan": private_record["sukan_permainan"],
                "kelab_persatuan": private_record["kelab_persatuan"],
                "aktiviti_status": private_record["aktiviti_status"],
            }
        )
        sync_records.append(
            {
                "id_murid": private_record["id_murid"],
                "no_pengenalan": private_record["no_pengenalan"],
                "nama": private_record["nama"],
                "nama_key": private_record["nama_key"],
                "tahun": private_record["tahun"],
                "kelas": private_record["kelas"],
                "jantina": private_record["jantina"],
                "penjaga_1": private_record["penjaga_1"],
                "no_pengenalan_penjaga_1": private_record["no_pengenalan_penjaga_1"],
                "telefon_penjaga_1": private_record["telefon_penjaga_1"],
                "penjaga_2": private_record["penjaga_2"],
                "no_pengenalan_penjaga_2": private_record["no_pengenalan_penjaga_2"],
                "telefon_penjaga_2": private_record["telefon_penjaga_2"],
                "rumah_sukan": private_record["rumah_sukan"],
                "unit_beruniform": private_record["unit_beruniform"],
                "sukan_permainan": private_record["sukan_permainan"],
                "kelab_persatuan": private_record["kelab_persatuan"],
                "aktiviti_status": private_record["aktiviti_status"],
            }
        )

    master_names = {normalize_name(row.get("NAMA")) for row in master_rows}
    unmatched_activity_entries = [
        entry
        for entry in activity_entries
        if entry["source_id"] not in used_activity_ids
        and entry["nama_key"] not in master_names
    ]

    report = {
        "sources": {
            "master_source": str(MASTER_XLSX if MASTER_XLSX.exists() else MASTER_CSV),
            "master_xlsx": str(MASTER_XLSX),
            "master_csv": str(MASTER_CSV),
            "rumah_sukan_files": [str(path) for path in RUMAH_SUKAN_FILES],
            "koko_files": [str(path) for path in KOKO_FILES],
        },
        "summary": {
            "total_murid_master": len(private_records),
            "total_activity_source_rows": len(activity_entries),
            "total_public_records": len(public_records),
            "aktiviti_matched_by_name": sum(
                1 for record in private_records if record["aktiviti_status"] == "matched_by_name"
            ),
            "aktiviti_matched_by_short_name": sum(
                1 for record in private_records if record["aktiviti_status"] == "matched_by_short_name"
            ),
            "class_differences_master_used": sum(
                1
                for record in private_records
                if record["aktiviti_status"] == "matched_by_name_master_class_used"
            ),
            "year_conflicts": sum(
                1
                for record in private_records
                if record["aktiviti_status"] == "matched_by_name_year_conflict"
            ),
            "missing_house": sum(
                1 for record in private_records if record["aktiviti_status"] == "belum_assign_rumah"
            ),
            "ambiguous_name": sum(
                1 for record in private_records if record["aktiviti_status"] == "ambiguous_name"
            ),
            "not_provided": sum(1 for record in private_records if record["aktiviti_status"] == "not_provided"),
            "unmatched_source_rows": len(unmatched_activity_entries),
            "with_rumah_sukan": sum(1 for record in private_records if record["rumah_sukan"]),
            "with_koko": sum(
                1
                for record in private_records
                if record["unit_beruniform"] or record["sukan_permainan"] or record["kelab_persatuan"]
            ),
        },
        "issues": issues,
        "class_differences_master_used": class_differences,
        "unassigned_house": unassigned_house,
        "unmatched_source_rows": unmatched_activity_entries,
    }

    return private_records, {"records": public_records, "sync_records": sync_records, "report": report}


def main() -> None:
    private_records, output = build_database()
    public_records = output["records"]
    sync_records = output["sync_records"]
    report = output["report"]

    PUBLIC_JS.parent.mkdir(parents=True, exist_ok=True)
    PRIVATE_JSON.parent.mkdir(parents=True, exist_ok=True)

    PRIVATE_JSON.write_text(
        json.dumps(private_records, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    REPORT_JSON.write_text(
        json.dumps(report, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    fieldnames = [
        "type",
        "nama",
        "tahun",
        "kelas_master",
        "rumah_sukan",
        "unit_beruniform",
        "sukan_permainan",
        "kelab_persatuan",
        "status",
        "tahun_fail_sumber",
        "kelas_fail_sumber",
        "source_file",
        "source_sheet",
        "source_row",
    ]
    teacher_fieldnames = [
        "kategori",
        "nama",
        "tahun",
        "kelas_dalam_fail_sekolah",
        "kelas_dalam_fail_sukan_koko",
        "rumah_sukan",
        "unit_beruniform",
        "sukan_permainan",
        "kelab_persatuan",
        "catatan_untuk_guru",
    ]

    written_csvs: list[Path] = []

    def write_rows(path: Path, rows: list[dict[str, object]]) -> None:
        target = path
        try:
            csv_file = target.open("w", encoding="utf-8-sig", newline="")
        except PermissionError:
            target = path.with_name(f"{path.stem}_new{path.suffix}")
            csv_file = target.open("w", encoding="utf-8-sig", newline="")

        with csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames, extrasaction="ignore")
            writer.writeheader()
            for item in rows:
                writer.writerow(item)
        written_csvs.append(target)

    review_rows = [{"type": "perlu_semak", **issue} for issue in report["issues"]]
    unassigned_rows = [{"type": "belum_assign_rumah", **item} for item in report["unassigned_house"]]
    class_note_rows = [{"type": "kelas_sumber_berbeza_master_diguna", **item} for item in report["class_differences_master_used"]]
    ignored_rows = [
        {
            "type": "diabaikan_tiada_dalam_master",
            "nama": entry.get("nama", ""),
            "tahun": entry.get("tahun_source", ""),
            "kelas_fail_sumber": entry.get("kelas_source", ""),
            "rumah_sukan": entry.get("rumah_sukan", ""),
            "unit_beruniform": entry.get("unit_beruniform", ""),
            "sukan_permainan": entry.get("sukan_permainan", ""),
            "kelab_persatuan": entry.get("kelab_persatuan", ""),
            "status": "nama_sumber_tidak_diguna_sebab_tiada_dalam_master",
            "source_file": entry.get("source_file", ""),
            "source_sheet": entry.get("source_sheet", ""),
            "source_row": entry.get("source_row", ""),
        }
        for entry in report["unmatched_source_rows"]
    ]

    teacher_rows = []
    for item in unassigned_rows:
        teacher_rows.append(
            {
                "kategori": "Belum assign rumah sukan",
                "nama": item.get("nama", ""),
                "tahun": item.get("tahun", ""),
                "kelas_dalam_fail_sekolah": class_with_year(item.get("tahun"), item.get("kelas_master")),
                "kelas_dalam_fail_sukan_koko": class_with_year(
                    item.get("tahun_fail_sumber"), item.get("kelas_fail_sumber")
                ),
                "rumah_sukan": item.get("rumah_sukan", ""),
                "unit_beruniform": item.get("unit_beruniform", ""),
                "sukan_permainan": item.get("sukan_permainan", ""),
                "kelab_persatuan": item.get("kelab_persatuan", ""),
                "catatan_untuk_guru": (
                    f"Rumah sukan belum diisi untuk murid ini dalam fail sukan. "
                    f"Dalam fail sekolah, kelas murid ialah {class_with_year(item.get('tahun'), item.get('kelas_master'))}."
                ),
            }
        )

    for item in class_note_rows:
        teacher_rows.append(
            {
                "kategori": "Kelas tidak sama antara fail",
                "nama": item.get("nama", ""),
                "tahun": item.get("tahun", ""),
                "kelas_dalam_fail_sekolah": class_with_year(item.get("tahun"), item.get("kelas_master")),
                "kelas_dalam_fail_sukan_koko": class_with_year(item.get("tahun"), item.get("kelas_fail_sumber")),
                "rumah_sukan": item.get("rumah_sukan", ""),
                "unit_beruniform": item.get("unit_beruniform", ""),
                "sukan_permainan": item.get("sukan_permainan", ""),
                "kelab_persatuan": item.get("kelab_persatuan", ""),
                "catatan_untuk_guru": (
                    f"Dalam fail sekolah murid ini kelas {class_with_year(item.get('tahun'), item.get('kelas_master'))}, "
                    f"tetapi dalam fail sukan/koko dia berada di kelas {class_with_year(item.get('tahun'), item.get('kelas_fail_sumber'))}. "
                    f"Sistem ikut kelas dalam fail sekolah."
                ),
            }
        )

    for item in ignored_rows:
        teacher_rows.append(
            {
                "kategori": "Nama tiada dalam fail sekolah",
                "nama": item.get("nama", ""),
                "tahun": item.get("tahun", ""),
                "kelas_dalam_fail_sekolah": "",
                "kelas_dalam_fail_sukan_koko": class_with_year(item.get("tahun"), item.get("kelas_fail_sumber")),
                "rumah_sukan": item.get("rumah_sukan", ""),
                "unit_beruniform": item.get("unit_beruniform", ""),
                "sukan_permainan": item.get("sukan_permainan", ""),
                "kelab_persatuan": item.get("kelab_persatuan", ""),
                "catatan_untuk_guru": (
                    f"Nama ini ada dalam fail sukan/koko kelas {class_with_year(item.get('tahun'), item.get('kelas_fail_sumber'))}, "
                    "tetapi tiada dalam fail sekolah/master murid. Jika murid sudah berpindah/keluar, rekod ini boleh diabaikan."
                ),
            }
        )

    write_rows(REVIEW_CSV, review_rows)
    write_rows(UNASSIGNED_HOUSE_CSV, unassigned_rows)
    write_rows(IGNORED_SOURCE_CSV, ignored_rows)
    write_rows(ISSUES_CSV, review_rows + unassigned_rows + class_note_rows + ignored_rows)
    try:
        teacher_csv = TEACHER_REVIEW_CSV.open("w", encoding="utf-8-sig", newline="")
    except PermissionError:
        TEACHER_REVIEW_FALLBACK = TEACHER_REVIEW_CSV.with_name(f"{TEACHER_REVIEW_CSV.stem}_new{TEACHER_REVIEW_CSV.suffix}")
        teacher_csv = TEACHER_REVIEW_FALLBACK.open("w", encoding="utf-8-sig", newline="")

    with teacher_csv:
        writer = csv.DictWriter(teacher_csv, fieldnames=teacher_fieldnames)
        writer.writeheader()
        for item in teacher_rows:
            writer.writerow(item)
        written_csvs.append(Path(teacher_csv.name))
    PUBLIC_JS.write_text(
        "window.MURID_DATABASE = "
        + json.dumps(public_records, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )
    SYNC_JS.write_text(
        "window.MURID_SYNC_DATABASE = "
        + json.dumps(sync_records, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )

    print(json.dumps(report["summary"], ensure_ascii=False, indent=2))
    print(f"Public data: {PUBLIC_JS}")
    print(f"Sync data: {SYNC_JS}")
    print(f"Private data: {PRIVATE_JSON}")
    print(f"Report: {REPORT_JSON}")
    for path in written_csvs:
        print(f"CSV: {path}")


if __name__ == "__main__":
    main()

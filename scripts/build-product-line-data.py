"""Export the supplied product-line workbook as browser-readable prototype data."""
import json
from pathlib import Path

import openpyxl

root = Path(__file__).resolve().parents[2]
source = root / "需求" / "ai推荐品线" / "product-line-export-王甜甜1-20261203153539.xlsx"
output = Path(__file__).resolve().parents[1] / "assets" / "js" / "data" / "product-lines-export.js"
sheet = openpyxl.load_workbook(source, read_only=True, data_only=True).active
records = []
parent = None
for row in list(sheet.iter_rows(values_only=True))[1:]:
    if not row[0] or not row[1]:
        continue
    child = str(row[0]).startswith(" ")
    if not child:
        parent = row
    records.append({
        "name": str(row[0]).strip(),
        "code": str(row[1]),
        "parentCode": str(parent[1]) if child and parent else None,
        "parentName": str(parent[0]).strip() if child and parent else None,
        "note": row[8] or "",
        "status": row[7] or "",
        "owner": row[3] or "",
        "quality": row[4] or "",
        "supply": row[5] or "",
        "check": row[6] or "否",
        "editor": row[9] or "",
        "time": row[10] or "",
    })
output.write_text("window.productLineCatalog = " + json.dumps(records, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print(f"Exported {len(records)} product lines to {output}")

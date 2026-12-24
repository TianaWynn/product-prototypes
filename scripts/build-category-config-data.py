"""Build a compact, read-only seed for the category configuration prototype."""
import csv
import json
from pathlib import Path

repo = Path(__file__).resolve().parents[1]
source = repo.parent / '需求' / '品线品类整理' / 'sqllab_BSl7L6D9Gsm_20261204_134059.csv'
target = repo / 'assets' / 'js' / 'data' / 'category-config-data.js'
records = []
with source.open(encoding='utf-8-sig', newline='') as f:
    for row in csv.DictReader(f):
        ids = row['full_id_path'].strip('>').split('>')
        records.append({
            'id': row['category_id'],
            'parentId': ids[-2] if len(ids) > 1 else '',
            'name': row['category_name'],
            'path': row['full_name_path_cn'].strip('>'),
            'level': len(ids),
            'leaf': row['is_leaf'] == '1',
            'status': '待删除' if row['pending_delete'] == '1' else '启用',
        })
target.write_text('window.categoryConfigSeed=' + json.dumps(records, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(f'{len(records)} categories -> {target}')

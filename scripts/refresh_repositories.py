import json
import os
from pathlib import Path
from urllib.request import Request, urlopen

target = Path(__file__).resolve().parents[1] / 'content/repositories.json'
headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'portfolio-build'}
if os.environ.get('GH_TOKEN'):
    headers['Authorization'] = 'Bearer ' + os.environ['GH_TOKEN']
try:
    rows = []
    page = 1
    while True:
        url = f'https://api.github.com/users/frankwang98/repos?type=owner&per_page=100&page={page}'
        with urlopen(Request(url, headers=headers), timeout=25) as response:
            batch = json.load(response)
        if not isinstance(batch, list):
            raise ValueError('Unexpected API response')
        for r in batch:
            if r.get('private') is not False or r.get('owner', {}).get('login') != 'frankwang98':
                continue
            rows.append({k: r.get(k) for k in ('name', 'description', 'archived', 'fork', 'language', 'topics', 'pushed_at')})
        if len(batch) < 100:
            break
        page += 1
    if not rows:
        raise ValueError('Empty public repository list')
    rows.sort(key=lambda r: r.get('pushed_at') or '', reverse=True)
    tmp = target.with_suffix('.tmp')
    tmp.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + '\n')
    tmp.replace(target)
    print(f'Refreshed {len(rows)} public repositories')
except Exception as exc:
    print(f'::warning::Repository refresh failed; using previous snapshot ({type(exc).__name__})')
    if not target.is_file():
        raise

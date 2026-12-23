# /// script
# requires-python = ">=3.12"
# dependencies = ["jsonschema"]
# ///
"""Đo một chủ đề Short có đáng làm không, bằng API chính thức của YouTube (chỉ đọc).

Trả lời hai câu: kênh nhỏ như mình làm chủ đề này thường được bao nhiêu lượt, và chủ đề đang đông tới đâu.

  uv run projects/meo_ham_hoc/research/_cong_cu/do_chu_de.py <chủ đề.txt> [--tu YYYY-MM-DD] [--ra kq.jsonl] [--top 5]

File chủ đề, mỗi dòng:  tên | từ khóa 1 ; từ khóa 2 | regex tiêu đề phải khớp (lọc video lạc đề)
Hạn mức: 100 đơn vị mỗi từ khóa, 10.000 đơn vị/ngày, dùng chung với `yt_analytics.py pull` → tối đa ~60 từ khóa/ngày.
Đọc kết quả: YouTube xếp video nhiều lượt lên trước nên số tuyệt đối đẹp hơn thực tế; chỉ dùng để SO các chủ đề với nhau.
"""
import argparse, json, re, sys
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = next(p for p in Path(__file__).resolve().parents if (p / 'STUDIO_RULES.md').exists())
sys.path.insert(0, str(ROOT / 'pipelines'))
import yt_analytics as M  # noqa: E402

p = argparse.ArgumentParser()
p.add_argument('file', type=Path)
p.add_argument('--project', default=Path(__file__).resolve().parents[2].name)
p.add_argument('--tu', default=(date.today() - timedelta(days=130)).isoformat(), help='chỉ tính Short đăng từ ngày này')
p.add_argument('--ra', type=Path)
p.add_argument('--top', type=int, default=5)
a = p.parse_args()
M.use_project(a.project)
CD = [[x.strip() for x in l.split('|', 2)] for l in a.file.read_text(encoding='utf-8').splitlines() if l.count('|') >= 2]


def tim(q: str) -> list[str]:
    j = M.api_get(M.DATA_API + 'search', {'part': 'id', 'q': q, 'type': 'video', 'videoDuration': 'short', 'regionCode': 'VN',
                                          'relevanceLanguage': 'vi', 'order': 'relevance', 'maxResults': 50, 'publishedAfter': f'{a.tu}T00:00:00Z'})
    return [i['id']['videoId'] for i in j.get('items', [])]


def theo_lo(loai: str, part: str, ids: list[str]) -> list[dict]:
    lo = [ids[i:i + 50] for i in range(0, len(ids), 50)]
    with ThreadPoolExecutor(4) as ex:
        return [x for j in ex.map(lambda b: M.api_get(M.DATA_API + loai, {'part': part, 'id': ','.join(b), 'maxResults': 50}), lo) for x in j.get('items', [])]


M.access_token()  # làm mới phiên một lần trước khi chạy song song
tk = [(i, q.strip()) for i, c in enumerate(CD) for q in c[1].split(';') if q.strip()]
with ThreadPoolExecutor(4) as ex:
    kq = list(ex.map(lambda t: (t[0], tim(t[1])), tk))
V = {v['id']: v for v in theo_lo('videos', 'snippet,statistics,contentDetails', sorted({i for _, L in kq for i in L}))}
C = {c['id']: int(c['statistics'].get('subscriberCount', 0)) for c in theo_lo('channels', 'statistics', sorted({v['snippet']['channelId'] for v in V.values()}))}
now = datetime.now(timezone.utc)
giua = lambda v: sorted(v)[len(v) // 2] if v else 0
so = lambda v: f'{v:,.0f}'.replace(',', '.')
rows = []
for i, (ten, _, rx) in enumerate(CD):
    seen = {x for j, L in kq if j == i for x in L}
    L = []
    for x in seen:
        v = V.get(x)
        if not v or not re.search(rx, v['snippet']['title'], re.I) or M.iso_dur(v['contentDetails'].get('duration', '')) > 185:
            continue
        L.append({'chu_de': ten, 'id': x, 't': v['snippet']['title'], 'ngay': v['snippet']['publishedAt'][:10], 'd': M.iso_dur(v['contentDetails'].get('duration', '')),
                  'v': int(v['statistics'].get('viewCount', 0)), 'kenh': v['snippet']['channelTitle'], 'sub': C.get(v['snippet']['channelId'], 0)})
    rows += L
    tuoi = lambda r: (now - datetime.fromisoformat(r['ngay'] + 'T00:00:00+00:00')).days
    print(f'\n## {ten}: {len(L)} Short khớp (từ {a.tu}) · 7 ngày qua {sum(tuoi(r) <= 7 for r in L)} · 31 ngày qua {sum(tuoi(r) <= 31 for r in L)}')
    for n, lo, hi in (('< 1.000 người đăng ký', 0, 1e3), ('1.000–10.000', 1e3, 1e4), ('≥ 10.000', 1e4, 1e12)):
        v = [r['v'] for r in L if lo <= r['sub'] < hi]
        if v:
            print(f'   {n:<22} {len(v):>3} Short · giữa {so(giua(v)):>9} · từ 10 nghìn: {sum(x >= 1e4 for x in v):>2} ({100 * sum(x >= 1e4 for x in v) / len(v):.0f}%) · từ 100 nghìn: {sum(x >= 1e5 for x in v):>2} · lớn nhất {so(max(v))}')
    for r in sorted(L, key=lambda r: -r['v'])[:a.top]:
        print(f"   {so(r['v']):>11} · {r['ngay']} · {r['d']:>3} s · {so(r['sub']):>10} sub · {r['kenh'][:22]} · {r['id']} {r['t'][:70]}")
if a.ra:
    a.ra.write_text('\n'.join(json.dumps(r, ensure_ascii=False) for r in rows) + '\n', encoding='utf-8')
print(f'\n{len(tk)} từ khóa ≈ {len(tk) * 100 + (len(V) + len(C)) // 50 + 2} đơn vị hạn mức')

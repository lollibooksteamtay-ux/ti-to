# Kiem do dai tung file giong: bat file rong, cut, hoac dinh cau khac. Chay: node tools/liet-ke.js | python tools/kiem-giong.py
import sys, json, os, subprocess
from concurrent.futures import ThreadPoolExecutor
sys.stdin.reconfigure(encoding='utf-8'); sys.stdout.reconfigure(encoding='utf-8')
ls = [l for l in json.load(sys.stdin) if os.path.exists(l['file'])]
def dai(l):
    try: return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', l['file']], capture_output=True, text=True).stdout)
    except ValueError: return 0
with ThreadPoolExecutor(4) as ex: ds = list(ex.map(dai, ls))
for l, d in zip(ls, ds):
    tieng = len(l['text'].split())
    lo, hi = (.2, 1.6) if l['slow'] else (.13 * tieng, .5 * tieng + 1)
    if not lo <= d <= hi: print('NGHI', round(d, 2), l['text'], l['file'])
print(len(ls), 'file, tong', round(sum(ds)), 'giay')

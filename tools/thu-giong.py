# Thu giong doc mien phi (Edge TTS). Chay: node tools/liet-ke.js | <python co edge_tts> tools/thu-giong.py
# Gop ~10 cau moi lan goi (dich vu gioi han so lan goi), roi cat theo moc cau. Chi thu cau chua co file;
# muon thu lai cau nao thi xoa mp3 cua cau do. Tham so = so giay chay toi da (mac dinh 55), con thieu thi chay lai.
import sys, json, os, asyncio, subprocess, time, re
import edge_tts
sys.stdin.reconfigure(encoding='utf-8'); sys.stdout.reconfigure(encoding='utf-8')
V = {'vi': 'vi-VN-HoaiMyNeural', 'en': 'en-US-JennyNeural'}; GIAY = int(sys.argv[1]) if len(sys.argv) > 1 else 55; LO = int(sys.argv[2]) if len(sys.argv) > 2 else 10; HET = time.time() + GIAY
TRIM = 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.12,areverse'
dem = {'goi': 0, 'rong': 0, 'lech': 0}; sem = asyncio.Semaphore(1 if GIAY > 60 else 3)  # chay lau thi goi tung lo mot cho nhe dich vu
chu = lambda s: re.sub(r'\W+', '', s).lower()
async def goi(lo):
    b, moc = b'', []
    async for c in edge_tts.Communicate('\n'.join(l['text'] for l in lo), V[lo[0]['lang']], rate='-25%' if lo[0]['slow'] else '-8%', boundary='SentenceBoundary').stream():
        if c['type'] == 'audio': b += c['data']
        else: moc.append((c['offset'] / 1e7, (c['offset'] + c['duration']) / 1e7, c['text']))
    return b, moc
def khop(lo, moc):  # ghep moc cau vao tung cau thoai; lech chu nao la bo ca lo
    ra, i = [], 0
    for l in lo:
        a, acc = i, ''
        while i < len(moc) and len(acc) < len(chu(l['text'])): acc += chu(moc[i][2]); i += 1
        if acc != chu(l['text']): return None
        ra.append((moc[a][0], moc[i - 1][1]))
    return ra if i == len(moc) else None
async def lam(lo):
    async with sem:
        while time.time() < HET:
            dem['goi'] += 1
            try: b, moc = await asyncio.wait_for(goi(lo), 20)
            except Exception: dem['rong'] += 1; await asyncio.sleep(6 if GIAY > 60 else 1.5); continue
            t = khop(lo, moc)
            if not t: dem['lech'] += 1; print('lech:', [m[2] for m in moc][:4]); return
            tam = f"audio/lo-{abs(hash(lo[0]['file']))}.tam"; open(tam, 'wb').write(b)
            for k, l in enumerate(lo):
                a = 0 if k == 0 else (t[k - 1][1] + t[k][0]) / 2; z = t[k][1] + 1 if k == len(lo) - 1 else (t[k][1] + t[k + 1][0]) / 2
                p = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tam, '-af', f'atrim={a:.3f}:{z:.3f},asetpts=PTS-STARTPTS,' + TRIM, '-ac', '1', '-ar', '24000', '-b:a', '48k', '-f', 'mp3', l['file'] + '.tam'])
                if p.returncode == 0: os.replace(l['file'] + '.tam', l['file'])
            os.remove(tam); print('xong lo', lo[0]['text'], flush=True); return
async def main():
    ls = json.load(sys.stdin); json.dump(sorted(l['file'] for l in ls), open('audio/list.json', 'w'))
    nhom = {}
    for l in ls:
        if not os.path.exists(l['file']): nhom.setdefault((l['lang'], l['slow']), []).append(l)
    await asyncio.gather(*[lam(g[i:i + LO]) for g in sorted(nhom.values(), key=len) for i in range(0, len(g), LO)])
    con = [l['text'] for l in ls if not os.path.exists(l['file'])]
    print(len(ls), 'cau, con thieu', len(con), con[:4], dem)
asyncio.run(main())

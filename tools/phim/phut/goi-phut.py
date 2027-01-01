# goi-phut.py <kho> <P>/lam: chép phim, ảnh, tiếng của các phim một phút vào kho, ghi phimphut.js và mục lục audio/us.json
import sys, os, json, shutil
R, D = sys.argv[1:3]; B = '0123456789abcdefghijklmnopqrstuvwxyz'; js = lambda x: json.dumps(x, ensure_ascii=False)
def b36(n):
    s = ''
    while True:
        n, r = divmod(n, 36); s = B[r]+s
        if not n: return s
def hid(s):
    h = 5381
    for c in s: h = ((h*33) ^ ord(c)) & 0xffffffff
    return b36(h)
so = lambda x: f'{x:.3f}'.rstrip('0').rstrip('.')
idx = json.load(open(R+'/audio/us.json')); O = []; c = 0
for n in sorted(r[0] for r in json.load(open(D+'/phut.json'))):
    k = f'p-{n}'; m = json.load(open(f'{D}/moc-xong/{k}.json')); N = json.load(open(f'{D}/am/{k}.json')); assert len(N) == len(m['l']) and sum(N) == os.path.getsize(f'{D}/am/{k}.mp3'), k
    L = ['['+','.join([js(w), js(t), js(v), so(a), so(b), js(''.join(b36(min(1295, max(0, round(x*50)))).rjust(2, '0') for x in g))])+']' for w, t, a, b, g, v in m['l']]; c += len(L)
    O.append(f"{js(k)}:{{t:{js(m['t'])},c:{m['c']},d:{m['d']},s:{json.dumps(m['s'], separators=(',', ':'))},n:{json.dumps(m['n'], separators=(',', ':'))},l:[\n"+',\n'.join(L)+']}')
    shutil.copyfile(f'{D}/ra/{k}.mp4', f'{R}/video/{k}.mp4'); shutil.copyfile(f'{D}/am/{k}.mp3', f'{R}/audio/us/{k}.mp3'); [shutil.copyfile(f'{D}/anh/{k}.{e}', f'{R}/video/{k}.{e}') for e in ('jpg', 'webp')]
    idx[k] = ' '.join(f'{hid(u[1])}:{b36(x)}' for u, x in zip(m['l'], N))
open(R+'/phimphut.js', 'w', encoding='utf8').write('// Lời thoại và mốc giờ của các phim một phút "English in a Minute" (VOA Learning English, learningenglish.voanews.com, thuộc phạm vi công cộng). Tạo bằng tools/phut, cách ghi như phim.js.\nObject.assign(CANH,{\n'+',\n'.join(O)+'\n});\n')
json.dump(idx, open(R+'/audio/us.json', 'w'), separators=(',', ':'), ensure_ascii=False); print(len(O), 'phim', c, 'câu', os.path.getsize(R+'/phimphut.js')//1024, 'KB')

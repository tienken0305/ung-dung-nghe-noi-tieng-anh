# khung.py <repo> <thư mục ra> <phần/tổng>: mỗi cảnh trong phim.js lấy một khung hình có mặt người rõ nhất, xếp dọc thành một file video/<bài>.webp (ô 288x180)
import sys, os, re, json, subprocess, numpy as np, cv2
R, O = sys.argv[1:3]; a, b = map(int, sys.argv[3].split('/')); os.makedirs(O, exist_ok=True); W, H, OW, OH = 640, 262, 288, 180
C = cv2.CascadeClassifier(cv2.data.haarcascades+'haarcascade_frontalface_alt2.xml'); E = cv2.CascadeClassifier(cv2.data.haarcascades+'haarcascade_eye.xml')
src = open(R+'/phim.js', encoding='utf8').read(); src = src[src.index('const CANH='):]; J = json.loads(subprocess.run(['node', '-e', "const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';this.C=CANH',c);process.stdout.write(JSON.stringify(c.C))", R+'/phim.js'], capture_output=True, text=True).stdout)
def khung(k, t):
    r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', f'{R}/video/{k}.mp4', '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.uint8).reshape(H, W, 3) if len(r) == W*H*3 else None
def chon(k, L):
    best = (-1, None, W/2); D = sorted(L, key=lambda x: x[3]-x[4])[:7]; T = [x[3]+(x[4]-x[3])*p for x in D for p in ((.5,) if len(D) > 4 else (.3, .7))]
    for t in T:
        f = khung(k, t)
        if f is None: continue
        g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); F = [x for x in C.detectMultiScale(g, 1.1, 5, minSize=(30, 30))]; net = cv2.Laplacian(g, cv2.CV_64F).var(); sang = g.mean(); d = 8; cx = W/2
        for x, y, w, h in F: d += min(w, 120)*(1+.35*min(len(E.detectMultiScale(g[y:y+h//2+h//8, x:x+w], 1.1, 4)), 2))*(1 if y > 6 else .5)
        if F: cx = float(np.average([x+w/2 for x, y, w, h in F], weights=[w for x, y, w, h in F]))
        d *= min(1, net/60)*(1 if 60 < sang < 205 else .5)
        if d > best[0]: best = (d, f, cx)
    _, f, cx = best; w = int(H*1.6); x = int(min(max(0, cx-w/2), W-w)); return cv2.resize(f[:, x:x+w], (OW, OH), interpolation=cv2.INTER_AREA)
for i, k in enumerate(J):
    if i % b != a: continue
    s = J[k].get('s') or [0]; l = J[k]['l']; cv2.imwrite(f'{O}/{k}.webp', np.vstack([chon(k, l[x:(s[j+1] if j+1 < len(s) else len(l))]) for j, x in enumerate(s)]), [cv2.IMWRITE_WEBP_QUALITY, 62]); print(k, len(s), os.path.getsize(f'{O}/{k}.webp'), flush=True)

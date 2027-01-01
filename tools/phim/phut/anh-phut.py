# anh-phut.py <P>/lam <phần/tổng>: ảnh bìa 480x300 (jpg) và dải khung hình từng cảnh 288x180 (webp) của các phim một phút, chọn khung có mặt người rõ nhất trong đoạn hội thoại
import sys, os, json, subprocess, numpy as np, cv2, glob
D = sys.argv[1]; a, b = map(int, sys.argv[2].split('/'))
C = cv2.CascadeClassifier(cv2.data.haarcascades+'haarcascade_frontalface_alt2.xml'); Cp = cv2.CascadeClassifier(cv2.data.haarcascades+'haarcascade_profileface.xml')
def khung(k, t, W, H, s0, c):
    r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', f'{t+s0:.2f}', '-i', f'{D}/goc/{k}.mp4', '-frames:v', '1', '-vf', f'crop=iw:trunc(ih*{c}/2)*2:0:0,scale={W}:{H}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.uint8).reshape(H, W, 3) if len(r) == W*H*3 else None
def diem(f):
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); W = f.shape[1]; F = [tuple(x) for x in C.detectMultiScale(g, 1.1, 5, minSize=(46, 46))]
    for q, lat in ((g, 0), (cv2.flip(g, 1), 1)):
        for x, y, w, h in Cp.detectMultiScale(q, 1.1, 5, minSize=(46, 46)):
            x = W-x-w if lat else x
            if not any(abs(x+w/2-(u+m/2)) < m*.7 for u, v, m, n in F): F.append((x, y, w, h))
    net = cv2.Laplacian(g, cv2.CV_64F).var(); sang = g.mean(); return sum(min(w, 170) for x, y, w, h in F[:3])*min(1, net/90)*(1 if 55 < sang < 215 else .4)+4, F
def chon(k, L, W, H, s0, c):
    best = (-1, None, W/2)
    for u in L:
        for p in ((.35, .7) if len(L) < 6 else (.5,)):
            f = khung(k, u[2]+(u[3]-u[2])*p, W, H, s0, c)
            if f is None: continue
            d, F = diem(f); cx = float(np.average([x+w/2 for x, y, w, h in F], weights=[w for x, y, w, h in F])) if F else W/2
            if d > best[0]: best = (d, f, cx)
    return best
def cat(f, cx, ow, oh):
    H, W = f.shape[:2]; w = min(W, int(H*1.6)); x = int(min(max(0, cx-w/2), W-w)); return cv2.resize(f[:, x:x+w], (ow, oh), interpolation=cv2.INTER_AREA)
for i, p in enumerate(sorted(glob.glob(D+'/moc-xong/p-*.json'))):
    if i % b != a: continue
    k = os.path.basename(p)[:-5]; m = json.load(open(p)); W = 852; H = int(W*9/16*m['c']/2)*2; s0 = m['seg'][0][0]; L = m['l']; noi = [u for u in L if u[0] not in ('Host', 'Voice') and u[3]-u[2] > .8] or L
    d, f, cx = chon(k, noi[:8], W, H, s0, m['c']); cv2.imwrite(f'{D}/anh/{k}.jpg', cat(f, cx, 480, 300), [cv2.IMWRITE_JPEG_QUALITY, 80, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
    S = m['s']; O = []
    for j, x in enumerate(S):
        z = L[x:(S[j+1] if j+1 < len(S) else len(L))]; q = [u for u in z if u[0] not in ('Host', 'Voice') and u[3]-u[2] > .8] or z; e, g, c2 = chon(k, q[:6], W, H, s0, m['c']); O.append(cat(g, c2, 288, 180))
    cv2.imwrite(f'{D}/anh/{k}.webp', np.vstack(O), [cv2.IMWRITE_WEBP_QUALITY, 62]); print(k, round(d), os.path.getsize(f'{D}/anh/{k}.jpg'), flush=True)

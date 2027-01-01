# lap.py <P> <ra>: ghép lời dịch (loi-*.txt) với mốc giờ (cau/, cat/) của các phim một phút.
# Ghi <ra>/moc-xong/p-<n>.json {seg,d,g,c,s,n,l:[[người, câu, giây đầu, giây cuối, mốc từ, nghĩa]],t} và <ra>/phut.json [[n, thành ngữ, nghĩa, ghi chú, việc nói, câu chính, mã VOA]]
# Dòng dịch: <người> <số câu trong cau/>[+số…][=câu tiếng Anh, chỗ ngắt ghi " / "][>chữ đầu của phần sau]… | nghĩa [| nghĩa phần 2]. Dấu * trước nghĩa: câu có thành ngữ.
import sys, os, re, json, glob, difflib
P, R = sys.argv[1:3]; os.makedirs(R+'/moc-xong', exist_ok=True)
AI = {'H': 'Host', 'V': 'Voice', 'M': 'Man', 'W': 'Woman', 'F': 'Friend', 'A': 'Anna', 'J': 'Jonathan', 'D': 'Dan'}
T = [l.rstrip('\n').split('\t') for l in open(P+'/thutu.txt', encoding='utf8')]
gon = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'")).strip("'")
tach = lambda t: t.split()

def khop(W, t0, te, chu):
    """W: từ máy nghe được, t0: giây của từng từ, te: giây hết câu, chu: các từ của câu đúng -> giây của từng từ đúng"""
    A = [gon(w) for w in W]; B = [gon(w) for w in chu]; O = [None]*len(B)
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if tag == 'equal':
            for k in range(i2-i1): O[j1+k] = t0[i1+k]
        elif tag == 'replace':
            for k in range(j2-j1): O[j1+k] = t0[i1+min(i2-i1-1, k*(i2-i1)//(j2-j1))] if (j2-j1) >= 1 else None
    if O[0] is None: O[0] = t0[0]
    i = 0
    while i < len(O):
        if O[i] is None:
            j = i
            while j < len(O) and O[j] is None: j += 1
            a = O[i-1]; b = O[j] if j < len(O) else te
            for k in range(i, j): O[k] = a+(b-a)*(k-i+1)/(j-i+1)
            i = j
        i += 1
    for k in range(1, len(O)): O[k] = max(O[k], O[k-1]+.02)
    return O

PH = []; loi = 0
for f in sorted(glob.glob(P+'/loi-*.txt')):
    for b in re.split(r'(?m)^#', open(f, encoding='utf8').read())[1:]:
        D = b.strip('\n').split('\n'); h = D[0].split('|'); n = int(h[0]); ten, nghia, ghi, viec = h[1:5]
        C = json.load(open(f'{P}/cau/{n}.json')); K = json.load(open(f'{P}/cat/{n}.json')); s0 = K['s']; L = []; chinh = None
        for x in D[1:]:
            if not x.strip(): continue
            trai, *vi = [y.strip() for y in x.split('|')]; m = re.match(r'([A-Z]) (\d+(?:\+\d+)*)(.*)$', trai); assert m, (n, x)
            ai, so, duoi = m[1], [int(y) for y in m[2].split('+')], m[3]
            W = []; t0 = []
            for i in so:
                w = tach(C[i][0]); tt = C[i][3]
                if len(w) != len(tt): print('LỆCH TỪ', n, i, len(w), len(tt), C[i][0]); loi += 1; tt = (tt+[tt[-1]]*len(w))[:len(w)]
                W += w; t0 += tt
            te = C[so[-1]][2]
            if duoi.startswith('='): ph = [y.strip() for y in duoi[1:].split(' / ')]
            else:
                c = ' '.join(C[i][0].strip() for i in so); ph = []
                for g in [y.strip() for y in duoi.split('>') if y.strip()]:
                    k = c.find(' '+g); assert k >= 0, (n, 'không thấy', g, 'trong', c); ph.append(c[:k].strip()); c = c[k+1:]
                ph.append(c)
            if len(ph) != len(vi): print('LỆCH PHẦN', n, x[:90], len(ph), len(vi)); loi += 1; continue
            chu = [w for y in ph for w in tach(y)]; G = khop(W, t0, te, chu); i = 0
            for j, (en, v) in enumerate(zip(ph, vi)):
                k = len(tach(en)); g = G[i:i+k]; i += k; het = te if j == len(ph)-1 else G[i]-.03
                if v.startswith('*'): v = v[1:].strip(); chinh = len(L)
                L.append([AI[ai], en, g[0]-s0, het-s0, [y-s0 for y in g], v, j < len(ph)-1])
        if chinh is None: print('THIẾU CÂU CHÍNH', n, ten); loi += 1; chinh = 0
        # nới hai mép câu vào khoảng lặng
        d = round(K['t']-s0, 3)
        for i, u in enumerate(L):
            tr = L[i-1][3] if i else 0; u[2] = max(0, tr if u[2]-tr < .03 else u[2]-min(.12, (u[2]-tr)*.6))
        for i, u in enumerate(L):
            sau = L[i+1][2] if i+1 < len(L) else d; u[3] = min(sau, d, u[3]+.12)
        M = [[a, en, round(x, 2), round(y, 2), [round(max(0, z-x), 3) for z in g], v] for a, en, x, y, g, v, _ in L]
        # cảnh: cắt đôi ở chỗ gần giữa phim nhất mà không chia đôi một câu; ưu tiên lúc đổi người nói
        S = [0]
        if d > 34:
            best = min((i for i in range(2, len(L)-1) if not L[i-1][6]), key=lambda i: abs(M[i][2]-d/2)-(2.5 if L[i][0] != L[i-1][0] else 0)); S = [0, best]
        # lượt chép: gom câu ngắn của cùng một người, không quá 14 từ và 7,2 giây
        N = [0]
        for i in range(1, len(M)):
            j = N[-1]; tu = sum(len(tach(M[x][1])) for x in range(j, i+1)); dai = M[i][3]-M[j][2]; ngan = len(tach(M[i][1])) <= 4 or len(tach(M[i-1][1])) <= 4 or L[i-1][6]
            if i in S or M[i][0] != M[i-1][0] or tu > 14 or dai > 7.2 or not ngan: N.append(i)
        json.dump({'seg': [[s0, K['t']]], 'd': d, 'g': K['g'], 'c': K['c'], 's': S, 'n': N, 'l': M, 't': ten}, open(f'{R}/moc-xong/p-{n}.json', 'w'), ensure_ascii=False)
        PH.append([n, ten, nghia, ghi, viec, chinh, T[n-1][0]]); xa = [M[i][3]-M[i][2] for i in range(len(M))]
        print(n, ten, f'{d}s', len(M), 'câu, cảnh', S, 'lượt', len(N), 'câu chính:', M[chinh][1], '| dài nhất', round(max(xa), 1), 'ngắn nhất', round(min(xa), 2))
json.dump(PH, open(R+'/phut.json', 'w'), ensure_ascii=False, indent=0); print('lỗi', loi)

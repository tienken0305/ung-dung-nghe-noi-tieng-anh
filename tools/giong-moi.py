"""Thu giọng đọc mới cho các câu trong bài (giọng Mỹ), rồi gói thành audio/tn/*.mp3 và audio/tn.json. App tìm ở đây trước, không có mới dùng audio/us.

Giọng: Supertonic 3 (mã nguồn và gói cho sherpa-onnx theo giấy phép MIT), lên xuống giọng gần bằng người thật, giọng cũ (tools/voices.py) nghe đều đều hơn.
Từ lẻ và cặp âm vẫn dùng giọng cũ, vì bộ cũ cho ghi rõ từng âm.
  pip install sherpa-onnx numpy num2words lameenc
  bộ giọng: https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2
  tai nghe: https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models (sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8)
  node tools/voice-text.js > texts.json
  python tools/giong-moi.py thu texts.json <bộ giọng> <tai nghe> <thư mục tạm> 0/3    # thu phần 0 trong 3 phần, chạy lại thì chỉ thu câu còn thiếu
  python tools/giong-moi.py goi texts.json <thư mục tạm>                                # gói những bài đã thu đủ câu
Câu nào cũng được máy nghe lại: sai chữ, đều giọng quá hay nói nhanh quá thì đọc lại, tối đa ba lần, rồi giữ bản tốt nhất.
"""
import sys, os, re, json, time, hashlib
import numpy as np

SR = 24000
# vai -> (giọng số mấy, tốc độ)
CAST = {'w1': (2, .95), 'w2': (1, .86), 'w3': (0, .9), 'w4': (4, .92), 'w5': (3, .86), 'm1': (5, .9), 'm2': (8, .9), 'm3': (9, .95)}
key = lambda t, v: hashlib.sha1(json.dumps([t, CAST[v], 'st3-1'], ensure_ascii=False).encode()).hexdigest()[:20]
cau = lambda it: len(it) < 3 or it[2] != 'word'
# chữ bộ giọng hay đọc sai -> cách viết cho nó đọc đúng: phở đọc như người Mỹ nói (vần với fun), Huế không đọc thành hue (màu sắc)
DOC = {'latte': 'lah-tay', 'pho': 'phuh', 'banh mi': 'bahn mee', 'banh chung': 'bahn choong', 'toonie': 'toony', 'Hue': 'Hway', 'Hoa': 'Hwah', 'Huy': 'Hwee', 'Minh': 'Min', 'Saigon': 'Sigh-gon'}
def viet(t): # tên An của người Việt không đọc như mạo từ an
    t = re.sub(r"(I'm|name is|name's|This is) An\b", r'\1 Ahn', t.replace('’', "'").replace('…', '.'))
    return re.sub(r'\b('+'|'.join(DOC)+r')\b', lambda m: DOC[m[0]], t)

def jobs(P):
    """bài khởi động và tháng 1 trước, rồi các gói dùng quanh năm, rồi các tháng sau"""
    def luot(p):
        if not re.match(r'b-\d', p): return 2, 0 # b-h-1, b-l-1: bài của hai con đường đi học và đi làm
        m, d = map(int, p[2:].split('-')); return (m if m < 2 else m+3), d
    return list(dict.fromkeys((it[0], it[1]) for p in sorted(P, key=lambda p: luot(p['id'])) for it in p['items'] if cau(it)))

# ---- so chữ máy nghe được với chữ trong bài ----
RUT = {'gonna': 'going to', 'wanna': 'want to', 'ok': 'okay', "'cause": 'because', 'mum': 'mom', 'kilometres': 'kilometers', 'favourite': 'favorite', 'colour': 'color'}
def chuan(t):
    from num2words import num2words as nw
    t = t.lower().replace('’', "'"); t = re.sub(r'\$ ?(\d+)', lambda m: nw(int(m[1]))+' dollars', t); t = re.sub(r'\b(\d{1,2}):(\d\d)\b', lambda m: nw(int(m[1]))+' '+(nw(int(m[2])) if m[2] != '00' else "o'clock"), t)
    t = re.sub(r'\d+', lambda m: ' '+nw(int(m[0]))+' ', t); return ' '.join(RUT.get(w, w) for w in re.sub(r"[^a-z' ]", ' ', t.replace('-', ' ')).split()).replace("'", '').split()
def sai(want, got):
    a, b = chuan(want), chuan(got); p = list(range(len(b)+1))
    for i, x in enumerate(a, 1):
        q = [i]
        for j, y in enumerate(b, 1): q.append(min(p[j]+1, q[-1]+1, p[j-1]+(x != y)))
        p = q
    return p[-1]

# ---- tiếng ----
def lay_mau(a, sr, to):
    F = np.fft.rfft(a); F[np.fft.rfftfreq(len(a), 1/sr) > to*.48] = 0; b = np.fft.irfft(F, len(a)); return np.interp(np.arange(int(len(a)*to/sr))*sr/to, np.arange(len(b)), b).astype(np.float32)
def cat(a, sr):
    H = sr//100; m = len(a)//H; r = np.sqrt(np.mean(a[:m*H].reshape(m, H)**2, axis=1)); k = np.where(r > max(r.max()*.02, 1e-3))[0]; return a[max(0, k[0]-3)*H:min(m, k[-1]+9)*H] if len(k) else a
def len_xuong(x):
    """giọng lên xuống rộng bao nhiêu nửa cung (độ lệch chuẩn): người thật trong phim VOA chừng 3,6"""
    a = x*(.1/np.sqrt(np.mean(x*x)+1e-9)); N = 640; out = []
    for i in range(0, len(a)-N, 160):
        w = a[i:i+N]
        if np.sqrt(np.mean(w*w)) < .02: continue
        F = np.fft.rfft(w-w.mean(), 2048); c = np.fft.irfft(F*np.conj(F))[:N]; k = 40+int(np.argmax(c[40:228]))
        if c[k] > .5*c[0]: out.append(16000/k)
    if len(out) < 15: return 0
    st = 12*np.log2(np.array(out)/np.median(out)); return float(st[np.abs(st) < 11].std())
def loud(a):
    e = np.sqrt(np.convolve(a*a, np.ones(2400)/2400, 'same')); a = a*(.115/max(np.sqrt(np.mean(a[e > e.max()*.25]**2)), 1e-5)); pk = np.abs(a).max()
    return a if pk <= .93 else np.tanh(a/pk*1.25)/np.tanh(1.25)*.93 if pk > 1.3 else a*(.93/pk)
def mp3(a, kbps=48):
    import lameenc
    e = lameenc.Encoder(); e.set_bit_rate(kbps); e.set_in_sample_rate(SR); e.set_out_sample_rate(SR); e.set_channels(1); e.set_quality(2); e.silence()
    return bytes(e.encode((np.clip(a, -1, 1)*32767).astype('<i2').tobytes())+e.flush())

def thu(texts, giong, tai, tmp, phan):
    import sherpa_onnx as s
    D = os.path.join(giong, ''); A = os.path.join(tai, ''); os.makedirs(tmp, exist_ok=True); n, m = map(int, phan.split('/'))
    c = s.OfflineTtsModelConfig(); c.num_threads = 1; c.supertonic = s.OfflineTtsSupertonicModelConfig(D+'duration_predictor.int8.onnx', D+'text_encoder.int8.onnx', D+'vector_estimator.int8.onnx', D+'vocoder.int8.onnx', D+'tts.json', D+'unicode_indexer.bin', D+'voice.bin')
    may = s.OfflineTts(s.OfflineTtsConfig(model=c, max_num_sentences=1)); r = s.OfflineRecognizer.from_transducer(encoder=A+'encoder.int8.onnx', decoder=A+'decoder.int8.onnx', joiner=A+'joiner.int8.onnx', tokens=A+'tokens.txt', num_threads=1, model_type='nemo_transducer')
    def nghe(x): z = np.zeros(5600, dtype=np.float32); q = r.create_stream(); q.accept_waveform(16000, np.concatenate([z, x, z])); r.decode_stream(q); return q.result.text.strip()
    J = [j for i, j in enumerate(jobs(json.load(open(texts)))) if i % m == n and not os.path.exists(os.path.join(tmp, key(*j)+'.npy'))]; t0 = time.time(); log = open(os.path.join(tmp, f'log-{n}.jsonl'), 'a')
    for k, (x, v) in enumerate(J, 1):
        best = None; nt = len(chuan(x))
        for _ in range(3):
            g = s.GenerationConfig(); g.sid, g.speed = CAST[v]; g.num_steps = 10; g.silence_scale = .2; g.extra = {'lang': 'en'}; o = may.generate(viet(x), g); a = np.array(o.samples, dtype=np.float32); sr = o.sample_rate
            if len(a) < sr*.15: continue
            a = cat(a, sr); b = lay_mau(a, sr, 16000); h = nghe(b); e = sai(x, h); lx = len_xuong(b); toc = nt/(len(a)/sr); lo, hi = (2.1, 3.9) if nt >= 5 else (1.2, 4.2)
            d = e*10+(max(0, 2.9-lx)*1.2+max(0, lx-5)*.8 if nt >= 4 else 0)+max(0, lo-toc)*2+max(0, toc-hi)*2 # càng thấp càng tốt
            if best is None or d < best[0]: best = d, a, h, e, lx, toc
            if d < .9: break
        if not best: continue
        d, a, h, e, lx, toc = best; w = lay_mau(a, sr, SR); np.save(os.path.join(tmp, key(x, v)+'.npy'), (np.clip(w/np.abs(w).max()*.95, -1, 1)*32767).astype(np.int16)); log.write(json.dumps([round(d, 2), e, round(lx, 2), round(toc, 2), x, v, h], ensure_ascii=False)+'\n'); log.flush()
        if k % 50 == 0: print(f'{phan}: {k}/{len(J)}, {time.time()-t0:.0f} giây', flush=True)

def goi(texts, tmp):
    def h32(s):
        h = 5381
        for c in s: h = ((h*33) ^ ord(c)) & 0xffffffff
        return h
    b36 = lambda n: np.base_repr(n, 36).lower(); root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'audio'); os.makedirs(os.path.join(root, 'tn'), exist_ok=True); idx = {}; tot = cho = 0
    for p in json.load(open(texts)):
        L = [it for it in p['items'] if cau(it)]
        if not L or re.match(r'[vm]\d', p['id']): continue
        F = [os.path.join(tmp, key(it[0], it[1])) for it in L]
        if not all(os.path.exists(f+'.npy') for f in F): cho += 1; continue # thiếu câu nào thì cả bài chờ, để một bài không lẫn hai bộ giọng
        buf = b''; out = []
        for it, f in zip(L, F):
            if not os.path.exists(f+'.mp3'):
                a = loud(np.load(f+'.npy').astype(np.float32)/32768); r = int(.004*SR); a[:r] *= np.linspace(0, 1, r); r = int(.03*SR); a[-r:] *= np.linspace(1, 0, r); b = mp3(np.concatenate([np.zeros(int(.03*SR)), a, np.zeros(int(.1*SR))])); open(f+'.part', 'wb').write(b); os.replace(f+'.part', f+'.mp3')
            b = open(f+'.mp3', 'rb').read(); out.append(b36(h32(it[0]))+':'+b36(len(b))); buf += b
        f = os.path.join(root, 'tn', p['id']+'.mp3')
        if not os.path.exists(f) or open(f, 'rb').read() != buf: open(f, 'wb').write(buf)
        idx[p['id']] = ' '.join(out); tot += len(buf)
    json.dump(idx, open(os.path.join(root, 'tn.json'), 'w'), separators=(',', ':')); print(f'gói xong {len(idx)} bài, {tot/1e6:.1f} MB, còn {cho} bài chưa thu đủ')

if __name__ == '__main__': {'thu': thu, 'goi': goi}[sys.argv[1]](*sys.argv[2:])

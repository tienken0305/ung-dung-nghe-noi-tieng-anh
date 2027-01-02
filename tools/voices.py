"""Thu giọng đọc tự nhiên cho mọi câu và từ có sẵn trong app, rồi gói thành audio/<us|uk>/*.mp3 và audio/<us|uk>.json.

Giọng: Kokoro-82M v1.0 (giấy phép Apache 2.0). Cách đọc từng từ: misaki (Apache 2.0).
  pip install kokoro-onnx onnxruntime numpy lameenc misaki phonemizer-fork espeakng-loader spacy en_core_web_sm num2words
  node tools/voice-text.js > texts.json
  python tools/voices.py model <kokoro.onnx> <kokoro-nhip.onnx>                                        # sửa bộ giọng một lần (cần thêm onnx)
  python tools/voices.py texts.json <kokoro-nhip.onnx> <voices.bin> <thư mục tạm> 0/3 [<thư mục parakeet>]   # thu phần 0 trong 3 phần, chạy lại thì chỉ thu câu mới
  python tools/voices.py texts.json - - <thư mục tạm> pack                                             # gói lại
Chỉ thêm hay sửa vài gói (ví dụ gói mo): node tools/voice-text.js mo > texts.json, thu như trên, rồi thay chữ pack bằng chữ them.
Chỉ thêm vài từ lẻ vào các gói w-…: để trong texts.json đúng những từ mới, thu như trên, rồi thay chữ pack bằng chữ noi. Chữ them viết lại cả gói nên sẽ mất từ cũ.
Bước 'model' sửa hai chỗ: cho xem độ dài từng âm (để biết câu nằm ở đâu mà cắt) và cho đặt nhịp riêng từng âm. Nếu đọc chậm cả khoảng
lặng hai đầu thì máy tự chèn tiếng "ờ" vào đó, nên chỉ phần chữ được đọc chậm lại: xem hàm timed() và cut() ở dưới.
Có thư mục parakeet (bộ nhận giọng nói của sherpa-onnx) thì mỗi bản thu được nghe lại; nghe ra sai thì thu lại.
"""
import sys, os, json, hashlib, warnings, logging, time
warnings.filterwarnings('ignore'); logging.disable(logging.WARNING)
import numpy as np

SR = 24000
# mỗi giọng là một pha trộn của các giọng gốc, kèm nhịp đọc: chừng 4 đến 5 âm tiết mỗi giây, như người nói chuyện thường ngày
CAST = {
 'us': {'w1':({'af_heart':1},.76),'w2':({'af_bella':.7,'af_heart':.3},.78),'w3':({'af_kore':.6,'af_heart':.4},.76),'w4':({'af_sarah':.6,'af_heart':.4},.8),'w5':({'af_aoede':.6,'af_heart':.4},.74),
        'm1':({'am_michael':.75,'am_fenrir':.25},.8),'m2':({'am_fenrir':1},.76),'m3':({'am_puck':.75,'am_michael':.25},.76)},
 'uk': {'w1':({'bf_emma':1},.78),'w2':({'bf_isabella':.7,'bf_emma':.3},.86),'w3':({'bf_alice':.45,'bf_emma':.55},.88),'w4':({'bf_lily':.45,'bf_emma':.55},.84),'w5':({'bf_isabella':.4,'bf_alice':.3,'bf_emma':.3},.8),
        'm1':({'bm_george':.7,'bm_fable':.3},.86),'m2':({'bm_fable':1},.96),'m3':({'bm_lewis':.4,'bm_fable':.6},.84)},
}
KBPS = {'': 48, 'word': 40, 'bai': 32} # bài nói từng ngày có hơn bốn nghìn câu, thu gọn hơn cho nhẹ
# từ điển đọc sai hoặc có hai cách đọc: ghi rõ cách đọc (giọng Mỹ, giọng Anh)
WORD = {'ai':('ˌAˈI','ˌAˈI'),'live':('lˈɪv','lˈɪv'),'use':('jˈuz','jˈuːz'),'record':('ɹəkˈɔɹd','ɹɪkˈɔːd'),'object':('ˈɑbʤɛkt','ˈɒbʤɛkt'),'progress':('pɹˈɑɡɹˌɛs','pɹˈQɡɹɛs'),'presents':('pɹˈɛzᵊnts','pɹˈɛzᵊnts'),'address':('ˈædɹˌɛs','ədɹˈɛs'),'an':('ˈæn','ˈan'),'a':('ə','ə'),'the':('ðə','ðə'),'ms':('mˈɪz','mˈɪz'),'dr':('dˈɑktəɹ','dˈɒktə'),'hmm':('hˈʌm','hˈʌm'),
        'close':('klˈOs','klˈQs'),'houses':('hˈWzᵻz','hˈWzɪz'),'lives':('lˈɪvz','lˈɪvz'),'catch':('kˈæʧ','kˈaʧ'),'august':('ˈɔɡəst','ˈɔːɡəst'),'anna':('ˈænə','ˈanə'),"anna's":('ˈænəz','ˈanəz'),'hanoi':('hænˈY','hanˈY')}
LEX = {'Los':('lˈɔs','lˈɒs'),'Angeles':('ˈænʤələs','ˈanʤəlɪz'),'Orleans':('ˈɔɹlɪnz','ɔːlˈiːnz'),'Uluru':('ˌuləɹˈu','ˌuːləɹˈuː'),'toque':('tˈuk','tˈuːk'),'respawn':('ɹˌispˈɔn','ɹˌiːspˈɔːn'),'mi':('mˈi','mˈiː'),'barista':('bəɹˈistə','bəɹˈiːstə'),'Fluentia':('fluˈɛnʃə','fluːˈɛnʃə'),'Bara':('bˈɑɹə','bˈɑːɹə'),'banh':('bˈɑn','bˈan'),'chung':('ʧˈʊŋ','ʧˈʊŋ'),'babies':('bˈAbiz','bˈAbiz'),'presentation':('pɹˌɛzᵊntˈAʃən','pɹˌɛzᵊntˈAʃən'),'wanting':('wˈɑntɪŋ','wˈɒntɪŋ'),'ninety':('nˈInti','nˈInti'),'drawing':('dɹˈɔɪŋ','dɹˈɔːɪŋ'),'typed':('tˈIpt','tˈIpt'),'Huy':('hwˈi','hwˈiː'),'Anna':('ˈænə','ˈanə'),"Anna's":('ˈænəz','ˈanəz'),'Tan':('tˈɑn','tˈan'),'Hanoi':('hænˈY','hanˈY')}
import re
def spell(t):
    t = nums(t).replace('’', "'").replace('…', '.').replace('Wi-Fi', 'wifi'); t = re.sub(r'\bHoi An\b', 'Hoi [An](/ˈɑn/)', t); t = re.sub(r"(I'm|name is) An\b", r'\1 [An](/ˈɑn/)', t); return re.sub(r'(?<=[,.] )([AI])(?=[,.])', lambda m: f'[{m[1]}](/ˈ{m[1]}/)', t) # đánh vần tên: A, I đọc là tên chữ cái

# câu nối âm, nuốt âm, đọc lướt như người Mỹ nói nhanh vừa: viết tay từng âm, từ dính nhau thì bỏ dấu cách (T là âm t gõ lưỡi)
NAT = dict(x.split(' = ') for x in '''Can you pick it up for me? = kən jə pˈɪkɪTˌʌp fəɹ mˌi?
Turn it off before you go to bed. = tˈɜɹnɪTˈɔf bəfˈɔɹ jə ɡˌO tə bˈɛd.
They live in an old house. = ðˌA lˈɪvɪnənˈOld hˈWs.
She has a lot of friends. = ʃi hæz ɐlˈɑTəv fɹˈɛndz.
Come in and sit down. = kˈʌmˈɪnən sˈɪt dˌWn.
My brother works as a driver. = mI bɹˈʌðəɹ wˈɜɹksəzə dɹˈIvəɹ.
I'll see you next week. = ˌIl sˈi jə nˈɛks wˈik.
What did you do last night? = wˌʌt dˈɪʤə dˈu lˈæs nˈIt?
I don't know his number. = ˌI dˈOn nˈO ɪz nˈʌmbəɹ.
It must be cold outside. = ɪt mˈʌs bi kˈOld ˌWtsˈId.
He just bought a new phone. = hi ʤˈʌs bˈɔTə nˈu fˈOn.
My old friend lives in London. = mI ˈOl fɹˈɛnd lˈɪvzɪn lˈʌndən.
Give him a call tonight. = ɡˈɪvɪmə kˈɔl tənˈIt.
Can you tell her I'm late? = kən jə tˈɛləɹ ˌIm lˈAt?
What's his name? = wˌʌtsɪz nˈAm?
Is he at home? = ˌɪzi ət hˈOm?
I asked him twice. = ˌI ˈæstɪm twˈIs.
Where does he work? = wˌɛɹ dəzi wˈɜɹk?
Did you eat yet? = dˌɪʤə ˈit jˈɛt?
I want to go home. = ˌI wˈɑnə ɡˌO hˈOm.
We're going to be late. = wɪɹ ɡˈʌnə bi lˈAt.
I have to work on Sunday. = ˌI hˈæftə wˈɜɹk ˌɔn sˈʌndˌA.
You should have told me. = ju ʃˈʊdəv tˈOld mi.
What are you doing? = wˌʌTəjə dˈuɪŋ?
I'd like fish and chips. = ˌId lˈIk fˈɪʃən ʧˈɪps.
She's at the office. = ʃiz ət ði ˈɔfəs.
I've lived here for years. = ˌIv lˈɪvd hˈɪɹ fəɹ jˈɪɹz.
He was at home last night. = hi wəzət hˈOm lˈæs nˈIt.
I can help you. = ˌI kən hˈɛlp jə.
What do you want? = wˌʌt dəjə wˈɑnt?
This one's for you. = ðˌɪs wˈʌnz fəɹ jˈu.
We're going to the beach. = wɪɹ ɡˈOɪŋ tə ðə bˈiʧ.
I'll ask them later. = ˌIl ˈæsk ðəm lˈATəɹ.
It's bigger than mine. = ɪts bˈɪɡəɹ ðən mˈIn.
There are two people outside. = ðˌɛɹə tˈu pˈipᵊl ˌWtsˈId.
Do you want tea or coffee? = dəjə wˈɑnt tˈi əɹ kˈɔfi?
I have seen it before. = ˌI əv sˈinɪt bəfˈɔɹ.
Does she live here? = dəz ʃi lˈɪv hˈɪɹ?
It's a cup of tea. = ɪtsə kˈʌpə tˈi.
He's as tall as me. = hizəz tˈɔləz mˌi.'''.split('\n'))
nói = lambda n: __import__('num2words').num2words(n).replace('-', ' ')
def nums(t):
    """giờ và số phòng đọc như người ta nói: 6:45 là six forty five, room 318 là room three eighteen"""
    t = re.sub(r'\b(\d{1,2}):(\d\d)\b', lambda m: nói(int(m[1]))+' '+('' if int(m[2]) > 9 else 'oh ')+nói(int(m[2])), t)
    return re.sub(r'\b([Rr]oom) (\d)(\d\d)\b', lambda m: f'{m[1]} {nói(int(m[2]))} '+('' if int(m[3]) > 9 else 'oh ')+nói(int(m[3])), t)

def h32(s):
    h = 5381
    for c in s: h = ((h*33) ^ ord(c)) & 0xffffffff
    return h

def g2p():
    import espeakng_loader
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    def lib(): EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    lib()
    from misaki import en, espeak
    lib()
    G = {'us': en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False)), 'uk': en.G2P(trf=False, british=True, fallback=espeak.EspeakFallback(british=True))}
    for i, a in enumerate(('us', 'uk')):
        for w, p in LEX.items(): G[a].lexicon.golds[w] = p[i]; G[a].lexicon.golds[w[0].upper()+w[1:]] = p[i]
    return G

class Speaker:
    def __init__(self, model, voices, threads=1):
        import onnxruntime as ort
        from kokoro_onnx.tokenizer import Tokenizer
        so = ort.SessionOptions(); so.intra_op_num_threads = threads; so.inter_op_num_threads = 1
        self.s = ort.InferenceSession(model, so, providers=['CPUExecutionProvider']); self.v = np.load(voices); self.vocab = Tokenizer().vocab
    def style(self, mix): return sum(self.v[k]*w for k, w in mix.items())
    def timed(self, ph, mix, speed, end=2.5):
        """trả về tiếng và mốc bắt đầu của từng ký hiệu âm (tính bằng mẫu). Khoảng lặng hai đầu và dấu câu cuối đọc nhanh, phần chữ theo speed"""
        t = [self.vocab[c] for c in ph if c in self.vocab]; st = self.style(mix); z = np.full(len(t)+2, speed, dtype=np.float32); z[0] = z[-1] = 1.3
        if ph[-1] in '.?!…': z[-2] = end
        o = self.s.run(None, {'tokens': np.array([[0, *t, 0]], dtype=np.int64), 'style': np.asarray(st[min(len(t), len(st))-1], dtype=np.float32), 'speed': z})
        a = np.asarray(o[0], dtype=np.float32).ravel(); d = np.asarray(o[1]).ravel(); return a, np.concatenate([[0], np.cumsum(d)])*(len(a)/max(1, d.sum())), len(t)
    def say(self, ph, mix, speed, lead='', end=2.5):
        """đọc ph (có thể đứng sau một câu dẫn, đọc trơ từ ngắn thì máy hay hụt hơi) rồi cắt đúng phần ph. Trả về tiếng và có chỗ lặng rõ trước nó không"""
        ph = ph if ph[-1] in '.?!…' else ph+'.'; a, c, n = self.timed(lead+ph, mix, speed, end); return self.cut(a, c, n, ph)
    def cut(self, a, c, n, ph):
        """tiếng thật đi trước mốc khoảng 0,1 giây, nên dò theo độ to: từ lúc tiếng bật lên tới lúc âm cuối tắt, bỏ tiếng thừa máy hay thêm sau đó"""
        H = 120; ms = lambda x: int(x/1000*SR/H); C = lambda k: int(c[k]/H)
        def db(w): e = np.sqrt(np.convolve(a*a, np.ones(w)/w, 'same'))[::H]; return 20*np.log10(e/max(e.max(), 1e-9)+1e-6)
        d, f = db(360), db(600); sy = [x for x in ph if x in self.vocab]; s = n+1-len(sy); z = len(d)-1; pk = np.sort(d[C(s)-ms(60) if C(s) > ms(60) else 0:C(n)])[-ms(40):].min()
        k = max(0, C(s)-ms(60)); lo = max(0, k-ms(170)); thr = max(pk-40, d[max(0, k-ms(260)):k+ms(60)].min()+6)
        if d[k] >= thr:
            while k > lo and d[k] >= thr: k -= 1
        else:
            while k < C(s)+ms(60) and d[k] < thr: k += 1
        clean = d[k] < thr or k > lo; j = len(sy)-1
        while sy[j] in 'ːˈˌ.,?!…ᵊ ': j -= 1
        b = max(C(s+j)-ms(110), k+ms(50))
        if sy[j] in 'ptkbdɡʧʤ': # âm bật hơi: tìm lúc bật, giữ một cái bật ngắn
            q = m = b; hi = min(z, b+ms(230))
            while q < hi:
                if d[q] < d[m]: m = q
                elif d[q] > d[m]+7 and d[m] < pk-14: break
                q += 1
            q = min(m+ms(20), z) if q >= hi or d[q] < pk-40 else min(q+ms(105 if sy[j] in 'ʧʤ' else 50), z)
        else: # âm khác: theo tới lúc tắt hẳn, hoặc tới chỗ trũng trước tiếng thừa
            w = min(z, b+ms(170)); p = b+int(np.argmax(f[b:w])) if w > b else b; q = m = p
            while q < z and f[q] > pk-36:
                if f[q] < f[m]: m = q
                elif f[q] > f[m]+5 and f[m] < f[p]-9: q = m; break
                q += 1
            q = min(q+ms(10), z)
        x = a[max(0, k-ms(12))*H:q*H].copy(); r = int(.006*SR); x[:r] *= np.linspace(0, 1, r); r = int(.035*SR); x[-r:] *= np.linspace(1, 0, r)**1.3; return x, clean

def loud(a):
    e = np.sqrt(np.convolve(a*a, np.ones(2400)/2400, 'same')); r = np.sqrt(np.mean(a[e > e.max()*.25]**2)) if len(a) else 1
    a = a*(.115/max(r, 1e-5)); pk = np.abs(a).max()
    if pk > .93: a = np.tanh(a/pk*1.25)/np.tanh(1.25)*.93 if pk > 1.3 else a*(.93/pk)
    return a

def pad(a, head=.03, tail=.12): return np.concatenate([np.zeros(int(head*SR), dtype=np.float32), a, np.zeros(int(tail*SR), dtype=np.float32)])

def mp3(a, kbps):
    import lameenc
    e = lameenc.Encoder(); e.set_bit_rate(kbps); e.set_in_sample_rate(SR); e.set_out_sample_rate(SR); e.set_channels(1); e.set_quality(2)
    try: e.silence()
    except Exception: pass
    pcm = (np.clip(a, -1, 1)*32767).astype('<i2').tobytes(); return bytes(e.encode(pcm)+e.flush())

def jobs(texts):
    """mọi việc cần thu: (giọng nước nào, chữ, vai, loại)"""
    out = {}; extra = {(it[0], 'word') for p in texts for it in p['items'] if len(it) > 3}
    for acc in os.environ.get('ACC', ' '.join(CAST)).split(): # ACC=us: chỉ thu giọng Mỹ
        for p in texts:
            if p.get('acc', acc) != acc: continue # gói chỉ có một giọng, như gói văn hoá của từng nước
            for it in p['items']:
                t, v = it[0], it[1]; k = it[2] if len(it) > 2 else ''
                out[(acc, t, v, k)] = 1
    return sorted(out, key=lambda j: (j[3] == 'word') + ((j[1], j[3]) in extra)) # câu trước, từ trong bài, rồi từ thêm

def key(acc, t, v, k):
    mix, sp = CAST[acc][v]; return hashlib.sha1(json.dumps([acc, t, sorted(mix.items()), sp, k, say_as(acc, t, k), 8 if k == 'word' else 6], ensure_ascii=False).encode()).hexdigest()[:20]

def say_as(acc, t, k):
    i = acc == 'uk'
    if t[0] == '~': return NAT[t[1:]]
    if nums(t) != t: return nums(t)+' '.join(LEX[w][i] for w in re.findall(r"[A-Za-z']+", t) if w in LEX)
    return WORD[t][i] if k == 'word' and t in WORD else ' '.join(LEX[w][i] for w in re.findall(r"[A-Za-z']+", t) if w in LEX)

def digits(t):
    """máy nghe hay viết số bằng chữ số: 6.45, $30 -> chữ, để so cho đúng"""
    if not re.search(r'\d', t): return t
    from num2words import num2words as w
    t = re.sub(r'\$ ?(\d+)(?:\.(\d\d))?', lambda m: ' '+w(int(m[1]))+' '+(w(int(m[2])) if m[2] else 'dollars')+' ', t); t = re.sub(r'\b(\d{1,2})[.:](\d\d)\b', lambda m: w(int(m[1]))+' '+w(int(m[2])), t)
    return re.sub(r'\d+', lambda m: ' '+w(int(m[0]))+' ', t)

class Ear:
    """nghe lại bản thu bằng bộ nhận giọng nói, để bắt những bản thu hỏng"""
    def __init__(self, d, G):
        import sherpa_onnx; f = lambda n: os.path.join(d, n)
        self.r = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f('encoder.int8.onnx'), decoder=f('decoder.int8.onnx'), joiner=f('joiner.int8.onnx'), tokens=f('tokens.txt'), num_threads=1, model_type='nemo_transducer'); self.g = G['us']
    def word(self, a, acc):
        """từ lẻ thì ghép sau 'The word is' cho máy có đà nghe, rồi bỏ phần dẫn đi"""
        h = self.hear(np.concatenate([self.pre[acc], np.zeros(int(.22*SR), dtype=np.float32), a])); return re.sub(r"^\W*the word(?: is|s|'s)?\W*", '', h, flags=re.I).strip()
    def hear(self, a):
        n = int(len(a)*16000/SR); x = np.interp(np.arange(n)*SR/16000, np.arange(len(a)), a).astype(np.float32); z = np.zeros(5600, dtype=np.float32); s = self.r.create_stream(); s.accept_waveform(16000, np.concatenate([z, x, z])); self.r.decode_stream(s); return s.result.text.strip()
    def bare(self, t): return re.sub(r'[ˈˌ .,!?;:"“”()—…-]', '', self.g(t)[0]).replace('ɾ', 't').replace('ᵊ', 'ə').replace('ᵻ', 'ə').replace('ɐ', 'ə')
    def far(self, want, got):
        same = lambda x: re.sub(r"[^a-z0-9']", '', x.lower()) == re.sub(r"[^a-z0-9']", '', want.lower())
        if same(got) or same(digits(got)): return 0
        got = digits(got)
        a, b = self.bare(want), self.bare(got); p = list(range(len(b)+1))
        for i, x in enumerate(a, 1):
            q = [i]
            for j, y in enumerate(b, 1): q.append(min(p[j]+1, q[-1]+1, p[j-1]+(x != y)))
            p = q
        return p[-1]/max(1, len(a))

LEAD = ('Now you try', 'One more time', 'Okay')
def make(sp, G, ear, acc, t, v, k):
    """thu một câu hay một từ: thử lần lượt vài cách, nghe lại, giữ bản nghe đúng nhất"""
    mix, speed = CAST[acc][v]; i = acc == 'uk'; nat = t[0] == '~'; t = t.lstrip('~'); speed *= 1.12 if nat else 1; ph = (NAT[t] if nat else WORD[t][i] if k == 'word' and t in WORD else G[acc](spell(t))[0]).strip(); best = None; L = [G[acc](x)[0].strip()+'. ' for x in LEAD]+['']
    if k == 'word': T = [(0, .85, 2.5), (1, .85, 2.5), (0, .85, 1.3), (2, .85, 2.5), (1, .9, 1.6)]; T = [T[1], T[0], *T[2:]] if i else T
    else: T = [(0, speed, 2.5), (3, speed, 2.5), (1, speed, 2.5), (0, speed*1.06, 1.8)]
    for n, sd, end in T:
        a, clean = sp.say(ph, mix, sd, L[n], end); a = pad(loud(a))
        if not ear: return a, 0, ''
        h = ear.word(a, acc) if k == 'word' else ear.hear(a); d = (ear.far(t, h) if h else 1)+(0 if clean else .06)
        if best is None or d < best[1]-1e-9: best = (a, d, h)
        if d == 0: break
    return best

if __name__ == '__main__':
    if sys.argv[1] == 'model':
        import onnx
        m = onnx.load(sys.argv[2]); m.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Clip_output_0', onnx.TensorProto.FLOAT, None))
        i = [x for x in m.graph.input if x.name == 'speed'][0].type.tensor_type.shape.dim[0]; i.ClearField('dim_value'); i.dim_param = 'speed_length'; onnx.save(m, sys.argv[3]); sys.exit()
    texts = json.load(open(sys.argv[1])); model, voices, tmp = sys.argv[2:5]; mode = sys.argv[5]; os.makedirs(tmp, exist_ok=True)
    J = jobs(texts); path = lambda j: os.path.join(tmp, key(*j)+'.mp3')
    if mode in ('pack', 'them'):
        root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'audio'); tot = miss = 0
        for acc in CAST:
            os.makedirs(os.path.join(root, acc), exist_ok=True); idx = json.load(open(os.path.join(root, acc+'.json'))) if mode == 'them' else {}
            for p in texts:
                if p.get('acc', acc) != acc: continue
                buf = b''; L = []
                for it in p['items']:
                    f = path((acc, it[0], it[1], it[2] if len(it) > 2 else ''))
                    if len(it) > 3 and not os.path.exists(f): miss += 1; continue
                    b = open(f, 'rb').read(); L.append(np.base_repr(h32(it[0]), 36).lower()+':'+np.base_repr(len(b), 36).lower()); buf += b
                open(os.path.join(root, acc, p['id']+'.mp3'), 'wb').write(buf); idx[p['id']] = ' '.join(L); tot += len(buf)
            json.dump(idx, open(os.path.join(root, acc+'.json'), 'w'), separators=(',', ':'))
        print('gói xong', round(tot/1e6, 1), 'MB, từ thêm chưa thu', miss); sys.exit()
    if mode == 'noi': # nối từ mới vào cuối gói w-… sẵn có, từ đã thu thì giữ nguyên
        root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'audio'); b36 = lambda n: np.base_repr(n, 36).lower()
        for acc in CAST:
            f = os.path.join(root, acc+'.json'); idx = json.load(open(f)); co = {x.split(':')[0] for k, x in idx.items() if k.startswith('w-') for x in x.split()}; them = miss = 0
            for p in texts:
                g = os.path.join(root, acc, p['id']+'.mp3'); L = idx[p['id']].split(); buf = open(g, 'rb').read(); assert p['id'].startswith('w-') and sum(int(x.split(':')[1], 36) for x in L) == len(buf), p['id']
                for it in p['items']:
                    h = b36(h32(it[0])); q = path((acc, it[0], it[1], it[2]))
                    if h in co: continue
                    if not os.path.exists(q): miss += 1; continue
                    b = open(q, 'rb').read(); co.add(h); L.append(h+':'+b36(len(b))); buf += b; them += 1
                idx[p['id']] = ' '.join(L); open(g, 'wb').write(buf)
            json.dump(idx, open(f, 'w'), separators=(',', ':')); print(acc, 'nối thêm', them, 'từ, chưa thu', miss)
        sys.exit()
    n, m = (int(x) for x in mode.split('/')) # chia việc cho nhiều tiến trình: 0/3, 1/3, 2/3
    todo = [j for i, j in enumerate(J) if i % m == n and not os.path.exists(path(j))]; G = g2p(); sp = Speaker(model, voices, 1); ear = Ear(sys.argv[6], G) if len(sys.argv) > 6 else None;
    if ear: ear.pre = {a: loud(sp.say(G[a]('The word is')[0].strip(), CAST[a]['w1'][0], .8)[0]) for a in CAST}
    t0 = time.time(); sec = 0; log = open(os.path.join(tmp, f'nghe-lai-{n}.jsonl'), 'a')
    for i, j in enumerate(todo):
        a, far, heard = make(sp, G, ear, *j); sec += len(a)/SR; b = mp3(a, KBPS[j[3]]); q = path(j); open(q+'.part', 'wb').write(b); os.replace(q+'.part', q)
        if far > 0: log.write(json.dumps([round(far, 2), *j, heard], ensure_ascii=False)+'\n'); log.flush()
        if i % 100 == 99: print(f'{n}/{m}: {i+1}/{len(todo)}, {sec/60:.1f} phút tiếng, {time.time()-t0:.0f} giây', flush=True)
    print(f'{n}/{m} xong {len(todo)}', flush=True)

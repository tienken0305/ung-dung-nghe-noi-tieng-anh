# nghe cả phim bằng máy: cắt ở chỗ lặng nhất trong khoảng 14-24 giây, ghi từng từ kèm lúc bắt đầu/kết thúc
import sys; sys.path.insert(0,sys.argv[1]+'/doc-mp3')
import os,json,re,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
S,D=sys.argv[1:3]; M=S+'/models/parakeet/x/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8'; R=None
def init():
    global R
    import sherpa_onnx; f=lambda n:os.path.join(M,n)
    R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f('encoder.int8.onnx'),decoder=f('decoder.int8.onnx'),joiner=f('joiner.int8.onnx'),tokens=f('tokens.txt'),num_threads=1,model_type='nemo_transducer')
def words(toks,ts,du,base):
    W=[]
    for t,s,d in zip(toks,ts,du):
        t=t.replace('▁',' '); c=t.strip()
        if t.startswith(' ') or not W: W.append([c,base+s,base+s+d if re.search(r'\w',c) else base+s])
        else:
            W[-1][0]+=c
            if re.search(r'\w',c): W[-1][2]=base+s+d
    return [[w,round(a,2),round(b,2)] for w,a,b in W if re.search(r'\w',w)]
def one(k):
    o=f'{D}/nghe/{k}.json'
    if os.path.exists(o): return k,'có'
    x,sr=sf.read(f'{D}/wav/{k}.wav',dtype='float32'); w=int(sr*.02); n=len(x)//w; e=np.sqrt((x[:n*w].reshape(n,w)**2).mean(1)+1e-12); sm=np.convolve(e,np.ones(15)/15,'same')
    m=f'{D}/mat/{k}.json'; B=json.load(open(m))['ban'] if k.startswith('v1') and os.path.exists(m) else ''
    def ban(t): return '1' in B[int(t*4):int(t*4)+2]
    i=0; W=[]; cut=[]
    while i<n:
        while i<n and ban(i*.02): i+=10
        if i>=n: break
        j=min(n,i+int(24/.02))
        q=next((q for q in range(i+50,j,10) if ban(q*.02) and ban(q*.02+1)),None)
        if q: j=q
        if j<n and not q: a=i+int(13/.02); j=a+int(np.argmin(sm[a:j]))
        y=x[i*w:j*w]; z=np.zeros(4800,dtype=np.float32); s=R.create_stream(); s.accept_waveform(sr,np.concatenate([z,y,z])); R.decode_stream(s); r=s.result; W+=words(r.tokens,r.timestamps,r.durations,i*.02-.3); cut.append(round(i*.02,2)); i=j
    json.dump({'d':round(len(x)/sr,2),'w':W,'cut':cut},open(o,'w')); return k,len(W)
if __name__=='__main__':
    os.makedirs(D+'/nghe',exist_ok=True); K=sorted((f[:-4] for f in os.listdir(D+'/wav') if f.endswith('.wav') and not os.path.exists(f'{D}/nghe/{f[:-4]}.json')),key=lambda k:[int(x) for x in re.findall(r'\d+',k)])
    if len(sys.argv)>3: K=sys.argv[3].split(',')
    with ProcessPoolExecutor(4,initializer=init) as ex:
        for k,x in ex.map(one,K): print(k,x,flush=True)

# nghe-phim.py <phần>/<tổng>: nghe cả phim, ghi từng từ kèm giờ bắt đầu và kết thúc
import sys,os,json,re,time,glob,numpy as np,soundfile as sf,sherpa_onnx as so
A=os.environ['MO_HINH']+'/'
R=so.OfflineRecognizer.from_transducer(encoder=A+'encoder.int8.onnx',decoder=A+'decoder.int8.onnx',joiner=A+'joiner.int8.onnx',tokens=A+'tokens.txt',num_threads=2,model_type='nemo_transducer')
def nghe(x):
    s=R.create_stream(); s.accept_waveform(16000,x); R.decode_stream(s); r=s.result; return r
def tu(r,t0):
    W=[]; D=list(getattr(r,'durations',[]) or [])
    for i,(k,t) in enumerate(zip(r.tokens,r.timestamps)):
        d=D[i] if i<len(D) else .08
        if k.startswith(' ') or k.startswith('▁') or not W: W.append([k.strip(' ▁'),round(t0+t,2),round(t0+t+d,2)])
        else: W[-1][0]+=k; W[-1][2]=round(t0+t+d,2)
    return [w for w in W if re.search(r'\w',w[0])]
def doan(x):
    """cắt phim thành khúc 12-24 giây ở chỗ yên nhất"""
    n=160; e=np.sqrt(np.convolve(np.add.reduceat(x[:len(x)//n*n]**2,np.arange(0,len(x)//n*n,n))/n,np.ones(25)/25,'same')); O=[]; a=0
    while a<len(e):
        if len(e)-a<2600: O.append((a,len(e))); break
        j=a+1200+int(np.argmin(e[a+1200:a+2400])); O.append((a,j)); a=j
    return [(a*n,b*n) for a,b in O]
C=json.load(open('canh.json')); K=sorted(C,key=lambda k:-C[k]['d']); p,q=map(int,sys.argv[1].split('/')); K=K[p::q]; os.makedirs('tu',exist_ok=True); t=time.time()
for k in K:
    x,_=sf.read(f'wav/{k}.wav',dtype='float32')
    if not os.path.exists(f'tu/{k}.json'):
        W=[]
        for a,b in doan(x): W+=tu(nghe(np.concatenate([x[a:b],np.zeros(4000,'float32')])),a/16000)
        json.dump(W,open(f'tu/{k}.json','w'))
    print(k,round(time.time()-t),flush=True)
print('XONG',flush=True)

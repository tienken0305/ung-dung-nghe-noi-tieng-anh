# vad.py: xác suất có tiếng người nói, từng khúc 32 ms, cho mọi tập -> vad/<tập>.npy
import onnxruntime as o,numpy as np,soundfile as sf,glob,os,sys
from concurrent.futures import ProcessPoolExecutor
def lam(f):
    k=os.path.basename(f)[:-4]; so=o.SessionOptions(); so.intra_op_num_threads=1; so.inter_op_num_threads=1; s=o.InferenceSession(os.environ['VAD'],so,providers=['CPUExecutionProvider']); N=[i.name for i in s.get_inputs()]
    x,_=sf.read(f,dtype='float32'); P=[]; x=np.concatenate([x,np.zeros(512,'float32')])
    if 'state' in N:
        st=np.zeros((2,1,128),'float32'); c=np.zeros(64,'float32')
        for a in range(0,len(x)-512,512):
            y=x[a:a+512]; p,st=s.run(None,{'input':np.concatenate([c,y])[None],'state':st,'sr':np.array(16000,'int64')}); c=y[-64:]; P.append(float(p.reshape(-1)[0]))
    else:
        h=np.zeros((2,1,64),'float32'); c=h.copy(); ten={i.name:i for i in s.get_inputs()}
        for a in range(0,len(x)-512,512):
            d={'x':x[a:a+512][None],'h':h,'c':c} if 'x' in ten else {'input':x[a:a+512][None],'h':h,'c':c,'sr':np.array(16000,'int64')}; p,h,c=s.run(None,d); P.append(float(p.reshape(-1)[0]))
    np.save(f'vad/{k}.npy',np.array(P,'float32')); return k,len(P)
if __name__=='__main__':
    os.makedirs('vad',exist_ok=True)
    F=sorted(glob.glob('wav/*.wav'))
    if len(sys.argv)>1: F=F[:int(sys.argv[1])]
    with ProcessPoolExecutor(4) as ex: R=list(ex.map(lam,F))
    print(len(R),sum(n for _,n in R))

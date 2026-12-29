# soat-tieng.py <kho>: tiếng của từng câu trong mục lục có đúng là tiếng của câu đó trong phim không (so hình sóng)
import sys,re,json,subprocess,numpy as np
from concurrent.futures import ProcessPoolExecutor
R=sys.argv[1]
def doc(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','24000','-f','f32le','-'],capture_output=True).stdout,np.float32)
def lam(q):
    k,I,L=q; x=np.concatenate([np.zeros(4800,np.float32),doc(f'{R}/video/{k}.mp4'),np.zeros(9600,np.float32)]); tep={}; f,o=k,0; i=0; ra=[]
    for z in I.split(' '):
        h,n=z.split(':')
        if h[0]=='>': f,o=h[1:],int(n,36); continue
        n=int(n,36); a,b,t=L[i]
        if f not in tep: tep[f]=doc(f'{R}/audio/us/{f}.mp3')
        y=tep[f][o//144*576:(o+n)//144*576]; o+=n; s=int((a+.2)*24000); W=x[max(0,s-4800):s+len(y)+4800]; m=len(W)+len(y); G=np.fft.irfft(np.fft.rfft(W,m)*np.conj(np.fft.rfft(y,m)),m)[:9601]; E=np.sqrt(np.convolve(W**2,np.ones(1),'same').cumsum()); c=int(np.argmax(G)); e=np.sqrt((W[c:c+len(y)]**2).sum()*(y**2).sum()); ra.append((k,i,t,round(float(G[c]/max(e,1e-9)),3),round((c-4800)/24,1),round(b-a-n/6000,3))); i+=1
    assert i==len(L),k; return ra
if __name__=='__main__':
    t=open(R+'/phim.js',encoding='utf8').read(); J=json.load(open(R+'/audio/us.json')); Q=[(m[1],J[m[1]],[(x[3],x[4],x[1]) for x in json.loads('['+m[2]+']')]) for m in re.finditer(r'^"(v[\d-]+)":\{.*?l:\[\n(.*?)\]\}',t,re.S|re.M)]; A=[]
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(lam,Q): A+=r
    c=np.array([r[3] for r in A]); g=np.array([r[4] for r in A]); h=np.array([r[5] for r in A]); print(len(Q),'tập',len(A),'câu | giống 1/50%:',np.percentile(c,[.1,1,50]),'| lệch giờ (ms) 0/1/50/99/100%:',np.percentile(g,[0,1,50,99,100]),'| hụt lớn nhất',h.max(),h.min()); X=[r for r in A if r[3]<.8 or abs(r[4]-np.median(g))>110]; print('đáng ngờ',len(X)); print(*X[:20],sep='\n')

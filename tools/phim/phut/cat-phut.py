# cat-phut.py <P> <n,n…|tat>: bỏ lời chào đầu và cuối, cắt mép dưới có chữ in sẵn, nén phim. ra/<n>.mp4, am/<n>.wav (24 kHz), cat/<n>.json = {s,t,g,c}
import sys,os,json,re,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
P=sys.argv[1]; T=[l.rstrip('\n').split('\t') for l in open(P+'/thutu.txt',encoding='utf8')]; K=range(1,len(T)+1) if sys.argv[2]=='tat' else [int(x) for x in sys.argv[2].split(',')]
for d in ('ra','am','cat'): os.makedirs(P+'/'+d,exist_ok=True)
MEP=json.load(open(P+'/mep.json')); C={}
for n in range(1,len(T)+1):
    y=MEP[str(n)][0][0]; C[n]=.745 if abs(y-.75)<.004 else .78 if y<.82 else .87
C[16]=.89
def mot(n):
    i=T[n-1][0]; W=json.load(open(f'{P}/nghe/{i}.json'))['w']; D=json.load(open(f'{P}/nghe/{i}.json'))['d']; S=json.load(open(f'{P}/cau/{n}.json')); N=lambda x:re.sub(r"[^a-z ]",'',x.lower())
    a=0
    while N(S[a][0]).startswith('welcome to english in a'): a+=1
    b=len(S)-1
    while N(S[b][0]) in ('and thats english in a minute','and thats','english in a minute','oh',''): b-=1
    w=S[b][0].split(); t=S[b][3]; e=S[b][2]; m=re.search(r'and thats? english in a',N(S[b][0])) or re.search(r'and that english in a',N(S[b][0]))
    if m: k=len(N(S[b][0])[:m.start()].split()); nx=t[k]; e=[x for x in W if x[1]<nx-.01][-1][2]
    else: nx=S[b+1][1] if b+1<len(S) else D
    pr=S[a-1][2] if a else 0; s0=S[a][1]; s=max(pr+.06,s0-.35) if s0-pr>.12 else (pr+s0)/2; s=max(0,s); z=min(nx-.05,e+.6,D-.05); s=round(s/.04)*.04; z=round(z/.04)*.04
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'{P}/wav/{i}.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32); w_=320
    q=np.concatenate([x[int(y[1]*16000):int(y[2]*16000)] for y in W if s<=y[1]<z]); M=len(q)//w_; r=np.sqrt((q[:M*w_].reshape(M,w_)**2).mean(1)+1e-12); r=r[r>np.percentile(r,40)]; g=round(float(np.clip(-19.5-20*np.log10(np.sqrt((r**2).mean())),-8,16)),1)
    json.dump({'s':round(s,3),'t':round(z,3),'g':g,'c':C[n]},open(f'{P}/cat/{n}.json','w'))
    o=f'{P}/ra/{n}.mp4'
    if os.path.exists(o) and os.environ.get('LAI')!='1': return n,'có'
    fc=f"[0:v]trim=start={s:.3f}:end={z:.3f},setpts=PTS-STARTPTS,fps=25,crop=iw:trunc(ih*{C[n]}/2)*2:0:0,scale=640:-2:flags=lanczos,setsar=1[v];[0:a]atrim=start={s:.3f}:end={z:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.12,afade=t=out:st={z-s-.35:.3f}:d=0.35,volume={g:.1f}dB,alimiter=limit=0.95:level=0,asplit[a1][a2];[a1]aresample=32000[a];[a2]aresample=24000[w]"
    r=subprocess.run(['nice','-n','4','ffmpeg','-y','-loglevel','error','-i',f'{P}/goc/{i}.mp4','-filter_complex',fc,'-map','[v]','-map','[a]','-c:v','libx264','-preset','slow','-crf','33','-g','125','-profile:v','high','-pix_fmt','yuv420p','-threads','2','-c:a','aac','-ac','1','-b:a','40k','-movflags','+faststart','-f','mp4',o+'.part','-map','[w]','-ac','1','-c:a','pcm_s16le','-f','wav',f'{P}/am/{n}.wav'],capture_output=True,text=True)
    if r.returncode: return n,'LỖI',r.stderr[-300:]
    os.replace(o+'.part',o); return n,T[n-1][1],f'{s:.2f}→{z:.2f}',f'{z-s:.1f}s',g,C[n],round(os.path.getsize(o)/1e6,2)
with ThreadPoolExecutor(2) as ex:
    for r in ex.map(mot,K): print(*r,flush=True)

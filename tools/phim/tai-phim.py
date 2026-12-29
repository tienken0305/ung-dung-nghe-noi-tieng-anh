# tải phim chính của 82 bài (bản 480p hoặc gần nhất) rồi tách tiếng 16 kHz
import sys,os,subprocess,glob,re,importlib.util
from concurrent.futures import ThreadPoolExecutor
D=sys.argv[1]; sp=importlib.util.spec_from_file_location('d',os.path.dirname(__file__)+'/doc-trang.py'); d=importlib.util.module_from_spec(sp); sp.loader.exec_module(d)
os.makedirs(D+'/goc',exist_ok=True); os.makedirs(D+'/wav',exist_ok=True)
def one(f):
    k=os.path.basename(f)[:-5]; m=d.media(open(f,encoding='utf8').read())[0]; U=m['u']; pick=next((u for q in ('_480p.mp4','_hq.mp4','_720p.mp4') for u in U if u.endswith(q)),U[0]); o=f'{D}/goc/{k}.mp4'
    u=re.sub(r'https://[^/]+/',"https://voa-video.voanews.eu/",pick)
    if not (os.path.exists(o) and os.path.getsize(o)>1e6):
        r=subprocess.run(['curl','-sS','-L','-m','300','--retry','3','-o',o+'.part','-w','%{http_code}',u],capture_output=True,text=True)
        if r.stdout!='200': return k,'LỖI '+r.stdout+' '+u
        os.replace(o+'.part',o)
    w=f'{D}/wav/{k}.wav'
    if not os.path.exists(w): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',o,'-ac','1','-ar','16000',w],check=True)
    return k,pick.split('_')[-1]+f' {os.path.getsize(o)/1e6:.0f}MB'
F=sorted(glob.glob(D+'/trang/v*.html'))
with ThreadPoolExecutor(4) as ex:
    for k,x in ex.map(one,F): print(k,x,flush=True)
print('XONG')

# tieng-xong.py <S> <thư mục voa> <bài,bài…>: tách lại tiếng từ phim gốc theo lời đã duyệt (moc-xong), rồi cho máy nghe lại từng câu
# NGHE=0: chỉ cắt tiếng, không nghe lại
# kết quả: am/<bài>.mp3, am/<bài>.json (số byte từng câu), soat/<bài>.json (máy nghe được gì ở từng câu)
import sys; S,D=sys.argv[1:3]; sys.path.insert(0,S+'/doc-mp3')
import os,json,re,subprocess,numpy as np
from concurrent.futures import ProcessPoolExecutor
F=.024; M=S+'/models/parakeet/x/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8'; R=None
def init():
    global R
    if os.environ.get('NGHE')=='0': return
    import sherpa_onnx; f=lambda n:os.path.join(M,n)
    R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f('encoder.int8.onnx'),decoder=f('decoder.int8.onnx'),joiner=f('joiner.int8.onnx'),tokens=f('tokens.txt'),num_threads=1,model_type='nemo_transducer')
def song(k,seg,g):
    N=len(seg); f=[f"[0:a]atrim=start={s:.3f}:end={t:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={max(0,t-s-.03):.3f}:d=0.03[a{i}]" for i,(s,t) in enumerate(seg)]
    fc=';'.join(f)+';'+''.join(f'[a{i}]' for i in range(N))+f"concat=n={N}:v=0:a=1[b];[b]volume={g:.1f}dB,alimiter=limit=0.95:level=0,aresample=24000[w]"
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f'{D}/goc/{k}.mp4','-filter_complex_script','/dev/stdin','-map','[w]','-ac','1','-f','f32le','-'],input=fc.encode(),capture_output=True)
    if r.returncode: raise RuntimeError(r.stderr[-300:])
    return np.frombuffer(r.stdout,np.float32)
def lam(k):
    m=json.load(open(f'{D}/moc-xong/{k}.json')); x=song(k,m['seg'],m.get('g',0)); N=[]; out=b''
    r=subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-reservoir','0','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([x,np.zeros(4800,np.float32)]).tobytes(),capture_output=True).stdout
    assert len(r)%144==0,len(r)%144; T=len(r)//144
    for u in m['l']:
        # bộ nén trễ 1105 mẫu + 528+1 mẫu giải nén, chừng hai khung
        a=int(round(u[2]/F))+2; b=int(round(u[3]/F))+2; a=min(a,T-1); b=min(max(b,a+1),T); N.append((b-a)*144); out+=r[a*144:b*144]
    os.makedirs(D+'/am',exist_ok=True); open(f'{D}/am/{k}.mp3','wb').write(out); json.dump(N,open(f'{D}/am/{k}.json','w'))
    if R is None: return k,len(N),round(len(out)/1e6,2),round(len(x)/24000-m['d'],2)
    # nghe lại: giải nén đúng gói đã cắt, tách theo số byte, thêm chút lặng hai đầu
    y=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','mp3','-i',f'{D}/am/{k}.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32); p=0; H=[]
    for n in N:
        q=p+n//144*384; c=y[int(p):int(q)]; p=q; z=np.zeros(4800,np.float32); s=R.create_stream(); s.accept_waveform(16000,np.concatenate([z,c,z])); R.decode_stream(s); H.append(s.result.text.strip())
    os.makedirs(D+'/soat',exist_ok=True); json.dump(H,open(f'{D}/soat/{k}.json','w'),ensure_ascii=False); return k,len(N),round(len(out)/1e6,2),round(len(x)/24000-m['d'],2)
if __name__=='__main__':
    with ProcessPoolExecutor(int(os.environ.get('P','4')),initializer=init) as ex:
        for r in ex.map(lam,sys.argv[3].split(',')): print(*r,flush=True)

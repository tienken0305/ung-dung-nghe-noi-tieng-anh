# nghe-ky.py <S> <voa> "bài|câu" …: cho máy nghe lại đúng câu đã cắt ở vài tốc độ và vài khoảng nới hai đầu, để quyết định chữ nào đúng
import sys; S,D=sys.argv[1:3]; sys.path.insert(0,S+'/doc-mp3'); sys.path.insert(0,S+'/scripts')
import importlib.util,json,subprocess,numpy as np
sp=importlib.util.spec_from_file_location('tx',S+'/scripts/tieng-xong.py'); sys.argv=[sys.argv[0],S,D]+sys.argv[3:]; tx=importlib.util.module_from_spec(sp); sp.loader.exec_module(tx); tx.init()
def nhanh(x,v):
    if v==1: return x
    return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar','16000','-ac','1','-i','-','-af',f'atempo={v}','-f','f32le','-'],input=x.tobytes(),capture_output=True).stdout,np.float32)
def nghe(x):
    z=np.zeros(4800,np.float32); s=tx.R.create_stream(); s.accept_waveform(16000,np.concatenate([z,x.astype(np.float32),z])); tx.R.decode_stream(s); return s.result.text.strip()
C={}
for q in sys.argv[3:]:
    k,i=q.split('|'); i=int(i); N=json.load(open(f'{D}/am/{k}.json')); m=json.load(open(f'{D}/moc-xong/{k}.json'))
    if k not in C: C[k]=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','mp3','-i',f'{D}/am/{k}.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    a=sum(N[:i])//144*384; b=a+N[i]//144*384; y=C[k]; print('##',q,m['l'][i][1])
    for v in (1,.85,.7,1.15): print(f'   {v}:',nghe(nhanh(y[a:b],v)),'  |  nới:',nghe(nhanh(y[max(0,a-3200):b+3200],v)))

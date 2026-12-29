# lay.py <kho> [phim.js khác] [ra.json]: lấy lời thoại và mốc giờ trong phim.js ra canh.json, tách tiếng từng tập ra wav/ (16 kHz), để các lệnh khác trong thư mục này làm việc
import sys,re,json,os,subprocess
from concurrent.futures import ThreadPoolExecutor
R=sys.argv[1]; t=open(sys.argv[2] if len(sys.argv)>2 else R+'/phim.js',encoding='utf8').read(); C={}; os.makedirs('wav',exist_ok=True)
for m in re.finditer(r'^"(v[\d-]+)":\{(.*?)l:\[\n(.*?)\]\}',t,re.S|re.M):
    d=m[2]; f=C[m[1]]={'d':float(re.search(r'\bd:([\d.]+)',d)[1]),'s':json.loads(re.search(r'\bs:(\[[\d,]+\])',d)[1]),'l':json.loads('['+m[3]+']')}; c=re.search(r'\bc:([\d.]+)',d); x=re.search(r'\bt:("(?:[^"\\]|\\.)*")',d)
    if c: f['c']=float(c[1])
    if x: f['t']=json.loads(x[1])
json.dump(C,open(sys.argv[3] if len(sys.argv)>3 else 'canh.json','w'),ensure_ascii=False)
list(ThreadPoolExecutor(4).map(lambda k:os.path.exists(f'wav/{k}.wav') or subprocess.run(['ffmpeg','-loglevel','error','-i',f'{R}/video/{k}.mp4','-ac','1','-ar','16000',f'wav/{k}.wav'],check=True),C)); print(len(C),'tập,',sum(len(f['l']) for f in C.values()),'câu')

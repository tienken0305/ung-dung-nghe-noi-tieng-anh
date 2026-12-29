# tìm các đoạn phim dừng lại cho học viên tập nói (dải xanh "Listen" / đỏ "Speak" ở góc trên trái), 4 khung hình mỗi giây
import sys,os,json,subprocess,re,numpy as np
from concurrent.futures import ProcessPoolExecutor
D=sys.argv[1]; W,H,F=128,72,4
def one(k):
    o=f'{D}/mat/{k}.json'
    if os.path.exists(o): return k,'có'
    r=subprocess.run(['nice','ffmpeg','-loglevel','error','-threads','1','-i',f'{D}/goc/{k}.mp4','-vf',f'fps={F},scale={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    a=np.frombuffer(r,np.uint8).reshape(-1,H,W,3).astype(np.int16)
    b=a[:,13:16,2:30].reshape(len(a),-1,3); m=b.mean(1); sd=b.std(1).max(1); R,G,B=m[:,0],m[:,1],m[:,2]
    ban=(sd<26)&(((B>150)&(B-R>70))|((R>140)&(R-G>100)&(R-B>90)))
    sat=(a.max(3)-a.min(3)).mean((1,2)); bright=a.mean((1,2,3)); diff=np.r_[0,np.abs(a[1:]-a[:-1]).mean((1,2,3))]
    json.dump({'f':F,'ban':''.join('1' if x else '0' for x in ban),'sat':[int(x) for x in sat],'sang':[int(x) for x in bright],'doi':[int(x) for x in diff]},open(o,'w')); return k,int(ban.sum())/F
if __name__=='__main__':
    os.makedirs(D+'/mat',exist_ok=True); K=sys.argv[2].split(',') if len(sys.argv)>2 else sorted((f[:-4] for f in os.listdir(D+'/goc') if f.endswith('.mp4')),key=lambda k:[int(x) for x in re.findall(r'\d+',k)])
    with ProcessPoolExecutor(2) as ex:
        for k,x in ex.map(one,K): print(k,x,flush=True)

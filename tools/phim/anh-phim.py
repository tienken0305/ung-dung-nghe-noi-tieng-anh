# anh-phim.py <voa> <thư mục ra> <bài,bài…>: lấy một khung hình có mặt người rõ nhất trong mỗi tập làm ảnh bìa 480x300
import sys,os,json,subprocess,numpy as np,cv2
D,R=sys.argv[1:3]; os.makedirs(R,exist_ok=True); W,H=640,262
C=cv2.CascadeClassifier(cv2.data.haarcascades+'haarcascade_frontalface_alt2.xml'); E=cv2.CascadeClassifier(cv2.data.haarcascades+'haarcascade_eye.xml')
def khung(k,t):
    r=subprocess.run(['ffmpeg','-loglevel','error','-ss',f'{t:.2f}','-i',f'{D}/ra/{k}.mp4','-frames:v','1','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(H,W,3) if len(r)==W*H*3 else None
CHON=json.load(open(D+'/anh-chon.json')) if os.path.exists(D+'/anh-chon.json') else {}   # giây chọn tay cho những tập máy chọn chưa đẹp
for k in sys.argv[3].split(','):
    m=json.load(open(f'{D}/moc/{k}.json')); L=[u for u in m['l'] if u[3]-u[2]>1.2 and len(u[1].split())>3]; T=[CHON[k]] if k in CHON else [(u[2]+u[3])/2 for u in L[::max(1,len(L)//26)]]
    best=(-1,None,None,None)
    for t in T:
        f=khung(k,t)
        if f is None: continue
        g=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY); F=[x for x in C.detectMultiScale(g,1.1,5,minSize=(34,34))]
        net=cv2.Laplacian(g,cv2.CV_64F).var(); sang=g.mean(); diem=0; cx=W/2
        for x,y,w,h in F:
            mat=len(E.detectMultiScale(g[y:y+h//2+h//8,x:x+w],1.1,4)); tr=y>6; diem+=min(w,120)*(1+.35*min(mat,2))*(1 if tr else .5)
        if F: cx=float(np.average([x+w/2 for x,y,w,h in F],weights=[w for x,y,w,h in F]))
        if len(F)>2: diem*=.8
        diem*=min(1,net/60)*(1 if 60<sang<205 else .6)
        if diem>best[0]: best=(diem,t,f,cx)
    s,t,f,cx=best; w=int(H*1.6); x=int(min(max(0,cx-w/2),W-w)); a=cv2.resize(f[:,x:x+w],(480,300),interpolation=cv2.INTER_CUBIC); cv2.imwrite(f'{R}/{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,72,cv2.IMWRITE_JPEG_OPTIMIZE,1,cv2.IMWRITE_JPEG_PROGRESSIVE,1]); print(k,round(s),round(t,1),os.path.getsize(f'{R}/{k}.jpg'),flush=True)

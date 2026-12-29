# xem-khung.py <voa> <ra.jpg> <bài,bài…>: 10 khung rải đều của mỗi tập, có ghi giây, để chọn ảnh bìa bằng mắt
import sys,json,subprocess,numpy as np,cv2
D,O=sys.argv[1:3]; R=[]
for k in sys.argv[3].split(','):
    m=json.load(open(f'{D}/moc/{k}.json')); L=[u for u in m['l'] if u[3]-u[2]>1]; H=[]
    for u in L[1::max(1,len(L)//10)][:10]:
        t=(u[2]+u[3])/2; r=subprocess.run(['ffmpeg','-loglevel','error','-ss',f'{t:.2f}','-i',f'{D}/ra/{k}.mp4','-frames:v','1','-vf','scale=220:-2','-f','image2pipe','-c:v','png','-'],capture_output=True).stdout
        f=cv2.imdecode(np.frombuffer(r,np.uint8),1); cv2.putText(f,f'{k} {t:.1f}',(4,12),0,.42,(0,255,255),1); H.append(f)
    while len(H)<10: H.append(np.zeros_like(H[0]))
    R.append(np.hstack(H))
cv2.imwrite(O,np.vstack(R),[1,80])

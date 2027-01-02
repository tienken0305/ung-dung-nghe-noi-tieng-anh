# doi-mep.py <kho> <tập> <số câu> <giây mới | dau=giây | cuoi=giây> [giây mở miệng]: dời mép của một câu trong phim
# Hai câu nói liền nhau:       doi-mep.py ~/fluentia v1-17 33 103.115       câu 32 hết và câu 33 bắt đầu ở giây 103,115
# Cạnh đó là một quãng trống:  doi-mep.py ~/fluentia v1-32 55 cuoi=209.87   chỉ dời mép cuối của câu 55, dau= thì chỉ dời mép đầu
# Câu đếm từ 0, như trong `l` của phim.js. Giây mở miệng: lúc câu đó nói chữ đầu, bỏ trống thì giữ như cũ
# Sửa mốc giờ trong phim.js (phimphut.js), nén lại tiếng của đúng những câu đó từ phim, nối vào cuối audio/us/<tập>-them.mp3 rồi trỏ mục lục audio/us.json sang đó. Các file mp3 khác giữ nguyên
# Cần ffmpeg. Xong thì chạy: node build.js, node tests/rooms3.js phim, node tests/audio.js file
import sys,os,re,json,subprocess
kho,k,i=sys.argv[1],sys.argv[2],int(sys.argv[3]); ben,x=(['']+sys.argv[4].split('='))[-2:]; x=round(float(x),3); assert ben in('','dau','cuoi'); mo=float(sys.argv[5]) if len(sys.argv)>5 else None
K=.024; C36='0123456789abcdefghijklmnopqrstuvwxyz'; b36=lambda n:C36[n] if n<36 else b36(n//36)+C36[n%36]; so=lambda v:f'{v:.3f}'.rstrip('0').rstrip('.') # K: một khung mp3, 144 byte
f=f'{kho}/'+('phim.js' if k[0]=='v' else 'phimphut.js'); t=open(f,encoding='utf8').read()
m=re.search(r'["\']?\b%s["\']?\s*:\s*\{'%re.escape(k),t); assert m,f'không có tập {k}'; d0=t.index('l:[',m.end())+3; d1=t.index(']]}',d0)+1
dong=t[d0:d1].split('\n'); V=[z for z,s in enumerate(dong) if s.strip().startswith('[')]; L=[json.loads(dong[z].strip().rstrip(',')) for z in V]
q=L[i]; S=[i] if ben else [i-1,i]; lo,hi={'':(L[i-1][3]+.25,q[4]-.25),'dau':(L[i-1][4] if i else 0,q[4]-.25),'cuoi':(q[3]+.25,L[i+1][3] if i+1<len(L) else 1e9)}[ben]
assert lo<=x<=hi,f'giây mới phải nằm trong khoảng {lo:.3f} tới {hi:.3f}'; print('trước:',*(f'{L[j][1]} {L[j][3]}-{L[j][4]}' for j in S),sep=' | ')
W={j:[L[j][3]+int(L[j][5][n:n+2],36)/50 for n in range(0,len(L[j][5]),2)] for j in S}
if ben!='cuoi': q[3]=x
if ben!='dau': L[S[0]][4]=x
if mo: W[i][0]=mo
for j,w in W.items(): # giờ từng từ: tính lại từ đầu câu mới, không ra ngoài câu, không đi lùi
    l=L[j]
    for n in range(len(w)): w[n]=max(w[n-1] if n else l[3],min(w[n],l[4]-.02))
    l[5]=''.join(b36(min(1295,round((v-l[3])*50))).rjust(2,'0') for v in w)
for z,l in((V[j],L[j]) for j in S):
    j=lambda v:json.dumps(v,ensure_ascii=False); dong[z]=re.match(r'\s*',dong[z])[0]+f'[{j(l[0])},{j(l[1])},{j(l[2])},{so(l[3])},{so(l[4])},{j(l[5])}]'+(',' if dong[z].rstrip().endswith(',') else '')
def ff(*a,v=None): r=subprocess.run(['ffmpeg','-loglevel','error',*a],input=v,capture_output=True); assert not r.returncode,r.stderr[-300:]; return r.stdout
H=ff('-f','s16le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-reservoir','0','-write_xing','0','-id3v2_version','0','-f','mp3','-',v=ff('-i',f'{kho}/video/{k}.mp4','-ac','1','-ar','24000','-f','s16le','-')+bytes(9600)); assert len(H)%144==0
J=json.load(open(f'{kho}/audio/us.json')); O=[]; g,o=k,0 # mục lục: mã, file, chỗ, dài
for s in J[k].split(' '):
    h,v=s.split(':'); n=int(v,36)
    if h[0]=='>': g,o=h[1:],n
    else: O.append([h,g,o,n]); o+=n
assert len(O)==len(L); them=f'{kho}/audio/us/{k}-them.mp3'; cuoi=os.path.getsize(them) if os.path.exists(them) else 0; moi=b''
for j in S: a,b=(round(v/K)+2 for v in L[j][3:5]); s=H[a*144:b*144]; O[j][1:]=[k+'-them',cuoi+len(moi),len(s)]; moi+=s # +2 khung: bộ nén mp3 đẩy tiếng lùi chừng đó
I=[]; cho=(k,0)
for h,g,o,n in O: I+=([] if (g,o)==cho else [f'>{g}:{b36(o)}'])+[f'{h}:{b36(n)}']; cho=(g,o+n)
J[k]=' '.join(I); open(f,'w',encoding='utf8').write(t[:d0]+'\n'.join(dong)+t[d1:]); open(them,'ab').write(moi); json.dump(J,open(f'{kho}/audio/us.json','w'),separators=(',',':'),ensure_ascii=False); print('xong, file bù thêm',len(moi)//1024,'KB')

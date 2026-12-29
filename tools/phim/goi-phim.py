# ghép kết quả vào kho: phim.js, video/*.mp4 và *.jpg, audio/us/v*.mp3 và mục lục audio/us.json
# goi-phim.py <kho> <thư mục voa> [chi-chu]   (chi-chu: chỉ viết lại phim.js cho những tập đã có phim trong kho)
# chỉ lấy tập đã đủ phim, tiếng và nghĩa của mọi câu
import sys,os,json,re,shutil
R,D=sys.argv[1:3]; CHU=len(sys.argv)>3
D36='0123456789abcdefghijklmnopqrstuvwxyz'
def b36(n):
    s=''
    while True:
        n,r=divmod(n,36); s=D36[r]+s
        if not n: return s
def hid(s):
    h=5381
    for c in s: h=((h*33)^ord(c))&0xffffffff
    return b36(h)
TEN=json.load(open(D+'/ten.json')) if os.path.exists(D+'/ten.json') else {}
key=lambda k:[k[0]]+[int(x) for x in re.findall(r'\d+',k)]
K=sorted((f[:-5] for f in os.listdir(D+'/moc-xong') if f.endswith('.json')),key=key); M={k:json.load(open(f'{D}/moc-xong/{k}.json')) for k in K}
K=[k for k in K if all(u[5] for u in M[k]['l']) and (os.path.exists(f'{R}/video/{k}.mp4') if CHU else os.path.exists(f'{D}/ra/{k}.mp4') and os.path.exists(f'{D}/am/{k}.mp3') and os.path.exists(f'{D}/anh/{k}.jpg'))]
js=json.dumps; out=[]; idx=json.load(open(R+'/audio/us.json')); no=0
for k in K:
    m=M[k]; L=[]
    for who,t,a,b,g,vi in m['l']:
        no+=not vi; w=''.join(b36(min(1295,max(0,round(x*50)))).rjust(2,'0') for x in g)
        L.append('['+','.join([js(who,ensure_ascii=False),js(t,ensure_ascii=False),js(vi,ensure_ascii=False),f'{a:.3f}'.rstrip('0').rstrip('.'),f'{b:.3f}'.rstrip('0').rstrip('.'),js(w)])+']')
    x=''.join([f"t:{js(TEN[k],ensure_ascii=False)}," if k in TEN else '',f"c:{m['c']}," if m.get('c') else ''])
    out.append(f"{js(k)}:{{{x}d:{m['d']},s:{js(m['s'],separators=(',',':'))},l:[\n"+',\n'.join(L)+']}')
    if CHU: continue
    os.makedirs(R+'/video',exist_ok=True); shutil.copyfile(f'{D}/ra/{k}.mp4',f'{R}/video/{k}.mp4'); shutil.copyfile(f'{D}/am/{k}.mp3',f'{R}/audio/us/{k}.mp3'); shutil.copyfile(f'{D}/anh/{k}.jpg',f'{R}/video/{k}.jpg'); N=json.load(open(f'{D}/am/{k}.json')); assert len(N)==len(m['l']) and sum(N)==os.path.getsize(f'{D}/am/{k}.mp3'),k; idx[k]=' '.join(f"{hid(u[1])}:{b36(n)}" for u,n in zip(m['l'],N))
open(R+'/phim.js','w',encoding='utf8').write('// Lời thoại và mốc giờ của các cảnh phim người thật (VOA Learning English, learningenglish.voanews.com, thuộc phạm vi công cộng). Tạo bằng tools/phim.\n// bài: {d độ dài file, s câu đầu của từng cảnh, l [[người nói, câu, nghĩa, giây bắt đầu, giây kết thúc, mốc từng từ: hai chữ cơ số 36 là một phần năm mươi giây]]}\nconst CANH={\n'+',\n'.join(out)+'\n};\n')
if not CHU: json.dump(idx,open(R+'/audio/us.json','w'),separators=(',',':'),ensure_ascii=False)
print(len(K),'tập,',sum(len(M[k]['l']) for k in K),'câu, thiếu nghĩa',no,'| phim.js',os.path.getsize(R+'/phim.js')//1024,'KB')

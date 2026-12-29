# goi.py <kho> <canh-cu.json> <canh-moi.json>: ghi phim.js, mục lục tiếng audio/us.json, và gói bù audio/us/<tập>-them.mp3
# Tiếng từng câu là một khúc của file mp3 đã có trong kho, nên đổi mép câu chỉ phải ghi lại mục lục. Câu nào cần đoạn mà file cũ không có thì nén lại từ phim, để ở gói bù.
import sys,os,json,re,subprocess,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import gom
R,CU,MOI=sys.argv[1:4]; F=.024; D36='0123456789abcdefghijklmnopqrstuvwxyz'
def b36(n):
    s=''
    while True:
        n,r=divmod(n,36); s=D36[r]+s
        if not n: return s
def hid(s):
    h=5381
    for c in s: h=((h*33)^ord(c))&0xffffffff
    return b36(h)
so=lambda x:f'{x:.3f}'.rstrip('0').rstrip('.')
cu,moi=json.load(open(CU)),json.load(open(MOI)); J=json.load(open(R+'/audio/us.json')); goc=json.load(open(sys.argv[4])) if len(sys.argv)>4 else J; js=json.dumps; out=[]
def nen(k):
    """nén tiếng của cả tập đúng kiểu các gói cũ, trả về các khung mp3"""
    p=subprocess.run(['ffmpeg','-loglevel','error','-i',f'{R}/video/{k}.mp4','-ac','1','-ar','24000','-f','f32le','-'],capture_output=True); assert not p.returncode,p.stderr[-200:]
    x=np.concatenate([np.frombuffer(p.stdout,np.float32),np.zeros(4800,np.float32)])
    r=subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-reservoir','0','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.tobytes(),capture_output=True); assert not r.returncode and len(r.stdout)%144==0,r.stderr[-200:]
    return r.stdout
def lam(k):
    f=moi[k]; THEM=b''; dem=dict(cau=0,bu=0,luot=0); lech=[0]; N=[int(x.split(':')[1],36) for x in goc[k].split(' ') if x[0]!='>']; L0=cu[k]['l']; assert len(N)==len(L0) and sum(N)==os.path.getsize(f'{R}/audio/us/{k}.mp3'),k
    co={}; o=0
    for l,n in zip(L0,N):
        g=int(round(l[3]/F))
        for q in range(n//144): co.setdefault(g+q,o+q*144)
        o+=n
    s=f['s']+[len(f['l'])]; f['n']=[]
    for a,b in zip(s,s[1:]): f['n']+=[a+x for x in gom.chia(f['l'][a:b],[bool(f['noi'][i+1][0]) for i in range(a,b)])]
    dem['luot']+=len(f['n']); I=[]; cho=(k,0); kh=None; L=[]
    for who,t,vi,a,b,w in f['l']:
        dem['cau']+=1; g0,g1=int(round(a/F)),int(round(b/F)); q=[co.get(g) for g in range(g0,g1)]; x=next((i for i,v in enumerate(q) if v is not None),None); du=False
        if x is not None:
            y=max(i for i,v in enumerate(q) if v is not None); lien=all(q[i] is not None and q[i]==q[x]+(i-x)*144 for i in range(x,y+1)); du=lien and x<=4 and len(q)-1-y<=6
        if du: tep,cho1,n=k,q[x],(y-x+1)*144; lech.append((x+len(q)-1-y)*F)
        else:
            if kh is None: kh=nen(k)
            T=len(kh)//144; c0,c1=min(g0+2,T-1),min(g1+2,T); tep,cho1,n=k+'-them',len(THEM),(c1-c0)*144; THEM+=kh[c0*144:c1*144]; dem['bu']+=1
        if (tep,cho1)!=cho: I.append(f'>{tep}:{b36(cho1)}')
        I.append(f'{hid(t)}:{b36(n)}'); cho=(tep,cho1+n)
        L.append('['+','.join([js(who,ensure_ascii=False),js(t,ensure_ascii=False),js(vi,ensure_ascii=False),so(a),so(b),js(''.join(b36(min(1295,max(0,round((v-a)*50)))).rjust(2,'0') for v in w))])+']')
    x=''.join([f"t:{js(f['t'],ensure_ascii=False)}," if f.get('t') else '',f"c:{f['c']}," if f.get('c') else ''])
    bu=f'{R}/audio/us/{k}-them.mp3'
    if THEM: open(bu,'wb').write(THEM)
    elif os.path.exists(bu): os.remove(bu)
    return k,' '.join(I),f"{js(k)}:{{{x}d:{f['d']},s:{js(f['s'],separators=(',',':'))},n:{js(f['n'],separators=(',',':'))},l:[\n"+',\n'.join(L)+']}',dem,max(lech),len(THEM)
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    tong=dict(cau=0,bu=0,luot=0); hut=0; nang=[]
    with ProcessPoolExecutor(4) as ex:
        for k,I,ph,d,h,n in ex.map(lam,list(moi)):
            J[k]=I; out.append(ph); hut=max(hut,h); nang.append(n)
            for z in d: tong[z]+=d[z]
    open(R+'/phim.js','w',encoding='utf8').write('// Lời thoại và mốc giờ của các cảnh phim người thật (VOA Learning English, learningenglish.voanews.com, thuộc phạm vi công cộng). Tạo bằng tools/phim.\n// bài: {d độ dài file, s câu đầu của từng cảnh, n câu đầu của từng lượt chép chính tả, l [[người nói, câu, nghĩa, giây bắt đầu, giây kết thúc, mốc từng từ: hai chữ cơ số 36 là một phần năm mươi giây]]}\nconst CANH={\n'+',\n'.join(out)+'\n};\n')
    json.dump(J,open(R+'/audio/us.json','w'),separators=(',',':'),ensure_ascii=False)
    print(tong,'| gói bù',sum(1 for n in nang if n),'file,',round(sum(nang)/1e6,2),'MB, lớn nhất',max(nang)//1024,'KB | hụt lặng nhiều nhất',round(hut,3),'giây | us.json',os.path.getsize(R+'/audio/us.json')//1024,'KB, phim.js',os.path.getsize(R+'/phim.js')//1024,'KB')

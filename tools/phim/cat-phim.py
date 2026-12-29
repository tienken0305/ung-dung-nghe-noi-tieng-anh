# cắt phim thành tập chỉ còn các cảnh nói chuyện: tính mốc từng câu, chia cảnh, nén video, tách tiếng thành gói mp3 từng câu
# cat-phim.py <S> <thư mục voa> tinh|phim|tieng <bài,bài…>   (tinh: chỉ tính mốc, ghi moc/<bài>.json)
import sys; S,D,LAM=sys.argv[1:4]; sys.path.insert(0,S+'/doc-mp3'); sys.argv=[sys.argv[0],D]+sys.argv[4:]
import os,json,re,subprocess,numpy as np,soundfile as sf,importlib.util
from concurrent.futures import ProcessPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); sp=importlib.util.spec_from_file_location('khop',H+'/khop.py'); K=importlib.util.module_from_spec(sp); sp.loader.exec_module(K)
F=.024  # một khung mp3 24 kHz
q=lambda t:round(round(t/F)*F,3)
SMALL=re.compile(r"^(oh|ah|uh|um|uhm|hm+|hey|well|ha|haha|wow|ooh|mm+|er|yeah|yes|no|okay|ok|hi|hello|so|bye|great)$",re.I)
# chữ nhỏ hay bị nuốt gần hết khi nói nhanh: có trong lời thoại in thì vẫn giữ
NHO=set("am is are was were a an the to of in on at for i you he she it we they have has had do does did will would can could be been not me him her my your his our their with from as or and if but us them this these those".split())
tran=lambda w:re.sub(r"^[^\w$']+|[^\w%']+$",'',w)
hoa=lambda x,w:x[0].upper()+x[1:] if tran(w)[:1].isupper() or x[0]=='i' and x[1:2] in('',"'") else x
def van(t,I,B,used=()):
    """đối chiếu lời thoại in sẵn với lời máy nghe được trong phim: chỉ giữ chữ có thật, và viết đúng dạng rút gọn mà diễn viên nói. Trả về (câu, mốc từng chữ) hoặc None nếu câu bị cụt"""
    P=[]; k=0
    for w in re.findall(r"\S+",t): n=len(K.toks(w)); P.append([w,I[k:k+n],n]); k+=n
    # bỏ hẳn những vế không có trong phim
    V=[[]]
    for p in P:
        V[-1].append(p)
        if re.search(r"[.!?…][\"')]*$",p[0]) and not re.match(r"^(Ms|Mr|Mrs|Dr|U\.S|D\.C|St)\.$",p[0]): V.append([])
    V=[v for v in V if any(x is not None for p in v for x in p[1])]; P=[p for v in V for p in v]
    if not P: return None
    have=[any(x is not None for x in p[1]) for p in P]; first=have.index(True); last=len(P)-1-have[::-1].index(True)
    lac=lambda L:[tran(p[0]).lower() for p in L if p[2] and not SMALL.match(tran(p[0]))]
    if len(lac(P[:first]))>1 or len(lac(P[last+1:]))>1: return None
    O=[]
    for i,(w,J,n) in enumerate(P):
        l=tran(w).lower().replace('’',"'"); duoi=re.search(r"[^\w%']*$",w)[0]
        if n==0:
            if first<i<=last+1 and O: O.append([w,None])
            continue
        X=[x for x in J if x is not None]
        if X:
            src={B[x][4] for x in X}
            if n==2 and len(X)==2 and len(src)==2 and "'" in l: O+=[[hoa(K.norm(B[X[0]][5]),w),X[0]],[K.norm(B[X[1]][5])+duoi,X[1]]]; continue
            raw=B[X[0]][5]
            if n==1 and O and B[X[0]][3]=='' and "'" in raw and "'" not in O[-1][0] and O[-1][1] is not None and B[O[-1][1]][4]==B[X[0]][4]: O[-1][0]=hoa(re.sub(r"[^\w']+$",'',raw).lower(),O[-1][0])+duoi; continue
            O.append([w,X[0]]); continue
        a=max([x for p in P[:i] for x in p[1] if x is not None],default=None); b=min([x for p in P[i+1:] for x in p[1] if x is not None],default=None)
        ten=bool(re.match(r"^[\"'(]*[A-Z]",w)) and i>0 and l!='i' or bool(re.search(r"\d",w)) or l in('percent','doctor','dr','mt','st')
        if a is not None and b is not None:
            free=[x for x in range(a+1,b) if B[x][3]]; hp,hn=B[a][0],B[b][0]
            if free:
                h=[B[x][0] for x in free]
                if len(h)==1 and l in NHO and h[0] in NHO: O.append([hoa(h[0],w)+duoi,free[0]])
                elif not SMALL.match(l): O.append([w,free[0]])
                continue
            np=K.toks(P[i-1][0])[-1][1] if K.toks(P[i-1][0]) else ''; nn=K.toks(P[i+1][0])[0][1] if K.toks(P[i+1][0]) else ''
            if K.sim(np+l,hp)>=1 or K.sim(l+nn,hn)>=1 or l in NHO or ten: O.append([w,None])
        elif a is not None:
            if i==last+1 and a+1<len(B) and a+1 not in used and B[a+1][1]-B[a][2]<.5 and not SMALL.match(l): O.append([w,a+1])
            elif not SMALL.match(l): return None
        elif l in NHO and l not in('and','but','or','if') or ten and b>0 and b-1 not in used and B[b][1]-B[b-1][2]<.5: O.append([w,None])
    out=' '.join(w for w,_ in O); out=re.sub(r'\s+([,.!?])',r'\1',out); out=re.sub(r'^[^\w"\'$]+','',out)
    if not out: return None
    if out[0].islower() and not t.lstrip('"\' ')[:1].islower(): out=out[0].upper()+out[1:]
    out=out.replace('“','"').replace('”','"').replace('’',"'").replace('‘',"'")
    out=re.sub(r'\*+\.?','',out)
    if out.count('"')%2: out=out.replace('"','')
    end=re.search(r'([.!?…]+|,)["\')]*$',P[-1][0]); out=re.sub(r'\s+',' ',out).strip(' ,;:-–—')
    if not re.search(r'[.!?…]["\')]*$',out): out+=(re.sub(r'["\')]','',end[0]) if end else '.')
    G=[]   # mốc của từng chữ cách nhau bằng khoảng trắng trong câu cuối cùng
    for w,x in O:
        if re.search(r'\w',w) or G and not re.match(r'^[,.!?]',w): G+=[x]+[None]*(len(w.split())-1)
    CU={}   # từ gồm nhiều tiếng (số điện thoại, giờ, corn-on-the-cob): tiếng cuối cùng nằm ở đâu
    for p in P:
        X=[x for x in p[1] if x is not None]
        if X: CU[X[0]]=X[-1]
    return out,G,CU
NAME={'MINDY':'Mindy','A VO':'Anna','C':'Marsha','FF H':'Hatcher','FF J':'Jones','BOTH':'Anna'}
def ten(w):
    w=re.sub(r"(?i)[' ]*s? voice$| vo$",'',w).strip(); w=NAME.get(w,w)
    return ' '.join(x if not x.isupper() or len(x)<2 else x.capitalize() for x in w.split())
def tinh(k):
    O,B,inb=K.one(k); used={x for u in O if u['a'] is not None and u['hit']/u['n']>=.55 for x in u['I'] if x is not None}; x,sr=sf.read(f'{D}/wav/{k}.wav',dtype='float32'); w=int(sr*.01); n=len(x)//w; e=np.sqrt((x[:n*w].reshape(n,w)**2).mean(1)+1e-12); e=np.convolve(e,np.ones(5)/5,'same'); dur=len(x)/sr
    L=[]
    for u in O:
        if u['a'] is None or u['hit']/u['n']<.55: continue
        r=van(u['t'],u['I'],B,used)
        if not r or not K.toks(r[0]): continue
        t,I,CU=r; I=(I+[None]*99)[:len(t.split())]; J=[x for x in I if x is not None]
        if not J: continue
        z=max(CU.get(J[-1],J[-1]),J[-1]); L.append({'who':ten(u['who']),'t':t,'a0':B[J[0]][1],'b0':B[z][2],'j0':J[0],'j1':z,'I':I})
    L.sort(key=lambda u:u['a0']); L=[u for i,u in enumerate(L) if i==0 or u['a0']>=L[i-1]['b0']-.15]
    # máy nghe có giờ cho cả những từ không nằm trong lời thoại: không cắt lấn sang tiếng của người khác
    pe=lambda j:B[j-1][2] if j>0 else 0; ns=lambda j:B[j+1][1] if j+1<len(B) else dur
    day=lambda a,b:(lambda i,j:(i+int(np.argmin(e[i:j])))*.01 if j>i else (a+b)/2)(int(a/.01),int(b/.01))
    runs=[]
    for i,u in enumerate(L):
        p=L[i-1] if i else None; gap=u['a0']-p['b0'] if p else 99; la=u['j0']-p['j1']-1 if p else 0
        cut=p is None or gap>4 or la>=4 or inb(p['b0'],u['a0'])
        if cut:
            u['a']=max(u['a0']-.28,pe(u['j0'])+.04 if pe(u['j0'])<u['a0'] else u['a0']-.1)
            if p: p['b']=min(p['b0']+.5,max(p['b0']+.06,ns(p['j1'])-.04))
            runs.append([u])
        else:
            if gap<=1.1 and la==0: c=day(p['b0']+.03,u['a0']-.03) if gap>.1 else (p['b0']+u['a0'])/2; p['b']=u['a']=c
            else: p['b']=min(p['b0']+.5,max(p['b0']+.06,ns(p['j1'])-.04)); u['a']=max(u['a0']-.28,min(u['a0']-.04,pe(u['j0'])+.04))
            runs[-1].append(u)
    if L: L[-1]['b']=min(L[-1]['b0']+.5,max(L[-1]['b0']+.06,ns(L[-1]['j1'])-.04))
    # đoạn phim giữ lại: mỗi mạch chuyện thêm chút đầu đuôi
    seg=[]
    for r in runs:
        a=r[0]['a']; b=r[-1]['b']; lo=pe(r[0]['j0']); hi=ns(r[-1]['j1']); s=max(a-.6,min(a,lo+.1)); t=min(b+.5,max(b,hi-.12))
        while s<a and inb(s,s): s+=.25
        while t>b and inb(t,t): t-=.25
        s=min(s,a); t=max(t,b)
        if seg and s-seg[-1][1]<.6 and not inb(seg[-1][1],s): seg[-1][1]=t; seg[-1][2]+=r
        else: seg.append([s,t,list(r)])
    o=0; out=[]; brk=set()
    for s,t,r in seg:
        s=round(s/.04)*.04; t=round(t/.04)*.04
        for u in r:
            a=q(o+u['a']-s); b=q(o+u['b']-s); g=[None if x is None else round(o+B[x][1]-s-a,2) for x in u['I']]
            # từ máy không bắt được: chia đều giữa hai mốc bên cạnh
            for i in range(len(g)):
                if g[i] is None:
                    l=next((g[j] for j in range(i-1,-1,-1) if g[j] is not None),0); m=next((j for j in range(i+1,len(g)) if g[j] is not None),None); g[i]=l+.15 if m is None else l+(g[m]-l)/(m-i+1)
            out.append([u['who'],u['t'],a,max(b,a+.3),g])
        brk.add(len(out)); o+=t-s
    # chia cảnh: khoảng 34 giây, 5-9 câu, thích ngắt ở chỗ nghỉ dài hoặc hết một mạch
    n=len(out); best=[1e9]*(n+1); pre=[0]*(n+1); best[0]=0
    for j in range(1,n+1):
        for i in range(max(0,j-12),j):
            d=out[j-1][3]-out[i][2]; c=j-i; g=(out[j][2]-out[j-1][3]) if j<n else 9; cost=((d-34)/16)**2+(((c-7)/3)**2 if not 5<=c<=9 else 0)+(4 if c<3 else 0)+(6 if d>62 else 0)-(1.6 if j in brk else 0)-min(1.2,g*.6)
            if best[i]+cost<best[j]: best[j]=best[i]+cost; pre[j]=i
    sc=[]; j=n
    while j>0: sc.append(pre[j]); j=pre[j]
    # độ to của tiếng nói trong cả tập, để tập nào cũng to như nhau
    P=np.concatenate([x[int(u['a0']*sr):int(u['b0']*sr)] for u in L]) if L else x; M=len(P)//w; z=np.sqrt((P[:M*w].reshape(M,w)**2).mean(1)+1e-12); z=z[z>np.percentile(z,40)]; to=20*np.log10(np.sqrt((z**2).mean())); G=round(float(np.clip(-19.5-to,-8,16)),1)
    R={'d':round(o,2),'g':G,'s':sc[::-1],'l':out,'seg':[[round(s/.04)*.04,round(t/.04)*.04] for s,t,_ in seg]}
    mo=os.environ.get('MOC','moc'); os.makedirs(f'{D}/{mo}',exist_ok=True); json.dump(R,open(f'{D}/{mo}/{k}.json','w'),ensure_ascii=False); return k,len(out),len(O),round(o),len(sc)
def phim(k):
    # cắt bỏ mép dưới, nơi phim in sẵn lời thoại; tiếng 24 kHz để riêng cho gói mp3 từng câu
    m=json.load(open(f'{D}/moc/{k}.json')); o=f'{D}/ra/{k}.mp4'; os.makedirs(D+'/ra',exist_ok=True); os.makedirs(D+'/am',exist_ok=True); f=[]; N=len(m['seg']); C=m.get('c') or .73
    for i,(s,t) in enumerate(m['seg']): f.append(f"[0:v]trim=start={s:.3f}:end={t:.3f},setpts=PTS-STARTPTS,fps=25,crop=iw:trunc(ih*{C}/2)*2:0:0,scale=640:-2:flags=lanczos,setsar=1[v{i}];[0:a]atrim=start={s:.3f}:end={t:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={max(0,t-s-.03):.3f}:d=0.03[a{i}]")
    fc=';'.join(f)+';'+''.join(f'[v{i}][a{i}]' for i in range(N))+f"concat=n={N}:v=1:a=1[v][b];[b]volume={m.get('g',0):.1f}dB,alimiter=limit=0.95:level=0,asplit[a1][a2];[a1]aresample=32000[a];[a2]aresample=24000[w]"
    r=subprocess.run(['nice','ffmpeg','-y','-loglevel','error','-i',f'{D}/goc/{k}.mp4','-filter_complex_script','/dev/stdin','-map','[v]','-map','[a]','-c:v','libx264','-preset','slow','-crf','34','-g','125','-profile:v','high','-pix_fmt','yuv420p','-c:a','aac','-ac','1','-b:a','40k','-movflags','+faststart','-f','mp4',o+'.part.mp4','-map','[w]','-ac','1','-c:a','pcm_s16le',f'{D}/am/{k}.wav'],input=fc,capture_output=True,text=True)
    if r.returncode: return k,'LỖI '+r.stderr[-300:]
    os.replace(o+'.part.mp4',o); return (k,round(os.path.getsize(o)/1e6,2))+tieng(k)[1:]
def tieng(k):
    # gói mp3 từng câu, 24 kHz 48 kbps, mỗi câu là một chuỗi khung trọn vẹn: ghép lại vẫn liền
    m=json.load(open(f'{D}/moc/{k}.json')); x,sr=sf.read(f'{D}/am/{k}.wav',dtype='float32'); assert sr==24000; N=[]; out=b''
    r=subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-reservoir','0','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([x,np.zeros(4800,np.float32)]).tobytes(),capture_output=True).stdout
    assert len(r)%144==0,len(r)%144; T=len(r)//144
    for u in m['l']:
        # bộ nén trễ 1105 mẫu + 528+1 mẫu giải nén, chừng hai khung
        a=int(round(u[2]/F))+2; b=int(round(u[3]/F))+2; a=min(a,T-1); b=min(max(b,a+1),T); N.append((b-a)*144); out+=r[a*144:b*144]
    open(f'{D}/am/{k}.mp3','wb').write(out); json.dump(N,open(f'{D}/am/{k}.json','w')); os.remove(f'{D}/am/{k}.wav'); return k,round(len(out)/1e6,2)
if __name__=='__main__':
    ks=sys.argv[2].split(',') if len(sys.argv)>2 else sorted((f[:-5] for f in os.listdir(D+'/nghe') if f.endswith('.json')),key=lambda k:[int(x) for x in re.findall(r'\d+',k)])
    with ProcessPoolExecutor(int(os.environ.get('P','2'))) as ex:
        for r in ex.map({'tinh':tinh,'phim':phim,'tieng':tieng}[LAM],ks): print(*r,flush=True)

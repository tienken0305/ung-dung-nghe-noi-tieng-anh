# mep.py <canh.json> <ra.json>: đặt lại hai mép của từng câu theo tiếng thật
# cần: wav/<tập>.wav (16 kHz), tu/<tập>.json ([[từ, đầu, cuối], …] do máy nghe cả phim)
import sys,json,re,difflib,numpy as np,soundfile as sf
H=.01 # một ô 10 ms
goc=lambda w:re.sub(r"[^a-z0-9]","",w.lower())
DV='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); CH='_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()
def docso(n):
    """đọc một số nguyên thành chữ"""
    if n<20: return [DV[n]]
    if n<100: return [CH[n//10]]+(docso(n%10) if n%10 else [])
    if 1100<=n<2000 or 2010<=n<2100: return docso(n//100)+(['hundred'] if n%100==0 else docso(n%100))
    if n<1000: return docso(n//100)+['hundred']+(docso(n%100) if n%100 else [])
    return docso(n//1000)+['thousand']+(docso(n%1000) if n%1000 else [])
def noi(w):
    """một từ viết thành các từ nói ra: $10 -> ten dollars, 555-8986 -> five five five eight nine eight six, people-watching -> people watching"""
    w=w.lower().replace('’',"'"); t=re.sub(r"[^a-z0-9$.,:'-]",'',w).strip(".,:'-")
    if re.fullmatch(r'\d{3}-\d{4}',t): return [DV[int(c)] for c in t if c.isdigit()]
    if re.search(r'\d',t):
        tien=t.startswith('$'); t=t.strip('$').replace(',',''); O=[]
        for p in re.findall(r'\d+|[a-z]+|\.',t):
            if p.isdigit(): O+=docso(int(p)) if len(p)<7 else [DV[int(c)] for c in p]
            elif p=='.': O+=[] if tien else ['point']
            elif p in('am','pm'): O.append(p)
            elif p not in('st','nd','rd','th','s'): O.append(p)
        if ':' in t: O=[x for x in O if x!='zero']
        return O+(['dollars'] if tien and '.' not in t else [])
    if re.fullmatch(r'[a-z](-[a-z])+',t): return [t.replace('-','')]
    return [x for x in (goc(p) for p in t.split('-')) if x]
def tieng(x):
    """độ to từng 10 ms trong dải giọng nói, tính bằng dB, đã nhấc âm gió lên cho khỏi mất đuôi s, f, t"""
    n=160; L=400; x=np.concatenate([np.zeros(L//2),np.append(x[0],x[1:]-.9*x[:-1]),np.zeros(L)]); F=(len(x)-L)//n; w=np.hanning(L); E=np.empty(F)
    f=np.fft.rfftfreq(512,1/16000); g=(f>150)&(f<7500)
    for a in range(0,F,4000):
        i=np.arange(a,min(F,a+4000))[:,None]*n+np.arange(L)[None]; E[a:a+4000]=(np.abs(np.fft.rfft(x[i]*w,512))[:,g]**2).sum(1)
    return 10*np.log10(E+1e-7)
def nguong(E):
    """ngưỡng yên lặng tại từng chỗ: nằm giữa nền và tiếng nói quanh đó"""
    n=len(E); T=np.empty(n); r=300
    P=list(range(0,n,50)); lo=[];hi=[]
    for c in P: s=E[max(0,c-r):c+r]; lo.append(np.percentile(s,6)); hi.append(np.percentile(s,88))
    lo=np.interp(np.arange(n),P,lo); hi=np.interp(np.arange(n),P,hi); return lo+np.clip((hi-lo)*.27,4,13),lo,hi
def khop(A,B):
    """A: [(từ, giây)] của lời, B: [(từ, giây)] máy nghe. Trả về chỉ số trong B cho từng từ của A, -1 nếu máy không nghe ra"""
    n,m=len(A),len(B); D=np.full((n+1,m+1),1e9); T=np.zeros((n+1,m+1),np.int8); D[0,:]=np.arange(m+1)*.6; T[0,1:]=2; D[1:,0]=np.arange(1,n+1)*.8; T[1:,0]=1; nho={}
    tb=np.array([b[1] for b in B])
    for i in range(1,n+1):
        w,t=A[i-1]; j0=max(1,int(np.searchsorted(tb,t-2.5))+1); j1=min(m,int(np.searchsorted(tb,t+2.5)))
        D[i,:j0]=np.minimum(D[i,:j0],D[i-1,:j0]+.8); T[i,1:j0]=1
        for j in range(1,m+1):
            b=D[i-1,j]+.8; k=1
            if D[i,j-1]+.6<b: b=D[i,j-1]+.6; k=2
            if j0<=j<=j1:
                q=(w,B[j-1][0]); s=nho.get(q)
                if s is None: s=0 if q[0]==q[1] else 1.15-difflib.SequenceMatcher(None,*q).ratio(); nho[q]=s
                c=D[i-1,j-1]+s+min(.5,abs(t-tb[j-1])*.25)
                if c<b: b=c; k=3
            D[i,j]=b; T[i,j]=k
    O=[-1]*n; i,j=n,m
    while i or j:
        k=T[i,j]
        if k==3:
            q=(A[i-1][0],B[j-1][0]); O[i-1]=j-1 if nho[q]<.75 else -1; i-=1; j-=1
        elif k==1: i-=1
        else: j-=1
    return O
def lang(E,T,a,b,dai=.05):
    """các quãng yên trong khoảng a..b giây"""
    i0,i1=max(0,int(a/H)),min(len(E),int(b/H)); q=E[i0:i1]<T[i0:i1]; O=[]; s=None
    for i,v in enumerate(list(q)+[False]):
        if v and s is None: s=i
        if not v and s is not None:
            if (i-s)*H>=dai-1e-6: O.append(((i0+s)*H,(i0+i)*H))
            s=None
    return O
def lam(k,f):
    x,_=sf.read(f'wav/{k}.wav',dtype='float32'); E=tieng(x); T,lo,hi=nguong(E); d=len(x)/16000
    B0=[(p,s+(e-s)*q/len(P),e,w) for w,s,e in json.load(open(f'tu/{k}.json')) for P in [noi(w)] for q,p in enumerate(P)]; B=[(w,s) for w,s,_,_ in B0]
    L=f['l']; n=len(L); A=[]; cho=[]
    for i,l in enumerate(L):
        for j,(w,t) in enumerate(zip(l[1].split(),l[5])):
            for q,p in enumerate(noi(w)): A.append((p,t+.25*q)); cho.append((i,j))
    O=khop(A,B); M=[{} for _ in L]; dung=set(); D=[[None,None,None,None] for _ in L] # đầu: giờ và chỗ trong lời máy nghe; cuối: giờ và chỗ
    for i in range(n):
        X=[q for q,c in enumerate(cho) if c[0]==i]; D[i]=[X[0],X[-1]]
    for (i,j),o in zip(cho,O):
        if o>=0: M[i].setdefault(j,o); dung.add(o)
    dau=[]; cuoi=[]
    for i,l in enumerate(L):
        x,y=D[i]; Z=[o for o in O[x:y+1] if o>=0]; cu0,cu1=l[3],l[4]
        # chữ máy nghe khác đi ở đầu hoặc cuối câu: lấy các từ chưa khớp nằm trong khoảng cũ của câu
        if O[x]>=0: dau.append((B0[O[x]][1],O[x]))
        else:
            z=Z[0] if Z else len(B0); s0=next((q for q in range(z-1,-1,-1) if q in dung),-1); G=[q for q in range(s0+1,z) if cu0-.15<B0[q][1]<cu1][-(D[i][1]-x+1):] if Z else [q for q in range(len(B0)) if q not in dung and cu0-.1<B0[q][1]<cu1-.05]
            G=G[-max(1,next((q for q in range(x,y+1) if O[q]>=0),y+1)-x):]
            dau.append((B0[G[0]][1],G[0]) if G else (max(cu0+.05,min(l[5][0],cu1-.2)),-1)); dung.update(G)
        if O[y]>=0: cuoi.append((B0[O[y]][1],O[y]))
        else:
            z=Z[-1] if Z else -1; s1=next((q for q in range(z+1,len(B0)) if q in dung),len(B0)) if Z else len(B0); G=[q for q in range(z+1,s1) if B0[q][1]<cu1-.05] if Z else ([q for q in range(len(B0)) if cu0-.1<B0[q][1]<cu1-.05 and q>=max(dau[-1][1],0)] if dau[-1][1]>=0 else [])
            G=G[:max(1,y-next((q for q in range(y,x-1,-1) if O[q]>=0),x-1))]
            cuoi.append((B0[G[-1]][1],G[-1]) if G else (max(l[5][-1],dau[-1][0]),-1)); dung.update(G)
    R=[]; Et=np.convolve(E,np.ones(3)/3,'same')
    def day(a,b):
        """chỗ nhỏ tiếng nhất trong khoảng"""
        i0=max(0,min(int(a/H),len(Et)-4)); i1=max(i0+3,int(b/H)); return (i0+int(np.argmin(Et[i0:i1])))*H
    for i in range(n+1):
        # ranh giới giữa câu i-1 và câu i
        tp,ip=cuoi[i-1] if i else (-.2,-1); tn,jn=dau[i] if i<n else (d+.1,len(B0))
        if tn<=tp: tn=tp+.12
        # tiếng nói không có trong lời nằm giữa hai câu
        U=[b for q,b in enumerate(B0) if tp+.05<b[1]<tn-.05 and q not in dung and (ip<0 or q>ip) and (jn<0 or q<jn)]
        t1=U[0][1] if U else tn; t0=U[-1][1] if U else tp
        def tim(a,b,moc):
            Q=lang(E,T,a+.07,b+.12); return [q for q in Q if q[1]-q[0]>=.15] or [q for q in Q if moc-.22<=q[1]<=moc+.12]
        G=tim(tp,t1,t1); r1=(G[0] if U else max(G,key=lambda q:q[1]-q[0])) if G else None
        if U: G=tim(t0,tn,tn); r2=G[-1] if G else None
        else: r2=r1
        dinh=[r1 is None,r2 is None]
        if r1 is None: m=d if i==n and not U else 0 if i==0 and not U else day(max(tp+.08,t1-.16),t1+.07); r1=(m,m)
        if r2 is None: m=d if i==n else 0 if i==0 and not U else (r1[0] if not U else day(max(t0+.08,tn-.16),tn+.07)); r2=(m,m)
        R.append((r1,r2,[u[3] for u in U],dinh[0] or dinh[1]))
    kq=[]; V=np.load(f'vad/{k}.npy'); C=.032
    def vang(t0,t1,n,cuoi):
        """quãng không có tiếng người (theo VAD) dài ít nhất n khúc trong t0..t1; cuoi: lấy quãng sau cùng"""
        i0,i1=max(0,int(t0/C)),min(len(V),int(t1/C)+1); O=[]; s=None
        for i in range(i0,i1+1):
            v=i<i1 and V[i]<.35
            if v and s is None: s=i
            if not v and s is not None:
                if i-s>=n: O.append((s*C,i*C))
                s=None
        return (O[-1] if cuoi else O[0]) if O else None
    for i,l in enumerate(L):
        (p0,p1),(q0,q1)=R[i][1],R[i+1][0]; on,tl=dau[i][0],cuoi[i][0]; tr=[u for u in B0 if u[1]<on-.02]; sa=[u for u in B0 if u[1]>tl+.02]
        # nhạc hay tiếng động ngay trước câu: theo chỗ bắt đầu có tiếng người, không xa từ đầu quá 0,45 giây
        if on-p1>.3:
            z=vang(max(on-3,tr[-1][1]+.1 if tr else 0),on+.1,2,True); m=max(p1,z[1]-.05 if z else 0,on-.45); m=min(m,on-.02); p0,p1=max(p0,m-.4),m
        # tiếng còn kéo dài sau từ cuối: dừng ở chỗ hết tiếng người
        w=(noi(next(x for x in reversed(l[1].split()) if noi(x))) or [''])[-1]; vh=re.sub(r'\W','',l[1].split()[-1]); dai=.3+.1*len(w)+(.35*len(vh) if vh.isupper() and 1<len(vh)<6 else 0)
        # ve: chỗ người nói ngừng hẳn sau từ cuối (VAD tụt xuống ít nhất 60 ms)
        c=next((c for c in range(max(0,int((tl-.05)/C)),min(len(V),int((tl+.5)/C))) if V[c]>.5),None); ve=None; nx=(sa[0][1]-.04) if sa else d
        if c is not None:
            z=0
            while c<len(V) and z<2: z=z+1 if V[c]<.35 else 0; c+=1
            ve=(c-z)*C
        if q0-tl>dai and ve is not None and ve+.06<q0 or q0-tl>dai+.35:
            m=min(q0,ve+.06 if ve is not None else q0,tl+dai+.35); q0,q1=m,min(m+.45,max(m,nx))
        # sau chỗ yên mà ngay đó vẫn còn tiếng người nói thì là phần còn lại của từ cuối (un...believable): lấy tiếp
        else:
            m=q0; het=min(nx-.05,tl+dai+.5)
            while m<het:
                f0=int(m/H); r0=next((f for f in range(f0,int(min(m+.35,het)/H)) if f+6<len(E) and np.mean(E[f:f+6]>T[f:f+6])>.8 and V[min(len(V)-1,int((f+3)*H/C))]>.5),None)
                if r0 is None: break
                f=r0+6
                while f+4<len(E) and f*H<het and (E[f:f+4]>T[f:f+4]).any() and V[min(len(V)-1,int(f*H/C))]>.35: f+=1
                if f*H<=m+.01: break
                m=min(f*H,het)
            if m>q0+.04: q1=max(m,min(m+.3,max(nx,m))); q0=m
        # đầu câu: lùi lại 0,2 giây trong chỗ yên; cuối câu: để ngân thêm 0,22 giây trong chỗ yên. Chỗ yên ngắn thì chia đôi
        a=max(p1-.2,p0+(p1-p0)*.45) if p1>p0 else p1
        b=min(q0+.22,q0+(q1-q0)*.45) if q1>q0 else q0
        a=max(0,a); b=min(d,b)
        if kq and a<kq[-1][4]: a=kq[-1][4]
        b=max(b,a+.25)
        # giờ từng từ theo máy nghe, từ nào không khớp thì nội suy từ giờ cũ
        t=l[5]; g=[B0[M[i][j]][1] if j in M[i] else None for j in range(len(t))]; ks=[j for j in range(len(t)) if g[j] is not None]
        if ks:
            lech=[g[j]-t[j] for j in ks]; g=[g[j] if g[j] is not None else t[j]+float(np.interp(j,ks,lech)) for j in range(len(t))]
        else: g=list(t)
        g[0]=max(a,min(g[0],p1+.02 if p1>a else g[0]));
        for j in range(1,len(g)): g[j]=max(g[j-1],min(g[j],b-.02))
        kq.append([l[0],l[1],l[2],round(a,3),round(b,3),[round(v,3) for v in g]])
    giua=[(R[i][2],R[i][3]) for i in range(n+1)]
    return kq,giua,[len(ks) for ks in M]
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    C=json.load(open(sys.argv[1])); K=list(C); N={}
    with ProcessPoolExecutor(4) as ex:
        for k,(l,giua,kh) in zip(K,ex.map(lam,K,[C[k] for k in K])):
            cu=C[k]['l']; C[k]['cu']=[[x[3],x[4]] for x in cu]; C[k]['l']=l; C[k]["noi"]=giua; N[k]=kh
    json.dump(C,open(sys.argv[2],'w'),ensure_ascii=False)
    tong=sum(len(f['l']) for f in C.values()); tu=sum(len(l[5]) for f in C.values() for l in f['l']); print('câu',tong,'từ',tu,'khớp máy nghe',sum(map(sum,N.values())))
    D=[(l[3]-c[0],l[4]-c[1]) for f in C.values() for l,c in zip(f['l'],f['cu'])]; D=np.array(D); print('đầu câu dời (giây) 5/50/95%',np.percentile(D[:,0],[1,5,50,95,99]).round(2),'cuối câu',np.percentile(D[:,1],[1,5,50,95,99]).round(2))
    print('chỗ dính không có quãng nghỉ',sum(1 for f in C.values() for u,g in f['noi'] if g),'| chỗ có tiếng không nằm trong lời',sum(1 for f in C.values() for u,g in f['noi'] if u))

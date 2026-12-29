# khớp lời thoại với từng giây của phim: loi.json (câu) + nghe/<bài>.json (từ máy nghe được, có giờ) + mat/<bài>.json (đoạn dừng để tập nói)
import sys,os,json,re,difflib,wave,numpy as np
D=sys.argv[1]; T=json.load(open(D+'/loi.json'))
NUM={'zero':'0','one':'1','two':'2','three':'3','four':'4','five':'5','six':'6','seven':'7','eight':'8','nine':'9','ten':'10','eleven':'11','twelve':'12','twenty':'20','thirty':'30','forty':'40','fifty':'50','hundred':'100','okay':'ok','alright':'right','mister':'mr'}
def norm(w): w=re.sub(r"[^a-z0-9']",'',w.lower().replace('’',"'")).strip("'"); return NUM.get(w,w)
# dạng rút gọn tách thành hai chữ ở cả hai bên, để "I am" trong lời in sẵn vẫn khớp với "I'm" trong phim
TACH={"can't":['can','not'],"won't":['will','not'],"cannot":['can','not'],"gonna":['going','to'],"wanna":['want','to'],"gotta":['got','to'],"y'all":['you','all']}
def tach(c):
    if c in TACH: return TACH[c]
    m=re.match(r"^(\w+)n't$",c)
    if m: return [m[1],'not']
    m=re.match(r"^(\w+)'(m|re|ve|ll|s|d)$",c)
    return [m[1],{'m':'am','re':'are','ve':'have','ll':'will','s':"'s",'d':"'d"}[m[2]]] if m else [c]
BANG={("is","'s"),("has","'s"),("us","'s"),("would","'d"),("had","'d"),("did","'d")}
def toks(t):
    O=[]
    for w in re.findall(r"[A-Za-z0-9$][\w'’.,:$%&]*",re.sub(r'(?<=\w)-(?=\w)',' ',t)):
        c=norm(w)
        if c.isdigit() and len(c)>2: O+=[(x,x) for x in c]
        elif c: O+=[(w,x) for x in tach(c)]
    return O
_c={}
def sim(a,b):
    if a==b: return 2.0
    if (a,b) in BANG or (b,a) in BANG: return 1.8
    k=(a,b)
    if k not in _c:
        r=difflib.SequenceMatcher(None,a,b).ratio(); _c[k]=1.0 if r>=.75 else .3 if r>=.6 else -1.6
        if a.replace("'",'')==b.replace("'",''): _c[k]=1.8
    return _c[k]
def align(A,B,brk):
    # A lời thoại, B máy nghe. bỏ từ của A tốn 0.9; bỏ từ của B: mở 1.6 (qua chỗ dừng tập nói thì chỉ 0.2), kéo dài 0.02
    n,m=len(A),len(B); NEG=-1e9; M=np.full((n+1,m+1),NEG); X=np.full((n+1,m+1),NEG); Y=np.full((n+1,m+1),NEG); tM=np.zeros((n+1,m+1),np.int8); tX=np.zeros((n+1,m+1),np.int8); tY=np.zeros((n+1,m+1),np.int8)
    M[0,0]=0; Y[0,1:]=-.01
    for i in range(1,n+1): X[i,0]=-.9*i; tX[i,0]=1 if i>1 else 0
    for i in range(1,n+1):
        a=A[i-1]
        for j in range(1,m+1):
            c=(M[i-1,j-1],X[i-1,j-1],Y[i-1,j-1]); k=c.index(max(c)); M[i,j]=c[k]+sim(a,B[j-1]); tM[i,j]=k
            c=(M[i-1,j]-.9,X[i-1,j]-.9,Y[i-1,j]-.9); k=c.index(max(c)); X[i,j]=c[k]; tX[i,j]=k
            o=.25 if brk[j-1] else 1.6; c=(M[i,j-1]-o,X[i,j-1]-o,Y[i,j-1]-.02); k=c.index(max(c)); Y[i,j]=c[k]; tY[i,j]=k
    i=n; e=[max(M[n,j],X[n,j]) for j in range(m+1)]; j=int(np.argmax(e)); s=0 if M[n,j]>=X[n,j] else 1; R=[None]*n
    while i>0:
        if s==0: k=tM[i,j]; R[i-1]=j-1 if sim(A[i-1],B[j-1])>0 else None; i-=1; j-=1
        elif s==1: k=tX[i,j]; i-=1
        else: k=tY[i,j]; j-=1
        s=k
        if j<0: break
    return R
def one(k):
    W=json.load(open(f'{D}/nghe/{k}.json')); ban=''
    if k.startswith('v1') and os.path.exists(f'{D}/mat/{k}.json'): ban=json.load(open(f'{D}/mat/{k}.json'))['ban']
    inb=lambda a,b:'11' in ban[max(0,int(a*4)):int(b*4)+2]
    B=[]
    for w,a,b in W['w']:
        if inb(a,b): continue
        P=[y for x in re.split(r'[-\s]',w) if norm(x) for y in (list(norm(x)) if norm(x).isdigit() and len(norm(x))>2 else [x])]
        for q,x in enumerate(P):
            d=(b-a)/len(P); X=tach(norm(x)); Z=sum(map(len,X)); t0=a+q*d; src=B[-1][4]+1 if B else 0
            for h,y in enumerate(X): t1=t0+d*len(y)/Z; B.append((y,t0,t1,x if h==0 else '',src,x)); t0=t1
    brk=[i>0 and inb(B[i-1][2],B[i][1]) for i in range(len(B))]
    U=[u for u in T[k] if not re.match(r'(?i)po?r?o?f',u[0])]; A=[]; own=[]
    for i,(who,t) in enumerate(U):
        for w,c in toks(t): A.append(c); own.append(i)
    R=align(A,[x[0] for x in B],brk); O=[]
    for i,(who,t) in enumerate(U):
        I=[R[q] for q in range(len(A)) if own[q]==i]; n=len(I); H=[x for x in I if x is not None]
        G=[]
        for x in H:
            if G and B[x][1]-B[G[-1][-1]][2]<(2.6 if x-G[-1][-1]<4 else 1.2): G[-1].append(x)
            else: G.append([x])
        if len(G)>1: H=max(G,key=len); I=[x if x in H else None for x in I]
        O.append({'who':who,'t':t,'n':n,'hit':len(H),'a':B[H[0]][1] if H else None,'b':B[H[-1]][2] if H else None,'I':I,'nghe':' '.join(B[x][3] for x in range(H[0],H[-1]+1) if B[x][3]) if H else ''})
    return O,B,inb
if __name__=='__main__':
    for k in sys.argv[2].split(','):
        O,B,inb=one(k); ok=sum(x['hit']==x['n'] for x in O); print('=====',k,'câu',len(O),'khớp trọn',ok,'thiếu',sum(0<x['hit']<x['n'] for x in O),'mất',sum(x['hit']==0 for x in O))
        for x in O:
            if x['a'] is None: print('   ----    ',x['t']); continue
            f='' if x['hit']==x['n'] and len(x['nghe'].split())<=x['n']+1 else f"   <{x['hit']}/{x['n']}> nghe: {x['nghe']}"
            print(f"{x['a']:7.2f}-{x['b']:7.2f} {x['who'][:9]:9} {x['t']}{f}")

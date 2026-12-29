# soat.py <thư mục voa> [bài…]: so chữ của từng câu với chữ máy nghe được từ chính tiếng đã cắt, in câu lệch
# cột cuối: máy nghe cả phim thì ở đúng chỗ đó nghe ra gì. Khớp một trong hai lần nghe là đạt.
import sys,json,os,re,difflib
D=sys.argv[1]; K=sys.argv[2:] or sorted((f[:-5] for f in os.listdir(D+'/soat')),key=lambda k:[int(x) for x in re.findall(r'\d+',k)])
SO={'zero':'0','one':'1','two':'2','three':'3','four':'4','five':'5','six':'6','seven':'7','eight':'8','nine':'9','ten':'10','eleven':'11','twelve':'12','fifteen':'15','twenty':'20','thirty':'30','forty':'40','fifty':'50'}
DOI={'katie':'caty','cady':'caty','weber':'weaver','webber':'weaver','ashleigh':'ashley','jonathon':'jonathan','amalia':'amelia','cave':'kaveh','caveh':'kaveh','penelopy':'penelope','til':'until','till':'until','grey':'gray','alright':'all right','ukelele':'ukulele','cuz':'because',"'cause":'because','yep':'yeah','ya':'you','mindy':'mindy','mendy':'mindy','theatre':'theater'}
def w(t):
    t=t.lower().replace('’',"'").replace('‑','-'); t=re.sub(r"\b(ms|mrs|mr|dr|st|mt)\.",r'\1',t); t=re.sub(r"\bcannot\b","can't",t); t=re.sub(r"\b(o'clock)\b",'oclock',t); t=re.sub(r"\ba\.m\.?",'am',t); t=re.sub(r"\bp\.m\.?",'pm',t)
    t=re.sub(r"\bd\.? ?c\b\.?",'dc',t); t=re.sub(r"\bu\.? ?s\b\.?",'us',t); t=re.sub(r"\bokay\b",'ok',t); t=re.sub(r"\bgonna\b",'going to',t); t=re.sub(r"\bwanna\b",'want to',t); t=re.sub(r"\bmiss\b",'ms',t); t=re.sub(r'(\d),(\d)',r'\1\2',t); t=re.sub(r"[-–—/]",' ',t)
    t=re.sub(r"\bi am\b","i'm",t); t=re.sub(r"\b(it|that|he|she|what|where|there|here|who) is\b",r"\1's",t); t=re.sub(r"\b(you|we|they) are\b",r"\1're",t); t=re.sub(r"\b(i|you|we|they|he|she|it) will\b",r"\1'll",t)
    return ' '.join(DOI.get(x,SO.get(x,x)) for x in re.findall(r"[a-z0-9$%:]+(?:'[a-z]+)?",t)).split()
# tiếng kêu ngắn máy hay bỏ qua
KE=re.compile(r"^(o|oh|ah|uh|um|uhm|hm+|huh|hey|ha|haha|wow|ooh|mm+|er|well|so|and|yay|whoa|phew|whew)$")
def lech(t,h):
    A=[x for x in w(t) if not KE.match(x)]; B=[x for x in w(h) if not KE.match(x)]
    if ''.join(A)==''.join(B) or not A: return None
    X=[]; Y=[]
    for op,a,b,c,d in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if op!='equal' and ''.join(A[a:b])!=''.join(B[c:d]): X+=A[a:b]; Y+=B[c:d]
    if not X and not Y: return None
    # chỉ khác một chút về cách viết thì bỏ qua
    if len(X)==len(Y) and all(difflib.SequenceMatcher(None,x,y).ratio()>=.75 for x,y in zip(X,Y)): return None
    return f"{' '.join(X)} -> {' '.join(Y)}"
n=sai=0
for k in K:
    m=json.load(open(f'{D}/moc-xong/{k}.json')); L=m['l']; H=json.load(open(f'{D}/soat/{k}.json')); W=json.load(open(f'{D}/nghe/{k}.json'))['w']
    o=0; M=[]
    for s,t in m['seg']: M.append((o,o+t-s,s-o)); o+=t-s
    goc=lambda x:next((x+d for a,b,d in M if a-.001<=x<b+.001),x+M[-1][2])
    for i,(u,h) in enumerate(zip(L,H)):
        n+=1; e=lech(u[1],h)
        if not e: continue
        a,b=goc(u[2]),goc(u[3]-.01); g=' '.join(x[0] for x in W if a<=(x[1]+x[2])/2<b)
        if not lech(u[1],g): continue
        sai+=1; print(f"{k}|{i}|{u[1]}  ##  {h}  ##  {g}  [{e}]")
print('câu',n,'lệch',sai)

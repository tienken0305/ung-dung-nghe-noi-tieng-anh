# nghia.py <voa>: gộp các file dịch vi/*.txt vào moc-xong/<bài>.json (câu, nghĩa). In câu còn thiếu nghĩa.
# dòng dịch: số|nghĩa   số|=câu tiếng Anh sửa lại|nghĩa   số|+ (gộp vào câu trước)   số|- (bỏ câu)
# file tên bắt đầu bằng a: số câu của moc-cu/, ghép theo chữ. File khác: số câu của moc/, ghép theo số; đọc theo tên file, dòng sau đè dòng trước
import sys,json,os,re,glob,difflib
D=sys.argv[1]; os.makedirs(D+'/moc-xong',exist_ok=True)
def n(t):
    t=t.lower().replace('’',"'"); t=re.sub(r"\bcan't\b|\bcannot\b",'can not',t); t=re.sub(r"\bwon't\b",'will not',t); t=re.sub(r"n't\b",' not',t); t=re.sub(r"'m\b",' am',t); t=re.sub(r"'re\b",' are',t); t=re.sub(r"'ve\b",' have',t); t=re.sub(r"'ll\b",' will',t); t=re.sub(r"'s\b",' is',t); return re.sub(r'[^a-z0-9]+',' ',t).strip()
VI={}; SUA={}; VIS={}; SUAS={}
for f in sorted(glob.glob(D+'/vi/*.txt')):
    cu=os.path.basename(f)[0]=='a'; k=None
    for x in open(f,encoding='utf8'):
        x=x.rstrip('\n')
        if x.startswith('## '): k=x[3:].strip(); L=json.load(open(f"{D}/{'moc-cu' if cu else 'moc'}/{k}.json"))['l']; continue
        if not x.strip(): continue
        i,v=x.split('|',1); i=int(i); key=n(L[i][1]) if cu else i; V,U=(VI,SUA) if cu else (VIS,SUAS)
        if not cu: U.setdefault(k,{}).pop(i,None)
        if v in('+','-') or v.startswith('='): U.setdefault(k,{})[key]=v
        if v.startswith('='): v=v[1:].split('|',1)[1] if '|' in v else ''
        if v not in('+','-',''): V.setdefault(k,{})[key]=v
# sua/*.txt: sửa lần cuối sau khi máy nghe lại tiếng đã cắt, số câu theo moc-xong/ lúc chưa sửa. Thêm dòng số|@đầu,cuối để nới hoặc thu hai mép câu (giây)
Z={}
for f in sorted(glob.glob(D+'/sua/*.txt')):
    for x in open(f,encoding='utf8'):
        x=x.rstrip('\n')
        if x.startswith('## '): k=x[3:].strip(); continue
        if x.strip(): i,v=x.split('|',1); Z.setdefault(k,{}).setdefault(int(i),[]).append(v)
def moc(A,B,g):
    # chuyển mốc từng chữ từ câu cũ A sang câu đã sửa B
    R=[None]*len(B); q=lambda L:[re.sub(r'\W','',x.lower()) for x in L]
    for a,b,k in difflib.SequenceMatcher(None,q(A),q(B),autojunk=False).get_matching_blocks():
        for i in range(k): R[b+i]=g[a+i] if a+i<len(g) else None
    for i in range(len(R)):
        if R[i] is None:
            l=next((R[j] for j in range(i-1,-1,-1) if R[j] is not None),0); j=next((j for j in range(i+1,len(R)) if R[j] is not None),None); R[i]=round(l+.15 if j is None else l+(R[j]-l)/(j-i+1),2)
    return R
thieu=0; tong=0
for f in sorted(os.listdir(D+'/moc'),key=lambda k:[int(x) for x in re.findall(r'\d+',k)]):
    k=f[:-5]; m=json.load(open(f'{D}/moc/{f}')); O=[]; moi=[]
    for i,(who,t,a,b,g) in enumerate(m['l']):
        s=SUAS.get(k,{}).get(i) or ('' if i in VIS.get(k,{}) else SUA.get(k,{}).get(n(t),'')); v=VIS.get(k,{}).get(i) or VI.get(k,{}).get(n(t),'')
        if s=='-': moi.append(None); continue
        if s=='+' and O:
            p=O[-1]
            if p[6]: g=[round(a-p[2]+x,2) for x in g]; p[4]=moc(p[7]+t.split(),p[1].split(),p[8]+g); p[7]+=t.split(); p[8]+=g   # câu trước đã có lời sửa cho cả cụm
            else:
                if re.match(r"[a-z]",t): p[1]=re.sub(r'\.$','',p[1])   # câu bị ngắt giữa chừng: bỏ dấu chấm thừa
                p[1]+=' '+t; p[4]+=[round(a-p[2]+x,2) for x in g]
            p[3]=b; moi.append(len(O)-1); continue
        T0,G0,sua=t.split(),g,s.startswith('=')
        if sua: e=s[1:].split('|',1)[0]; g=moc(T0,e.split(),g); t=e
        moi.append(len(O)); O.append([who,t,a,b,g,v,sua,T0,G0])
    O=[o[:6] for o in O]; z=Z.get(k,{}); N=[]; di=[]
    for i,o in enumerate(O):
        bo=False
        for v in z.get(i,[]):
            if v=='-': bo=True
            elif v=='+': p=N[-1]; p[3]=o[3]; bo=None
            elif v[0]=='@':
                x,y=map(float,v[1:].split(',')); o[2]=round(o[2]+x,3); o[4]=[round(q-x,2) for q in o[4]]; o[3]=round(o[3]+y,3)
                if i+1<len(O) and O[i+1][2]<o[3]: d=o[3]-O[i+1][2]; O[i+1][2]=o[3]; O[i+1][4]=[round(max(0,q-d),2) for q in O[i+1][4]]
            else:
                e=v[1:].split('|',1); o[4]=moc(o[1].split(),e[0].split(),o[4]); o[1]=e[0]
                if len(e)>1: o[5]=e[1]
        if bo is False: di.append(len(N)); N.append(o)
        else: di.append(None if bo else len(N)-1)
    O=N; moi=[None if x is None else di[x] for x in moi]; S=[]
    for s in m['s']:
        j=next((moi[q] for q in range(s,len(moi)) if moi[q] is not None),None)
        if j is not None and j not in S: S.append(j)
    for i,o in enumerate(O):
        tong+=1
        if not o[5]:
            thieu+=1
            if k in VI or k in VIS: print(f"{k}|{i}|{o[1]}")
        assert len(o[4])==len(o[1].split()),(k,i,o)
    json.dump({**{x:m[x] for x in('d','g','seg') if x in m},**({'c':m['c']} if 'c' in m else {}),'s':S,'l':O},open(f'{D}/moc-xong/{k}.json','w'),ensure_ascii=False)
print('câu',tong,'thiếu nghĩa',thieu)

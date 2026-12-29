# đọc lời thoại của từng bài thành danh sách [người, câu]; bỏ chỉ dẫn sân khấu, bỏ Prof. Bot; tách/gộp thành câu vừa để chép (3-13 từ)
import re,os,importlib.util,json,sys,glob
H=os.path.dirname(os.path.abspath(__file__)); sp=importlib.util.spec_from_file_location('d',H+'/doc-trang.py'); d=importlib.util.module_from_spec(sp); sp.loader.exec_module(d)
END=re.compile(r"^(Quiz.*|Listening Quiz.*|New Words?|Writing|Speaking|Learning Strategy|Words? (in|List)|Grammar|Share|Free Materials|For Teachers|Comments|Lesson \d+:.*|Start Quiz|Everyday Grammar|_+|Download.*|Words)$",re.I)
NAME=re.compile(r"^([A-Z][A-Za-z0-9.'’#&/ -]{0,38}?(?:\s*\(.{0,30}?\))?)\s*[:：]\s*(.*)$")
def clean(t):
    t=t.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"').replace('…',' ... ').replace('—',' - ').replace('–',' - ')
    t=re.sub(r'\([^)]*\)|\[[^\]]*\]',' ',t); t=re.sub(r'\*[^*]*\*',' ',t); t=re.sub(r'\s+([,.!?;:])',r'\1',t); t=re.sub(r'(?<=[a-z][.!?])(?=[A-Z][a-z])',' ',t); return re.sub(r'\s+',' ',t).strip(' -')
def raw(path):
    L=[x.strip() for x in d.text(open(path,encoding='utf8').read()).split('\n')]
    i=next((i for i,x in enumerate(L) if re.match(r'Conversation\b',x,re.I)),None)
    if i is None: return []
    j=next((j for j in range(i,min(i+30,len(L))) if 'Pop-out player' in L[j]),i)+1; O=[]; who=None
    for x in L[j:]:
        if END.match(x): break
        if not x or x[0]=='*': continue
        m=NAME.match(x)
        if m and len(m[1].split())<=5 and not re.match(r'\d\d',m[2]): who=re.sub(r'\s*\(.*?\)','',m[1]).strip(); t=clean(m[2])
        else: t=clean(x)
        if t and who: O.append([who,t])
    return O
ABB=r"(?<!\bMr\.)(?<!\bMrs\.)(?<!\bMs\.)(?<!\bDr\.)(?<!\bSt\.)(?<!\bU\.S\.)(?<!\bProf\.)(?<!\bJr\.)(?<!\bvs\.)(?<!\s[A-Z]\.)"
def split(t):
    P=[p.strip() for p in re.split(ABB+r'(?<=[.!?])["\']?\s+(?=["\'A-Z0-9])',t) if re.search(r'\w',p)]; return P
nw=lambda t:len(re.findall(r"[A-Za-z0-9][\w'’.-]*",t))
def units(O,lo=3,hi=13):
    U=[]
    for who,t in O:
        cur=''
        P=[]
        for p in split(t):
            if nw(p)>hi+3:   # câu quá dài: cắt ở dấu phẩy, gạch ngang hoặc trước liên từ
                p=re.sub(r"(\b[A-Z][a-z]+[,:]) (?=D\.C|[A-Z][a-z]+(?:,| and\b))",'\\1\x00',p)   # Washington, D.C. và chuỗi tên thì không cắt
                Q=[q.strip() for q in re.split(r'(?<=[,;:])\s+(?=\w)|\s+-\s+|\s+\.\.\.\s+|\s+(?=(?:because|so that|but|and then|when|if|who|which|while)\b)',p) if q.strip()]; B=[]
                for q in Q:
                    if B and nw(B[-1])+nw(q)<=hi and (nw(B[-1])<4 or nw(q)<4 or nw(B[-1])+nw(q)<=9): B[-1]+=' '+q
                    else: B.append(q)
                P+=[b.replace('\x00',' ') for b in B]
            else: P.append(p)
        for p in P:
            if cur and (nw(cur)<lo or nw(p)<lo) and nw(cur)+nw(p)<=hi: cur+=' '+p
            else:
                if cur: U.append([who,cur])
                cur=p
        if cur: U.append([who,cur])
    return U
if __name__=='__main__':
    D=sys.argv[1]; T={}; n=0
    for f in sorted(glob.glob(D+'/trang/v*.html'),key=lambda f:[int(x) for x in re.findall(r'\d+',os.path.basename(f))]):
        k=os.path.basename(f)[:-5]; O=raw(f); U=units(O); T[k]=U; n+=len(U); w=[nw(u[1]) for u in U]; print(k,'dòng',len(O),'câu',len(U),'dài nhất',max(w or [0]),'ngắn (<3)',sum(x<3 for x in w),'| người:',','.join(dict.fromkeys(u[0] for u in U)))
    json.dump(T,open(D+'/loi.json','w'),ensure_ascii=False,indent=0); print(n)

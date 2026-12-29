# so.py <canh.json> <n*.json gốc tên>: so máy nghe từng câu với lời. In câu lệch ở từ đầu, từ cuối, hoặc thừa chữ
import sys,json,re,glob,difflib,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from mep import noi
TH={'gonna':'going to','wanna':'want to','gotta':'got to','marcia':'marsha','katie':'caty','jeannie':'genie','jeanie':'genie','ok':'okay','alright':'all right','kathy':'caty','cathy':'caty','hannah':'anna','ana':'anna','ann':'anne','an':'an','dont':'dont','mm':'','hmm':'','um':'','uh':'','oh':'','ah':'','mhm':'','mmhmm':''}
def tu(t):
    t=re.sub(r'(?<=[a-z])\$',' $',t.lower().replace('’',"'").replace('&',' and ')); t=re.sub(r"(?<![0-9])[-–—]|[-–—](?![0-9])",' ',t); O=[]
    for w in t.split():
        W=noi(w) if re.search(r'\d',w) else [re.sub(r"[^a-z0-9]","",w)]
        for w in W: O+=TH.get(w,w).split()
    return O
def giong(a,b): return a==b or difflib.SequenceMatcher(None,a,b).ratio()>=.6
def lech(t,h):
    A,B=tu(t),tu(h); s=difflib.SequenceMatcher(None,A,B,autojunk=False); ra=[]
    for op,i0,i1,j0,j1 in s.get_opcodes():
        if op=='equal': continue
        x,y=''.join(A[i0:i1]),''.join(B[j0:j1])
        if op=='replace' and giong(x,y): continue
        ra.append((op,i0,i1,j0,j1,' '.join(A[i0:i1]),' '.join(B[j0:j1]),len(A),len(B)))
    return ra
if __name__=='__main__':
    C=json.load(open(sys.argv[1])); H={}; [H.update(json.load(open(f))) for f in glob.glob(sys.argv[2]+'.[0-9]')]
    N={'đủ':0}; X={'thiếu đầu':[],'thừa đầu':[],'thiếu cuối':[],'thừa cuối':[],'giữa':[],'trống':[]}
    for q,h in H.items():
        k,i=q.split('|'); l=C[k]['l'][int(i)]; r=lech(l[1],h)
        if not tu(h): X['trống'].append((q,l[1],h)); continue
        if not r: N['đủ']+=1; continue
        for op,i0,i1,j0,j1,x,y,n,m in r:
            z='thiếu đầu' if i0==0 and i1>0 else 'thừa đầu' if i0==0 else 'thiếu cuối' if i1==n and i1>i0 else 'thừa cuối' if i0==n else 'giữa'
            X[z].append((q,l[1],h,x+' -> '+y))
    print(N,{k:len(v) for k,v in X.items()},'trên',len(H)); json.dump(X,open(sys.argv[2]+'.lech','w'),ensure_ascii=False)

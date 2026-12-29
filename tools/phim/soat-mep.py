# soat-mep.py <voa> <bài…>: câu mà tiếng cắt ra còn dính chữ của người khác ở đầu hoặc ở cuối
import sys,json,re,difflib,importlib.util,os,io,contextlib
D=sys.argv[1]; K=sys.argv[2:]
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'soat.py'),encoding='utf8').read(); s=s[:s.index('n=sai=0')]
K0=K; a=sys.argv; sys.argv=['x',D,'v1-1']; exec(s); sys.argv=a; K=K0
n=0
for k in K:
    L=json.load(open(f'{D}/moc-xong/{k}.json'))['l']; H=json.load(open(f'{D}/soat/{k}.json'))
    for i,(u,h) in enumerate(zip(L,H)):
        A=w(u[1]); B=w(h)
        if not A or not B: continue
        M=[m for m in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks() if m.size]
        if not M: continue
        dau=B[:M[0].b] if M[0].a==0 else []; cuoi=B[M[-1].b+M[-1].size:] if M[-1].a+M[-1].size==len(A) else []
        dau=[x for x in dau if not KE.match(x)]; cuoi=[x for x in cuoi if not KE.match(x)]
        if dau or cuoi: n+=1; print(f"{k}|{i}|{u[1]}  ##  đầu {dau} cuối {cuoi}  | trước: {L[i-1][1][-40:] if i else ''} | sau: {L[i+1][1][:40] if i+1<len(L) else ''}")
print(n)

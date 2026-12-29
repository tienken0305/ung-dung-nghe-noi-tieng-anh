# va-moc.py <S> <voa>: vá tay những chỗ máy khớp nhầm (câu bị gán vào đoạn thầy giảng, đoạn phim bị cắt mất), ghi đè moc/<bài>.json.
# Mỗi bài: các đoạn phim gốc giữ lại, dòng thay (người, câu, giây gốc đầu, giây gốc cuối), câu đầu mỗi cảnh. Bản cũ để ở moc-goc/. Chạy lại không hỏng.
import sys; S,D=sys.argv[1:3]; sys.path.insert(0,S+'/doc-mp3')
import os,json,re,shutil,difflib,importlib.util,soundfile as sf,numpy as np
VA={
 'v2-12':{'seg':{0:[6.4,73.4],1:None},'l':{17:['Kaveh',"Here's her card.",71.0,73.36]},'s':{17:18}},
 'v2-15':{'seg':{2:[230.2,244.92],3:None},'l':{43:['Alaskan Albert',"Anna, even though you're trying really hard, you're really bad at Call of the Wild Parkour!",230.24,236.64],44:['Anna',"I'm bad at Call of the Wild Parkour because I don't want to do Call of the Wild Parkour!",237.2,244.4,[.25,.65,1.15,1.43,1.87,1.99,2.1,2.44,3.56,3.77]]},'s':{}},
}
A=sys.argv[3:]; sys.argv=[sys.argv[0],S,D]; sp=importlib.util.spec_from_file_location('tx',S+'/scripts/tieng-xong.py'); tx=importlib.util.module_from_spec(sp); sp.loader.exec_module(tx); tx.init()
def tu(k,a,b):
    x,sr=sf.read(f'{D}/wav/{k}.wav',start=int(a*16000),stop=int(b*16000),dtype='float32'); s=tx.R.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(4800,np.float32),x,np.zeros(4800,np.float32)])); tx.R.decode_stream(s); W=[]
    for t,g in zip(s.result.tokens,s.result.timestamps):
        if t.startswith((' ','▁')) or not W: W.append([t.strip(' ▁'),max(0,g-.3)])
        else: W[-1][0]+=t
    return W
def moc(k,t,a,b):
    W=tu(k,a,b); T=t.split(); q=lambda x:re.sub(r'\W','',x.lower()); R=[None]*len(T); print('  nghe:',' '.join(f'{w}({g:.1f})' for w,g in W))
    for i,j,n in difflib.SequenceMatcher(None,[q(w) for w,_ in W],[q(x) for x in T],autojunk=False).get_matching_blocks():
        for z in range(n): R[j+z]=W[i+z][1]
    E=b-a
    for i in range(len(R)):
        if R[i] is None: l=next((R[z] for z in range(i-1,-1,-1) if R[z] is not None),.1); j=next((z for z in range(i+1,len(R)) if R[z] is not None),None); R[i]=l+.2 if j is None else l+(R[j]-l)/(j-i+1)
    return [round(min(x,E-.1),2) for x in R]
os.makedirs(D+'/moc-goc',exist_ok=True)
for k,v in VA.items():
    if A and k not in A: continue
    g=f'{D}/moc-goc/{k}.json'
    if not os.path.exists(g): shutil.copyfile(f'{D}/moc/{k}.json',g)
    m=json.load(open(g)); C=m['seg']; N=[[round(x/.04)*.04 for x in v['seg'].get(i,s)] if v['seg'].get(i,s) else None for i,s in enumerate(C)]; N=[s for s in N if s]
    def goc(x):
        o=0
        for s,t in C:
            if x<=o+t-s+1e-6: return s+x-o
            o+=t-s
        return C[-1][1]
    def moi(x):
        o=0
        for s,t in N:
            if s-1e-6<=x<=t+1e-6: return o+x-s
            o+=t-s
        raise SystemExit(f'{k}: giây {x} không nằm trong đoạn giữ lại')
    for i,u in enumerate(m['l']):
        if i in v['l']:
            w,t,a,b,*tay=v['l'][i]; print(k,i,t); g=moc(k,t,a,b); g[:len(tay[0]) if tay else 0]=tay[0] if tay else []; u[:]=[w,t,round(moi(a),3),round(moi(b),3),g]
        else: d=u[3]-u[2]; a=moi(goc(u[2]+.001)-.001) if i else moi(goc(u[2])); u[2]=round(a,3); u[3]=round(a+d,3)
    m['s']=[v['s'].get(i,i) for i in m['s']]; m['seg']=N; m['d']=round(sum(t-s for s,t in N),2)
    for a,b in zip(m['l'],m['l'][1:]): assert b[2]>=a[3]-.01,(k,a[1],a[3],b[1],b[2])
    json.dump(m,open(f'{D}/moc/{k}.json','w'),ensure_ascii=False); print(k,'dài',m['d'],m['s'],N)

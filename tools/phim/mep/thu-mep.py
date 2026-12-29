# thu-mep.py <canh.json> <ra.json của nghe-cau> <ra.json>: câu nào nghe riêng còn lệch thì thử vài mép khác, giữ mép nghe ra đúng nhất
import sys,os,json,glob,re,time,numpy as np,soundfile as sf
import so as so_, mep
A=os.environ['MO_HINH']+'/'; R=None; X={}; E={}
def moi():
    global R; import sherpa_onnx as so
    R=so.OfflineRecognizer.from_transducer(encoder=A+'encoder.int8.onnx',decoder=A+'decoder.int8.onnx',joiner=A+'joiner.int8.onnx',tokens=A+'tokens.txt',num_threads=1,model_type='nemo_transducer')
def nghe(k,a,b):
    x=X[k]; y=x[int(a*16000):int(b*16000)].copy(); m=min(80,len(y)); y[-m:]*=np.linspace(1,0,m); s=R.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(3200,'float32'),y,np.zeros(4800,'float32')])); R.decode_stream(s); return s.result.text.strip()
def diem(t,h):
    r=so_.lech(t,h); d=0
    for op,i0,i1,j0,j1,x,y,n,m in r:
        w=max(i1-i0,j1-j0); d+=w*(1.6 if i0==0 or i1==n else 1)
    return d if so_.tu(h) else 9
def lam(q):
    k,i,l,p,n,loai,noi=q # câu, câu trước, câu sau
    if k not in X: X.clear(); E.clear(); X[k]=sf.read(f'wav/{k}.wav',dtype='float32')[0]; e=mep.tieng(X[k]); E[k]=(e,mep.nguong(e)[0])
    e,T=E[k]; a0,b0=l[3],l[4]; d=len(X[k])/16000; W=l[5]; dau=W[0]; cuoi=W[-1]
    pa=(p[5][-1]+.12) if p else 0; nb=(n[5][0]+.06) if n else d
    Qa=mep.lang(e,T,max(pa,a0-.8),dau+.35,.04); Qb=mep.lang(e,T,b0-.5,nb,.04)
    ca=[a0]; cb=[b0]
    if 'dau' in loai: ca+=[a0-.12,a0-.25,a0+.1]+[max(s,t-.15) for s,t in Qa]
    if 'cuoi' in loai: cb+=[b0+.15,b0+.3,b0-.12,b0-.22]+[min(t,s+.18) for s,t in Qb]
    ca=sorted({round(min(max(c,pa,a0-1),dau+.2),2) for c in ca}); cb=sorted({round(max(min(c,nb,b0+1.6),a0+.3),2) for c in cb}); O=[]
    for a in ca:
        for b in (cb if len(ca)<4 or len(cb)<4 else [b0]): 
            if b-a>.25: h=nghe(k,a,b); O.append((diem(l[1],h)+.25*(abs(a-a0)+abs(b-b0)),a,b,h))
    if len(ca)>=4 and len(cb)>=4:
        a=min(O)[1]
        for b in cb: h=nghe(k,a,b); O.append((diem(l[1],h)+.25*(abs(a-a0)+abs(b-b0)),a,b,h))
    goc=[o for o in O if abs(o[1]-a0)<.011 and abs(o[2]-b0)<.011]; t=min(O); return k,i,goc[0] if goc else (99,a0,b0,''),t,len(O)
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    C=json.load(open(sys.argv[1])); L=json.load(open(sys.argv[2]+'.lech')); V={}
    for z,x in L.items():
        for y in x:
            if z=='giữa': continue
            V.setdefault(y[0],set()).update(['dau','cuoi'] if z=='trống' else ['dau' if 'đầu' in z else 'cuoi'])
    Q=[]
    for q,lo in V.items(): k,i=q.split('|'); i=int(i); f=C[k]; Q.append((k,i,f['l'][i],f['l'][i-1] if i else None,f['l'][i+1] if i+1<len(f['l']) else None,lo,None))
    Q.sort(key=lambda q:(q[0],q[1])); t=time.time(); doi=[]; con=[]
    with ProcessPoolExecutor(4,initializer=moi) as ex:
        for k,i,g,m,n in ex.map(lam,Q,chunksize=4):
            l=C[k]['l'][i]
            if m[0]<g[0]-.15:
                doi.append((k,i,l[1],[l[3],l[4]],g[3],[m[1],m[2]],m[3])); l[3],l[4]=m[1],m[2]
                L_=C[k]['l']
                if i and L_[i-1][4]>l[3]: L_[i-1][4]=l[3]
                if i+1<len(L_) and L_[i+1][3]<l[4]: L_[i+1][3]=l[4]
            if m[0]>=1: con.append((k,i,l[1],m[3],round(m[0],1)))
    json.dump(C,open(sys.argv[3],'w'),ensure_ascii=False); json.dump([doi,con],open(sys.argv[3]+'.va','w'),ensure_ascii=False); print('thử',len(Q),'câu, đổi mép',len(doi),', còn lệch',len(con),round(time.time()-t),'giây')

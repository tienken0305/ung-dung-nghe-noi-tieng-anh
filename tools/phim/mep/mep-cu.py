# mep-cu.py <canh.json> <ra.json>: câu mà lần nghe cả phim không khớp được chữ, hoặc nghe riêng vẫn lệch: so mép cũ với mép mới, giữ mép nghe ra đúng hơn
import sys,json,time,numpy as np
import importlib, mep, so
va=importlib.import_module('thu-mep')
def khop(k,f):
    B=[(p,s) for w,s,e in json.load(open(f'tu/{k}.json')) for p in mep.noi(w)]; A=[];cho=[]
    for i,l in enumerate(f['l']):
        for w,t in zip(l[1].split(),l[5]):
            for q,p in enumerate(mep.noi(w)): A.append((p,t+.25*q)); cho.append(i)
    O=mep.khop(A,B); n=[0]*len(f['l']); m=[0]*len(f['l'])
    for i,o in zip(cho,O): n[i]+=1; m[i]+=o>=0
    return [x/max(1,y) for x,y in zip(m,n)]
def lam(q):
    k,i,t,moi,cu,tl=q
    if k not in va.X: va.X.clear(); va.X[k]=va.sf.read(f'wav/{k}.wav',dtype='float32')[0]
    O=[]
    for a in sorted({round(moi[0],2),round(cu[0],2)}):
        for b in sorted({round(moi[1],2),round(cu[1],2)}):
            if b-a>.25:
                h=va.nghe(k,a,b); d=va.diem(t,h); O.append((round(d+(.12 if abs(a-moi[0])>.02 else 0)*(1 if tl>=.5 else -1)+(.12 if abs(b-moi[1])>.02 else 0)*(1 if tl>=.5 else -1),3),a,b,h))
    g=next((o for o in O if abs(o[1]-moi[0])<.011 and abs(o[2]-moi[1])<.011),None); return k,i,g,min(O),tl
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    C=json.load(open(sys.argv[1])); con={(x[0],x[1]) for x in json.load(open(sys.argv[1]+'.va'))[1]}; Q=[]
    for k,f in C.items():
        T=khop(k,f); L=f['l']; bo={i for i,x in enumerate(T) if x<.5}|{i for i in range(len(L)) if (k,i) in con}; bo|={j for i in list(bo) if T[i]<.5 for j in(i-1,i+1) if 0<=j<len(L)}
        for i in sorted(bo):
            if abs(L[i][3]-f['cu'][i][0])>.05 or abs(L[i][4]-f['cu'][i][1])>.05: Q.append((k,i,L[i][1],(L[i][3],L[i][4]),tuple(f['cu'][i]),T[i]))
    print('xét',len(Q),'câu',flush=True); t=time.time(); D=[]
    with ProcessPoolExecutor(4,initializer=va.moi) as ex:
        for k,i,g,m,tl in ex.map(lam,Q,chunksize=6):
            l=C[k]['l'][i]; 
            if g is None or m[0]<g[0]-.05: D.append((k,i,l[1],[l[3],l[4]],g and g[3],[m[1],m[2]],m[3],round(tl,2)))
    json.dump(D,open(sys.argv[2]+'.va','w'),ensure_ascii=False); print('nên đổi',len(D),round(time.time()-t),'giây')

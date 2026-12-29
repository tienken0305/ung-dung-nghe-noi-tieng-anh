# nghi.py <canh.json> <ra.txt>: những câu cần nghe lại riêng (mép dính, từ đầu/cuối máy chưa nghe ra, mép sát từ cuối)
import sys,json,re,mep as M
from concurrent.futures import ProcessPoolExecutor
C=json.load(open(sys.argv[1]))
def lam(k):
    f=C[k]; B=[(p,s+(e-s)*q/len(P),e) for w,s,e in json.load(open(f'tu/{k}.json')) for P in [M.noi(w)] for q,p in enumerate(P)]; A=[];cho=[]
    for i,l in enumerate(f['l']):
        for j,(w,t) in enumerate(zip(l[1].split(),l[5])):
            for q,p in enumerate(M.noi(w)): A.append((p,t+.25*q)); cho.append((i,j))
    O=M.khop(A,[(w,s) for w,s,_ in B]); g={}; [g.setdefault(i,{}).__setitem__(j,o) for (i,j),o in zip(cho,O) if o>=0]; ra={}; dau={}; [dau.setdefault((i,j),o) for (i,j),o in zip(cho,O) if o>=0]
    for i,l in enumerate(f['l']):
        W=[j for j,w in enumerate(l[1].split()) if re.search(r'\w',w)]; G=g.get(i,{}); ly=[]; w=re.sub(r'\W','',l[1].split()[W[-1]])
        if f['noi'][i][1]: ly.append('dinh truoc')
        if f['noi'][i+1][1]: ly.append('dinh sau')
        if W[0] not in G: ly.append('dau?')
        if W[-1] not in G: ly.append('cuoi?')
        if W[-1] in G and l[4]-B[G[W[-1]]][1]<.2+.045*len(w): ly.append('sat cuoi')
        if W[0] in G and not -.02<=B[dau[(i,W[0])]][1]-l[3]<=.6: ly.append('xa dau')
        du=[B[q][0] for q in range(len(B)) if l[3]-.05<B[q][1]<l[4]-.05 and q not in set(O)]
        if du: ly.append('tieng du: '+' '.join(du))
        if ly: ra[i]=ly
    return k,ra
if __name__=='__main__':
    import collections; N=collections.Counter(); X=[]
    with ProcessPoolExecutor(4) as ex:
        for k,ra in ex.map(lam,C):
            for i,ly in ra.items(): X.append((k,i,ly)); [N.update([y.split(':')[0]]) for y in ly]
    open(sys.argv[2],'w').write(','.join(f'{k}|{i}' for k,i,_ in X)); json.dump(X,open(sys.argv[2]+'.json','w')); print(len(X),N,'phút',round(sum(C[k]['l'][i][4]-C[k]['l'][i][3]+.7 for k,i,_ in X)/60))

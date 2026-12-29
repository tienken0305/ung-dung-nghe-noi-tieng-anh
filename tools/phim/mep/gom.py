# gom.py: chia lượt chép chính tả. Vào: danh sách câu của một cảnh, tiếng ngoài lời giữa các câu. Ra: chỉ số câu đầu của từng lượt
import re
DEM=re.compile(r"^(u+h+m*|u+m+h*|h+m+|m+h*m*|huh|a+h+m*|o+h+|a+w+|e+r+m*)$")
def dem(t):
    t=re.sub(r'[—–]',' ',t); t=re.sub(r'([a-z])-([a-z])',r'\1 \2',t,flags=re.I)
    return [re.sub(r"[^a-z0-9']",'',w.lower()) for w in t.split() if re.search(r'\w',w)]
def chia(L,la):
    """L: [[người, câu, nghĩa, a, b, w], …] của một cảnh; la[i]: có tiếng ngoài lời giữa câu i và i+1. Chọn cách chia rẻ nhất"""
    n=len(L); W=[len(dem(l[1])) for l in L]; that=[len([w for w in dem(l[1]) if not DEM.match(w)]) for l in L]; best=[0]+[1e9]*n; tu=[0]*(n+1)
    for j in range(1,n+1):
        for i in range(max(0,j-4),j):
            w=sum(W[i:j]); d=L[j-1][4]-L[i][3]; c=1+.5*max(0,5-w); ok=True
            if j-i>1:
                if w>13 or d>7.5: ok=False
                c+=.22*max(0,w-10)
                nguoi=1
                for k in range(i,j-1):
                    g=L[k+1][3]-L[k][4]; hai=L[k][0]!=L[k+1][0]; c+=.5+.9*max(0,g)
                    if la[k] or g>(.7 if hai else 1.0): ok=False
                    if hai:
                        nguoi+=1; c+=.5
                        # người kia chỉ đáp một hai chữ
                        if min(W[k],W[k+1])>2 or w>11 or nguoi>2: ok=False
                    elif min(W[k],W[k+1])>=5: c+=.7
            if ok and best[i]+c<best[j]: best[j]=best[i]+c; tu[j]=i
    O=[]; j=n
    while j: O.append(tu[j]); j=tu[j]
    return O[::-1]

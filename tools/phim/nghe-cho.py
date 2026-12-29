# nghe-cho.py <voa> bài|câu … : cả phim nghe ra gì quanh câu đó (số câu theo moc-xong), kèm giờ
import sys,json
D=sys.argv[1]
for x in sys.argv[2:]:
    k,i=x.split('|'); i=int(i); m=json.load(open(f'{D}/moc-xong/{k}.json')); u=m['l'][i]; W=json.load(open(f'{D}/nghe/{k}.json'))['w']; o=0; M=[]
    for s,t in m['seg']: M.append((o,o+t-s,s-o)); o+=t-s
    goc=lambda x:next((x+d for a,b,d in M if a-.001<=x<b+.001),x+M[-1][2])
    a,b=goc(u[2]),goc(u[3]-.01); print(k,i,u[1],f'[{a:.2f}-{b:.2f}]','=>',' '.join(('' if a<=(w[1]+w[2])/2<b else '~')+w[0]+f'({w[1]-a:.1f})' for w in W if a-1.2<=(w[1]+w[2])/2<b+1.2))

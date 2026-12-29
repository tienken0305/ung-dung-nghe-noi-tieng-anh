# bo-loi.py <voa>: đánh dấu các câu giảng ngữ pháp bị ghi nhầm tên diễn viên, và các câu hát, thành lời của Prof. Bot để không lấy vào phim
import json,os,shutil,sys
D=sys.argv[1]; p=D+'/loi.json'; g=D+'/loi-goc.json'
if not os.path.exists(g): shutil.copyfile(p,g)
d=json.load(open(g))
BO={'v2-3':[(35,38)],'v2-6':[(42,44)],'v2-11':[(14,18)],'v2-16':[(19,22)],'v2-19':[(19,30)],'v2-20':[(27,29)],'v2-21':[(32,36)],'v2-23':[(51,54),(77,89)],'v2-25':[(12,22)]}
for k,R in BO.items():
    for a,b in R:
        for i in range(a,b+1): d[k][i][0]='Prof. Bot'
for i,u in enumerate(d['v2-30']):
    if u[0]=='MUSIC': u[0]='Prof. Bot'
u=d['v2-23'][63]; assert u[1].startswith('Okay. Do you believe'); u[1]='Okay.'
json.dump(d,open(p,'w'),ensure_ascii=False); print('xong')

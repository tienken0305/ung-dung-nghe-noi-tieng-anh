import json,sys,subprocess,os
from concurrent.futures import ThreadPoolExecutor
repo,out=sys.argv[1:3]; js=open(repo+'/voa.js',encoding='utf8').read(); L=json.loads(js[js.index('[',js.index('const VOA')):js.rindex(']')+1])
def get(v):
    f=f"{out}/{v['id']}.html"
    if os.path.exists(f) and os.path.getsize(f)>20000: return v['id'],'có'
    r=subprocess.run(['curl','-sS','-L','-m','40','--retry','2','-o',f,'-w','%{http_code}',f"https://learningenglish.voanews.com/a/{v['u']}.html"],capture_output=True,text=True); return v['id'],r.stdout
with ThreadPoolExecutor(6) as ex: R=list(ex.map(get,L))
print({k:sum(1 for _,x in R if x==k) for k in {x for _,x in R}},[i for i,x in R if x not in('200','có')])

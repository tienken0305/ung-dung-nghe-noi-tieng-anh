// So câu bạn nói (hoặc gõ) với câu mẫu, từng từ một, rồi chỉ ra âm sai.
const ONES='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS='x x twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function numWords(n){ n=+n; if(n<20) return ONES[n]; if(n<100) return TENS[Math.floor(n/10)]+(n%10?' '+ONES[n%10]:''); if(n<1000) return ONES[Math.floor(n/100)]+' hundred'+(n%100?' '+numWords(n%100):''); if(n<1e6) return numWords(Math.floor(n/1000))+' thousand'+(n%1000?' '+numWords(n%1000):''); return String(n) }
const CON={"won't":'will not',"can't":'can not',cannot:'can not',gonna:'going to',wanna:'want to',gotta:'got to',"let's":'let us',ok:'okay',mr:'mister',mrs:'missus',dr:'doctor',"o'clock":'oclock',tv:'t v',"y'all":'you all',"'cause":'because',cuz:'because',yeah:'yes',yep:'yes'};
const UKUS={colour:'color',colours:'colors',favourite:'favorite',favourites:'favorites',neighbour:'neighbor',neighbours:'neighbors',centre:'center',theatre:'theater',grey:'gray',litre:'liter',metres:'meters',metre:'meter',kilometre:'kilometer',kilometres:'kilometers',programme:'program',travelling:'traveling',travelled:'traveled',cosy:'cozy',flavour:'flavor',behaviour:'behavior',humour:'humor',honour:'honor',practise:'practice',mum:'mom',alright:'all right',advertize:'advertise',realise:'realize',organise:'organize',apologise:'apologize',recognise:'recognize',jewellery:'jewelry',tyre:'tire',pyjamas:'pajamas'};
const clean=w=>String(w).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘`]/g,"'").replace(/\b([ap])\.m\.?/g,'$1m').replace(/[^a-z0-9':$%&]/g,'').replace(/^'+|'+$/g,m=>m&&0?m:'');
// các cách viết tương đương của một từ
const VCACHE=new Map();
function forms(tok){
  const w=clean(tok); if(VCACHE.has(w)) return VCACHE.get(w); let v=[w];
  const t=w.match(/^(\d{1,2}):(\d\d)$/), m=w.match(/^\$(\d+)$/), n=w.match(/^\d+$/), pc=w.match(/^(\d+)%$/), o=w.match(/^(\d+)(st|nd|rd|th)$/);
  if(t) v=[t[2]==='00'?numWords(t[1]):numWords(t[1])+' '+(t[2][0]==='0'?'oh '+ONES[+t[2][1]]:numWords(t[2])),numWords(t[1])+' oclock'];
  else if(m) v=[numWords(m[1])+' dollars',numWords(m[1])+' dollar',numWords(m[1])]; else if(pc) v=[numWords(pc[1])+' percent'];
  else if(n){ v=[numWords(w),w]; if(w.length>4) v.push([...w].map(x=>ONES[x]).join(' ')); if(w.length===4&&w>'1000') v.push(numWords(w.slice(0,2))+' '+(w.slice(2)==='00'?'hundred':numWords(w.slice(2)))) }
  else if(o){ const b=numWords(o[1]); v=[b.replace(/one$/,'first').replace(/two$/,'second').replace(/three$/,'third').replace(/five$/,'fifth').replace(/eight$/,'eighth').replace(/nine$/,'ninth').replace(/twelve$/,'twelfth').replace(/y$/,'ieth')]; if(!/(st|nd|rd|th)$/.test(v[0])) v=[v[0]+'th'] }
  else if(w==='&') v=['and']; else if(Object.hasOwn(CON,w)) v=[CON[w]]; else if(Object.hasOwn(UKUS,w)) v=[UKUS[w]];
  else{ let x; if(x=w.match(/^(\w+)n't$/)) v=[x[1]+' not']; else if(x=w.match(/^(\w+)'(re|ve|ll|m)$/)) v=[x[1]+' '+{re:'are',ve:'have',ll:'will',m:'am'}[x[2]]]; else if(x=w.match(/^(\w+)'d$/)) v=[x[1]+' would',x[1]+' had']; else if(x=w.match(/^(\w+)'s$/)) v=[w.replace("'",''),x[1]+' is',x[1]+' has']; else v=[w.replace(/'/g,'')] }
  if(/^one (hundred|thousand)/.test(v[0])) v.push(v[0].replace(/^one/,'a')); VCACHE.set(w,v); return v;
}
const joinForms=a=>a.reduce((acc,t)=>acc.flatMap(x=>forms(t).map(f=>x?x+' '+f:f)).slice(0,12),['']);
const same=(a,b)=>{ const B=joinForms(b), bs=new Set(B), bj=new Set(B.map(x=>x.replace(/ /g,''))); return joinForms(a).some(x=>bs.has(x)||bj.has(x.replace(/ /g,''))) };
const sound=w=>ipaOf(clean(w)).replace(/[ˈˌ.]/g,'');
const sameSound=(a,b)=>{ const x=sound(a), y=sound(b); return !!x&&x===y };
function lev(a,b){ const d=Array.from({length:b.length+1},(_,i)=>i); for(let i=1;i<=a.length;i++){ let p=d[0]; d[0]=i; for(let j=1;j<=b.length;j++){ const t=d[j]; d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1)); p=t } } return d[b.length] }
const wordsOf=t=>String(t||'').replace(/[—–]/g,' ').replace(/(\d)([ap]m)\b/gi,'$1 $2').replace(/([a-z])-([a-z])/gi,'$1 $2').split(/\s+/).filter(w=>clean(w));
// tiếng đệm: gõ thiếu, gõ thừa hay gõ khác kiểu đều không tính là sai
const DEM=/^(u+h+m*|u+m+h*|h+m+|m+h*m*|huh|a+h+m*|o+h+|a+w+|e+r+m*)$/, laDem=w=>DEM.test(clean(w));
// từ nhỏ hay bị nghe sót nhất
const NHOCHEP = /^(a|an|the|to|of|in|on|at|is|are|was|were|and|for|it|he|she|his|her|you|do|did|can|have|has|i|we|they|that|so|as|with|been|be)$/;
const isName=(w,i,arr)=>/^[A-Z]/.test(w)&&!ipaOf(clean(w).replace(/'s$/,''))&&clean(w).length>1;

// kết quả: [{w chữ hiện, st: ok | bad | miss | near | skip, h: từ nghe được}], và các từ thừa
// open: câu đang gõ dở, chỉ so tới chỗ đã gõ. Phần chưa gõ tới có st là todo, và seq xếp cả từ thừa vào đúng chỗ của nó
function matchWords(ref,hyp,{typed=false,open=false}={}){
  const R=wordsOf(ref), H=wordsOf(hyp), n=R.length, m=H.length, INF=1e9;
  const dR=R.map(w=>typed&&laDem(w)), dH=H.map(w=>typed&&laDem(w)), bare=w=>clean(w).replace(/'/g,''), eq=(i,a,j,b)=>same(R.slice(i,i+a),H.slice(j,j+b))||(a===1&&b===1&&(typed?bare(R[i])===bare(H[j]):sameSound(R[i],H[j]))); // gõ thiếu dấu nháy (im, dont) vẫn tính đúng
  const sub=(a,b)=>{ const x=clean(a),y=clean(b),k=lev(x,y)/Math.max(x.length,y.length,1); return .55+.45*k };
  const D=Array.from({length:n+1},()=>new Float64Array(m+1).fill(INF)), T=Array.from({length:n+1},()=>[]); D[0][0]=0;
  for(let i=0;i<=n;i++) for(let j=0;j<=m;j++){
    const c=D[i][j]; if(c>=INF) continue; const go=(a,b,k,t)=>{ if(i+a<=n&&j+b<=m&&c+k<D[i+a][j+b]-1e-9){ D[i+a][j+b]=c+k; T[i+a][j+b]=[a,b,t] } };
    if(i<n&&j<m){ if(eq(i,1,j,1)) go(1,1,0,'ok'); else go(1,1,sub(R[i],H[j]),'bad') }
    if(i<n&&j+1<m&&eq(i,1,j,2)) go(1,2,0,'ok'); if(i+1<n&&j<m&&eq(i,2,j,1)) go(2,1,0,'ok'); if(i<n&&j+2<m&&eq(i,1,j,3)) go(1,3,0,'ok'); if(i+2<n&&j<m&&eq(i,3,j,1)) go(3,1,0,'ok'); if(i+1<n&&j+1<m&&eq(i,2,j,2)) go(2,2,.01,'ok');
    go(1,0,dR[i]?.02:typed&&open?NHOCHEP.test(clean(R[i]))?.2:.45:.62,'miss'); go(0,1,dH[j]?.02:.5,'extra');
  }
  const out=[], extra=[], seq=[]; let i=n,j=m; if(open){ for(let k=n-1;k>=0;k--) if(D[k][m]<=D[i][m]+1e-9) i=k; for(let k=i;k<n;k++) seq.push({w:R[k],st:'todo',i:k}) }
  while(i>0||j>0){ const [a,b,t]=T[i][j]; i-=a; j-=b; if(t==='extra'){ if(typed&&laDem(H[j])) continue; extra.unshift(H[j]); seq.unshift({st:'extra',h:H[j]}); continue } for(let k=a-1;k>=0;k--){ const o={w:R[i+k],st:t,h:t==='bad'?H[j]:'',i:i+k}; out.unshift(o); seq.unshift(o) } }
  out.forEach((o,k)=>{ if(o.st==='ok') return; if(typed&&laDem(o.w)){ o.st='skip'; return } if(isName(o.w,k)){ if(!typed||(o.h&&lev(clean(o.w),clean(o.h))<=2)) o.st='skip' } else if(typed&&o.h){ const x=clean(o.w),y=clean(o.h); if(x.length>=4&&lev(x,y)<=1&&!ipaOf(y)) o.st='near' } });
  const cnt=out.filter(o=>o.st!=='skip'), good=cnt.filter(o=>o.st==='ok').length+cnt.filter(o=>o.st==='near').length*.5;
  return {words:out,extra,seq,ok:out.filter(o=>o.st==='ok').length,n:cnt.length,pct:cnt.length?Math.round(good/cnt.length*100):0,said:H.length};
}

// so hai phiên âm để nói rõ âm nào sai
const near2=(a,b)=>{ const G=[['p','b'],['t','d'],['k','ɡ'],['s','z','ʃ','ʒ','θ','ð'],['tʃ','dʒ','ʃ','t'],['f','v','p'],['l','n','r'],['m','n','ŋ'],['θ','t','s'],['ð','d','z'],['ɪ','iː','i','e'],['æ','e','ʌ','ɑː'],['ʊ','uː','ɔː','oʊ'],['ə','ʌ','ɪ','e','ɜː'],['eɪ','e','æ'],['aɪ','aʊ','ɑː']]; return G.some(g=>g.includes(a)&&g.includes(b)) };
function phoneDiff(ref,got){
  const a=phones(ref), b=phones(got), D=[...Array(a.length+1)].map(()=>Array(b.length+1).fill(0)), T=[...Array(a.length+1)].map(()=>[]);
  for(let i=0;i<=a.length;i++) for(let j=0;j<=b.length;j++){ if(!i&&!j) continue; let best=1e9,t; const tr=(c,x)=>{ if(c<best){ best=c; t=x } }; if(i&&j) tr(D[i-1][j-1]+(a[i-1]===b[j-1]?0:near2(a[i-1],b[j-1])?.7:VOW.has(a[i-1])===VOW.has(b[j-1])?1.1:1.7),'s'); if(i) tr(D[i-1][j]+1,'d'); if(j) tr(D[i][j-1]+1,'i'); D[i][j]=best; T[i][j]=t }
  const o=[]; let i=a.length,j=b.length; while(i||j){ const t=T[i][j]; if(t==='s'){ i--; j--; if(a[i]!==b[j]) o.unshift({e:a[i],g:b[j],i,last:i===a.length-1}) } else if(t==='d'){ i--; o.unshift({e:a[i],g:'',i,last:i===a.length-1}) } else { j--; o.unshift({e:'',g:b[j],i,last:i===a.length}) } } return o;
}
function soundFor(d,ref){
  const {e,g,last}=d, is=(...x)=>x.includes(e)||x.includes(g);
  if(/teen|ty$/.test(ref)&&/iː|i|n/.test(e+g)&&/^(thir|four|for|fif|six|seven|eigh|nine)/.test(ref)) return 'teen';
  if(e==='θ'||g==='θ') return 'th'; if(e==='ð'||g==='ð') return 'dh';
  if(last&&!g&&(e==='s'||e==='z')) return 'sz'; if(last&&!g&&(e==='t'||e==='d')) return 'td'; if(!e&&last&&(g==='s'||g==='z')) return 'sz'; if(!e&&last&&(g==='t'||g==='d')) return 'td';
  if(is('tʃ','dʒ')) return 'ch'; if(is('ʃ')) return 'sh'; if((e==='ɪ'||e==='iː'||e==='i')&&(g==='ɪ'||g==='iː'||g==='i')) return 'ii'; if(is('æ')) return 'ae';
  if(e==='l'||(g==='l'&&e)) return 'l'; if((e==='p'&&g==='b')||(e==='b'&&g==='p')) return 'pb'; if(last&&(e==='s'||e==='z')) return 'sz'; if(last&&(e==='t'||e==='d')) return 'td'; return '';
}
// lời nhắc của thầy cho một từ sai: {t: câu, id: âm cần luyện}
function whyWord(w,heard){
  const k=clean(w), r=ipaOf(k), h=heard?ipaOf(clean(heard)):''; const S=id=>SOUNDS.find(s=>s.id===id);
  if(!heard){ const p=phones(r), z=p.at(-1), id=/^(s|z)$/.test(z)?'sz':/^(t|d)$/.test(z)?'td':z==='l'?'l':p.includes('θ')?'th':p.includes('ð')?'dh':''; return {t:'Máy không nghe thấy từ này. Nói chậm lại một nhịp'+(id&&z&&!VOW.has(z)?`, giữ rõ âm cuối /${z}/.`:'.'),id} }
  if(!r||!h){ const y=clean(heard), id=k===y+'s'||k===y+'es'?'sz':k===y+'d'||k===y+'ed'||k===y+'t'?'td':''; return {t:id?`Thiếu âm cuối. Máy nghe thành “${heard}”. ${S(id).tip}`:`Máy nghe thành “${heard}”. Nghe lại giọng mẫu rồi thử lần nữa.`,id} }
  const ds=phoneDiff(r,h); if(!ds.length) return {t:'Âm giống nhau, máy chỉ viết khác. Từ này không sao.',id:'',ok:true};
  const rank=ds.map(d=>({d,id:soundFor(d,k)})).sort((a,b)=>(b.id?1:0)-(a.id?1:0)), {d,id}=rank[0];
  const at=d.last?' ở cuối từ':d.i===0?' ở đầu từ':'';
  const t=ds.length>4?`Máy nghe thành “${heard}”, khác khá nhiều. Nói từng âm tiết một.`:!d.g?`Thiếu âm /${d.e}/${at}. Máy nghe thành “${heard}”.`:!d.e?`Thừa âm /${d.g}/${at}. Máy nghe thành “${heard}”.`:`Âm /${d.e}/${at} nghe ra /${d.g}/, nên máy nghe thành “${heard}”.`;
  return {t:t+(id&&S(id)?' '+S(id).tip:''),id};
}
// ghi lại từ và âm hay sai để thầy chọn bài
function noteWords(res){
  if(!res?.words) return; mut('prog','words',p=>{ p.miss??={}; p.good??={}; for(const x of res.words){ const k=clean(x.w); if(!k||x.st==='skip'||/\d/.test(k)) continue; if(x.st==='ok'){ if(p.miss[k]){ p.good[k]=(p.good[k]||0)+1; if(p.good[k]>=3){ delete p.miss[k]; delete p.good[k] } } } else { p.miss[k]=(p.miss[k]||0)+1; delete p.good[k] } } const ks=Object.keys(p.miss); if(ks.length>150) ks.sort((a,b)=>p.miss[a]-p.miss[b]).slice(0,ks.length-150).forEach(k=>{ delete p.miss[k]; delete p.good[k] }) });
  const ids=res.words.filter(x=>x.st==='bad'||x.st==='miss').map(x=>whyWord(x.w,x.h).id).filter(Boolean); if(ids.length) mut('prog','sounds',p=>{ p.bad??={}; ids.forEach(i=>p.bad[i]=(p.bad[i]||0)+1) });
}

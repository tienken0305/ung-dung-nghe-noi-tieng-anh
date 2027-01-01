// Tìm chung: một ô cho mọi câu người ta nói trong các phim có sẵn và cho mọi video của app. Gõ tiếng Anh hay tiếng Việt, có dấu hay không dấu đều được.
// #tim, #tim-<chữ cần tìm>. Tờ xem từ cũng dùng thẻ này: chạm một từ ở bất cứ đâu là nghe được người trong phim nói từ đó.
const timGon = t=>` ${wordsOf(t).map(w=>clean(w).replace(/'/g,'')).filter(Boolean).join(' ')} `, timViet = t=>` ${t.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()} `;
// mọi câu trong phim. ma: cảnh có câu đó, g: chữ Anh đã gọn, v: chữ Việt, vk: chữ Việt không dấu
const timKho = (()=>{ let K=null; return ()=>K??=Object.keys(CANH).flatMap(k=>{ const s=CANH[k].s||[0]; let c=0; return cauThat(k).map(x=>{ while(s[c+1]<=x.i) c++; const v=timViet(x.vi||''); return {...x,ma:`${k}.${c+1}`,g:timGon(x.t),n:wordsOf(x.t).length,v,vk:khongDau(v)} }) }) })();
// Câu có đúng chữ đang tìm. Câu vừa tầm (3 tới 12 từ) đứng trước, mỗi phim góp một câu rồi mới tới câu thứ hai để nghe được nhiều người, câu trùng nhau để cuối
function timCau(q){
  const K=timKho(), loc=(n,s)=>s.trim()?K.filter(x=>x[n].includes(s)):[], g=timGon(q), v=timViet(q); let L=[];
  if(laViet(q)) L=loc('v',v); else { L=loc('g',g); if(L.length<3) L=[...new Set([...L,...loc('g',g.trimEnd())])]; if(!L.length&&g.trim().includes(' ')){ const W=g.trim().split(' '); L=K.filter(x=>W.every(w=>x.g.includes(` ${w} `))) } if(!L.length) L=loc('vk',khongDau(v)) }
  const phim={}, cau={}; return L.map(x=>({x,d:x.n>=3&&x.n<=12?0:1})).sort((a,b)=>a.d-b.d).map(o=>{ phim[o.x.key]=(phim[o.x.key]||0)+1; cau[o.x.g]=(cau[o.x.g]||0)+1; return {...o,r:phim[o.x.key]+(cau[o.x.g]>1?50*cau[o.x.g]:0)} }).sort((a,b)=>a.r-b.r).map(o=>o.x);
}
// tô chữ đang tìm. bam: chữ nào cũng bấm vào xem nghĩa được
function timTo(t,q,bam=true){
  const T=t.split(/\s+/), G=timGon(q).trim().split(' '), W=T.flatMap((w,i)=>timGon(w).trim().split(' ').filter(Boolean).map(g=>[g,i])), on=new Set(), n=G.length, tim=f=>{ for(let i=0;i+n<=W.length;i++) if(G.every((g,j)=>j===n-1?f(W[i+j][0],g):W[i+j][0]===g)) for(let j=0;j<n;j++) on.add(W[i+j][1]) };
  if(G[0]){ tim((a,b)=>a===b); if(!on.size) tim((a,b)=>a.startsWith(b)); if(!on.size&&n>1) for(const [g,i] of W) if(G.includes(g)) on.add(i) }
  return T.map((w,i)=>bam?`<button type="button" class="w ${on.has(i)?'tmw':''}" data-pw="${esc(w)}">${esc(w)}</button>`:on.has(i)?`<mark>${esc(w)}</mark>`:esc(w)).join(' ');
}
function timToViet(vi,q){ const t=(vi||'').normalize('NFC'), s=timViet(q).trim(), co=laViet(q), i=s.length>1?(co?t.toLowerCase():khongDau(t)).indexOf(co?s:khongDau(s)):-1; return i<0?esc(t):`${esc(t.slice(0,i))}<mark>${esc(t.slice(i,i+s.length))}</mark>${esc(t.slice(i+s.length))}` }

// Thẻ người thật nói: một khung phim phát lần lượt từng câu có chữ đang tìm. may: máy chiếu dùng cho thẻ; gon: thẻ nằm trong tờ xem từ
function timThe(box,L,q,{may=canh,gon=false,on}={}){
  let i=0, rate=1, lan=0, lien=false, nghe=0;
  box.innerHTML=`<div class="tmt">${phimBox(L[0].key)}<div class="tmc"></div><div class="tmn"><button type="button" class="btn soft" data-tm="tr">${ico('back')}<span>Trước</span></button><button type="button" class="btn soft" data-tm="ll">${ico('redo')}<span>Nghe lại</span></button><button type="button" class="btn soft" data-tm="sau"><span>Sau</span>${ico('next')}</button></div><div class="chips tmm"><button type="button" class="chip" data-tm="cham" aria-pressed="false">${ico('slow')}<span>Chậm</span></button>${gon?'':`<button type="button" class="chip" data-tm="lien" aria-pressed="false">${ico('play')}<span>Nghe liền các câu</span></button>`}<a class="chip" data-tm="sh">${ico('mic')}<span>Nói theo cảnh này</span></a></div></div>`;
  const P=$('.phim',box), C=$('.tmc',box), nen=document.createElement('span'), nut=(k,v)=>$(`[data-tm=${k}]`,box)?.setAttribute('aria-pressed',v); nen.className='pxn'; P.prepend(nen);
  const ve=()=>{ const x=L[i]; P.style.setProperty('--h',CANH[x.key].c||.73); nen.innerHTML=nenCanh(x.ma); C.innerHTML=`<p class="en" lang="en">${timTo(x.t,q,!gon)}</p><p class="vi">${timToViet(x.vi,q)}</p><p class="meta"><span>${i+1} trong ${L.length} câu</span><span lang="en">${esc(tenTap(x.key))}</span></p>`; $('[data-tm=sh]',box).href='#shadowing-'+x.ma; for(const k of ['tr','sau']) $(`[data-tm=${k}]`,box).disabled=L.length<2; on?.(i) };
  const phat=async()=>{ const m=++lan, song=()=>m===lan&&box.isConnected; if(may!==canh) canh.stop(); do{ const x=L[i]; may.open(P,x.key,(x.a+x.b)/2,true); const r=await may.play(Math.max(0,x.a-.1),x.b+.12,{rate}); if(!song()) return; if(r===null) toast('Chưa tải được phim. Xem lại mạng rồi bấm lần nữa.'); if(r) nghe+=x.b-x.a; if(!r||!lien) break; await wait(700); if(!song()) return; if(i+1>=L.length) break; i++; ve() }while(true); lien=false; nut('lien',false) };
  const toi=j=>{ i=(j+L.length)%L.length; ve(); phat() };
  box.onclick=e=>{ const w=e.target.closest('[data-pw]'); if(w){ lan++; may.stop(); lien=false; nut('lien',false); return wordSheet(w.dataset.pw) } if(e.target.closest('.phat')) return may.on()?(lan++,may.stop(),lien=false,nut('lien',false)):phat(); const b=e.target.closest('[data-tm]'); if(!b) return; const k=b.dataset.tm; if(k==='sh') return;
    if(k==='cham'){ rate=rate<1?1:.75; nut('cham',rate<1); return phat() } if(k==='lien'){ lien=!lien; nut('lien',lien); return lien?phat():(lan++,may.stop()) } lien=false; nut('lien',false); toi(i+(k==='tr'?-1:k==='sau'?1:0)) };
  ve(); return {toi,phat,nghe:()=>nghe};
}
// tờ xem từ: đóng tờ hoặc mở tờ khác là phim trong đó tắt
hearBus('sheet',()=>canhNho.close());
$('#sheet').addEventListener('close',()=>canhNho.close());

// ---- mọi video của app, dùng chung một ô tìm ----
// loai: film cảnh phim, kenh kênh YouTube, xv phỏng vấn, văn hoá, sở thích, topic video theo chủ đề, voa phim ngắn VOA, phut phim một phút, bong video để nói theo, my video bạn tự thêm
const TIML = [['film','Cảnh phim'],['kenh','Kênh của bạn'],['bh','Bài hát'],['xv','Phỏng vấn, sở thích'],['topic','Theo chủ đề'],['voa','Phim ngắn VOA'],['phut','Phim một phút'],['bong','Shadowing'],['my','Video của bạn']], TIMM = [['de','Dễ',/^A/],['vua','Vừa',/^B1/],['kho','Khó',/^(B2|C)/]];
const timVideo = (()=>{ let K=null; const tm=id=>{ const t=themeBy(id); return t?`${t.vi} ${t.en}`:'' }, chu=(...a)=>timViet(khongDau(a.join(' '))), cd=m=>CHUDE.filter(c=>m.includes(c[0])).map(c=>c[2]+' '+c[3]).join(' ');
  return ()=>[...tepCua().map(k=>{ const v=vid(k); return {k,loai:'my',yt:v.url,acc:v.acc,lv:v.lv,h:chu(v.t,v.ch,v.s)} }),...(K??=[...FILMS.map((x,i)=>['f-'+i,tm(x[7])]),...[...KVID.keys()].map(k=>[k,'']),...[...XVID.keys()].filter(k=>!KVID.has(k)).map(k=>[k,xvChu(k.slice(2))]),...Object.keys(TOPICS).flatMap(t=>TOPICS[t].map((_,i)=>[`t-${t}-${i}`,tm(t)])),...VOA.map(v=>[v.id,cd((XEP[v.id]||'').split('|')[0].split(/[ ,]+/))]),...TNGU.map((x,i)=>['p-'+(i+1),'thành ngữ '+x[2]+' '+x[6]])].map(([k,them])=>{ const v=vid(k); return {k,loai:v.kind==='kenh'&&!v.k[0]?bhBy(v.yt)?'bh':'xv':v.kind,yt:v.yt||k,acc:v.acc,lv:v.lv,h:chu(v.t,v.ch,v.s,them)} }).concat(BONG.map(x=>({k:'yt-'+x[1],loai:'bong',yt:x[1],acc:x[4],lv:['','A2','B1','B2'][x[5]],h:chu(x[2],x[3],cd(x[6].split(' ')))}))))] })();
const timLoc = {loai:'',acc:'',muc:''};
// chữ nào cũng phải có mặt. Có nguyên cụm thì đứng trước, video chưa xem đứng trước video đã xem; một video nằm ở hai mục thì chỉ hiện một lần
function timPhim(q,{loai,acc,muc}=timLoc){
  const s=timViet(khongDau(q)), W=s.trim().split(' ').filter(Boolean), M=TIMM.find(x=>x[0]===muc)?.[2], co=new Set(), L=timVideo().filter(x=>(!acc||x.acc===acc)&&(!M||M.test(x.lv||''))&&W.every(w=>x.h.includes(' '+w))), dem={};
  for(const x of L) dem[x.loai]=(dem[x.loai]||0)+1; const diem=x=>(W.length&&x.h.includes(s.trimEnd())?0:2)+(x.loai==='bong'?bongYtOf(x.yt):vst(x.k).done?1:0);
  const R=L.filter(x=>loai?x.loai===loai:!co.has(x.yt)&&co.add(x.yt)).map(x=>[Number(diem(x)),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]); return {R,dem,tat:loai?new Set(L.map(x=>x.yt)).size:R.length};
}
const TIMGY = ['how about','have to','going to',"let's",'I think','of course','excuse me','right now','want to','used to','sounds like',"what's wrong"];
ROOMS.tim={open(root,arg){
  const el=frame(root,{title:'Tìm',back:['#nghe','Nghe']}); let q=arg||'', n=8, m=cur.nho.m||12, dau=true, the=null, cu=null, hen=0, L=[];
  el.innerHTML=`<form class="tmo" role="search"><label class="vh" for="tmq">Tìm câu tiếng Anh, phim hoặc video</label>${ico('find')}<input id="tmq" class="tx" type="search" value="${esc(q)}" placeholder="Câu tiếng Anh, phim, chủ đề" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search"></form><div class="tm1"></div><div class="tm2"></div>`;
  const O=$('#tmq',el), A=$('.tm1',el), B=$('.tm2',el), nghe=()=>{ const s=the?.nghe()||0; the=null; if(s>=5) addMin('nghe',s) };
  const cauHTML=()=>L.slice(0,n).map((x,j)=>`<li><button type="button" class="rowb" data-act="cau" data-i="${j}"><span class="tmh">${hinhCanh(x.ma)}</span><span class="tx1"><b lang="en">${timTo(x.t,q,false)}</b><small>${timToViet(x.vi,q)}</small></span></button></li>`).join('');
  const veCau=()=>{ nghe(); canh.close(); const c=q.trim(); if(!c){ L=[]; A.innerHTML=`<section class="row1"><h2 class="sh">Nghe người thật nói</h2><p class="shs">Gõ một từ hay một cụm là nghe đúng câu đó trong phim. Có ${vnum(timKho().length)} câu, tìm bằng tiếng Việt cũng được.</p><div class="chips">${TIMGY.map(t=>`<button type="button" class="chip" data-act="cum" lang="en">${esc(t)}</button>`).join('')}</div></section>`; return }
    L=timCau(c); n=8; const anh=!laViet(c)&&/[a-z]/i.test(c); if(!L.length){ A.innerHTML=`<p class="tip">Trong phim chưa có câu nào có chữ này.${anh&&wordsOf(c).length<6?` <a href="https://youglish.com/pronounce/${encodeURIComponent(c)}/english/${conf('accent')==='uk'?'uk':'us'}" target="_blank" rel="noopener">Nghe trên YouGlish ${ico('out')}</a>`:''}</p>`; return }
    A.innerHTML=`<section class="row1"><h2 class="sh">Người thật nói</h2><div class="tmb"></div>${L.length>1?`<ul class="rows card tml">${cauHTML()}</ul>`:''}<div class="btns">${L.length>n?`<button type="button" class="btn soft" data-act="themcau">${ico('down')}<span>Xem thêm câu</span></button>`:''}${anh&&wordsOf(c).length<5?`<button type="button" class="btn soft" data-act="nghia">${ico('book')}<span>Nghĩa và cách đọc</span></button>`:''}</div></section>`;
    the=timThe($('.tmb',A),L,c,{on:i=>$$('.tml .rowb',A).forEach((b,j)=>b.toggleAttribute('aria-current',j===i))}) };
  const veVideo=()=>{ const {R,dem,tat}=timPhim(q), nut=(a,v,t,on,s='')=>`<button type="button" class="chip" data-act="${a}" data-v="${v}" aria-pressed="${on}"><span>${t}</span>${s?`<small>${s}</small>`:''}</button>`;
    B.innerHTML=`<section class="row1"><h2 class="sh">Video</h2><div class="scroll tmf">${nut('loai','','Tất cả',!timLoc.loai,tat)}${TIML.filter(([k])=>dem[k]||timLoc.loai===k).map(([k,t])=>nut('loai',k,t,timLoc.loai===k,dem[k]||0)).join('')}</div><div class="scroll tmf">${nut('acc','us','Giọng Mỹ',timLoc.acc==='us')}${nut('acc','uk','Giọng Anh',timLoc.acc==='uk')}${TIMM.map(([k,t])=>nut('muc',k,t,timLoc.muc===k)).join('')}</div>${R.length?`<ul class="grid phim2">${R.slice(0,m).map(x=>x.loai==='bong'?ytThe(BONG.find(b=>b[1]===x.yt)):x.loai==='phut'?tngThe(+x.k.slice(2)):vidCard(x.k)).join('')}</ul>${R.length>m?`<div class="btns"><button type="button" class="btn soft" data-act="them">${ico('down')}<span>Xem thêm ${Math.min(24,R.length-m)} video</span></button></div>`:''}`:`<p class="tip">Chưa có video nào như vậy.${timLoc.loai||timLoc.acc||timLoc.muc?' Thử bỏ bớt mục đang chọn ở trên.':' Bạn thử tên phim bằng tiếng Anh, hoặc dán link vào <a href="#video-cua-toi">Video của bạn</a>.'}</p>`}</section>` };
  // chữ đang tìm nằm luôn trong địa chỉ, nên xem xong một video bấm quay lại là còn nguyên kết quả
  const tim=()=>{ const c=q.trim(); if(c===cu) return; cu=c; if(!dau) cur.nho.m=m=12; dau=false; try{ history.replaceState(history.state,'',c?'#tim-'+encodeURIComponent(c):'#tim'); cur.hash=location.hash }catch{} veCau(); veVideo() }, dat=t=>{ clearTimeout(hen); q=O.value=t; tim() };
  O.oninput=()=>{ q=O.value; clearTimeout(hen); hen=setTimeout(()=>{ if(el.isConnected) tim() },180) }; root.onsubmit=e=>{ e.preventDefault(); dat(O.value); O.blur() };
  acts(root,{mark:b=>markVid(b),cum:b=>{ dat(b.textContent); the?.phat() },cau:b=>{ the.toi(+b.dataset.i); const r=$('.tmt',A).getBoundingClientRect(); if(r.top<70||r.bottom>innerHeight) scrollTo({top:r.top+scrollY-84,behavior:'smooth'}) },nghia:()=>{ canh.stop(); wordSheet(q.trim()) },themcau:b=>{ n+=16; const u=$('.tml',A), i=$$('.rowb',u).findIndex(x=>x.hasAttribute('aria-current')); u.innerHTML=cauHTML(); $$('.rowb',u)[i]?.setAttribute('aria-current',''); if(L.length<=n) b.remove() },
    loai:b=>{ timLoc.loai=b.dataset.v; cur.nho.m=m=12; veVideo() },acc:b=>{ timLoc.acc=timLoc.acc===b.dataset.v?'':b.dataset.v; cur.nho.m=m=12; veVideo() },muc:b=>{ timLoc.muc=timLoc.muc===b.dataset.v?'':b.dataset.v; cur.nho.m=m=12; veVideo() },them:()=>{ cur.nho.m=m+=24; veVideo() }});
  tim(); if(!q) root.vao=()=>O.focus({preventScroll:true}); return ()=>{ clearTimeout(hen); nghe(); canh.close() };
}};

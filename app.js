// Khởi động và chuyển trang.
{
const NAV = [['hom-nay','Hôm nay','home'],['nghe','Nghe','head'],['noi','Nói','mic'],['tro-chuyen','Trò chuyện','chat'],['doc-viet','Đọc viết','book'],['tien-bo','Tiến bộ','chart'],['nam-2027','2027','cal']], TABS = ['hom-nay','nghe','tro-chuyen','noi','doc-viet'];
const main = $('#main'), top0 = $('#top'), tabs = $('#tabs'), bar = $('#bar'); let ready=false, view=null;
const KEYS = [...Object.keys(VIEWS),...Object.keys(ROOMS)].sort((a,b)=>b.length-a.length);
datMua();
top0.innerHTML = `<a class="logo" href="#hom-nay" aria-label="Fluentia, về hôm nay">${logoSVG()}<span class="vt">Fluentia</span></a><nav aria-label="Mục chính">${NAV.map(([h,t])=>`<a href="#${h}" data-h="${h}">${t}</a>`).join('')}</nav><span class="tools"><a href="#tien-bo" class="only-s" data-h="tien-bo" aria-label="Tiến bộ">${ico('chart')}</a><a href="#nam-2027" class="only-s" data-h="nam-2027" aria-label="Năm 2027">${ico('cal')}</a><a href="#hoi-thay" class="hoi" data-h="hoi-thay" aria-label="Hỏi thầy">${toi('ua')}<span>Hỏi thầy</span></a><a href="#cai-dat" data-h="cai-dat" aria-label="Cài đặt">${ico('gear')}<span>Cài đặt</span></a><claude-people></claude-people><claude-comment></claude-comment><claude-share></claude-share></span>`;
tabs.innerHTML = TABS.map(h=>{ const [,t,i]=NAV.find(x=>x[0]===h), mid=h==='tro-chuyen'; return `<a href="#${h}" data-h="${h}" ${mid?'class="mid"':''}>${mid?`<i>${baraSVG()}</i>`:ico(i)}<span>${t}</span></a>` }).join('');
// Có Claude thì bấm Trò chuyện là vào nói luôn. Trang chọn tình huống nằm ở nút quay lại của phòng nói chuyện
function door(){ const pg=aiOn()?'':pageTalk(); for(const a of $$('nav [data-h="tro-chuyen"]')){ a.href=pg||(!SOLO||aiOn()?'#chat-free':'#tro-chuyen'); if(pg){ a.target='_blank'; a.rel='noopener' } else { a.removeAttribute('target'); a.removeAttribute('rel') } } }
const onScroll=()=>document.body.classList.toggle('scrolled',scrollY>6); addEventListener('scroll',onScroll,{passive:true});

// Trong phòng học thì giữ màn hình sáng. iPhone hay tự khoá sau 30 giây không chạm, mà khoá là micro tắt, nói dở câu nào mất câu đó.
// Bốn phút không bấm, không nói, không nghe đọc thì thả ra cho đỡ tốn pin. Bài Nghe lặp thì không giữ: khoá màn hình vẫn nghe được.
let khoaMan=null, hanMan=0, xinMan=false; const canSang=()=>document.body.classList.contains('inroom')&&!/^#lap\b/.test(cur.hash||''), thaMan=()=>{ const k=khoaMan; khoaMan=null; try{ k?.release()?.catch?.(()=>{}) }catch{} };
function giuMan(){ if(!canSang()) return thaMan(); hanMan=Date.now()+24e4; if(khoaMan||xinMan||document.hidden||!navigator.wakeLock) return; xinMan=true; navigator.wakeLock.request('screen').then(k=>{ xinMan=false; khoaMan=k; k.addEventListener?.('release',()=>{ if(khoaMan===k) khoaMan=null }); if(!canSang()) thaMan() },()=>{ xinMan=false }) }
document.addEventListener('click',()=>{ if(ready) giuMan() },true); document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&Date.now()<hanMan) giuMan() }); // xin ngay trong cú bấm, vì Safari chỉ nhận lời xin lúc đó
setInterval(()=>{ if(!khoaMan) return; if(talking||ear.cur||tape.cur) hanMan=Date.now()+24e4; if(!canSang()||Date.now()>hanMan) thaMan() },5000);

// Quay lại đúng chỗ: bài này mở ra từ trang nào (GOC), trang đó đang cuộn tới đâu và hàng ngang đang ở thẻ mấy (NOI). lui: vừa bấm nút quay lại, vuốt lui của máy, hoặc từ một bài về lại trang đã mở ra nó
const NOI=new Map(), GOC=new Map(), DSACH=/^#(canh-phim-|bo-phim|kenh-|lo-trinh-|van-hoa-|thich-|dam-minh-|am-nhac-|phong-van|tim\b|video-cua-toi|clip-goi-y|kho-nhom|tai$|shadowing-(?!v\d|yt-|nay$))/; let laDs=false, tenTr='', henVe=0;
try{ history.scrollRestoration='manual' }catch{}
function nhoCho(h){ const cu=cur.hash, goc=$('.page',main); if(!cu||!goc) return; NOI.set(cu,{y:scrollY,x:$$('.rail',goc).map(r=>r.scrollLeft),nho:cur.nho}); if(cu===h) return;
  for(let x=cu,i=0;x&&i<40;x=GOC.get(x)?.[0],i++) if(x===h) return; // đang đi ngược về trang đã qua: giữ nguyên đường cũ
  const cung=/^#(van-hoa|thich|lo-trinh|dam-minh)-/, ae=cung.exec(cu)?.[1]; // hai trang cùng loại nối nhau (nước này sang nước kia): nút quay lại vẫn về trang danh sách
  const g=laDs&&!(ae&&ae===cung.exec(h)?.[1])?[cu,tenTr]:GOC.get(cu); if(g&&g[0]!==h) GOC.set(h,g); else GOC.delete(h) }
function veCho(root,s){ clearTimeout(henVe); let n=0; $$('.rail',root).forEach((r,i)=>{ if(s.x[i]) r.scrollLeft=s.x[i] }); const di=()=>{ if(!root.isConnected) return; scrollTo(0,s.y); if(scrollY<s.y-4&&n++<6) henVe=setTimeout(di,70) }; di() }
function route(lui){
  if(!ready) return; const h=location.hash&&location.hash!=='#'?location.hash:'#hom-nay', name=decodeURIComponent(h.slice(1)); lui??=history.state?.mm===1||!laDs&&GOC.get(cur.hash)?.[0]===h; const cu=cur.hash; nhoCho(h); const cho0=lui?NOI.get(h):null; cur.tu=GOC.get(h)||null; cur.nho=cho0?.nho||{}; silence(); shut(); loCat(); clockSave(); clock.sk=''; try{ cur.off?.() }catch{} tube.close(); cur.off=null; view=null; ttGhi();
  const k=KEYS.find(k=>name===k||name.startsWith(k+'-')), isView=k&&k in VIEWS&&(name===k||!!VIEWS[k].con); if(isView) TODAY=dkey(); cur.hash=h; cur.step=isView?null:stepAt(h)||null; main.onclick=main.onchange=main.onsubmit=null; const root=document.createElement('div'); root.className='page p-'+(k||'none')+(!route.n||cu===h?'':lui?' tr-lui':isView&&laDs&&!DSACH.test(cu)?route.gat?' tr-gat':' tr-tab':' tr-toi'); if(route.gat) root.style.setProperty('--tu',-44*route.gat+'px'); route.gat=0; main.replaceChildren(root); const B=document.body.classList; B.toggle('inroom',!isView); datMua();
  if(isView) view=VIEWS[k].open(root,name.slice(k.length+1))||null; else if(k&&ROOMS[k]) cur.off=ROOMS[k].open(root,name.slice(k.length+1))||null; else VIEWS['hom-nay'].open(root);
  if(!isView&&!route.tai&&/^(am|ke|phan-xa|cum-tu|doi|nghi|do-trinh-do|shadowing|nhai|kho-hoc)$/.test(k)&&!(mayNghe.duoc()&&/^(shadowing|nhai)$/.test(k))&&taiGem.hoi()){ route.tai=1; taiGem.xin(v=>{ if(v!==null&&cur.hash===h) route() }) }
  if(banMoi.co) strip(); B.toggle('coanh',!!$('.anh',root)); B.toggle('tap-nha',!!$('.home.gon',root)); door(); giuMan(); xoay.moi(); xoay.roi(); tube.nap(root); const now=k==='chat'||k==='goi'?'tro-chuyen':isView?k:name; for(const a of $$('[data-h]')) now===a.dataset.h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  const t=$('h1',root)?.textContent.trim()||''; laDs=!!isView||DSACH.test(h); tenTr=NAV.find(x=>x[0]===name)?.[1]||(t.length>26?t.slice(0,24).trimEnd()+'…':t)||'Quay lại';
  if(route.n++){ if(!cho0) scrollTo(0,0); if(root.vao&&!cho0) root.vao(); else main.focus({preventScroll:true}); if(cho0) veCho(root,cho0) } main.setAttribute('aria-label',t); try{ history.replaceState({mm:1},'') }catch{}
}
route.n=0;
// Bấm vào đường dẫn trong app thì mở trang mới ngay trong lúc bấm, không đợi trình duyệt báo sau: iPhone chỉ cho phim có tiếng tự chạy khi lệnh phát nằm trong cú bấm đó
let cho=0; addEventListener('hashchange',()=>{ if(cho>0){ cho--; return } route() });
document.addEventListener('click',e=>{ if(!ready||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return; const a=e.target.closest?.('a[href^="#"]'); if(!a||a.id==='skip'||a.target==='_blank') return; const h=a.getAttribute('href'), cu=location.href; if(h.length<2) return; e.preventDefault(); location.hash=h; if(location.href===cu) return; cho++; route(a.matches('.back,[data-ve]')||undefined) });
$('#skip').onclick=()=>main.focus();

// Gạt ngang bằng một ngón ở năm mục chính để sang mục bên cạnh, khỏi phải với xuống hàng nút. Gạt phải là sang mục bên phải; đổi chiều hoặc tắt trong Cài đặt.
// Hàng thẻ còn kéo được về phía đó thì để hàng thẻ chạy. Hai mép màn hình chừa cho cú vuốt lui của máy. Trong bài học thì không gạt, để khỏi lỡ tay thoát bài.
{ let g=null; const muc=()=>TABS.indexOf((cur.hash||'').slice(1)), sap=h=>{ for(const a of $$('a',tabs)) a.classList.toggle('sap',a.dataset.h===h) };
  const keoDuoc=(t,dx)=>{ for(let e=t;e&&e!==main;e=e.parentElement) if(e.scrollWidth>e.clientWidth+2&&/auto|scroll/.test(getComputedStyle(e).overflowX)&&(dx>0?e.scrollLeft>8:e.scrollLeft<e.scrollWidth-e.clientWidth-8)) return true; return false };
  const tha=()=>{ if(!g) return; const s=g.p.style; g=null; sap(''); if(!s.transform) return; s.transition='transform .2s ease-out,opacity .2s'; s.transform=s.opacity=''; setTimeout(()=>{ s.transition='' },220) };
  const di=(h,d)=>{ route.gat=d; location.hash='#'+h };
  // hai lần đầu thì nhắc chiều gạt, thấy ngược tay thì bấm một cái là đổi và sang luôn mục đang muốn tới
  const nhac=(i,d)=>{ const n=ls.get('gat-lan',0); if(n>1) return; ls.set('gat-lan',n+1); const ten=()=>conf('gat')>0?'phải':'trái'; setTimeout(()=>toast(`Gạt ${ten()} thì sang mục bên phải.`,'Đổi chiều',()=>{ ls.set('gat-lan',9); setConf('gat',-conf('gat')); toast(`Đã đổi: gạt ${ten()} thì sang mục bên phải.`); const h=TABS[i+d*conf('gat')]; if(h&&muc()>=0) di(h,d) }),320) };
  main.addEventListener('touchstart',e=>{ tha(); const t=e.touches[0], i=muc(); if(!ready||e.touches.length>1||i<0||!conf('gat')||!tabs.offsetWidth||$('#sheet').open||t.clientX<26||t.clientX>innerWidth-26||e.target.closest('input,textarea,select,video,iframe')) return; g={x:t.clientX,y:t.clientY,luc:e.timeStamp,el:e.target,p:$('.page',main),i,d:0} },{passive:true});
  main.addEventListener('touchmove',e=>{ if(!g) return; if(e.touches.length>1) return tha(); const t=e.touches[0], dx=t.clientX-g.x, dy=t.clientY-g.y;
    if(!g.d){ if(Math.hypot(dx,dy)<12) return; if(Math.abs(dx)<Math.abs(dy)*1.7||keoDuoc(g.el,dx)){ g=null; return } g.d=dx>0?1:-1; g.h=TABS[g.i+g.d*conf('gat')] }
    const xa=Math.max(0,dx*g.d), s=g.p.style; s.transform=`translate3d(${Math.min(70,xa*(g.h?.34:.12))*g.d}px,0,0)`; s.opacity=g.h?1-Math.min(.4,xa/600):1; sap(g.h&&xa>=72?g.h:'') },{passive:true});
  main.addEventListener('touchend',e=>{ if(!g?.d) return tha(); const {x,luc,d,h,i}=g, xa=(e.changedTouches[0].clientX-x)*d, nhanh=xa/Math.max(1,e.timeStamp-luc)>.45; if(!h||xa<(nhanh?34:72)) return tha(); g=null; sap(''); di(h,d); nhac(i,d) },{passive:true});
  main.addEventListener('touchcancel',tha,{passive:true}) }

// dải báo: lưu lỗi, học tạm trên máy, có bản mới. Nhắc sao lưu là một thẻ ở trang Hôm nay (views.js, luuThe)
function strip(){
  let h='';
  if(store.fail) h=`<p>${esc(store.fail)}</p><button type="button" data-b="again">Lưu lại</button>`;
  else if(store.old) h='<p>Mạng chậm, đang hiện bản lưu gần nhất. Cứ học tiếp, app tự nối lại khi có mạng.</p>';
  else if(store.left) h=`<p>Có phần học tạm lưu trên máy này (${Object.keys(store.left.D.days).length} ngày).</p><button type="button" data-b="left">Gộp vào sổ học</button>`;
  if(!h&&banMoi.co&&!document.body.classList.contains('inroom')) h='<p>Có bản mới của app.</p><button type="button" data-b="ban">Cập nhật</button>';
  bar.innerHTML=h; bar.hidden=!h; document.body.classList.toggle('cobar',!!h);
}
bar.onclick=async e=>{ const b=e.target.closest('[data-b]')?.dataset.b; if(b==='again') saveAgain(); if(b==='ban') banMoi.mo(); if(b==='left'){ bar.innerHTML='<p>Đang gộp…</p>'; try{ await takeLeft(); toast('Đã gộp vào sổ học.') }catch{ toast('Chưa gộp được. Thử lại sau.') } strip(); view?.redraw?.() } };
hearBus('save',strip); hearBus('talk',()=>{ if(talking) nhacChao.nhuong() });
let red=0; hearBus('data',d=>{ if(d.far&&view?.redraw){ clearTimeout(red); red=setTimeout(()=>view?.redraw?.(),200) } });
hearBus('cap',()=>{ door(); if(cur.hash==='#hoi-thay'&&!(cur.chat||[]).length) route(); else if(/^#cai-dat/.test(cur.hash)||cur.hash==='#tro-chuyen') view?.redraw?.() });
hearBus('voices',()=>{ if(/^#cai-dat/.test(cur.hash)) view?.redraw?.() });
document.addEventListener('click',e=>{ const c=e.target.closest('[data-copy]'); if(c) copyText(c.dataset.copy); const s=e.target.closest('[data-sheet-close]'); if(s) shut() });
$('#sheet').addEventListener('click',e=>{ if(e.target===e.currentTarget) shut() });
// sang ngày mới khi trang vẫn mở
// đang học dở qua nửa đêm thì vẫn tính cho ngày cũ, tới 3 giờ sáng hoặc khi rời phòng học
function newDay(){ const k=dkey(); if(!ready||k===TODAY||document.hidden||(!view&&new Date().getHours()<3&&ddiff(TODAY,k)===1)) return; clockSave(); TODAY=k; if(view){ route(); toast('Ngày mới rồi. Thầy đã xếp bài mới.') } else cur.step=stepAt(cur.hash)||null }
setInterval(newDay,30000);
document.addEventListener('visibilitychange',newDay);

// có bản mới: từ lúc mở app chưa chạm gì thì mở lại ngay; đang dùng dở thì hiện dải báo để tự bấm, đang trong phòng học thì đợi ra ngoài
let daCham=false; for(const n of ['pointerdown','keydown']) addEventListener(n,()=>{ daCham=true },{capture:true,passive:true});
hearBus('ban',()=>{ if(!daCham&&!document.hidden&&!$('#sheet').open&&!document.body.classList.contains('inroom')) return banMoi.mo(); strip() });
document.addEventListener('visibilitychange',()=>{ if(document.hidden){ daCham=false; return } if(ready) banMoi.xem() });

const splash = (t,btn='')=>{ const p=$('#sp'); if(p) p.innerHTML=`<p>${esc(t)}</p>${btn}` };
function go(){ if(window.fileRot) return; ready=true; TODAY=dkey(); ngon.dat(DB.conf.ngon||ls.get('ngon')||'vi'); datPhu(); datNen(); strip(); if(canChao()&&/^(#(hom-nay)?)?$/.test(location.hash)) history.replaceState(null,'','#chao'); route(); if(moDau.duoc()) moDau.mo(); if(ls.get('ban-xong')){ ls.set('ban-xong',null); toast('Đã lên bản mới.') } setTimeout(()=>banMoi.xem(),1500); if(navigator.storage?.persisted&&store.mode==='local') navigator.storage.persist?.().catch(()=>{}) }
async function start(snap){
  if(snap?.hash&&!location.hash) history.replaceState(null,'',snap.hash);
  const C=window.claude; if(SOLO||!C?.use){ link.wire(); cap.ready=true; await openStore(null); return go() }
  const use=n=>{ try{ return Promise.resolve(C.use(n)).catch(()=>null) }catch{ return Promise.resolve(null) } };
  use('sample').then(x=>{ cap.sample=x; cap.ready=true; tell('cap') }); use('downloads').then(x=>{ cap.dl=x; tell('cap') });
  use('tts').then(x=>{ cap.tts=x; x?.voices?.()?.then?.(L=>{ if(Array.isArray(L)&&L.length){ CLAUDEV=L.filter(v=>/^[a-z]{2,20}$/.test(v)); tell('voices') } }).catch(()=>{}); x?.onSound?.(e=>{ snd.drawn=!!e?.drawn; snd.on=!!e?.on; tell('sound') }); x?.onState?.(s=>{ if(s.state==='speaking'&&ttsRun&&nowSay) lipSync(nowSay.text,nowSay.rate); if(s.reason==='viewer_stopped') hush() }); tell('voices') });
  // trong ứng dụng Claude trên điện thoại trang không được dùng micro: biết ngay thì hiện luôn cách nói bằng bàn phím, khỏi bấm thử rồi mới báo lỗi
  use('permissions').then(async x=>{ if(await x?.state?.('speech')==='unavailable'){ earBad.web=true; tell('cap') } }).catch(()=>{});
  use('dictation').then(x=>{ cap.dict=x; if(x){ x.onPartial(e=>dictHook?.p(e.text||'')); x.onFinal(e=>dictHook?.f(e.text||'')); x.onState(e=>dictHook?.s(e)) } tell('cap') });
  let chosen=false; const local=async()=>{ if(chosen) return; chosen=true; await openStore(null); go() };
  const slow=()=>{ if(chosen||ready) return; splash('Mạng đang chậm, chưa mở được sổ học trong tài khoản.','<div class="btns"><button type="button" class="btn big" id="sp1">Thử lại</button><button type="button" class="btn line" id="sp2">Học tạm trên máy này</button></div><p class="tip">Phần học tạm sẽ được gộp vào sổ khi có mạng.</p>'); $('#sp1').onclick=()=>{ splash('Đang mở sổ học của bạn…'); connect() }; $('#sp2').onclick=local };
  async function connect(){ const t=setTimeout(slow,12000); const [db,user]=await Promise.all([use('db'),use('user')]); if(chosen) return clearTimeout(t); let id=null; try{ id=db&&user?await user.id():null }catch{} if(!db||!id){ clearTimeout(t); return local() } try{ await openStore(db,id); clearTimeout(t); if(!chosen){ chosen=true; go() } }catch{ clearTimeout(t); slow() } }
  connect();
}
const hot=window.claude?.hot; hot?.snapshot?.(()=>({hash:location.hash})); hot?.ready?hot.ready(start):start(hot?.data??{});
}

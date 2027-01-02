// Kho cụm từ: trang kho, buổi luyện, trang của một nhóm. Nội dung nằm ở cumphim.js (cụm có cảnh phim) và cum.js (cụm theo nhóm việc).
// Không học thuộc danh sách: mỗi cụm xem người thật nói trong một cảnh, nói theo đúng câu đó, rồi dùng ngay để trả lời một câu hỏi về mình.
// Xong mấy cụm thì đáp nhanh, không nhìn chữ, rồi chọn một cụm mang ra đời thực trong ngày.
// Học xong thì cụm thành một thẻ trong sổ từ vựng (sotu.js), nên phần ôn, trang sổ và lúc trò chuyện dùng lại được ngay.
// Cụm xếp theo ba cấp phổ biến, cấp 1 là cụm người ta nói nhiều nhất (phobien.js, đếm trong lời thoại phim và chuyện hằng ngày). Cấp thấp học trước.
// Mỗi cụm trong KHOA: id mã thẻ, g nhóm, w cụm, m nghĩa, en câu mẫu, vi nghĩa câu, q câu hỏi dẫn tới câu đó, qv nghĩa câu hỏi, p cảnh phim, ke chuyện trong cảnh, khi lúc nào thì dùng, gi từ đầu của cụm, x cách nói sai, vs vì sao, n lưu ý, stt thứ tự soạn trong nhóm
const KHO_MOI = 4; // số cụm mới mỗi buổi
const dauCum = (en,w)=>{ const at=khop(chiaTu(en),cumTu(w)); return at?en.split(/\s+/)[at[0]].replace(/^[^\w]+|[^\w]+$/g,''):'' };
// Số trong PHO là số lần cụm đó được nói trong một triệu từ. Nghe tiếng Anh chừng hai tiếng là 15 nghìn từ, nên từ 40 lần trở lên thì gần như ngày nào cũng gặp, từ 10 lần thì tuần nào cũng gặp.
const CAP = [[40,'Ngày nào cũng gặp'],[10,'Tuần nào cũng gặp'],[0,'Thỉnh thoảng gặp']];
const phoBien = x=>PHO[x.w]||0, capKho = x=>x.w?CAP.findIndex(c=>phoBien(x)>=c[0])+1:0, xepKho = (L,soan)=>L.sort((a,b)=>capKho(a)-capKho(b)||(soan?a.stt-b.stt:phoBien(b)-phoBien(a)));
const KHOC = KHO.map(g=>({...g,L:xepKho(g.L.map(([w,m,en,vi,gi,,x],stt)=>{ const h=Object.hasOwn(KHOH,w)?KHOH[w]:null; return {id:wid(w),g:g.id,stt,pack:'k-'+g.id,w,m,en,vi,gi,...x,...(h?{khi:h[2],q:h[3],qv:h[4],...(h[0]?{p:'v'+h[0],ke:h[1]}:{}),...h[5]}:{})} }),g.id==='noi')}));
// nhóm có cảnh phim. Nhóm của một động từ gom luôn những cụm cùng động từ ở các nhóm việc, để mở "take" là thấy đủ mọi cụm đi với take
const KHOF = KHOP.map(g=>({...g,ic:'film',L:g.L.map(([w,m,p,ke,khi,q,qv,en,vi,x],stt)=>({id:wid(w),g:g.id,stt,pack:'k-'+g.id,w,m,en,vi,gi:dauCum(en,w),q,qv,p:'v'+p,ke,khi,...x}))}));
KHOF.forEach(g=>{ const cu=KHOC.flatMap(h=>h.L); g.L=xepKho([...g.L,...(g.loai?cu.filter(x=>g.cu?.includes(x.w)):cu.filter(x=>(g.dt||[g.w]).includes(goc(x.w.split(' ')[0]))))]) });
// trang cụm động từ gom cả những cụm động từ nằm ở các nhóm khác: take off, get on, look for…
{ const g=KHOF.find(x=>x.id==='cdt'); g.L=xepKho([...new Map([...g.L,...KHOF.filter(x=>!x.loai).flatMap(x=>x.L).filter(x=>x.c)].map(x=>[x.id,x])).values()]) }
// 96 mẫu câu theo tháng vốn có trong app: giữ nguyên mã thẻ cũ (c-…) để không ai phải học lại
const KHOT = THEMES.map((t,i)=>({id:'thang-'+t.id,ngan:`Tháng ${i+1}: ${t.vi}`,n:`Mẫu câu tháng ${i+1}: ${t.vi.toLowerCase()}`,ic:'cal',L:t.chunks.map(([vi,en],k)=>({id:`c-${t.id}-${k}`,g:'thang-'+t.id,pack:'t-'+t.id,w:'',m:'',en,vi,gi:''}))}));
const KHOA = [...new Map([...KHOF,...KHOC,...KHOT].flatMap(g=>g.L).map(x=>[x.id,x])).values()];
const KHOCAP = CAP.map(([,t],i)=>({id:'cap-'+(i+1),n:`Cấp ${i+1}: ${t.toLowerCase()}`,ic:'chart',cap:i+1,t,L:xepKho(KHOA.filter(x=>capKho(x)===i+1))}));
const NHOMK = [...KHOF,...KHOC,...KHOT,...KHOCAP], nhomKho = id=>NHOMK.find(g=>g.id===id), cumKho = id=>KHOA.find(x=>x.id===id), daGap = x=>!!DB.cards[x.id];
// tháng nào học nhóm nào trước
const KHO_THANG = {daily:['sang','nha'],hobby:['ban','mang'],family:['nha','ban'],food:['an','khach'],work:['viec','giay'],shop:['tien','an'],travel:['di','khach'],health:['khoe','sang'],story:['ban','di'],media:['mang','y'],plans:['y','viec'],opinion:['y','giay']};
// mỗi tuần một động từ đi trước, hết một vòng thì quay lại
const dongTuTuan = ()=>{ const G=KHOF.filter(g=>!g.loai), n=Math.abs(Math.floor(ddiff(YEAR0,TODAY)/7))%G.length; return [...G.slice(n),...G.slice(0,n)] };
// câu cửa miệng: hỏi, đáp, nhờ, kể, mỗi hôm một nhóm đi trước
const cauNay = ()=>{ const G=KHOF.filter(g=>g.loai==='cau'), n=Math.abs(ddiff(YEAR0,TODAY))%G.length; return [...G.slice(n),...G.slice(0,n)] };
// cụm mới cho buổi này, mỗi loại một cụm: đi với động từ của tuần, cụm động từ, câu cửa miệng, từ nối. Cấp 1 trước. Loại nào hết thì lấy thêm loại khác, rồi tới chủ đề của tháng và các nhóm còn lại
function khoMoi(n=KHO_MOI,nhom=''){
  const F=id=>nhomKho(id).L.filter(x=>!daGap(x)); if(nhom) return F(nhom).slice(0,n); const th=themeOf(TODAY).id, out=[], cap=L=>L.sort((a,b)=>capKho(a)-capKho(b));
  const add=(L,k=n)=>{ for(const x of L){ if(k<=0||out.length>=n) return; if(!out.includes(x)){ out.push(x); k-- } } };
  const co=L=>cap(L.filter(x=>x.p)), dv=co(dongTuTuan().flatMap(g=>F(g.id))), cd=co(F('cdt')), cu=co(cauNay().flatMap(g=>F(g.id))), no=F('noi').filter(x=>x.p); for(const L of [dv,cd,cu,no]) add(L,1); add(cap([...dv,...cd,...cu,...no])); add(cap(KHO_THANG[th].flatMap(F))); add(cap(KHOC.flatMap(g=>F(g.id)))); add(KHOT.flatMap(g=>F(g.id))); return out;
}
const khoSai = x=>x.x?`Đừng nói “${x.x}”: ${x.vs||'đó là dịch từng chữ từ tiếng Việt'}.`:'';
const khoGiu = x=>{ if(daGap(x)) return; if(x.w) keepWord({w:x.w,k:x.gi,m:x.m,en:x.en,vi:x.vi,src:'Kho cụm từ',note:[khoSai(x),x.n].filter(Boolean).join(' ')}); else mut('cards',x.id,c=>{ c.en=x.en; c.vi=x.vi; c.src='Kho cụm từ'; c.add=TODAY; c.box=0; c.due=dadd(TODAY,1) }); tell('sotu') };
const khoLine = ()=>{ const n=KHOA.filter(daGap).length; return n?`Đã học ${n}/${KHOA.length} cụm, còn ${KHOA.length-n} cụm mới`:`${KHOA.length} cụm hay dùng, xem người thật nói rồi dùng luôn` };
const khoNgan = ()=>{ const n=KHOA.filter(daGap).length; return n?`Đã học ${n}/${KHOA.length} cụm`:'Xem phim rồi dùng được ngay' };
const khoThe = (h='#kho',b='chuot',t='Kho cụm từ',d=khoLine())=>`<a class="card khot" href="${h}">${thuSVG(b)}<span class="tx1"><b>${t}</b><small>${d}</small></span>${ico('right')}</a>`;

// ---- câu có cụm được tô vàng, và cảnh phim có cụm đó ----
const choCum = x=>x.w?gapAt({en:x.en,w:x.w,k:x.gi}):[];
const cauKho = (en,at)=>en.split(/\s+/).map((w,i)=>`${at.includes(i)&&!at.includes(i-1)?'<mark>':''}<button type="button" class="w" data-pw="${esc(w)}">${esc(w)}</button>${at.includes(i)&&!at.includes(i+1)?'</mark>':''}`).join(' ');
// cảnh của một cụm: k tập phim, L cả khúc đối thoại, y câu có cụm đó, at chỗ của cụm trong câu. Phim được sửa mà câu không còn cụm này thì thôi, không hiện nhầm
const canhKho = x=>{ const [k,r]=(x.p||'').split('.'); if(!r) return null; const [i,j=i]=r.split('-').map(Number), L=cauThat(k).slice(i,j+1), p=cumTu(x.f||x.w); for(const y of L){ const at=khop(chiaTu(y.t),p); if(at) return {k,L,y,at} } return null };
const phimKho = x=>{ const c=canhKho(x); return c?{...c.y,at:c.at}:null };
// ảnh của một cụm: đúng lúc người ta nói câu đó (tools/anh-cum.js cắt sẵn)
// bốn cụm của hôm nay: đang học dở hay học xong rồi thì vẫn là bốn cụm đó
const khoHomNay = ()=>{ const cu=ls.get('kho'); return cu?.d===TODAY&&!cu.nhom&&cu.ids?.length?cu.ids.map(cumKho).filter(Boolean):khoMoi() };
const anhCum = x=>x.p?`<img src="${FILE1?WEB:''}video/cum/${x.id.slice(2)}.webp" alt="" loading="lazy" decoding="async" width="400" height="164">`:'';
const daDung = ()=>doc('prog','kho')||{}, lanDung = ()=>sum(Object.values(daDung().l||{}));
const dongKho = x=>`<li>${x.p?`<a class="kanh" href="#kho-hoc-${x.id}" tabindex="-1" aria-hidden="true">${anhCum(x)}</a>`:`<button type="button" class="ib" data-act="nghe1" data-id="${x.id}" aria-label="Nghe câu này">${ico('play')}</button>`}<a class="kchu" href="#kho-hoc-${x.id}"><b lang="en">${esc(x.w||x.en)}</b><small>${esc(x.w?x.m:x.vi)}</small>${x.w?`<small lang="en">${esc(x.en)}</small>`:''}</a>${daGap(x)?`<button type="button" class="lk okk" data-act="xem" data-id="${x.id}">${ico('check')} Trong sổ</button>`:`<a class="btn soft sm" href="#kho-hoc-${x.id}">Luyện</a>`}</li>`;
const ngheKho = b=>{ const x=cumKho(b.dataset.id); return talking&&nowSay?.text===x.en?hush():say(x.en,{pack:x.pack}) };
const khoNut = {nghe1:ngheKho,xem:b=>cardSheet(b.dataset.id)};
const khoDoi = x=>khoGiong(x.w||x.en); // [người hỏi, người đáp mẫu]
// câu vừa nói có dùng cụm này không. Mẫu câu theo tháng không có cụm riêng thì so với cả câu
const coCum = (x,t)=>x.w?khop(chiaTu(t),cumTu(x.w)):matchWords(x.en,t).pct>=60?[]:null;

// ---- một buổi: ôn thẻ cũ, xem và dùng từng cụm, đáp nhanh, chọn một cụm mang ra đời thực ----
// #kho-hoc: bốn cụm của hôm nay. #kho-hoc-<nhóm>: bốn cụm mới của nhóm đó. #kho-hoc-w-…: đúng một cụm.
const KHOBUOC = ['Xem','Nói theo','Dùng luôn'];
ROOMS['kho-hoc']={open(root,arg=''){
  const le=cumKho(arg), nhom=le?'':arg; if(arg&&!le&&!nhomKho(arg)) return lost(root);
  const cu=ls.get('kho'), dang=!le&&cu?.d===TODAY&&cu.nhom===nhom&&cu.ids?.length&&cu.phan?cu:null; // đang học dở trong ngày thì học tiếp đúng mấy cụm đó
  const ON=arg||dang?[]:dueCards().sort((a,b)=>a.due<b.due?-1:1).slice(0,7), N=le?[le]:dang?dang.ids.map(cumKho).filter(Boolean):khoMoi(KHO_MOI,nhom), G=nhomKho(nhom||le?.g);
  const P=[...(ON.length?['on']:[]),...(N.length?['cum']:[]),...(N.length>1?['nhanh']:[]),...(!le&&N.some(x=>x.khi)?['doi']:[])];
  const el=frame(root,{title:G?G.n:'Cụm từ hôm nay',sk:'noi',lead:N.length?'':'Ôn lại những thẻ đến hạn hôm nay.',back:cur.step?null:G?['#kho-nhom-'+G.id,G.n]:['#kho','Kho cụm từ']});
  if(!P.length){ if(cur.step) return void finish(el,{title:'Kho đã học hết',line:'Từ giờ chỉ cần ôn lại đúng hẹn.'}); el.innerHTML=`<p>Bạn đã học hết cụm ở đây. Các cụm này tự quay lại trong phần ôn.</p><div class="btns"><a class="btn big" href="#kho">Mở kho cụm từ</a></div>`; return }
  // khung phim nằm yên suốt buổi, chỉ thay chữ ở trên và ở dưới: iPhone chỉ cho khung nào đã được bấm phát một lần tự chạy tiếp
  el.innerHTML=`<div class="kd"></div><div class="kf" hidden>${phimBox('v1-1')}</div><div class="kb"></div>`; const D=$('.kd',el), F=$('.kf',el), B=$('.kb',el), P0=$('.phim',F), nen=document.createElement('span'); nen.className='pxn'; P0.prepend(nen);
  // k phần, i cụm hoặc thẻ thứ mấy, buoc 0 xem, 1 nói theo, 2 dùng luôn. pha: nghe máy đang hỏi, san chờ bạn, noi đang nghe bạn, xong có kết quả
  let k=dang?Math.max(0,P.indexOf(dang.phan)):0, i=dang?Math.min(dang.i||0,N.length-1):0, buoc=dang?.buoc||0, pha='', lan=0, ses=null, kq=null, t1=0, dong=0, hien=false, goi=false, go=earKind()==='type', xem=false, Q=[], open=false, res=null, busy=false; const nho=[], ro=[], cua={}, nhanh=[], urls=[];
  const song=()=>el.isConnected, phan=()=>P[k], x=()=>phan()==='nhanh'?Q[i].x:N[i], canh1=()=>canhKho(x());
  const nap=()=>{ if(phan()==='nhanh') Q=shuffle(N).map(x=>({x})) }, luu=()=>{ if(!le&&N.length&&phan()!=='on') ls.set('kho',{d:TODAY,nhom,ids:N.map(x=>x.id),phan:phan(),i:phan()==='cum'?i:0,buoc:phan()==='cum'?buoc:0}) };
  const im=()=>{ lan++; clearInterval(dong); silence(); canh.stop() }, len=()=>{ const y=el.getBoundingClientRect().top-72; if(y<0) scrollBy({top:y,behavior:still?'auto':'smooth'}) };
  const vach=()=>{ const n=ON.length?1:0, o=[...(n?[k>0?'tot':'nay']:[]),...N.map((_,j)=>phan()==='on'?'':phan()!=='cum'||j<i?'tot':j===i?'nay':''),...(P.includes('nhanh')?[phan()==='nhanh'?'nay':phan()==='doi'?'tot':'']:[])]; return o.length>1?`<ol class="pxc" aria-hidden="true">${o.map(c=>`<li class="${c}"></li>`).join('')}</ol>`:'' };
  const dau=()=>{ const p=phan(), y=N[i]; D.innerHTML=vach()+(p==='on'?`<p class="cnt">Ôn cũ, thẻ ${i+1} trong ${ON.length}</p>`:p==='nhanh'?`<h2 class="kh2">Đáp nhanh</h2><p class="tip">Nghe câu hỏi, bật ngay cụm vừa học. ${Q[i].lai?'Hỏi lại câu chưa ra.':`Câu ${i+1} trong ${N.length}.`}</p>${x().p?`<span class="kcanh">${anhCum(x())}</span>`:''}`:p==='cum'?`<ol class="rounds">${KHOBUOC.map((t,j)=>`<li class="${j<buoc?'done':j===buoc?'now':''}" ${j===buoc?'aria-current="step"':''}>${t}</li>`).join('')}</ol>${y.w?`<div class="kw"><div><div class="kwd"><h2 lang="en">${esc(y.w)}</h2><span class="kcap">Cấp ${capKho(y)}</span></div><p>${esc(y.m)}${ipaAll(y.w)?` <span class="ipa">/${esc(ipaAll(y.w))}/</span>`:''}</p></div><button type="button" class="ib" data-act="doc" aria-label="Nghe cụm này">${ico('play')}</button></div>`:''}`:'') };

  // ---- bước 1: xem cảnh. Cụm chưa có phim thì nghe hai người hỏi đáp
  const doiThoai=()=>{ const c=canh1(), y=x(), [h,d]=khoDoi(y); return c?c.L.map(l=>({...l,at:l===c.y?c.at:[]})):[...(y.q?[{t:y.q,vi:y.qv,v:h,at:[]}]:[]),{t:y.en,vi:y.vi,v:d,at:choCum(y)}] };
  const veXem=()=>{ const y=x(), L=doiThoai(), c=canh1(); B.innerHTML=`${c&&y.ke?`<p class="kke">${esc(y.ke)}</p>`:''}<ul class="kl">${L.map((l,j)=>`<li data-j="${j}" class="${l.at.length?'co':''}"><button type="button" class="ib" data-act="cau" data-j="${j}" aria-label="Nghe câu này">${ico('play')}</button><div>${l.who?`<small>${esc(l.who)}</small>`:''}<p class="en" lang="en">${cauKho(l.t,l.at)}</p>${l.vi?`<p class="vi">${esc(l.vi)}</p>`:''}</div></li>`).join('')}</ul>${y.x?`<p class="note">${esc(khoSai(y))}</p>`:''}${y.n?`<p class="tip">${esc(y.n)}</p>`:''}
    <div class="btns knut">${xem?`<button type="button" class="btn big" data-act="buoc">${ico('mic')}<span>Nói theo</span></button><button type="button" class="btn soft" data-act="phat">${ico('redo')}<span>${c?'Xem lại':'Nghe lại'}</span></button>`:`<button type="button" class="btn big" data-act="phat">${ico('play')}<span>${c?'Xem cảnh':'Nghe'}</span></button><button type="button" class="btn soft" data-act="buoc">${ico('mic')}<span>Nói theo</span></button>`}<button type="button" class="ib kcham" data-act="cham" aria-label="Xem chậm">${ico('slow')}</button></div>` };
  const sang=j=>$$('.kl li',B).forEach((e,n)=>e.classList.toggle('on',n===j));
  // phát cả khúc hoặc một câu. Mất mạng, chưa tải được phim thì vẫn nghe được tiếng của câu đó
  const phat=async({j=-1,rate=1}={})=>{ if(canh.on()||talking){ const c=pha==='phim'; im(); pha=''; if(c&&j<0) return } const L=doiThoai(), c=canh1(), S=j<0?L:[L[j]], n=++lan; pha='phim'; let ok=true;
    if(c){ ok=await canh.play(...khitCau(c.k,S[0].a,S.at(-1).b),{rate,tick:t=>{ let m=-1; L.forEach((l,z)=>{ if(t>=l.a-.08&&t<l.b+.2) m=z }); sang(m) }}); if(ok===null&&song()&&n===lan) toast('Chưa tải được phim. Xem lại mạng rồi bấm lần nữa.') }
    else for(const l of S){ sang(L.indexOf(l)); ok=await say(l.t,{v:l.v,pack:x().pack,rate:rate<1?.72:1}); if(!song()||n!==lan) return; if(!ok) break; await wait(350); if(!song()||n!==lan) return }
    if(!song()||n!==lan) return; pha=''; sang(-1); if(ok&&j<0&&!xem){ xem=true; if(phan()==='cum'&&!buoc) veXem() } };
  const datPhim=()=>{ const c=phan()==='cum'&&buoc<2?canh1():null; F.hidden=!c; if(!c) return canh.stop(); P0.style.setProperty('--h',CANH[c.k].c||.73); nen.innerHTML=anhCum(x()); canh.open(P0,c.k,hinhCho([c.y]),true); canh.toi(hinhCho([c.y])) };

  // ---- bước 2: nói theo đúng câu trong phim, nghe lại giọng mình cạnh giọng người thật
  const veNoi=()=>{ const c=canh1(), y=x(), t=c?c.y.t:y.en; B.innerHTML=`<div class="sb" data-live></div><div class="btns"><button type="button" class="btn line" data-act="buoc">${ico('next')}<span>Dùng luôn</span></button></div>`;
    sayBox($('.sb',B),t,{vi:c?c.y.vi:y.vi,pack:y.pack,...(c?{mau:()=>canh.play(...khitCau(c.k,c.y.a,c.y.b)),dung:()=>canh.stop()}:{v:khoDoi(y)[1]}),onScore:r=>{ ro[i]=Math.max(ro[i]||0,r.pct); $('[data-act=buoc]',B)?.classList.replace('line','big') }}) };

  // ---- bước 3 và phần đáp nhanh: có người hỏi, bạn trả lời bằng chuyện của mình, máy xem có dùng cụm đó không
  const giay=()=>(performance.now()-t1)/1000, bam=()=>{ clearInterval(dong); if(phan()==='nhanh') dong=setInterval(()=>{ const s=giay(), e=$('.pxs',B); if(e) e.textContent=num1(s)+' giây'; if(s>4&&!goi){ goi=true; const g=$('.pxg',B); if(g) g.hidden=false } },100) };
  const bong=(v,cls,h)=>`<li class="${cls}">${v?`<span class="bnf"${/bnn/.test(cls)?' data-live':''}>${voFace(v)}</span>`:''}<div class="bnb">${h}</div></li>`, cau=(en,vi,at=[])=>`<p class="en" lang="en">${cauKho(en,at)}</p><p class="vi">${esc(vi)}</p>`;
  const veDung=()=>{ const y=x(), [h,d]=khoDoi(y), lanh=phan()==='nhanh', sau=pha==='xong', chu=!lanh||sau||hien, w=y.w?`<b lang="en">${esc(y.w)}</b>`:'', cu=$('#kgo',B), chuCu=cu?.value||'', dangGo=!!cu&&document.activeElement===cu;
    B.innerHTML=`<ul class="bnl">${y.q?bong(h,'bnh'+(pha==='nghe'?' bnn':''),chu?cau(y.q,y.qv):`<p class="bng">${pha==='nghe'?'<span class="dots" role="img" aria-label="Đang hỏi"><i></i><i></i><i></i></span>':`${ico('ear')}<span>Tới bạn, trả lời đi</span>`}</p>`):bong(h,'bnh',`<small>Nói bằng tiếng Anh</small><p class="en">${esc(y.vi)}</p>`)}${sau&&kq.t?bong('','bnt',`<p lang="en">${markIn(kq.t,kq.at||[])}</p>`):''}${sau||hien&&!lanh?bong(d,'bna',`<small>Câu mẫu</small>${cau(y.en,y.vi,choCum(y))}`):''}</ul>
      ${sau?`<p class="pxk ${kq.at?lanh&&kq.s>PXNHANH?'vua':'tot':'vua'}" role="status">${ico(kq.at?'check':'redo')}<span>${kq.at?`${w?`Có dùng ${w}`:'Nói đúng rồi'}${lanh?`, sau ${num1(kq.s)} giây`:''}`:w?`Chưa có ${w}`:'Chưa giống câu mẫu'}</span></p>${kq.at||!w?'':`<p class="tip">Nói lại một lần, nhớ cho cụm này vào câu.</p>`}`
      :lanh?`<p class="pxs">${pha==='nghe'?'':'0,0 giây'}</p><p class="pxg" ${goi&&pha!=='nghe'?'':'hidden'}>${esc(y.w?y.m:y.vi)}. <span>Bắt đầu bằng</span> <b lang="en">${esc((y.w||y.en).split(' ')[0])}…</b></p>`
      :`<p class="kdan">${y.q?`Trả lời bằng chuyện của bạn${w?`, nhớ dùng ${w}`:''}.`:'Nói cả câu, đừng ghép từng từ.'}</p>`}
      ${sau?'':go?`<form class="kgo"><label class="vh" for="kgo">Câu trả lời của bạn</label><textarea class="tx" id="kgo" rows="2" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nói to, rồi gõ câu bạn vừa nói"></textarea><button class="btn big">${ico('check')}<span>Xong</span></button></form>`:'<p class="live" lang="en" aria-live="polite"></p>'}
      <div class="btns">${sau?`${kq.at||kq.n>1?`<button type="button" class="btn big" data-act="tiep">${ico('next')}<span>${chuTiep()}</span></button><button type="button" class="btn soft" data-act="noi2">${ico('mic')}<span>Nói lại</span></button>`:`<button type="button" class="btn big mic" data-act="noi2">${ico('mic')}<span>Nói lại</span></button><button type="button" class="btn soft" data-act="tiep">${ico('next')}<span>${chuTiep()}</span></button>`}`:go||pha==='nghe'?'':pha==='noi'?`<button type="button" class="btn big mic on" data-act="dung">${ico('stop')}<span>Đang nghe, bấm để dừng</span></button>`:`<button type="button" class="btn big mic" data-act="noi">${ico('mic')}<span>Bấm rồi trả lời</span></button>`}${!sau&&pha!=='nghe'&&pha!=='noi'&&y.q?`<button type="button" class="btn soft" data-act="hoi">${ico('redo')}<span>Nghe lại</span></button>`:''}</div>
      <p class="mini">${sau?`<button type="button" class="lk" data-act="mau">${ico('play')}Nghe câu mẫu</button>${kq.url?`<button type="button" class="lk" data-act="minh">${ico('play')}Nghe giọng tôi</button>`:''}${kq.t&&aiOn()&&!lanh?`<button type="button" class="lk" data-act="chua">${ico('check')}Nhờ thầy xem câu của tôi</button>`:''}`:pha==='nghe'||pha==='noi'?'':`${hien?'':`<button type="button" class="lk" data-act="hien">${ico('text')}${lanh?'Hiện chữ câu hỏi':'Xem câu mẫu'}</button>`}${earKind()==='type'?'':`<button type="button" class="lk" data-act="go">${ico(go?'mic':'pen')}${go?'Nói thay vì gõ':'Gõ thay vì nói'}</button>`}`}</p><div id="fx"></div>`;
    const o=$('#kgo',B); if(o&&cu){ o.value=chuCu; if(dangGo) o.focus({preventScroll:true}) } }; // đang gõ dở mà câu hỏi vừa đọc xong thì giữ nguyên chữ
  const chuTiep=()=>phan()==='nhanh'?i+1<Q.length||!kq.at&&!Q[i].lai?'Câu tiếp':'Xong phần này':i+1<N.length?'Cụm tiếp':N.length>1?'Sang đáp nhanh':'Xong';
  const hoi=async()=>{ im(); const n=lan, y=x(); kq=null; hien=goi=false; if(!y.q){ pha='san'; veDung(); t1=performance.now(); return bam() } pha='nghe'; veDung(); const ok=await say(y.q,{v:khoDoi(y)[0],pack:y.pack}); if(!song()||n!==lan) return; t1=performance.now(); pha='san';
    if(phan()==='nhanh'&&ok&&!go&&(!isIOS||earKind()==='gem')) return nghe(isIOS); veDung(); bam() };
  const nghe=async auto=>{ const n=++lan, pre=t1?giay():0; let s; hush(); pha='noi'; ses=hear({wait:9000,quiet:2200,max:30000,auto,onText:t=>{ const l=$('.live',B); if(l) l.textContent=t },onStart:f=>{ s=pre+f/1000; clearInterval(dong) }}); veDung(); bam();
    const r=await ses.done; if(!song()||n!==lan||r.code==='cancel') return; clearInterval(dong); if(r.code==='auto'){ pha='san'; veDung(); return bam() } if(r.code!=='ok'){ toast((EARMSG[r.code]||EARMSG.fail)()); if(/denied|nomic|lang|type/.test(r.code)) go=true; pha='san'; veDung(); return bam() } cham1(r.text,s??pre+r.first/1000,r.blob) };
  const cham1=(t,s,blob)=>{ const y=x(), at=coCum(y,t), url=blob?URL.createObjectURL(blob):'', truoc=kq?.n||0; if(url) urls.push(url); kq={t,at,s:Math.max(.2,Math.round(s*10)/10),url,n:truoc+1}; addWords(wordsOf(t).length);
    if(phan()==='nhanh'){ if(at) addPt('react',kq.s); if(!Q[i].lai) nhanh.push({x:y,at,s:kq.s}); if(at&&!Q[i].lai) dungSai(true) } else if(at){ cua[y.id]=t; dungSai(true) } pha='xong'; veDung(); $('.bnl',B).lastElementChild.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'}) };

  // ---- phần ôn: thẻ tới hạn, nhìn nghĩa nói cả câu rồi mới lật
  const veOn=()=>{ const c=ON[i]; B.innerHTML=`${theHTML(c,open,res)}<p class="live" id="lv"></p>${res?faultHTML(faults(res,2)):''}${open?`<div class="btns"><button type="button" class="btn soft" data-act="ngheThe">${ico('play')}<span>Nghe mẫu</span></button><button type="button" class="btn soft" data-act="mic">${ico('mic')}<span>Nói lại</span></button></div>${c.w?`<div class="fix cob">${theSau(c)}</div>`:''}<div class="btns"><button type="button" class="btn line" data-act="quen">Chưa nhớ</button><button type="button" class="btn big" data-act="nho">${ico('check')}<span>Nhớ rồi</span></button></div>`:`<div class="btns"><button type="button" class="btn big mic ${busy?'on':''}" data-act="mic">${ico(busy?'stop':'mic')}<span>${busy?'Đang nghe':'Nói câu này'}</span></button><button type="button" class="btn line" data-act="lat">Lật xem</button></div>`}` };
  const docThe=()=>{ const c=ON[i]; return say(c.en,{pack:cumKho(c.id)?.pack||''}) }, chamThe=ok=>{ nho.push(ok); gradeCard(ON[i].id,ok); im(); open=false; res=null; if(++i<ON.length) return ve(); sangPhan() };

  // ---- cuối buổi: chọn một cụm dùng ngay hôm nay
  const veDoi=()=>{ D.innerHTML=vach(); B.innerHTML=`<h2 class="kh2">Mang một cụm ra đời thực</h2><p class="kdan">Chọn một cụm cho hôm nay. Tới đúng lúc đó thì nói ra, nói với ai cũng được, nói một mình cũng được.</p><ul class="kdoi">${N.filter(y=>y.khi).map(y=>`<li><button type="button" data-act="chon" data-id="${y.id}">${y.p?`<span class="kanh">${anhCum(y)}</span>`:''}<span class="tx1"><b lang="en">${esc(y.w)}</b><small>Khi ${esc(y.khi)}</small></span>${ico('right')}</button></li>`).join('')}</ul><p class="mini"><button type="button" class="lk" data-act="het">Để hôm khác</button></p>` };

  const ve=()=>{ const p=phan(); dau(); datPhim(); if(p==='on') veOn(); else if(p==='doi') veDoi(); else if(p==='nhanh'||buoc===2) hoi(); else if(buoc===1) veNoi(); else { pha=''; veXem() } luu() };
  const vaoBuoc=b=>{ im(); buoc=b; pha=''; kq=null; ve(); len(); if(!b&&navigator.userActivation?.hasBeenActive!==false) phat() };
  const sangPhan=()=>{ im(); k++; i=0; buoc=0; xem=false; kq=null; if(k>=P.length) return dong1(); nap(); if(phan()==='cum') return vaoBuoc(0); ve(); len() };
  const giu=y=>{ khoGiu(y); if(cua[y.id]) mut('cards',y.id,c=>{ c.cau=cua[y.id]; c.used=(c.used||0)+1; c.usedAt=TODAY }) };
  const tiep=()=>{ im(); if(phan()==='nhanh'){ if(!kq?.at&&!Q[i].lai) Q.push({x:Q[i].x,lai:true}); kq=null; if(++i<Q.length) return ve(); return sangPhan() } giu(N[i]); xem=false; if(++i<N.length) return vaoBuoc(0); sangPhan() };
  const dong1=()=>{ canh.close(); if(cur.step) lockPlan(); N.forEach(khoGiu); if(!le) ls.set('kho',null); const n=nhanh.filter(a=>a.at), dungN=N.filter(y=>cua[y.id]).length, S=n.map(a=>a.s), c=daDung(), nay=c.d===TODAY?cumKho(c.id):null, sau=le?G.L.find(y=>!daGap(y)):null;
    finish(el,{diem:N.length?Math.round((dungN+n.length)/(N.length+nhanh.length||1)*100):avg(nho.map(o=>o?100:0)),title:N.length?dungN?`Dùng được ${dungN}/${N.length} cụm`:`Xem xong ${N.length} cụm`:`Nhớ ${sum(nho.map(Number))}/${nho.length} thẻ`,line:esc([nho.length&&N.length?`Ôn nhớ ${sum(nho.map(Number))}/${nho.length} thẻ cũ.`:'',S.length?`Đáp nhanh ${n.length}/${nhanh.length} câu, trung bình ${num1(avg(S))} giây.`:'','Mai thầy hỏi lại.'].filter(Boolean).join(' ')),
      extra:N.length?`${nay&&N.includes(nay)?khoMang():''}<ul class="phr kcua">${N.map(y=>`<li><span><b lang="en">${esc(y.w||y.en)}</b><small>${esc(y.w?y.m:y.vi)}</small>${cua[y.id]?`<small lang="en">Câu của bạn: ${markIn(cua[y.id],coCum(y,cua[y.id])||[])}</small>`:''}</span></li>`).join('')}</ul><div class="btns">${sau?`<a class="btn big" href="#kho-hoc-${sau.id}">${ico('next')}<span lang="en">${esc(sau.w||'Câu tiếp')}</span></a>`:''}${N.some(y=>y.w)?`<button type="button" class="btn soft" data-act="bara">${ico('chat')}<span>Nói chuyện với Bara bằng ${N.length>1?'mấy cụm này':'cụm này'}</span></button>`:''}<a class="btn line" href="#kho">Mở kho cụm từ</a></div>`:''}) };
  acts(root,{phat:()=>phat(),cham:()=>{ im(); pha=''; phat({rate:.72}) },cau:b=>{ im(); pha=''; phat({j:+b.dataset.j}) },buoc:()=>vaoBuoc(buoc+1),doc:()=>{ canh.stop(); return talking?hush():say(docw(x().w),{pack:x().pack}) },
    noi:()=>nghe(false),dung:()=>ses?.stop(),hoi:()=>hoi(),noi2:()=>{ if(!go) return nghe(false); pha='san'; veDung(); $('#kgo',B)?.focus() },hien:()=>{ hien=true; veDung(); bam() },go:()=>{ go=!go; veDung(); bam(); $('#kgo',B)?.focus() },tiep,mau:()=>say(x().en,{v:khoDoi(x())[1],pack:x().pack}),minh:()=>playUrl(kq.url),
    chua:async b=>{ const y=x(); b.disabled=true; await teach($('#fx',B),{kind:'say',topic:y.w?`Answering "${y.q}" with something true about the learner, using the phrase "${docw(y.w)}" (${y.m})`:'One true sentence about the learner',text:kq.t,src:'kho cụm từ'}); if(b.isConnected) b.disabled=false },
    ngheThe:docThe,nho:()=>chamThe(true),quen:()=>chamThe(false),lat:()=>{ open=true; veOn(); docThe() },
    mic:async()=>{ if(busy) return ses?.stop(); if(earKind()==='type'){ open=true; veOn(); return docThe() } const c=ON[i], n=lan; busy=true; res=null; ses=hear({ref:c.en,line:true,onText:t=>{ const l=$('#lv',B); if(l) l.textContent=t }}); if(!open) veOn(); const r=await ses.done; busy=false; if(!song()||n!==lan||r.code==='cancel') return; if(r.code!=='ok'){ veOn(); return toast((EARMSG[r.code]||EARMSG.fail)()) } res=matchWords(c.en,r.text); noteWords(res); addPt('say',res.pct); addWords(res.ok); open=true; veOn() },
    chon:b=>{ mut('prog','kho',m=>{ m.d=TODAY; m.id=b.dataset.id }); dong1() },het:()=>dong1(),dung1:khoDung,bara:()=>{ cur.words=N.filter(y=>y.w).map(y=>DB.cards[y.id]).filter(Boolean); location.hash='#chat-free' }});
  el.addEventListener('submit',e=>{ if(!e.target.matches('.kgo')) return; e.preventDefault(); e.stopPropagation(); const t=$('#kgo',B).value.trim(); if(!wordsOf(t).length) return toast('Nói to rồi gõ lại câu đó nhé.'); clearInterval(dong); cham1(t,giay()) });
  el.addEventListener('click',e=>{ const b=e.target.closest('[data-pw],.w[data-w]'); if(!b||b.closest('.saybox')) return; if(pha==='noi'){ ear.cur?.cancel(); lan++; pha='san'; veDung() } const w=b.dataset.w!==undefined?res?.words[b.dataset.w]:null; canh.stop(); wordSheet(w?w.w:b.dataset.pw,w?.h||b.dataset.h||'',w?.st||'') });
  nap(); if(phan()==='cum') vaoBuoc(buoc); else ve(); if(dang) toast('Học tiếp từ chỗ đang dở.'); return ()=>{ lan++; clearInterval(dong); ear.cur?.cancel(); hush(); canh.close(); urls.forEach(u=>URL.revokeObjectURL(u)) };
}};

// ---- cụm mang ra đời thực trong ngày: thẻ ở trang Hôm nay, trang kho và cuối buổi ----
// DB.prog.kho = {d ngày chọn, id cụm, ok ngày đã dùng, l:{mã thẻ: số lần dùng ngoài đời}}
const khoMang = ()=>{ const m=daDung(), x=m.d===TODAY?cumKho(m.id):null; if(!x) return ''; const roi=m.ok===TODAY; return `<section class="card kmang" data-mang>${x.p?`<span class="kanh">${anhCum(x)}</span>`:''}<div><p class="meta">Cụm mang theo hôm nay</p><h2 lang="en">${esc(x.w)}</h2><p>Khi ${esc(x.khi)}.</p></div>${roi?`<p class="pxk tot">${ico('check')}<span>Đã dùng ngoài đời, ${m.l?.[x.id]||1} lần</span></p>`:`<button type="button" class="btn" data-act="dung1">${ico('check')}<span>Tôi vừa dùng rồi</span></button>`}</section>` };
function khoDung(){ const m=daDung(); mut('prog','kho',o=>{ o.ok=TODAY; (o.l??={})[m.id]=(o.l[m.id]||0)+1 }); khoGiu(cumKho(m.id)); mut('cards',m.id,c=>{ c.used=(c.used||0)+1; c.usedAt=TODAY }); dungSai(true); toast('Tuyệt! Dùng thật một lần nhớ hơn đọc mười lần.'); $$('[data-mang]').forEach(e=>e.outerHTML=khoMang()) }

// ---- một nhóm: xem hình là nhớ cảnh, bấm vào là luyện đúng cụm đó ----
const theCum = x=>`<li class="cd ${daGap(x)?'done':''}"><a href="#kho-hoc-${x.id}"><span class="im kim">${anhCum(x)}${daGap(x)?`<u>${ico('check')}</u>`:''}</span><b lang="en">${esc(x.w)}</b><p>${esc(x.m)}</p></a></li>`;
ROOMS['kho-nhom']={open(root,id){
  const G=nhomKho(id); if(!G) return lost(root); const co=G.L.some(x=>x.p), C=CAP.map(([,t],i)=>[i+1,t,G.L.filter(x=>capKho(x)===i+1)]).filter(x=>x[2].length), el=frame(root,{title:G.n,sk:'noi',lead:co?`${G.L.length} cụm. Bấm vào cảnh nào là luyện luôn cụm đó.`:`${G.L.length} câu. Bấm câu nào là luyện luôn câu đó.`,back:['#kho','Kho cụm từ']});
  const khoi=L=>{ const co=L.filter(x=>x.p), kh=L.filter(x=>!x.p); return `${co.length?`<ul class="grid hai">${co.map(theCum).join('')}</ul>`:''}${kh.length?`<div class="card"><ul class="phr khol">${kh.map(dongKho).join('')}</ul></div>`:''}` };
  const draw=()=>{ const n=G.L.filter(x=>!daGap(x)).length; el.innerHTML=`${n?`<div class="btns ktop"><a class="btn big" href="#kho-hoc-${id}">${ico('play')}<span>Học ${Math.min(KHO_MOI,n)} cụm tiếp theo</span></a>${n<G.L.length?`<span class="cnt">Đã học ${G.L.length-n}/${G.L.length}</span>`:''}</div>`:`<p class="lead2">Bạn đã học hết nhóm này. Bấm vào cụm nào để luyện lại.</p>`}${C.length>1?C.map(([c,t,L])=>`<section class="kcs"><h2><span class="kcap">Cấp ${c}</span> ${t}</h2>${khoi(L)}</section>`).join(''):khoi(G.L)}` };
  acts(root,khoNut); draw();
}};

// ---- trang Kho cụm từ ----
const KHOANH = {sang:'bed',nha:'house',an:'noodles',viec:'desk',tien:'market',di:'plane',khoe:'shoes',ban:'cups',mang:'phone',y:'signs',khach:'welcome',giay:'meeting',noi:'train'};
const anhKho = id=>{ const t=id.slice(6); return photo(KHOANH[id]||THPIC[t][{work:2,shop:1,health:1}[t]||0]) };
// ô của một động từ: một cảnh phim, chữ to nằm trên hình
const KHOBIA = {take:'take a break',get:'get coffee',have:'have friends over',make:'make it work',do:'do the shopping',go:'go get',come:'come to the right place',look:'look out',gtp:'give … a tip',cdt:'run away',hoi:"how's it going",dap:'me too',nho:'excuse me',ke:'wish me luck',noi:'for example','cap-1':'sound good','cap-2':'guess what','cap-3':'get dinner'};
const theDongTu = g=>{ const n=g.L.filter(daGap).length, t=g.cap?`Cấp ${g.cap}`:g.nhan||g.w||'từ nối', x=cumKho(wid(KHOBIA[g.id]||''))||g.L.find(y=>y.p); return `<li class="cd kdt ${n===g.L.length?'done':''}"><a href="#kho-nhom-${g.id}"><span class="im kim">${anhCum(x)}<strong class="kvt${t.length>8?' dai':''}" lang="${g.w||g.dt?'en':'vi'}">${esc(t).replace(/ (\S+)$/,'\u00a0$1')}</strong></span><b>${g.cap?g.t:`${g.L.length} cụm`}</b><span class="ft">${g.cap?`${n}/${g.L.length} cụm`:n?`Đã học ${n}`:''}</span></a></li>` };
VIEWS.kho={open(root){
  let q=''; const chu=t=>khongDau(t).replace(/[^a-z0-9' ]/g,' ');
  const tim=()=>{ const k=chu(q).trim(); if(k.length<2) return ''; const L=KHOA.filter(x=>chu([x.w,x.m,x.en,x.vi].join(' ')).includes(k)).slice(0,20); return L.length?`<div class="card"><ul class="phr khol">${L.map(dongKho).join('')}</ul></div>`:'<p class="tip">Kho chưa có cụm này. Gõ thử ở <a href="#so-tu">Sổ từ vựng</a>, ở đó tìm được nhiều từ hơn.</p>' };
  const the=g=>{ const n=g.L.filter(daGap).length, het=n===g.L.length; return `<li class="cd ${het?'done':''}"><a href="#kho-nhom-${g.id}"><span class="im">${anhKho(g.id)}${het?`<u>${ico('check')}</u>`:''}</span><b>${esc((g.ngan||g.n).replace(/^Tháng \d+: /,''))}</b><span class="ft">${g.ngan?`Tháng ${g.ngan.match(/\d+/)[0]}, `:''}${n?`đã học ${n}/${g.L.length}`:`${g.L.length} câu`}</span></a></li>` };
  const nay=()=>{ const cu=ls.get('kho'), L=khoHomNay(), x=L.find(y=>y.p)||L[0]; if(!x) return ''; return `<section class="card bnay knay"><a class="im" href="#kho-hoc" aria-label="Bắt đầu ${L.length} cụm hôm nay">${anhCum(x)||photo('welcome')}<span class="nut">${ico('play')}</span></a><div><p class="meta">${L.length} cụm hôm nay</p><ul class="kten">${L.map(y=>`<li><b lang="en">${esc(y.w||y.en)}</b> ${esc(y.w?y.m:'')}</li>`).join('')}</ul><a class="btn big" href="#kho-hoc">${ico('play')}<span>${cu?.d===TODAY&&!cu.nhom&&cu.phan?'Học tiếp':'Xem rồi dùng luôn'}</span></a></div></section>` };
  const draw=()=>{ const n=KHOA.filter(daGap).length, due=dueCards().length, d=lanDung(), th=KHO_THANG[themeOf(TODAY).id], hop=g=>th.includes(g.id)?0:1, L=KHOC.filter(g=>g.id!=='noi').sort((a,b)=>hop(a)-hop(b)), t0=KHOT.findIndex(g=>g.id==='thang-'+themeOf(TODAY).id), thang=[...KHOT.slice(t0),...KHOT.slice(0,t0)];
    root.innerHTML=`${dauTrang('Kho cụm từ',{anh:'garden',vt:'50% 55%',mau:'#0d7a49',cls:'dai',tem:temSVG('chuot',{chu:'Cất nè~',mau:'#c24a08'}),duoi:`<p class="lead">Không học thuộc danh sách. Xem người thật nói, nói theo, rồi dùng ngay cho chuyện của bạn.</p><dl class="nums"><div><dt>Đã học</dt><dd>${n}/${KHOA.length}</dd></div><div><dt>Dùng ngoài đời</dt><dd>${d} lần</dd></div></dl>${due?`<div class="btns"><a class="btn soft" href="#cum-tu-so">${ico('mic')}<span>Ôn ${Math.min(due,12)} thẻ đến hạn</span></a></div>`:''}`})}
    <div class="wide sec">${khoMang()}${nay()}
    <section class="row1"><h2 class="sh">Theo độ phổ biến</h2><p class="shs">Đếm từ lời nói thật trong phim và chuyện hằng ngày. Học cấp 1 trước thì ra đời gặp lại nhiều nhất.</p><ul class="grid ba">${KHOCAP.map(theDongTu).join('')}</ul></section>
    <section class="row1"><h2 class="sh">Đi với từ nào</h2><p class="shs">Mở một từ là thấy mọi cụm đi với nó, cụm hay gặp đứng trước.</p><ul class="grid ba">${KHOF.filter(g=>!g.loai).map(theDongTu).join('')}</ul></section>
    <section class="row1"><h2 class="sh">Câu nói liền một hơi</h2><p class="shs">Thuộc cả câu, khỏi ghép từng từ. Mỗi câu nằm trong một cảnh người thật nói.</p><ul class="grid ba">${[...KHOF.filter(g=>g.loai==='cau'),nhomKho('noi'),nhomKho('cdt')].map(theDongTu).join('')}</ul></section>
    <section class="row1"><h2 class="sh">Tìm trong kho</h2><label class="vh" for="tk">Tìm cụm từ</label><input id="tk" class="tx" type="search" autocomplete="off" placeholder="Tính tiền, bật đèn, take…" value="${esc(q)}"><div id="kq">${tim()}</div></section>
    ${rail('Theo việc trong ngày','',L.map(the))}
    ${rail('Mẫu câu theo tháng','',thang.map(the))}
    ${khoThe('#so-tu','vit','Sổ từ vựng',soLine())}</div>` };
  root.oninput=e=>{ if(e.target.id==='tk'){ q=e.target.value; $('#kq',root).innerHTML=tim() } };
  acts(root,{...khoNut,dung1:khoDung}); draw(); return {redraw:()=>{ if(document.activeElement?.id!=='tk') draw() }};
}};

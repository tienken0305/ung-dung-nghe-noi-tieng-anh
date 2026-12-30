// Kho cụm từ: trang kho, buổi học cụm mới, danh sách một nhóm. Nội dung nằm ở cum.js.
// Học cả cụm nằm sẵn trong câu, không học từ lẻ: gặp cụm trong câu, chọn từ đi với nhau, nói cả câu, rồi nói một câu thật của mình.
// Học xong thì cụm thành một thẻ trong sổ từ vựng (sotu.js), nên phần ôn, trang sổ và lúc trò chuyện với Claude dùng lại được ngay.
// Mỗi cụm trong KHOA: id mã thẻ, g nhóm, w cụm, m nghĩa, en câu, vi nghĩa câu, gi từ giấu khi hỏi, op hai từ sai, x cách nói sai, vs vì sao, p câu trong phim
const KHO_MOI = 4; // số cụm mới mỗi buổi
const KHOC = KHO.map(g=>({...g,L:g.L.map(([w,m,en,vi,gi,op,x])=>({id:wid(w),g:g.id,pack:'k-'+g.id,w,m,en,vi,gi,op,...x}))}));
// 96 mẫu câu theo tháng vốn có trong app: giữ nguyên mã thẻ cũ (c-…) để không ai phải học lại
const KHOT = THEMES.map((t,i)=>({id:'thang-'+t.id,ngan:`Tháng ${i+1}: ${t.vi}`,n:`Mẫu câu tháng ${i+1}: ${t.vi.toLowerCase()}`,ic:'cal',L:t.chunks.map(([vi,en],k)=>({id:`c-${t.id}-${k}`,g:'thang-'+t.id,pack:'t-'+t.id,w:'',m:'',en,vi,gi:''}))}));
const NHOMK = [...KHOC,...KHOT], KHOA = NHOMK.flatMap(g=>g.L), nhomKho = id=>NHOMK.find(g=>g.id===id), cumKho = id=>KHOA.find(x=>x.id===id), daGap = x=>!!DB.cards[x.id];
// tháng nào học nhóm nào trước
const KHO_THANG = {daily:['sang','nha'],hobby:['ban','mang'],family:['nha','ban'],food:['an','khach'],work:['viec','giay'],shop:['tien','an'],travel:['di','khach'],health:['khoe','sang'],story:['ban','di'],media:['mang','y'],plans:['y','viec'],opinion:['y','giay']};
// cụm mới cho buổi này: một từ nối, một mẫu câu của tháng, còn lại theo chủ đề tháng rồi tới các nhóm khác
function khoMoi(n=KHO_MOI,nhom=''){
  const F=id=>nhomKho(id).L.filter(x=>!daGap(x)); if(nhom) return F(nhom).slice(0,n); const th=themeOf(TODAY).id, out=[];
  const add=(L,k=n)=>{ for(const x of L){ if(k<=0||out.length>=n) return; if(!out.includes(x)){ out.push(x); k-- } } };
  add(F('noi'),1); add(F('thang-'+th),1); add(KHO_THANG[th].flatMap(F)); add(KHOC.filter(g=>g.id!=='noi').flatMap(g=>F(g.id))); add(F('noi')); add(KHOT.flatMap(g=>F(g.id))); return out;
}
const khoSai = x=>x.x?`Đừng nói “${x.x}”: ${x.vs||'đó là dịch từng chữ từ tiếng Việt'}.`:'';
const khoGiu = x=>{ if(daGap(x)) return; if(x.w) keepWord({w:x.w,k:x.gi,m:x.m,en:x.en,vi:x.vi,src:'Kho cụm từ',note:khoSai(x)}); else mut('cards',x.id,c=>{ c.en=x.en; c.vi=x.vi; c.src='Kho cụm từ'; c.add=TODAY; c.box=0; c.due=dadd(TODAY,1) }); tell('sotu') };
const khoLine = ()=>{ const n=KHOA.filter(daGap).length; return n?`Đã học ${n}/${KHOA.length} câu, còn ${KHOA.length-n} câu mới`:`${KHOA.length} câu hay dùng, xếp theo ${KHO.length} nhóm việc` };
const khoThe = (h='#kho',b='chuot',t='Kho cụm từ',d=khoLine())=>`<a class="card khot" href="${h}">${thuSVG(b)}<span class="tx1"><b>${t}</b><small>${d}</small></span>${ico('right')}</a>`;

// ---- câu có cụm được tô vàng, và câu có chỗ trống ----
const choCum = x=>x.w?gapAt({en:x.en,w:x.w,k:x.gi}):[];
const cauKho = (en,at)=>en.split(/\s+/).map((w,i)=>`${at.includes(i)&&!at.includes(i-1)?'<mark>':''}<button type="button" class="w" data-pw="${esc(w)}">${esc(w)}</button>${at.includes(i)&&!at.includes(i+1)?'</mark>':''}`).join(' ');
const cauTrong = x=>{ const W=x.en.split(/\s+/), K=x.gi.toLowerCase().split(' '), tran=w=>(w||'').toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g,''), s=W.findIndex((_,i)=>K.every((k,j)=>tran(W[i+j])===k)), e=s+K.length-1; return W.map((w,i)=>i<s||i>e?esc(w):i===s?'<span class="ho" role="img" aria-label="chỗ trống"></span>'+esc(W[e].match(/[^a-z]*$/i)[0]):'').filter(Boolean).join(' ') };
// câu người thật nói đúng cụm này trong phim; phim được sửa mà câu không còn cụm đó thì thôi, không hiện nhầm
const phimKho = x=>{ const [k,i]=(x.p||'').split('.'), y=x.p&&cauThat(k)[i], at=y&&khop(chiaTu(y.t),cumTu(x.w)); return at?{...y,at}:null };
const dongKho = (x,nut=true)=>`<li>${nut?`<button type="button" class="ib" data-act="nghe1" data-id="${x.id}" aria-label="Nghe câu này">${ico('play')}</button>`:''}<span><b lang="en">${esc(x.w||x.en)}</b><small>${esc(x.w?x.m:x.vi)}</small>${x.w?`<small lang="en">${esc(x.en)}</small>`:''}</span>${!nut?`<button type="button" class="ib" data-act="nghe1" data-id="${x.id}" aria-label="Nghe câu này">${ico('play')}</button>`:daGap(x)?`<button type="button" class="lk okk" data-act="xem" data-id="${x.id}">${ico('check')} Trong sổ</button>`:`<button type="button" class="btn soft sm" data-act="luu" data-id="${x.id}">${ico('plus')}<span>Lưu</span></button>`}</li>`;
const ngheKho = b=>{ const x=cumKho(b.dataset.id); return talking&&nowSay?.text===x.en?hush():say(x.en,{pack:x.pack}) };

// ---- một buổi: ôn cũ, gặp, chọn, nói, câu của bạn ----
ROOMS['kho-hoc']={open(root,nhom=''){
  if(nhom&&!nhomKho(nhom)) return lost(root); const cu=ls.get('kho'), dang=cu?.d===TODAY&&cu.nhom===nhom&&cu.part?cu:null; // đang học dở trong ngày thì học tiếp đúng mấy cụm đó
  const on=nhom||dang?[]:dueCards().sort((a,b)=>a.due<b.due?-1:1).slice(0,7), N=dang?dang.ids.map(cumKho).filter(Boolean):khoMoi(KHO_MOI,nhom), TEN={on:'Ôn cũ',gap:'Gặp',chon:'Chọn',noi:'Nói',cau:'Câu của bạn'}, P=[...(on.length?['on']:[]),...(N.length?['gap','chon','noi','cau']:[])];
  const el=frame(root,{title:nhom?nhomKho(nhom).n:'Học cụm từ mới',sk:'noi',lead:N.length?`${on.length?`Ôn ${on.length} thẻ cũ, rồi gặp `:''}${N.length} cụm mới, cụm nào cũng nằm trong một câu thật.`:'Ôn lại những thẻ đến hạn hôm nay.',back:cur.step?null:['#kho','Kho cụm từ']});
  if(!P.length){ if(cur.step) return void finish(el,{title:'Kho đã học hết',line:'Từ giờ chỉ cần ôn lại đúng hẹn.'}); el.innerHTML=`<p>Bạn đã học hết cụm ở đây. Các cụm này tự quay lại trong phần ôn.</p><div class="btns"><a class="btn big" href="#kho">Mở kho cụm từ</a></div>`; return }
  let k=dang?Math.max(0,P.indexOf(dang.part)):0, i=0, Q=[], open=false, pick=null, res=null, busy=false, ses=null, said=false, own='', chon=0; const dung=[], ro=[], nho=[], phan=()=>P[k];
  const nap=()=>{ i=0; open=false; pick=null; res=null; said=false; const p=phan(); Q=p==='on'?on:p==='gap'?N:p==='chon'?shuffle(N).map(x=>({x,o:shuffle(x.gi?[x.gi,...x.op]:[x.en,...shuffle(nhomKho(x.g).L.filter(y=>y!==x).map(y=>y.en)).slice(0,2)])})):p==='noi'?shuffle(N):[0]; if(p!=='on') ls.set('kho',{d:TODAY,nhom,ids:N.map(x=>x.id),part:p}) };
  const dau=()=>`<ol class="rounds">${P.map((p,j)=>`<li class="${j<k?'done':j===k?'now':''}" ${j===k?'aria-current="step"':''}>${TEN[p]}</li>`).join('')}</ol>${phan()==='cau'?'':`<p class="cnt">${phan()==='chon'&&Q[i].lai?'Chọn lại cụm vừa sai':`${phan()==='on'?'Thẻ':'Cụm'} ${i+1} trong ${phan()==='chon'?N.length:Q.length}`}</p>`}`;
  const VE={
    on(){ const c=Q[i]; return `${theHTML(c,open,res)}<p class="live" id="lv"></p>${res?faultHTML(faults(res,2)):''}${open?`<div class="btns"><button type="button" class="btn soft" data-act="nghe">${ico('play')}<span>Nghe mẫu</span></button><button type="button" class="btn soft" data-act="mic">${ico('mic')}<span>Nói lại</span></button></div>${c.w?`<div class="fix cob">${theSau(c)}</div>`:''}<div class="btns"><button type="button" class="btn line" data-act="quen">Chưa nhớ</button><button type="button" class="btn big" data-act="nho">${ico('check')}<span>Nhớ rồi</span></button></div>`:`<div class="btns"><button type="button" class="btn big mic ${busy?'on':''}" data-act="mic">${ico(busy?'stop':'mic')}<span>${busy?'Đang nghe':'Nói câu này'}</span></button><button type="button" class="btn line" data-act="lat">Lật xem</button></div>`}` },
    gap(){ const x=Q[i], y=open?phimKho(x):null, ip=x.w?ipaAll(x.w):''; return `<div class="sb"><p class="en" lang="en">${cauKho(x.en,choCum(x))}</p>${open?`<p class="vi">${esc(x.vi)}</p>`:''}<div class="pair"><button type="button" class="btn soft" data-act="nghe">${ico('play')}<span>Nghe</span></button><button type="button" class="btn soft" data-act="cham">${ico('slow')}<span>Nghe chậm</span></button></div></div>
      ${open?`${x.w?`<div class="knghia"><p><b lang="en">${esc(x.w)}</b>${ip?` <span class="ipa">/${esc(ip)}/</span>`:''}</p><p class="mean">${esc(x.m)}</p></div>`:''}${x.x?`<p class="note">${esc(khoSai(x))}</p>`:''}${y?`<div class="fix kphim"><h3>Người thật nói trong phim</h3>${phimBox(y.key,'nho')}<p class="en" lang="en">${cauKho(y.t,y.at)}</p><p class="vi">${esc(y.vi)}</p></div>`:''}<p class="tip">Đọc to cả câu một lần rồi hãy sang cụm sau.</p>`:`<p class="lead2">${x.w?'Đoán xem cụm tô vàng nghĩa là gì.':'Đoán xem cả câu nghĩa là gì.'}</p>`}
      <div class="btns"><button type="button" class="btn big" data-act="${open?'tiep':'mo'}">${ico(open?'next':'eye')}<span>${open?i+1<Q.length?'Cụm tiếp':'Sang phần chọn':'Xem nghĩa'}</span></button></div>` },
    chon(){ const {x,o}=Q[i], r=x.gi||x.en, xong=pick!==null, ok=xong&&o[pick]===r, dai=!x.gi||o.some(t=>t.length>14); return `<p class="lead2">${esc(x.vi)}</p>${x.gi?`<p class="en" lang="en">${xong?cauKho(x.en,choCum(x)):cauTrong(x)}</p>`:''}<div class="opts ${dai?'dai':o.length===3&&o.every(t=>t.length<10)?'ba3':''}">${o.map((t,j)=>`<button type="button" class="opt ${!xong?'':t===r?'right':j===pick?'wrong':''}" data-act="pick" data-k="${j}" ${xong?'disabled':''}><b lang="en">${esc(t)}</b></button>`).join('')}</div>
      ${xong?`<p class="verdict" role="status">${ok?'<b>Đúng.</b>':'<b>Chưa đúng.</b>'}${x.w?` <span lang="en">${esc(x.w)}</span>: ${esc(x.m)}.`:''}</p>${ok||!x.x?'':`<p class="note">${esc(khoSai(x))}</p>`}<div class="btns"><button type="button" class="btn big" data-act="tiep">${ico('next')}<span>${i+1<Q.length?'Cụm tiếp':'Sang phần nói'}</span></button><button type="button" class="btn soft" data-act="nghe">${ico('play')}<span>Nghe cả câu</span></button></div>`:''}` },
    noi(){ return `<p class="lead2">Nói cả câu này bằng tiếng Anh, đừng ghép từng từ.</p><div class="sb" data-live></div><div class="btns"><button type="button" class="btn ${said?'big':'line'}" data-act="tiep">${ico('next')}<span>${i+1<Q.length?'Cụm tiếp':'Tiếp tục'}</span></button></div>` },
    cau(){ const L=N.filter(x=>x.w), x=L[chon]||L[0]; return `<h2>Giờ nói một câu thật về bạn</h2><p class="tip">Chọn một cụm vừa học, rồi nói một câu đúng với đời bạn. Câu của mình thì nhớ lâu nhất.</p><div class="seg" role="group" aria-label="Chọn cụm">${L.map((y,j)=>`<button type="button" data-act="cum" data-k="${j}" aria-pressed="${y===x}" lang="en">${esc(y.w)}</button>`).join('')}</div><p class="tip">Mẫu: <b lang="en">${esc(x.en)}</b></p>
      <div class="btns"><button type="button" class="btn big mic ${busy?'on':''}" data-act="talk">${ico(busy?'stop':'mic')}<span>${busy?'Đang nghe, bấm để dừng':own?'Nói lại':'Nói câu của tôi'}</span></button></div><label class="lb">Máy nghe được, sửa lại nếu cần:<textarea class="tx" id="own" rows="2" lang="en" autocomplete="off" spellcheck="false" placeholder="Hoặc gõ câu của bạn">${esc(own)}</textarea></label>
      <div class="btns"><button type="button" class="btn soft" data-act="chua">${ico('check')}<span>Nhờ thầy xem</span></button><button type="button" class="btn ${own?'big':'line'}" data-act="het">${own?'Xong':'Để hôm khác'}</button></div><div id="fx"></div>` }
  };
  const draw=()=>{ canh.close(); const p=phan(); el.innerHTML=dau()+VE[p]();
    if(p==='noi'){ const x=Q[i], n=N.indexOf(x); sayBox($('.sb',el),x.en,{vi:x.vi,hide:true,pack:x.pack,onScore:r=>{ ro[n]=Math.max(ro[n]||0,r.pct); said=true; $('[data-act=tiep]',el)?.classList.replace('line','big') }}) }
    if(p==='gap'&&open){ const y=phimKho(Q[i]); if(y) canh.open($('.kphim .phim',el),y.key,hinhCho([y])) } };
  const len=()=>{ const y=el.getBoundingClientRect().top-72; if(y<0) scrollBy({top:y,behavior:still?'auto':'smooth'}) };
  const nghe=o=>{ const p=phan(), x=p==='chon'?Q[i].x:Q[i]; canh.stop(); return talking?hush():say(x.en,{pack:x.pack||'t-'+(x.id.match(/^c-([a-z]+)-/)?.[1]||''),...o}) };
  const sang=()=>{ silence(); k++; if(k>=P.length||(phan()==='cau'&&!N.some(x=>x.w))) return dong(); nap(); draw(); len(); if(phan()==='gap') nghe() };
  const tiep=()=>{ silence(); i++; open=false; pick=null; res=null; said=false; if(i>=Q.length){ if(phan()==='chon') N.forEach(khoGiu); return sang() } draw(); len(); if(phan()==='gap') nghe() };
  const cham1=ok=>{ nho.push(ok); gradeCard(Q[i].id,ok); tiep() };
  const dong=()=>{ canh.close(); if(cur.step) lockPlan(); if(N.length&&k>P.indexOf('chon')) N.forEach(khoGiu); ls.set('kho',null); const g=ro.filter(x=>x!==undefined);
    finish(el,{title:N.length?`Thêm ${N.length} cụm vào sổ`:`Nhớ ${sum(nho.map(Number))}/${nho.length} thẻ`,line:esc([nho.length&&N.length?`Ôn nhớ ${sum(nho.map(Number))}/${nho.length} thẻ cũ.`:'',dung.length?`Chọn đúng ${sum(dung)}/${dung.length}.`:'',g.length?`Nói cả câu rõ nhất ${Math.max(...g)}%.`:'','Mai thầy hỏi lại.'].filter(Boolean).join(' ')),extra:N.length?`<ul class="phr">${N.map(x=>dongKho(x,false)).join('')}</ul><p><a class="btn line" href="#kho">Mở kho cụm từ</a></p>`:''}) };
  acts(root,{nghe:()=>nghe(),cham:()=>nghe({rate:.72}),nghe1:ngheKho,tiep,mo:()=>{ open=true; draw() },lat:()=>{ open=true; draw(); nghe() },nho:()=>cham1(true),quen:()=>cham1(false),
    phat:async()=>{ const y=phimKho(Q[i]); if(!y) return; if(canh.on()) return canh.stop(); if(await canh.play(y.a,y.b)===null&&el.isConnected) toast('Chưa tải được đoạn phim. Xem lại mạng rồi bấm lần nữa.') },
    pick:b=>{ pick=+b.dataset.k; const q=Q[i], ok=q.o[pick]===(q.x.gi||q.x.en); if(!q.lai){ dung.push(ok?1:0); if(!ok) Q.push({x:q.x,o:shuffle(q.o),lai:1}) } dungSai(ok); draw(); $('[data-act=tiep]',el).scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'}); nghe() },
    mic:async()=>{ if(busy) return ses?.stop(); if(earKind()==='type'){ open=true; draw(); return nghe() } const c=Q[i], was=open; busy=true; res=null; ses=hear({ref:c.en,line:true,onText:t=>{ const l=$('#lv',el); if(l) l.textContent=t }}); if(!was) draw(); const r=await ses.done; busy=false; if(r.code==='cancel') return; if(r.code!=='ok'){ draw(); return toast((EARMSG[r.code]||EARMSG.fail)()) } res=matchWords(c.en,r.text); noteWords(res); addPt('say',res.pct); addWords(res.ok); open=true; draw() },
    cum:b=>{ own=$('#own',el).value; chon=+b.dataset.k; draw() },
    talk:async()=>{ if(busy) return ses?.stop(); if(earKind()==='type'){ $('#own',el).focus(); return toast('Máy này chưa nghe được giọng nói. Bạn nói to rồi gõ lại câu đó.') } busy=true; ses=hear({wait:9000,quiet:2600,max:30000,onText:t=>{ const a=$('#own',el); if(a) a.value=t }}); draw(); const r=await ses.done; busy=false; if(r.code==='cancel') return; if(r.code!=='ok') toast((EARMSG[r.code]||EARMSG.fail)()); else { own=r.text; addWords(wordsOf(own).length) } draw() },
    chua:async b=>{ own=$('#own',el).value.trim(); if(wordsOf(own).length<3) return toast('Nói hoặc gõ một câu đã nhé.'); b.disabled=true; const L=N.filter(x=>x.w), x=L[chon]||L[0]; await teach($('#fx',el),{kind:'say',topic:`One true sentence about the learner that uses the phrase "${docw(x.w)}" (${x.m})`,text:own,src:'kho cụm từ'}); b.disabled=false; const e=$('[data-act=het]',el); if(e){ e.classList.replace('line','big'); e.textContent='Xong' } },het:()=>dong()});
  el.addEventListener('click',e=>{ const b=e.target.closest('[data-pw],.w[data-w]'); if(!b||b.closest('.saybox')) return; const x=b.dataset.w!==undefined?res?.words[b.dataset.w]:null; wordSheet(x?x.w:b.dataset.pw,x?.h||b.dataset.h||'',x?.st||'') });
  nap(); draw(); if(phan()==='gap'&&navigator.userActivation?.hasBeenActive!==false) nghe(); if(dang) toast('Học tiếp từ chỗ đang dở.'); return ()=>canh.close();
}};

// ---- danh sách một nhóm ----
const khoNut = draw=>({nghe1:ngheKho,xem:b=>cardSheet(b.dataset.id),luu:b=>{ khoGiu(cumKho(b.dataset.id)); toast('Đã lưu vào sổ từ. Mai thầy hỏi lại.'); draw() }});
ROOMS['kho-nhom']={open(root,id){
  const G=nhomKho(id); if(!G) return lost(root); const el=frame(root,{title:G.n,sk:'noi',lead:`${G.L.length} câu. Bấm nghe rồi nói theo cả câu. Muốn thầy hỏi lại câu nào thì bấm Lưu.`,back:['#kho','Kho cụm từ']});
  const draw=()=>{ const n=G.L.filter(x=>!daGap(x)).length; el.innerHTML=`<div class="card"><ul class="phr khol">${G.L.map(x=>dongKho(x)).join('')}</ul></div>${n?thanhNut(`<a class="btn big" href="#kho-hoc-${id}">${ico('next')}<span>Học ${Math.min(KHO_MOI,n)} cụm mới trong nhóm này</span></a>`):''}` };
  acts(root,khoNut(draw)); draw();
}};

// ---- trang Kho cụm từ ----
const KHOANH = {sang:'bed',nha:'house',an:'noodles',viec:'desk',tien:'market',di:'plane',khoe:'shoes',ban:'cups',mang:'phone',y:'signs',khach:'welcome',giay:'meeting',noi:'train'};
const anhKho = id=>{ const t=id.slice(6); return photo(KHOANH[id]||THPIC[t][{work:2,shop:1,health:1}[t]||0]) };
VIEWS.kho={open(root){
  let q=''; const chu=t=>khongDau(t).replace(/[^a-z0-9' ]/g,' ');
  const tim=()=>{ const k=chu(q).trim(); if(k.length<2) return ''; const L=KHOA.filter(x=>chu([x.w,x.m,x.en,x.vi].join(' ')).includes(k)).slice(0,20); return L.length?`<div class="card"><ul class="phr khol">${L.map(x=>dongKho(x)).join('')}</ul></div>`:'<p class="tip">Kho chưa có cụm này. Gõ thử ở <a href="#so-tu">Sổ từ vựng</a>, ở đó tìm được nhiều từ hơn.</p>' };
  const dong=g=>{ const n=g.L.filter(daGap).length, het=n===g.L.length; return `<li class="${het?'done':''}"><a href="#kho-nhom-${g.id}"><span class="ic">${anhKho(g.id)}${het?`<span class="bd">${ico('check')}</span>`:''}</span><span class="tx1"><b>${esc(g.ngan||g.n)}</b><small>${n?`Đã học ${n}/${g.L.length}`:`${g.L.length} câu`}</small>${n?`<span class="bar"><i style="width:${Math.round(n/g.L.length*100)}%"></i></span>`:''}</span></a></li>` };
  const draw=()=>{ const n=KHOA.filter(daGap).length, due=dueCards().length, moi=khoMoi().length, th=KHO_THANG[themeOf(TODAY).id], hop=g=>th.includes(g.id)?0:1, L=KHOC.filter(g=>g.id!=='noi').sort((a,b)=>hop(a)-hop(b));
    root.innerHTML=`${dauTrang('Kho cụm từ',{anh:'garden',vt:'50% 55%',mau:'#0d7a49',cls:'dai',tem:temSVG('chuot',{chu:'Cất nè~',mau:'#c24a08'}),duoi:`<p class="lead">Học cả cụm nằm sẵn trong câu, không học từ lẻ. Cụm nào cũng nghe, chọn, nói cả câu, rồi quay lại đúng lúc bạn sắp quên.</p><dl class="nums"><div><dt>Đã học</dt><dd>${n}/${KHOA.length}</dd></div><div><dt>Đã nhớ chắc</dt><dd>${KHOA.filter(x=>daGap(x)&&wordDone(DB.cards[x.id])).length}</dd></div></dl><div class="btns">${moi?`<a class="btn big" href="#kho-hoc">${ico('cards')}<span>Học ${moi} cụm mới</span></a>`:''}${due?`<a class="btn soft" href="#cum-tu-so">${ico('mic')}<span>Ôn ${Math.min(due,12)} thẻ đến hạn</span></a>`:''}</div>`})}
    <div class="wide sec"><section class="row1"><h2 class="sh">Tìm trong kho</h2><label class="vh" for="tk">Tìm cụm từ</label><input id="tk" class="tx" type="search" autocomplete="off" placeholder="Tính tiền, bật đèn, take…" value="${esc(q)}"><div id="kq">${tim()}</div></section>
    <section class="row1"><h2 class="sh">Theo nhóm việc</h2><ul class="rows two card">${[...L.slice(0,2),KHOC.find(g=>g.id==='noi'),...L.slice(2)].map(dong).join('')}</ul></section>
    <section class="row1"><h2 class="sh">Mẫu câu theo tháng</h2><ul class="rows two card">${KHOT.map(dong).join('')}</ul></section>
    ${khoThe('#so-tu','vit','Sổ từ vựng',soLine())}</div>` };
  root.oninput=e=>{ if(e.target.id==='tk'){ q=e.target.value; $('#kq',root).innerHTML=tim() } };
  acts(root,khoNut(draw)); draw(); return {redraw:()=>{ if(document.activeElement?.id!=='tk') draw() }};
}};

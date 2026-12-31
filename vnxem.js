// Văn hoá từng nước, phần sâu: các khối vẽ từ vannuoc.js (lịch sử, một ngày, món ăn, nơi chốn, câu hỏi mở chuyện, sáu chuyện kể về Việt Nam). ROOMS['van-hoa'] (vhxem.js) ghép vào trang của mỗi nước.
const nsCua = yt=>{ const k=Object.keys(XVNUOC).find(x=>nsVd(x).includes(yt)); return k?vhBy(k.split('-')[0]):null };
const nsPhim = (id,k)=>nsVd(`${id}-${k}`).length?`<ul class="rail">${nsVd(`${id}-${k}`).map(x=>vidCard('k-'+x)).join('')}</ul>`:'';
const nsIb = (en,P)=>`<button type="button" class="ib" data-act="nghe" data-p="${P}" data-t="${esc(en)}" aria-label="Nghe: ${esc(en)}">${ico('play')}</button>`;
// hàng nút nhảy tới từng phần, để trang dài mà vẫn tới nhanh
const nsMuc = L=>`<nav class="rail sut-muc" aria-label="Các phần trong trang">${L.map(([k,t])=>`<button type="button" class="chip" data-act="toi" data-k="${k}">${t}</button>`).join('')}</nav>`;

// ---- một ngày: bầu trời đổi màu, mặt trời đi từ trái sang phải theo giờ, trời tối thì tới lượt mặt trăng ----
const NGAYMAU = [[7.6,'#ffd8b0','#e9a06c','#c97d52'],[11,'#bfe4ff','#8cc97a','#5fa960'],[15,'#8fd2ff','#7cc46c','#4d9c55'],[17,'#ffe1a1','#b9b85a','#8a9644'],[18.6,'#ffb48a','#b06a6a','#874d5c'],[20.4,'#5b5aa6','#3d3f7d','#2b2d62'],[25,'#182a63','#16224d','#0e1737']];
const nsLuc = g=>{ const h=+g.split(':')[0]+ +g.split(':')[1]/60, [,t,a,b]=NGAYMAU.find(x=>h<x[0]), dem=h>=18.5, u=clamp((h-(dem?18:6))/12,.06,.95)*Math.PI; return `--tr:${t};--da:${a};--db:${b};--mx:${(200-168*Math.cos(u)).toFixed(1)}px;--my:${(168-128*Math.sin(u)).toFixed(1)}px;--sang:${dem?0:1};--toi:${dem?1:0}` };
const nsNgay = v=>{ const L=NUOCSAU[v.id].ngay; return `<section class="row1" data-muc="ngay"><h2 class="sh">Một ngày ở ${v.id==='my'||v.id==='uc'||v.id==='canada'||v.id==='anh'?v.n:v.ten}</h2><p class="shs">Chạm vào giờ để xem người ta đang làm gì, và nói gì.</p>
  <div class="card sut-ngay"><div class="sut-troi" style="${nsLuc(L[0][0])}"><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="cung" d="M32 168A168 128 0 0 1 368 168" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 11"/>
   <g class="sao" fill="#fff">${[[40,40],[92,22],[150,58],[214,18],[268,46],[330,26],[372,66],[118,92],[300,88]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.8:2.600}"/>`).join('')}</g>
   <g class="di"><circle class="nang" r="25" fill="#fff" opacity=".35"/><circle class="nang" r="18" fill="#ffd43b"/><path class="trang" d="M7-17A18 18 0 1 0 17 9 15 15 0 0 1 7-17Z" fill="#fff2c4"/></g>
   <path class="xa" d="M0 150Q60 118 128 146T262 138T400 142V200H0Z"/><path class="gan" d="M0 176Q90 150 190 172T400 166V200H0Z"/></svg><b class="vt" data-gio>${L[0][0]}</b></div>
  <div class="sut-gio" role="group" aria-label="Chọn giờ">${L.map((x,i)=>`<button type="button" data-act="gio" data-i="${i}" aria-pressed="${!i}">${x[0]}</button>`).join('')}</div><div data-luc aria-live="polite">${nsLucChu(v,0)}</div></div>${nsPhim(v.id,'song')}</section>` };
const nsLucChu = (v,i)=>{ const [,t,y,en,vi]=NUOCSAU[v.id].ngay[i]; return `<h3>${esc(t)}</h3><p>${esc(y)}</p>${vhLoi(en,vi,`vh-${v.id}-2`)}` };

// ---- lịch sử, món ăn, nơi chốn, câu hỏi ----
const nsSu = v=>`<section class="row1" data-muc="su"><h2 class="sh">${esc(v.ten)} qua ${NUOCSAU[v.id].su.length} chặng</h2><p class="shs">Biết chuyện cũ thì hiểu vì sao người ta sống và nói như bây giờ.</p><ul class="rail vnh-l sut-su">${NUOCSAU[v.id].su.map(([n,t,y])=>`<li><b class="sut-nam${/^\d+$/.test(n)?'':' dai'}">${esc(n)}</b><h3>${esc(t)}</h3><p>${esc(y)}</p></li>`).join('')}</ul>${nsPhim(v.id,'su')}</section>`;
const nsAn = v=>{ const P=`vh-${v.id}-2`, [en,vi]=NUOCSAU[v.id].goi; return `<section class="row1" data-muc="an"><h2 class="sh">Ăn gì ở ${v.n}</h2><p class="shs">Bấm loa nghe tên món, bấm micro tập gọi cho trúng.</p><ul class="card thc-ds">${NUOCSAU[v.id].an.map(([t,y])=>`<li>${nsIb(t,P)}<span class="tx1"><b lang="en">${plainWords(t)}</b><small>${esc(y)}</small></span><button type="button" class="ib" data-act="noi" data-p="${P}" data-t="${esc(t)}" data-m="" aria-label="Nói theo: ${esc(t)}">${ico('mic')}</button></li>`).join('')}</ul><div class="sut-goi"><h3>Gọi món thì nói</h3>${vhLoi(en,vi,P)}</div>${nsPhim(v.id,'an')}</section>` };
const nsDi = v=>`<section class="row1" data-muc="di"><h2 class="sh">Đi đâu ở ${v.n}</h2><ul class="rail vnh-l sut-w sut-di">${NUOCSAU[v.id].di.map(([t,y])=>`<li>${nsIb(t,`vh-${v.id}-2`)}<b class="w" lang="en">${plainWords(t)}</b><p>${esc(y)}</p></li>`).join('')}</ul>${nsPhim(v.id,'di')}</section>`;
const nsHoi = v=>{ const P=`vh-${v.id}-2`, S=NUOCSAU[v.id]; return rail('Hỏi câu này là người ta kể cả buổi','',[...S.hoi.map(([en,vi,y])=>`<li>${vhLoi(en,vi,P)}<p>${esc(y)}</p></li>`),`<li><h3>Người ta đùa kiểu này</h3><p>${esc(S.cuoi[0])}</p>${vhLoi(S.cuoi[1],S.cuoi[2],P)}</li>`],{cls:'vnh-l rong sut-hoic',sub:'Hỏi xong thì ngồi nghe. Lâu lâu đáp một tiếng: Really? No way!'}) };

// ---- sáu chuyện kể về Việt Nam: nghe cả chuyện, từng câu sáng lên; che chữ Anh để tự kể ----
const nsAnh = a=>a.startsWith('ve:')?veCanh(a.slice(3)):`<img src="img/${a}.jpg" alt="" loading="lazy">`;
const nsKe = ()=>`<section class="row1" data-muc="ke"><h2 class="sh">Sáu chuyện để kể cho bạn nước ngoài</h2><p class="shs">Câu ngắn, chữ dễ. Nghe hết một lượt, che chữ Anh, rồi nhìn tiếng Việt mà tự kể lại.</p>${KEVIET.map((k,i)=>`<details class="hop sut-ke" data-k="${k.id}"${i?'':' open'}><summary><span class="sut-hinh">${nsAnh(k.anh)}</span><span class="tx1"><b>${esc(k.n)}</b><small lang="en">${esc(k.en)}</small></span></summary>
  <div class="btns"><button type="button" class="btn sm" data-act="keca">${ico('play')}<span>Nghe cả chuyện</span></button><button type="button" class="btn sm line" data-act="che" aria-pressed="false">${ico('eye')}<span>Che chữ Anh</span></button></div>
  <ol>${k.cau.map(([en,vi])=>`<li><button type="button" class="sut-cauk" data-act="nghe1" data-p="vh-viet-2" data-t="${esc(en)}"><b lang="en">${esc(en)}</b><small>${esc(vi)}</small></button><button type="button" class="ib" data-act="noi" data-p="vh-viet-2" data-t="${esc(en)}" data-m="${esc(vi)}" aria-label="Nói theo: ${esc(en)}">${ico('mic')}</button></li>`).join('')}</ol><h3>Người nghe hay hỏi thêm</h3>${vhLoi(k.hoi[0],k.hoi[1],'vh-viet-2')}</details>`).join('')}</section>
  ${[['song','Người nước ngoài sống và làm quen ở Việt Nam'],['an','Ăn uống ở Việt Nam'],['di','Đi đây đi đó']].map(([k,t])=>`<section class="row1"><h2 class="sh">${t}</h2>${nsPhim('viet',k)}</section>`).join('')}`;

// ---- các nút của phần sâu; trả về để acts() của trang dùng chung ----
const nsNut = (el,v)=>({
  toi:b=>{ const n=$(`[data-muc="${b.dataset.k}"]`,el), h=n&&$('.sh',n); if(!n) return; n.scrollIntoView({block:'start',behavior:still?'auto':'smooth'}); if(h){ h.tabIndex=-1; h.focus({preventScroll:true}) } },
  gio:b=>{ hush(); const i=+b.dataset.i, g=NUOCSAU[v.id].ngay[i][0], D=b.closest('.sut-ngay'); $$('.sut-gio button',D).forEach(x=>x.setAttribute('aria-pressed',x===b)); $('.sut-troi',D).style.cssText=nsLuc(g); $('[data-gio]',D).textContent=g; $('[data-luc]',D).innerHTML=nsLucChu(v,i) },
  // chạm vào một câu thì nghe câu đó, chữ đang che cũng hiện ra
  nghe1:async b=>{ const o=b.closest('.sut-ke'); $$('.on',o).forEach(x=>x.classList.remove('on')); b.classList.add('on'); await say(b.dataset.t,{pack:b.dataset.p}); b.classList.remove('on') },
  keca:async b=>{ const o=b.closest('.sut-ke'); if(o.dataset.doc){ delete o.dataset.doc; return hush() } o.dataset.doc=1; const s=$('span',b), cu=s.textContent; $('svg',b).outerHTML=ico('stop'); s.textContent='Dừng';
    for(const c of $$('.sut-cauk',o)){ if(!o.dataset.doc||!o.isConnected) break; $$('.on',o).forEach(x=>x.classList.remove('on')); c.classList.add('on'); if(!await say(c.dataset.t,{pack:c.dataset.p})) break; await wait(320) }
    delete o.dataset.doc; $$('.on',o).forEach(x=>x.classList.remove('on')); $('svg',b).outerHTML=ico('play'); s.textContent=cu },
  che:b=>{ const o=b.closest('.sut-ke'), c=o.classList.toggle('che'); b.setAttribute('aria-pressed',c); $('span',b).textContent=c?'Hiện chữ Anh':'Che chữ Anh' }});

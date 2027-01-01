// Phim một phút: trang #phut, thẻ phim, và những phần riêng của phòng xem (#xem-p-<số>) cho loại phim này. Chữ ở thanhngu.js, lời phim ở phimphut.js.
// Mỗi cấp độ mở hai phim. Phim khoá vẫn hiện tên và cấp mở để người học biết mình sắp được gì.
const tngCap = n=>Math.ceil(n/2), tngMo = (n,c=capNay().n)=>tngCap(n)<=c, tngCua = c=>[c*2-1,c*2].filter(n=>TNGU[n-1]), tngDem = ()=>TNGU.filter((_,i)=>vst('p-'+(i+1)).done).length;
const tngAnh = n=>`<img src="${FILE1?WEB:''}video/p-${n}.jpg" data-own="friends" alt="" loading="lazy" decoding="async" width="480" height="300">`;
// thẻ nhỏ trong trang Cấp độ và màn mở quà
const tngNho = (n,mo)=>{ const t=`<span class="tng-a">${tngAnh(n)}${mo?vst('p-'+n).done?`<u>${ico('check')}</u>`:`<u>${ico('play')}</u>`:`<u>${ico('khoa')}</u>`}</span><b lang="en">${esc(TNGU[n-1][0])}</b>`; return mo?`<a href="#xem-p-${n}">${t}</a>`:`<span class="khoa">${t}</span>` };
// thẻ lớn trong trang danh sách và trang Nghe
const tngThe = (n,c)=>tngMo(n,c)?vidCard('p-'+n,{sum:true}):`<li class="cd tng-khoa"><a href="#xem-p-${n}"><span class="im">${tngAnh(n)}<em>Mở ở cấp ${tngCap(n)}</em><u>${ico('khoa')}</u></span><b lang="en">${esc(TNGU[n-1][0])}</b><p>${esc(TNGU[n-1][1])}</p></a></li>`;
const tngHang = ()=>{ const c=capNay().n, L=TNGU.map((_,i)=>i+1), mo=L.filter(n=>tngMo(n,c)), chua=mo.filter(n=>!vst('p-'+n).done); return rail('Phim một phút','#phut',[...chua,...mo.filter(n=>!chua.includes(n)).slice(0,chua.length?0:4),...L.filter(n=>!tngMo(n,c)).slice(0,3)].map(n=>tngThe(n,c)),{sub:'Mỗi phim một thành ngữ, người thật nói. Lên một cấp thì mở thêm hai phim.'}) };

VIEWS.phut={open(root){
  const draw=()=>{ const C=capNay(), L=TNGU.map((_,i)=>i+1), mo=L.filter(n=>tngMo(n,C.n)), khoa=L.filter(n=>!tngMo(n,C.n)), d=tngDem();
    root.innerHTML=`<header class="vh1 thc-dau"><div class="anh">${veCanh('truongquay')}<div class="wide"><h1 class="vt" style="--mau:#c2357f">Phim một phút</h1>${bara('nghe',{chu:'1 phút thôi~'})}</div></div><div class="wide duoi"><p class="lead">Mỗi phim một thành ngữ người Mỹ nói hằng ngày, chưa tới một phút, có phụ đề Anh và Việt. Xem xong thì nói một câu của chính bạn.</p></div></header>
    <div class="wide sec"><section class="row1"><h2 class="sh">Phim của bạn</h2><p class="shs">${d?`Bạn đã học ${d} trên ${TNGU.length} thành ngữ.`:`Bạn đang ở cấp ${C.n}, mở được ${mo.length} phim.`}</p><ul class="grid">${mo.map(n=>tngThe(n,C.n)).join('')}</ul></section>
    ${khoa.length?`<section class="row1"><h2 class="sh">Sắp mở</h2><p class="shs">${capLoi(C)}. Mỗi cấp mở thêm hai phim.</p><ul class="grid">${khoa.map(n=>tngThe(n,C.n)).join('')}</ul></section>`:''}</div>`;
    acts(root,{mark:b=>markVid(b)}) };
  draw(); return {redraw:draw};
}};

// ---- những phần riêng trong phòng xem ----
// phim chưa mở: nói rõ cấp mở và số điểm còn thiếu
const tngChua = (root,v)=>{ const el=frame(root,{title:v.t,sk:'',lead:esc(v.s)+'.',back:['#phut','Phim một phút']}); el.innerHTML=`<div class="card tng-the"><span class="tng-a">${tngAnh(v.n)}<u>${ico('khoa')}</u></span><p><b>${capCon(tngCap(v.n))}</b></p><p class="tip">Mỗi phút học là 1 điểm, xong ba thử thách trong ngày thêm ${TTDIEM(3)} điểm.</p><div class="btns"><a class="btn big" href="#cap-do"><span>Xem cấp độ của bạn</span></a><a class="btn soft" href="#phut"><span>Phim đã mở</span></a></div></div>`; root.onclick=null };
const tngNghia = v=>`<p class="tng-vi">${esc(v.s)}</p><p>${esc(v.X[2])}</p>`;
const tngCau = v=>CANH[v.key].l[v.X[9]];
const tngSau = v=>`<h2>Nói như người trong phim</h2><div class="tng-sb"></div><h2>Giờ tới chuyện của bạn</h2><div class="card tng-noi"></div>`;
// gắn ô nói vào phần sau khi xem xong. Ô thứ hai là câu tự nghĩ: máy chỉ xem bạn đã dùng thành ngữ chưa
function tngGan(el,v){
  const c=tngCau(v), a=$('.tng-sb',el), b=$('.tng-noi',el); if(!a||a.dataset.co) return; a.dataset.co=1; sayBox(a,c[1],{vi:c[2],pack:v.key,v:'w1'});
  const [,,,viec,loi,mau,maun]=v.X; let ses=null, live='', kq='', mo=false, go=false;
  const ve=()=>{ b.innerHTML=`<p><b>${esc(viec)}</b></p><p class="tip">Trong câu nhớ có <b lang="en">${esc(loi)}</b>.</p><div class="btns"><button type="button" class="btn big mic ${ses?'on':''}" data-k="mic" aria-pressed="${!!ses}">${ico(ses?'stop':'mic')}<span>${ses?'Đang nghe, bấm để dừng':kq?'Nói câu khác':'Nói câu của bạn'}</span></button><button type="button" class="btn line" data-k="mau">${mo?'Giấu câu mẫu':'Bí? Xem câu mẫu'}</button></div><p class="live" aria-live="polite">${esc(live)}</p>${go?`<form class="typed"><label>Nói to câu của bạn, rồi gõ lại đây.<textarea rows="2" autocomplete="off" spellcheck="false" lang="en"></textarea></label><button class="btn">Xong</button></form>`:''}${mo?`<div class="tng-mau"><p class="en" lang="en">${plainWords(mau)}</p><p class="vi">${esc(maun)}</p><button type="button" class="btn sm soft" data-k="nghe">${ico('play')}<span>Nghe câu mẫu</span></button></div>`:''}${kq}` };
  const cham=t=>{ const n=wordsOf(t).length; if(!n) return ve(); const co=timGon(t).includes(timGon(loi)); addWords(n); dungSai(co); live=''; kq=`<div class="note"><p lang="en">${esc(t)}</p><p><b>${co?'Hay lắm. Bạn vừa dùng thành ngữ này cho chuyện của mình.':`Máy chưa nghe thấy “${esc(loi)}”. Nói lại chậm hơn một chút nhé.`}</b></p></div>`; if(co) mut('videos',v.key,x=>{ x.cau=t.slice(0,200) }); ve() };
  const mic=async()=>{ if(ses) return ses.stop(); hush(); live=''; kq=''; go=false; ses=hear({wait:12000,quiet:2600,max:25000,onText:t=>{ live=t; const l=$('.live',b); if(l) l.textContent=t }}); ve(); const r=await ses.done; ses=null; if(!b.isConnected) return; if(r.code==='ok') return cham(r.text); if(r.code!=='cancel'){ if(/denied|nomic|lang|type/.test(r.code)) go=true; if(r.code!=='type') toast((EARMSG[r.code]||EARMSG.fail)()) } ve() };
  b.onclick=e=>{ const w=e.target.closest('[data-pw]'), k=e.target.closest('[data-k]')?.dataset.k; if(w) return wordSheet(w.dataset.pw); if(k==='mic') mic(); if(k==='mau'){ mo=!mo; ve() } if(k==='nghe') talking?hush():say(mau,{pack:'tngu'}) };
  b.onsubmit=e=>{ e.preventDefault(); e.stopPropagation(); const t=$('textarea',b).value.trim(); if(t){ go=false; cham(t) } }; ve();
}
const tngXong = v=>`<div class="btns"><a class="btn line" href="#shadowing-${v.key}">${ico('mic')}<span>Shadowing phim này</span></a><a class="btn line" href="#chep-${v.key}">${ico('pen')}<span>Chép chính tả phim này</span></a><a class="btn line" href="${esc(cuaNoi('#chat-tn-'+v.n))}"${ngoai(cuaNoi('#chat-tn-'+v.n))}>${ico('chat')}<span>Kể cho Bara nghe</span></a><a class="btn line" href="#phut">${ico('play')}<span>Phim một phút khác</span></a></div>`;

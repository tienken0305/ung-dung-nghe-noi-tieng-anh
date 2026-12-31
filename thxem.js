// Trang Sở thích và trang Phỏng vấn: theo dõi điều mình mê, app gom câu hay nói, từ hay gặp, video thật về điều đó. Chữ ở thich.js.
// Điều đang theo dõi ghi ở cài đặt thich: ['kpop','bong',…], theo thứ tự bấm. Không gửi đi đâu cả.
const thCua = ()=>arr(conf('thich')).map(thBy).filter(Boolean), thAnh = t=>t.anh.startsWith('ve:')?veCanh(t.anh.slice(3)):photo(t.anh);
const thDang = id=>arr(conf('thich')).includes(id);
function thTheo(id,ve){ const co=thDang(id), t=thBy(id); setConf('thich',co?arr(conf('thich')).filter(x=>x!==id):[...arr(conf('thich')),id]); toast(co?`Đã bỏ theo dõi ${t.n}.`:`Đang theo dõi ${t.n}. Video và câu mới sẽ hiện ở trang Hôm nay.`); ve?.() }
const thTim = t=>`<button type="button" class="thc-tim" data-act="theo" data-id="${t.id}" aria-pressed="${thDang(t.id)}" aria-label="Theo dõi ${esc(t.n)}">${ico('yeu')}</button>`;
const thThe = t=>`<li class="cd thc"><a href="#thich-${t.id}"><span class="im">${thAnh(t)}</span><b>${esc(t.n)}</b></a>${thTim(t)}</li>`;
// câu của hôm nay về một sở thích, mỗi ngày một câu
const thCauNay = t=>{ const [en,vi]=t.cau[Math.abs(ddiff(YEAR0,TODAY))%t.cau.length]; return `<li class="thc-cau" style="--mau:${t.mau}"><h3>${esc(t.n)}</h3><p class="en" lang="en">${plainWords(en)}</p><p class="vi">${esc(vi)}</p>${vhNut(en,vi,'th-'+t.id)}</li>` };
// ---- hàng ngang ở trang Hôm nay: theo dõi rồi thì hiện câu của ngày và video, chưa thì mời chọn ----
const thHang = ()=>{ const L=thCua(); if(!L.length) return rail('Bạn mê gì?','#thich',THICH.slice(0,10).map(thThe),{cls:'nho3',sub:'Chạm trái tim ở điều bạn thích, bài học sẽ đi theo điều đó.'}); const V=[]; for(let i=0;i<4;i++) for(const t of L) if(t.vd[i]&&!V.includes(t.vd[i])) V.push(t.vd[i]); const n=thBy(L[Math.abs(ddiff(YEAR0,TODAY))%L.length].id); return rail('Theo sở thích của bạn','#thich',[thCauNay(n),...V.sort((a,b)=>!!vst('k-'+a).done-!!vst('k-'+b).done).slice(0,9).map(k=>vidCard('k-'+k))]) };
const thNgan = ()=>{ const L=thCua(); return L.length?L.slice(0,3).map(t=>t.n).join(', '):'Chọn điều bạn mê' };
const pvHang = ()=>rail('Phỏng vấn người nổi tiếng','#phong-van',[0,1].flatMap(i=>PVAN.map(p=>p[3][i])).filter((k,i,a)=>k&&a.indexOf(k)===i).map(k=>vidCard('k-'+k)),{sub:'Ca sĩ K-pop, diễn viên, cầu thủ nói tiếng Anh ngoài đời.'});

VIEWS.thich={open(root){
  const ve=()=>{ const L=thCua(); root.innerHTML=`<header class="vh1 thc-dau"><div class="anh">${veCanh('sankhau')}<div class="wide"><h1 class="vt" style="--mau:#8a1fb0">Sở thích</h1>${bara('mung',{chu:'Mê quá!'})}</div></div><div class="wide duoi"><p class="lead">Thích gì học đó. Chạm trái tim ở điều bạn mê, app gom sẵn câu hay nói, từ hay gặp và video người thật về điều ấy.</p></div></header>
  <div class="wide sec">${L.map(t=>rail(esc(t.n),'#thich-'+t.id,[thCauNay(t),...t.vd.map(k=>vidCard('k-'+k))])).join('')}
  <section class="row1"><h2 class="sh">${L.length?'Thêm điều bạn mê':'Bạn mê gì?'}</h2><ul class="grid thc-luoi">${[...THICH].sort((a,b)=>thDang(a.id)-thDang(b.id)).map(thThe).join('')}</ul></section>
  ${pvHang()}
  <section class="row1"><h2 class="sh"><a href="#van-hoa">Văn hoá${ico('right')}</a></h2><p class="shs">Hiểu người ta sống thế nào rồi học nói, dễ vào hơn nhiều.</p><ul class="vnh-luoi">${VANHOA.slice(0,2).map(vhThe).join('')}</ul></section></div>`; };
  acts(root,{theo:b=>{ const y=scrollY, h=root.offsetHeight; thTheo(b.dataset.id,ve); scrollTo(0,y+Math.max(0,root.offsetHeight-h)) },nghe:vhNghe,noi:vhNoi,mark:b=>markVid(b)}); vhTu(root); ve(); return {redraw:ve};
}};

// ---- một sở thích ----
ROOMS.thich={open(root,id){
  const t=thBy(id); if(!t) return lost(root); const P='th-'+id, h=cuaNoi('#chat-th-'+id), ke=THICH[(THICH.indexOf(t)+1)%THICH.length];
  const el=frame(root,{title:t.n,sk:'nghe',tem:bara('noi',{chu:'Kể đi~'}),back:['#thich','Sở thích']}), dau=$('.rhead',root); dau.style.setProperty('--n',t.n.length);
  dau.classList.add('vnh-h','thc-h'); root.firstElementChild.style.setProperty('--mau',t.mau); $('h1',dau).classList.add('vt'); dau.insertAdjacentHTML('afterbegin',`<div class="thc-nen">${thAnh(t)}</div>`);
  const nut=()=>`<button type="button" class="btn sm ${thDang(id)?'soft':''}" data-act="theo" data-id="${id}" aria-pressed="${thDang(id)}">${ico(thDang(id)?'check':'yeu')}<span>${thDang(id)?'Đang theo dõi':'Theo dõi'}</span></button>`;
  el.innerHTML=`<div class="thc-moi"><p>${esc(t.moi)}</p><span class="thc-nut">${nut()}</span></div>
  <section class="row1"><h2 class="sh">Câu người ta hay nói</h2><p class="shs">Nghe, rồi bấm micro nói theo.</p><ul class="card thc-ds">${t.cau.map(([en,vi])=>`<li><button type="button" class="ib" data-act="nghe" data-p="${P}" data-t="${esc(en)}" aria-label="Nghe: ${esc(en)}">${ico('play')}</button><span class="tx1"><b lang="en">${plainWords(en)}</b><small>${esc(vi)}</small></span><button type="button" class="ib" data-act="noi" data-p="${P}" data-t="${esc(en)}" data-m="${esc(vi)}" aria-label="Nói theo: ${esc(en)}">${ico('mic')}</button></li>`).join('')}</ul></section>
  <section class="row1"><h2 class="sh">Từ hay gặp</h2><p class="shs">Chạm vào từ để nghe, xem khẩu hình và lưu vào sổ.</p><div class="chips thc-tu">${t.tu.map(([w,m])=>`<button type="button" class="chip" data-pw="${esc(w)}"><span lang="en">${esc(w)}</span><small>${esc(m)}</small></button>`).join('')}</div></section>
  <section class="row1"><h2 class="sh">Có người hỏi bạn</h2><p class="shs">Nghe câu hỏi, tự trả lời thành tiếng trước, rồi mới mở câu mẫu.</p>${t.hoi.map(([q,qv,a,av],i)=>`<details class="hop vnh-hoi"><summary><span><b lang="en">${esc(q)}</b><small>${esc(qv)}</small></span><button type="button" class="ib" data-act="nghe" data-p="${P}" data-t="${esc(q)}" aria-label="Nghe câu hỏi ${i+1}">${ico('play')}</button></summary>${vhLoi(a,av,P)}</details>`).join('')}</section>
  ${rail('Nghe người thật','',t.vd.map(k=>vidCard('k-'+k)),{sub:'Chạy ngay trong app, có phụ đề Anh và Việt.'})}
  <div class="btns vnh-cuoi"><a class="btn big" href="${esc(h)}"${ngoai(h)}>${ico('chat')}<span>Trò chuyện với ${tenThay()} về ${esc(t.n==='K-pop'?t.n:t.n[0].toLowerCase()+t.n.slice(1))}</span></a></div>
  <section class="row1"><h2 class="sh">Học tiếp</h2><div class="chips">${t.cd.map(cdTheo).filter(Boolean).map(c=>`<a class="chip" href="#lo-trinh-${c[1]}">Chủ đề: ${esc(c[2])}</a>`).join('')}<a class="chip" href="#phong-van">Phỏng vấn người nổi tiếng</a><a class="chip" href="#thich-${ke.id}">${esc(ke.n)}</a></div></section>`;
  acts(root,{nghe:(b,e)=>{ e.preventDefault(); vhNghe(b) },noi:vhNoi,mark:b=>markVid(b),theo:()=>thTheo(id,()=>{ $('.thc-nut',el).innerHTML=nut() })}); vhTu(el); clips.ready(P);
}};

// ---- phỏng vấn ca sĩ, diễn viên, cầu thủ ----
ROOMS['phong-van']={open(root){
  const el=frame(root,{title:'Phỏng vấn',sk:'nghe',tem:bara('nghe',{chu:'Suỵt~'}),back:['#nghe','Nghe']}), dau=$('.rhead',root);
  dau.classList.add('vnh-h','thc-h'); root.firstElementChild.style.setProperty('--mau','#a5204a'); $('h1',dau).classList.add('vt'); dau.insertAdjacentHTML('afterbegin',`<div class="thc-nen">${veCanh('truongquay')}</div>`);
  el.innerHTML=`<div class="thc-moi"><p>Người nổi tiếng nói chuyện ngoài đời: có ngập ngừng, có nói lại, có đùa. Đó là tiếng Anh thật nhất để luyện tai.</p></div>
  ${PVAN.map(([k,t,y,L])=>rail(esc(t),'',L.map(x=>vidCard('k-'+x)),{sub:esc(y)})).join('')}
  <section class="row1"><h2 class="sh">Nghe sao cho vào</h2><ol class="card thc-cach"><li><b>Lần 1:</b> tắt chữ, nghe xem người ta đang vui hay buồn, kể chuyện gì.</li><li><b>Lần 2:</b> bật phụ đề Anh và Việt. Câu nào hay thì bấm Giải thích.</li><li><b>Lần 3:</b> chọn một câu bạn thích, bấm Lặp câu rồi nói theo tới khi giống.</li></ol></section>`;
  acts(root,{mark:b=>markVid(b)});
}};

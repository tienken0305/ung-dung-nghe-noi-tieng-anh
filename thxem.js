// Trang Sở thích và trang Phỏng vấn: theo dõi điều mình mê, app gom câu hay nói, từ hay gặp, video thật về điều đó. Chữ ở thich.js.
// Điều đang theo dõi ghi ở cài đặt thich: ['kpop','bong',…], theo thứ tự bấm. Không gửi đi đâu cả.
const thCua = ()=>arr(conf('thich')).map(thBy).filter(Boolean), thAnh = t=>t.anh.startsWith('ve:')?veCanh(t.anh.slice(3)):photo(t.anh);
const thDang = id=>arr(conf('thich')).includes(id);
function thTheo(id,ve){ const co=thDang(id), t=thBy(id); setConf('thich',co?arr(conf('thich')).filter(x=>x!==id):[...arr(conf('thich')),id]); toast(co?`Đã bỏ theo dõi ${t.n}.`:`Đang theo dõi ${t.n}. Video và câu mới sẽ hiện ở trang Hôm nay.`); ve?.() }
const thTim = t=>`<button type="button" class="thc-tim" data-act="theo" data-id="${t.id}" aria-pressed="${thDang(t.id)}" aria-label="Theo dõi ${esc(t.n)}">${ico('yeu')}</button>`;
const thThe = t=>`<li class="cd thc"><a href="#thich-${t.id}"><span class="im">${thAnh(t)}</span><b>${esc(t.n)}</b><p>${t.vd.length} video, ${t.nh.length} nhóm</p></a>${thTim(t)}</li>`;
// xen các nhóm với nhau, mỗi ngày bắt đầu từ chỗ khác để ngày nào mở ra cũng gặp cái mới; cái nào xem rồi thì lùi ra sau
const thTron = (t,n=10)=>{ const k=Math.abs(ddiff(YEAR0,TODAY)), R=[]; for(let j=0;j<40&&R.length<t.vd.length;j++) t.nh.forEach(([,L],i)=>{ const x=j<L.length&&L[(j+k+i)%L.length]; if(x&&!R.includes(x)) R.push(x) }); return R.sort((a,b)=>!!vst('k-'+a).done-!!vst('k-'+b).done).slice(0,n) };
// các mục xếp theo ngăn cho dễ tìm; mục nào quên xếp thì tự vào ngăn cuối
const THNGAN = [['Nghe và xem',['nhac','vpop','kpop','phim','hai','game']],['Thể thao, máy móc',['bong','the-thao','tap','xe']],['Hiểu thế giới',['lich-su','dia-ly','chinh-tri','thien-nhien','vu-tru','khoa-hoc']],['Công nghệ và tiền bạc',['ai','cong-nghe','dau-tu','nha-dat','kinh-doanh']],['Sống mỗi ngày',['nau','cafe','di','mac','lam-dep','cun','sach','ve','song-tot','huyen-hoc']]];
// câu của hôm nay về một sở thích, mỗi ngày một câu
const thCauNay = t=>{ const [en,vi]=t.cau[Math.abs(ddiff(YEAR0,TODAY))%t.cau.length]; return `<li class="thc-cau" style="--mau:${t.mau}"><h3>${esc(t.n)}</h3><p class="en" lang="en">${plainWords(en)}</p><p class="vi">${esc(vi)}</p>${vhNut(en,vi,'th-'+t.id)}</li>` };
// ---- hàng ngang ở trang Hôm nay: theo dõi rồi thì hiện câu của ngày và video, chưa thì mời chọn ----
const thHang = ()=>{ const L=thCua(); if(!L.length) return rail('Bạn mê gì?','#thich',THICH.slice(0,10).map(thThe),{cls:'nho3',sub:'Chạm trái tim ở điều bạn thích, bài học sẽ đi theo điều đó.'}); const V=[], X=L.map(t=>thTron(t,9)); for(let i=0;i<9;i++) for(const x of X) if(x[i]&&!V.includes(x[i])) V.push(x[i]); const n=thBy(L[Math.abs(ddiff(YEAR0,TODAY))%L.length].id); return rail('Theo sở thích của bạn','#thich',[thCauNay(n),...V.sort((a,b)=>!!vst('k-'+a).done-!!vst('k-'+b).done).slice(0,9).map(k=>vidCard('k-'+k))]) };
const thNgan = ()=>{ const L=thCua(); return L.length?L.slice(0,3).map(t=>t.n).join(', '):'Chọn điều bạn mê' };
const pvHang = ()=>rail('Phỏng vấn người nổi tiếng','#phong-van',[0,1].flatMap(i=>PVAN.map(p=>p[3][i])).filter((k,i,a)=>k&&a.indexOf(k)===i).map(k=>vidCard('k-'+k)),{sub:'Ca sĩ K-pop, diễn viên, cầu thủ nói tiếng Anh ngoài đời.'});

VIEWS.thich={open(root){
  const NG=THNGAN.map(([n,ids],i)=>[n,i<THNGAN.length-1?ids:[...ids,...THICH.map(t=>t.id).filter(x=>!THNGAN.some(g=>g[1].includes(x)))]]);
  const ve=()=>{ const L=thCua(); root.innerHTML=`<header class="vh1 thc-dau"><div class="anh">${veCanh('sankhau')}<div class="wide"><h1 class="vt" style="--mau:#8a1fb0">Sở thích</h1>${bara('mung',{chu:'Mê quá!'})}</div></div><div class="wide duoi"><p class="lead">Thích gì học đó. Chạm trái tim ở điều bạn mê, app gom sẵn câu hay nói, từ hay gặp và video người thật về điều ấy.</p></div></header>
  <div class="wide sec">${L.map(t=>rail(esc(t.n),'#thich-'+t.id,[thCauNay(t),...thTron(t).map(k=>vidCard('k-'+k))])).join('')}
  <section class="row1"><h2 class="sh">${L.length?'Thêm điều bạn mê':'Bạn mê gì?'}</h2><p class="shs">${THICH.length} sở thích, hơn ${Math.floor(new Set(THICH.flatMap(t=>t.vd)).size/50)*50} video người thật nói tiếng Anh.</p><div class="chips">${NG.map(([n],i)=>`<button type="button" class="chip" data-act="ngan" data-i="${i}">${n}</button>`).join('')}</div></section>
  ${NG.map(([n,ids],i)=>`<section class="row1 thc-ngan" data-i="${i}"><h3 class="sh" tabindex="-1">${n}</h3><ul class="grid thc-luoi">${ids.map(x=>thThe(thBy(x))).join('')}</ul></section>`).join('')}
  ${pvHang()}
  <section class="row1"><h2 class="sh"><a href="#van-hoa">Văn hoá${ico('right')}</a></h2><p class="shs">Hiểu người ta sống thế nào rồi học nói, dễ vào hơn nhiều.</p><ul class="vnh-luoi">${VANHOA.slice(0,2).map(vhThe).join('')}</ul></section></div>`; };
  acts(root,{theo:b=>{ const y=scrollY, h=root.offsetHeight; thTheo(b.dataset.id,ve); scrollTo(0,y+Math.max(0,root.offsetHeight-h)) },nghe:vhNghe,noi:vhNoi,mark:b=>markVid(b),ngan:b=>{ const h=$(`.thc-ngan[data-i="${b.dataset.i}"] h3`,root); h.scrollIntoView({behavior:still?'auto':'smooth'}); h.focus({preventScroll:true}) }}); vhTu(root); ve(); return {redraw:ve};
}};

// ---- một sở thích ----
ROOMS.thich={open(root,id){
  const t=thBy(id); if(!t) return lost(root); const P='th-'+id, h=cuaNoi('#chat-th-'+id), ke=THICH[(THICH.indexOf(t)+1)%THICH.length];
  const el=frame(root,{title:t.n,sk:'nghe',tem:bara('noi',{chu:'Kể đi~'}),back:['#thich','Sở thích']}), dau=$('.rhead',root); dau.style.setProperty('--n',t.n.length);
  dau.classList.add('vnh-h','thc-h'); root.firstElementChild.style.setProperty('--mau',t.mau); $('h1',dau).classList.add('vt'); dau.insertAdjacentHTML('afterbegin',`<div class="thc-nen">${thAnh(t)}</div>`);
  const nut=()=>`<button type="button" class="btn sm ${thDang(id)?'soft':''}" data-act="theo" data-id="${id}" aria-pressed="${thDang(id)}">${ico(thDang(id)?'check':'yeu')}<span>${thDang(id)?'Đang theo dõi':'Theo dõi'}</span></button>`;
  el.innerHTML=`<div class="thc-moi"><p>${esc(t.moi)}</p><span class="thc-nut">${nut()}</span></div>
  <div class="chips thc-toi">${[['vd','film',`${t.vd.length} video`],['cau','talk','Câu hay nói'],['tu','book','Từ hay gặp'],['hoi','ask','Hỏi đáp']].map(([k,i,n])=>`<button type="button" class="chip" data-act="toi" data-k="${k}">${ico(i)}<span>${n}</span></button>`).join('')}</div>
  <div class="thc-nhom" data-k="vd">${t.nh.map(([n,L],i)=>rail(esc(n),'',L.map(k=>vidCard('k-'+k)),i?{}:{sub:'Chạy ngay trong app, có phụ đề Anh và Việt.'})).join('')}</div>
  <section class="row1" data-k="cau"><h2 class="sh">Câu người ta hay nói</h2><p class="shs">Nghe, rồi bấm micro nói theo.</p><ul class="card thc-ds">${t.cau.map(([en,vi])=>`<li><button type="button" class="ib" data-act="nghe" data-p="${P}" data-t="${esc(en)}" aria-label="Nghe: ${esc(en)}">${ico('play')}</button><span class="tx1"><b lang="en">${plainWords(en)}</b><small>${esc(vi)}</small></span><button type="button" class="ib" data-act="noi" data-p="${P}" data-t="${esc(en)}" data-m="${esc(vi)}" aria-label="Nói theo: ${esc(en)}">${ico('mic')}</button></li>`).join('')}</ul></section>
  ${[['Từ hay gặp',t.tu],...(t.bang||[])].map(([n,L],i)=>`<section class="row1"${i?'':' data-k="tu"'}><h2 class="sh">${esc(n)}</h2>${i?'':'<p class="shs">Chạm vào từ để nghe, xem khẩu hình và lưu vào sổ.</p>'}<div class="chips thc-tu">${L.map(([w,m])=>`<button type="button" class="chip" data-pw="${esc(w)}"><span lang="en">${esc(w)}</span><small>${esc(m)}</small></button>`).join('')}</div></section>`).join('')}
  <section class="row1" data-k="hoi"><h2 class="sh">Có người hỏi bạn</h2><p class="shs">Nghe câu hỏi, tự trả lời thành tiếng trước, rồi mới mở câu mẫu.</p>${t.hoi.map(([q,qv,a,av],i)=>`<details class="hop vnh-hoi"><summary><span><b lang="en">${esc(q)}</b><small>${esc(qv)}</small></span><button type="button" class="ib" data-act="nghe" data-p="${P}" data-t="${esc(q)}" aria-label="Nghe câu hỏi ${i+1}">${ico('play')}</button></summary>${vhLoi(a,av,P)}</details>`).join('')}</section>
  <div class="btns vnh-cuoi"><a class="btn big" href="${esc(h)}"${ngoai(h)}>${ico('chat')}<span>Trò chuyện với ${tenThay()} về ${esc(/^(K-pop|V-pop)$/.test(t.n)?t.n:t.n[0].toLowerCase()+t.n.slice(1))}</span></a></div>
  <section class="row1"><h2 class="sh">Học tiếp</h2><div class="chips">${t.cd.map(cdTheo).filter(Boolean).map(c=>`<a class="chip" href="#lo-trinh-${c[1]}">Chủ đề: ${esc(c[2])}</a>`).join('')}<a class="chip" href="#phong-van">Phỏng vấn người nổi tiếng</a><a class="chip" href="#thich-${ke.id}">${esc(ke.n)}</a></div></section>`;
  acts(root,{toi:b=>$(`[data-k="${b.dataset.k}"]:not(.chip)`,el).scrollIntoView({behavior:still?'auto':'smooth'}),nghe:(b,e)=>{ e.preventDefault(); vhNghe(b) },noi:vhNoi,mark:b=>markVid(b),theo:()=>thTheo(id,()=>{ $('.thc-nut',el).innerHTML=nut() })}); vhTu(el); clips.ready(P);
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

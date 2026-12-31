// Trang Văn hoá: hộ chiếu có con dấu của từng nước, và mỗi nước một trang để hiểu người ta sống, nói chuyện thế nào rồi mới học câu.
// Chữ ở vanhoa.js, cảnh vẽ ở canhmo.js. Con dấu ghi ở prog/vanhoa: {dau:{my:'2027-01-01',…}}, có được khi trả lời trúng ít nhất 3 trong 4 tình huống.
const vhDau = id=>doc('prog','vanhoa')?.dau?.[id]||'', VHTAT = [...VANHOA,...VHSAU], vhSo = ()=>VHTAT.filter(v=>vhDau(v.id)).length, VHBAN = {my:'gau',anh:'cho',uc:'koala',canada:'vit',viet:'meo',goc:'cu','anh-my':'canh','cac-nuoc':'fio'};
// mỗi ngày một điều, lần lượt đi qua bốn nước, hết 36 điều thì quay lại từ đầu
const vhNay = ()=>{ const N=VANHOA.filter(v=>v.noi), i=Math.abs(ddiff(YEAR0,TODAY)), v=N[i%N.length], M=[...v.noi.map(([t,y,en,vi])=>({t,y,en,vi})),...v.vuong.map(([t,y,en,vi])=>({t,y,en,vi,sai:1}))]; return {v,...M[Math.floor(i/N.length)%M.length]} };
// cảnh vẽ đứng yên cho thẻ nhỏ
const vhCanh = (id,n)=>dungCanh(id,n).replace('class="nve mt"','class="nve mt" data-nho="1"');

// ---- con dấu: mỗi nước một hình, mực một màu, đóng hơi nghiêng, mực lấm tấm như dấu thật ----
const VHDAU = {
 my:{g:-10,ve:t=>`<circle cx="80" cy="80" r="73" fill="none" stroke-width="5"/><circle cx="80" cy="80" r="64" fill="none" stroke-width="1.800"/>${t.cung('M29 84a51 51 0 0 1 102 0','UNITED STATES',13.5,2.2)}${t.cung('M23 80a57 57 0 0 0 114 0','WELCOME',12.5,3)}<path d="M20 56H140M18 106H142" stroke-width="2.600"/>${t.chu(80,84,'USA',29,2)}${t.ngay(80,100)}`},
 anh:{g:7,ve:t=>`<ellipse cx="80" cy="80" rx="76" ry="56" fill="none" stroke-width="5"/><ellipse cx="80" cy="80" rx="67" ry="47" fill="none" stroke-width="1.800"/>${t.cung('M26 86a54 35 0 0 1 108 0','UNITED KINGDOM',12.5,1.6)}${t.chu(80,95,'UK',34,4)}${t.ngay(80,115)}`},
 uc:{g:-6,ve:t=>`<rect x="7" y="25" width="146" height="110" rx="13" fill="none" stroke-width="5"/><rect x="15.500" y="33.500" width="129" height="93" rx="7" fill="none" stroke-width="1.800"/>${t.chu(80,57,'AUSTRALIA',17.5,2.4)}<path d="M15.500 66H144.500M15.500 100H144.500" stroke-width="2.200"/>${t.ngay(80,90,19)}${t.chu(67,119,"G'DAY",14,3)}${[[116,109,3.6],[124,118,3],[131,107,2.6],[121,103,1.8]].map(([x,y,r])=>t.sao(x,y,r)).join('')}`},
 canada:{g:9,ve:t=>`<path d="M52 6H108L154 52V108L108 154H52L6 108V52Z" fill="none" stroke-width="5" stroke-linejoin="round"/><path d="M55.500 15H104.500L145 55.500V104.500L104.500 145H55.500L15 104.500V55.500Z" fill="none" stroke-width="1.800" stroke-linejoin="round"/><path transform="translate(80 56) scale(.0145)" d="${LAPHONG}" stroke="none"/>${t.chu(80,108,'CANADA',20,2)}${t.ngay(80,126)}`},
 viet:{g:-8,ve:t=>`<circle cx="80" cy="80" r="73" fill="none" stroke-width="5"/><circle cx="80" cy="80" r="62" fill="none" stroke-width="1.800"/><circle cx="80" cy="80" r="68" fill="none" stroke-width="5" stroke-dasharray="1.200 6.200"/>${t.cung('M31 82a49 49 0 0 1 98 0','VIỆT NAM',15,3)}${t.sao(80,68,18)}${t.cung('M24 80a56 56 0 0 0 112 0','XIN CHÀO',13,2.6)}${t.ngay(80,102,14)}`},
 goc:{g:6,ve:t=>`<path d="M80 5L98 14L118 12L129 29L147 38L146 58L156 76L146 94L148 114L131 124L122 142L102 142L85 154L68 144L48 147L37 130L18 122L18 102L6 85L15 67L11 47L27 35L35 17L55 16Z" fill="none" stroke-width="5" stroke-linejoin="round"/><circle cx="80" cy="80" r="58" fill="none" stroke-width="1.800"/>${t.cung('M36 82a44 44 0 0 1 88 0','OLD ENGLISH',12.5,1.4)}${t.chu(80,92,'Æ',37,0)}${t.ngay(80,108,12)}${t.cung('M29 80a51 51 0 0 0 102 0','SINCE 449',12,2)}`},
 'anh-my':{g:-5,ve:t=>`<circle cx="55" cy="72" r="49" fill="none" stroke-width="5"/><circle cx="105" cy="72" r="49" fill="none" stroke-width="5"/><circle cx="55" cy="72" r="42" fill="none" stroke-width="1.600"/><circle cx="105" cy="72" r="42" fill="none" stroke-width="1.600"/>${t.chu(36,81,'UK',24,1)}${t.chu(124,81,'US',24,1)}${t.sao(80,72,11)}<rect x="22" y="128" width="116" height="25" rx="7" fill="none" stroke-width="3"/>${t.ngay(80,145.500,14)}`},
 'cac-nuoc':{g:8,ve:t=>`<circle cx="80" cy="80" r="73" fill="none" stroke-width="5"/><circle cx="80" cy="80" r="47" fill="none" stroke-width="2.600"/><ellipse cx="80" cy="80" rx="21" ry="47" fill="none" stroke-width="2"/><path d="M80 33V66M80 94V127M41 54H119M41 106H119" fill="none" stroke-width="2"/><rect x="20" y="66" width="120" height="28" rx="6" fill="var(--giay,#fff)" stroke-width="3"/>${t.ngay(80,85.500,15)}${t.cung('M24 80a56 56 0 0 1 112 0','AROUND THE WORLD',12,1.6)}${t.cung('M15 80a65 65 0 0 0 130 0','HELLO',12,4)}`}};
let vhMa=0; // mỗi con dấu một mã riêng để chữ chạy theo đúng đường cong của nó
const vhTem = (v,ngay='')=>{ const D=VHDAU[v.id], r=TROI.so(v.id.length*31+v.id.charCodeAt(0)), o=n=>(+n).toFixed(1); // ngay trống: con dấu chưa có, chỉ hiện nét mờ
  const t={chu:(x,y,s,c,cach=1)=>`<text x="${x+cach/2}" y="${y}" font-size="${c}" letter-spacing="${cach}" text-anchor="middle">${esc(s)}</text>`,
    cung:(d,s,c,cach)=>{ const i='vhd'+(++vhMa); return `<path id="${i}" d="${d}" fill="none" stroke="none"/><text font-size="${c}" letter-spacing="${cach}" text-anchor="middle"><textPath href="#${i}" startOffset="50%">${esc(s)}</textPath></text>` },
    ngay:(x,y,c=13)=>t.chu(x,y,ngay?ngay.split('-').reverse().join('.'):'••.••.••••',c,1),
    sao:(x,y,k)=>`<path d="${Array.from({length:10},(_,i)=>{ const a=(i*36-90)*Math.PI/180, R=i%2?k*.4:k; return (i?'L':'M')+o(x+R*Math.cos(a))+' '+o(y+R*Math.sin(a)) }).join('')}Z" stroke="none"/>`};
  return `<svg class="vnh-d${ngay?'':' chua'}" viewBox="0 0 160 160" style="--mau:${v.mau};--g:${D.g}deg" aria-hidden="true">${D.ve(t)}${ngay?`<g fill="var(--giay,#fff)" stroke="none">${Array.from({length:46},()=>`<circle cx="${o(r()*160)}" cy="${o(r()*160)}" r="${o(.5+r()*1.3)}"/>`).join('')}</g>`:''}</svg>` };

// ---- một câu: nghe được, nói theo được, chạm từ nào xem từ đó ----
const vhNut = (en,vi,pack)=>`<div class="vnh-nut"><button type="button" class="btn sm soft" data-act="nghe" data-p="${pack}" data-t="${esc(en)}">${ico('play')}<span>Nghe</span></button><button type="button" class="btn sm soft" data-act="noi" data-p="${pack}" data-t="${esc(en)}" data-m="${esc(vi)}">${ico('mic')}<span>Nói theo</span></button></div>`;
const vhLoi = (en,vi,pack)=>`<div class="vnh-cau"><p class="en" lang="en">${plainWords(en)}</p><p class="vi">${esc(vi)}</p>${vhNut(en,vi,pack)}</div>`;
// đang đọc thì nút thành Dừng, bấm lần nữa là dừng
const vhNghe = async b=>{ if(b.dataset.dang) return hush(); const s=$('span',b), nhan=s?.textContent==='Nghe', cu=$('svg',b).outerHTML; b.dataset.dang=1; $('svg',b).outerHTML=ico('stop'); if(nhan) s.textContent='Dừng'; await say(b.dataset.t,{pack:b.dataset.p}); delete b.dataset.dang; const i=$('svg',b); if(i) i.outerHTML=cu; if(nhan) s.textContent='Nghe' };
const vhNoi = b=>{ hush(); sheet('<div class="wsheet"><h2>Nói theo câu này</h2><div class="sb" data-live></div></div>',d=>{ sayBox($('.sb',d),b.dataset.t,{vi:b.dataset.m,pack:b.dataset.p}); d.onclose=()=>{ silence(); d.onclose=null } }) };
const vhTu = el=>el.addEventListener('click',e=>{ const w=e.target.closest('[data-pw]'); if(w) wordSheet(w.dataset.pw) });

// ---- đố vui có con dấu, dùng chung cho mọi trang văn hoá. ra() trả về các câu {hoi, chon:[], dung, giai, them}; trúng từ dat câu trở lên là được đóng dấu; moi(D) chạy mỗi khi sang câu mới ----
const vhChon = (q,chon)=>`<div class="vnh-chon">${q.chon.map((x,i)=>`<button type="button" data-act="chon" data-i="${i}" ${chon===null?'':`disabled class="${i===q.dung?'dung':i===chon?'sai':''}"`}><i>${chon!==null&&(i===q.dung||i===chon)?ico(i===q.dung?'check':'x'):'ABC'[i]}</i><span>${esc(x)}</span></button>`).join('')}</div>`;
const vhDoVui = (D,{v,dat,ra,goi='Câu',moi})=>{ let L=ra(), c=0, dung=0, chon=null, het=false; const con=thuSVG(VHBAN[v.id]), den=goi.toLowerCase(), g=()=>D.parentElement.scrollIntoView({block:'start',behavior:still?'auto':'smooth'});
  const ve=()=>{ if(het){ const d=vhDau(v.id), ok=dung>=dat; D.innerHTML=`<div class="vnh-kq">${ok||d?vhTem(v,d||TODAY):con}<div><h3>${ok?'Đã đóng dấu!':`Trúng ${dung} trong ${L.length}`}</h3><p>${ok?`Trúng ${dung} trong ${L.length} ${den}. Con dấu ${esc(v.n)} đã nằm trong hộ chiếu của bạn.`:'Đọc lại phần trên một lượt rồi thử lại, dễ hơn nhiều.'}</p><div class="btns">${ok?`<a class="btn" href="#van-hoa">${ico('book')}<span>Xem hộ chiếu</span></a>`:''}<button type="button" class="btn ${ok?'line':''}" data-act="lai">${ico('redo')}<span>Làm lại</span></button></div></div></div>`; return }
    const q=L[c]; D.innerHTML=`<div class="vnh-th">${con}<div><small>${goi} ${c+1} trong ${L.length}</small><p>${q.hoi}</p></div></div>${vhChon(q,chon)}${chon===null?'':`<div class="vnh-vs" aria-live="polite"><p><b>${chon===q.dung?'Trúng rồi.':'Chưa trúng.'}</b> ${q.giai}</p>${q.them||''}<button type="button" class="btn" data-act="tiep">${ico('next')}<span>${c<L.length-1?goi+' tiếp theo':'Xem kết quả'}</span></button></div>`}` };
  ve(); return {
    chon:b=>{ if(chon!==null) return; chon=+b.dataset.i; const tr=chon===L[c].dung; if(tr) dung++; dungSai(tr); ve() },
    tiep:()=>{ hush(); chon=null; if(++c>=L.length){ het=true; if(dung>=dat&&!vhDau(v.id)) mut('prog','vanhoa',p=>{ p.dau??={}; p.dau[v.id]=TODAY }) } ve(); g(); if(!het) moi?.(D) },
    lai:()=>{ L=ra(); c=0; dung=0; chon=null; het=false; ve(); g(); moi?.(D) }} };

// ---- thẻ dùng ở trang Hôm nay và trang Văn hoá ----
const vhNayThe = ()=>{ const x=vhNay(); return `<a class="card tcard vnh-nay" href="#van-hoa-${x.v.id}" style="--mau:${x.v.mau}"><span class="im">${vhCanh(x.v.canh,'hn')}<em>Văn hoá: ${esc(x.v.ten)}</em></span><div class="in"><h2>${x.sai?`Đừng vội nói <span lang="en">“${esc(x.t)}”</span>`:esc(x.t)}</h2><p class="sub">${esc(x.y)}</p></div></a>` };
const vhThe = v=>{ const d=vhDau(v.id); return `<li><a class="vnh-nuoc" href="#van-hoa-${v.id}" style="--mau:${v.mau}"><span class="vnh-canh">${vhCanh(v.canh,'nc'+v.id)}<b class="vt">${esc(v.ten)}</b>${d?vhTem(v,d):''}</span><span class="vnh-mo">${esc(v.mot)}</span></a></li>` };
const vhHo = ()=>{ const n=vhSo(), t=goiTen(); return `<section class="vnh-ho" aria-label="Hộ chiếu văn hoá"><div class="vnh-bia">${thuSVG(hoSo().mat||'bara')}<div><h2>Hộ chiếu văn hoá</h2><p>${t?esc(t):'<a href="#chao-1">Ghi tên của bạn</a>'}</p><small>${n?`Đã có ${n} trong ${VHTAT.length} con dấu`:'Chưa có con dấu nào'}</small></div></div>
  <ul class="vnh-trang">${VHTAT.map(v=>{ const d=vhDau(v.id); return `<li><a href="#van-hoa-${v.id}">${vhTem(v,d)}<span>${esc(v.n)}</span></a></li>` }).join('')}</ul></section>` };

VIEWS['van-hoa']={open(root){
  const x=vhNay(), N=VANHOA.filter(v=>v.noi), V=vhBy('viet');
  root.innerHTML=`<header class="vh1 vnh-dau" style="--mau:${x.v.mau}"><div class="anh">${dungCanh(x.v.canh,'vhd')}<div class="wide"><h1 class="vt">Văn hoá</h1>${bara('chao',{chu:'Hello!'})}</div></div><div class="wide duoi"><p class="lead">Hiểu người ta sống thế nào thì nói chuyện mới trúng. Đi từng nước, học cách người ta chào, khen, nhờ, từ chối, rồi nhận con dấu vào hộ chiếu.</p></div></header>
  <div class="wide sec">${vhHo()}
  <section class="row1"><h2 class="sh">Hiểu tiếng Anh từ gốc</h2><p class="shs">Biết nó từ đâu ra thì thấy có lý, dễ nhớ và dễ thương hơn.</p><ul class="vnh-luoi ba">${VHSAU.map(suThe).join('')}</ul></section>
  <section class="row1"><h2 class="sh">Từ này ở đâu ra?</h2><p class="shs">Mỗi ngày một từ. Đoán xem ai đã mang nó vào tiếng Anh.</p><div class="card vnh-do" data-tunay></div></section>
  <section class="row1"><h2 class="sh">Bốn nước nói tiếng Anh</h2><ul class="vnh-luoi">${N.map(vhThe).join('')}</ul></section>
  <section class="row1"><h2 class="sh">Hôm nay biết thêm một điều</h2><p class="shs">Mỗi ngày một điều, hôm nay ở ${esc(x.v.ten.replace('Nước ','nước '))}.</p><div class="card vnh-mot" style="--mau:${x.v.mau}">${x.sai?`<p class="vnh-hay" lang="en">${ico('x')}<span>${esc(x.t)}</span></p>`:`<h3>${esc(x.t)}</h3>`}<p>${esc(x.y)}</p>${vhLoi(x.en,x.vi,'vh-'+x.v.id)}</div></section>
  <section class="row1"><h2 class="sh">Tới lượt bạn kể</h2><p class="shs">Bạn nước ngoài nào cũng tò mò về Việt Nam. Đây là 12 câu hay bị hỏi nhất.</p><ul class="vnh-luoi">${vhThe(V)}</ul></section>
  ${rail('Nghe người ta kể về nước mình','',VANHOA.flatMap(v=>v.vd.slice(0,2)).map(k=>vidCard('k-'+k)),{sub:'Người thật, chạy ngay trong app, có phụ đề Anh và Việt.'})}</div>`;
  acts(root,{nghe:vhNghe,noi:vhNoi,mark:b=>markVid(b),chon:suTuNay($('[data-tunay]',root))}); vhTu(root);
}};

// ---- trang của một nước ----
const VHTHANG = s=>{ const d=s.match(/^(\d+) tháng/)?.[1], w=s.match(/thứ (Hai|Ba|Tư|Năm|Sáu|Bảy)/i)?.[1]; return [d||(w?'T'+('Hai Ba Tư Năm Sáu Bảy'.split(' ').indexOf(w)+2):'CN'),'Tháng '+s.match(/tháng (\d+)/)[1]] };
ROOMS['van-hoa']={open(root,id){
  const sau=suBy(id); if(sau) return suMo(root,sau); const v=vhBy(id); if(!v) return lost(root); const P='vh-'+id, con=thuSVG(VHBAN[id]), Q=v.do, ke=VANHOA[(VANHOA.indexOf(v)+1)%VANHOA.length], h=cuaNoi('#chat-vh-'+id), hoi=v.hoi||null, nuoc=hoi?'Việt Nam':'nước '+v.n;
  const el=frame(root,{title:v.ten,sk:'nghe',tem:' ',back:['#van-hoa','Văn hoá']}), dau=$('.rhead',root);
  dau.classList.add('vnh-h'); root.firstElementChild.style.setProperty('--mau',v.mau); $('h1',dau).classList.add('vt');
  dau.insertAdjacentHTML('afterbegin',dungCanh(v.canh,'vhn','',TROI.khinh('vhna',1,CANHMO[v.canh].bong)));
  $('.rtop',dau).insertAdjacentHTML('afterend',`<button type="button" class="vnh-bub" data-act="nghe" data-p="${P}" data-t="${esc(v.chao[0])}">${ico('play')}<span class="tx1"><b lang="en">${esc(v.chao[0])}</b><small>${esc(v.chao[1])}</small></span></button>`);
  el.innerHTML=`<div class="vnh-tom">${con}<p>${esc(v.mot)}</p></div>
  ${hoi?`<section class="row1"><h2 class="sh">12 câu bạn nước ngoài hay hỏi</h2><p class="shs">Nghe câu hỏi, tự trả lời thành tiếng trước, rồi mới mở câu mẫu.</p>${hoi.map(([q,qv,a,av],i)=>`<details class="hop vnh-hoi"><summary><span><b lang="en">${esc(q)}</b><small>${esc(qv)}</small></span><button type="button" class="ib" data-act="nghe" data-p="${P}" data-t="${esc(q)}" aria-label="Nghe câu hỏi ${i+1}">${ico('play')}</button></summary>${vhLoi(a,av,P)}</details>`).join('')}</section>`
  :`${rail('Hiểu trong một phút','',v.hieu.map(([t,y])=>`<li><h3>${esc(t)}</h3><p>${esc(y)}</p></li>`),{cls:'vnh-l'})}
  ${rail('Cách người ta nói chuyện','',v.noi.map(([t,y,en,vi])=>`<li><h3>${esc(t)}</h3><p>${esc(y)}</p>${vhLoi(en,vi,P)}</li>`),{cls:'vnh-l rong',sub:id==='uc'?'Đọc xong thì nghe câu mẫu, rồi nói theo. Câu mẫu đọc giọng Anh, giọng Úc thật thì nghe trong video cuối trang.':'Đọc xong thì nghe câu mẫu, rồi nói theo.'})}
  <section class="row1"><h2 class="sh">Nên và không nên</h2><div class="card vnh-nen"><div><h3>Nên</h3><ul>${v.nen.map(x=>`<li>${ico('check')}<span>${esc(x)}</span></li>`).join('')}</ul></div><div class="khong"><h3>Không nên</h3><ul>${v.khong.map(x=>`<li>${ico('x')}<span>${esc(x)}</span></li>`).join('')}</ul></div></div></section>
  ${rail('Câu mình hay nói, người ta nghe khác','',v.vuong.map(([s,y,en,vi])=>`<li><p class="vnh-hay" lang="en">${ico('x')}<span>${esc(s)}</span></p><p>${esc(y)}</p><h4>Nói lại cho trúng</h4>${vhLoi(en,vi,P)}</li>`),{cls:'vnh-l rong'})}
  ${rail(`Từ nghe hoài ở ${nuoc}`,'',v.tu.map(([w,m,en,vi])=>`<li><p class="vnh-w"><button type="button" class="w" lang="en" data-pw="${esc(w)}">${esc(w)}</button><small>${esc(m)}</small></p><p class="en" lang="en">${plainWords(en)}</p><p class="vi">${esc(vi)}</p>${vhNut(en,vi,P)}</li>`),{cls:'vnh-l hai',sub:'Chạm vào từ để xem cách đọc và lưu vào sổ.'})}
  ${rail('Ngày vui trong năm','',v.le.map(([d,t,y,en,vi])=>{ const [so,th]=VHTHANG(d); return `<li><div class="vnh-ngay"><span class="to"><small>${th}</small><b>${so}</b></span><div><h3>${esc(t)}</h3><small>${esc(d)}</small></div></div><p>${esc(y)}</p>${vhLoi(en,vi,P)}</li>` }),{cls:'vnh-l rong'})}`}
  <section class="row1" id="vnh-do"><h2 class="sh">Bạn sẽ làm gì?</h2><p class="shs">${Q.length} tình huống. Trúng từ 3 trở lên là được đóng dấu vào hộ chiếu.</p><div class="card vnh-do"></div></section>
  ${rail(hoi?'Người nước ngoài nói về Việt Nam':`Nghe người thật nói về ${nuoc}`,'',v.vd.map(k=>vidCard('k-'+k)),{sub:'Chạy ngay trong app, có phụ đề Anh và Việt.'})}
  <div class="btns vnh-cuoi"><a class="btn big" href="${esc(h)}"${ngoai(h)}>${ico('chat')}<span>Trò chuyện với ${tenThay()} về ${nuoc}</span></a><a class="btn big line" href="#van-hoa-${ke.id}">${ico('next')}<span>${ke.hoi?'Tới lượt bạn kể về Việt Nam':'Đi tiếp: '+esc(ke.ten)}</span></a></div>`;
  const D=vhDoVui($('.vnh-do',el),{v,dat:3,goi:'Tình huống',ra:()=>Q.map(([t,L,k,y,en,vi])=>({hoi:esc(t),chon:L,dung:k,giai:esc(y),them:vhLoi(en,vi,P)}))});
  acts(root,{nghe:(b,e)=>{ e.preventDefault(); vhNghe(b) },noi:vhNoi,mark:b=>markVid(b),...D});
  vhTu(el); clips.ready(P); // tải sẵn giọng đọc của trang, bấm là nghe ngay
}};

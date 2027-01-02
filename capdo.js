// Mười cấp độ, thử thách mỗi ngày và quà (trang #cap-do). Điểm tính thẳng từ sổ học: 1 phút học 1 điểm, mỗi ngày học 10, mỗi huy hiệu 50, mỗi thử thách 5, đủ ba thử thách thêm 15.
// Lên cấp thì mở thêm con vật, phụ kiện cho hình đại diện (phukien.js) và bài thưởng. Thứ người học đang dùng từ trước thì không khoá lại.
// prog/cap: c cấp cao nhất đã mở quà, q {ngày: số thử thách đã xong}, cu [hình đại diện có từ trước khi có cấp độ]
const CAPDO = [ // [điểm, tên tiếng Anh, nghĩa, màu, con vật mở ở cấp này]; phụ kiện của từng cấp ghi trong PHUKIEN
 [0,'First Words','Những tiếng đầu tiên','#5d7596',['bara','meo','cho','tho','gau','fio']],
 [60,'Open Ears','Tai mở dần','#237f49',['truc','en','vit']],
 [200,'Brave Voice','Dám mở miệng','#0f7d79',['koala','canh','chuot']],
 [500,'Small Talker','Bắt chuyện được rồi','#1f6fd0',['mui','cu']],
 [1100,'Storyteller','Kể chuyện có duyên','#5058dc',['ho','nhim']],
 [2200,'Movie Buff','Xem phim bằng tai','#8a4bd4',['ech','heo']],
 [4000,'Quick Thinker','Bật ra không cần dịch','#c2357f',['huou','soi']],
 [6500,'Confident Speaker','Nói trôi chảy, tự tin','#cf3f2e',['khunglong']],
 [10000,'Globetrotter','Đi đâu cũng nói được','#a85f08',['kylan','sutu']],
 [15000,'Living Legend','Huyền thoại Fluentia','#8f6a00',['rong']]
];
const TTDIEM = n=>n*5+(n>=3?15:0);
const capKe = ()=>{ const g=doc('prog','miles')||{}, q=doc('prog','cap')?.q||{}; return {phut:Math.floor(total(dayMin)),ngay:Object.values(DB.days).filter(okDay).length,huy:MILES.filter(m=>g[m[0]]).length,thu:sum(Object.values(q).map(TTDIEM))} };
const capDiem = ()=>{ const k=capKe(); return k.phut+k.ngay*10+k.huy*50+k.thu };
// cấp đang đứng: n cấp, d điểm, tu tới con bao nhiêu điểm nữa, p phần đường đã đi trong cấp này
const capNay = ()=>{ const d=capDiem(); let n=1; while(n<10&&d>=CAPDO[n][0]) n++; const a=CAPDO[n-1][0], b=CAPDO[n]?.[0]; return {n,d,toi:b,con:b?b-d:0,p:b?clamp((d-a)/(b-a),0,1):1,ten:CAPDO[n-1][1],vi:CAPDO[n-1][2],mau:CAPDO[n-1][3]} };
const capCua = m=>{ const [c,x]=String(m).split('+'), i=CAPDO.findIndex(k=>k[4].includes(c)); return Math.max(i+1,PHUKIEN[x]?.[1]||1) }; // cấp cần có để dùng hình này
const capCo = (m,n=capNay().n)=>capCua(m)<=n||(doc('prog','cap')?.cu||[]).includes(m)||hoSo().mat===m;
const capCon = n=>{ const d=CAPDO[n-1][0]-capDiem(); return `Mở ở cấp ${n}. Còn ${vnum(Math.max(1,d))} điểm nữa.` };

// huy hiệu cấp độ: khối sáu cạnh có số. Từ cấp 4 thêm sao, từ cấp 7 thêm cánh, cấp 10 đội vương miện
const capHuy = (n,cls='')=>{ const c=CAPDO[n-1][3], H=y=>`M48 ${18+y}L76 ${34+y}V${66+y}L48 ${82+y}L20 ${66+y}V${34+y}Z`, canh=n>6?guong2(`<path d="M26 40C12 38 2 28 1 13C9 20 16 21 22 21C14 23 9 24 6 24C12 33 20 34 26 33Z" fill="#fff"/><path d="M24 54C12 54 4 47 1 37C9 41 16 41 24 41Z" fill="#fff"/><path d="M24 66C15 67 9 62 7 55C13 57 18 56 24 54Z" fill="#fff"/>`):'';
  return `<svg class="cdo-huy ${cls}" viewBox="0 0 96 96" aria-hidden="true">${canh?`<g stroke="${c}" stroke-width="2.600" stroke-linejoin="round">${canh}</g>`:''}<path d="${H(5)}" fill="${c}" stroke="${c}" stroke-width="9" stroke-linejoin="round"/><path d="${H(5)}" fill="#0b1530" stroke="#0b1530" stroke-width="9" stroke-linejoin="round" opacity=".28"/><path d="${H(0)}" fill="${c}" stroke="${c}" stroke-width="9" stroke-linejoin="round"/><path d="M48 24L70.500 37V63L48 76L25.500 63V37Z" fill="none" stroke="#fff" stroke-width="2.600" stroke-linejoin="round" opacity=".55"/><text x="48" y="${n>3?64:62}" text-anchor="middle" font-size="${n>9?31:35}" font-weight="800" fill="#fff">${n}</text>${n>9?'<path d="M27 25L23 3L37 13L48 -1L59 13L73 3L69 25Q48 31 27 25Z" fill="#ffc531" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>':n>3?`<g stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${sao5(48,17,13,'#ffc531').replace('/>',' style="paint-order:stroke"/>')}</g>`:''}</svg>` };
const guong2 = s=>`${s}<g transform="matrix(-1 0 0 1 96 0)">${s}</g>`;
const capSo = (n=capNay().n)=>`<i class="cdo-so" style="--c:${CAPDO[n-1][3]}" aria-hidden="true">${n}</i>`;
const capKeo = C=>`<i class="cdo-keo" role="img" aria-label="${Math.round(C.p*100)}% đường lên cấp tiếp theo"><i style="width:${(C.p*100).toFixed(1)}%;background:${C.mau}"></i></i>`;
const capLoi = C=>C.toi?`Còn ${vnum(C.con)} điểm nữa lên cấp ${C.n+1}`:'Bạn đang ở cấp cao nhất';

// ---- chọn hình đại diện: con vật và phụ kiện, thứ đã mở đứng trước, thứ còn khoá ghi cấp mở ----
const THUTHU = [...CAPDO.flatMap(c=>c[4])];
const matNut = (m,dang,n,ten)=>{ const co=capCo(m,n); return `<button type="button" ${co?`data-m="mat:${m}" data-act="mat" data-v="${m}"`:`data-m="khoa:${capCua(m)}" data-act="matkhoa" data-v="${capCua(m)}"`} aria-pressed="${dang}" class="${co?'':'khoa'}" aria-label="${esc(ten)}${co?'':`, mở ở cấp ${capCua(m)}`}">${thuSVG(m)}${co?'':`<i>${ico('khoa')}${capCua(m)}</i>`}</button>` };
const xepMo = (L,n)=>[...L.filter(m=>capCo(m,n)),...L.filter(m=>!capCo(m,n))];
const matChon = (mat='bara',n=capNay().n)=>{ const c=thuCo(mat); return `<div class="mc-mat">${xepMo(THUTHU,n).map(k=>matNut(k,k===c,n,`Hình ${THUTHU.indexOf(k)+1}`)).join('')}</div>` };
const pkChon = (mat='bara',n=capNay().n)=>{ const c=thuCo(mat), x=pkCo(mat), co=k=>PHUKIEN[k][1]<=n||k===x, L=Object.keys(PHUKIEN); return `<div class="mc-mat mc-pk"><button type="button" data-m="pk:" data-act="pk" data-v="" aria-pressed="${!x}" aria-label="Không đội gì">${thuSVG(c)}</button>${[...L.filter(co),...L.filter(k=>!co(k))].map(k=>`<button type="button" ${co(k)?`data-m="pk:${k}" data-act="pk" data-v="${k}"`:`data-m="khoa:${PHUKIEN[k][1]}" data-act="matkhoa" data-v="${PHUKIEN[k][1]}"`} aria-pressed="${k===x}" class="${co(k)?'':'khoa'}" aria-label="${esc(PHUKIEN[k][0])}${co(k)?'':`, mở ở cấp ${PHUKIEN[k][1]}`}">${thuSVG(c+'+'+k)}${co(k)?'':`<i>${ico('khoa')}${PHUKIEN[k][1]}</i>`}</button>`).join('')}</div>` };
const matGhep = (mat,o)=>{ const c='c' in o?o.c:thuCo(mat), x='x' in o?o.x:pkCo(mat); return x?c+'+'+x:c };

// ---- thử thách mỗi ngày: một việc nghe, một việc nói, một việc về từ hoặc đọc viết. Số đếm lấy từ sổ học của hôm nay ----
const ptNay = (...K)=>sum(K.map(k=>(today().pts?.[k]||[]).length));
const TTVIEC = [ // [mã, hình, tên, trang mở ra, cần bao nhiêu, đơn vị, đếm()]
 [['nghe','ear','Nghe 3 phút',()=>'#nghe',3,'phút',()=>(today().m?.nghe||0)/60],['phim','film','Xem một cảnh phim',()=>'#phim-anh',1,'cảnh',()=>docs('videos').filter(v=>/^f-/.test(v.id)&&v.last===TODAY).length],['tai','ear','Luyện tai một bài',()=>'#tai',1,'bài',()=>ptNay('tai','ear')],['chep','pen','Chép một đoạn phim',()=>'#chep',1,'đoạn',()=>ptNay('dict')]],
 [['theo','mic','Nói theo 5 câu',()=>'#shadowing',5,'câu',()=>ptNay('bong','say')],['px','bolt','Phản xạ 5 câu',()=>'#phan-xa-nay',5,'câu',()=>ptNay('react')],['mieng','talk','Nói 40 từ ra miệng',()=>'#noi',40,'từ',()=>today().w||0],['chat','chat','Trò chuyện 3 lượt',()=>cuaNoi(),3,'lượt',()=>sum(docs('talks').filter(t=>t.day===TODAY).map(t=>(t.log||[]).filter(x=>x.me).length))]],
 [['on','cards','Ôn 5 từ',()=>dueCards().length?'#cum-tu':'#kho',5,'từ',()=>docs('cards').filter(c=>c.hom===TODAY).length],['doc','book','Đọc một bài ngắn',()=>'#doc-viet',1,'bài',()=>ptNay('read')],['viet','pen','Viết một trang nhật ký',()=>'#nhat-ky',1,'trang',()=>doc('journal','j-'+TODAY)?.t?1:0]]
];
const ttNay = ()=>{ const i=Math.abs(ddiff(YEAR0,TODAY)); return TTVIEC.map((L,k)=>L[(i+k*(1+Math.floor(i/12)))%L.length]).map(([id,ic,ten,di,can,dv,dem])=>{ const co=Math.min(can,Math.floor(dem())); return {id,ic,ten,di:di(),can,dv,co,xong:co>=can} }) };
// ghi số thử thách đã xong trong ngày; app.js gọi mỗi lần đổi trang. Vừa xong thêm một việc thì báo điểm
function ttGhi(){ const n=ttNay().filter(t=>t.xong).length, cu=doc('prog','cap')?.q?.[TODAY]||0; if(n<=cu) return; mut('prog','cap',p=>{ p.q={...p.q,[TODAY]:n} }); if(!tapTrung()) setTimeout(()=>toast(n>2?`Xong cả ba thử thách hôm nay: thêm ${TTDIEM(3)-TTDIEM(cu)} điểm.`:`Xong ${n} trên 3 thử thách hôm nay: thêm ${TTDIEM(n)-TTDIEM(cu)} điểm.`),500) }
const ttVong = t=>`<span class="cdo-vg ${t.xong?'xong':''}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26"/>${t.co?`<circle class="v" cx="30" cy="30" r="26" pathLength="100" stroke-dasharray="${(t.co/t.can*100).toFixed(1)} 100"/>`:''}</svg>${ico(t.xong?'check':t.ic)}</span>`;
const ttDS = T=>`<ul class="cdo-tt">${T.map(t=>`<li><a href="${esc(t.di)}"${ngoai(t.di)}>${ttVong(t)}<b>${t.ten}</b><small>${t.xong?'Xong':`${t.co} trên ${t.can} ${t.dv}`}</small></a></li>`).join('')}</ul>`;
// thẻ ở trang Hôm nay
const ttThe = ()=>{ const T=ttNay(), n=T.filter(t=>t.xong).length; return `<section class="card cdo-tha"><h2><a href="#cap-do">Thử thách hôm nay${ico('right')}</a><em>${n>2?`Đủ ${TTDIEM(3)} điểm`:`${n} trên 3`}</em></h2>${ttDS(T)}</section>` };

// ---- mở quà lúc lên cấp ----
const capQua = n=>({thu:CAPDO[n-1][4],pk:Object.keys(PHUKIEN).filter(k=>PHUKIEN[k][1]===n),phim:tngCua(n)});
function capMung(ve){
  const p=doc('prog','cap')||{}, C=capNay(); if(p.c===undefined&&!p.cu) mut('prog','cap',x=>{ x.cu=hoSo().mat?[hoSo().mat]:[]; if(C.n===1) x.c=1 }); if(C.n<=(p.c||0)||C.n===1||ls.get('cap-im')||tapTrung()) return;
  if($('#sheet').open||$('.md')||document.body.matches('.inroom,.chaom')||document.hidden) return;
  const moi=!p.c, L=[]; for(let n=Math.max(2,(p.c||1)+1);n<=C.n;n++) L.push(capQua(n)); const c=thuCo(hoSo().mat), thu=L.flatMap(q=>q.thu), pk=L.flatMap(q=>q.pk), phim=[...(moi?tngCua(1):[]),...L.flatMap(q=>q.phim)]; mut('prog','cap',x=>{ x.c=C.n });
  const nut=(m,ten)=>`<button type="button" data-mat="${m}" aria-label="Dùng hình ${esc(ten)}">${thuSVG(m)}</button>`;
  const d=sheet(`<div class="cdo-mung"><div class="cdo-canh">${veCanh('phao')}</div>${capHuy(C.n,'to')}<h2 class="vt" style="--mau:${C.mau}">Cấp ${C.n}</h2><p class="cdo-ten"><b lang="en">${C.ten}</b><span>${C.vi}</span></p><p>${moi?`Fluentia giờ có mười cấp độ. Tính cả những gì bạn đã học, bạn đứng ngay cấp ${C.n}.`:'Bạn vừa lên cấp. Bara mừng quá!'} Quà của bạn đây, chạm vào hình nào là dùng luôn hình đó.</p><h3>Hình đại diện mới</h3><div class="cdo-qua">${thu.map((m,i)=>nut(m,`${i+1}`)).join('')}</div><h3>Phụ kiện mới</h3><div class="cdo-qua">${pk.map(x=>nut(c+'+'+x,PHUKIEN[x][0])).join('')}</div>${phim.length?`<h3>Phim thưởng mới</h3><div class="cdo-phim">${phim.slice(0,4).map(k=>tngNho(k,true)).join('')}</div>${phim.length>4?`<p><a href="#phut">Xem cả ${phim.length} phim ${ico('right')}</a></p>`:''}`:''}<div class="btns"><button type="button" class="btn big" data-dong><span>Học tiếp thôi</span></button><a class="btn soft" href="#cap-do"><span>Xem mười cấp</span></a></div></div>`,d=>{ giayMau($('.in',d),3600) });
  d.onclick=e=>{ const b=e.target.closest('[data-mat]'); if(e.target.closest('[data-dong]')) return shut(); if(!b) return; const m=b.dataset.mat; mut('conf','conf',c=>{ c.hs={...c.hs,mat:m} }); $$('[data-mat]',d).forEach(x=>x.setAttribute('aria-pressed',x===b)); toast('Đã đổi hình đại diện.'); ve?.() };
}
const capSau = ve=>setTimeout(()=>{ if(/^#(hom-nay|ho-so|cap-do)?$/.test(location.hash)) capMung(ve) },700); // ve: vẽ lại trang đang mở sau khi đổi hình

// ---- trang Cấp độ ----
VIEWS['cap-do']={open(root){
  const draw=()=>{ const C=capNay(), K=capKe(), T=ttNay(), h=hoSo(), c=thuCo(h.mat);
    root.innerHTML=`<header class="vh1 thc-dau"><div class="anh">${veCanh('sankhau')}<div class="wide"><h1 class="vt" style="--mau:#6a3fc4">Cấp độ</h1>${bara('mung',{chu:'Lên nào!'})}</div></div><div class="wide duoi"><div class="card cdo-toi">${capHuy(C.n)}<div><h2 lang="en">${C.ten}</h2><p>${C.vi}</p>${capKeo(C)}<p><b>${vnum(C.d)} điểm.</b> ${capLoi(C)}.</p></div></div></div></header>
    <div class="wide sec cdo"><section class="row1"><h2 class="sh">Thử thách hôm nay</h2><p class="shs">Ba việc ngắn, chừng 5 phút. Mỗi việc 5 điểm, xong cả ba được ${TTDIEM(3)} điểm.</p><div class="card cdo-tha">${ttDS(T)}</div></section>
    <section class="row1"><h2 class="sh">Mười cấp, mười lần mở quà</h2><p class="shs">Mỗi cấp mở thêm con vật, phụ kiện và hai phim một phút. Chạm vào hình đã mở để dùng.</p><ol class="cdo-bac">${CAPDO.map((x,i)=>{ const n=i+1, mo=n<=C.n, q=capQua(n), nut=(m,ten)=>mo||capCo(m,C.n)?`<button type="button" data-act="mat" data-v="${m}" aria-pressed="${h.mat===m}" aria-label="Dùng hình ${esc(ten)}">${thuSVG(m)}</button>`:`<span class="khoa">${thuSVG(m)}</span>`; return `<li class="card ${n===C.n?'nay':mo?'mo':'xa'}">${capHuy(n)}<div><h3 lang="en">${x[1]}</h3><p>${x[2]}</p><small>${n===C.n?'Bạn đang ở đây':mo?'Đã mở':`${ico('khoa')}Từ ${vnum(x[0])} điểm`}</small></div><div class="cdo-qua">${q.thu.map((m,j)=>nut(m,`${THUTHU.indexOf(m)+1}`)).join('')}${q.pk.map(k=>nut(c+'+'+k,PHUKIEN[k][0])).join('')}</div>${q.phim.length?`<div class="cdo-phim">${q.phim.map(k=>tngNho(k,mo)).join('')}</div>`:''}</li>` }).join('')}</ol></section>
    <section class="row1"><h2 class="sh">Điểm từ đâu ra</h2><ul class="card cdo-diem">${[['ear','Mỗi phút học, 1 điểm',`${vnum(K.phut)} phút`,K.phut],['cal','Mỗi ngày học, 10 điểm',`${vnum(K.ngay)} ngày`,K.ngay*10],['star','Mỗi huy hiệu, 50 điểm',`${vnum(K.huy)} huy hiệu`,K.huy*50],['bolt','Thử thách mỗi ngày',`tới ${TTDIEM(3)} điểm một ngày`,K.thu]].map(([i,t,s,v])=>`<li>${ico(i)}<span><b>${t}</b><small>${s}</small></span><em>${vnum(v)}</em></li>`).join('')}</ul><p class="btns"><a class="btn soft" href="#chao-4"><span>Đổi hình đại diện</span></a><a class="btn soft" href="#ho-so"><span>Xem huy hiệu</span></a></p></section></div>`;
    acts(root,{mat:b=>{ if(!conf('hs')) return location.hash='#chao'; mut('conf','conf',c=>{ c.hs={...c.hs,mat:b.dataset.v} }); const y=scrollY; draw(); scrollTo(0,y); toast('Đã đổi hình đại diện.') }}) };
  draw(); capSau(draw); return {redraw:draw};
}};

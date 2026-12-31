// Phòng âm nhạc: trang chọn bài (#am-nhac), trang của từng bài (#am-nhac-<mã>), trò Bắt từ (#bat-tu-<mã>) và phòng hát karaoke (#hat-<mã>).
// Bài hát ở amnhac.js, trình phát ở player.js (open có thêm nhac và hat). Lời của bài trên YouTube không nằm trong app: đó là phụ đề làm trên máy người học, hoặc chữ sẵn có của YouTube.
// Tiến độ ghi ở prog/nhac: mã bài → {n: số câu đã nghe (bài của app), b: bắt được nhiều nhất mấy từ, h: hát hết bài mấy lần, k: mức hát khó nhất đã qua, d: ngày gần nhất}
const MAUN = {mua:'#b3161f',cham:'#1d5fd6',yeu:'#c9275f',ke:'#0b7a55',suc:'#b8440a',vui:'#8a1fb0',ban:'#0b7285',phim:'#4b35b5',anh:'#1c4a9c'};
const bhMa = b=>b.yt||b.id, bhMau = b=>b.mau||MAUN[b.nh], bhGhi = b=>doc('prog','nhac')?.[bhMa(b)]||{};
const bhLuu = (b,f)=>mut('prog','nhac',m=>{ const x=m[bhMa(b)]??={}; f(x); x.d=TODAY });
// ba bước của một bài: nghe hiểu, bắt từ (được sáu từ trở lên), hát hết bài
const bhBuoc = b=>{ const g=bhGhi(b); return [b.yt?seen('k-'+b.yt):(g.n||0)>=6,(g.b||0)>=6,(g.h||0)>0] };
const bhAnh = (b,n)=>b.yt?vidPhoto(vid('k-'+b.yt)):vhCanh(b.canh,n);
const diaSVG = mau=>`<svg class="nhd-dia" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#17151f"/>${[89,81,73,65,57,49].map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="#302d3d" stroke-width="1.700"/>`).join('')}<path d="M100 10A90 90 0 0 1 163 36L133 66A48 48 0 0 0 100 52ZM100 190A90 90 0 0 1 37 164L67 134A48 48 0 0 0 100 148Z" fill="#fff" opacity=".13"/><circle cx="100" cy="100" r="36" fill="${mau}"/><circle cx="100" cy="100" r="27" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/><path d="M92 82v-11l16-4v11" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="100" r="6" fill="#fff"/></svg>`;
const bhThe = b=>{ const x=bhBuoc(b).filter(Boolean).length; return `<li class="cd nhd-the ${x===3?'done':''}"><a href="#am-nhac-${bhMa(b)}"><span class="nhd-bia">${diaSVG(bhMau(b))}<span class="im">${bhAnh(b,'t'+bhMa(b))}${x===3?`<u>${ico('check')}</u>`:''}</span></span><b lang="en">${esc(b.n)}</b><span class="nhd-ca">${esc(b.ca)}</span><span class="ft">${lvTag(b.lv)}<span>${x===3?'Hát được rồi':x?`Xong ${x} trong 3 bước`:b.yt?'Giọng '+ACC[b.acc]:'Có sẵn chữ'}</span></span></a></li>` };
// bài của hôm nay: ngày lễ có bài riêng, còn lại mỗi ngày một bài, bài dễ trước bài khó. Gần Tết thì ba ngày một lần là bài Tết của app
const LEHAT = {'01-01':'3Uo0JAUWijM','12-31':'3Uo0JAUWijM','12-24':'E8gmARGvPlI','12-25':'aAkMkVFwAoo','02-14':'2Vv-BfVoq4g'};
const bhNay = ()=>{ const le=LEHAT[TODAY.slice(5)], i=Math.abs(ddiff(YEAR0,TODAY)); if(le) return bhBy(le); if(muaDang()==='tet'&&i%3===0) return bhBy(i%2?'tet':'hoa'); const L=BAIHAT.filter(b=>b.nh!=='mua'), A=L.filter(b=>b.lv<'B'), B=L.filter(b=>b.lv>='B'), j=i%L.length; return j<A.length?A[j*13%A.length]:B[(j-A.length)*13%B.length] };
const bhNhom = ()=>/^(12|01)$/.test(TODAY.slice(5,7))?NHOMH:[...NHOMH.slice(1),NHOMH[0]];
// hàng ngang ở trang Nghe: bài hôm nay đứng đầu, rồi mỗi nhóm một bài
const nhHang = ()=>{ const n=bhNay(); return rail('Phòng âm nhạc','#am-nhac',[n,...BHAPP.slice(0,2),...bhNhom().map(g=>BAIHAT.find(b=>b.nh===g[0]&&b!==n&&!bhBuoc(b)[2]))].filter((b,i,L)=>b&&L.indexOf(b)===i).map(bhThe),{cls:'nhd-r',sub:'Nghe hiểu, bắt từ, rồi hát theo như karaoke.'}) };

// ---- chữ karaoke ----
const KIEUHAT = {du:['Đủ chữ','Màu chạy tới đâu, hát tới đó.'],lo:['Đục lỗ','Vài từ bị che. Hát qua rồi chữ mới hiện.'],tat:['Thuộc lòng','Chỉ còn chữ cái đầu của mỗi từ.']};
// câu hát tách thành từng từ kèm giờ. Bài của app có giờ từng âm; bài khác thì chia theo độ dài của từ
const karaTu = x=>{ if(x.w) return x.w.map(S=>({t:S.map(s=>s[0]).join(''),S})); const W=x.t.split(/\s+/), n=W.map(w=>w.replace(/[^\p{L}\d]/gu,'').length+1.6), g=Math.max(.2,x.b-x.a-.05)/n.reduce((a,b)=>a+b,0); let a=x.a; return W.map((w,i)=>({t:w,S:[[w,a,a+=n[i]*g]]})) };
// mức Đục lỗ che chừng một phần ba số từ, từ dài trước, hai từ liền nhau thì chỉ che một. Cùng một câu thì lần nào cũng che đúng các từ đó
const karaChe = W=>{ const L=W.map((w,i)=>[i,w.t.replace(/[^a-z]/gi,'').length]).filter(x=>x[1]>2).sort((a,b)=>b[1]-a[1]||b[0]-a[0]), S=new Set(), n=Math.max(1,Math.round(W.length*.32)); for(const [i] of L) if(S.size<n&&!S.has(i-1)&&!S.has(i+1)) S.add(i); return S };
// o: ô chữ dưới hình. Trả về hàm nhận giây đang phát, gọi mười lần mỗi giây: câu đang hát to, màu chạy theo từng từ, câu kế mờ ở dưới, ba chấm đếm nhịp trước khi vào câu
function karaDe(o,L,vi,kieu='du'){
  let cu=-1, W=[], E=[], ch=''; o.classList.remove('hai','dai');
  const chu=(W,the)=>{ const C=kieu==='lo'?karaChe(W):null; return W.map((w,i)=>{ const che=kieu==='tat'?w.t.replace(/[^a-z]/gi,'').length>1:!!C?.has(i), S=w.S.map(([s],j)=>`<i>${che&&kieu==='tat'?`${j?'':esc(s[0])}<u>${esc(j?s:s.slice(1))}</u>`:esc(s)}</i>`).join(''); return the?`<button type="button" class="w${che?' che':''}${che&&kieu==='tat'?' dau':''}" data-pw="${esc(w.t)}">${S}</button>`:`<span class="w${che?' che':''}${che&&kieu==='tat'?' dau':''}">${S}</span>` }).join(' ') };
  const ve=i=>{ const x=L[i], y=L[i+1]; cu=i; ch=''; W=karaTu(x); o.innerHTML=`<span class="nhcho" aria-hidden="true"><i></i><i></i><i></i></span><span class="nhc" lang="en">${chu(W,true)}</span>${vi&&x.vi?`<small class="vi">${esc(x.vi)}</small>`:''}${y?`<span class="nhk" lang="en">${chu(karaTu(y),false)}</span>`:''}`; let k=0; const T=$$('.nhc i',o); E=W.map((w,j)=>({w:$$('.nhc .w',o)[j],a:w.S[0][1],b:w.S.at(-1)[2],S:w.S.map(([,a,b])=>[T[k++],a,b,-1])})); vuaO(o) };
  if(!L.length) return ()=>{};
  return t=>{ let j=-1; while(j+1<L.length&&t>=L[j+1].a-.06) j++; const x=L[j], y=L[j+1], i=!x||y&&t>x.b+.5&&y.a-x.b>1.9?j+1:j; if(i!==cu) ve(i);
    const con=L[i].a-t, h=con>2.6?'n':con>.1?String(Math.min(3,Math.ceil(con/.68))):''; if(h!==ch){ ch=h; $('.nhcho',o).dataset.n=h }
    for(const e of E){ if(e.w.matches('.che:not(.tay)')) e.w.classList.toggle('mo1',t>e.b+.05); for(const s of e.S){ const p=t<=s[1]?0:t>=s[2]?100:Math.round((t-s[1])/(s[2]-s[1])*100); if(p!==s[3]){ s[3]=p; s[0].style.backgroundSize=p+'% 100%' } } } };
}

// ---- trang chọn bài ----
VIEWS['am-nhac']={open(root){
  let muc=cur.nho.muc||''; const LOC=[['','Tất cả'],['A','Dễ'],['B1','Vừa'],['B2','Khó'],['uk','Giọng Anh'],['us','Giọng Mỹ']], hop=b=>!muc||(muc==='uk'||muc==='us'?b.acc===muc:b.lv.startsWith(muc)), nay=bhNay();
  const dang=[...BAIHAT,...BHAPP].map(b=>[b,bhBuoc(b).filter(Boolean).length,bhGhi(b).d||vst('k-'+b.yt).last||'']).filter(x=>x[1]&&x[1]<3).sort((a,b)=>a[2]<b[2]?1:-1).slice(0,8).map(x=>x[0]);
  const kho=()=>bhNhom().map(([k,t,y])=>{ const L=BAIHAT.filter(b=>b.nh===k&&hop(b)); return L.length?rail(esc(t),'',L.map(bhThe),{cls:'nhd-r',sub:esc(y)}):'' }).join('');
  root.innerHTML=`<header class="vh1 thc-dau"><div class="anh">${veCanh('dianhac')}<div class="wide"><h1 class="vt" style="--mau:#c22a5b">Âm nhạc</h1>${bara('nghe',{chu:'Lên nhạc!'})}</div></div><div class="wide duoi"><p class="lead">Một bài hát nghe mười lần không chán, nên từ tự vào đầu. Mỗi bài ba bước: nghe hiểu, bắt từ, rồi hát theo.</p></div></header>
  <div class="wide sec"><section class="row1"><h2 class="sh">Bài hôm nay</h2><a class="card nhd-nay" href="#am-nhac-${bhMa(nay)}" style="--mau:${bhMau(nay)}"><span class="nhd-bia">${diaSVG(bhMau(nay))}<span class="im">${bhAnh(nay,'nay')}</span></span><span class="tx1"><b lang="en">${esc(nay.n)}</b><small>${esc(nay.ca)}</small><span>${esc(nay.s)}</span><i class="btn sm">${ico('play')}<span>Mở bài này</span></i></span></a></section>
  ${dang.length?rail('Đang học','',dang.map(bhThe),{cls:'nhd-r'}):''}
  ${rail('Hát ngay với app','',BHAPP.map(bhThe),{cls:'nhd-r',sub:'Ba bài do app tự viết. Chữ chạy đúng từng nốt, không cần khoá, không cần YouTube.'})}
  <section class="row1"><h2 class="sh">${BAIHAT.length} bài trên YouTube</h2><p class="shs">Video chính chủ, chạy ngay trong app.</p><div class="chips">${LOC.map(([k,t])=>`<button type="button" class="chip" data-act="loc" data-k="${k}" aria-pressed="${k===muc}">${t}</button>`).join('')}</div></section>
  <div class="nhd-kho">${kho()}</div>
  ${rail('Ca sĩ trả lời phỏng vấn','#thich-nhac',thTron(thBy('nhac'),12).map(k=>vidCard('k-'+k)),{sub:'Nghe họ kể chuyện viết bài, đi hát, rồi mở lại bài hát: thấy khác hẳn.'})}
  <section class="row1"><h2 class="sh">Không thấy bài bạn thích?</h2><div class="chips"><a class="chip" href="#tim">Tìm theo tên bài, ca sĩ</a><a class="chip" href="#video-cua-toi">Dán link YouTube của bạn</a><a class="chip" href="#thich-nhac">Câu hay nói về âm nhạc</a><a class="chip" href="#thich-kpop">K-pop</a><a class="chip" href="#thich-vpop">V-pop</a></div></section></div>`;
  acts(root,{mark:x=>markVid(x),loc:b=>{ muc=cur.nho.muc=b.dataset.k; $$('[data-act=loc]',root).forEach(x=>x.setAttribute('aria-pressed',x===b)); $('.nhd-kho',root).innerHTML=kho()||'<p class="tip">Chưa có bài nào như vậy.</p>' }});
}};

// phỏng vấn hoặc video khác của chính ca sĩ đó, dò theo tên trong tựa video
const bhPv = b=>{ const T=b.ca.split(/,| & | và | x | ft\.? | feat\.? /).map(x=>khongDau(x.trim())).filter(x=>x.length>3); return [...new Set([...['nhac','vpop','kpop','hai'].flatMap(x=>thBy(x).vd),...PVAN.flatMap(p=>p[3])])].filter(k=>{ const x=XVID.get('k-'+k)?.[1], s=x&&' '+khongDau(x[1]+' '+x[4])+' '; return s&&T.some(n=>new RegExp('[^a-z]'+n.replace(/[^a-z0-9 ]/g,'.')+'[^a-z]').test(s)) }) };

// ---- trang của một bài ----
ROOMS['am-nhac']={open(root,id){
  const b=bhBy(id); if(!b) return lost(root); const nha=!!b.am, g=NHOMH.find(x=>x[0]===b.nh), h=cuaNoi('#chat-bh-'+id), P='bh-'+id, noi=thBy('nhac').cau, cung=(nha?BHAPP:BAIHAT.filter(x=>x.nh===b.nh)).filter(x=>x!==b), pv=nha?[]:bhPv(b);
  const el=frame(root,{title:b.n,sk:'nghe',tem:' ',back:['#am-nhac','Âm nhạc']}), dau=$('.rhead',root); root.firstElementChild.style.setProperty('--mau',bhMau(b)); dau.classList.add('nhd-h'); if(b.n.length>19) dau.classList.add('dai'); $('h1',dau).className='vt';
  $('.rh1',dau).insertAdjacentHTML('beforebegin',`<div class="nhd-bia to">${diaSVG(bhMau(b))}<span class="im">${bhAnh(b,'to')}</span></div>`); $('h1',dau).insertAdjacentHTML('afterend',`<p class="nhd-ca">${esc(b.ca)}</p><p class="nhd-ft">${lvTag(b.lv)}<span>${b.dai}</span><span>${nha?'Nhạc và lời của app':'Giọng '+ACC[b.acc]}</span></p>`);
  const cau=nha?bhCau(b):[], ng=new Set();
  const buoc=()=>{ const X=bhBuoc(b), n=bhGhi(b), k=X.indexOf(false); $('.nhd-b',el).innerHTML=[[nha?'':'#xem-k-'+id,'Nghe và hiểu',nha?`Nghe từng câu ở dưới, nói theo. ${Math.min(6,n.n||0)}/6 câu`:'Ba lần: chữ Việt, chữ Anh, rồi tắt chữ'],['#bat-tu-'+id,'Bắt từ',n.b?`Bắt được nhiều nhất ${n.b} trong 8 từ`:'Nghe thấy từ nào thì chạm từ đó'],['#hat-'+id,'Hát theo',n.h?`Đã hát ${n.h} lần${n.k==='tat'?', thuộc lòng rồi':n.k==='lo'?', qua mức Đục lỗ':''}`:'Karaoke: chữ đổi màu theo tiếng hát']].map(([u,t,s],i)=>`<li class="${X[i]?'xong':i===k?'nay':''}"><${u?`a href="${u}"`:'button type="button" data-act="xuong"'}><i>${X[i]?ico('check'):i+1}</i><span class="tx1"><b>${t}</b><small>${esc(s)}</small></span>${ico(u?'next':'down')}</${u?'a':'button'}></li>`).join('') };
  el.innerHTML=`<p class="nhd-ke">${esc(b.s)}</p><ol class="card nhd-b"></ol>
  <section class="row1"><h2 class="sh">Tám từ để bắt</h2><p class="shs">Chạm vào từ để nghe và lưu vào sổ. Biết trước mấy từ này thì nghe ra ngay.</p><div class="chips thc-tu">${b.tu.map(([w,m])=>`<button type="button" class="chip" data-pw="${esc(w)}"><span lang="en">${esc(w)}</span><small>${esc(m)}</small></button>`).join('')}</div></section>
  ${nha?`<section class="row1 nhd-loi"><h2 class="sh">Lời bài hát</h2><p class="shs">Nghe đọc từng câu, bấm micro nói theo. Trơn miệng rồi hãy hát.</p><ul class="card thc-ds">${cau.map(([en,vi])=>`<li><button type="button" class="ib" data-act="nghe" data-p="${P}" data-t="${esc(en)}" aria-label="Nghe: ${esc(en)}">${ico('play')}</button><span class="tx1"><b lang="en">${plainWords(en)}</b><small>${esc(vi)}</small></span><button type="button" class="ib" data-act="noi" data-p="${P}" data-t="${esc(en)}" data-m="${esc(vi)}" aria-label="Nói theo: ${esc(en)}">${ico('mic')}</button></li>`).join('')}</ul></section>`
  :`<section class="row1"><h2 class="sh">Để ý khi nghe</h2><p class="card nhd-y">${esc(g[3])}</p></section>`}
  <section class="row1"><h2 class="sh">Kể về bài này</h2><p class="shs">Nghe xong thì nói ra. Ba câu này dùng được cho mọi bài hát.</p><ul class="card thc-ds">${[1,5,2].map(i=>noi[i]).map(([en,vi])=>`<li><button type="button" class="ib" data-act="nghe" data-p="th-nhac" data-t="${esc(en)}" aria-label="Nghe: ${esc(en)}">${ico('play')}</button><span class="tx1"><b lang="en">${plainWords(en)}</b><small>${esc(vi)}</small></span><button type="button" class="ib" data-act="noi" data-p="th-nhac" data-t="${esc(en)}" data-m="${esc(vi)}" aria-label="Nói theo: ${esc(en)}">${ico('mic')}</button></li>`).join('')}</ul><div class="btns"><a class="btn big" href="${esc(h)}"${ngoai(h)}>${ico('chat')}<span>Nói chuyện với ${tenThay()} về bài này</span></a></div></section>
  ${pv.length?rail('Nghe '+esc(b.ca)+' nói chuyện','',pv.map(k=>vidCard('k-'+k)),{sub:'Cùng một người, lúc hát và lúc nói khác nhau thế nào?'}):''}
  ${rail(nha?'Bài khác của app':esc(g[1]),'',cung.map(bhThe),{cls:'nhd-r'})}`;
  buoc(); vhTu(el); acts(root,{mark:x=>markVid(x),xuong:()=>$('.nhd-loi',el).scrollIntoView({behavior:still?'auto':'smooth'}),noi:vhNoi,nghe:x=>{ if(nha&&x.dataset.p===P&&!ng.has(x.dataset.t)){ ng.add(x.dataset.t); if(ng.size>(bhGhi(b).n||0)){ bhLuu(b,m=>{ m.n=ng.size }); buoc() } } vhNghe(x) }}); if(nha) clips.ready(P);
}};

// ---- Bắt từ: bài hát chạy, nghe thấy từ nào thì chạm từ đó. Mười hai ô: tám từ có thật, hai từ nghe na ná, hai từ không liên quan ----
ROOMS['bat-tu']={open(root,id){
  const b=bhBy(id); if(!b) return lost(root); const nha=!!b.am, co=tube.ok(b), that=b.tu.map(x=>x[0]), O=shuffle([...that,...b.nhai,...shuffle(TULAC).slice(0,2)]), bat=new Map(); let xong=false, L=nha?bhDong(b):[];
  const el=frame(root,{title:'Bắt từ',sk:'nghe',lead:`Nghe thấy từ nào thì chạm ngay từ đó. Coi chừng: có bốn từ không nằm trong bài.`,back:['#am-nhac-'+id,b.n]});
  el.innerHTML=`${co?'<div class="tube nhd-bt"></div>':`<div class="btns"><a class="btn big" href="https://www.youtube.com/watch?v=${b.yt}" target="_blank" rel="noopener">${ico('out')}<span>Mở bài này trên YouTube</span></a></div>`}<div class="nhd-ban"></div>`; const B=$('.nhd-ban',el);
  if(!nha) khoChu.lay(id).then(r=>{ L=r?.L||[] }).catch(()=>{}); // bài nào đã có phụ đề trên máy thì chỉ được từ đó nằm ở phút nào
  const cho=w=>L.find(x=>new RegExp('(^|[^a-z])'+w.replace(/[^a-z' -]/gi,'')+'($|[^a-z])','i').test(x.t));
  const ve=()=>{ const n=that.filter(w=>bat.has(w)).length, sai=[...bat.keys()].filter(w=>!that.includes(w)).length;
    B.innerHTML=`${xong?`<div class="nhd-kq" role="status">${bara(n>=6?'mung':'ngam',{chu:n>=6?'Tai thính!':'Nghe thêm nhé'})}<div><h2 tabindex="-1">Bắt được ${n} trong 8 từ</h2><p>${sai?`Có ${sai} từ không nằm trong bài.`:'Không bắt nhầm từ nào.'} ${n>=6?'Giờ hát theo được rồi.':'Nghe lại một lần nữa, từ nào vừa sót sẽ rõ hơn hẳn.'}</p></div></div>`:''}
    <ul class="nhd-o" aria-label="Các từ">${O.map(w=>{ const dung=that.includes(w), k=!xong?'':dung?bat.has(w)?'dung':'sot':bat.has(w)?'sai':'khong'; return `<li><button type="button" lang="en" data-act="bat" data-w="${esc(w)}" class="${k}" aria-pressed="${bat.has(w)}" ${xong&&!dung?'disabled':''}>${k==='dung'?ico('check'):k==='sai'?ico('x'):''}<span>${esc(w)}</span></button></li>` }).join('')}</ul>
    ${xong?`<ul class="card thc-ds">${b.tu.map(([w,m])=>{ const x=co&&cho(w); return `<li>${x?`<button type="button" class="ib" data-act="toi" data-t="${x.a}" aria-label="Nghe lại chỗ có từ ${esc(w)}">${ico('play')}</button>`:`<span class="nhd-t ${bat.has(w)?'dung':'sot'}">${ico(bat.has(w)?'check':'ear')}</span>`}<span class="tx1"><b lang="en">${plainWords(w)}</b><small>${esc(m)}${x?`, ở ${mmss(x.a)}`:''}</small></span></li>` }).join('')}</ul><div class="btns"><a class="btn big" href="#hat-${id}">${ico('nhac')}<span>Sang Hát theo</span></a><button type="button" class="btn soft" data-act="lai">${ico('redo')}<span>Chơi lại</span></button></div>`
    :`<div class="btns nhd-duoi"><p><b>${bat.size}</b> từ đã chạm</p><button type="button" class="btn big" data-act="xong" ${bat.size?'':'disabled'}>${ico('check')}<span>Xem kết quả</span></button></div>`}`; };
  const cham=()=>{ if(xong||!bat.size) return; xong=true; tube.pause(); const n=that.filter(w=>bat.has(w)).length; bhLuu(b,m=>{ m.b=Math.max(m.b||0,n) }); ve(); $('h2',B).focus({preventScroll:true}); B.scrollIntoView({block:'start',behavior:still?'auto':'smooth'}) };
  const mo=()=>{ if(co) tube.open($('.tube',el),nha?'bh-'+id:id,{title:`${b.n}, ${b.ca}`,nhac:nha?bhMay(b):null,auto:true,sec:secs(b.dai),on:m=>{ if(m.err){ tube.close(); $('.tube',el).outerHTML=bhLoi(b) } if(m.end) cham() }}) };
  vhTu(B); acts(root,{bat:x=>{ if(xong) return wordSheet(x.dataset.w); const w=x.dataset.w; bat.has(w)?bat.delete(w):bat.set(w,tube.luc()); x.setAttribute('aria-pressed',bat.has(w)); $('.nhd-duoi b',B).textContent=bat.size; $('[data-act=xong]',B).disabled=!bat.size },xong:cham,toi:x=>{ tube.toi(Math.max(0,+x.dataset.t-.4)); tube.chay(); $('.tube',el)?.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'}) },lai:()=>{ xong=false; bat.clear(); O.splice(0,O.length,...shuffle(O)); ve(); mo(); el.scrollIntoView({block:'start',behavior:still?'auto':'smooth'}) }});
  ve(); mo(); return ()=>tube.close();
}};
const bhLoi = b=>`<p class="note">Chủ bài này chỉ cho xem trên YouTube.</p><div class="btns"><a class="btn big" href="https://www.youtube.com/watch?v=${b.yt}" target="_blank" rel="noopener">${ico('out')}<span>Mở trên YouTube</span></a></div>`;
// bài của app đưa cho trình phát: tiếng trong thư mục audio, hình là cảnh vẽ có chú Bara bay ngang
const bhMay = b=>({...b,id:'bh-'+b.id,hinh:()=>dungCanh(b.canh,'hat','',TROI.khinh('hatb',1,{chu:'Fluentia',mu:b.canh==='nam'?'nam':'tet'}))});

// ---- Hát theo: karaoke ----
ROOMS.hat={open(root,id){
  const b=bhBy(id); if(!b) return lost(root); const nha=!!b.am, co=tube.ok(b); let kieu='du', got=0, het=false, dungP=null;
  const el=frame(root,{title:b.n,sk:'noi',lead:esc(b.ca),back:['#am-nhac-'+id,b.n]}); root.classList.add('nhdh'); root.classList.toggle('coi',co); if(nha) root.style.setProperty('--nen',b.bar); if(co&&xoay.duoc()) $('.rhead .wrap',root).insertAdjacentHTML('beforeend',nutXoay());
  el.innerHTML=`${co?'<div class="tube"></div>':bhLoi(b)}<div class="vb"></div>`; const D=$('.vb',el);
  const ve=()=>{ const ke={du:'lo',lo:'tat'}[kieu], n=bhGhi(b).h||0; D.innerHTML=`${het?`<div class="nhd-kq" role="status">${bara('mung',{chu:'Hay quá!'})}<div><h2 tabindex="-1">Hát hết bài rồi</h2><p>${n>1?`Bạn đã hát bài này ${n} lần. `:''}${ke?`Lần tới thử mức ${KIEUHAT[ke][0]}: ${KIEUHAT[ke][1][0].toLowerCase()+KIEUHAT[ke][1].slice(1)}`:'Không cần nhìn chữ nữa, bài này là của bạn.'}</p><div class="btns">${ke?`<button type="button" class="btn" data-act="lai" data-k="${ke}">${ico('redo')}<span>Hát lại, ${KIEUHAT[ke][0].toLowerCase()}</span></button>`:''}<a class="btn soft" href="#am-nhac">Chọn bài khác</a></div></div></div>`:''}
    <div class="nhd-kieu" role="group" aria-label="Mức hát">${Object.entries(KIEUHAT).map(([k,[t,s]])=>`<button type="button" data-act="kieu" data-k="${k}" aria-pressed="${k===kieu}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>
    <p class="tip nhd-khong">Chưa có chữ chạy màu cho bài này thì cứ hát theo chữ của YouTube nằm ngay trong hình.</p>
    <p class="tip">Câu nào nhanh quá thì bấm Chậm, hoặc Lặp câu để hát đi hát lại đúng câu đó. Đeo tai nghe thì nghe rõ giọng mình hơn.</p>${nha?'':`<div class="btns"><a class="btn soft" href="#bat-tu-${id}">${ico('ear')}<span>Chơi Bắt từ</span></a></div>`}` };
  const mo=()=>tube.open($('.tube',el),nha?'bh-'+id:id,{title:`${b.n}, ${b.ca}`,cc:'en',hat:true,nhac:nha?bhMay(b):null,auto:true,sec:secs(b.dai),on:m=>{ if(m.err){ tube.close(); root.classList.remove('coi'); $('.tube',el).outerHTML=bhLoi(b); return } if(m.got!==undefined) got=m.got; if(m.kk){ kieu=m.kk; ve() } if(m.play) het=false;
    if(m.end){ het=got>=secs(b.dai)*.6; if(het){ const M=['du','lo','tat']; bhLuu(b,x=>{ x.h=(x.h||0)+1; if(tube.chu()&&M.indexOf(kieu)>M.indexOf(x.k||'')) x.k=kieu }); newMiles() } ve() } }});
  acts(root,{kieu:x=>tube.kieu(x.dataset.k),lai:x=>{ het=false; const k=x.dataset.k; tube.kieu(k); ve(); mo(); el.scrollIntoView({block:'start',behavior:still?'auto':'smooth'}) }});
  ve(); if(co){ mo(); if(nha&&b.canh==='nam') dungP=phaoXa($('.nhdc',el),1) } return ()=>{ dungP?.(); tube.close() };
}};

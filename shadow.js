// Shadowing: người ta nói tới đâu, miệng nói theo tới đó. Toàn người thật.
// Trang #shadowing: cảnh hôm nay, 36 chủ đề, video YouTube.
// Phòng #shadowing-v1-7.3: một cảnh phim, ba lượt (nghe, nói theo từng câu, lồng tiếng). #shadowing-<chủ đề>: các cảnh của chủ đề đó. #shadowing-yt-<mã>: video YouTube.
// DB.prog.bong[tập]: {c: {cảnh: phần trăm giống lần gần nhất, 0 là làm rồi mà không thu giọng}, d: ngày làm}. DB.prog.bongyt[mã]: {d: ngày, n: số lần}
const bongOf = k=>doc('prog','bong')?.[k]||{}, bongYtOf = id=>doc('prog','bongyt')?.[id];
// cảnh nên làm của một tập: vừa chép chính tả mà chưa nói theo, không có thì cảnh đầu tiên chưa làm
const canhBong = k=>{ const b=bongOf(k).c||{}, c=chepOf(k).c||{}, I=[...canhCua(k).keys()]; return I.find(j=>c[j]!==undefined&&b[j]===undefined)??I.find(j=>b[j]===undefined)??0 };
const bongNay = ()=>{ const s=planOf(TODAY).find(x=>x.k==='nhai'&&CANH[x.a]), k=s?.a||[...lastDone('voa',1),nextVoa()].find(x=>CANH[x]&&canhCua(x).some((_,j)=>bongOf(x).c?.[j]===undefined))||'v1-1'; return `${k}.${canhBong(k)+1}` };
// ảnh từng cảnh: mỗi tập một file, các cảnh xếp dọc (tools/phim/khung.py)
const hinhCanh = ma=>{ const [k,c]=catKhoa(ma), n=canhCua(k).length; return `<span class="kh" style="background-image:url(${FILE1?WEB:''}video/${k}.webp);background-size:100% ${n*100}%;background-position:0 ${n>1?c/(n-1)*100:0}%"></span>` };
// các cảnh phim và video YouTube của một chủ đề
const canhCd = cd=>Object.entries(XEP).flatMap(([k,s])=>s.split('|')[0].split(' ').flatMap((x,j)=>x.split(',').includes(cd)?[`${k}.${j+1}`]:[]));
const ytCd = cd=>BONG.filter(x=>x[6].split(' ').includes(cd));
const diemBong = ma=>{ const [k,c]=catKhoa(ma); return bongOf(k).c?.[c] };
// Câu để nói theo: mẩu ngắn liền nhau của cùng một người thì nối lại cho ra một hơi nói. Câu một hai chữ thì để dành cho lượt lồng tiếng
const cumBong = L=>{ const O=[]; for(const x of L){ const o=O.at(-1); if(o&&o.who===x.who&&x.a-o.b<.9&&x.b-o.a<=5.5&&wordsOf(o.t+' '+x.t).length<=12){ o.w=o.w&&x.w?[...o.w,...x.w.map(v=>v+x.a-o.a)]:null; o.t+=' '+x.t; o.vi+=' '+(x.vi||''); o.b=x.b; o.L.push(x) } else O.push({...x,L:[x]}) } const G=O.filter(o=>wordsOf(o.t).length>2); return G.length?G:O };
// chữ chạy theo tiếng: từ đang nói thì sáng, từ đã qua thì đậm
const chayChu = (o,x)=>{ const B=$$('.w',o); let i=-2; return t=>{ const s=t-x.a; let j=-1; if(x.w) while(j+1<x.w.length&&x.w[j+1]<=s+.06) j++; if(j===i) return; i=j; B.forEach((b,k)=>{ b.classList.toggle('qua',k<j); b.classList.toggle('dang',k===j) }) } };
const bongLine = ()=>{ const n=sum(Object.values(doc('prog','bong')||{}).map(x=>x?.c?Object.keys(x.c).length:0)); return n?`Đã nói theo ${n} cảnh`:'Nói theo người thật, có phim' };
const loiGiong = p=>p>=85?'Giống lắm':p>=70?'Khá giống':p>=50?'Được một nửa':'Còn khác nhiều';

// cùng tấm hình đó nhưng nằm sau khung phim, chờ phim tải: khung phim dẹt hơn hình nên giữ đúng dáng, cắt bớt trên dưới cho vừa
const nenCanh = ma=>{ const [k,c]=catKhoa(ma), n=canhCua(k).length, y=9*(CANH[k]?.c||.73)/16; return `<span class="kh" style="background-image:url(${FILE1?WEB:''}video/${k}.webp);background-size:100% auto;background-position:0 ${((-.625*c+(y-.625)/2)/(y-.625*n)*100).toFixed(2)}%"></span>` };
const canhThe = ma=>{ const [k]=catKhoa(ma), L=motCanh(ma), d=diemBong(ma); return `<li class="cd ${d!==undefined?'done':''}"><a href="#shadowing-${ma}"><span class="im">${hinhCanh(ma)}<i>${daiCanh(L)} giây</i>${d!==undefined?`<u>${ico('check')}</u>`:''}</span><b lang="en">${esc(cauDau(L))}</b><span class="ft"><span>${d?`Giống ${d}%`:esc(tenTap(k))}</span></span></a></li>` };
// câu làm tên cho một cảnh: câu dài đầu tiên
const cauDau = L=>(cumBong(L)[0]||L[0]).t;
const ytThe = x=>`<li class="cd ${bongYtOf(x[1])?'done':''}"><a href="#shadowing-yt-${x[1]}"><span class="im">${vidPhoto({kind:'my',key:'',yt:x[1]})}<em>${esc(x[3])}</em>${bongYtOf(x[1])?`<u>${ico('check')}</u>`:''}</span><b lang="en">${esc(x[2])}</b><span class="ft">${lvTag(['','A2','B1','B2'][x[5]])}<span>Giọng ${ACC[x[4]]}</span></span></a></li>`;
const NHOMBONG = [['co','Có người dẫn từng câu','Họ đọc rồi chừa chỗ cho bạn nói theo. Bắt đầu ở đây cho dễ.'],['doi','Hội thoại đời thường','Đi ăn, trả hàng, dọn nhà, đi chơi. Nói theo cả hai vai.'],['am','Nối âm và nhịp','Luyện cho câu liền một hơi, lên xuống như người bản xứ.'],['sao','Nói theo người nổi tiếng','Giọng thật, tốc độ thật. Để dành khi miệng đã quen.']];

VIEWS.shadowing={open(root){
  // cảnh hôm nay đi bằng đường dẫn của bước trong bài, để làm ở đây cũng tính là xong bước đó
  const ma=bongNay(), [k,c]=catKhoa(ma), di='#shadowing-'+(planOf(TODAY).some(s=>s.k==='nhai'&&s.a===k&&!isDone(s))?k:ma), L=motCanh(ma), P=cumBong(L), D=Object.values(doc('prog','bong')||{}).flatMap(x=>x?.c?Object.values(x.c):[]), S=D.filter(Boolean), now=cdXoay(), dem=x=>{ const C=canhCd(x[0]); return [C.length,C.filter(m=>diemBong(m)!==undefined).length,ytCd(x[0]).length] };
  const the=x=>{ const [n,d,y]=dem(x), m=Math.floor(CHUDE.indexOf(x)/3)+1; return `<li class="cd ${d===n?'done':''}"><a href="#shadowing-${x[1]}"><span class="im">${anhCd(x)}<em>Tháng ${m}</em>${d?`<i>${d}/${n}</i>`:''}</span><b>${esc(x[2])}</b><span class="ft"><span>${n} cảnh${y?`, ${y} video`:''}</span></span></a></li>` };
  root.innerHTML=`${dauTrang('Shadowing',{anh:'mountain',vt:'50% 45%',mau:'#d0224a',cls:'mot',tem:temSVG('en',{chu:'Nói theo!'}),duoi:`<p class="lead">Người ta nói tới đâu, miệng bạn nói theo tới đó. Toàn người thật, có phim, có chữ Anh và chữ Việt.</p>`})}
  <div class="wide sec"><section class="card bnay"><a class="im" href="${di}" aria-label="Bắt đầu cảnh hôm nay">${hinhCanh(ma)}<span class="nut">${ico('play')}</span></a><div><p class="meta">Cảnh hôm nay</p><h2>${esc(tenTap(k))}</h2><p>Cảnh ${c+1}, dài ${daiCanh(L)} giây, ${P.length} câu. Chừng 7 phút.</p><a class="btn big" href="${di}">${ico('mic')}<span>Bắt đầu</span></a>${S.length?`<p class="tip">Đã làm ${D.length} cảnh, giống người ta trung bình ${Math.round(avg(S))}%.</p>`:''}</div></section>
  <section class="row1"><h2 class="sh">Phim người thật theo chủ đề</h2><p class="shs">36 chủ đề của năm, bắt đầu từ chủ đề đang học.</p><ul class="grid">${now.map(the).join('')}</ul></section>
  ${NHOMBONG.map(([g,t,s])=>rail(t,'',BONG.filter(x=>x[0]===g).map(ytThe),{sub:'YouTube. '+s})).join('')}</div>`; acts(root,{});
}};

// ---- một chủ đề: các cảnh phim, rồi tới video YouTube ----
function bongCd(root,x,n=cur.nho.n||12){
  const C=canhCd(x[0]).sort((a,b)=>(diemBong(a)!==undefined)-(diemBong(b)!==undefined)), Y=ytCd(x[0]), el=frame(root,{title:x[2],sk:'noi',lead:`Shadowing với ${C.length} cảnh phim người thật${Y.length?` và ${Y.length} video YouTube`:''}.`,back:['#shadowing','Shadowing']});
  const draw=()=>{ el.innerHTML=`<ul class="grid hai">${C.slice(0,n).map(canhThe).join('')}</ul>${C.length>n?`<div class="btns"><button type="button" class="btn soft" data-act="them">Xem thêm ${Math.min(12,C.length-n)} cảnh</button></div>`:''}${Y.length?`<h2>Video YouTube</h2><ul class="grid hai">${Y.map(ytThe).join('')}</ul>`:''}` };
  acts(root,{them:()=>{ cur.nho.n=n+=12; draw() }}); draw();
}

// ---- một cảnh phim, ba lượt ----
const BONGLUOT = ['Nghe','Nói theo từng câu','Lồng tiếng'], NHIP3 = ['Nghe','Nói cùng, chậm','Nói cùng, thật'];
ROOMS.shadowing={open(root,arg){
  if(/^yt-/.test(arg)) return bongYt(root,arg.slice(3)); const cd=cdTheo(arg); if(cd) return bongCd(root,cd);
  const [key,so,co]=catKhoa(arg), C=canhCua(key); if(!C.length) return lost(root);
  // cho: đang làm dở cảnh nào, tới câu mấy, để mở lại thì học tiếp
  const dangCho=ls.get('bong-cho'), dc=dangCho?.d===TODAY&&catKhoa(dangCho.ma)[0]===key?dangCho:null, c=Math.min(C.length-1,co?so:dc?catKhoa(dc.ma)[1]:canhBong(key)), ma=`${key}.${c+1}`, cho=dc?.ma===ma?dc:null, ca=C[c], P=cumBong(ca), a0=ca[0].a, b1=ca.at(-1).b;
  const el=frame(root,{title:tenTap(key),sk:'noi',lead:`Shadowing cảnh ${c+1} trong ${C.length}: ${daiCanh(ca)} giây, ${P.length} câu.`,back:cur.step?null:['#shadowing','Shadowing']});
  // b: lượt; i: câu; s: đang ở bước nào của câu (0 nghe, 1 nói chậm, 2 nói thật, 3 xong); viec: đang làm gì ('', chay, thu, so, long, xem)
  let b=0, i=0, s=0, viec='', xem=false, kqua=null, vai='', long=null, lan=0; const kq=(cho?.kq||[]).map(v=>v??undefined), mauOf={}, song=()=>el.isConnected, ghiCho=()=>ls.set('bong-cho',{ma,d:TODAY,b,i,kq});
  el.innerHTML=`<ol class="rounds"></ol>${phimBox(key,'dinh')}<div class="duoi"></div>`; const box=$('.phim',el), d=$('.duoi',el); canh.open(box,key,hinhCho(ca)); clips.ready(key);
  const ai=y=>y.who.split(/ (?:&|and) /), vaiL=[...new Set(ca.flatMap(ai))].map(w=>[w,sum(ca.filter(x=>ai(x).includes(w)).map(x=>wordsOf(x.t).length))]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]); vai=vaiL[0];
  const buoc=()=>$('.rounds',el).innerHTML=BONGLUOT.map((t,k)=>`<li class="${k<b?'done':k===b?'now':''}" ${k===b?'aria-current="step"':''}>${t}</li>`).join('');
  const hong=()=>toast('Chưa tải được đoạn phim. Xem lại mạng rồi bấm lần nữa.');

  // ---- lượt 1: xem cả cảnh ----
  const ve0=()=>{ d.innerHTML=`${viec?'<p class="phude"></p>':'<p class="lead2">Xem cả cảnh một lần cho hiểu chuyện, rồi mới nói theo.</p>'}<div class="btns"><button type="button" class="btn ${xem?'soft':'big'}" data-act="xem">${ico(viec?'stop':'play')}<span>${viec?'Dừng':xem?'Xem lại':'Xem cả cảnh'}</span></button><button type="button" class="btn ${xem?'big':'line'}" data-act="sang">${ico('mic')}<span>Nói theo từng câu</span></button></div>` };
  const xemCanh=async()=>{ if(canh.on()) return canh.stop(); viec='chay'; ve0(); const r=await canh.play(a0,b1,{tick:phuDe($('.phude',d),ca)}); if(!song()||b) return; viec=''; if(r) xem=true; ve0(); if(r===null) hong() };

  // ---- lượt 2: từng câu ----
  const x=()=>P[i];
  const ve1=()=>{ const q=x(), dang=viec==='chay', thu=viec==='thu';
    d.innerHTML=`<p class="cnt">Câu ${i+1}/${P.length}</p><p class="en chu1 ${q.t.length>70?'long':''}" lang="en">${kqua?.W?wordsHTML(kqua.W):plainWords(q.t)}</p><p class="vi">${esc(q.vi||'')}</p>
    ${kqua?theDiem():`<ol class="nhip3">${NHIP3.map((t,k)=>`<li class="${k<s?'done':k===s&&dang?'now':''}">${ico(k?'mic':'ear')}<span>${t}</span></li>`).join('')}</ol>`}
    ${viec==='so'?'<p class="tip" role="status">Đang so với người ta…</p>':dang?`<div class="btns"><button type="button" class="btn soft" data-act="dung">${ico('stop')}<span>Dừng</span></button></div>`:thu?`<div class="btns"><button type="button" class="btn big mic on" data-act="thu">${ico('stop')}<span>Đang thu, nói xong tự dừng</span></button></div><span class="muc"><i></i></span>`:`<div class="btns">${hasTape?`<button type="button" class="btn ${kqua?'soft':'big'}" data-act="thu">${ico('rec')}<span>${kqua?'Thu lại':'Thu giọng tôi'}</span></button>`:''}<button type="button" class="btn soft" data-act="lai">${ico('redo')}<span>Nói theo lần nữa</span></button><button type="button" class="btn ${kqua||!hasTape?'big':'line'}" data-act="tiep">${ico('next')}<span>${i+1<P.length?'Câu tiếp':'Lồng tiếng cả cảnh'}</span></button></div>`}` };
  const chayCau=async()=>{ const n=++lan, q=x(), cung=()=>song()&&n===lan&&b===1; kqua=null; viec='chay'; for(s=0;s<3;s++){ ve1(); const chu=chayChu($('.chu1',d),q), r=await canh.play(Math.max(0,q.a-.08),q.b+.12,{rate:s===1?.8:1,tick:chu}); if(!cung()) return; if(!r){ viec=''; s=0; ve1(); if(r===null) hong(); return } if(s<2){ await wait(s?650:450); if(!cung()) return } } viec=''; ve1() };
  const mau=async q=>mauOf[q.i]??=await (async()=>{ const t=await clips.tape(q.L,0); if(!t) return null; const p=await nhip.pcm(t.url); URL.revokeObjectURL(t.url); return p })();
  const soGiong=async(q,toi)=>{ const m=await mau(q); if(!m) return null; const r=nhip.so(m,toi,q.t.split(/\s+/),q.w||q.t.split(/\s+/).map((_,k,A)=>(q.b-q.a)*k/A.length),q.b-q.a); return !r||r.im?r:{r,g:nhip.cham(r),mau:m,toi} };
  const thu=async()=>{ if(viec==='thu') return (ear.cur||tape.cur)?.stop(); const q=x(), n=++lan; canh.stop(); if(kqua?.url) URL.revokeObjectURL(kqua.url); kqua=null; viec='thu'; const tai1=earKind()==='gem'||taiGem.hoi(), web=!tai1&&!isPhone&&earKind()==='web'&&ls.get('micok',0), muc=v=>{ const m=$('.muc i',d); if(m) m.style.transform=`scaleX(${clamp(v*6,0,1)})` }, dai=Math.max(7000,(q.b-q.a)*3000+3000); // tai1: Google nghe và thu luôn một lần, nên điện thoại cũng biết chữ nào nói sai
    const nghe=web?hear({ref:q.t,line:true,quiet:1500}):tai1?hear({ref:q.t,line:true,quiet:1300,max:dai,onLevel:muc,onStop:()=>{ if(song()&&n===lan){ viec='so'; ve1() } }}):null, t=tai1?null:record({auto:!web,quiet:1000,max:dai,onLevel:muc}); ve1(); let chu=null; if(nghe){ chu=await nghe.done; if(t){ await wait(150); t.stop() } }
    const o=t?await t.done:chu.blob?{code:'ok',blob:chu.blob,url:URL.createObjectURL(chu.blob)}:{code:chu.code==='ok'?'fail':chu.code}; if(!song()||n!==lan) return; if(o.code!=='ok'){ viec=''; ve1(); if(o.code!=='cancel') toast((EARMSG[o.code]||EARMSG.fail)()); return }
    viec='so'; ve1(); await wait(30); let r=null; try{ r=await soGiong(q,await nhip.pcm(o.blob)) }catch{} if(!song()||n!==lan) return; viec=''; if(!r||r.im){ URL.revokeObjectURL(o.url); ve1(); return toast(r?.im?'Chưa nghe thấy giọng bạn. Nói to hơn một chút nhé.':'Chưa so được câu này. Thu lại lần nữa nhé.') }
    kqua={...r,url:o.url,W:chu?.code==='ok'?matchWords(q.t,chu.text):null}; kq[i]=r.g.tong; ghiCho(); addPt('bong',r.g.tong); addWords(wordsOf(q.t).length); if(r.g.tong>=80) dungSai(true); ve1(); $('.kqb',d)?.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'}) };
  const theDiem=()=>{ const {r,g}=kqua, W=Math.min(700,(d.clientWidth||340)-36); return `<div class="kqb"><div class="kq1"><p class="so"><b>${g.tong}</b><small>%</small></p><p><b>${loiGiong(g.tong)}</b><span>${g.giong!==null?`Lên xuống giọng ${g.giong}%, nhịp ${g.nhip}%`:`Nhịp ${g.nhip}%`}</span></p></div>${g.loi.map(t=>`<p class="loi">${esc(t)}</p>`).join('')}
    ${r.ro?`<p class="chugi"><span class="n1">Người ta</span><span class="n2">Bạn</span><small>Bấm vào một chữ để nghe hai giọng</small></p>${nhip.ve(r,W)}`:''}
    <div class="pair"><button type="button" class="btn soft wide" data-act="hai">${ico('play')}<span>Nghe hai giọng liền nhau</span></button><button type="button" class="btn soft" data-act="toi">${ico('play')}<span>Giọng của tôi</span></button></div>
    <details><summary>Xem từng chữ</summary><table class="tb"><thead><tr><th>Chữ</th><th>Người ta</th><th>Bạn</th></tr></thead><tbody>${r.W.map(w=>`<tr><td lang="en">${esc(w.w)}</td><td>${num1(w.m/100)} giây</td><td>${num1(w.t/100)} giây</td></tr>`).join('')}</tbody></table></details></div>` };
  const phatHai=async k=>{ if(!kqua) return; canh.stop(); const u=URL.createObjectURL(nhip.hai(kqua.mau,kqua.toi,kqua.r,k)); await playUrl(u); URL.revokeObjectURL(u) };

  // ---- lượt 3: lồng tiếng ----
  const cuaToi=y=>vai==='*'||y.who===vai||ai(y).includes(vai), khucIm=()=>ca.filter(cuaToi).map(y=>[y.a,y.b]);
  const nhac=j=>{ const y=ca[j], z=ca.slice(j+1).find(cuaToi); return `<div class="nhac ${y&&cuaToi(y)?'vaiban':''}">${y?`<small>${esc(cuaToi(y)?'Bạn nói':y.who)}</small><p class="en chu1" lang="en">${plainWords(y.t)}</p>`:''}${z?`<p class="sau"><small>Câu tiếp của bạn</small><span lang="en">${esc(z.t)}</span></p>`:''}</div>` };
  const ve2=()=>{ const dang=viec==='long';
    d.innerHTML=dang?`<div class="nh"></div><div class="btns"><button type="button" class="btn soft" data-act="dung">${ico('stop')}<span>Dừng</span></button></div>`:long?`<div class="kqb"><div class="kq1">${long.p?`<p class="so"><b>${long.p}</b><small>%</small></p><p><b>${loiGiong(long.p)}</b><span>${long.n} câu, tính trung bình</span></p>`:long.im?'<p><b>Chưa nghe thấy giọng bạn</b><span>Nói to hơn, gần micro hơn một chút rồi lồng lại nhé.</span></p>':'<p><b>Đã lồng tiếng xong</b></p>'}</div></div><p class="phude"></p><div class="btns">${long.url?`<button type="button" class="btn big" data-act="ban">${ico(viec==='ban'?'stop':'play')}<span>${viec==='ban'?'Dừng':'Xem phim với giọng của bạn'}</span></button>`:''}<button type="button" class="btn soft" data-act="long">${ico('redo')}<span>Lồng lại</span></button>${vaiL.length>1?`<button type="button" class="btn line" data-act="doi">Đổi vai</button>`:''}<button type="button" class="btn ${long.url?'line':'big'}" data-act="xong">${ico('check')}<span>Xong cảnh này</span></button></div>`
      :`<p class="lead2">Giờ bạn là diễn viên. Tới câu của bạn thì phim im tiếng, chữ chạy tới đâu bạn nói tới đó.</p>${vaiL.length>1?`<p class="tip">Bạn đóng vai nào?</p><div class="chips">${[...vaiL,'*'].map(w=>`<button type="button" class="chip" data-act="vai" data-w="${esc(w)}" aria-pressed="${w===vai}">${w==='*'?'Cả cảnh':esc(w)}</button>`).join('')}</div>`:''}<div class="btns"><button type="button" class="btn big" data-act="long">${ico('mic')}<span>Bắt đầu lồng tiếng</span></button><button type="button" class="btn line" data-act="xong">Để sau</button></div><p class="tip">Đeo tai nghe thì bản thu sạch hơn.</p>`; };
  const longTieng=async()=>{ const n=++lan, cung=()=>song()&&n===lan; canh.stop(); if(long?.url) URL.revokeObjectURL(long.url); long=null; const luc={}; let t0=0, t=null; viec='long'; ve2(); const nh=$('.nh',d); nh.innerHTML='<p class="tip">Chuẩn bị nhé…</p>'; canh.open(box,key,a0); canh.toi(a0);
    if(hasTape){ const mo=new Promise(ok=>{ t=record({auto:false,max:(b1-a0)*1000+6000,onGo:()=>{ t0=performance.now(); ok(true) }}); t.done.then(()=>ok(false)) }); if(!await mo&&cung()){ const o=await t.done; t=null; if(o.code==='cancel') return; toast((EARMSG[o.code]||EARMSG.fail)()) } if(!cung()) return t?.cancel() }
    let j=-1, chu=null; nh.innerHTML=nhac(-1); const r=await canh.play(a0,b1,{im:khucIm(),tick:v=>{ let k=-1; for(let m=0;m<ca.length;m++) if(v>=ca[m].a-.25) k=m; if(k!==j){ j=k; nh.innerHTML=nhac(j); chu=j<0?null:chayChu($('.chu1',nh),ca[j]) } chu?.(v); for(const y of ca) if(luc[y.i]===undefined&&v>=y.a) luc[y.i]=(performance.now()-t0)/1000-(v-y.a) }});
    if(!cung()) return t?.cancel(); if(!r){ t?.cancel(); viec=''; ve2(); if(r===null) hong(); return }
    addWords(sum(ca.filter(cuaToi).map(y=>wordsOf(y.t).length))); if(!t){ long={p:0,n:0}; viec=''; return ve2() }
    await wait(350); t.stop(); const o=await t.done; if(!cung()) return; nh.innerHTML='<p class="tip" role="status">Đang ghép giọng bạn vào phim…</p>'; let kq2={p:0,n:0}; if(o.code==='ok') try{ kq2=await ghep(o.blob,luc) }catch{} URL.revokeObjectURL(o.url); if(!cung()) return; long=kq2; viec=''; if(long.p) addPt('bong',long.p); ve2(); if(long.p>=70) loLen('mlem') };
  // bạn mở miệng ở khung thứ mấy. Câu ngay trước cũng của bạn thì đuôi câu đó hay còn vướng ở đầu khúc: bỏ qua, lấy chỗ mở miệng sau quãng nghỉ
  const moMieng=(g,truoc)=>{ if(truoc&&g.a<4) for(let i=0,lang=0;i<Math.min(75,g.n);i++){ if(g.db[i]<g.nen) lang++; else { if(lang>=10&&i-lang<35) return g.a+i; lang=0 } } return g.a };
  // Ghép: lấy tiếng thật của cả cảnh, chỗ câu của bạn thì thay bằng giọng bạn, canh cho giọng bạn vào đúng lúc diễn viên mở miệng
  async function ghep(blob,luc){
    const SR=24000, [T,b16,b24]=await Promise.all([clips.tape(ca,0),nhip.pcm(blob),nhip.pcm(blob,SR)]); if(!T) return {p:0,n:0}; const nen=await nhip.pcm(T.url,SR); URL.revokeObjectURL(T.url); const O=Float32Array.from(nen), diem=[]; let co=0;
    for(const q of cumBong(ca.filter(cuaToi))){ if(!song()) return {p:0,n:0}; if(wordsOf(q.t).length<3||luc[q.i]===undefined) continue; const u=luc[q.i], r=await soGiong(q,b16.slice(Math.max(0,Math.round((u-.25)*16000)),Math.round((u+q.b-q.a+.75)*16000))); if(r&&!r.im) diem.push(r.g.tong); await wait(0) }
    // hai câu sát nhau của bạn đi chung một khối: đuôi câu trước hay lấn sang câu sau, tính riêng từng câu thì câu sau bị trễ
    const K=[]; ca.forEach((y,k)=>{ if(!cuaToi(y)||luc[y.i]===undefined) return; const o=K.at(-1); if(o&&o.z===k-1&&y.a-ca[k-1].b<.5&&y.b-ca[o.k].a<7) o.z=k; else K.push({k,z:k}) });
    K.forEach(({k,z:cuoi})=>{ const y={...ca[k],b:ca[cuoi].b}, u=luc[y.i], dai=T.at[cuoi]-T.at[k]+ca[cuoi].b-ca[cuoi].a, sau=ca[cuoi+1], het=sau&&!cuaToi(sau)?Math.max(0,Math.min(.35,sau.a-y.b)):.35, g=nhip.soi(b16.slice(Math.max(0,Math.round((u-.2)*16000)),Math.round((u+dai+.5)*16000))), tre=g?clamp(moMieng(g,k&&cuaToi(ca[k-1]))/100-.2-.04,-.2,.45):0;
      const s0=Math.round(T.at[k]*SR), n=Math.round(dai*SR), m=Math.round((dai+het)*SR), v0=Math.round((u+tre)*SR); let em=0; for(let z=0;z<n;z++){ em+=(nen[s0+z]||0)**2; O[s0+z]=0 } if(!g?.noi) return; co++; const S=b24.slice(Math.max(0,v0),v0+m); let ev=1e-9; for(const v of S) ev+=v*v; const to=clamp(Math.sqrt(em/ev*S.length/n),.3,6), mep=SR*.015; S.forEach((v,z)=>{ if(s0+z<O.length) O[s0+z]=clamp(O[s0+z]+v*to*Math.min(1,z/mep,(S.length-z)/mep),-1,1) }) });
    if(!co) return {p:0,n:0,im:true}; return {p:diem.length?Math.round(avg(diem)):0,n:diem.length,url:URL.createObjectURL(nhip.wav([O],SR)),at:T.at,dur:T.dur};
  }
  // xem lại: tiếng chạy bằng bản đã ghép, hình là phim tắt tiếng chạy theo
  const A=new Audio(); let V=null, ve=0; const thoi=()=>{ cancelAnimationFrame(ve); A.pause(); V?.pause(); box.classList.remove('chay') };
  const xemBan=()=>{ if(viec==='ban'){ thoi(); viec=''; return ve2() } canh.stop(); viec='ban'; ve2(); V=canh.cam(box,key,a0); box.classList.add('chay'); const chu=phuDe($('.phude',d),ca), T=long; A.src=T.url; const het=()=>{ if(viec!=='ban') return; thoi(); canh.open(box,key,hinhCho(ca)); V=null; viec=''; if(song()) ve2() }; A.onended=het; A.play().catch(het);
    const theo=()=>{ if(viec!=='ban'||!song()) return thoi(); const t=A.currentTime; let k=T.at.length-1; while(k>0&&T.at[k]>t+.02) k--; const f=ca[k].a+t-T.at[k]; if(V.readyState>=1&&Math.abs(V.currentTime-f)>.22) V.currentTime=f; if(V.paused&&V.readyState>=1) V.play()?.catch(()=>{}); chu(f); ve=requestAnimationFrame(theo) }; theo() };

  const luu=()=>{ const S=[...kq.filter(v=>v!==undefined),...(long?.p?[long.p]:[])], p=S.length?Math.round(avg(S)):0; mut('prog','bong',m=>{ const t=m[key]??={}; (t.c??={})[c]=p||t.c[c]||0; t.d=TODAY }); return p };
  const xong=()=>{ thoi(); canh.close(); ls.set('bong-cho',null); const p=luu(), yeu=P.map((q,k)=>[q,kq[k]]).filter(y=>y[1]!==undefined).sort((y,z)=>y[1]-z[1])[0];
    finish(el,{diem:p||100,title:p?`Giống người ta ${p}%`:'Xong một cảnh',line:esc(p?`${loiGiong(p)}.${vs(p,'bong')}${yeu&&yeu[1]<70?' Câu nên nói lại nhiều nhất nằm ở đầu danh sách.':''}`:'Miệng đã chạy theo người ta cả cảnh rồi.'),
      extra:`${phimBox(key,'nho')}<ul class="phr">${P.map((q,k)=>[q,k]).sort((y,z)=>(kq[y[1]]??999)-(kq[z[1]]??999)).map(([q,k])=>`<li><span><b lang="en">${esc(q.t)}</b><small>${esc(q.vi||'')}</small></span>${kq[k]!==undefined?`<span class="mn ${kq[k]>=80?'tot':''}">${kq[k]}%</span>`:''}<button type="button" class="ib" data-act="cau" data-i="${k}" aria-label="Nghe câu này">${ico('play')}</button></li>`).join('')}</ul><div class="btns">${c+1<C.length?`<a class="btn line" href="#shadowing-${key}.${c+2}">Cảnh tiếp theo</a>`:''}<a class="btn line" href="#shadowing">Chọn cảnh khác</a></div>`});
    canh.open($('.end .phim',el),key,hinhCho(ca)); acts(root,{cau:z=>{ canh.stop(); const q=P[z.dataset.i]; canh.play(q.a,q.b) },phat:()=>{ if(canh.on()) return canh.stop(); canh.play(a0,b1) }}) };
  const sangLong=()=>{ lan++; canh.stop(); b=2; viec=''; luu(); ghiCho(); buoc(); ve2(); scrollTo(0,0) };
  acts(root,{phat:()=>{ if(viec==='long'||viec==='thu'||viec==='so') return; if(viec==='ban') return xemBan(); if(b===0) return xemCanh(); if(b===1) return canh.on()?dung():chayCau(); if(canh.on()) return canh.stop(); canh.open(box,key,a0); canh.play(a0,b1) },
    xem:xemCanh, sang:()=>{ lan++; canh.stop(); b=1; i=0; buoc(); chayCau() }, dung:()=>dung(), lai:()=>chayCau(), thu, tiep:()=>{ silence(); canh.stop(); if(kqua?.url) URL.revokeObjectURL(kqua.url); kqua=null; i++; if(i>=P.length){ i=P.length-1; return sangLong() } ghiCho(); chayCau() },
    hai:()=>phatHai(), tu:z=>phatHai(+z.dataset.k), toi:()=>{ canh.stop(); if(kqua) playUrl(kqua.url) }, vai:z=>{ vai=z.dataset.w; ve2() }, doi:()=>{ if(long?.url) URL.revokeObjectURL(long.url); long=null; ve2() }, long:longTieng, ban:xemBan, xong});
  function dung(){ lan++; ear.cur?.cancel(); tape.cur?.cancel(); canh.stop(); thoi(); viec=''; s=0; b===2?ve2():ve1() }
  el.addEventListener('click',e=>{ const w=e.target.closest('[data-pw],.chu1 [data-w]'); if(w&&viec!=='long'){ canh.stop(); wordSheet(w.dataset.pw||w.textContent) } }); el.addEventListener('keydown',e=>{ const g=e.target.closest?.('.ct'); if(g&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); phatHai(+g.dataset.k) } });
  if(cho){ b=cho.b; i=Math.min(cho.i,P.length-1); if(b===1&&i) toast(`Học tiếp từ câu ${i+1}.`) } buoc(); [ve0,ve1,ve2][b](); return ()=>{ lan++; thoi(); A.removeAttribute('src'); canh.close(); if(kqua?.url) URL.revokeObjectURL(kqua.url); if(long?.url) URL.revokeObjectURL(long.url) };
}};
// đường dẫn cũ của phòng nói nhại vẫn chạy
ROOMS.nhai={open(root,key){ if(CANH[catKhoa(key)[0]]) return ROOMS.shadowing.open(root,key); location.replace('#shadowing') }};

// ---- video YouTube: nói đè hoặc nói sau, tua lại, chậm, lặp một đoạn, thu giọng nghe lại ----
function bongYt(root,id){
  const kv=KVID.get('k-'+id), x=BONG.find(y=>y[1]===id)||(kv&&['',id,kv[1][1],kv[0][1],kv[0][3]]); if(!x) return lost(root); const v={kind:'my',key:'',yt:id}, tb=tube.ok(v), link='https://www.youtube.com/watch?v='+id;
  const el=frame(root,{title:x[2],sk:'noi',lead:`${esc(x[3])}, giọng ${ACC[x[4]]}. Nghe tới đâu nói theo tới đó.`,back:kv?['#kenh-'+kv[0][0],kv[0][1]]:['#shadowing','Shadowing']}); let bad=false, ghi=null, url='', got=0;
  el.innerHTML=`${tb?'<div class="tube"></div>':''}<div class="vb"></div>`; const box=$('.tube',el), d=$('.vb',el);
  const draw=()=>{ const o=tb&&!bad; d.innerHTML=`${o?'':`<div class="btns"><a class="btn big" href="${link}" target="_blank" rel="noopener">${ico('play')}<span>Mở video trên YouTube</span></a></div><p class="tip">${bad?'Chủ video này chỉ cho xem trên YouTube.':'Ở đây chưa chạy được YouTube trong trang.'} Nói theo xong thì quay lại đây bấm Xong.</p>`}
    <ol class="dau1"><li><b>Nói đè:</b> nói cùng lúc với họ, kể cả khi chưa kịp chữ.</li><li><b>Nói sau:</b> họ dừng thì bạn nhại lại cả câu, giống từng chỗ lên xuống giọng.</li><li>Câu nào vấp thì bấm Lặp một đoạn, nói theo 5 lần.</li></ol>
    <div class="btns">${hasTape?`<button type="button" class="btn soft" data-act="ghi">${ico(ghi?'stop':'rec')}<span>${ghi?'Dừng thu':'Thu giọng tôi'}</span></button>`:''}${url?`<button type="button" class="btn soft" data-act="nghe">${ico('play')}<span>Nghe giọng tôi</span></button>`:''}<button type="button" class="btn big" data-act="xong">${ico('check')}<span>Xong</span></button></div>` };
  if(tb) tube.open(box,id,{title:x[2],cc:'en',auto:true,on:m=>{ if(m.err){ bad=true; tube.close(); box.remove(); return draw() } if(m.got!==undefined) got=m.got }});
  acts(root,{ghi:async()=>{ if(ghi) return ghi.stop(); tube.pause(); ghi=record({auto:false,max:60000}); draw(); const o=await ghi.done; ghi=null; if(!el.isConnected) return; if(o.code==='ok'){ if(url) URL.revokeObjectURL(url); url=o.url } else if(o.code!=='cancel') toast((EARMSG[o.code]||EARMSG.fail)()); draw() },nghe:()=>{ tube.pause(); playUrl(url) },
    xong:()=>{ tube.close(); mut('prog','bongyt',m=>{ m[id]={d:TODAY,n:(m[id]?.n||0)+1} }); if(!tb||bad) addMin('noi',240); finish(el,{title:'Miệng đã chạy theo',line:got>=30?`Bạn đã nói theo ${mmss(got)}.`:'Mai nói theo lại video này một lần nữa là thấy trơn hơn hẳn.',extra:`<div class="btns"><a class="btn line" href="${kv?'#kenh-'+kv[0][0]:'#shadowing'}">Chọn video khác</a></div>`}) }});
  draw(); return ()=>{ tube.close(); if(url) URL.revokeObjectURL(url) };
}

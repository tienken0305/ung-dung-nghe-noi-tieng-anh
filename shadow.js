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
// còn mấy câu của cảnh đó đã nói mà chưa tới 50%
const conBong = ma=>{ const [k,c]=catKhoa(ma); return bongOf(k).n?.[c]||0 };
// Câu để nói theo: mẩu ngắn liền nhau của cùng một người thì nối lại cho ra một hơi nói. Câu một hai chữ thì để dành cho lượt lồng tiếng
const cumBong = L=>{ const O=[]; for(const x of L){ const o=O.at(-1); if(o&&o.who===x.who&&x.a-o.b<.9&&x.b-o.a<=5.5&&wordsOf(o.t+' '+x.t).length<=12){ o.w=o.w&&x.w?[...o.w,...x.w.map(v=>v+x.a-o.a)]:null; o.t+=' '+x.t; o.vi+=' '+(x.vi||''); o.b=x.b; o.L.push(x) } else O.push({...x,L:[x]}) } const G=O.filter(o=>wordsOf(o.t).length>2); return G.length?G:O };
// chữ chạy theo tiếng: từ đang nói thì sáng, từ đã qua thì đậm
const chayChu = (o,x)=>{ const B=$$('.w',o); let i=-2; return t=>{ const s=t-x.a; let j=-1; if(x.w) while(j+1<x.w.length&&x.w[j+1]<=s+.06) j++; if(j===i) return; i=j; B.forEach((b,k)=>{ b.classList.toggle('qua',k<j); b.classList.toggle('dang',k===j) }) } };
const bongLine = ()=>{ const n=sum(Object.values(doc('prog','bong')||{}).map(x=>x?.c?Object.keys(x.c).length:0)); return n?`Đã nói theo ${n} cảnh`:'Nói theo người thật, có phim' };
const loiGiong = p=>p>=85?'Giống lắm':p>=70?'Khá giống':p>=50?'Được một nửa':'Còn khác nhiều';

// cùng tấm hình đó nhưng nằm sau khung phim, chờ phim tải: khung phim dẹt hơn hình nên giữ đúng dáng, cắt bớt trên dưới cho vừa
const nenCanh = ma=>{ const [k,c]=catKhoa(ma), n=canhCua(k).length, y=9*(CANH[k]?.c||.73)/16; return `<span class="kh" style="background-image:url(${FILE1?WEB:''}video/${k}.webp);background-size:100% auto;background-position:0 ${((-.625*c+(y-.625)/2)/(y-.625*n)*100).toFixed(2)}%"></span>` };
const canhThe = ma=>{ const [k]=catKhoa(ma), L=motCanh(ma), d=diemBong(ma), con=conBong(ma), xong=d!==undefined&&!con; return `<li class="cd ${xong?'done':''}"><a href="#shadowing-${ma}"><span class="im">${hinhCanh(ma)}<i>${daiCanh(L)} giây</i>${xong?`<u>${ico('check')}</u>`:''}</span><b lang="en">${esc(cauDau(L))}</b><span class="ft"><span>${con?`Còn ${con} câu chưa qua`:d?`Đạt ${d}%`:esc(tenTap(k))}</span></span></a></li>` };
// câu làm tên cho một cảnh: câu dài đầu tiên
const cauDau = L=>(cumBong(L)[0]||L[0]).t;
const ytThe = x=>`<li class="cd ${bongYtOf(x[1])?'done':''}"><a href="#shadowing-yt-${x[1]}"><span class="im">${vidPhoto({kind:'my',key:'',yt:x[1]})}<em>${esc(x[3])}</em>${bongYtOf(x[1])?`<u>${ico('check')}</u>`:''}</span><b lang="en">${esc(x[2])}</b><span class="ft">${lvTag(['','A2','B1','B2'][x[5]])}<span>Giọng ${ACC[x[4]]}</span></span></a></li>`;
const NHOMBONG = [['co','Có người dẫn từng câu','Họ đọc rồi chừa chỗ cho bạn nói theo. Bắt đầu ở đây cho dễ.'],['doi','Hội thoại đời thường','Đi ăn, trả hàng, dọn nhà, đi chơi. Nói theo cả hai vai.'],['am','Nối âm và nhịp','Luyện cho câu liền một hơi, lên xuống như người bản xứ.'],['sao','Nói theo người nổi tiếng','Giọng thật, tốc độ thật. Để dành khi miệng đã quen.']];

VIEWS.shadowing={open(root){
  // cảnh hôm nay đi bằng đường dẫn của bước trong bài, để làm ở đây cũng tính là xong bước đó
  const ma=bongNay(), [k,c]=catKhoa(ma), di='#shadowing-'+(planOf(TODAY).some(s=>s.k==='nhai'&&s.a===k&&!isDone(s))?k:ma), L=motCanh(ma), P=cumBong(L), D=Object.values(doc('prog','bong')||{}).flatMap(x=>x?.c?Object.values(x.c):[]), S=D.filter(Boolean), now=cdXoay(), dem=x=>{ const C=canhCd(x[0]); return [C.length,C.filter(m=>diemBong(m)!==undefined).length,ytCd(x[0]).length] };
  const the=x=>{ const [n,d,y]=dem(x), m=Math.floor(CHUDE.indexOf(x)/3)+1; return `<li class="cd ${d===n?'done':''}"><a href="#shadowing-${x[1]}"><span class="im">${anhCd(x)}<em>Tháng ${m}</em>${d?`<i>${d}/${n}</i>`:''}</span><b>${esc(x[2])}</b><span class="ft"><span>${n} cảnh${y?`, ${y} video`:''}</span></span></a></li>` };
  root.innerHTML=`${dauTrang('Shadowing',{anh:'mountain',vt:'50% 45%',mau:'#d0224a',cls:'mot',tem:temSVG('en',{chu:'Nói theo!'}),duoi:`<p class="lead">Người ta nói tới đâu, miệng bạn nói theo tới đó. Toàn người thật, có phim, có chữ Anh và chữ Việt.</p>`})}
  <div class="wide sec"><section class="card bnay"><a class="im" href="${di}" aria-label="Bắt đầu cảnh hôm nay">${hinhCanh(ma)}<span class="nut">${ico('play')}</span></a><div><p class="meta">Cảnh hôm nay</p><h2>${esc(tenTap(k))}</h2><p>Cảnh ${c+1}, dài ${daiCanh(L)} giây, ${P.length} câu. Chừng 7 phút.</p><a class="btn big" href="${di}">${ico('mic')}<span>Bắt đầu</span></a>${S.length?`<p class="tip">Đã làm ${D.length} cảnh, trung bình đạt ${Math.round(avg(S))}%.</p>`:''}</div></section>
  <section class="row1"><h2 class="sh">Phim người thật theo chủ đề</h2><p class="shs">36 chủ đề của năm, bắt đầu từ chủ đề đang học.</p><ul class="grid">${now.map(the).join('')}</ul></section>
  ${NHOMBONG.map(([g,t,s])=>rail(t,'',BONG.filter(x=>x[0]===g).map(ytThe),{sub:'YouTube. '+s})).join('')}</div>`; acts(root,{});
}};

// ---- một chủ đề: các cảnh phim, rồi tới video YouTube ----
function bongCd(root,x,n=cur.nho.n||12){
  const C=canhCd(x[0]).sort((a,b)=>(diemBong(a)!==undefined)-(diemBong(b)!==undefined)), Y=ytCd(x[0]), el=frame(root,{title:x[2],sk:'noi',lead:`Shadowing với ${C.length} cảnh phim người thật${Y.length?` và ${Y.length} video YouTube`:''}.`,back:['#shadowing','Shadowing']});
  const draw=()=>{ el.innerHTML=`<ul class="grid hai">${C.slice(0,n).map(canhThe).join('')}</ul>${C.length>n?`<div class="btns"><button type="button" class="btn soft" data-act="them">Xem thêm ${Math.min(12,C.length-n)} cảnh</button></div>`:''}${Y.length?`<h2>Video YouTube</h2><ul class="grid hai">${Y.map(ytThe).join('')}</ul>`:''}` };
  acts(root,{them:()=>{ cur.nho.n=n+=12; draw() }}); draw();
}

// ---- một cảnh phim, bốn lượt ----
// Bấm Bắt đầu một lần là máy dẫn tới hết. Mỗi câu đi bốn bước: nghe, nói cùng chậm, nói cùng thật, rồi tới bạn: máy tự thu ngay, không phải bấm gì.
// Từ 50% là qua câu. Chưa tới thì nghe lại rồi nói lại; ba lần chưa qua thì dừng cho bạn chọn. Qua hết thì tới lượt phản xạ: giấu chữ Anh, người ta vừa dứt lời là bạn nói.
const BONGLUOT = ['Nghe','Nói theo','Phản xạ','Lồng tiếng'], BONGQUA = 50;
const NHIP4 = [['ear','Nghe','Nghe họ nói','Chưa cần nói, nghe cho rõ đã.'],['slow','Nói chậm','Nói cùng họ, nhỏ và chậm','Nói thầm cũng được, vấp không sao.'],['talk','Nói thật','Nói cùng họ, to như thật','Chưa thu đâu, cứ bắt chước y hệt.'],['mic','Tới bạn','Tới bạn, nói luôn!','Máy đang thu, nói xong tự dừng.']];
// Điểm một câu: đúng chữ là chính (6 phần), nhịp và lên xuống giọng (4 phần). Chưa đúng được nửa số chữ thì chưa qua, dù giọng giống tới đâu.
// Điểm nhịp thô của người nói đúng cả câu thường chỉ từ 20 tới 60, nên kéo lại cho 25 thành 50
const nhipDiem = g=>Math.round(g.tong>=25?50+(g.tong-25)*2/3:g.tong*2), diemCau = (W,k)=>!W?k:k===null?W.pct:Math.round(Math.min(W.pct*.6+k*.4,W.pct<BONGQUA?BONGQUA-1:100));
const loiDat = p=>p>=90?'Giống lắm!':p>=75?'Rõ rồi, qua câu!':p>=BONGQUA?'Qua câu này!':`Chưa tới ${BONGQUA}%, nói lại nhé`, giayRa = s=>s<=.15?'ngay':num1(s)+' giây';

ROOMS.shadowing={open(root,arg){
  if(/^yt-/.test(arg)) return bongYt(root,arg.slice(3)); const cd=cdTheo(arg); if(cd) return bongCd(root,cd);
  const [key,so,co]=catKhoa(arg), C=canhCua(key); if(!C.length) return lost(root);
  // cho: đang làm dở cảnh nào, tới câu mấy, để mở lại thì học tiếp
  const dangCho=ls.get('bong-cho'), dc=dangCho?.d===TODAY&&catKhoa(dangCho.ma)[0]===key?dangCho:null, c=Math.min(C.length-1,co?so:dc?catKhoa(dc.ma)[1]:canhBong(key)), ma=`${key}.${c+1}`, cho=dc?.ma===ma?dc:null, ca=C[c], P=cumBong(ca), a0=ca[0].a, b1=ca.at(-1).b;
  const el=frame(root,{title:tenTap(key),sk:'noi',lead:`Shadowing cảnh ${c+1} trong ${C.length}: ${daiCanh(ca)} giây, ${P.length} câu.`,back:cur.step?null:['#shadowing','Shadowing']}); root.classList.add('coi','bgl');
  // b: lượt; i: câu; s: bước của câu (0 nghe, 1 nói chậm, 2 nói thật, 3 tới bạn)
  // viec: '' đang dừng, xin (xin micro), chay (phim đang nói), thu, so (đang chấm), im (chưa nghe thấy bạn), kq (có điểm, sắp tự đi tiếp), giu (có điểm, chờ bạn bấm), kho (ba lần chưa qua), het (hết lượt), long, ban
  // kq: điểm cao nhất của từng câu; px: [điểm, giây mở miệng] ở lượt phản xạ; roi: câu đã qua của từng lượt; hoan: câu để lại sau, mấy lần rồi
  let b=0, i=0, s=0, viec='', kqua=null, hong=0, im=0, noiRoi=false, tay=!hasTape, lan=0, luot=null, hen=0, tHen=0, dong=0, sauXin=null, noiLai=!!cho, vai='', long=null; // hen: nút tự bấm còn mấy phần nghìn giây, 0 là không tự bấm
  const bo=v=>(v||[]).map(x=>x??undefined), kq=bo(cho?.kq), px=bo(cho?.px), LT=[0,1,2,3].map(k=>({roi:new Set(cho?.['r'+k]||[]),hoan:{}})), mauOf={}, song=()=>el.isConnected, ghiCho=()=>ls.set('bong-cho',{v:2,ma,d:TODAY,b,i,kq,px,r1:[...LT[1].roi],r2:[...LT[2].roi]});
  el.innerHTML=`<div class="man dinh">${phimBox(key)}</div><ol class="rounds"></ol><div class="duoi"></div><p class="maytai" hidden></p>`; const box=$('.phim',el), d=$('.duoi',el); canh.open(box,key,hinhCho(ca)); clips.ready(key);
  const ai=y=>y.who.split(/ (?:&|and) /), vaiL=[...new Set(ca.flatMap(ai))].map(w=>[w,sum(ca.filter(x=>ai(x).includes(w)).map(x=>wordsOf(x.t).length))]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]); vai=vaiL[0];
  const buoc=()=>$('.rounds',el).innerHTML=BONGLUOT.map((t,k)=>`<li class="${k<b?'done':k===b?'now':''}" ${k===b?'aria-current="step"':''}>${t}</li>`).join('');
  const mat=()=>toast('Chưa tải được đoạn phim. Xem lại mạng rồi bấm lần nữa.'), dat=(o,h)=>{ if(o&&o._h!==h){ o._h=h; o.innerHTML=h } }, nut=(act,ic,t,cls='',x='')=>`<button type="button" class="btn ${cls}" data-act="${act}" ${x}>${ico(ic)}<span>${t}</span></button>`;
  // tai nghe trong máy: tải sẵn lúc bạn xem cảnh, để tới lượt nói đầu tiên là dùng được
  if(!navigator.connection?.saveData) mayNghe.mo(); veTai();

  // ngắt mọi việc đang chạy; vòng nào đang đợi thì thấy số lượt đã đổi và tự thôi
  const ngat=()=>{ lan++; clearTimeout(tHen); hen=0; clearInterval(dong); const l=luot; luot=null; l?.cancel(); ear.cur?.cancel(); tape.cur?.cancel(); canh.stop() }, boKq=()=>{ if(kqua?.url) URL.revokeObjectURL(kqua.url); kqua=null };
  // xin micro ngay trong cú bấm đầu; được rồi thì tắt, tới lượt bạn mới mở lại
  const xin=async f=>{ if(!hasTape||Date.now()-(micSan.duoc||0)<48e4) return f(); const n=lan; sauXin=f; tay=false; viec='xin'; ve(); const r=await moSan(); if(!song()||n!==lan) return; if(r==='ok') boSan(); else khongMic(r); f() };
  const khongMic=r=>{ if(r==='ok'||r==='cancel'||r==='cham') return; tay=true; toast((EARMSG[r]||EARMSG.denied)()) }, moMic=async()=>{ if(!tay) khongMic(await Promise.race([moSan(),wait(3000).then(()=>'cham')])) };

  // ---- vẽ lượt nói theo và phản xạ: khung dựng một lần, chỉ thay phần nào đổi ----
  const cacLuot={0:()=>ve0(),1:()=>veCau(),2:()=>veCau(),3:()=>ve3()}, ve=()=>cacLuot[b]();
  const buoc4=(k,chay)=>`<ol class="nhip4">${NHIP4.map(([ic,t],j)=>`<li class="${j<k?'done':j===k?'now':''}">${chay?`<button type="button" data-act="buoc" data-k="${j}" ${j===k?'aria-current="step"':''}>${ico(ic)}<span>${t}</span></button>`:`${ico(ic)}<span>${t}</span>`}</li>`).join('')}</ol>`;
  const veCau=()=>{ if(!$('.tbn',d)) d.innerHTML='<ol class="tienc"></ol><div class="cauc"></div><div class="hangb"></div><div class="tbn"><button type="button" class="qcau" data-act="cau"></button><p class="viecgi" role="status"></p></div><div class="btns nutd"></div><div class="kyd"></div>';
    const q=P[i], {roi,hoan}=LT[b], K=kqua&&/^(kq|giu|kho)$/.test(viec)?kqua:null, het=viec==='het', h=b===2?hoiCua(q):null, qua=K&&(K.tay||K.t>=BONGQUA);
    dat($('.tienc',d),P.map((_,k)=>`<li class="${roi.has(k)?'qua1':hoan[k]?'chua1':''} ${k===i&&!het?'nay1':''}"><button type="button" data-act="toicau" data-k="${k}" aria-label="Câu ${k+1}${roi.has(k)?', đã qua':hoan[k]?', chưa qua':''}"></button></li>`).join(''));
    $('.cauc',d).hidden=het; if(!het) dat($('.cauc',d),b===2&&!K?`${h?`<p class="hoit"><b>${esc(h.who)}</b><span lang="en">${esc(h.t)}</span></p>`:''}<p class="vi debai">${esc(q.vi||'')}</p><p class="goi2" hidden>Mở đầu: <span lang="en">${esc(q.t.split(/\s+/).slice(0,2).join(' '))}…</span></p>`:`<p class="en chu1 ${q.t.length>70?'long':''}" lang="en">${K?.W?wordsHTML(K.W,'',{near:'chưa rõ'}):plainWords(q.t)}</p><p class="vi">${esc(q.vi||'')}</p>`);
    box.classList.toggle('lang',viec!==''); if(viec!=='chay') $$('.cauc .w',d).forEach(w=>w.classList.remove('qua','dang'));
    $('.hangb',d).hidden=het; dat($('.hangb',d),het?'':K&&!K.tay?`<dl class="diemr">${K.W?`<div><dt>Đúng chữ</dt><dd>${K.W.pct}%</dd></div>`:''}${K.k!==null?`<div><dt>Nhịp, giọng</dt><dd>${K.k}%</dd></div>`:''}${K.ra!==null?`<div><dt>Bật ra sau</dt><dd>${giayRa(K.ra)}</dd></div>`:''}</dl>`:b===1?buoc4(viec===''||viec==='xin'?-1:viec==='chay'?s:3,1):'');
    const o=$('.qcau',d), t=het?'':K?K.tay?'tay':qua?'dat':'rot':viec==='chay'?['nghe','cham','that'][s]:viec||'nghi', N=NHIP4[s]; if(o.dataset.t!==t) o.dataset.t=t; o.hidden=het; if(K&&!K.tay) o.style.setProperty('--p',K.t); if(viec!=='thu') o.style.setProperty('--m',0); o.disabled=!/^(thu|nghi)$/.test(t); o.setAttribute('aria-label',t==='thu'?'Nói xong rồi':t==='nghi'?'Tiếp tục':K&&!K.tay?`${K.t} phần trăm`:t==='so'?'Đang chấm':N[2]);
    dat(o,K&&!K.tay?`<span class="qso"><b>${K.t}</b><small>%</small></span>`:t==='so'?'<span class="dots"><i></i><i></i><i></i></span>':ico(t==='nghi'?'play':t==='thu'||t==='xin'||t==='im'?'mic':t==='tay'?'check':b===2&&!h?'bolt':N[0]));
    dat($('.viecgi',d),het?veHet():viecGi(K,q,h,qua)); dat($('.nutd',d),nutCau(K,qua,het)); dat($('.kyd',d),K?.g&&viec!=='kho'?kyCau():'') };
  const viecGi=(K,q,h,qua)=>{ const D=(x,y='')=>`<b>${x}</b>${y?`<span>${y}</span>`:''}`;
    if(K) return K.tay?D('Câu trong phim đây','So với câu bạn vừa nói.'):D(viec==='kho'?'Câu này khó thật':loiDat(K.t),viec==='kho'?'Nghe lại từ đầu cho quen tai, hoặc để lại sau cũng được.':esc(K.meo));
    if(viec==='xin') return D('Bấm Cho phép để dùng micro','Tới lượt bạn là máy tự thu, không phải bấm nữa.'); if(viec==='so') return D(noiRoi==='cho'?'Đang mở bộ chấm giọng…':'Đang chấm…'); if(viec==='im') return D('Chưa nghe thấy bạn',im>1?'Nói to hơn, gần máy hơn, rồi bấm Tiếp tục.':'Nghe lại một lần rồi nói luôn nhé.');
    if(viec==='') return noiLai?D(`Học tiếp từ câu ${i+1}`,'Lần trước bạn dừng ở đây.'):D('Đang dừng','Bấm Tiếp tục là chạy lại từ câu này.'); if(viec==='thu') return tay?D(b===2?'Bật ra luôn!':'Tới bạn, nói luôn!','Micro đang tắt nên câu này không chấm.'):noiRoi?D('Đang nghe bạn…',b===2?`Bật ra sau ${giayRa(noiRoi.s)}`:NHIP4[3][3]):b===2?D('Bật ra luôn!','<i class="dem">0,0 giây</i>'):D(NHIP4[3][2],NHIP4[3][3]);
    return b===2?h?D(`Nghe ${esc(h.who)} nói`,'Dứt lời là bạn nói ngay.'):D('Bạn nói trước','Đọc nghĩa rồi bật ra tiếng Anh.'):D(NHIP4[s][2],NHIP4[s][3]) };
  // nút tự bấm: chạy đầy thanh thì đi tiếp, chạm chỗ khác thì đứng lại chờ
  const nutCau=(K,qua,het)=>{ const h=x=>hen?`${x} hent`:x, st=`style="--hen:${hen}ms"`; if(het){ const {roi}=LT[b], n=P.length-roi.size; return b===1?n?nut('lam','redo',`Nói lại ${n} câu đó`,'big')+nut('sang2','bolt','Sang phản xạ','line'):nut('sang2','bolt','Tập phản xạ',hen?'big hent':'big',st)+nut('sang3','film','Lồng tiếng luôn','line'):(n?nut('lam','redo',`Tập lại ${n} câu đó`,'soft'):'')+nut('sang3','film','Lồng tiếng cả cảnh','big')+nut('xong','check','Xong cảnh này','line') }
    if(viec==='xin') return nut('khong','x','Tôi không dùng micro','line'); if(viec===''||viec==='im'&&im>1) return nut('di','play','Tiếp tục','big')+nut('desau','next','Để câu này lại sau','line'); if(viec==='kho') return nut('di','redo','Nghe lại rồi nói tiếp','big')+nut('desau','next','Để câu này lại sau','line');
    if(K) return qua?nut('tiep','next','Câu tiếp',h('big'),st)+(K.tay?'':nut('lai','mic','Nói lại','soft')):nut('nghelai','redo','Nghe lại rồi nói lại',h('big'),st)+nut('desau','next','Để sau','line'); return nut('dung','pause','Dừng','soft') };
  // một điều đáng sửa nhất: chữ sai trước, chữ đúng cả rồi thì tới nhịp và giọng
  const meo=(W,g)=>{ const D=W?.words.filter(w=>w.st!=='skip')||[], F=W&&faults(W,1)[0], N=D.find(w=>w.st==='near'); if(W&&W.pct<BONGQUA) return `Máy mới nghe ra ${D.filter(w=>w.st==='ok').length} trong ${D.length} chữ${W.text&&W.text.length<70?`: “${W.text}”`:''}.`; return F?`Chữ “${plain1(F.w)}”: ${F.why.t}`:N?`Chữ “${plain1(N.w)}” chưa rõ. Bấm vào chữ đó để nghe riêng.`:g?.loi[0]||'' }, plain1=w=>w.replace(/^[^\w']+|[^\w']+$/g,'');
  const kyCau=()=>{ const {r}=kqua.g, W=Math.min(700,(d.clientWidth||340)-36); return `<details><summary>${ico('eye')}<span>Xem kỹ câu này</span></summary><div class="kqb">${kqua.g.g.loi.map(t=>`<p class="loi">${esc(t)}</p>`).join('')}${r.ro?`<p class="chugi"><span class="n1">Người ta</span><span class="n2">Bạn</span><small>Bấm vào một chữ để nghe hai giọng</small></p>${nhip.ve(r,W)}`:''}
    <div class="pair">${nut('hai','play','Nghe hai giọng liền nhau','soft wide')}${nut('toi','play','Giọng của tôi','soft')}</div><table class="tb"><thead><tr><th>Chữ</th><th>Người ta</th><th>Bạn</th></tr></thead><tbody>${r.W.map(w=>`<tr><td lang="en">${esc(w.w)}</td><td>${num1(w.m/100)} giây</td><td>${num1(w.t/100)} giây</td></tr>`).join('')}</tbody></table></div></details>` };

  // ---- lượt 1: xem cả cảnh, hết cảnh thì tự vào nói ----
  const ve0=()=>{ d.innerHTML=viec==='chay'?`<p class="phude"></p><div class="btns">${nut('dung','pause','Dừng','soft')}${nut('vao','next','Vào nói luôn','line')}</div>`:viec==='xin'?`<div class="tbn"><span class="qcau" data-t="xin">${ico('mic')}</span><p class="viecgi" role="status"><b>Bấm Cho phép để dùng micro</b><span>Tới lượt bạn là máy tự thu, không phải bấm nữa.</span></p></div><div class="btns">${nut('khong','x','Tôi không dùng micro','line')}</div>`
    :`<p class="lead2">Bấm một lần, máy dẫn tới hết.</p><p class="lead4">Xem cả cảnh cho hiểu chuyện, rồi mỗi câu đi bốn bước. Tới lượt bạn thì máy tự thu. Từ ${BONGQUA}% là qua câu, chưa tới thì nghe lại rồi nói lại.</p>${buoc4(-1)}<div class="btns">${nut('bat','play','Bắt đầu','big')}${nut('vao','mic','Vào nói luôn','line')}</div>` };
  const xemCanh=async()=>{ ngat(); const n=lan; b=0; viec='chay'; buoc(); ve(); const r=await canh.play(a0,b1,{tick:phuDe($('.phude',d),ca)}); if(!song()||n!==lan) return; viec=''; if(!r){ ve(); if(r===null) mat(); return } await wait(500); if(song()&&n===lan) vaoLuot(1) };
  const bat=()=>bam(xemCanh);

  // ---- lượt 2: từng câu ----
  // câu kế tiếp: câu chưa qua, đi từ câu đang đứng trở xuống rồi quay lại đầu; câu đã để lại sau thì hỏi cuối cùng, để lại hai lần thì thôi
  const ke=()=>{ const {roi,hoan}=LT[b]; return P.map((_,k)=>k).filter(k=>!roi.has(k)&&(hoan[k]||0)<2).sort((x,y)=>(hoan[x]||0)-(hoan[y]||0)||(x<=i)-(y<=i)||x-y)[0] };
  const vaoLuot=k=>{ ngat(); boKq(); b=k; i=-1; buoc(); d.innerHTML=''; scrollTo(0,0); tiep() }, lam=()=>b===2?hoi():chay(0);
  const tiep=()=>{ ngat(); const k=ke(); if(k===undefined) return hetLuot(); i=k; hong=im=0; ghiCho(); lam() };
  const veDau=()=>{ if(scrollY>12) scrollTo({top:0,behavior:'smooth'}) }; // câu mới thì cuộn về đầu, để thấy đủ câu và nút
  const mau=async q=>mauOf[q.i]??=await (async()=>{ const t=await clips.tape(q.L,0); if(!t) return null; const p=await nhip.pcm(t.url); URL.revokeObjectURL(t.url); return p })();
  const soGiong=async(q,toi)=>{ const m=await mau(q); if(!m) return null; const r=nhip.so(m,toi,q.t.split(/\s+/),q.w||q.t.split(/\s+/).map((_,k,A)=>(q.b-q.a)*k/A.length),q.b-q.a); return !r||r.im?r:{r,g:nhip.cham(r),mau:m,toi} };
  // tu: bắt đầu từ bước nào. Micro mở trong quãng nghỉ trước bước "nói thật", nên tới lượt bạn là thu được liền
  const chay=async(tu=0)=>{ ngat(); boKq(); giuMan(); veDau(); const n=lan, q=P[i], cung=()=>song()&&n===lan&&b===1; mau(q).catch(()=>{});
    for(s=tu;s<3;s++){ if(s===2){ viec='chay'; ve(); await moMic(); if(!cung()) return } viec='chay'; ve(); const r=await canh.play(...khitCau(key,q.a,q.b),{rate:s===1?.8:1,tick:chayChu($('.chu1',d),q)}); if(!cung()) return; if(!r){ viec=''; ve(); if(r===null) mat(); return } if(s<2){ if(s===1) moMic(); await wait(s?350:600); if(!cung()) return } }
    if(tu===3){ s=3; viec='thu'; noiRoi=false; await moMic(); if(!cung()) return } thu() };

  // ---- tới bạn: máy tự thu, nói xong tự dừng, tự chấm ----
  const thu=async()=>{ const n=lan, q=P[i], cung=()=>song()&&n===lan, dai=(q.b-q.a)*1000; s=3; viec='thu'; noiRoi=false; let gg=null; ve(); const o1=$('.qcau',d);
    if(tay){ await wait(dai*1.35+(b===2?2600:900)); if(!cung()) return; addWords(wordsOf(q.t).length); LT[b].roi.add(i); if(b===1) return tiep(); kqua={tay:1}; viec='kq'; hen=0; return phimThat(n,2200,tiep) }
    navigator.vibrate?.(25); const t0=performance.now(); if(b===2) dong=setInterval(()=>{ const x=(performance.now()-t0)/1000, e=$('.dem',d); if(e) e.textContent=num1(x)+' giây'; if(x>2.5&&!noiRoi){ const g=$('.goi2',d); if(g) g.hidden=false } },100);
    luot=luotNoi(q.t,dai,{im:b===2?7000:5000,lv:v=>o1.style.setProperty('--m',clamp(v*7,0,1).toFixed(2)),noi:ms=>{ if(cung()&&viec==='thu'){ clearInterval(dong); noiRoi={s:ms/1000}; ve() } },xong:()=>{ if(cung()&&viec==='thu'){ viec='so'; noiRoi=true; ve() } },cho:()=>{ if(cung()){ noiRoi='cho'; ve() } },tieng:x=>{ gg=soGiong(q,x).catch(()=>null) }});
    const o=await luot.done; clearInterval(dong); if(!cung()){ if(o.url) URL.revokeObjectURL(o.url); return } luot=null; if(o.code==='cancel'){ viec=''; return ve() }
    if(o.code!=='ok'&&o.code!=='im'){ if(/denied|nomic|none/.test(o.code)){ khongMic(o.code); return thu() } viec=''; ve(); return toast((EARMSG[o.code]||EARMSG.fail)()) }
    const g=o.code==='ok'?await gg:null; if(!cung()) return; const W=o.W||null, r=g?.r?g:null, k=r?nhipDiem(r.g):null;
    if(o.code==='im'||!r&&!(W?.pct>=20)){ if(o.url) URL.revokeObjectURL(o.url); if(o.code==='ok'&&!g){ viec=''; ve(); return toast('Chưa chấm được câu này. Xem lại mạng rồi bấm Tiếp tục.') } im++; viec='im'; ve(); if(im>1) return; await wait(1500); if(cung()) b===2?hoi():chay(2); return }
    im=0; const t=diemCau(W,k), qua=t>=BONGQUA; kqua={W,k,t,ra:r?r.r.dau[1]/100:o.ra===null?null:o.ra/1000,url:o.url,g:r}; kqua.meo=meo(W,r?.g); addPt('bong',t); addWords(W?W.words.filter(w=>w.st==='ok').length:wordsOf(q.t).length); if(W&&W.pct>=BONGQUA) noteWords({words:W.words.filter(w=>w.st!=='near')});
    if(b===1) kq[i]=Math.max(kq[i]??0,t); if(qua){ hong=0; LT[b].roi.add(i); if(b===2) px[i]=[t,kqua.ra]; if(t>=80) dungSai(true) } else hong++; ghiCho(); viec='kq'; hen=0;
    // đủ lâu để đọc xong lời nhắc, rồi tự đi tiếp
    const doc=clamp(900+kqua.meo.length*36,qua?t>=85?1900:2400:2900,5600); if(b===2) return phimThat(n,doc,qua?tiep:()=>hoi()); qua||hong<3?henDi(doc,qua?tiep:()=>chay(1)):(viec='kho',ve()) };
  const henDi=(ms,f)=>{ const n=lan; hen=ms; ve(); tHen=setTimeout(()=>{ if(song()&&n===lan&&/^(kq|het)$/.test(viec)) f() },ms) };
  // chạm vào chỗ nào để xem kỹ thì đứng lại, không tự đi nữa
  const giu=()=>{ clearTimeout(tHen); if(viec==='kq'||viec==='het'&&hen){ lan++; canh.stop(); hen=0; if(viec==='kq') viec='giu'; ve() } };

  // ---- lượt 3: phản xạ. Câu ngay trước trong phim là câu gợi; giấu chữ Anh, chỉ còn nghĩa tiếng Việt ----
  function hoiCua(q){ const j=ca.indexOf(q.L[0])-1; if(j<0) return null; let k=j; while(k>0&&ca[k-1].who===ca[j].who&&ca[k].a-ca[k-1].b<1.2&&ca[j].b-ca[k-1].a<6) k--; const H=ca.slice(k,j+1); return {a:H[0].a,b:H.at(-1).b,who:H[0].who,t:H.map(y=>y.t).join(' ')} }
  const hoi=async()=>{ ngat(); boKq(); giuMan(); veDau(); const n=lan, q=P[i], h=hoiCua(q), cung=()=>song()&&n===lan&&b===2; s=0; viec='chay'; ve(); mau(q).catch(()=>{}); canh.toi(khitCau(key,...(h?[h.a,h.b]:[q.a,q.b]))[0]); await Promise.all([moMic(),wait(h?400:1500)]); if(!cung()) return;
    if(h){ const r=await canh.play(...khitCau(key,h.a,h.b)); if(!cung()) return; if(!r){ viec=''; ve(); if(r===null) mat(); return } } thu() };
  // nói xong thì phim nói câu thật để so, rồi mới đi tiếp
  const phimThat=async(n,ms,f)=>{ const q=P[i], cung=()=>song()&&n===lan; ve(); await wait(isIOS?320:140); if(!cung()) return; const r=await canh.play(...khitCau(key,q.a,q.b)); if(!cung()) return; if(r===null) mat(); if(!kqua?.tay&&kqua?.t<BONGQUA&&hong>=3){ viec='kho'; return ve() } henDi(Math.max(1400,ms-900),f) };

  // ---- hết một lượt ----
  const hetLuot=()=>{ boKq(); viec='het'; hen=0; luu(); ghiCho(); const du=LT[b].roi.size===P.length; if(du&&b===1) loLen('mlem'); if(du&&b===1) henDi(6000,()=>vaoLuot(2)); else ve() };
  const veHet=()=>{ const {roi}=LT[b], n=P.length-roi.size, D=kq.filter(v=>v>=BONGQUA), R=px.filter(v=>v?.[1]!=null).map(v=>v[1]); return b===1?n?`<b>Còn ${n} câu chưa tới ${BONGQUA}%</b><span>Nói lại ngay lúc này là nhớ nhất.</span>`:`<b>Qua hết ${P.length} câu${D.length?`, trung bình ${Math.round(avg(D))}%`:''}</b><span>Giờ tập phản xạ: máy giấu chữ Anh, người ta vừa dứt lời là bạn nói.</span>`:`<b>${roi.size}/${P.length} câu tự bật ra</b><span>${R.length?`Mở miệng sau ${num1(avg(R))} giây. `:''}${n?`Còn ${n} câu chưa ra, tập lại một lần nữa nhé.`:'Giờ bạn vào vai luôn: phim im tiếng, bạn nói thay diễn viên.'}</span>` };

  const phatHai=async k=>{ if(!kqua?.g) return; giu(); const G=kqua.g, u=URL.createObjectURL(nhip.hai(G.mau,G.toi,G.r,k)); await playUrl(u); URL.revokeObjectURL(u) };

  // ---- lượt 4: lồng tiếng ----
  const cuaToi=y=>vai==='*'||y.who===vai||ai(y).includes(vai), khucIm=()=>ca.filter(cuaToi).map(y=>[y.a,y.b]);
  const nhac=j=>{ const y=ca[j], z=ca.slice(j+1).find(cuaToi); return `<div class="nhac ${y&&cuaToi(y)?'vaiban':''}">${y?`<small>${esc(cuaToi(y)?'Bạn nói':y.who)}</small><p class="en chu1" lang="en">${plainWords(y.t)}</p>`:''}${z?`<p class="sau"><small>Câu tiếp của bạn</small><span lang="en">${esc(z.t)}</span></p>`:''}</div>` };
  const ve3=()=>{ const dang=viec==='long';
    d.innerHTML=dang?`<div class="nh"></div><div class="btns">${nut('dung','stop','Dừng','soft')}</div>`:long?`<div class="kqb"><div class="kq1">${long.p?`<p class="so"><b>${long.p}</b><small>%</small></p><p><b>${loiGiong(long.p)}</b><span>${long.n} câu, tính trung bình</span></p>`:long.im?'<p><b>Chưa nghe thấy giọng bạn</b><span>Nói to hơn, gần micro hơn một chút rồi lồng lại nhé.</span></p>':'<p><b>Đã lồng tiếng xong</b></p>'}</div></div><p class="phude"></p><div class="btns">${long.url?nut('ban',viec==='ban'?'stop':'play',viec==='ban'?'Dừng':'Xem phim với giọng của bạn','big'):''}${nut('long','redo','Lồng lại','soft')}${vaiL.length>1?`<button type="button" class="btn line" data-act="doi">Đổi vai</button>`:''}${nut('xong','check','Xong cảnh này',long.url?'line':'big')}</div>`
      :`<p class="lead2">Giờ bạn là diễn viên. Tới câu của bạn thì phim im tiếng, chữ chạy tới đâu bạn nói tới đó.</p>${vaiL.length>1?`<p class="tip">Bạn đóng vai nào?</p><div class="chips">${[...vaiL,'*'].map(w=>`<button type="button" class="chip" data-act="vai" data-w="${esc(w)}" aria-pressed="${w===vai}">${w==='*'?'Cả cảnh':esc(w)}</button>`).join('')}</div>`:''}<div class="btns">${nut('long','mic','Bắt đầu lồng tiếng','big')}<button type="button" class="btn line" data-act="xong">Để sau</button></div><p class="tip">Đeo tai nghe thì bản thu sạch hơn.</p>`; };
  const longTieng=async()=>{ ngat(); const n=lan, cung=()=>song()&&n===lan; if(long?.url) URL.revokeObjectURL(long.url); long=null; const luc={}; let t0=0, t=null; viec='long'; ve3(); const nh=$('.nh',d); nh.innerHTML='<p class="tip">Chuẩn bị nhé…</p>'; canh.open(box,key,a0); canh.khoi(); canh.toi(a0);
    if(hasTape){ const mo=new Promise(ok=>{ t=record({auto:false,max:(b1-a0)*1000+6000,onGo:()=>{ t0=performance.now(); ok(true) }}); t.done.then(()=>ok(false)) }); if(!await mo&&cung()){ const o=await t.done; t=null; if(o.code==='cancel') return; toast((EARMSG[o.code]||EARMSG.fail)()) } if(!cung()) return t?.cancel() }
    let j=-1, chu=null; nh.innerHTML=nhac(-1); const r=await canh.play(a0,b1,{im:khucIm(),tick:v=>{ let k=-1; for(let m=0;m<ca.length;m++) if(v>=ca[m].a-.25) k=m; if(k!==j){ j=k; nh.innerHTML=nhac(j); chu=j<0?null:chayChu($('.chu1',nh),ca[j]) } chu?.(v); for(const y of ca) if(luc[y.i]===undefined&&v>=y.a) luc[y.i]=(performance.now()-t0)/1000-(v-y.a) }});
    if(!cung()) return t?.cancel(); if(!r){ t?.cancel(); viec=''; ve3(); if(r===null) mat(); return }
    addWords(sum(ca.filter(cuaToi).map(y=>wordsOf(y.t).length))); if(!t){ long={p:0,n:0}; viec=''; return ve3() }
    await wait(350); t.stop(); const o=await t.done; if(!cung()) return; nh.innerHTML='<p class="tip" role="status">Đang ghép giọng bạn vào phim…</p>'; let kq2={p:0,n:0}; if(o.code==='ok') try{ kq2=await ghep(o.blob,luc) }catch{} URL.revokeObjectURL(o.url); if(!cung()) return; long=kq2; viec=''; if(long.p) addPt('bong',long.p); ve3(); if(long.p>=70) loLen('mlem') };
  // bạn mở miệng ở khung thứ mấy. Câu ngay trước cũng của bạn thì đuôi câu đó hay còn vướng ở đầu khúc: bỏ qua, lấy chỗ mở miệng sau quãng nghỉ
  const moMieng=(g,truoc)=>{ if(truoc&&g.a<4) for(let i=0,lang=0;i<Math.min(75,g.n);i++){ if(g.db[i]<g.nen) lang++; else { if(lang>=10&&i-lang<35) return g.a+i; lang=0 } } return g.a };
  // Ghép: lấy tiếng thật của cả cảnh, chỗ câu của bạn thì thay bằng giọng bạn, canh cho giọng bạn vào đúng lúc diễn viên mở miệng
  async function ghep(blob,luc){
    const SR=24000, [T,b16,b24]=await Promise.all([clips.tape(ca,0),nhip.pcm(blob),nhip.pcm(blob,SR)]); if(!T) return {p:0,n:0}; const nen=await nhip.pcm(T.url,SR); URL.revokeObjectURL(T.url); const O=Float32Array.from(nen), diem=[]; let co=0;
    for(const q of cumBong(ca.filter(cuaToi))){ if(!song()) return {p:0,n:0}; if(wordsOf(q.t).length<3||luc[q.i]===undefined) continue; const u=luc[q.i], kh=b16.slice(Math.max(0,Math.round((u-.25)*16000)),Math.round((u+q.b-q.a+.75)*16000)), r=await soGiong(q,kh); if(r&&!r.im) diem.push(diemCau((await mayNghe.nghe(kh,q.t))?.res||null,nhipDiem(r.g))); await wait(0) }
    // hai câu sát nhau của bạn đi chung một khối: đuôi câu trước hay lấn sang câu sau, tính riêng từng câu thì câu sau bị trễ
    const K=[]; ca.forEach((y,k)=>{ if(!cuaToi(y)||luc[y.i]===undefined) return; const o=K.at(-1); if(o&&o.z===k-1&&y.a-ca[k-1].b<.5&&y.b-ca[o.k].a<7) o.z=k; else K.push({k,z:k}) });
    K.forEach(({k,z:cuoi})=>{ const y={...ca[k],b:ca[cuoi].b}, u=luc[y.i], dai=T.at[cuoi]-T.at[k]+ca[cuoi].b-ca[cuoi].a, sau=ca[cuoi+1], het=sau&&!cuaToi(sau)?Math.max(0,Math.min(.35,sau.a-y.b)):.35, g=nhip.soi(b16.slice(Math.max(0,Math.round((u-.2)*16000)),Math.round((u+dai+.5)*16000))), tre=g?clamp(moMieng(g,k&&cuaToi(ca[k-1]))/100-.2-.04,-.2,.45):0;
      const s0=Math.round(T.at[k]*SR), n=Math.round(dai*SR), m=Math.round((dai+het)*SR), v0=Math.round((u+tre)*SR); let em=0; for(let z=0;z<n;z++){ em+=(nen[s0+z]||0)**2; O[s0+z]=0 } if(!g?.noi) return; co++; const S=b24.slice(Math.max(0,v0),v0+m); let ev=1e-9; for(const v of S) ev+=v*v; const to=clamp(Math.sqrt(em/ev*S.length/n),.3,6), mep=SR*.015; S.forEach((v,z)=>{ if(s0+z<O.length) O[s0+z]=clamp(O[s0+z]+v*to*Math.min(1,z/mep,(S.length-z)/mep),-1,1) }) });
    if(!co) return {p:0,n:0,im:true}; return {p:diem.length?Math.round(avg(diem)):0,n:diem.length,url:URL.createObjectURL(nhip.wav([O],SR)),at:T.at,dur:T.dur};
  }
  // xem lại: tiếng chạy bằng bản đã ghép, hình là phim tắt tiếng chạy theo
  const A=new Audio(); let V=null, khungHinh=0; const thoi=()=>{ cancelAnimationFrame(khungHinh); A.pause(); V?.pause(); box.classList.remove('chay') };
  const xemBan=()=>{ if(viec==='ban'){ thoi(); viec=''; return ve3() } canh.stop(); viec='ban'; ve3(); V=canh.cam(box,key,a0); box.classList.add('chay'); const chu=phuDe($('.phude',d),ca), T=long; A.src=T.url; const het=()=>{ if(viec!=='ban') return; thoi(); canh.open(box,key,hinhCho(ca)); V=null; viec=''; if(song()) ve3() }; A.onended=het; A.play().catch(het);
    const theo=()=>{ if(viec!=='ban'||!song()) return thoi(); const t=A.currentTime; let k=T.at.length-1; while(k>0&&T.at[k]>t+.02) k--; const f=ca[k].a+t-T.at[k]; if(V.readyState>=1&&Math.abs(V.currentTime-f)>.22) V.currentTime=f; if(V.paused&&V.readyState>=1) V.play()?.catch(()=>{}); chu(f); khungHinh=requestAnimationFrame(theo) }; theo() };

  const luu=()=>{ const S=[...kq.filter(v=>v!==undefined),...(long?.p?[long.p]:[])], R=px.filter(v=>v?.[1]!=null).map(v=>v[1]), p=S.length?Math.round(avg(S)):0; mut('prog','bong',m=>{ const t=m[key]??={}; (t.c??={})[c]=p||t.c[c]||0; (t.n??={})[c]=kq.filter(v=>v!==undefined&&v<BONGQUA).length; if(R.length) (t.p??={})[c]=Math.round(avg(R)*10)/10; t.d=TODAY }); return p };
  const xong=()=>{ ngat(); thoi(); canh.close(); boSan(); ls.set('bong-cho',null); const p=luu(), R=px.filter(v=>v?.[1]!=null).map(v=>v[1]), yeu=kq.filter(v=>v!==undefined&&v<BONGQUA).length;
    finish(el,{diem:p||100,title:p?`Đạt ${p}%`:'Xong một cảnh',line:esc(p?`${vs(p,'bong').trim()}${R.length?` Bật ra sau ${num1(avg(R))} giây.`:''}${yeu?` Còn ${yeu} câu chưa tới ${BONGQUA}%, nằm ở đầu danh sách.`:''}`.trim()||loiGiong(p)+'.':'Miệng đã chạy theo người ta cả cảnh rồi.'),
      extra:`${phimBox(key,'nho')}<ul class="phr">${P.map((q,k)=>[q,k]).sort((y,z)=>(kq[y[1]]??999)-(kq[z[1]]??999)).map(([q,k])=>`<li><span><b lang="en">${esc(q.t)}</b><small>${esc(q.vi||'')}</small></span>${kq[k]!==undefined?`<span class="mn ${kq[k]>=75?'tot':''}">${kq[k]}%</span>`:''}<button type="button" class="ib" data-act="cau" data-i="${k}" aria-label="Nghe câu này">${ico('play')}</button></li>`).join('')}</ul><div class="btns">${yeu?nut('lainoi','mic',`Nói lại ${yeu} câu đó`,'soft'):''}${c+1<C.length?`<a class="btn line" href="#shadowing-${key}.${c+2}">Cảnh tiếp theo</a>`:''}<a class="btn line" href="#shadowing">Chọn cảnh khác</a></div>`});
    canh.open($('.end .phim',el),key,hinhCho(ca)); acts(root,{cau:z=>{ canh.stop(); const q=P[z.dataset.i]; canh.play(...khitCau(key,q.a,q.b)) },phat:()=>{ if(canh.on()) return canh.stop(); canh.play(a0,b1) },lainoi:()=>{ ls.set('bong-cho',{v:2,ma,d:TODAY,b:1,i:kq.findIndex(v=>v<BONGQUA),kq,px,r1:kq.map((v,k)=>v>=BONGQUA?k:-1).filter(k=>k>=0),r2:[...LT[2].roi]}); route() }}) };
  const sangLong=()=>{ ngat(); boKq(); boSan(); b=3; viec=''; luu(); ghiCho(); buoc(); ve3(); scrollTo(0,0) };
  // mọi nút khởi động đều đi qua đây: mở khoá khung phim và xin micro ngay trong cú bấm
  const bam=f=>{ noiLai=false; ngat(); canh.khoi(); xin(f) }, di=()=>{ const k=viec==='kho'?0:s>=3?2:s; hong=im=0; bam(()=>b===2?hoi():chay(k)) };
  function dung(){ ngat(); boSan(); thoi(); viec=''; b===3?ve3():ve() }
  acts(root,{phat:()=>{ if(viec==='long') return; if(viec==='ban') return xemBan(); if(b===0) return viec?dung():bat(); if(b===3){ if(canh.on()) return canh.stop(); canh.open(box,key,a0); return canh.play(a0,b1) } if(K1()){ giu(); return canh.play(...khitCau(key,P[i].a,P[i].b)) } if(viec==='het') return; viec===''||viec==='im'?di():dung() },
    bat:()=>bat(), vao:()=>bam(()=>vaoLuot(1)), khong:()=>{ lan++; tay=true; boSan(); sauXin() }, dung, di, cau:()=>viec==='thu'?luot?.stop():viec===''?di():0, buoc:z=>{ hong=0; const k=+z.dataset.k; bam(()=>chay(k)) }, toicau:z=>{ i=+z.dataset.k; hong=im=0; bam(lam) },
    tiep, lai:()=>bam(()=>b===2?hoi():chay(3)), nghelai:()=>bam(()=>b===2?hoi():chay(1)), desau:()=>{ const h=LT[b].hoan; h[i]=(h[i]||0)+1; tiep() }, lam:()=>{ LT[b].hoan={}; bam(()=>vaoLuot(b)) }, sang2:()=>bam(()=>vaoLuot(2)), sang3:sangLong,
    hai:()=>phatHai(), tu:z=>phatHai(+z.dataset.k), toi:()=>{ if(kqua){ giu(); playUrl(kqua.url) } }, vai:z=>{ vai=z.dataset.w; ve3() }, doi:()=>{ if(long?.url) URL.revokeObjectURL(long.url); long=null; ve3() }, long:longTieng, ban:xemBan, xong});
  const K1=()=>/^(kq|giu|kho)$/.test(viec);
  el.addEventListener('click',e=>{ if(e.target.closest('.kyd summary')) return giu(); const w=e.target.closest('[data-pw],.chu1 [data-w]'); if(!w||viec==='long') return; const x=w.dataset.pw?null:kqua?.W?.words[w.dataset.w]; if(K1()) giu(); else if(viec) dung(); wordSheet(w.dataset.pw||w.textContent,x?.h||'',x?.st||'') });
  el.addEventListener('keydown',e=>{ const g=e.target.closest?.('.ct'); if(g&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); phatHai(+g.dataset.k) } });
  const an=()=>{ if(document.hidden&&/^(chay|thu|so|im|kq|long)$/.test(viec)) dung() }; document.addEventListener('visibilitychange',an); // khoá máy hay sang app khác thì dừng, đừng nói một mình
  if(cho){ b=cho.v===2?cho.b:cho.b===2?3:cho.b; i=clamp(cho.i,0,P.length-1); while((b===1||b===2)&&LT[b].roi.size>=P.length){ b++; i=0 } if((b===1||b===2)&&LT[b].roi.has(i)) i=ke()??i } buoc(); ve();
  return ()=>{ ngat(); thoi(); document.removeEventListener('visibilitychange',an); A.removeAttribute('src'); canh.close(); if(kqua?.url) URL.revokeObjectURL(kqua.url); if(long?.url) URL.revokeObjectURL(long.url) };
}};
// đường dẫn cũ của phòng nói nhại vẫn chạy
ROOMS.nhai={open(root,key){ if(CANH[catKhoa(key)[0]]) return ROOMS.shadowing.open(root,key); location.replace('#shadowing') }};

// ---- video YouTube: nói đè hoặc nói sau, tua lại, chậm, lặp một đoạn, thu giọng nghe lại ----
function bongYt(root,id){
  const kv=KVID.get('k-'+id)||XVID.get('k-'+id), x=BONG.find(y=>y[1]===id)||(kv&&['',id,kv[1][1],kv[0][1],kv[0][3]]); if(!x) return lost(root); const v={kind:'my',key:'',yt:id}, tb=tube.ok(v), link='https://www.youtube.com/watch?v='+id;
  const el=frame(root,{title:x[2],sk:'noi',lead:`${esc(x[3])}, giọng ${ACC[x[4]]}. Nghe tới đâu nói theo tới đó.`,back:kv?xvNha(vid('k-'+id)):['#shadowing','Shadowing']}); let bad=false, ghi=null, url='', got=0;
  el.innerHTML=`${tb?'<div class="tube"></div>':''}<div class="vb"></div>`; const box=$('.tube',el), d=$('.vb',el);
  const draw=()=>{ const o=tb&&!bad; d.innerHTML=`${o?'':`<div class="btns"><a class="btn big" href="${link}" target="_blank" rel="noopener">${ico('play')}<span>Mở video trên YouTube</span></a></div><p class="tip">${bad?'Chủ video này chỉ cho xem trên YouTube.':'Ở đây chưa chạy được YouTube trong trang.'} Nói theo xong thì quay lại đây bấm Xong.</p>`}
    <ol class="dau1"><li><b>Nói đè:</b> nói cùng lúc với họ, kể cả khi chưa kịp chữ.</li><li><b>Nói sau:</b> họ dừng thì bạn nhại lại cả câu, giống từng chỗ lên xuống giọng.</li><li>Câu nào vấp thì bấm Lặp một đoạn, nói theo 5 lần.</li></ol>
    <div class="btns">${hasTape?`<button type="button" class="btn soft" data-act="ghi">${ico(ghi?'stop':'rec')}<span>${ghi?'Dừng thu':'Thu giọng tôi'}</span></button>`:''}${url?`<button type="button" class="btn soft" data-act="nghe">${ico('play')}<span>Nghe giọng tôi</span></button>`:''}<button type="button" class="btn big" data-act="xong">${ico('check')}<span>Xong</span></button></div>` };
  if(tb) tube.open(box,id,{title:x[2],cc:'en',auto:true,on:m=>{ if(m.err){ bad=true; tube.close(); box.remove(); return draw() } if(m.got!==undefined) got=m.got }});
  acts(root,{ghi:async()=>{ if(ghi) return ghi.stop(); tube.pause(); ghi=record({auto:false,max:60000}); draw(); const o=await ghi.done; ghi=null; if(!el.isConnected) return; if(o.code==='ok'){ if(url) URL.revokeObjectURL(url); url=o.url } else if(o.code!=='cancel') toast((EARMSG[o.code]||EARMSG.fail)()); draw() },nghe:()=>{ tube.pause(); playUrl(url) },
    xong:()=>{ tube.close(); mut('prog','bongyt',m=>{ m[id]={d:TODAY,n:(m[id]?.n||0)+1} }); if(!tb||bad) addMin('noi',240); finish(el,{title:'Miệng đã chạy theo',line:got>=30?`Bạn đã nói theo ${mmss(got)}.`:'Mai nói theo lại video này một lần nữa là thấy trơn hơn hẳn.',extra:`<div class="btns"><a class="btn line" href="${kv?'#kenh-'+kv[0][0]:'#shadowing'}">Chọn video khác</a></div>`}) }});
  draw(); return ()=>{ tube.close(); if(url) URL.revokeObjectURL(url) };
}

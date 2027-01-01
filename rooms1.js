// Các phòng luyện (phần 1): nghe video, kể lại, phản xạ. Chép chính tả nằm ở canh.js, shadowing ở shadow.js, trò chuyện ở talk.js.
const ROOMS = {}, cur = {step:null,hash:'',off:null,tu:null,nho:{}}; // tu: trang đã mở ra bài này [địa chỉ, tên]. nho: điều phòng muốn nhớ khi quay lại
const SKVI = {nghe:'Nghe',noi:'Nói',doc:'Đọc',viet:'Viết'};

// đồng hồ học: chỉ tính lúc trang đang mở và bạn đang thật sự làm
const clock = {sk:'',acc:0,act:Date.now()};
['pointerdown','keydown','scroll'].forEach(e=>addEventListener(e,()=>clock.act=Date.now(),{passive:true}));
const clockSave = ()=>{ if(clock.acc>=5&&clock.sk) addMin(clock.sk,clock.acc); clock.acc=0 };
setInterval(()=>{ if(!clock.sk||document.hidden) return; if(Date.now()-clock.act<75000||talking||ear.cur||tape.cur||tube.on()||canh.on()) clock.acc++; if(clock.acc>=60) clockSave() },1000);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) clockSave() });

function frame(root,{title,lead='',sk,back,tem=''}){
  const s=cur.step, P=planOf(TODAY), i=s?P.findIndex(x=>x.id===s.id):-1, ve=cur.tu||back||['#hom-nay','Hôm nay']; clock.sk=sk||'';
  root.innerHTML=`<section class="room"><header class="rhead"><div class="wrap"><p class="rtop"><a class="back" href="${esc(ve[0])}">${ico('back')}<span>${esc(ve[1])}</span></a>${i>=0?`<span class="stp">Bước ${i+1} trong ${P.length}</span>`:''}</p><div class="rh1"><div><h1${title.length>34?' class="tendai"':''}>${esc(title)}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div>${tem||(BAN[sk]?temSVG(BAN[sk]):'')}</div></div></header><div class="wrap rb"></div></section>`;
  return $('.rb',root);
}
function acts(root,map){ root.onclick=e=>{ if(cur.step&&e.target.closest('button,a')) lockPlan(); const b=e.target.closest('[data-act]'); if(!b||b.disabled) return; const f=map[b.dataset.act]; if(f) f(b,e) } }
const lost = root=>{ frame(root,{title:'Không tìm thấy bài này',lead:'Có thể bài đã được đổi. Quay về hôm nay để học tiếp.'}); root.onclick=null };
const LAUGH = [['Làm tốt lắm.','Bạn vừa làm việc mà hôm qua còn ngại.'],['Đều tay thế này là đúng cách.','Không cần giỏi ngay, chỉ cần quay lại.'],['Miệng đã mở, tai đã quen.','Ngày mai sẽ nhẹ hơn hôm nay một chút.'],['Thầy ghi nhận.','Mỗi lần lặp lại là một lần não nhớ sâu hơn.'],['Tốt.','Giữ nhịp này, đừng vội.']];
// xong một bước: ghi lại, khen bằng con số thật, chỉ bước kế tiếp
// diem: làm được bao nhiêu phần trăm, nếu phòng có chấm. Dưới một nửa thì động viên, không khen quá lời
function finish(el,{title,line='',extra='',diem=100,phu=false}){
  silence(); loCat(); clockSave(); const s=cur.step; if(s){ lockPlan(); if(!isDone(s)) mut('days',TODAY,d=>{ d.done??={}; d.done[s.id]=Date.now() }) }
  const nx=nextStep(), P=planOf(TODAY), all=!nx&&P.length, kem=!all&&diem<50, mi=newMiles(), cam=camMoi(), ve=!all&&cur.tu&&cur.tu[0]!=='#hom-nay'&&!extra.includes(`"${cur.tu[0]}"`)?cur.tu:null;
  el.innerHTML=`<div class="end"><div class="em">${bara(all?'ngam':kem?'nghi':'mung',{chu:all?'Phê quá~':kem?'Cố lên nè~':'Đỉnh nóc!'})}${toi(kem?'ua':'mlem')}</div>${goldWeeks().length?starRow():''}<h2 tabindex="-1">${esc(title)}</h2>${line?`<p>${line}</p>`:''}${cam}${mocKhoe(mi)}${extra}<div class="btns">${all?'<a class="btn big" href="#xong">Nhận phiếu cuối ngày</a>':nx?`<a class="btn ${phu?'line':'big'}" href="${stepText(nx).go}">${ico('next')}<span>Tiếp: ${esc(stepText(nx).t)}</span></a>`:''}${ve?`<a class="btn soft" data-ve href="${esc(ve[0])}">${ico('back')}<span>${esc(ve[1])}</span></a>`:'<a class="btn soft" href="#hom-nay">Về hôm nay</a>'}</div></div>`;
  $('h2',el).focus({preventScroll:true}); el.scrollIntoView({block:'start',behavior:still?'auto':'smooth'});
}
const vs = (now,k,unit='%',low=false)=>{ const L=allPts(k); const p=L.length>1?L.at(-2):null; if(p===null) return ''; const d=Math.round((now-p)*10)/10; return !d?` Bằng lần trước.`:` Lần trước ${num1(p)}${unit}, ${(d>0)!==low?'tốt hơn':'thấp hơn'} ${num1(Math.abs(d))}${unit==='%'?' điểm':unit}.` };

// ---- phòng nghe: ba lần nghe, có dẫn từng lần ----
const LAPS = {
  // ba lượt theo cách RM của BTS kể đã học tiếng Anh qua phim Friends: phụ đề tiếng mẹ đẻ, phụ đề tiếng Anh, rồi bỏ phụ đề
  base:[['Lần 1: phụ đề Việt, hiểu chuyện','Bật phụ đề tiếng Việt nếu có. Xem một mạch, nắm được ai, ở đâu, chuyện gì.'],['Lần 2: phụ đề Anh','Đổi sang phụ đề tiếng Anh. Nối tiếng nghe được với chữ. Gặp câu hay thì dừng lại, đọc to theo 2 lần.'],['Lần 3: tắt phụ đề, nói theo','Nghe lại từ đầu, không nhìn chữ. Miệng nói theo ngay sau người ta. Không cần đúng hết, cần mở miệng.']],
  // phim và video chạy ngay trong trang: chữ tự đổi theo từng lần
  trong:[['Lần 1: chữ Việt, hiểu chuyện','Chữ Việt tự bật. Xem một mạch, nắm được ai, ở đâu, chuyện gì.'],['Lần 2: chữ Anh, nối tiếng với chữ','Chữ Anh tự bật. Từ lạ thì bấm vào để xem nghĩa, câu chưa hiểu thì bấm Chữ Việt. Câu nào thích thì nghe lại và đọc to theo.'],['Lần 3: tắt chữ, nói theo','Xem lại từ đầu, không nhìn chữ. Miệng nói theo ngay sau người ta, bắt chước cả giọng điệu.']],
  // video bạn tự mang vào: lần đầu bật cả hai thứ chữ, câu nào chưa hiểu thì nghe lại ngay câu đó
  rieng:[['Lần 1: chữ Anh và chữ Việt, hiểu hết','Câu nào chưa rõ thì bấm Nghe lại, hoặc Lặp câu cho tới khi nghe ra. Từ lạ thì bấm vào từ đó để xem nghĩa.'],['Lần 2: chỉ chữ Anh','Mắt nhìn chữ, tai bắt tiếng. Câu nào hay thì bấm Nói theo câu này.'],['Lần 3: tắt chữ, nói theo','Xem lại từ đầu, không nhìn chữ. Miệng nói theo ngay sau người ta, bắt chước cả giọng điệu.']],
  // nghe cho thấm (damxem.js): một mạch, hiểu ý là được, chán thì đổi
  tham:[['Nghe một mạch','Nhìn hình mà đoán, hiểu ý là được, sót vài chữ cũng không sao. Khó quá thì bật chữ Anh. Chán thì đổi video khác, không ai chấm điểm.']],
  one:[['Nghe lại, không phụ đề','Nghe trọn một lần, không dừng. Để ý câu nào lần trước chưa nghe ra mà giờ nghe ra.']]
};
const CHU3 = ['vi','en','']; // chữ bật sẵn ở mỗi lần xem
const RM3 = 'Xem 3 lần như RM của BTS học qua phim Friends: chữ Việt, chữ Anh, rồi tắt chữ.';
const RIENG3 = 'Nghe đi nghe lại từng câu cho tới khi hiểu hết, rồi nói theo.';
const ytFind = q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const vidMeta = v=>[v.ch,v.no,v.acc?'giọng '+ACC[v.acc]:'',v.lv,v.dur].filter(Boolean).map(esc).join(' · ');
function swapVid(key){ // đổi sang video khác cùng loại, sửa luôn kế hoạch hôm nay
  mut('videos',key,v=>{ v.skip=true }); const m=key.match(/^t-([a-z]+)-/), nk=m?nextTopic(m[1]):phimKe(vid(key).th||themeOf(TODAY).id);
  lockPlan(); mut('days',TODAY,d=>{ d.plan=d.plan.map(s=>s.a===key?{...s,a:nk,id:s.k+'-'+nk}:s) }); return nk;
}
function watchRoom(mode){ return {open(root,key){
  const v=vid(key); if(!v) return lost(root); const phut=v.kind==='phut'; if(phut&&!tngMo(v.n)) return tngChua(root,v); const film=v.kind==='film', ken=v.kind==='kenh', nha=rap.ok(v), R=nha?rap:tube, rieng=v.kind==='my', tham=mode==='tham', mot=tham||mode==='on', kieu=tham?'tham':mode==='on'?'one':nha||tube.ok(v)?(rieng?'rieng':'trong'):'base'; let L=LAPS[kieu]; if(nha) v.sec=Math.round(rap.len(key)); const long=v.sec>480;
  // n: đang xem lần mấy (đếm từ 0). qua: những lần đã xem xong
  const s0=vst(key), con=s0.lapDay&&ddiff(s0.lapDay,TODAY)<=3&&s0.lapMode===mode; let n=con?Math.min(s0.lapN||0,L.length):0, tf=[], pct=null, ask=false; const qua=new Set(con?s0.lapOk||[...Array(n).keys()]:[]);
  const el=frame(root,{title:film?v.t:v.t,sk:'nghe',lead:tham?'Hiểu ý là được. Cứ nghe, tiếng Anh tự ngấm.':mode==='on'?'Nghe 1 lần, không phụ đề.':rieng?RIENG3:RM3,...(tham?{back:['#tham','Nghe cho thấm']}:ken?{back:xvNha(v)}:phut?{back:['#phut','Phim một phút']}:{})});
  // tb: video chạy ngay trong trang. bad: chủ video chỉ cho xem trên YouTube, khi đó quay về cách mở đường dẫn
  const tb=nha||tube.ok(v), tep=!!v.may; let bad=false, end=false; el.innerHTML=`${tb&&L.length>1?'<div class="lanx" role="group" aria-label="Ba lần xem"></div>':''}${tb?`<div class="${nha?'rap':'tube'}"></div>`:''}<div class="vb"></div>`; const lx=$('.lanx',el), box=$('.tube,.rap',el), bd=$('.vb',el), inPage=()=>tb&&!bad; root.classList.toggle('coi',tb); if(tb&&xoay.duoc()) $('.rhead .wrap',root).insertAdjacentHTML('beforeend',nutXoay());
  const w=()=>{ const x=ls.get('watch'); return x&&x.key===key&&x.lap===n?x:null }, been=x=>!x?0:x.s!==undefined?x.s:inPage()&&R.live()?0:(Date.now()-x.t0)/1000; // đã xem bao nhiêu giây: khung báo thì theo khung, không thì theo đồng hồ
  const can=()=>v.sec*(long&&n>0?300/v.sec:1), du=()=>{ const x=w(); return n<L.length&&(end||!!x&&been(x)>=can()*.6&&!!(v.sec||!inPage())) };
  // Thanh mỏng Lần 1, 2, 3 ngay trên hình: vạch đỏ dài ra theo phần đã xem, xem đủ thì lần kế tiếp sáng lên, một chạm là sang
  const veLan=()=>{ if(!lx) return; if(!inPage()){ lx.remove(); return } const d=du(), p=end?1:v.sec?clamp(been(w())/can(),0,1):0, h=`${n}.${d}.${[...qua]}`;
    if(lx.dataset.h!==h){ lx.dataset.h=h; lx.innerHTML=L.map(([t],i)=>{ const cuoi=i===n&&d&&i===L.length-1, s=i===n?'nay':qua.has(i)?'xong':d&&i===n+1?'toi':'sau'; return `<button type="button" data-act="lan" data-i="${i}" data-s="${cuoi?'toi':s}" ${i===n?'aria-current="step"':''} aria-label="${esc(cuoi?'Xong '+t.split(':')[0].toLowerCase()+', sang phần cuối':t+(s==='xong'?', đã xem xong':''))}">${s==='xong'?ico('check'):''}<span>${cuoi?'Xong lần '+(i+1):'Lần '+(i+1)}</span>${s==='toi'||cuoi?ico('next'):''}</button>` }).join('') }
    lx.children[n]?.style.setProperty('--daxem',Math.max(6,p*100).toFixed(1)+'%') };
  // Đang xem ngang mà hết phim: ô chữ mời sang lần kế tiếp luôn, khỏi phải xoay lại. Xong cả ba lần thì thôi khoá màn hình ngang để thấy phần cuối bài
  const veHetL=()=>{ const o=$('.xem',el); if(!o) return; $('.hetl',o)?.remove(); if(end&&n<L.length&&L.length>1){ const cuoi=n===L.length-1; o.insertAdjacentHTML('beforeend',`<div class="hetl"><b>Xong lần ${n+1}</b><button type="button" class="btn sm" data-act="lan" data-i="${cuoi?n:n+1}"><span>${cuoi?'Sang phần cuối':`Lần ${n+2}: ${CHU3[n+1]?'chữ Anh':'tắt chữ'}`}</span>${ico('next')}</button></div>`) } root.classList.toggle('xongl',n>=L.length); xoay.roi() };
  const draw=()=>{
    const x=w(), away=been(x), need=can(), enough=du(); veLan(); veHetL();
    const dan=rieng&&SOLO&&!inPage()&&(v.src!=='yt'||tep); // link TikTok, Facebook: chỉ cách mang video vào app trước đã
    const cu=phut&&n>=L.length&&$('.after',bd); bd.innerHTML=`${dan?tepHuong(v,bad):''}${inPage()&&!mot?moXe.the(v):''}<div class="card vhead">${tb||dan?'':`<span class="im">${vidPhoto(v)}<em>${esc(v.ch)}</em>${v.dur?`<i>${v.dur}</i>`:''}</span>`}<div class="in"><p class="meta">${vidMeta(v)}</p>${phut?tngNghia(v):v.s?`<p>${esc(v.s)}</p>`:''}<p class="mini"><button type="button" class="lk" data-act="save" aria-pressed="${!!vst(key).save}">${ico('mark')}${vst(key).save?'Đã lưu':'Lưu video này'}</button>${tham||v.kind==='topic'||film?`<button type="button" class="lk" data-act="swap">${ico('redo')}Đổi video khác</button>`:''}${ken?`<a class="lk" href="#shadowing-yt-${v.yt}">${ico('mic')}Shadowing video này</a>`:''}${nha?`<a class="lk" href="${esc(v.url)}" target="_blank" rel="noopener">${ico('out')}${phut?'Trang gốc của VOA':'Xem bản đầy đủ trên YouTube'}</a>`:inPage()&&!tep?`<a class="lk" href="${esc(v.url)}" target="_blank" rel="noopener" data-act="go">${ico('out')}Không hiện video? Mở YouTube</a>`:''}${rieng?`<button type="button" class="lk" data-act="ten">${ico('pen')}Đổi tên</button>${tep&&v.url?`<a class="lk" href="${esc(v.url)}" target="_blank" rel="noopener">${ico('out')}Mở link gốc</a>`:''}${tep?`<button type="button" class="lk" data-act="bo">${ico('x')}Xoá video khỏi app</button>`:''}`:''}${nha||tep||rieng&&v.src!=='yt'?'':`<a class="lk" href="${ytFind(film?v.film+' '+v.t.split(': ')[1]+' movie clip':v.t+' '+v.ch)}" target="_blank" rel="noopener">${ico('find')}${tb?'Video đã bị xoá? Tìm lại':'Không mở được? Tìm lại'}</a>`}</p></div></div>${bad&&!tep?'<p class="note">Chủ video này chỉ cho xem trên YouTube. Bấm Mở video ở dưới, nghe xong thì quay lại đây.</p>':''}
    ${mot?'':`<p class="lead3">${rieng?RIENG3:RM3}</p>`}<ol class="laps">${L.map(([t,d],i)=>`<li class="${i===n?'now':qua.has(i)?'done':''}"><h2>${i!==n&&qua.has(i)?ico('check'):''}${t}</h2>${i===n?`<p>${d}${long&&i>0?' Video dài, lần này chỉ cần 5 phút đầu.':''}</p><div class="btns">${inPage()||!v.url?'':`<a class="btn big" href="${esc(v.url)}" target="_blank" rel="noopener" data-act="go">${ico('play')}<span>${x?'Mở lại video':'Mở video'}</span></a>`}${x||inPage()?`<button type="button" class="btn ${enough?'big':'line'}" data-act="lap">${ico('check')}<span>Tôi đã nghe xong ${L.length>1?'lần '+(i+1):''}</span></button>`:''}</div>${ask?`<div class="note"><p>${inPage()?(away>=1?`Bạn mới xem ${mmss(away)}.`:'Video chưa chạy ở đây.'):`Bạn mới rời trang ${mmss(away)}.`} Bạn đã nghe hết trên máy khác chưa?</p><button type="button" class="btn soft" data-act="yes">Rồi, đã nghe hết</button></div>`:enough?`<p class="tip">${end?'Video đã chạy hết.':`Bạn đã xem khoảng ${mmss(v.sec?Math.min(away,need*1.5):away)}.`}</p>`:inPage()?`<p class="tip">${x?'Nghe xong thì bấm nút trên.':'Bấm nút phát ở trên là chạy ngay tại đây.'}</p>`:x?'<p class="tip">Nghe xong thì quay lại đây bấm nút trên.</p>':''}`:''}</li>`).join('')}</ol>${n>=L.length?after():''}`; if(cu) $('.after',bd).replaceWith(cu); else if(phut&&n>=L.length) tngGan(bd,v);
  };
  const rate=[['Dưới 60%',50],['60 đến 80%',70],['80 đến 95%',88],['Gần hết',97]];
  const after=()=>`<div class="after">${mot?'':phut?tngSau(v):v.kind==='voa'?`<h2>Ba câu kiểm tra</h2><ul class="tf">${v.L.tf.map(([q,a],i)=>`<li class="${tf[i]===undefined?'':tf[i]===a?'right':'wrong'}"><p lang="en">${esc(q)}</p><div class="btns">${[[1,'Đúng'],[0,'Sai']].map(([b,t])=>`<button type="button" class="btn sm ${tf[i]===b?'':'soft'}" data-act="tf" data-i="${i}" data-b="${b}" ${tf[i]!==undefined?'disabled':''}>${t}</button>`).join('')}</div>${tf[i]!==undefined?`<small>${tf[i]===a?'Chính xác.':`Chưa đúng. Câu này ${a?'đúng':'sai'} với bài.`}</small>`:''}</li>`).join('')}</ul>`:`<h2>${film?'Ba câu thoại bạn nghe được':'Ba điều bạn nghe được'}</h2><p class="tip">${film?'Chép lại theo tai, sai chính tả cũng được. Rồi nói to mỗi câu 3 lần như nhân vật.':'Viết tiếng Anh, từ hay cụm từ cũng được.'}</p><div class="three">${[0,1,2].map(i=>`<input class="tx" lang="en" aria-label="Điều ${i+1}" value="${esc(vst(key).note?.[i]||'')}" autocomplete="off">`).join('')}</div>`}
    <h2>Bạn hiểu khoảng bao nhiêu?</h2><div class="btns rate">${rate.map(([t,p])=>`<button type="button" class="btn soft" data-act="rate" data-p="${p}">${t}</button>`).join('')}</div></div>`;
  // xem ngay trong trang thì đồng hồ học đã đếm rồi, chỉ cộng thêm khi bạn xem ở ngoài hoặc khung không báo giờ
  const credit=(s,out=!inPage()||!R.live())=>{ if(out) addMin('nghe',Math.min(s,(long&&n>0?300:v.sec||300)*1.5)); ls.set('watch',null) };
  const play=()=>{ end=false; R.open(box,nha?key:tep?tepMay.ma(key):ytId(v),{title:v.t,sec:v.sec,tep:tep?key:'',cc:tham?ls.get('chutham',''):L.length>1&&(n?CHU3[n]:rieng?'hai':ls.get('chu1','vi'))||'',auto:n<L.length,on:m=>{
    if(m.chu!==undefined){ if(tham) ls.set('chutham',m.chu); if(!n&&!rieng&&L.length>1&&/vi|hai/.test(m.chu)) ls.set('chu1',m.chu); return } // lần xem đầu: bạn thích một hay hai thứ chữ thì video sau cũng vậy
    if(m.err){ bad=true; L=tham?LAPS.tham:mode==='on'?LAPS.one:LAPS.base; ls.set('watch',null); R.close(); box.remove(); root.classList.remove('coi'); xoay.tat(); return draw() }
    if(m.dur){ if(!v.sec) v.sec=Math.round(m.dur); if(v.kind==='my') mut('videos',key,x=>{ x.len=Math.round(m.dur); if(m.name&&x.t==='Video YouTube') x.t=m.name.slice(0,120) }); return }
    if(m.end) khoaMan.mo(); if(n>=L.length) return m.end?veHetL():undefined; const x=w()||{key,lap:n,t0:Date.now()}, was=x.s||0; if(m.got!==undefined){ x.s=(x.s0||0)+m.got } ls.set('watch',x); const need=can();
    if(m.end&&x.s>=need*.4) end=true; if(m.play||m.end||(was<need*.6&&x.s>=need*.6)){ ask=false; draw() } else veLan() }}); const x=w(); if(x?.s) ls.set('watch',{...x,s0:x.s}) };
  // sang lần xem thứ i. tinh: lần vừa rồi được tính là đã xem xong
  const sang=(i,tinh)=>{ ask=false; if(tinh) qua.add(n); n=i; mut('videos',key,x=>{ x.lapDay=TODAY; x.lapMode=mode; x.lapN=n; x.lapOk=[...qua].sort(); if(tinh) x.laps=(x.laps||0)+1; x.last=TODAY }); if(inPage()){ if(n<L.length) play(); else R.pause() } draw() };
  const next=()=>{ sang(n+1,true); (n>=L.length?$('.after',el):inPage()?lx||box:null)?.scrollIntoView({behavior:still?'auto':'smooth'}) };
  acts(root,{ go:()=>{ silence(); R.pause(); if(!w()) ls.set('watch',{key,lap:n,t0:Date.now()}); ask=false; setTimeout(draw,400) },
    lan:b=>{ const i=+b.dataset.i, a=been(w()); if(i===n&&!du()) return toast(L[n][0]+'.'); const tinh=n<L.length&&(end||!!v.sec&&a>=can()*.4); if(tinh) credit(a); else ls.set('watch',null); i===n?next():sang(i,tinh) },
    lap:()=>{ const a=been(w()), need=v.sec?can():60; if(!tham&&!end&&a<need*.4&&!ask){ ask=true; return draw() } credit(a); next() }, yes:()=>{ credit(v.sec||300,true); next() },
    ten:()=>tepTen(key,()=>{ $('h1',root).textContent=v.t=vst(key).t; draw() }), bo:()=>tepBo(key), save:()=>{ mut('videos',key,x=>{ x.save=x.save?0:TODAY }); draw() }, swap:()=>{ if(tham){ mut('videos',key,x=>{ x.skip=true }); location.hash='#tham-'+thamKe(key); return } const k=swapVid(key); toast('Thầy đã đổi sang video khác.'); location.hash=(film?'#phim-':'#xem-')+k },
    tf:b=>{ const i=b.dataset.i; tf[i]=+b.dataset.b; dungSai(tf[i]===v.L.tf[i][1]); draw() },
    rate:b=>{ pct=+b.dataset.p; const T=v.kind==='voa'&&!mot?v.L.tf:null; if(T&&[0,1,2].some(i=>tf[i]===undefined)) return toast('Trả lời nốt ba câu ở trên đã.'); const note=$$('.three input',el).map(i=>i.value.trim());
      const ok=T?T.filter((q,i)=>q[1]===tf[i]).length:null; if(ok!==null) addPt('comp',Math.round(ok/3*100)); addPt('und',pct); mut('videos',key,x=>{ x.done=x.done||TODAY; x.pct=pct; x.lapN=0; x.lapDay=''; delete x.lapOk; if(note.some(Boolean)) x.note=note });
      if(tham) return thamXong(el,key,pct,b.textContent);
      const say=pct<60?'Bài này còn khó, không sao cả. Thầy sẽ cho nghe lại cuối tuần.':pct<80?'Đúng tầm rồi. Nghe lại một lần nữa vào cuối tuần là chắc.':pct<96?'Vừa sức nhất để tai lên tay.':'Bạn nghe tốt bài này.';
      finish(el,{title:mode==='on'?'Nghe lại xong':'Xong ba lần xem',line:esc(`${ok!==null?`Đúng ${ok}/3 câu. `:''}Hiểu ${b.textContent.toLowerCase()}. ${say}`),extra:v.kind==='voa'&&pct>=97&&(ok??3)===3&&mode!=='on'?'<p><button type="button" class="btn line" data-act="jump">Bài này dễ quá, nhảy thêm 3 bài</button></p>':phut?tngXong(v):ken?`<div class="btns"><a class="btn line" href="#shadowing-yt-${v.yt}">${ico('mic')}<span>Shadowing video này</span></a><a class="btn line" href="${xvNha(v)[0]}">${ico('play')}<span>${v.k[0]?'Video khác của kênh':'Về '+esc(xvNha(v)[1])}</span></a></div>`:''}) },
    tam:b=>{ setConf('thamb',+b.dataset.v); toast(`Đã đổi sang tầm ${THAMTAM[b.dataset.v-1][1]}.`); location.hash='#tham-'+thamKe(key) },
    jump:b=>{ mut('prog','voa',p=>{ p.i=Math.min(VOA.length-1,Math.max(p.i||0,VOA.findIndex(x=>x.id===key)+1)+3) }); b.disabled=true; b.textContent='Đã nhảy 3 bài' } });
  const vis=()=>{ if(!document.hidden&&w()) draw() }; document.addEventListener('visibilitychange',vis); if(tb) play(); draw(); return ()=>{ R.close(); document.removeEventListener('visibilitychange',vis) };
}} }
ROOMS.xem=watchRoom('xem'); ROOMS.tham=watchRoom('tham'); ROOMS.on=watchRoom('on'); ROOMS.phim=watchRoom('phim');

// ---- kể lại / nói theo chủ đề: 60, 45, 30 giây ----
const RETELL = [['Who is in it, and where are they?','Có những ai, họ đang ở đâu?'],['What happens first?','Đầu tiên có chuyện gì?'],['What happens next, or at the end?','Rồi chuyện gì xảy ra, kết thúc ra sao?'],['What did you like, or what surprised you?','Bạn thích gì, hay bất ngờ điều gì?']];
const KEMAU = [["It's about a man who …",'Chuyện kể về một người…'],['First, … Then …','Đầu tiên… Rồi…'],['In the end, …','Cuối cùng…'],['I liked it because …','Tôi thích vì…']];
// câu mở đầu của mỗi bài thì tự đứng một mình được; bỏ câu đóng vai kiểu "Hi, how can I help you?" khi còn đủ câu khác
const hoiMoDau = L=>{ const Q=L.map(b=>b.q[0]), T=Q.filter(x=>/\?$/.test(x.q)&&!/^(Hi|Hello|Hey|Good|Excuse|Front desk|Emergency|You're|You look|They're)\b/.test(x.q)), K=T.length>3?T:Q; return shuffle(K).slice(0,4).sort((a,b)=>K.indexOf(a)-K.indexOf(b)) };
ROOMS.ke={open(root,arg){
  const m=arg.match(/^tp-([a-z]+)-(\d)$/), c=/^cd-/.test(arg)?cdTheo(arg.slice(3)):null, v=m||c?null:vid(arg), les=LESSONS.find(l=>l.id===arg), th=m?themeBy(m[1]):c?THEMES[Math.floor(ltSo(c)/3)]:null; if(!m&&!v&&!les&&!c) return lost(root);
  // nói về một trong 36 chủ đề: hỏi bằng câu mở đầu của bốn bài trong chủ đề đó, chưa có bài thì dùng câu của tháng
  const B=c?hoiMoDau(baiCua(c[1])):[], G=m?goiY(m[1],+m[2]):null, topic=m?th.weeks[m[2]]:c?c[2]:`Kể lại: ${v?.t||les.title}`, qs=B.length?B.map(x=>[x.q,x.qv]):G?G.q:th?shuffle(th.q).slice(0,4).map(q=>[q]):v?.L?[...v.L.q.map(q=>[q]),...RETELL.slice(1,3)]:RETELL, help=B.length?B.slice(0,3).map(x=>[x.a,x.av]):G?G.m:th?th.chunks.slice(0,3).map(([a,b])=>[b,a]):KEMAU; // [câu tiếng Anh, nghĩa]
  const T=[60,45,30], el=frame(root,{title:topic,sk:'noi',lead:'Cùng một ý, nói 3 lượt. Bí từ thì nói cách khác, đừng dừng.',back:c?['#lo-trinh-'+c[1],c[2]]:null});
  let i=0, busy=false, ses=null, tp=null, t0=0, tick=0; const got=[];
  const type=()=>earKind()==='type';
  const draw=()=>{ el.innerHTML=`<ol class="rounds">${T.map((t,k)=>`<li class="${k<i?'done':k===i?'now':''}">${t} giây${got[k]?.n?`: ${got[k].n} từ`:''}</li>`).join('')}</ol>
    <div class="ask"><h2>${i?'Vẫn những ý này, nói gọn hơn':'Nói về những ý này'}</h2><ul lang="en">${qs.map(([q,qv])=>`<li>${esc(q)}${qv&&!i?`<small lang="vi">${esc(qv)}</small>`:''}</li>`).join('')}</ul>${i===0&&!busy?`<details><summary>Mẫu câu để mượn</summary><ul>${help.map(([a,b])=>`<li><b lang="en">${esc(a)}</b> <small>${esc(b)}</small></li>`).join('')}</ul></details>`:''}</div>
    <div class="stage hg ${busy?'on':''}" data-live>${face('free')}<p class="big" id="tm" aria-live="off">${mmss(T[i])}</p></div><p class="live" id="lv">${esc(got[i]?.t||'')}</p>
    <div class="btns"><button type="button" class="btn big mic ${busy?'on':''}" data-act="go">${ico(busy?'stop':'mic')}<span>${busy?'Dừng sớm':i?`Nói lượt ${i+1}, ${T[i]} giây`:'Bắt đầu nói'}</span></button></div>${type()&&!busy?`<p class="tip">Máy này chưa nghe được giọng nói. Bạn cứ nói to theo đồng hồ, xong ba lượt gõ lại vài câu để thầy chữa.</p>`:''}` };
  const run=async()=>{
    if(busy) return ses?.stop?.(); busy=true; const typed=type(); let stopT; const T1=T[i];
    if(typed){ hush(); ses={stop:()=>stopT()}; ses.done=new Promise(ok=>{ stopT=()=>ok({text:'',code:'type',ms:performance.now()-t0}) }) } else { ses=hear({quiet:T1*1000,wait:T1*1000,max:T1*1000,onText:t=>{ const l=$('#lv',el); if(l) l.textContent=t }}); if(!isPhone&&hasTape&&ls.get('micok',0)&&ses.kind!=='gem') tp=record({max:T1*1000+500}) }
    t0=performance.now(); draw(); tick=setInterval(()=>{ const l=T1-(performance.now()-t0)/1000, e=$('#tm',el); if(e) e.textContent=mmss(l); if(l<=0){ clearInterval(tick); ses.stop() } },250);
    const r=await ses.done; clearInterval(tick); busy=false; let url=''; if(tp){ tp.stop(); const q=await tp.done; tp=null; if(q.code==='ok') url=q.url } if(r.blob) url=URL.createObjectURL(r.blob); if(r.code==='cancel') return; if(['denied','nomic','network','fail','lang'].includes(r.code)){ draw(); toast((EARMSG[r.code])()); return }
    const s=Math.max(5,Math.min(T1,r.ms/1000)), k=wordsOf(r.text).length; got[i]={t:r.text,n:k,w:Math.round(k/s*60),url,s}; if(k){ addWords(k); addPt('wpm',got[i].w) } i++; if(i<T.length) return draw(); endTalk() };
  const endTalk=()=>{ const best=got.reduce((a,b)=>b.n>a.n?b:a,got[0]), any=got.some(g=>g.n);
    el.innerHTML=`${any?`<h2>Ba lượt của bạn</h2><table class="tb"><thead><tr><th>Lượt</th><th>Số từ</th><th>Từ mỗi phút</th><th></th></tr></thead><tbody>${got.map((g,k)=>`<tr><td>${T[k]} giây</td><td>${g.n}</td><td>${g.w}</td><td>${g.url?`<button type="button" class="lk" data-act="mine" data-k="${k}">${ico('play')}Nghe lại</button>`:''}</td></tr>`).join('')}</tbody></table><p class="tip">Lượt sau nói nhanh hơn lượt đầu là miệng đang trôi chảy lên.</p>`:''}
      <h2>Thầy chữa</h2><label class="lb">${any?'Đây là điều máy nghe được. Sửa lại nếu máy nghe nhầm.':'Gõ lại vài câu bạn vừa nói.'}<textarea class="tx" rows="5" lang="en" id="mytalk">${esc(best?.t||'')}</textarea></label><div class="btns"><button type="button" class="btn big" data-act="fix">${ico('check')}<span>Nhờ thầy chữa</span></button><button type="button" class="btn line" data-act="end">Bỏ qua</button></div><div id="fx"></div>` };
  acts(root,{go:run,mine:b=>playUrl(got[b.dataset.k].url),end:()=>close(),
    fix:async b=>{ const t=$('#mytalk',el).value.trim(); if(wordsOf(t).length<3) return toast('Cần ít nhất một câu để thầy chữa.'); b.disabled=true; const j=await teach($('#fx',el),{kind:'say',topic:m?th.weeks[m[2]]+' ('+th.en+')':c?c[3]:'Retell: '+(v?.t||les.title),text:t,src:'nói'}); b.disabled=false; mut('talks','k-'+newId(),x=>{ x.day=TODAY; x.kind='ke'; x.topic=topic; x.t=t; x.better=j?.better||''; x.wpm=got.map(g=>g.w) }); after(j) }});
  const after=j=>{ const s=(j?.better||'').match(/[^.!?]+[.!?]+/g)?.slice(0,2).join(' ').trim(); const d=document.createElement('div'); d.innerHTML=`${s?'<h3>Nói lại bản đã chữa</h3><div class="sb" data-live></div>':''}<div class="btns"><button type="button" class="btn big" data-act="end">${ico('check')}<span>Xong phần nói</span></button></div>`; $('#fx',el).append(d); if(s) sayBox($('.sb',d),s,{}) };
  const close=()=>{ const w=got.map(g=>g.w).filter(Boolean), nh=Math.max(...w); if(c) mut('prog','lotrinh',p=>{ (p.ke??={})[c[1]]=(p.ke[c[1]]||0)+1 }); finish(el,{title:'Đã nói đủ ba lượt',line:esc(w.length?`${sum(got.map(g=>g.n))} từ. Tốc độ ${nh>w[0]?`từ ${w[0]} lên ${nh}`:nh} từ mỗi phút.`:'Ba lượt, hơn hai phút mở miệng liên tục.')}) };
  draw(); return ()=>{ clearInterval(tick); got.forEach(g=>g.url&&URL.revokeObjectURL(g.url)) };
}};

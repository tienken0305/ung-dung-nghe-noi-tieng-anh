// Các phòng luyện (phần 1): nghe video, chép chính tả, nói nhại, kể lại, phản xạ, gọi điện.
const ROOMS = {}, cur = {step:null,hash:'',off:null};
const SKVI = {nghe:'Nghe',noi:'Nói',doc:'Đọc',viet:'Viết'};

// đồng hồ học: chỉ tính lúc trang đang mở và bạn đang thật sự làm
const clock = {sk:'',acc:0,act:Date.now()};
['pointerdown','keydown','scroll'].forEach(e=>addEventListener(e,()=>clock.act=Date.now(),{passive:true}));
const clockSave = ()=>{ if(clock.acc>=5&&clock.sk) addMin(clock.sk,clock.acc); clock.acc=0 };
setInterval(()=>{ if(!clock.sk||document.hidden) return; if(Date.now()-clock.act<75000||talking||ear.cur||tape.cur) clock.acc++; if(clock.acc>=60) clockSave() },1000);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) clockSave() });

function frame(root,{title,lead='',sk}){
  const s=cur.step, P=planOf(TODAY), i=s?P.findIndex(x=>x.id===s.id):-1; clock.sk=sk||'';
  root.innerHTML=`<section class="room"><header class="rhead"><div class="wrap"><p class="rtop"><a class="back" href="#hom-nay">${ico('back')}<span>Hôm nay</span></a>${i>=0?`<span class="stp">Bước ${i+1} trong ${P.length}</span>`:''}</p><h1>${esc(title)}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div></header><div class="wrap rb"></div></section>`;
  return $('.rb',root);
}
function acts(root,map){ root.onclick=e=>{ if(cur.step&&e.target.closest('button,a')) lockPlan(); const b=e.target.closest('[data-act]'); if(!b||b.disabled) return; const f=map[b.dataset.act]; if(f) f(b,e) } }
const lost = root=>{ frame(root,{title:'Không tìm thấy bài này',lead:'Có thể bài đã được đổi. Quay về hôm nay để học tiếp.'}); root.onclick=null };
const LAUGH = [['Làm tốt lắm.','Bạn vừa làm việc mà hôm qua còn ngại.'],['Đều tay thế này là đúng cách.','Không cần giỏi ngay, chỉ cần quay lại.'],['Miệng đã mở, tai đã quen.','Ngày mai sẽ nhẹ hơn hôm nay một chút.'],['Thầy ghi nhận.','Mỗi lần lặp lại là một lần não nhớ sâu hơn.'],['Tốt.','Giữ nhịp này, đừng vội.']];
// xong một bước: ghi lại, khen bằng con số thật, chỉ bước kế tiếp
function finish(el,{title,line='',extra=''}){
  silence(); clockSave(); const s=cur.step; if(s){ lockPlan(); if(!isDone(s)) mut('days',TODAY,d=>{ d.done??={}; d.done[s.id]=Date.now() }) }
  const nx=nextStep(), P=planOf(TODAY), all=!nx&&P.length, mi=newMiles();
  el.innerHTML=`<div class="end"><div class="em">${mouthSVG('',{o:.62,s:1,w:.4},goldTeeth())}</div><h2 tabindex="-1">${esc(title)}</h2>${line?`<p>${line}</p>`:''}${mi.map(m=>`<div class="mile">${ico('gift')}<p><b>${esc(m[2])}</b><br>${esc(m[3])}</p></div>`).join('')}${extra}<div class="btns">${all?'<a class="btn big" href="#xong">Nhận phiếu cuối ngày</a>':nx?`<a class="btn big" href="${stepText(nx).go}">${ico('next')}<span>Tiếp: ${esc(stepText(nx).t)}</span></a>`:''}<a class="btn soft" href="#hom-nay">Về hôm nay</a></div></div>`;
  const m=$('.end .mouth',el); mouthNow(m,{o:.1,s:.6}); mouthTo(m,{o:.62,s:1,w:.4},.14); $('h2',el).focus({preventScroll:true}); el.scrollIntoView({block:'start',behavior:still?'auto':'smooth'});
}
const vs = (now,k,unit='%',low=false)=>{ const L=allPts(k); const p=L.length>1?L.at(-2):null; if(p===null) return ''; const d=Math.round((now-p)*10)/10; return !d?` Bằng lần trước.`:` Lần trước ${num1(p)}${unit}, ${(d>0)!==low?'tốt hơn':'thấp hơn'} ${num1(Math.abs(d))}${unit==='%'?' điểm':unit}.` };

// ---- phòng nghe: ba lần nghe, có dẫn từng lần ----
const LAPS = {
  base:[['Lần 1: hiểu chuyện','Tắt phụ đề. Không dừng, không tra từ. Chỉ cần bắt được: ai, ở đâu, chuyện gì.'],['Lần 2: phụ đề tiếng Anh','Bật phụ đề tiếng Anh (nút CC, máy tính bấm phím C). Gặp câu hay thì dừng lại, đọc to theo 2 lần.'],['Lần 3: tắt phụ đề, nhại theo','Nghe lại từ đầu, miệng nhại theo ngay sau người nói. Không cần đúng hết, cần mở miệng.']],
  film:[['Lần 1: xem để hiểu nội dung','Đọc tóm tắt ở trên trước. Có phụ đề tiếng Việt thì bật, không có thì nhìn hình mà đoán.'],['Lần 2: phụ đề tiếng Anh','Bật phụ đề tiếng Anh (nút CC, máy tính bấm phím C). Nối tiếng nghe được với chữ. Thích câu nào thì dừng, nói theo.'],['Lần 3: tắt phụ đề','Nhìn mặt nhân vật và nghe. Thử nói cùng lúc với họ, bắt chước cả giọng điệu.']],
  one:[['Nghe lại, không phụ đề','Nghe trọn một lần, không dừng. Để ý câu nào lần trước chưa nghe ra mà giờ nghe ra.']]
};
const ytFind = q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const vidMeta = v=>[v.ch,v.no,v.acc?'giọng '+ACC[v.acc]:'',v.lv,v.dur].filter(Boolean).map(esc).join(' · ');
function swapVid(key){ // đổi sang video khác cùng loại, sửa luôn kế hoạch hôm nay
  mut('videos',key,v=>{ v.skip=true }); const m=key.match(/^t-([a-z]+)-/), nk=m?nextTopic(m[1]):nextFilm();
  lockPlan(); mut('days',TODAY,d=>{ d.plan=d.plan.map(s=>s.a===key?{...s,a:nk,id:s.k+'-'+nk}:s) }); return nk;
}
function watchRoom(mode){ return {open(root,key){
  const v=vid(key); if(!v) return lost(root); const film=v.kind==='film', L=mode==='on'?LAPS.one:film?LAPS.film:LAPS.base, long=v.sec>480;
  const s0=vst(key); let n=s0.lapDay===TODAY&&s0.lapMode===mode?Math.min(s0.lapN||0,L.length):0, tf=[], pct=null, ask=false;
  const el=frame(root,{title:film?v.t:v.t,sk:'nghe',lead:`${mode==='on'?'Nghe 1 lần, không phụ đề.':'Nghe đủ 3 lần, mỗi lần một việc.'}`});
  const w=()=>{ const x=ls.get('watch'); return x&&x.key===key&&x.lap===n?x:null };
  const draw=()=>{
    const x=w(), away=x?(Date.now()-x.t0)/1000:0, need=v.sec*(long&&n>0?300/v.sec:1);
    el.innerHTML=`<div class="vhead"><p class="meta">${vidMeta(v)}</p>${v.s?`<p>${esc(v.s)}</p>`:''}<p class="mini"><button type="button" class="lk" data-act="save" aria-pressed="${!!vst(key).save}">${ico('mark')}${vst(key).save?'Đã lưu':'Lưu video này'}</button>${v.kind==='topic'||film?`<button type="button" class="lk" data-act="swap">${ico('redo')}Đổi video khác</button>`:''}<a class="lk" href="${ytFind(film?v.film+' '+v.t.split(': ')[1]+' movie clip':v.t+' '+v.ch)}" target="_blank" rel="noopener">${ico('find')}Không mở được? Tìm lại</a></p></div>
    <ol class="laps">${L.map(([t,d],i)=>`<li class="${i<n?'done':i===n?'now':''}"><h2>${i<n?ico('check'):''}${t}</h2>${i===n?`<p>${d}${long&&i>0?' Video dài, lần này chỉ cần 5 phút đầu.':''}</p><div class="btns"><a class="btn big" href="${esc(v.url)}" target="_blank" rel="noopener" data-act="go">${ico('play')}<span>${x?'Mở lại video':'Mở video'}</span></a>${x?`<button type="button" class="btn ${away>=need*.6?'big':'line'}" data-act="lap">${ico('check')}<span>Tôi đã nghe xong ${L.length>1?'lần '+(i+1):''}</span></button>`:''}</div>${ask?`<div class="note"><p>Bạn mới rời trang ${mmss(away)}. Bạn đã nghe hết trên máy khác chưa?</p><button type="button" class="btn soft" data-act="yes">Rồi, đã nghe hết</button></div>`:x&&away>=need*.6?`<p class="tip">Bạn đã xem khoảng ${mmss(Math.min(away,need*1.5))}.</p>`:x?'<p class="tip">Nghe xong thì quay lại đây bấm nút trên.</p>':''}`:''}</li>`).join('')}</ol>${n>=L.length?after():''}`;
  };
  const rate=[['Dưới 60%',50],['60 đến 80%',70],['80 đến 95%',88],['Gần hết',97]];
  const after=()=>`<div class="after">${mode==='on'?'':v.kind==='voa'?`<h2>Ba câu kiểm tra</h2><ul class="tf">${v.L.tf.map(([q,a],i)=>`<li class="${tf[i]===undefined?'':tf[i]===a?'right':'wrong'}"><p lang="en">${esc(q)}</p><div class="btns">${[[1,'Đúng'],[0,'Sai']].map(([b,t])=>`<button type="button" class="btn sm ${tf[i]===b?'':'soft'}" data-act="tf" data-i="${i}" data-b="${b}" ${tf[i]!==undefined?'disabled':''}>${t}</button>`).join('')}</div>${tf[i]!==undefined?`<small>${tf[i]===a?'Chính xác.':`Chưa đúng. Câu này ${a?'đúng':'sai'} với bài.`}</small>`:''}</li>`).join('')}</ul>`:`<h2>${film?'Ba câu thoại bạn nghe được':'Ba điều bạn nghe được'}</h2><p class="tip">${film?'Chép lại theo tai, sai chính tả cũng được. Rồi nói to mỗi câu 3 lần như nhân vật.':'Viết tiếng Anh, từ hay cụm từ cũng được.'}</p><div class="three">${[0,1,2].map(i=>`<input class="tx" lang="en" aria-label="Điều ${i+1}" value="${esc(vst(key).note?.[i]||'')}" autocomplete="off">`).join('')}</div>`}
    <h2>Bạn hiểu khoảng bao nhiêu?</h2><div class="btns rate">${rate.map(([t,p])=>`<button type="button" class="btn soft" data-act="rate" data-p="${p}">${t}</button>`).join('')}</div></div>`;
  const credit=s=>{ addMin('nghe',Math.min(s,(long&&n>0?300:v.sec||300)*1.5)); ls.set('watch',null) };
  const next=()=>{ ask=false; n++; mut('videos',key,x=>{ x.lapDay=TODAY; x.lapMode=mode; x.lapN=n; x.laps=(x.laps||0)+1; x.last=TODAY }); draw(); if(n>=L.length) $('.after',el)?.scrollIntoView({behavior:still?'auto':'smooth'}) };
  acts(root,{ go:()=>{ silence(); if(!w()) ls.set('watch',{key,lap:n,t0:Date.now()}); ask=false; setTimeout(draw,400) },
    lap:()=>{ const x=w(), a=x?(Date.now()-x.t0)/1000:0, need=v.sec?v.sec*(long&&n>0?300/v.sec:1):60; if(a<need*.4&&!ask){ ask=true; return draw() } credit(a); next() }, yes:()=>{ credit(v.sec||300); next() },
    save:()=>{ mut('videos',key,x=>{ x.save=x.save?0:TODAY }); draw() }, swap:()=>{ const k=swapVid(key); toast('Thầy đã đổi sang video khác.'); location.hash=(film?'#phim-':'#xem-')+k },
    tf:b=>{ tf[b.dataset.i]=+b.dataset.b; draw() },
    rate:b=>{ pct=+b.dataset.p; const T=v.kind==='voa'&&mode!=='on'?v.L.tf:null; if(T&&[0,1,2].some(i=>tf[i]===undefined)) return toast('Trả lời nốt ba câu ở trên đã.'); const note=$$('.three input',el).map(i=>i.value.trim());
      const ok=T?T.filter((q,i)=>q[1]===tf[i]).length:null; if(ok!==null) addPt('comp',Math.round(ok/3*100)); addPt('und',pct); mut('videos',key,x=>{ x.done=x.done||TODAY; x.pct=pct; x.lapN=0; x.lapDay=''; if(note.some(Boolean)) x.note=note });
      const say=pct<60?'Bài này còn khó, không sao cả. Thầy sẽ cho nghe lại cuối tuần.':pct<80?'Đúng tầm rồi. Nghe lại một lần nữa vào cuối tuần là chắc.':pct<96?'Vừa sức nhất để tai lên tay.':'Bạn nghe tốt bài này.';
      finish(el,{title:mode==='on'?'Nghe lại xong':'Xong ba lần nghe',line:esc(`${ok!==null?`Đúng ${ok}/3 câu. `:''}Hiểu ${b.textContent.toLowerCase()}. ${say}`),extra:v.kind==='voa'&&pct>=97&&(ok??3)===3&&mode!=='on'?'<p><button type="button" class="btn line" data-act="jump">Bài này dễ quá, nhảy thêm 3 bài</button></p>':''}) },
    jump:b=>{ mut('prog','voa',p=>{ p.i=Math.min(VOA.length-1,Math.max(p.i||0,VOA.findIndex(x=>x.id===key)+1)+3) }); b.disabled=true; b.textContent='Đã nhảy 3 bài' } });
  const vis=()=>{ if(!document.hidden&&w()) draw() }; document.addEventListener('visibilitychange',vis); draw(); return ()=>document.removeEventListener('visibilitychange',vis);
}} }
ROOMS.xem=watchRoom('xem'); ROOMS.on=watchRoom('on'); ROOMS.phim=watchRoom('phim');

// ---- câu để chép và nhại ----
function linesOf(key,n,min=4){
  const v=vid(key), les=LESSONS.find(l=>l.id===key), all=v?.L?v.L.l.map(([w,t,vi])=>({who:w,t,vi})):les?les.lines.map(([w,t,vi])=>({who:w,t,vi})):THEMES.flatMap(t=>t.id===key?t.chunks.map(([vi,t])=>({who:'A',t,vi})):[]);
  const who=[...new Set(all.map(x=>x.who))]; all.forEach((x,i)=>{ x.i=i; x.sp=who.indexOf(x.who) }); const len=x=>wordsOf(x.t).length, good=all.filter(x=>len(x)>=min&&len(x)<=14), rest=all.filter(x=>!good.includes(x));
  return [...good.slice(0,n),...rest.slice(0,Math.max(0,n-good.length))].sort((a,b)=>a.i-b.i);
}
const keyName = k=>vid(k)?.t||LESSONS.find(l=>l.id===k)?.title||themeBy(k).en;
const namesIn = t=>[...new Set(wordsOf(t).filter((w,i)=>isName(w)||(i&&/^[A-Z][a-z]/.test(w)&&!/^(I|I'|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|English|American|British|Vietnamese)/.test(w))).map(w=>w.replace(/[^\w']/g,'').replace(/'s$/,'')))];

// ---- chép chính tả ----
ROOMS.chep={open(root,key){
  const n=cur.step?.n||6, L=linesOf(key,n), el=frame(root,{title:'Chép chính tả',sk:'nghe',lead:`${esc(dot(keyName(key)))} ${L.length} câu, mỗi câu nghe tối đa 3 lần rồi gõ lại cả câu.`}); if(!L.length) return lost(root);
  const pv=ls.get('r-chep'), go=pv?.k===key&&pv.d===TODAY&&pv.i<L.length?pv:null; let i=go?.i||0, left=3, res=null, first=null, val=''; const score=go?.score||[], lost_=go?.lost||[];
  const draw=focus=>{ const x=L[i], nm=namesIn(x.t);
    el.innerHTML=`<p class="cnt">Câu ${i+1} trong ${L.length}</p><div class="lis" data-live>${mouthSVG()}<div class="btns"><button type="button" class="btn big" data-act="hear" ${left||res?'':'disabled'}>${ico('play')}<span>${res?'Nghe lại':left===3?'Nghe câu này':`Nghe lại (còn ${left})`}</span></button><button type="button" class="btn soft" data-act="slow" ${left||res?'':'disabled'}>${ico('slow')}<span>Nghe chậm</span></button></div></div>
    ${nm.length?`<p class="tip">Tên riêng trong câu: <b lang="en">${nm.map(esc).join(', ')}</b></p>`:''}
    <form class="dict"><label class="vh" for="dic">Gõ câu bạn nghe được</label><textarea id="dic" class="tx" rows="2" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ câu bạn nghe được" ${res?'readonly':''}>${esc(val)}</textarea>${res?'':`<button class="btn big">${first?'Kiểm tra lại':'Kiểm tra'}</button>`}</form>
    ${first&&!res?`<div class="note"><p>Đúng ${first.ok}/${first.n} từ. Chỗ gạch là chỗ bạn nghe sót. Nghe lại một lần nữa rồi sửa.</p><p class="en gap">${first.words.map(w=>w.st==='ok'||w.st==='skip'?esc(w.w):`<i>${'_'.repeat(Math.max(2,clean(w.w).length))}</i>`).join(' ')}</p></div>`:''}
    ${res?`<div class="out"><p class="en">${wordsHTML(res)}</p><p class="vi">${esc(x.vi)}</p><p class="verdict"><b>${res.ok}/${res.n} từ đúng.</b> ${res.pct===100?'Tai rất tốt.':gapTip(res)}</p></div><div class="btns"><button type="button" class="btn big" data-act="next">${ico('next')}<span>${i+1<L.length?'Câu tiếp':'Xem kết quả'}</span></button></div>`:''}`;
    if(focus) $(res?'[data-act=next]':'#dic',el)?.focus({preventScroll:true}) };
  const gapTip=r=>{ const m=r.words.filter(w=>w.st==='miss'||w.st==='bad'), sm=m.filter(w=>/^(a|an|the|to|of|in|on|at|is|are|was|were|and|for|it|he|she|his|her|you|do|did|can|have|has|i|we|they|that|so|as|with|been|be)$/.test(clean(w.w))); return sm.length>=m.length/2?'Bạn sót từ nhỏ. Người bản xứ lướt rất nhanh mấy từ này, nên nhớ cả cụm.':'Bấm vào từ đỏ để nghe riêng từ đó.' };
  const play=r=>{ if(talking) return hush(); if(!res){ if(!left) return; left-- } val=$('#dic',el)?.value||val; const x=L[i]; draw(!isPhone); say(x.t,{rate:r,who:x.sp}) };
  el.onsubmit=e=>{ e.preventDefault(); if(cur.step) lockPlan(); val=$('#dic',el).value; if(!val.trim()) return toast('Gõ những từ bạn nghe được, sót cũng không sao.'); const r=matchWords(L[i].t,val,{typed:true}); hush();
    if(r.pct<100&&!first){ first=r; left=Math.max(left,1); return draw(!isPhone) } res=r; const p=first?Math.round(first.pct*.7+r.pct*.3):r.pct; score.push(p); r.words.filter(w=>w.st==='miss'||w.st==='bad').forEach(w=>lost_.push(clean(w.w))); draw(true) };
  acts(root,{hear:()=>play(1),slow:()=>play(.72),next:()=>{ i++; ls.set('r-chep',i<L.length?{k:key,d:TODAY,i,score,lost:lost_}:null); if(i<L.length){ left=3; res=first=null; val=''; draw(); return play(1) } const p=Math.round(avg(score)); addPt('dict',p); addMin('viet',60); if(lost_.length) mut('prog','heard',m=>{ m.miss??={}; lost_.forEach(w=>m.miss[w]=(m.miss[w]||0)+1); const k=Object.keys(m.miss); if(k.length>120) k.sort((a,b)=>m.miss[a]-m.miss[b]).slice(0,k.length-120).forEach(x=>delete m.miss[x]) });
      finish(el,{title:`Nghe đúng ${p}% số từ`,line:esc((p>=90?'Tai bạn bắt được gần hết.':p>=70?'Đủ để hiểu bài. Phần sót chủ yếu là từ nhỏ.':'Còn sót nhiều, bình thường với bài mới.')+vs(p,'dict')),extra:lost_.length?`<p class="tip">Từ hay sót hôm nay: <b lang="en">${[...new Set(lost_)].slice(0,8).map(esc).join(', ')}</b></p>`:''}) }});
  draw(); mouthNow($('.mouth',el),{}); if(i) toast(`Học tiếp từ câu ${i+1}.`);
}};

// ---- nói nhại (shadowing): bốn lượt một câu ----
ROOMS.nhai={open(root,key){
  const n=cur.step?.n||5, L=linesOf(key,n,3), el=frame(root,{title:'Nói nhại',sk:'noi',lead:`${esc(dot(keyName(key)))} ${L.length} câu, mỗi câu 4 lượt. Bắt chước cả lên xuống giọng, không chỉ chữ.`}); if(!L.length) return lost(root);
  const R=[['Nghe','Nghe trọn câu, nhìn miệng. Chưa cần nói.'],['Nói cùng thầy','Thầy đọc, bạn nói đè lên cùng lúc.'],['Nói sau thầy','Bạn tự nói, máy chấm từng từ.'],['Không nhìn chữ','Nhớ và nói lại cả câu.']];
  const pv=ls.get('r-nhai'), was=pv?.k===key&&pv.d===TODAY&&pv.i<L.length?pv:null; let i=was?.i||0, r=was?.r||0, box=null; const got=was?.got||[];
  const draw=()=>{ const x=L[i]; el.innerHTML=`<p class="cnt">Câu ${i+1} trong ${L.length}</p><ol class="rounds">${R.map(([t],k)=>`<li class="${k<r?'done':k===r?'now':''}" ${k===r?'aria-current="step"':''}>${t}</li>`).join('')}</ol><p class="lead2">${R[r][1]}</p>
    ${r<2?`<div class="lis" data-live>${mouthSVG()}</div><p class="en">${plainWords(x.t)}</p><p class="vi">${esc(x.vi)}</p><div class="btns"><button type="button" class="btn big" data-act="go">${ico('play')}<span>${r?'Bắt đầu, nói cùng thầy':'Nghe câu này'}</span></button>${r?`<button type="button" class="btn soft" data-act="slow">${ico('slow')}<span>Chậm hơn</span></button>`:''}<button type="button" class="btn line" data-act="next">${ico('next')}<span>Lượt sau</span></button></div>`:`<div class="sb" data-live></div><div class="btns"><button type="button" class="btn ${box?'big':'line'}" data-act="next">${ico('next')}<span>${r===3?(i+1<L.length?'Câu tiếp':'Xong'):'Lượt sau'}</span></button></div>`}`;
    if(r>=2) sayBox($('.sb',el),x.t,{vi:r===2?x.vi:x.vi,hide:r===3,onScore:res=>{ got[i]=Math.max(got[i]||0,res.pct); const b=$('[data-act=next]',el); b.classList.remove('line'); b.classList.add('big') }}); const m=$('.mouth',el); if(m) mouthNow(m,{}) };
  const speak=async(rate,times=1)=>{ if(talking) return hush(); const at=[i,r]; const same=()=>at[0]===i&&at[1]===r&&el.isConnected&&!ear.cur; for(let k=0;k<times;k++){ if(!same()||!await say(L[i].t,{rate,who:L[i].sp})) return; if(k<times-1) await wait(300) } if(same()){ const b=$('[data-act=next]',el); b?.classList.remove('line'); b?.classList.add('big') } };
  acts(root,{go:()=>speak(r?.9:1,r?2:1),slow:()=>speak(.72),next:()=>{ silence(); r++; if(r>3){ r=0; i++ } ls.set('r-nhai',i<L.length?{k:key,d:TODAY,i,r,got}:null); if(i>=L.length){ const g=got.filter(x=>x!=null), p=Math.round(avg(g)); return finish(el,{title:'Miệng đã nóng',line:esc(g.length?`${L.length} câu, mỗi câu 4 lượt. Câu rõ nhất ${Math.max(...g)}%, trung bình ${p}%.`:`${L.length} câu, mỗi câu 4 lượt.`)}) } draw(); if(r<2) speak(r?.9:1,r?2:1) }});
  el.addEventListener('click',e=>{ const b=e.target.closest('[data-pw]'); if(b&&!b.closest('.saybox')) wordSheet(b.dataset.pw) }); draw(); if(was) toast(`Học tiếp từ câu ${i+1}.`);
}};

// ---- kể lại / nói theo chủ đề: 60, 45, 30 giây ----
const RETELL = ['Who is in it, and where are they?','What happens first?','What happens next, or at the end?','What did you like, or what surprised you?'];
ROOMS.ke={open(root,arg){
  const m=arg.match(/^tp-([a-z]+)-(\d)$/), v=m?null:vid(arg), les=LESSONS.find(l=>l.id===arg), th=m?themeBy(m[1]):null; if(!m&&!v&&!les) return lost(root);
  const topic=m?th.weeks[m[2]]:`Kể lại: ${v?.t||les.title}`, qs=m?shuffle(th.q).slice(0,4):v?.L?[...v.L.q,...RETELL.slice(1,3)]:RETELL, help=(m?th.chunks:themeOf(TODAY).chunks).slice(m?+m[2]*2:0,m?+m[2]*2+3:3);
  const T=[60,45,30], el=frame(root,{title:topic,sk:'noi',lead:'Nói 3 lượt liền: 60 giây, 45 giây, 30 giây. Cùng một ý. Bí từ thì nói cách khác, đừng dừng.'});
  let i=0, busy=false, ses=null, tp=null, t0=0, tick=0; const got=[];
  const type=()=>earKind()==='type';
  const draw=()=>{ el.innerHTML=`<ol class="rounds">${T.map((t,k)=>`<li class="${k<i?'done':k===i?'now':''}">${t} giây${got[k]?.n?`: ${got[k].n} từ`:''}</li>`).join('')}</ol>
    <div class="ask"><h2>Nói về những ý này</h2><ul lang="en">${qs.map(q=>`<li>${esc(q)}</li>`).join('')}</ul>${i===0?`<details><summary>Mẫu câu để mượn</summary><ul>${help.map(([a,b])=>`<li><b lang="en">${esc(b)}</b> <small>${esc(a)}</small></li>`).join('')}</ul></details>`:''}</div>
    <div class="stage ${busy?'on':''}" data-live>${mouthSVG()}<p class="big" id="tm" aria-live="off">${mmss(T[i])}</p></div><p class="live" id="lv">${esc(got[i]?.t||'')}</p>
    <div class="btns"><button type="button" class="btn big mic ${busy?'on':''}" data-act="go">${ico(busy?'stop':'mic')}<span>${busy?'Dừng sớm':i?`Nói lượt ${i+1}, ${T[i]} giây`:'Bắt đầu nói'}</span></button></div>${type()&&!busy?`<p class="tip">Máy này chưa nghe được giọng nói. Bạn cứ nói to theo đồng hồ, xong ba lượt gõ lại vài câu để thầy chữa.</p>`:''}`; mouthNow($('.mouth',el),{}) };
  const run=async()=>{
    if(busy) return ses?.stop?.(); busy=true; const typed=type(); let stopT; const T1=T[i];
    if(typed){ hush(); ses={stop:()=>stopT()}; ses.done=new Promise(ok=>{ stopT=()=>ok({text:'',code:'type',ms:performance.now()-t0}) }) } else { ses=hear({quiet:T1*1000,wait:T1*1000,max:T1*1000,onText:t=>{ const l=$('#lv',el); if(l) l.textContent=t }}); if(!isPhone&&hasTape&&ls.get('micok',0)) tp=record({max:T1*1000+500}) }
    t0=performance.now(); draw(); tick=setInterval(()=>{ const l=T1-(performance.now()-t0)/1000, e=$('#tm',el); if(e) e.textContent=mmss(l); if(l<=0){ clearInterval(tick); ses.stop() } },250);
    const r=await ses.done; clearInterval(tick); busy=false; let url=''; if(tp){ tp.stop(); const q=await tp.done; tp=null; if(q.code==='ok') url=q.url } if(r.code==='cancel') return; if(['denied','nomic','network','fail','lang'].includes(r.code)){ draw(); toast((EARMSG[r.code])()); return }
    const s=Math.max(5,Math.min(T1,r.ms/1000)), k=wordsOf(r.text).length; got[i]={t:r.text,n:k,w:Math.round(k/s*60),url,s}; if(k){ addWords(k); addPt('wpm',got[i].w) } i++; if(i<T.length) return draw(); endTalk() };
  const endTalk=()=>{ const best=got.reduce((a,b)=>b.n>a.n?b:a,got[0]), any=got.some(g=>g.n);
    el.innerHTML=`<h2>Ba lượt của bạn</h2>${any?`<table class="tb"><thead><tr><th>Lượt</th><th>Số từ</th><th>Từ mỗi phút</th><th></th></tr></thead><tbody>${got.map((g,k)=>`<tr><td>${T[k]} giây</td><td>${g.n}</td><td>${g.w}</td><td>${g.url?`<button type="button" class="lk" data-act="mine" data-k="${k}">${ico('play')}Nghe lại</button>`:''}</td></tr>`).join('')}</tbody></table><p class="tip">Lượt sau nói nhanh hơn lượt đầu là miệng đang trôi chảy lên.</p>`:''}
      <h2>Thầy chữa</h2><label class="lb">${any?'Đây là điều máy nghe được. Sửa lại nếu máy nghe nhầm.':'Gõ lại vài câu bạn vừa nói.'}<textarea class="tx" rows="5" lang="en" id="mytalk">${esc(best?.t||'')}</textarea></label><div class="btns"><button type="button" class="btn big" data-act="fix">${ico('check')}<span>Nhờ thầy chữa</span></button><button type="button" class="btn line" data-act="end">Bỏ qua</button></div><div id="fx"></div>` };
  acts(root,{go:run,mine:b=>playUrl(got[b.dataset.k].url),end:()=>close(),
    fix:async b=>{ const t=$('#mytalk',el).value.trim(); if(wordsOf(t).length<3) return toast('Cần ít nhất một câu để thầy chữa.'); b.disabled=true; const j=await teach($('#fx',el),{kind:'say',topic:m?th.weeks[m[2]]+' ('+th.en+')':'Retell: '+(v?.t||les.title),text:t,src:'nói'}); b.disabled=false; mut('talks','k-'+newId(),x=>{ x.day=TODAY; x.kind='ke'; x.topic=topic; x.t=t; x.better=j?.better||''; x.wpm=got.map(g=>g.w) }); after(j) }});
  const after=j=>{ const s=(j?.better||'').match(/[^.!?]+[.!?]+/g)?.slice(0,2).join(' ').trim(); const d=document.createElement('div'); d.innerHTML=`${s?'<h3>Nói lại bản đã chữa</h3><div class="sb" data-live></div>':''}<div class="btns"><button type="button" class="btn big" data-act="end">${ico('check')}<span>Xong phần nói</span></button></div>`; $('#fx',el).append(d); if(s) sayBox($('.sb',d),s,{}) };
  const close=()=>{ const w=got.map(g=>g.w).filter(Boolean); finish(el,{title:'Đã nói đủ ba lượt',line:esc(w.length?`${sum(got.map(g=>g.n))} từ. Tốc độ từ ${w[0]} lên ${Math.max(...w)} từ mỗi phút.`:'Ba lượt, hơn hai phút mở miệng liên tục.')}) };
  draw(); return ()=>{ clearInterval(tick); got.forEach(g=>g.url&&URL.revokeObjectURL(g.url)) };
}};

// ---- phản xạ: nghe câu hỏi, mở miệng ngay ----
ROOMS['phan-xa']={open(root,arg){
  const th=themeBy(arg||themeOf(TODAY).id), other=shuffle(THEMES.filter(t=>t.id!==th.id&&THEMES.indexOf(t)<=THEMES.indexOf(th)+1)).flatMap(t=>shuffle(t.q).slice(0,1)), Q=shuffle([...shuffle(th.q).slice(0,6),...(other.length>=2?other.slice(0,2):THEMES[1].q.slice(0,2))]).slice(0,8);
  const el=frame(root,{title:'Phản xạ',sk:'noi',lead:`${esc(th.vi)}. 8 câu hỏi. Nghe xong là mở miệng, câu ngắn cũng được. Đừng dịch trong đầu.`});
  let i=-1, phase='', show=false, r=null, t1=0, tk=0, ses=null; const A=[];
  const intro=()=>{ el.innerHTML=`<div class="ask"><h2>Khung trả lời</h2><dl class="fr">${FRAME.map(([a,b])=>`<div><dt>${a}</dt><dd lang="en">${esc(b)}</dd></div>`).join('')}</dl><p class="tip">Bí thì nói câu chữa cháy: <b lang="en">Let me think…</b> hoặc <b lang="en">That's a good question.</b></p></div><div class="btns"><button type="button" class="btn big" data-act="next">${ico('bolt')}<span>Bắt đầu 8 câu</span></button></div>` };
  const draw=()=>{ const a=A[i]; el.innerHTML=`<p class="cnt">Câu ${i+1} trong ${Q.length}</p><div class="stage ${phase}" data-live>${mouthSVG()}<p class="big" id="tm">${a?.s!==undefined?num1(a.s)+' giây':phase==='ask'?'Nghe câu hỏi':phase==='ready'?'Trả lời ngay':'0,0 giây'}</p>${phase==='go'?'<span class="fuse"><i></i></span>':''}</div>
    <p class="en">${show||a?esc(Q[i]):'<button type="button" class="lk" data-act="show">Hiện câu hỏi</button>'}</p><p class="live" id="lv">${esc(a?.t||'')}</p>${a?`<p class="verdict">${a.t?`<b>${a.s<=3?'Nhanh.':a.s<=5?'Đạt.':'Hơi chậm.'}</b> ${a.s<=5?'Mở miệng trong 5 giây.':'Lần sau nói luôn từ đầu tiên nghĩ ra.'}`:'Chưa nghe thấy câu trả lời.'}</p>`:''}
    <div class="btns">${phase==='ready'?`<button type="button" class="btn big mic" data-act="ans">${ico('mic')}<span>Bấm và trả lời</span></button>`:phase==='go'?`<button type="button" class="btn big mic on" data-act="stop">${ico('stop')}<span>Tôi nói xong</span></button>`:a?`<button type="button" class="btn big" data-act="next">${ico('next')}<span>${i+1<Q.length?'Câu tiếp':'Xem kết quả'}</span></button><button type="button" class="btn soft" data-act="redo">${ico('redo')}<span>Trả lời lại</span></button>`:''}</div>
    ${phase==='type'?`<form class="typed"><label>Nói to câu trả lời, rồi gõ lại điều bạn vừa nói.<textarea rows="2" lang="en" autocomplete="off"></textarea></label><button class="btn">Xong câu này</button></form>`:''}`; mouthNow($('.mouth',el),{}) };
  const askQ=async()=>{ phase='ask'; draw(); const ok=await say(Q[i],{who:i%2}); if(!ok||phase!=='ask'||cur.hash!==location.hash) return; t1=performance.now(); if(earKind()==='type'){ phase='type'; return draw() } if(isIOS){ phase='ready'; draw(); run0() } else listen() };
  const run0=()=>{ clearInterval(tk); tk=setInterval(()=>{ const e=$('#tm',el); if(e&&!A[i]) e.textContent=num1((performance.now()-t1)/1000)+' giây' },100) };
  const listen=async()=>{ const pre=(performance.now()-t1)/1000; phase='go'; let s; ses=hear({wait:12000,quiet:2400,max:30000,onText:t=>{ const l=$('#lv',el); if(l) l.textContent=t },onStart:f=>{ s=pre+f/1000; clearInterval(tk); const e=$('#tm',el); if(e) e.textContent=num1(s)+' giây' }}); draw(); run0(); const x=await ses.done; clearInterval(tk); if(x.code==='cancel') return; if(['denied','nomic','network','lang','fail'].includes(x.code)){ toast(EARMSG[x.code]()); phase=x.code==='denied'||x.code==='lang'?'type':'ready'; return draw() } put(x.text,s??pre+x.first/1000) };
  const put=(t,s)=>{ phase=''; A[i]={q:Q[i],t,s:t?Math.max(.2,Math.round(s*10)/10):undefined}; if(t){ addPt('react',A[i].s); addWords(wordsOf(t).length) } draw() };
  el.onsubmit=e=>{ e.preventDefault(); phase=''; const t=$('.typed textarea',el).value.trim(); A[i]={q:Q[i],t}; if(t) addWords(wordsOf(t).length); draw() };
  const done=()=>{ const ok=A.filter(a=>a?.t), rs=ok.map(a=>a.s).filter(x=>x!==undefined), m=avg(rs); el.innerHTML=`<h2>${rs.length?`Trung bình ${num1(m)} giây`:'Xong 8 câu'}</h2>${rs.length?`<p>${rs.filter(x=>x<=5).length}/${Q.length} câu mở miệng trong 5 giây. Tính từ lúc thầy hỏi xong đến lúc máy nghe thấy bạn.</p>`:''}<ol class="qa">${A.map(a=>`<li><p lang="en">${esc(a?.q)}</p><p lang="en" class="me">${esc(a?.t||'(chưa trả lời)')}</p></li>`).join('')}</ol><div class="btns">${ok.length?`<button type="button" class="btn big" data-act="fix">${ico('check')}<span>Nhờ thầy chữa cả ${ok.length} câu</span></button>`:''}<button type="button" class="btn line" data-act="end">Xong</button></div><div id="fx"></div>` };
  acts(root,{next:()=>{ i++; show=false; if(i>=Q.length) return done(); askQ() },show:()=>{ show=true; draw(); if(phase==='go') run0() },stop:()=>ses?.stop(),ans:()=>listen(),redo:()=>{ A[i]=undefined; askQ() },
    fix:async b=>{ b.disabled=true; const t=A.filter(a=>a?.t).map(a=>`Q: ${a.q}\nA: ${a.t}`).join('\n'); const j=await teach($('#fx',el),{kind:'say',topic:'Quick answers to questions about '+th.en+'. Correct only the answers (A). In "better", rewrite the weakest two answers.',text:t,src:'phản xạ'}); mut('talks','r-'+newId(),x=>{ x.day=TODAY; x.kind='phan'; x.topic=th.vi; x.t=t; x.better=j?.better||'' }); $('#fx',el).insertAdjacentHTML('beforeend',`<div class="btns"><button type="button" class="btn big" data-act="end">${ico('check')}<span>Xong phần phản xạ</span></button></div>`) },
    end:()=>{ const rs=A.filter(a=>a?.t).map(a=>a.s).filter(x=>x!==undefined); finish(el,{title:rs.length?`Phản xạ ${num1(avg(rs))} giây`:'Xong 8 câu',line:esc(rs.length?`Nhanh nhất ${num1(Math.min(...rs))} giây. Mốc đầu tiên là dưới 3 giây.`:'Tám câu trả lời, nói thật thành tiếng.')}) }});
  intro(); return ()=>clearInterval(tk);
}};

// ---- gọi điện: Claude đóng vai, không nhìn chữ ----
const NICE = ["Oh, nice! ","Really? ","That sounds good. ","I see. ","Wow, okay. ","Interesting! "];
ROOMS.goi={open(root,arg){
  const s=scene(arg), th=themeOf(TODAY), want=(cur.step?.min||8)*60, el=frame(root,{title:s.vi,sk:'noi',lead:`Một cuộc gọi khoảng ${Math.round(want/60)} phút. Nghe và trả lời như thật, sai cứ nói tiếp. Cuối cuộc gọi thầy mới chữa.`});
  const log=[], sp=SCENES.findIndex(x=>x[0]===s.id)%4, script=shuffle(th.q); let phase='idle', show=false, t0=0, tk=0, ses=null, hints=null, warn='', slow=1, ac=null, typing=false;
  const name=s.name||'Người bên kia';
  const draw=()=>{ const l=log.at(-1); el.innerHTML=`<div class="call ${phase}"><p class="who">${esc(name)} <span id="tm">${t0?mmss((Date.now()-t0)/1000):''}</span></p><div data-live>${mouthSVG()}</div><p class="st" aria-live="polite">${{idle:'Sẵn sàng thì bấm gọi',talk:`${esc(name)} đang nói`,think:`${esc(name)} đang nghĩ`,you:'Đến lượt bạn',hear:'Đang nghe bạn nói'}[phase]||''}</p>
    ${phase==='idle'?`<div class="btns"><button type="button" class="btn big" data-act="call">${ico('phone')}<span>Gọi</span></button></div>`:`<p class="en sub">${show?esc(l&&!l.me?l.t:log.findLast(x=>!x.me)?.t||''):'<button type="button" class="lk" data-act="show">Hiện chữ</button>'}</p><p class="live" id="lv">${esc(l?.me?l.t:'')}</p>
      ${typing?`<form class="typed"><label>Nói to, rồi gõ câu trả lời.<textarea rows="2" lang="en" autocomplete="off"></textarea></label><button class="btn">Gửi</button></form>`:`<div class="btns"><button type="button" class="btn big mic ${phase==='hear'?'on':''}" data-act="mic" ${phase==='think'?'disabled':''}>${ico(phase==='hear'?'stop':'mic')}<span>${phase==='hear'?'Nói xong':phase==='talk'?'Ngắt lời và nói':'Bấm để nói'}</span></button></div>`}
      ${warn?`<p class="note">${esc(warn)}</p>`:''}${hints?`<ul class="hints">${hints.map(h=>`<li><b lang="en">${esc(h.en)}</b><small>${esc(h.vi)}</small></li>`).join('')}</ul>`:''}
      <div class="btns low"><button type="button" class="btn soft sm" data-act="again">${ico('redo')}<span>Nói lại</span></button><button type="button" class="btn soft sm" data-act="slow">${ico('slow')}<span>Nói chậm</span></button>${aiOn()?`<button type="button" class="btn soft sm" data-act="hint">${ico('ask')}<span>Gợi ý</span></button>`:''}<button type="button" class="btn line sm" data-act="bye">${ico('x')}<span>Kết thúc</span></button></div>`}</div>`; mouthNow($('.mouth',el),{}) };
  const speak=async(t,o={})=>{ phase='talk'; draw(); const ok=await say(t,{who:sp,rate:(o.rate||1)*slow}); if(cur.hash!==location.hash||phase!=='talk') return; phase='you'; draw(); if(ok&&!isIOS&&earKind()!=='type'&&!typing) mic() };
  const reply=async()=>{ phase='think'; hints=null; warn=''; draw(); let t='';
    if(await aiReady()){ try{ ac=new AbortController(); const r=await cap.sample(roleTurns(s,log),{cache:false,signal:ac.signal}); t=str(r.text,700).replace(/[*_#`]/g,'').trim() }catch(e){ warn=aiFail(e); if(cur.hash!==location.hash) return; if(aiOn()){ phase='you'; warn+=' Bấm Nói lại để thử tiếp.'; return draw() } } }
    if(!t) t=script.length?NICE[log.length%NICE.length]+script.pop():"It was great talking to you. Let's talk again soon. Bye!"; if(cur.hash!==location.hash||phase!=='think') return; log.push({me:false,t}); speak(t) };
  const mine=t=>{ typing=false; log.push({me:true,t}); addWords(wordsOf(t).length); reply() };
  const mic=async()=>{ if(phase==='hear') return ses?.stop(); hush(); if(earKind()==='type'){ typing=true; phase='you'; return draw() } phase='hear'; warn=''; ses=hear({wait:15000,quiet:2600,max:60000,onText:t=>{ const l=$('#lv',el); if(l) l.textContent=t }}); draw(); const r=await ses.done; if(r.code==='cancel'||cur.hash!==location.hash) return; if(r.code==='ok') return mine(r.text); phase='you'; if(r.code==='denied'||r.code==='lang') typing=true; warn=(EARMSG[r.code]||EARMSG.fail)(); draw() };
  const bye=async()=>{ silence(); ac?.abort(); clearInterval(tk); const me=log.filter(x=>x.me), w=sum(me.map(x=>wordsOf(x.t).length)), sec=t0?(Date.now()-t0)/1000:0; phase='end'; if(!me.length) return finish(el,{title:'Cuộc gọi đã kết thúc',line:'Lần tới cứ mở miệng, một từ cũng được.'});
    el.innerHTML=`<h2>${mmss(sec)} phút, ${me.length} lượt nói, ${w} từ</h2><div id="fx"></div><details><summary>Xem lại cuộc gọi</summary><ol class="qa">${log.map(x=>`<li class="${x.me?'me':''}"><b>${x.me?'Bạn':esc(name)}</b> <span lang="en">${esc(x.t)}</span></li>`).join('')}</ol></details><div class="btns"><button type="button" class="btn big" data-act="end">${ico('check')}<span>Xong cuộc gọi</span></button></div>`;
    const fx=$('#fx',el), p=reportPrompt(s,log), rec={day:TODAY,kind:'goi',topic:s.vi,log:log.slice(-40),w,sec:Math.round(sec)}, id='g-'+newId(); mut('talks',id,x=>Object.assign(x,rec));
    const go=async()=>{ fx.innerHTML='<p class="wait">Thầy đang nghe lại cuộc gọi…</p>'; if(!await aiReady()){ fx.innerHTML=selfCheck(p); return } try{ const j=cleanFix(await askJSON(p)); keepMist(j.fixes,'gọi điện'); fx.innerHTML=fixHTML(j); wireFix(fx,j,'gọi điện'); mut('talks',id,x=>{ x.better=j.better; x.praise=j.praise }) }catch(e){ const m=aiFail(e); if(!aiOn()) return go(); fx.innerHTML=`<p class="note">${esc(m)}</p><button type="button" class="btn soft" data-again>Thử lại</button>`; $('[data-again]',fx).onclick=go } }; go();
    acts(root,{end:()=>finish(el,{title:'Gác máy',line:esc(`${me.length} lượt nói, ${w} từ, ${mmss(sec)} phút trò chuyện bằng tiếng Anh.`)})}) };
  el.onsubmit=e=>{ e.preventDefault(); const t=$('.typed textarea',el).value.trim(); if(t) mine(t) };
  acts(root,{call:()=>{ t0=Date.now(); tk=setInterval(()=>{ const e=$('#tm',el); if(e) e.textContent=mmss((Date.now()-t0)/1000) },1000); log.push({me:false,t:s.open}); speak(s.open) },show:()=>{ show=true; draw() },mic:()=>mic(),again:()=>{ silence(); const l=log.findLast(x=>!x.me); if(log.at(-1)?.me) return reply(); if(l) speak(l.t) },slow:()=>{ silence(); const l=log.findLast(x=>!x.me); if(l) speak(l.t,{rate:.75}) },
    hint:async b=>{ silence(); b.disabled=true; if(phase!=='think') phase='you'; try{ const j=await askJSON(hintPrompt(s,log)); hints=(Array.isArray(j?.hints)?j.hints:[]).map(h=>({en:str(h?.en,160),vi:str(h?.vi,160)})).filter(h=>h.en).slice(0,2) }catch(e){ warn=aiFail(e) } draw() },bye});
  draw(); return ()=>{ clearInterval(tk); ac?.abort() };
}};

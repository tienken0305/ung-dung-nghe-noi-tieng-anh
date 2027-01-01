// Sổ từ vựng. Bấm một từ ở bất kỳ câu nào rồi bấm Lưu: từ vào sổ kèm cả câu, và cả cụm đi liền với nó.
// Claude ghi thêm nghĩa trong đúng câu đó, ba cụm hay đi cùng và lưu ý; lúc trò chuyện thì gợi để bạn phải dùng lại từ trong sổ.
// Không có Claude vẫn dùng được: nghĩa lấy trong nghia.js, câu ví dụ lấy từ bài học.
// Mỗi từ là một thẻ trong DB.cards, ôn chung với cụm từ ở #cum-tu:
//   w từ hoặc cụm cần nhớ, k từ đã bấm, m nghĩa, en câu chứa nó, vi nghĩa cả câu, co [{en,vi}] cụm hay đi cùng, note lưu ý, ai Claude đã ghi, used số lần dùng khi trò chuyện; box, due, add, n như thẻ thường.
const cum1 = w=>String(w||'').replace(/\s*(?:\.\.+|…)\s*/g,' … ').replace(/\bone's\b/g,'my').trim(); // để hiện: turn … off, brush my teeth
const docw = w=>cum1(w).replace(/ … /g,' '); // để đọc to
const wid = w=>'w-'+hid(docw(w).toLowerCase());
const wordCards = ()=>docs('cards').filter(c=>c.w);
const bare1 = t=>String(t).toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const CAPS = /^(i|english|vietnam|vietnamese|american|british|asian|christmas|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december)$/;
const nameW = w=>CAPS.test(w)?w[0].toUpperCase()+w.slice(1):w;
// đã có trong sổ chưa: đúng từ, đúng cụm, hoặc đúng từ này trong đúng câu này
function findCard(w,en=''){ const id=wid(w), k=docw(w).toLowerCase(), d=DB.cards[id]; if(d?.w) return {id,...d}; return wordCards().find(c=>docw(c.w).toLowerCase()===k||(c.k===k&&en&&c.en===en))||null }
function keepWord({w,k='',m='',en='',vi='',src='',co,note,ai}){
  const id=wid(w); mut('cards',id,c=>{ c.w=cum1(w); c.k=(k||c.k||docw(w)).toLowerCase(); if(m&&!c.own) c.m=m; c.m??=''; if(en||!c.en) c.en=en||docw(w); c.vi=en?vi:vi||c.vi||''; if(src) c.src=src; if(co?.length) c.co=co; if(note) c.note=note; if(ai) c.ai=1; c.box??=0; c.due??=dadd(TODAY,1); c.add??=TODAY }); return id;
}
const dropWord = id=>drop('cards',id);
const wordDone = c=>(c.box||0)>=4; // đã nhớ qua quãng 8 ngày, lần sau cách 16 ngày
const dueVi = c=>{ const n=ddiff(TODAY,c.due||TODAY); return n<=0?'ôn hôm nay':n===1?'ôn ngày mai':`ôn ngày ${dvi(c.due)}` };

// ---- câu có sẵn trong bài: nghĩa cả câu, và câu ví dụ cho một từ ----
let SENT = null;
function sents(){ if(SENT) return SENT; SENT=new Map(); const put=(en,vi)=>{ const k=bare1(en); if(en&&vi&&!SENT.has(k)) SENT.set(k,{en,vi}) };
  THEMES.forEach(t=>t.chunks.forEach(([vi,en])=>put(en,vi))); Object.values(COLLO).flat().forEach(([,,en,vi])=>put(en,vi)); KHOA.forEach(x=>{ put(x.en,x.vi); if(x.q) put(x.q,x.qv) }); LESSONS.forEach(l=>l.lines.forEach(([,en,vi])=>put(en,vi))); VOA.forEach(v=>v.l.forEach(([,en,vi])=>put(en,vi))); Object.values(PLAYS).forEach(L=>L.forEach(x=>{ put(x[0],x[1]); put(x[2],x[3]) })); return SENT }
const viOf = en=>sents().get(bare1(en))?.vi||'';
function cauCo(w){ const p=cumTu(w); let best=null, bn=99; for(const s of sents().values()){ const n=s.en.split(' ').length; if(n<4||n>11||/[.!?] /.test(s.en)) continue; const d=Math.abs(n-7); if(d<bn&&khop(chiaTu(s.en),p)){ best=s; bn=d; if(!d) break } } return best }
// tra ngược từ tiếng Việt: "mượn" ra borrow
const khongDau = t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
const laViet = t=>/[à-ỹđ]/i.test(t);
function timVi(q,max=8){
  q=q.toLowerCase().trim(); if(q.length<2) return []; const f=laViet(q)?x=>x.toLowerCase():khongDau, Q=f(q), out=[]; const L=[...Object.entries(NGHIA),...Object.entries(CUM),...Object.values(COLLO).flat().filter(x=>!CUM[x[0]]),...KHOA.filter(x=>x.w&&!CUM[x.w]&&!Object.values(COLLO).flat().some(y=>y[0]===x.w)).map(x=>[x.w,x.m])];
  for(const [w,vi] of L){ const V=f(vi).replace(/\([^)]*\)/g,' '), seg=V.split(/[;,]/).map(x=>x.trim()); const r=seg.includes(Q)?0:seg.some(s=>s.startsWith(Q+' ')||s.endsWith(' '+Q))?1:(' '+V.replace(/[;,]/g,' ')+' ').includes(' '+Q+' ')?2:9; if(r<9) out.push({w,vi,r}) }
  return out.sort((a,b)=>a.r-b.r).slice(0,max);
}

// ---- từ vừa bấm nằm trong câu nào ----
let lastTap = null;
const NOEND = /^(mr|mrs|ms|dr|st|d\.c|u\.s|a\.m|p\.m)\.$/i;
function ctxOf(b){
  const box=b.closest('.en,.read,[lang=en]')||$('.en',b.closest('.saybox')||document.createElement('i')); if(!box) return null; const L=$$('.w',box); let i=L.indexOf(b); if(i<0) i=L.findIndex(x=>clean(x.textContent)===clean(b.textContent)); if(i<0) return null;
  const W=L.map(x=>x.textContent), end=k=>/[.!?]["”’)]*$/.test(W[k])&&!NOEND.test(W[k]); let s=i, e=i; while(s>0&&!end(s-1)) s--; while(e<W.length-1&&!end(e)) e++;
  const en=W.slice(s,e+1).join(' '), whole=en===W.join(' '); if(e===s&&W.length===1) return null; return {en,at:i-s,vi:viOf(en)||(whole?$('.vi',box.parentElement)?.textContent||'':''),src:$('#main h1')?.textContent.trim()||''};
}
document.addEventListener('click',e=>{ const b=e.target.closest?.('button.w'); lastTap=b&&!b.closest('#sheet')?ctxOf(b):null },true);

// ---- nhờ Claude ghi thêm ----
const arr = x=>Array.isArray(x)?x:[];
const notePrompt = L=>`You keep a personal English vocabulary notebook for one learner.
${pupil()}
${VI}

Items: ${JSON.stringify(L)}
Each item has "i", "text" (what the learner tapped or typed, in English or Vietnamese) and "sentence" (where it was met; may be empty).

Return only JSON: {"items":[{"i":0,"chunk":"","vi":"","sentence":"","sentence_vi":"","phrases":[{"en":"","vi":""}],"note":""}]}
- chunk: the English chunk most worth remembering, 1 to 5 words, dictionary form, containing the word as it is used in the sentence, for example "heavy rain", "afraid of", "turn … off" (put … where the object goes). Keep the single word when no chunk is clearly more useful. For Vietnamese text, give the natural English for it.
- vi: the meaning of the chunk in this sentence, at most 8 words.
- sentence: the given sentence, unchanged. If it is empty, write one everyday spoken sentence with the chunk, level A2, at most 10 words.
- sentence_vi: natural Vietnamese for that sentence.
- phrases: exactly 3 other very common phrases with the same word, 2 to 5 words each, level A2 to B1.
- note: one short tip, at most 20 words, only if Vietnamese learners often get this word wrong; otherwise "".
No emoji.`;
function cleanNote(x){ const t=(v,n)=>str(v,n).replace(/[*_`]/g,'').trim(); return {w:cum1(t(x?.chunk,60)),m:t(x?.vi,90),en:t(x?.sentence,220),vi:t(x?.sentence_vi,260),note:t(x?.note,200),co:arr(x?.phrases).map(p=>({en:t(p?.en,60),vi:t(p?.vi,80)})).filter(p=>p.en).slice(0,4)} }
const askNotes = async L=>arr((await askJSON(notePrompt(L.map((x,i)=>({i,text:x.text,sentence:x.sentence||''})))))?.items).filter(x=>L[x?.i]).map(x=>({i:x.i,...cleanNote(x)})).filter(x=>x.w);
const filling = new Set();
// ghi thêm vào các thẻ đã lưu; trả về số thẻ ghi được
async function fillCards(ids){
  ids=ids.filter(id=>DB.cards[id]?.w&&!filling.has(id)).slice(0,10); if(!ids.length) return 0; ids.forEach(id=>filling.add(id)); let n=0;
  try{ if(!await aiReady()) return 0; const had=ids.map(id=>{ const c=DB.cards[id]; return {text:docw(c.w),sentence:c.en===docw(c.w)?'':c.en} });
    for(const x of await askNotes(had)){ const id=ids[x.i], c=DB.cards[id]; if(!c?.w) continue; n++;
      mut('cards',id,d=>{ if(khop(chiaTu(docw(x.w)),cumTu(goc(d.k)||d.k))||docw(x.w).toLowerCase().includes(docw(d.w).toLowerCase())) d.w=x.w; if(x.m&&!d.own) d.m=x.m; if(!had[x.i].sentence&&x.en) d.en=x.en; if(x.vi&&(!d.vi||!had[x.i].sentence)) d.vi=x.vi; d.co=x.co; d.note=x.note; d.ai=1 }) }
    return n } finally{ ids.forEach(id=>filling.delete(id)) }
}

// ---- phần nghĩa và nút Lưu trong tờ giấy của một từ (gọi từ wordSheet) ----
// từ và cụm từ mới của các bài nói (bai.js), của trang văn hoá và sở thích đã có nghĩa ở ngay trong bài
let tuBaiM=null; const tuBai = w=>{ tuBaiM??=new Map([...[...BAIHAT,...BHAPP,...VANHOA,...THICH].flatMap(x=>arr(x.tu)).map(([w,m])=>[w.toLowerCase(),m]),...Array.from({length:13},(_,m)=>baiThang(m)).flat().flatMap(b=>b.w.map(x=>[x.en.toLowerCase(),x.vi]))]); return tuBaiM.get(String(w).toLowerCase())||'' };
function meanOf(w,ctx){ const c=findCard(w,ctx?.en), g=/\s/.test(w)?null:nghiaOf(w), p=/\s/.test(w)?Object.entries(CUM).find(([k])=>docw(k)===w.toLowerCase())?.[1]:''; return {vi:c&&docw(c.w).toLowerCase()===w.toLowerCase()&&c.m||p||tuBai(w)||g?.vi||'',base:g&&g.base!==lowW(w)?g.base:''} }
const markIn = (en,at)=>en.split(/\s+/).map((x,i)=>`${at.includes(i)&&!at.includes(i-1)?'<mark>':''}${esc(x)}${at.includes(i)&&!at.includes(i+1)?'</mark>':''}`).join(' ');
const coHTML = c=>c.co?.length?`<h3>Hay đi cùng</h3><ul class="phr">${c.co.map((p,i)=>`<li><button type="button" class="ib" data-n="say" data-t="${esc(docw(p.en))}" aria-label="Nghe ${esc(p.en)}">${ico('play')}</button><span><b lang="en">${esc(p.en)}</b><small>${esc(p.vi)}</small></span></li>`).join('')}</ul>`:'';
function noteBox(el,w,ctx){
  const P=ctx?cumTrong(ctx.en).filter(p=>p.at.includes(ctx.at)).sort((a,b)=>b.n-a.n)[0]:null, many=/\s/.test(w), g=many?null:nghiaOf(w), one=many?w.toLowerCase():nameW(g?.base||(/^[A-Z]/.test(w)&&ctx?.at?w:lowW(w))); let err='';
  const head=()=>P&&findCard(cum1(P.k))||findCard(one,ctx?.en)||(P?null:findCard(w,ctx?.en)); let id=head()?.id||'';
  const draw=()=>{ if(!el.isConnected) return; const c=id&&DB.cards[id]?.w?DB.cards[id]:null, at=ctx?P?.at||[ctx.at]:[];
    el.innerHTML=`${ctx?`<div class="ctx"><p class="en" lang="en">${markIn(ctx.en,at)}</p>${ctx.vi||c?.en===ctx.en&&c.vi?`<p class="vi">${esc(ctx.vi||c.vi)}</p>`:''}${P?`<p class="cum"><b lang="en">${esc(cum1(P.k))}</b> ${esc(P.vi)}</p>`:''}</div>`:''}
      ${c?`<p class="kept">${ico('check')}<span>${docw(c.w).toLowerCase()===w.toLowerCase()?'Đã có trong sổ từ':`Đã lưu “${esc(c.w)}”`}${c.m&&c.m!==meanOf(w,ctx).vi?`: ${esc(c.m)}`:''}</span></p>${filling.has(id)?'<p class="wait">Thầy đang ghi nghĩa trong câu này và cụm hay đi cùng…</p>':err?`<p class="note">${esc(err)}</p><button type="button" class="btn soft sm" data-n="fill">Thử lại</button>`:c.ai?coHTML(c)+(c.note?`<p class="tip">${esc(c.note)}</p>`:''):c.m?'':`<label class="own">Từ này chưa có nghĩa sẵn. Bạn ghi vào đây:<input class="tx" data-own maxlength="90" autocomplete="off" placeholder="Nghĩa tiếng Việt"></label>`}<p class="mini"><a class="lk" href="#so-tu" data-n="open">Mở sổ từ</a><button type="button" class="lk" data-n="drop">Bỏ khỏi sổ</button></p>`
      :`<button type="button" class="btn big" data-n="keep">${ico('mark')}<span>Lưu ${P||one!==lowW(w)&&!many?`“${esc(P?cum1(P.k):one)}” `:''}vào sổ từ</span></button>${P?`<button type="button" class="lk" data-n="one">Chỉ lưu từ “${esc(one)}”</button>`:''}`}` };
  const fill=async()=>{ err=''; const p=fillCards([id]); draw(); try{ await p }catch(e){ err=aiFail(e) } draw(); tell('sotu') };
  const keep=ph=>{ const ex=ctx||cauCo(ph?P.k:one); id=keepWord({w:ph?P.k:one,k:lowW(w)||w,m:ph?P.vi:meanOf(w).vi,en:ex?.en||'',vi:ex?.vi||'',src:ctx?.src||''}); tell('sotu'); draw(); if(aiOn()||!cap.ready&&!SOLO) fill() };
  el.onclick=e=>{ const b=e.target.closest('[data-n]'); if(!b) return; const n=b.dataset.n; if(n==='keep') keep(!!P); else if(n==='one') keep(false); else if(n==='fill') fill(); else if(n==='say') talking?hush():say(b.dataset.t); else if(n==='drop'){ dropWord(id); id=''; err=''; tell('sotu'); draw() } else if(n==='open') shut() };
  el.onchange=e=>{ if('own' in e.target.dataset){ const v=e.target.value.trim(); if(v){ mut('cards',id,c=>{ c.m=v; c.own=1 }); tell('sotu'); draw() } } };
  draw();
}

// ---- câu có chỗ trống để ôn ----
const gapAt = c=>{ const W=chiaTu(c.en); return khop(W,cumTu(c.w))||khop(W,cumTu(c.k||c.w))||[] };
const gapHTML = c=>{ const at=gapAt(c); return c.en.split(/\s+/).map((x,i)=>{ const m=at.includes(i)&&x.match(/^([^\w]*)([\w'’]+)(.*)$/); return m?`${esc(m[1])}<span class="gap" aria-label="chỗ trống, bắt đầu bằng ${esc(m[2][0])}">${esc(m[2][0])}${'_'.repeat(clamp(m[2].length-1,2,9))}</span>${esc(m[3])}`:esc(x) }).join(' ') };
const ipaAll = w=>{ const L=docw(w).split(/\s+/).map(ipaOf); return L.length&&L.every(Boolean)?L.join(' '):'' };
// một lần nhớ hoặc quên: dùng chung cho phòng ôn và cho lúc trò chuyện
function gradeCard(id,ok,seed){ mut('cards',id,x=>{ if(seed) Object.assign(x,{en:seed.en,vi:seed.vi}); x.add??=TODAY; const early=x.due>TODAY&&x.n; x.n=(x.n||0)+1; x.hom=TODAY; if(ok&&early) return; x.box=ok?Math.min(GAP.length-1,(x.box??-1)+(x.n===1&&x.w?0:1)):0; x.due=dadd(TODAY,ok?GAP[x.box]:1) }) }

// ---- từ trong sổ đi vào cuộc trò chuyện ----
const wordsNow = (n=6)=>wordCards().filter(c=>!wordDone(c)).sort((a,b)=>(a.used||0)-(b.used||0)||(a.due<b.due?-1:a.due>b.due?1:0)).slice(0,n);
const wordsPrompt = s=>{ const L=s.words||wordsNow(); return L.length?`The learner keeps a notebook of new words and is trying to use these now: ${L.map(c=>`"${cum1(c.w)}"${c.m?` (${c.m})`:''}`).join(', ')}. ${s.words?'This conversation is for using them: bring up situations where the learner needs each one, one at a time.':'When it fits the topic, ask something the learner can answer with one of them, at most one at a time.'} Use some of them yourself in a natural way. Never list them, never quiz, and never say that you are doing this.\n`:'' };
const usedWords = t=>laViet(t)?[]:wordCards().filter(c=>khop(chiaTu(t),cumTu(c.w)));
function useWord(id){ mut('cards',id,c=>{ c.used=(c.used||0)+1; c.usedAt=TODAY }); if((DB.cards[id].due||'')<=TODAY) gradeCard(id,true) }

// ---- xem và sửa một từ trong sổ ----
function cardSheet(id){
  let edit=false, err='', done=false; sheet('<div class="wsheet"><div id="cs"></div></div>',d=>{ const el=$('#cs',d); d.onclose=()=>{ silence(); d.onclose=null };
    const draw=()=>{ const c=DB.cards[id]; if(!c||!el.isConnected) return; const w=c.w||c.en, ip=c.w?ipaAll(c.w):'', m=c.w?c.m:c.vi, own=c.w&&c.en!==docw(c.w), st=[c.n?`ôn ${c.n} lần`:'',c.used?`dùng ${c.used} lần khi trò chuyện`:'',dueVi(c)].filter(Boolean).join(', ');
      el.innerHTML=`<h2 lang="en" ${c.w?'':'class="sen"'}>${esc(w)}</h2>${ip?`<p class="ipa big">/${esc(ip)}/</p>`:''}${edit||!m?`<label class="own">Nghĩa tiếng Việt<input class="tx" data-own maxlength="160" autocomplete="off" value="${esc(m||'')}"></label>`:`<p class="mean">${esc(m)} <button type="button" class="lk" data-n="edit">Sửa</button></p>`}
        <div class="pair"><button type="button" class="btn soft" data-n="say" data-t="${esc(docw(w))}">${ico('play')}<span>Nghe</span></button><button type="button" class="btn soft" data-n="slow" data-t="${esc(docw(w))}">${ico('slow')}<span>Nghe chậm</span></button></div>
        ${own?`<div class="ctx"><p class="en" lang="en">${markIn(c.en,gapAt(c))}</p>${c.vi?`<p class="vi">${esc(c.vi)}</p>`:''}<button type="button" class="lk" data-n="say" data-t="${esc(c.en)}">${ico('play')}Nghe cả câu</button></div>`:''}
        ${filling.has(id)?'<p class="wait">Thầy đang ghi thêm…</p>':coHTML(c)+(c.note?`<p class="tip">${esc(c.note)}</p>`:'')+(err?`<p class="note">${esc(err)}</p>`:'')+(c.w&&!c.ai&&aiOn()?`<button type="button" class="btn soft" data-n="fill">${ico('brain')}<span>Nhờ thầy ghi thêm cụm hay đi cùng</span></button>`:'')}
        <p class="tip">${esc(st[0].toUpperCase()+st.slice(1))}.${c.src?` Lấy từ: ${esc(c.src)}.`:''}</p><p class="mini"><button type="button" class="lk" data-n="drop">${done?'Bấm lần nữa để bỏ hẳn':'Bỏ khỏi sổ'}</button></p>` };
    el.onclick=async e=>{ const b=e.target.closest('[data-n]'); if(!b) return; const n=b.dataset.n; if(n==='say'||n==='slow') return talking?hush():say(b.dataset.t,n==='slow'?{rate:.62}:{}); if(n==='edit'){ edit=true; draw(); return $('input',el).focus() } if(n==='drop'){ if(!done){ done=true; return draw() } dropWord(id); tell('sotu'); return d.close() }
      if(n==='fill'){ err=''; const p=fillCards([id]); draw(); try{ await p }catch(x){ err=aiFail(x) } draw(); tell('sotu') } };
    el.onchange=e=>{ if('own' in e.target.dataset){ const v=e.target.value.trim(); if(v) mut('cards',id,c=>{ if(c.w){ c.m=v; c.own=1 } else c.vi=v }); edit=false; draw(); tell('sotu') } }; draw(); });
}

// ---- trang Sổ từ vựng ----
const pickPrompt = t=>`You choose words for one learner's English notebook.
${pupil()}
${VI}

The learner wants to talk about: """${t.slice(0,300)}"""
Already in the notebook: ${wordCards().slice(-60).map(c=>docw(c.w)).join(', ')||'nothing yet'}.

Return only JSON: {"items":[{"chunk":"","vi":"","sentence":"","sentence_vi":"","phrases":[{"en":"","vi":""}],"note":""}]}
Give exactly 6 items: the everyday chunks and collocations this learner needs most to talk about it, 2 to 5 words each, level A2, none already in the notebook, no rare words.
- chunk: dictionary form, for example "heavy rain", "afraid of", "turn … off" (put … where the object goes).
- vi: its meaning, at most 8 words.
- sentence: one spoken sentence the learner could say about their own life, at most 10 words. sentence_vi: natural Vietnamese for it.
- phrases: 3 other very common phrases with the main word of the chunk, 2 to 5 words each.
- note: one short tip, at most 20 words, only if Vietnamese learners often get it wrong; otherwise "".
No emoji.`;
let soDraw = null; hearBus('sotu',()=>{ if(cur.hash==='#so-tu') soDraw?.() });
VIEWS['so-tu']={open(root){
  const th=themeOf(TODAY); let f='all', q='', max=30, found=null, fq='', pick=null, busy='', err='', perr='';
  const all=()=>docs('cards').filter(c=>c.w||c.en).sort((a,b)=>a.add<b.add?1:a.add>b.add?-1:(b.up||0)-(a.up||0)), due=()=>dueCards().length, den=c=>(c.due||'')<=TODAY, st=c=>wordDone(c)?'done':den(c)?'due':'learn';
  const loc=(c,k)=>(f==='all'||(f==='due'?den(c):st(c)===f||(f==='learn'&&st(c)==='due')))&&(!k||khongDau([c.w,c.m,c.en,c.vi].join(' ')).includes(k)); // thẻ nhớ chắc tới lượt ôn cũng là đến hạn, cho khớp con số ở đầu trang
  const saved=w=>!!findCard(w);
  const item=(x,g,i)=>`<li><button type="button" class="ib" data-act="say" data-t="${esc(docw(x.w))}" aria-label="Nghe ${esc(docw(x.w))}">${ico('play')}</button><span><b lang="en">${esc(cum1(x.w))}</b><small>${esc(x.m||x.vi)}</small>${x.en?`<small lang="en">${esc(x.en)}</small>`:''}</span>${saved(cum1(x.w))?`<span class="okk">${ico('check')} Trong sổ</span>`:`<button type="button" class="btn soft sm" data-act="add" data-g="${g}" data-i="${i}">${ico('plus')}<span>Lưu</span></button>`}</li>`;
  const month=()=>COLLO[th.id].map(([w,m,en,vi])=>({w,m,en,vi}));
  const head=()=>{ const L=all(), n=due(), nw=L.filter(c=>c.w).length; return L.length?`<dl class="nums"><div><dt>Trong sổ</dt><dd>${L.length}</dd></div><div><dt>Đến hạn hôm nay</dt><dd>${n}</dd></div><div><dt>Đã nhớ chắc</dt><dd>${L.filter(wordDone).length}</dd></div><div><dt>Dùng khi trò chuyện</dt><dd>${sum(L.map(c=>c.used||0))} lần</dd></div></dl>
    <div class="btns"><a class="btn big" href="#cum-tu-so">${ico('mic')}<span>${n>12?`Ôn 12 trong ${n} thẻ đến hạn`:n?`Ôn ${n} thẻ đến hạn`:'Ôn thử các từ mới'}</span></a>${nw?`<button type="button" class="btn soft" data-act="talk">${ico('chat')}<span>Trò chuyện để dùng từ trong sổ</span></button>`:''}</div>`:'' };
  const list=()=>{ const L=all(), k=khongDau(q.trim()), S=L.filter(c=>loc(c,k)), miss=L.filter(c=>c.w&&!c.ai); if(!L.length) return '';
    return `<section class="row1"><h2 class="sh">Từ trong sổ</h2>${seg('f',[['all',`Tất cả: ${L.length}`],['due',`Đến hạn: ${L.filter(den).length}`],['learn','Đang học'],['done','Đã nhớ chắc']],f)}${L.length>8?`<label class="vh" for="tim">Tìm trong sổ</label><input id="tim" class="tx" type="search" placeholder="Tìm trong sổ, tiếng Anh hoặc tiếng Việt" autocomplete="off" value="${esc(q)}">`:''}
      ${aiOn()&&miss.length?`<div class="btns"><button type="button" class="btn soft sm" data-act="fillall" ${filling.size?'disabled':''}>${ico('brain')}<span>${filling.size?'Thầy đang ghi…':`Nhờ thầy ghi thêm cho ${Math.min(10,miss.length)} từ`}</span></button></div>`:''}<div id="sl">${rows(S)}</div></section>` };
  const rows=S=>S.length?`<ul class="rows card wrows">${S.slice(0,max).map(c=>`<li><button type="button" class="rowb" data-act="open" data-id="${esc(c.id)}"><span class="tx1"><b lang="en">${esc(c.w||c.en)}</b><small>${esc((c.w?c.m:c.vi)||'chưa có nghĩa')}</small>${c.w&&c.en!==docw(c.w)?`<small lang="en" class="exs">${esc(c.en)}</small>`:''}</span><span class="mn">${wordDone(c)&&!den(c)?'nhớ chắc':dueVi(c)}</span></button><button type="button" class="ib" data-act="say" data-t="${esc(docw(c.w||c.en))}" aria-label="Nghe ${esc(docw(c.w||c.en))}">${ico('play')}</button></li>`).join('')}</ul>${S.length>max?`<div class="btns"><button type="button" class="btn soft" data-act="moreup">Xem thêm ${Math.min(30,S.length-max)} từ</button></div>`:''}`:'<p class="tip">Không có từ nào ở mục này.</p>';
  const finder=()=>found?`<div class="fix">${found.length?`<ul class="phr">${found.map((x,i)=>item(x,'found',i)).join('')}</ul>`:`<p class="tip">${aiOn()?'':'Chưa tìm ra trong bảng nghĩa có sẵn. '}${aiOn()?'':'Thử một chữ ngắn hơn.'}</p>`}${busy==='find'?'<p class="wait">Thầy đang tìm cách nói tự nhiên nhất…</p>':err?`<p class="note">${esc(err)}</p>`:''}${aiOn()&&busy!=='find'&&!found.some(x=>x.ai)?`<button type="button" class="btn soft" data-act="askvi">${ico('brain')}<span>Hỏi thầy cách nói “${esc(fq)}”</span></button>`:''}</div>`:'';
  const picks=()=>busy==='pick'?'<p class="wait">Thầy đang chọn cụm hợp với bạn…</p>':perr?`<p class="note">${esc(perr)}</p>`:pick?`<div class="fix"><ul class="phr">${pick.map((x,i)=>item(x,'pick',i)).join('')}</ul>${pick.some(x=>!saved(x.w))?`<div class="btns"><button type="button" class="btn" data-act="addall" data-g="pick">${ico('plus')}<span>Lưu tất cả</span></button></div>`:''}</div>`:'';
  const src={found:()=>found,pick:()=>pick,month}, put=x=>keepWord({w:x.w,m:x.m||x.vi,en:x.en||cauCo(x.w)?.en,vi:x.en?x.vi:cauCo(x.w)?.vi,co:x.co,note:x.note,ai:x.ai,src:x.src||'Sổ từ vựng'});
  const draw=()=>{ const has=all().length, M=month(); const add=`<section class="row1"><h2 class="sh">Thêm từ</h2><form class="paste" data-f="find"><label class="vh" for="tu">Từ tiếng Anh hoặc tiếng Việt</label><input id="tu" class="tx" placeholder="Gõ tiếng Anh hoặc tiếng Việt" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" value="${esc(fq)}"><button class="btn">${ico('find')}<span>Tìm</span></button></form><div id="sf">${finder()}</div><p class="tip">Nhanh nhất là lúc đang học: bấm vào từ trong câu, rồi bấm Lưu. Từ vào sổ kèm cả câu đó.</p></section>`,
      mon=`<section class="row1"><h2 class="sh">Cụm nên học tháng này</h2><p class="shs">${esc(th.vi)}. Học cả cụm thì nói ra được ngay, không phải ghép từng chữ.</p><div class="card"><ul class="phr">${M.map((x,i)=>item(x,'month',i)).join('')}</ul>${M.some(x=>!saved(x.w))?`<div class="btns"><button type="button" class="btn soft" data-act="addall" data-g="month">${ico('plus')}<span>Lưu cả ${M.filter(x=>!saved(x.w)).length} cụm</span></button></div>`:''}</div></section>`,
      ask1=`<section class="row1"><h2 class="sh">Nhờ thầy chọn từ cho bạn</h2><p class="shs">Bạn sắp nói về chuyện gì? Thầy chọn 6 cụm cần nhất.</p>${aiOn()?`<form class="paste" data-f="pick"><label class="vh" for="cd">Chuyện bạn muốn nói</label><input id="cd" class="tx" maxlength="200" placeholder="Ví dụ: đi khám răng" autocomplete="off"><button class="btn" ${busy==='pick'?'disabled':''}>${ico('brain')}<span>Nhờ thầy chọn</span></button></form><div id="sp">${picks()}</div>`:`<p class="note">Phần này cần thầy AI. <a href="#tro-chuyen">${SOLO?'Bật Bara miễn phí':'Bật Claude'}</a></p>`}</section>`;
    root.innerHTML=`${dauTrang('Sổ từ vựng',{anh:'lake',vt:'40% 60%',mau:'#c24a08',cls:'dai',tem:temSVG('vit',{chu:'Nhớ nha~',mau:'#2467f0'}),duoi:`<p class="lead">${has?'Bấm vào một từ để xem cụm hay đi cùng, nghe lại hoặc sửa nghĩa.':'Gặp từ mới thì bấm vào từ đó rồi bấm Lưu. Thầy giữ cả câu, hỏi lại đúng lúc bạn sắp quên, và gợi để bạn dùng lại khi trò chuyện.'}</p>${head()}`})}<div class="wide sec">${khoThe()}${has?add+list()+mon+ask1:add+mon+ask1}</div>` };
  const only=(s,h)=>{ const e=$(s,root); if(e) e.innerHTML=h };
  const save=async L=>{ const ids=L.filter(x=>!saved(x.w)).map(put); draw(); const need=ids.filter(id=>!DB.cards[id].ai); if(need.length&&aiOn()) try{ await fillCards(need) }catch(e){ const m=aiFail(e); if(m) toast(m) } if(cur.hash==='#so-tu') soDraw?.() };
  acts(root,{seg:b=>{ f=b.dataset.v; max=30; draw() },open:b=>cardSheet(b.dataset.id),say:b=>talking?hush():say(b.dataset.t),moreup:()=>{ max+=30; draw() },
    add:b=>save([src[b.dataset.g]()[b.dataset.i]]),addall:b=>save(src[b.dataset.g]()),
    fillall:async()=>{ const ids=all().filter(c=>c.w&&!c.ai).slice(0,10).map(c=>c.id), p=fillCards(ids); draw(); try{ await p }catch(e){ const m=aiFail(e); if(m) toast(m) } if(cur.hash==='#so-tu') soDraw?.() },
    talk:()=>{ cur.words=wordsNow(6); location.hash='#chat-free' },
    askvi:async()=>{ busy='find'; err=''; only('#sf',finder()); try{ const r=await askNotes([{text:fq}]); r.forEach(x=>x.ai=1); found=[...r,...(found||[]).filter(x=>!r.some(y=>docw(y.w)===docw(x.w)))] }catch(e){ err=aiFail(e) } busy=''; only('#sf',finder()) }});
  root.oninput=e=>{ if(e.target.id==='tim'){ q=e.target.value; max=30; const k=khongDau(q.trim()); only('#sl',rows(all().filter(c=>loc(c,k)))) } };
  root.onsubmit=async e=>{ e.preventDefault(); const k=e.target.dataset.f; if(k==='pick'){ const t=$('#cd',root).value.trim(); if(!t) return toast('Gõ chuyện bạn muốn nói, tiếng Việt cũng được.'); busy='pick'; perr=''; pick=null; only('#sp',picks()); try{ pick=arr((await askJSON(pickPrompt(t)))?.items).map(x=>({...cleanNote(x),ai:1,src:t.slice(0,60)})).filter(x=>x.w).slice(0,6); if(!pick.length) throw {code:'invalid_json'} }catch(x){ perr=aiFail(x); pick=null } busy=''; return only('#sp',picks()) }
    fq=$('#tu',root).value.trim(); err=''; if(!fq) return toast('Gõ một từ, tiếng Anh hoặc tiếng Việt.'); const en=fq.replace(/[^\w' -]/g,'').trim(); if(!laViet(fq)&&(ipaOf(fq)||nghiaOf(fq)||(/\s/.test(fq)&&en.split(/\s+/).every(w=>ipaOf(w)||nghiaOf(w))&&!timVi(fq,1).length))){ found=null; only('#sf',''); return wordSheet(fq) }
    found=timVi(fq).map(x=>({w:cum1(x.w),m:x.vi})); only('#sf',finder()); if(!found.length&&aiOn()) $('[data-act=askvi]',root)?.click() };
  soDraw=draw; draw(); return {redraw:()=>{ if(!/^(tu|cd|tim)$/.test(document.activeElement?.id||'')) draw() }};
}};

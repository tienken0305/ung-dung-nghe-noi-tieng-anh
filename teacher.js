// Thầy: nhờ Claude chữa bài, trò chuyện, nhận xét. Không có Claude thì chép lời nhờ để hỏi ở claude.ai.
const AIERR = {rate_limited:'Bạn đã hỏi Claude khá nhiều trong lúc này. Nghỉ vài phút rồi bấm lại.',refused:'Thầy không trả lời được nội dung này. Thử viết lại cách khác.',invalid_json:'Câu trả lời bị lỗi giữa chừng. Bấm thử lại.',upstream_error:'Claude đang bận. Bấm thử lại sau ít phút.',session_expired:'Phiên đăng nhập Claude đã hết. Tải lại trang rồi thử lại.',aborted:''};
const aiOn = ()=>!!cap.sample;
// lúc trang vừa mở, Claude có thể đến chậm vài giây: đợi một chút rồi mới coi như không có
async function aiReady(){ for(let i=0;i<50&&!cap.ready;i++) await wait(200); return aiOn() }
function aiFail(e){ const c=e?.code||''; if(['not_granted','sampling_disabled','capability_disabled','capability_removed'].includes(c)){ cap.sample=null; tell('cap'); return 'Trang này chưa được phép hỏi Claude, nên phần chữa bài tự động đang tắt.' } if(e?.name==='AbortError') return ''; return AIERR[c]??'Chưa hỏi được thầy. Kiểm tra mạng rồi bấm lại.' }
const ask = (input,o={})=>cap.sample(input,{cache:false,...o});
const askJSON = (input,o={})=>cap.sample.json(input,{cache:false,...o});

const topMist = (n=5)=>docs('mist').filter(m=>!m.fixed).sort((a,b)=>(b.n||1)-(a.n||1)||(b.up||0)-(a.up||0)).slice(0,n);
const lastTest = ()=>docs('tests').sort((a,b)=>a.day<b.day?-1:1).at(-1);
function pupil(){ const t=lastTest(), m=topMist(5), th=themeOf(TODAY); return `The learner is one Vietnamese adult whose spoken English is around CEFR ${t?.lv||'A1-A2'}: simple everyday topics such as hobbies, habits and work. The learner wants to listen and speak more naturally during 2027. This month's theme: ${th.en}.${m.length?` Mistakes that keep coming back: ${m.map(x=>`"${x.from}" -> "${x.to}"`).join('; ')}.`:''}` }
const VI = 'Write every Vietnamese part in natural Vietnamese with full diacritics. Call yourself "thầy" and the learner "bạn". Never use "anh", "chị", "em" or "con" for the learner.';
const FIXTYPE = ['thì','động từ','số nhiều','mạo từ','giới từ','trật tự từ','chọn từ','đại từ','thiếu từ','chính tả','khác'];

const fixPrompt = (kind,topic,text)=>`You are a warm, precise one-to-one English teacher.
${pupil()}
${VI}

The learner ${kind==='say'?'SAID this out loud. It is a speech-to-text transcript, so ignore punctuation, capital letters and slips that are clearly transcription errors':'WROTE this'}.
Topic or question: ${topic}
Learner's text: """${String(text).slice(0,4000)}"""

Return only JSON in this shape:
{"better":"the same ideas in correct, simple, natural spoken English at level A2, about the same length","fixes":[{"from":"exact words from the learner","to":"the corrected words","why":"short reason in Vietnamese, at most 18 words","type":"one of: ${FIXTYPE.join(', ')}"}],"phrases":[{"en":"a short useful phrase for next time","vi":"nghĩa tiếng Việt"}],"praise":"one specific thing the learner did well, in Vietnamese, one sentence","next":"one small thing to try next time, in Vietnamese, one sentence"}
Rules: at most 4 fixes, most important first. Never invent a mistake; if the text is fine, "fixes" is []. At most 3 phrases. No emoji.`;
const str = (x,n=600)=>typeof x==='string'?x.slice(0,n):'';
function cleanFix(j){ const o=j&&typeof j==='object'?j:{}; return {better:str(o.better,3000),praise:str(o.praise),next:str(o.next),say:str(o.say,1200),
  fixes:(Array.isArray(o.fixes)?o.fixes:[]).map(f=>({from:str(f?.from,160),to:str(f?.to,160),why:str(f?.why,240),type:FIXTYPE.includes(f?.type)?f.type:'khác'})).filter(f=>f.from&&f.to&&clean(f.from.replace(/ /g,''))!==clean(f.to.replace(/ /g,''))).slice(0,6),
  phrases:(Array.isArray(o.phrases)?o.phrases:[]).map(p=>({en:str(p?.en,160),vi:str(p?.vi,160)})).filter(p=>p.en).slice(0,4)} }
const hid = s=>{ let h=5381; for(const c of s) h=((h*33)^c.codePointAt(0))>>>0; return h.toString(36) };
function keepMist(fixes,src){ for(const f of fixes) mut('mist','m-'+hid((f.from+'>'+f.to).toLowerCase()),m=>{ m.from=f.from; m.to=f.to; m.why=f.why; m.type=f.type; m.src=src; m.n=(m.n||0)+1; m.first??=TODAY; m.last=TODAY; m.box=0; m.due=dadd(TODAY,1); m.fixed=false }) }
function keepCard(en,vi,src){ mut('cards','x-'+hid(en.toLowerCase()),c=>{ c.en=en; c.vi=vi; c.src=src||''; c.box??=0; c.due??=dadd(TODAY,1); c.add??=TODAY }) }

// khung lời chữa của thầy
function fixHTML(j){ return `<div class="fix">${j.praise?`<p class="praise">${esc(j.praise)}</p>`:''}
  ${j.fixes.length?`<ul class="fx">${j.fixes.map(f=>`<li><p><s>${esc(f.from)}</s> ${ico('next')} <b lang="en">${esc(f.to)}</b></p><small>${esc(f.why)}</small></li>`).join('')}</ul>`:'<p class="tip">Không có lỗi nào đáng kể.</p>'}
  ${j.better?`<h3>Nói lại cho hay hơn</h3><div class="better" lang="en">${esc(j.better)}</div><button type="button" class="btn soft" data-say="${esc(j.better)}">${ico('play')}<span>Nghe</span></button>`:''}
  ${j.phrases.length?`<h3>Mẫu câu nên giữ</h3><ul class="phr">${j.phrases.map((p,i)=>`<li><span><b lang="en">${esc(p.en)}</b><small>${esc(p.vi)}</small></span><button type="button" class="btn soft sm" data-keep="${i}">${ico('plus')}<span>Lưu</span></button></li>`).join('')}</ul>`:''}
  ${j.next?`<p class="nextup"><b>Lần tới:</b> ${esc(j.next)}</p>`:''}</div>` }
function wireFix(el,j,src){ el.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.say) return talking?hush():say(b.dataset.say); if(b.dataset.keep){ const p=j.phrases[b.dataset.keep]; keepCard(p.en,p.vi,src); b.disabled=true; b.innerHTML=ico('check')+'<span>Đã lưu</span>' } }) }

// chữa một đoạn và hiện ra tại chỗ; trả về kết quả hoặc null
async function teach(el,{kind,topic,text,src}){
  const prompt=fixPrompt(kind,topic,text); if(!cap.ready) el.innerHTML='<p class="wait">Thầy đang mở sổ chữa bài…</p>'; if(!await aiReady()){ el.innerHTML=selfCheck(prompt); return null }
  el.innerHTML='<p class="wait">Thầy đang đọc bài của bạn…</p>';
  try{ const j=cleanFix(await askJSON(prompt)); keepMist(j.fixes,src); el.innerHTML=fixHTML(j); wireFix(el,j,src); return j }
  catch(e){ const m=aiFail(e); if(!aiOn()){ el.innerHTML=selfCheck(prompt); return null } el.innerHTML=`<p class="note">${esc(m)}</p><button type="button" class="btn soft" data-again>Thử lại</button>`; $('[data-again]',el).onclick=()=>teach(el,{kind,topic,text,src}); return null }
}
// không có Claude trên trang: tự soát năm lỗi người Việt hay mắc, hoặc chép lời nhờ
function selfCheck(prompt){ return `<div class="fix"><p class="tip">Bản này không có Claude ngay trên trang. Tự soát nhanh năm chỗ người Việt hay quên, rồi nhờ Claude chữa kỹ.</p><ul class="chk">${['Việc đã qua: động từ đã ở thì quá khứ chưa? (go, went)','He, she, it: động từ đã thêm s chưa? (she works)','Từ hai cái trở lên: danh từ đã thêm s chưa? (two friends)','Trước danh từ đếm được số ít: đã có a, an, the hoặc my chưa?','Câu nào cũng có chủ ngữ và động từ chưa? (I am tired, không phải I tired)'].map(x=>`<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join('')}</ul><button type="button" class="btn soft" data-copy="${esc(prompt)}">${ico('mark')}<span>Chép lời nhờ chữa bài</span></button> <a class="btn soft" href="https://claude.ai/new" target="_blank" rel="noopener"><span>Mở Claude rồi dán vào</span>${ico('out')}</a></div>` }

// ---- trò chuyện ----
const OPEN = {smalltalk:"Hi! I don't think we've met. I'm Sam. What's your name?",hobby:"Hey! I'm so happy it's the weekend. What do you like to do in your free time?",cafe:"Hi there! Welcome in. What can I get for you today?",work:"Hi, I'm Alex. It's my first day here. Can I sit with you?",interview:"Good morning! Thanks for coming in. Can you tell me a little about yourself?",hotel:"Good evening, and welcome! Do you have a booking with us?",doctor:"Hello, please sit down. What seems to be the problem today?",directions:"Hi, you look a little lost. Can I help you?",movie:"Hey! I watched a great movie last night. Do you watch a lot of movies?",free:"Hey, it's Sam! How's your day going?",shop:"Hello! Can I help you find something?",weekend:"Hey, happy Monday! So, what did you do this weekend?",neighbor:"Hi! I'm Nora. I just moved in next door. Have you lived here long?",debate:"Okay, quick question. Is it better to live in a big city or in the countryside?",plan:"Hey! We should do something fun this week. Which day is good for you?"};
const scene = id=>{ const s=SCENES.find(x=>x[0]===id)||SCENES[9]; return {id:s[0],vi:s[1],who:s[2],name:(s[2].match(/You are ([A-Z][a-z]+)/)||[])[1]||'',open:OPEN[s[0]]} };
const rolePrompt = s=>`Role-play a phone call for English speaking practice. ${s.who}
${pupil()}
How to talk: stay in character. Use short, natural spoken English at level A2: one or two sentences, then one easy question. Under 35 words. React to what the learner really said before asking. If a sentence has a mistake, do not correct it; use the right form naturally in your answer. If the meaning is unclear, ask kindly in simple words. The learner's lines are speech-to-text, so guess past odd words. If the learner speaks Vietnamese, say the idea in simple English and invite them to repeat it. No emoji, no stage directions, no lists, no quotation marks. Plain text only.
Your first line was: "${s.open}"`;
function roleTurns(s,log){ const L=log.slice(-14); while(L.length&&L[0].me===false) L.shift(); const t=[]; for(const x of L){ const role=x.me?'user':'assistant'; if(t.length&&t.at(-1).role===role) t.at(-1).content+='\n'+x.t; else t.push({role,content:x.t}) } if(t.length) t[0].content=rolePrompt(s)+'\n\nThe learner now says: '+t[0].content; return t }
const reportPrompt = (s,log)=>`You are a one-to-one English teacher. The learner just finished a phone call practice: ${s.vi}. Lines marked LEARNER are speech-to-text, so ignore punctuation, capital letters and clear transcription slips.
${pupil()}
${VI}
${log.map(x=>(x.me?'LEARNER: ':'PARTNER: ')+x.t).join('\n').slice(0,9000)}

Return only JSON:
{"praise":"one specific thing the learner did well in this call, in Vietnamese","fixes":[{"from":"exact learner words","to":"corrected words","why":"short reason in Vietnamese, at most 18 words","type":"one of: ${FIXTYPE.join(', ')}"}],"better":"the learner's best longer answer from this call, rewritten in natural A2 spoken English","phrases":[{"en":"a phrase that would have helped in this call","vi":"nghĩa"}],"next":"one small thing to try in the next call, in Vietnamese"}
At most 5 fixes, most important first; never invent mistakes. At most 4 phrases. No emoji.`;
const hintPrompt = (s,log)=>`A Vietnamese beginner (A2) is stuck in this phone call: ${s.who}\n${log.slice(-6).map(x=>(x.me?'LEARNER: ':'PARTNER: ')+x.t).join('\n')}\nGive two short, natural answers the learner could say next (under 12 words each). Return only JSON: {"hints":[{"en":"...","vi":"nghĩa tiếng Việt"}]}`;

const askPrompt = ()=>`Bạn là thầy giáo tiếng Anh kèm riêng một người Việt trưởng thành trong ứng dụng "Mở miệng". ${pupil()}
Trả lời bằng tiếng Việt có dấu, xưng "thầy", gọi người học là "bạn" (không dùng anh, chị, em). Ngắn, rõ, đi thẳng vào câu hỏi; ví dụ tiếng Anh ở mức A2 kèm nghĩa. Khi có lỗi thì sửa thẳng. Khi hỏi cách nói, cho 2–3 câu dùng được ngay và nhắc đọc to. Không dùng emoji. Không bịa đường dẫn video hay trang web.
Số liệu thật của người học: ${facts()}`;
function facts(){ const s=streakOf(DB.days), t=lastTest(), d=allPts('dict').slice(-6), r=allPts('react').slice(-10); return `đã học ${s.n} ngày, tổng ${num1(total(dayMin)/60)} giờ, nói khoảng ${vnum(total(d=>d.w||0))} từ; chép chính tả gần đây ${d.length?Math.round(avg(d))+'%':'chưa có'}; phản xạ gần đây ${r.length?num1(avg(r))+' giây':'chưa có'}${t?`; lần đo gần nhất ${t.day}: nghe ${t.nghe}, nói ${t.noi}, đọc ${t.doc}, viết ${t.viet} trên 100`:''}` }
const okVid = u=>/^https:\/\/((www|m)\.)?(youtube\.com\/(watch\?|shorts\/)|youtu\.be\/|tiktok\.com\/@|vm\.tiktok\.com\/|facebook\.com\/(watch|reel|[^/]+\/videos)|fb\.watch\/)/i.test(u);

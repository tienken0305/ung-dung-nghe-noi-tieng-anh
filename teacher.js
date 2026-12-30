// Thầy: nhờ Claude chữa bài, trò chuyện, nhận xét. Không có Claude thì chép lời nhờ để hỏi ở claude.ai.
const AIERR = {rate_limited:'Bạn đã hỏi Claude khá nhiều trong lúc này. Nghỉ vài phút rồi bấm lại.',refused:'Thầy không trả lời được nội dung này. Thử viết lại cách khác.',invalid_json:'Câu trả lời bị lỗi giữa chừng. Bấm thử lại.',key_bad:'Claude từ chối khoá này. Vào Cài đặt, mục Nối với Claude, dán lại khoá.',key_money:'Tài khoản Claude API đã hết tiền hoặc chạm mức chi đã đặt. Nạp thêm ở platform.claude.com rồi thử lại.',key_denied:'Khoá này chưa được phép dùng bản Claude đang chọn. Chọn bản khác trong Cài đặt.',model_gone:'Khoá này không dùng được bản Claude nào đang có.',offline:'Không nối được tới Claude. Kiểm tra mạng rồi bấm lại.',sdk:'Trình duyệt này không chạy được phần nối với Claude. Hãy cập nhật trình duyệt.',upstream_error:'Claude đang bận. Bấm thử lại sau ít phút.',session_expired:'Phiên đăng nhập Claude đã hết. Tải lại trang rồi thử lại.',aborted:''};
const aiOn = ()=>!!cap.sample;
// lúc trang vừa mở, Claude có thể đến chậm vài giây: đợi một chút rồi mới coi như không có
async function aiReady(){ for(let i=0;i<50&&!cap.ready;i++) await wait(200); return aiOn() }
function aiFail(e){ const c=e?.code||''; if(['not_granted','sampling_disabled','capability_disabled','capability_removed'].includes(c)){ cap.sample=null; tell('cap'); return 'Trang này chưa được phép hỏi Claude, nên phần chữa bài tự động đang tắt.' } if(e?.name==='AbortError') return ''; if(e?.gem) return thayLoi(e); return AIERR[c]??(c==='key_400'?/credit|billing|balance/i.test(e.message)?AIERR.key_money:`Claude báo lỗi: “${String(e.message).slice(0,200).replace(/\.$/,'')}”.`:'Chưa hỏi được thầy. Kiểm tra mạng rồi bấm lại.') }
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

// màn hình điện thoại ngắn, lời chữa lại nằm dưới nút bấm: cuộn tới cho thấy ngay
const cuonToi = el=>{ const y=el.getBoundingClientRect().top, h=innerHeight; if(y>h*.4||y<0) scrollBy({top:y-h*.14,behavior:still?'auto':'smooth'}) };
// chữa một đoạn và hiện ra tại chỗ; trả về kết quả hoặc null
async function teach(el,{kind,topic,text,src}){
  const prompt=fixPrompt(kind,topic,text); if(!cap.ready) el.innerHTML='<p class="wait">Thầy đang mở sổ chữa bài…</p>'; const tu=()=>tuSoat(el,prompt,()=>teach(el,{kind,topic,text,src})); if(!await aiReady()){ tu(); return null }
  el.innerHTML='<p class="wait">Thầy đang đọc bài của bạn…</p>'; cuonToi(el);
  try{ const j=cleanFix(await askJSON(prompt)); keepMist(j.fixes,src); el.innerHTML=fixHTML(j); wireFix(el,j,src); cuonToi(el); return j }
  catch(e){ const m=aiFail(e); if(!aiOn()){ tu(); return null } el.innerHTML=`<p class="note">${esc(m)}</p><button type="button" class="btn soft" data-again>Thử lại</button>`; $('[data-again]',el).onclick=()=>teach(el,{kind,topic,text,src}); return null }
}
// không có thầy AI trên trang: tự soát năm lỗi người Việt hay mắc, hoặc chép lời nhờ. Bật thầy miễn phí ngay tại đây thì chữa luôn bài đang mở (lai)
function tuSoat(el,prompt,lai){ el.innerHTML=selfCheck(prompt); const b=$('[data-gembat]',el); if(b&&lai) b.onclick=()=>gemMo(lai) }
function selfCheck(prompt){ return `<div class="fix"><p class="tip">${SOLO?'Thầy AI đang tắt trên máy này nên chưa chữa được ngay. Bật miễn phí ở nút dưới, hoặc tự':'Claude chưa được bật cho trang này. Tự'} soát nhanh năm chỗ người Việt hay quên.</p><ul class="chk">${['Việc đã qua: động từ đã ở thì quá khứ chưa? (go, went)','He, she, it: động từ đã thêm s chưa? (she works)','Từ hai cái trở lên: danh từ đã thêm s chưa? (two friends)','Trước danh từ đếm được số ít: đã có a, an, the hoặc my chưa?','Câu nào cũng có chủ ngữ và động từ chưa? (I am tired, không phải I tired)'].map(x=>`<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join('')}</ul><div class="btns">${SOLO?nutBat('Bật thầy miễn phí'):''}<button type="button" class="btn soft" data-copy="${esc(prompt)}">${ico('list')}<span>Chép lời nhờ chữa bài</span></button><a class="btn soft" href="https://claude.ai/new" target="_blank" rel="noopener"><span>Mở Claude rồi dán vào</span>${ico('out')}</a></div></div>` }

// ---- trò chuyện ----
const scene = id=>{ const s=SCENES.find(x=>x[0]===id)||SCENES.find(x=>x[0]==='free'), l=PLAYS[s[0]][0]; return {id:s[0],vi:s[1],who:s[0]==='free'&&tenThay()==='Bara'?s[2].replace('You are Claude,',"You are Bara, the app's friendly capybara and"):s[2],name:person(s[0]).n,open:l[0],openvi:l[1]} };
// Claude trả lời kèm luôn nghĩa tiếng Việt, câu sửa và hai câu gợi ý, nên bấm Dịch hay Gợi ý là có ngay, không phải hỏi thêm lần nữa
const mucNoi = ()=>/^B/.test(lastTest()?.lv||'')?['A2 to B1','one to three short sentences','Under 45 words']:['A2','one or two short sentences','Under 35 words'];
const DONGSUA = "###FIX the learner's last message rewritten as correct, natural, simple English || the reason in Vietnamese, at most 14 words. Write only OK here when the message has no real grammar or word-choice mistake. Ignore punctuation, capital letters and speech-to-text slips. When the message is in Vietnamese, write the English sentence the learner can say || một lời nhắc ngắn bằng tiếng Việt.";
const DONGTRY = '###TRY a short answer the learner could really give to that line, first person, 4 to 10 words = nghĩa tiếng Việt | a different one = nghĩa tiếng Việt. When the learner was stuck, the first one is the English sentence just given.';
const rolePrompt = (s,bare)=>{ const thay=s.id==='free', [lv,cau,dai]=mucNoi(); return `${thay?'':'Role-play for English speaking practice. '}${s.who}
${pupil()}${s.before?'\n'+s.before:''}
${thay?ngayPrompt()+nhoPrompt()+topicPrompt(s.topic):''}${wordsPrompt(s)}
How to talk
- ${thay?'Be yourself: warm, curious, a little playful. You are an AI: say so if asked, and never claim a body, a family or a past of your own.':'Stay in character.'}
- Natural spoken English at level ${lv}: ${cau}, then at most one easy question. ${dai}.
- First show that you understood: react to what the learner really said. Then go one step deeper into that same thing: why, how, with whom, what happened next, how it felt, what if. Never jump to an unrelated question. After about four turns on one thing, move to something close to it.
- The learner should speak more than you. When an answer is under five words, help it grow: offer two choices, or start a sentence for the learner to finish.
- About every fifth turn, ask nothing: say one short thing and invite the learner to ask you something.
- If a sentence has a mistake, do not lecture: use the right form naturally in your answer. The learner's lines are usually speech-to-text, so guess past odd words. If a line makes no sense at all, say what you think you heard and ask kindly.
- If a message is in Vietnamese, or asks how to say something, the learner is stuck: give the simple English sentence for it, just as the learner would say it, then invite the learner to say it.
- Plain text only: no emoji, no stage directions, no lists, no quotation marks.
${bare?`After each reply, add one short line in Vietnamese that corrects my most important mistake, if there is one. I am the learner. Start now with one easy question.`:`Your first line was: "${s.open}"

After your spoken reply, always add these three lines, exactly in this format:
###VI your reply in natural Vietnamese with full diacritics
${DONGSUA}
${DONGTRY.replace('that line','your last line').replace('just given','you just gave')}`}` };
function readReply(full){
  const [en,...rest]=String(full).split(/\n?\s*###\s*/), bare=t=>t.replace(/[*_#`]/g,'').replace(/\s+/g,' ').trim(), r={t:bare(en).slice(0,900),vi:'',fix:null,ok:false,tips:[]};
  for(const x of rest){ const m=x.match(/^(VI|FIX|TRY)\b[:\s]*([\s\S]*)$/i); if(!m) continue; const v=bare(m[2]), k=m[1].toUpperCase();
    if(k==='VI') r.vi=v.slice(0,900); else if(k==='FIX'){ const [b,w='']=v.split('||').map(y=>y.trim().replace(/^["“]|["”]$/g,'')); /^ok\b\W*$/i.test(b)||!b?r.ok=!!b:r.fix={b:b.slice(0,400),w:w.slice(0,240)} } else r.tips=v.split('|').map(y=>{ const [e,...n]=y.split('='); return {en:e.trim().replace(/^["“\-\d. ]+|["”]$/g,''),vi:n.join('=').trim()} }).filter(y=>y.en).slice(0,2) } return r;
}
function roleTurns(s,log){ const L=log.slice(-24); while(L.length&&!L[0].me) L.shift(); const t=[]; for(const x of L){ const role=x.me?'user':'assistant'; if(t.length&&t.at(-1).role===role) t.at(-1).content+='\n'+x.t; else t.push({role,content:x.t}) } if(t.length){ t[0].content=rolePrompt(s)+'\n\nThe learner now says: '+t[0].content; if(t.length>1) t.at(-1).content+='\n\n(Answer as before: your short spoken reply, then the ###VI, ###FIX and ###TRY lines.)' } return t }
// cuối cuộc: chữa lỗi, và nếu là cuộc nói với thầy thì viết sẵn lời mở đầu lần sau cùng những điều đáng nhớ về bạn
const reportPrompt = (s,log)=>`You are a one-to-one English teacher. The learner just finished a conversation practice: ${s.vi}. Lines marked LEARNER are speech-to-text, so ignore punctuation, capital letters and clear transcription slips. A LEARNER line in Vietnamese means the learner was stuck and asked for help; never list it as a mistake.
${pupil()}
${VI}
${log.map(x=>(x.me?'LEARNER: ':'PARTNER: ')+x.t).join('\n').slice(0,9000)}

Return only JSON:
{"praise":"one specific thing the learner did well in this conversation, in Vietnamese","fixes":[{"from":"exact learner words","to":"corrected words","why":"short reason in Vietnamese, at most 18 words","type":"one of: ${FIXTYPE.join(', ')}"}],"better":"the learner's best longer answer from this conversation, rewritten in natural A2 spoken English","phrases":[{"en":"a phrase that would have helped in this conversation","vi":"nghĩa"}],"next":"one small thing to try in the next conversation, in Vietnamese"${s.id==='free'?`,"hello":{"en":"your first line next time: a short warm greeting, then one easy question about something the learner told you today, level A2, under 24 words","vi":"nghĩa, xưng thầy, gọi bạn","a":[{"en":"a short answer the learner could give","vi":"nghĩa"},{"en":"a different short answer","vi":"nghĩa"}]},"facts":[{"en":"one lasting fact about the learner that was said today, starting with The learner","vi":"nghĩa, bắt đầu bằng Bạn"}]`:''}}
At most 5 fixes, most important first; never invent mistakes. At most 4 phrases. No emoji.${s.id==='free'?` At most 3 facts, such as name, family, job, home, plans, likes: only what the learner clearly said, nothing about health, money, religion or politics, and nothing already known; [] if there is none.${nhoL().length?` Already known: ${nhoL().map(x=>x.en).join(' ')}`:''}`:''}`;

const askPrompt = ()=>`Bạn là thầy giáo tiếng Anh kèm riêng một người Việt trưởng thành trong ứng dụng "Fluentia". ${pupil()}
Trả lời bằng tiếng Việt có dấu, xưng "thầy", gọi người học là "bạn" (không dùng anh, chị, em). Ngắn, rõ, đi thẳng vào câu hỏi; ví dụ tiếng Anh ở mức A2 kèm nghĩa. Khi có lỗi thì sửa thẳng. Khi hỏi cách nói, cho 2–3 câu dùng được ngay và nhắc đọc to. Không dùng emoji. Không bịa đường dẫn video hay trang web.
Số liệu thật của người học: ${facts()}`;
function facts(){ const s=streakOf(DB.days), t=lastTest(), d=allPts('dict').slice(-6), r=allPts('react').slice(-10), b=allPts('bong').slice(-6), px=Object.values(pxSo().c||{}).filter(pxTu).length; const W=wordCards(); return `đã học ${s.n} ngày, tổng ${num1(total(dayMin)/60)} giờ, nói khoảng ${vnum(total(d=>d.w||0))} từ; chép chính tả gần đây ${d.length?Math.round(avg(d))+'%':'chưa có'}; bài nói từng ngày đã học ${bnDem()} trên 365; Shadowing gần đây ${b.length?`giống người bản xứ ${Math.round(avg(b))}%`:'chưa có'}; phản xạ gần đây ${r.length?num1(avg(r))+' giây':'chưa có'}${px?`, ${px} câu đã tự bật ra`:''}${taiYeu().length?`; tai còn yếu ở: ${taiYeu().map(x=>`${x.t.toLowerCase()} (${x.p}% đúng)`).join(', ')}`:''}${W.length?`; sổ từ vựng có ${W.length} từ, ${W.filter(wordDone).length} từ đã nhớ chắc`:''}${t?`; lần đo gần nhất ${t.day}: nghe ${t.nghe}, nói ${t.noi}, đọc ${t.doc}, viết ${t.viet} trên 100`:''}` }
const okVid = u=>/^https:\/\/((www|m)\.)?(youtube\.com\/(watch\?|shorts\/)|youtu\.be\/|tiktok\.com\/@|vm\.tiktok\.com\/|facebook\.com\/(watch|reel|[^/]+\/videos)|fb\.watch\/)/i.test(u);

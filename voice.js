// Giọng đọc, micro, máy ghi âm và khung "nói theo câu mẫu".
const UA = navigator.userAgent, isIOS = /iPad|iPhone|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1), isAndroid = /Android/i.test(UA), isPhone = isIOS||isAndroid;
const inApp = (UA.match(/Zalo|FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|Line\//i)||[''])[0];
const CLAPP = !SOLO&&(isIOS?!/Safari\//.test(UA):/; wv\)/.test(UA)); // trong ứng dụng Claude trên điện thoại: trang không được dùng micro
const SR = window.SpeechRecognition||window.webkitSpeechRecognition, hasTape = !!(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder);
const cap = {}; // công cụ của Claude trên trang này: sample, tts, dict, dl

// ---- giọng đọc ----
let talking=false, sayN=0, ttsRun=false, ttsOff=!!ls.get('ttsoff',0), nowSay=null, webVoices=[];
const loadVoices = ()=>{ try{ webVoices=(speechSynthesis.getVoices()||[]).filter(v=>/^en/i.test(v.lang)) }catch{} };
if(window.speechSynthesis){ loadVoices(); speechSynthesis.addEventListener?.('voiceschanged',()=>{ loadVoices(); tell('voices') }) }
const ODD = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Wobble|Fred|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Zarvox|Junior|Kathy|Ralph|Eddy|Flo\b|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/i;
const rankVoice = v=>(/natural|neural|premium|enhanced|online/i.test(v.name)?6:0)+(/google/i.test(v.name)?4:0)+(/samantha|ava|allison|daniel|serena|kate|aria|jenny|guy|sonia|ryan|libby/i.test(v.name)?3:0)+(v.default?1:0);
const goodVoices = acc=>webVoices.filter(v=>(acc==='uk'?/en[-_]GB/i:/en[-_]US/i).test(v.lang)&&!ODD.test(v.name)).sort((a,b)=>rankVoice(b)-rankVoice(a));
// tên các giọng Claude cho trang dùng, hỏi lại mỗi lần mở: Claude mở thêm giọng nào thì tự có ở đây
let CLAUDEV = ['buttery','airy','glassy','rounded']; const voName = v=>v[0].toUpperCase()+v.slice(1);
// Safari và điện thoại: Claude tự vẽ nút loa, phải bấm nút đó thì giọng Claude mới phát. slot: phòng trò chuyện đang chừa chỗ cho nút, drawn: máy này có nút, on: đang bật
const snd = {slot:false,drawn:false,on:false}, sndOff = ()=>snd.slot&&snd.drawn&&!snd.on;
const AZV = {us:{w:['en-US-AvaNeural','en-US-EmmaNeural'],m:['en-US-AndrewNeural','en-US-BrianNeural']},uk:{w:['en-GB-SoniaNeural','en-GB-LibbyNeural'],m:['en-GB-RyanNeural','en-GB-ThomasNeural']}};
const FEMV = /female|google us english|samantha|\bava\b|allison|susan|zoe|nicky|joelle|noelle|karen|moira|tessa|serena|\bkate\b|martha|stephanie|fiona|\baria\b|jenny|michelle|\bemma\b|sonia|libby|maisie|\bana\b|zira|hazel/i, MALV = /\bmale\b|daniel|aaron|\bevan\b|nathan|\btom\b|\balex\b|arthur|oliver|\bguy\b|davis|andrew|brian|\bryan\b|thomas|christopher|\beric\b|roger|steffan|david|mark|george/i;
const sexOf = v=>FEMV.test(v.name)?'w':MALV.test(v.name)?'m':'';
const azVoice = ()=>SOLO&&azure.on();
// đang trò chuyện thật thì cả cuộc dùng một giọng, không xen bản thu sẵn
const liveVoice = pid=>(cap.tts&&!ttsOff)||azVoice()||!!ls.get('pv',{})[pid];
// Chọn giọng cho câu không có bản thu sẵn. o.v: vai (w… nữ, m… nam), o.pid: người trò chuyện, nhớ giọng bạn đã đổi cho người đó.
function speaker(o={}){
  const c=conf('voice'), acc=conf('accent'), cl=cap.tts&&!ttsOff, g=(o.v||'')[0], mine=o.pid?ls.get('pv',{})[o.pid]||'':'';
  for(const id of [mine,o.v?'':c]){ if(id.startsWith('b:')){ const v=webVoices.find(x=>x.voiceURI===id.slice(2)); if(v) return {web:v} } if(id.startsWith('c:')&&cl) return {claude:id.slice(2)}; if(id.startsWith('a:')&&azVoice()) return {az:id.slice(2)} }
  if(cl&&!c.startsWith('b:')) return {claude:!o.v||o.pid==='free'?'':g==='m'?'rounded':'airy'}; // Claude nói bằng chính giọng bạn đang dùng trong Claude
  if(azVoice()&&!c.startsWith('b:')) return {az:AZV[acc][g==='m'?'m':'w'][0]};
  const L=goodVoices(acc); return L.length?{web:(g&&L.find(v=>sexOf(v)===g))||L[0]}:window.speechSynthesis?{web:null}:null;
}
function hush(){ sayN++; const was=talking; talking=false; nowSay=null; clips.stop(); try{ window.speechSynthesis?.cancel() }catch{} if(ttsRun){ ttsRun=false; try{ cap.tts.stop() }catch{} } lipStop(); if(was) tell('talk') }
// Đọc một câu, ưu tiên giọng thu sẵn. o: {rate, v vai, pack gói của bài, pid người trò chuyện, real nói như thật}. Trả về true nếu đọc hết.
async function say(text,o={}){
  hush(); if(ear.cur) ear.cur.cancel(); const n=sayN, rate=clamp((o.rate||1)*conf('rate'),.55,1.4), alive=()=>n===sayN; talking=true; nowSay={text,rate}; tell('talk'); let ok=null;
  const cl={pack:o.pack,rate:Math.max(.6,rate),alive,onGo:ms=>{ if(alive()) lipSync(text,lipMs(text)/Math.max(300,ms-140),true) }};
  if(o.real) ok=await clips.say('~'+text,{...cl,only:'us'}); // bản nói như thật, nối âm và nuốt âm: chỉ thu giọng Mỹ
  if(ok===null&&alive()&&(conf('voice')==='auto'||/^[vm]\d/.test(o.pack||''))&&!(o.live&&liveVoice(o.pid))) ok=await clips.say(text,cl); // bản thu nói theo nhịp trò chuyện tự nhiên, nghe chậm thì trình duyệt hãm lại mà giữ nguyên cao độ
  if(ok===null&&alive()&&conf('voice')==='auto'&&!azVoice()&&!(o.pid&&ls.get('pv',{})[o.pid])&&goiThat.duoc()) ok=await goiThat.doc(text,{v:o.v,rate:Math.max(.6,rate),alive});
  if(ok===null&&alive()){ const sp=speaker(o); if(!sp){ toast('Máy này chưa có giọng đọc tiếng Anh.'); ok=false } else ok='claude' in sp?await sayClaude(text,rate,sp.claude,n):sp.az?await sayAzure(text,rate,sp.az,n):await sayWeb(text,rate,sp.web,n) }
  if(alive()){ talking=false; nowSay=null; lipStop(); tell('talk'); return !!ok } return false;
}
const webFor = o=>{ const L=goodVoices(conf('accent')); return L.find(v=>o&&sexOf(v)===o)||L[0]||null };
async function sayClaude(text,rate,voice,n){
  if(sndOff()){ tell('sound'); return false }
  try{ ttsRun=true; await cap.tts.speak(text.slice(0,1990),{rate:clamp(rate,.7,1.5),language:'en',...(voice?{voice}:{})}); ttsRun=false; return true }
  catch(e){ if(n!==sayN) return false; ttsRun=false;
    if(e?.code==='stopped') return false;
    if(e?.code==='not_granted'){ ttsOff=true; ls.set('ttsoff',1); tell('voices'); toast('Giọng Claude đang tắt cho trang này. Chọn giọng khác trong Cài đặt.'); return false }
    return sayWeb(text,rate,webFor(''),n) }
}
async function sayAzure(text,rate,name,n){
  try{ const u=await azureVoice(text,name,rate); if(n!==sayN) return false; const r=await clips.run(u,1,ms=>{ if(n===sayN) lipSync(text,lipMs(text)/Math.max(300,ms-140),true) }); URL.revokeObjectURL(u); if(r!==null) return r }catch{} if(n!==sayN) return false; return sayWeb(text,rate,webFor(/Andrew|Brian|Ryan|Thomas/.test(name)?'m':'w'),n);
}
function sayWeb(text,rate,v,n){ return new Promise(ok=>{
  const S=window.speechSynthesis; if(!S) return ok(false); const parts=(text.match(/[^.!?…]+[.!?…]*["”’']?\s*/g)||[text]).map(x=>x.trim()).filter(Boolean); let i=0, guard=0;
  const next=()=>{ clearTimeout(guard); if(n!==sayN) return ok(false); if(i>=parts.length) return ok(true); const p=parts[i++], u=new SpeechSynthesisUtterance(p); u.lang=v?.lang||(conf('accent')==='uk'?'en-GB':'en-US'); if(v) u.voice=v; u.rate=rate; let went=false; const go=()=>{ if(!went){ went=true; next() } }; u.onstart=()=>{ if(n===sayN) lipSync(p,rate) }; u.onend=go; u.onerror=go; S.speak(u); try{ S.resume() }catch{} guard=setTimeout(go,3500+p.length*140/rate) };
  S.speaking||S.pending?(S.cancel(),setTimeout(next,70)):next();
}) }
async function playUrl(url,rate=1){ hush(); const n=sayN; talking=true; tell('talk'); const r=await clips.run(url,rate); if(n===sayN){ talking=false; tell('talk') } return !!r }

// nút vừa bấm để nghe thì nhấp nháy trong lúc lấy tiếng và lúc đang đọc, để biết máy đã nhận
{ let nut=null, bam=null, luc=0; addEventListener('click',e=>{ bam=e.target.closest?.('button'); luc=performance.now() },true); hearBus('talk',()=>{ nut?.classList.remove('dangdoc'); nut=talking&&bam?.isConnected&&performance.now()-luc<400?bam:null; nut?.classList.add('dangdoc') }) }

// ---- micro: đổi lời nói thành chữ ----
const ear = {cur:null}, earBad = {web:ls.get('webbad',0)>=3,claude:false}; let dictHook=null;
// gem: Google Gemini nghe giúp. Dùng trên iPhone và ở trình duyệt không tự nghe được, sau khi bạn đã đồng ý (tainghe.js)
function earKind(){ const c=conf('ear'), w=!!SR&&!earBad.web, k=!!cap.dict&&!earBad.claude; if(c==='type') return 'type'; if(c==='claude'&&k) return 'claude'; if(c==='web'&&w) return 'web'; if((isIOS||!w)&&taiGem.duoc()) return 'gem'; return w?'web':k?'claude':'type' }
const earFor = lang=>{ const k=earKind(); return lang&&k!=='gem'&&SR&&!earBad.web?'web':k }; // nghe tiếng khác tiếng Anh
const EARMSG = {
  denied:()=>ear.kieu==='gem'?`Micro đang bị chặn. Bấm micro lần nữa rồi chọn Cho phép.${isIOS?' Không thấy hỏi thì đóng hẳn app rồi mở lại.':''}`:CLAPP?'Trong ứng dụng Claude, trang này không được dùng micro. Bạn vẫn nói được bằng micro của bàn phím, hoặc mở trang bằng trình duyệt.':inApp?`Bạn đang mở trang trong ứng dụng khác (${inApp}). Bấm dấu ba chấm, chọn mở bằng ${isIOS?'Safari':'Chrome'} để dùng micro.`:isIOS&&PINNED?'Micro chưa dùng được. Nếu bạn vừa bấm Cho phép, bấm micro lần nữa. Vẫn không được thì iPhone này chưa cho app ghim nhận giọng nói: hãy cập nhật iOS, hoặc mở trang bằng Safari để chấm từng từ. Ghi âm rồi nghe lại vẫn dùng được ở đây.':isIOS?'Micro chưa dùng được. Nếu bạn vừa bấm Cho phép, bấm micro lần nữa. Nếu vẫn không được: mở trang bằng Safari, rồi vào Cài đặt iPhone, Cài đặt chung, Bàn phím, bật Đọc chính tả.':'Micro chưa dùng được. Nếu bạn vừa bấm Cho phép, bấm micro lần nữa. Nếu vẫn không được: mở trang bằng Chrome, bấm biểu tượng bên trái thanh địa chỉ và cho phép Micro.',
  nomic:()=>'Không tìm thấy micro. Cắm tai nghe có mic hoặc kiểm tra máy có đang gọi điện không.', network:()=>'Nhận giọng nói cần mạng. Kiểm tra mạng rồi bấm lại.', 'no-speech':()=>ear.diec>1?'Thầy chưa nghe thấy gì. Nếu bạn đã nói to rồi thì đây là lỗi của iPhone: đóng hẳn app rồi mở lại. Hoặc vào Cài đặt, mục Micro, nhờ Google nghe giúp.':'Thầy chưa nghe thấy gì. Đưa máy gần miệng hơn, nói to hơn một chút.', lang:()=>'Trình duyệt này không nhận tiếng Anh. Hãy dùng Chrome hoặc Safari.', dismissed:()=>'Bấm micro lần nữa khi bạn sẵn sàng.', fail:()=>ear.vi||'Micro bị ngắt giữa chừng. Bấm lại lần nữa.' };
const glue = (a,b)=>{ a=a.trim(); b=b.trim(); if(!a) return b; if(!b) return a; const A=a.toLowerCase(), B=b.toLowerCase(); if(B.startsWith(A)) return b; if(A.endsWith(B)&&B.split(' ').length>2) return a; return a+' '+b };
// Phải gọi ngay trong cú bấm (Safari đòi như vậy). o: {ref, line, wait, quiet, max, onText, onStart, onStop đang chép nốt, onLevel độ to, lang nghe tiếng khác, auto máy tự bật chứ không phải bạn bấm}
// Trả về {text, code, first lúc mở miệng, ms, kind, blob tiếng bạn vừa nói nếu có}
function hear(o={}){
  if(!o.auto&&taiGem.hoi()) return taiGem.hoiNghe(o); ear.cur?.cancel(); hush(); const kind=earFor(o.lang), t0=performance.now(), goc=document.documentElement; ear.kieu=kind; ear.vi=''; let text='', first=0, awake=false, over=false, tq=0, tm=0, stopping=false, fin; const S={kind,on:true,done:new Promise(r=>fin=r)};
  const end=(code,x={})=>{ if(over) return; over=true; delete goc.dataset.chep; if(kind==='web'&&isIOS&&PINNED&&!awake&&(code==='fail'||code==='no-speech')) code='denied'; // iOS cũ: bộ nhận giọng trong app ghim không chạy mà cũng không báo lỗi
    clearTimeout(tq); clearTimeout(tm); if(ear.cur===S) ear.cur=null; S.on=false; lipStop(); const t=text.trim(); if(t&&kind==='web') ls.set('webbad',null); if(t) ear.diec=0; else if(kind==='web'&&isIOS&&awake&&!first&&code==='no-speech') ear.diec=(ear.diec||0)+1;
    fin({text:code==='cancel'?'':t,code:code==='cancel'?'cancel':t?'ok':code||'no-speech',first,ms:x.ms||performance.now()-t0,kind,blob:x.blob||null}); tell('ear'); if(ear.diec===2&&taiGem.hop()&&!gem.on()&&!ear.xin){ ear.xin=1; setTimeout(()=>{ if(!$('#sheet').open) taiGem.xin() },400) } };
  const still0=ms=>{ clearTimeout(tq); tq=setTimeout(()=>text.trim()?S.stop():end('no-speech'),ms) };
  const begin=()=>{ if(!first){ first=performance.now()-t0; o.onStart?.(first) } };
  const got=t=>{ if(over||t===text) return; const add=t.toLowerCase().startsWith(text.toLowerCase())?t.slice(text.length):t.split(' ').slice(-2).join(' '); text=t; if(t.trim()) begin(); if(kind!=='gem') lipSync(add,1.3); o.onText?.(t); if(kind==='gem') return; still0(o.quiet||2600); if(o.line&&o.ref&&matchWords(o.ref,t).pct===100) still0(650) };
  S.cancel=()=>{ end('cancel'); S.kill?.() }; ear.cur=S; tell('ear'); if(kind==='type'){ end('type'); return S }
  // trên claude.ai lần đầu còn hỏi xin phép: chờ lâu hơn, micro mở rồi mới tính giờ im lặng
  const cho=kind==='web'&&!SOLO&&!o.auto&&!ls.get('srok',0), mo=()=>{ if(awake) return; awake=true; if(cho&&!over&&!first){ ls.set('srok',1); still0(o.wait||9000) } };
  if(kind!=='gem') still0(cho?70000:o.wait||9000); tm=setTimeout(()=>S.stop(),(o.max||90000)+(cho?60000:0)); const lang=o.lang||(conf('accent')==='uk'?'en-GB':'en-US');
  if(kind==='web'){
    let r, kept='', live='', err='', begun=0, quick=0;
    const spin=()=>{ err=''; r=new SR(); r.lang=lang; r.interimResults=true; r.continuous=!isPhone; r.maxAlternatives=1; begun=performance.now();
      r.onaudiostart=mo;
      r.onspeechstart=()=>{ mo(); if(!over) begin() };
      r.onresult=e=>{ mo(); let f='',t=''; for(let i=0;i<e.results.length;i++){ const x=e.results[i], w=x[0]?.transcript||''; if(x.isFinal) f=glue(f,w); else t=glue(t,w) } live=t?glue(f,t):f; got(glue(kept,live)) };
      r.onerror=e=>{ err=e.error; if(o.auto&&(err==='not-allowed'||err==='service-not-allowed'||err==='aborted'&&!awake)) return end('auto'); if(err==='not-allowed'||err==='service-not-allowed'){ earBad.web=!!cap.dict; ls.set('webbad',ls.get('webbad',0)+1); end('denied') } else if(err==='audio-capture') end('nomic'); else if(err==='network') end('network'); else if(err==='language-not-supported') end('lang') };
      r.onend=()=>{ if(over) return; kept=glue(kept,live); live=''; if(stopping) return end('no-speech');
        const q=performance.now()-begun<600; if(q&&++quick>4) return end('fail');
        if(o.line&&kept&&(!o.ref||wordsOf(kept).length>=wordsOf(o.ref).length*.7)) return end();
        setTimeout(()=>{ if(!over&&!stopping) try{ spin() }catch{ end('fail') } },q?380:140) };
      try{ r.start() }catch{ end('fail') } };
    S.stop=()=>{ if(over||stopping) return; stopping=true; try{ r.stop() }catch{} setTimeout(()=>end('no-speech'),1500) }; S.kill=()=>{ try{ r.onend=null; r.abort() }catch{} }; spin();
  } else if(kind==='gem'){
    // Máy này đo độ to để biết bạn đã ngừng nói chưa. Câu mẫu đã đọc được gần hết thì đợi ngắn thôi, còn đang nghĩ thì đợi lâu
    const W=o.wait||9000, Q=o.quiet||2600, can=o.line&&o.ref?wordsOf(o.ref).length*.7:0; let q=Q, chuL=0, canh=0;
    const T=taiGem.nghe({lang,max:(o.max||90000)+500,onLevel:o.onLevel,mo,noi:n=>{ if(!first){ first=Math.max(1,n-t0); o.onStart?.(first) } },chu:t=>{ if(!stopping&&t!==text){ chuL=performance.now(); q=can&&matchWords(o.ref,t).pct===100?650:can&&wordsOf(t).length>=can?Math.min(Q,1300):Q } got(t) },
      het:r=>{ clearInterval(canh); if(over) return; if(r.vi) ear.vi=r.vi; if(r.t&&r.t!==text){ text=r.t; o.onText?.(text) } if(r.ma&&o.line&&o.ref&&matchWords(o.ref,text).pct<100) text=''; // đứt giữa chừng: đừng chấm một câu mới nghe được một nửa
        end(o.auto&&r.ma==='denied'?'auto':r.ma||'no-speech',{blob:r.blob,ms:r.cuoi?r.cuoi-t0:0}) }});
    canh=setInterval(()=>{ if(over) return clearInterval(canh); if(stopping||!T.mo) return; const n=performance.now(); if(T.mu){ if(n-T.mo>20000) S.stop() } else if(!first&&!chuL){ if(n-T.mo>W){ end('no-speech'); T.thoi() } } else if(T.cuoi?n-T.cuoi>q||chuL&&n-chuL>q+2500:n-chuL>q+600) S.stop() },120); // chỗ ồn thì độ to không xuống: chữ thôi chạy một lúc cũng coi là nói xong
    S.stop=()=>{ if(over||stopping) return; stopping=true; clearTimeout(tm); goc.dataset.chep=1; o.onStop?.(); T.xong() }; S.kill=()=>{ clearInterval(canh); T.thoi() };
  } else {
    let kept='', live='', on=false; dictHook={p:t=>{ live=t; got(glue(kept,live)) },f:t=>{ kept=glue(kept,t); live=''; got(kept) },s:s=>{ if(s.state==='listening') on=true; else if(s.state==='idle'&&on&&!stopping) end('no-speech') }};
    S.stop=()=>{ if(over||stopping) return; stopping=true; Promise.race([cap.dict.stop(),wait(3000)]).catch(()=>{}).then(()=>end('no-speech')) }; S.kill=()=>{ try{ cap.dict.stop().catch(()=>{}) }catch{} };
    try{ cap.dict.start().catch(e=>{ if(e?.code==='not_granted') earBad.claude=true; end(e?.code==='not_granted'?'denied':e?.code==='dismissed'?'dismissed':'fail') }) }catch{ end('fail') }
  } return S;
}

// ---- micro mở sẵn ----
// Gần tới lượt bạn thì mở micro trước: tới lượt là thu được ngay, không mất nửa giây chờ máy mở. duoc: lần gần nhất máy cho dùng micro
const MICO={audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}, micSan={s:null,hua:null,hen:0,lan:0,duoc:0}, maMic=e=>/NotFound|Overconstrained/.test(e?.name)?'nomic':'denied';
const micSong=()=>!!micSan.s?.getAudioTracks().some(t=>t.readyState==='live'&&!t.muted);
function boSan(){ clearTimeout(micSan.hen); micSan.lan++; micSan.s?.getTracks().forEach(t=>t.stop()); micSan.s=null }
// trả 'ok' hoặc mã lỗi. giu: mở mà không dùng tới thì sau chừng này tự tắt
function moSan(giu=15000){
  if(!hasTape) return Promise.resolve('none'); clearTimeout(micSan.hen); if(micSong()){ micSan.hen=setTimeout(boSan,giu); return Promise.resolve('ok') } if(micSan.hua) return micSan.hua; boSan(); const n=micSan.lan;
  return micSan.hua=navigator.mediaDevices.getUserMedia(MICO).then(s=>{ micSan.hua=null; micSan.duoc=Date.now(); ls.set('micok',1); if(n!==micSan.lan){ s.getTracks().forEach(t=>t.stop()); return 'cancel' } micSan.s=s; micSan.hen=setTimeout(boSan,giu); return 'ok' },e=>{ micSan.hua=null; return maMic(e) });
}
// lấy micro để thu: có sẵn thì dùng luôn
async function layMic(){ if(micSan.hua) await micSan.hua; if(micSong()){ clearTimeout(micSan.hen); const s=micSan.s; micSan.s=null; return s } boSan(); return navigator.mediaDevices.getUserMedia(MICO) }

// ---- máy ghi âm ----
const tape = {cur:null};
const tapeType = ()=>(isIOS?['audio/mp4','audio/webm;codecs=opus']:['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus']).find(t=>MediaRecorder.isTypeSupported?.(t))||'';
// o: {auto tự dừng khi im lặng, quiet im bao lâu thì dừng (số, hoặc hàm nhận độ dài đã nói), im chưa nói gì thì đợi bao lâu, du máy không đo được độ to thì thu chừng này, max, onLevel, onStart(lúc mở miệng), bits, onPcm(tiếng 16 kHz, độ to) từng mẩu một}
// trả về {code, blob, ms, url, noi: có nghe thấy giọng người không, để trống nếu máy không đo được}
function record(o={}){
  tape.cur?.cancel(); hush(); let fin, over=false, stream=null, mr=null, ctx=null, raf=0, t0=0, tm=0, cancelled=false, noi; const chunks=[], S={on:true,done:new Promise(r=>fin=r)}; tape.cur=S; tell('ear');
  const close=()=>{ cancelAnimationFrame(raf); clearTimeout(tm); stream?.getTracks().forEach(t=>t.stop()); try{ ctx?.close() }catch{} if(tape.cur===S) tape.cur=null; S.on=false; lipStop(); tell('ear') };
  const end=r=>{ if(over) return; over=true; close(); fin(r) };
  S.stop=()=>{ if(mr&&mr.state!=='inactive') mr.stop(); else if(!mr){ cancelled=true; end({code:'cancel'}) } }; S.cancel=()=>{ cancelled=true; if(mr&&mr.state!=='inactive') mr.stop(); else end({code:'cancel'}) };
  if(!hasTape){ end({code:'none'}); return S }
  try{ const AC=window.AudioContext||window.webkitAudioContext; ctx=AC?new AC():null }catch{}
  layMic().then(s=>{
    stream=s; if(cancelled) return end({code:'cancel'}); micSan.duoc=Date.now(); ls.set('micok',1); const type=tapeType(); mr=new MediaRecorder(s,{...(type?{mimeType:type}:{}),audioBitsPerSecond:o.bits||48000}); mr.ondataavailable=e=>{ if(e.data?.size) chunks.push(e.data) };
    mr.onstop=()=>{ if(cancelled) return end({code:'cancel'}); const blob=new Blob(chunks,{type:mr.mimeType||type||'audio/webm'}); end(blob.size>600?{code:'ok',blob,ms:performance.now()-t0,url:URL.createObjectURL(blob),noi}:{code:'no-speech'}) };
    mr.start(); t0=performance.now(); o.onGo?.(); tm=setTimeout(()=>S.stop(),o.max||30000);
    if(ctx) try{ ctx.resume?.()?.catch?.(()=>{}); const an=ctx.createAnalyser(), nguon=ctx.createMediaStreamSource(s); an.fftSize=1024; nguon.connect(an); if(o.onPcm) goiThat.hut(ctx,nguon,o.onPcm).catch(()=>{}); const buf=new Uint8Array(an.fftSize); let nen=.006, dinh=0, voice=0, last=0, to=0, cu=t0; const Q=typeof o.quiet==='function'?o.quiet:()=>o.quiet||1700; // nen: tiếng ồn của phòng, dinh: lúc bạn nói to nhất, to: đã nghe thấy tiếng liền nhau bao lâu; một tiếng cạch thì chưa tính là mở miệng
      const loop=()=>{ if(over) return; an.getByteTimeDomainData(buf); let q=0; for(const b of buf) q+=((b-128)/128)**2; const lv=Math.sqrt(q/buf.length), now=performance.now(), dt=Math.min(60,now-cu); cu=now; if(ctx.state==='running') noi??=false; nen=lv<nen?nen*.6+lv*.4:Math.min(nen*1.003,.04); dinh=Math.max(dinh*.9985,lv); const hit=lv>Math.max(.012,nen*3,dinh*.16);
        if(hit){ to+=dt; if(voice) last=now; else if(to>=70){ voice=now-to; last=now; noi=true; o.onStart?.(Math.max(0,voice-t0)) } } else if(!voice) to=Math.max(0,to-dt/2);
        o.onLevel?.(lv); $$('[data-live] .mouth,.mouth[data-live]').forEach(e=>mouthTo(e,{o:clamp(lv*7,.04,1),w:.2},.5)); if(o.auto&&voice&&last-voice>120&&now-last>Q(last-voice)) return S.stop(); if(o.auto&&!voice&&now-t0>(ctx.state!=='running'&&o.du||o.im||9000)) return S.stop(); raf=requestAnimationFrame(loop) }; loop() }catch{}
  }).catch(e=>end({code:maMic(e)}));
  return S;
}
const silence = ()=>{ ear.cur?.cancel(); tape.cur?.cancel(); boSan(); hush() };

// ---- một câu mẫu: nghe, nói, chấm từng từ, nghe lại giọng mình ----
const stText = {ok:'đúng',bad:'sai',miss:'thiếu',near:'sai chính tả',skip:'tên riêng, không chấm'};
const wordsHTML = (res,cls='',ten={})=>res.words.map((x,i)=>`<button type="button" class="w ${x.st} ${cls}" data-w="${i}" aria-label="${esc(x.w)}: ${ten[x.st]||stText[x.st]}">${esc(x.w)}</button>`).join(' '); // ten: đổi tên gọi của một loại, ví dụ {near:'chưa rõ'}
const plainWords = t=>String(t).split(/\s+/).map(w=>`<button type="button" class="w" data-pw="${esc(w)}">${esc(w)}</button>`).join(' ');
function faults(res,max=3){ const seen=new Set(), L=res.words.filter(x=>(x.st==='bad'||x.st==='miss')&&!seen.has(clean(x.w))&&seen.add(clean(x.w))); return L.sort((a,b)=>clean(b.w).length-clean(a.w).length).slice(0,max).map(x=>({...x,why:whyWord(x.w,x.h)})).filter(x=>!x.why.ok) }
const faultHTML = L=>L.length?`<ul class="faults">${L.map(x=>`<li><button type="button" class="w ${x.st}" data-pw="${esc(x.w)}" data-h="${esc(x.h||'')}">${esc(x.w)}</button><span>${esc(x.why.t)}</span></li>`).join('')}</ul>`:'';
const scoreWord = p=>p>=95?'Rất rõ':p>=80?'Rõ, còn vài từ':p>=60?'Nghe được, cần chậm hơn':p>=50?'Vừa đủ qua, nói rõ từng từ hơn':'Chưa tới 50%, nghe lại rồi nói lại nhé';

// Hai cách nói. "Nghe rồi nói theo": máy đọc mẫu, dứt lời là tới bạn, máy tự thu, nói xong tự chấm; chưa tới 50% thì tự đọc mẫu lại cho bạn nói lại, tối đa ba lần.
// "Nói luôn": bỏ câu mẫu, thu ngay. Ai nghe và chấm thì hỏi thuCham (maynghe.js).
// o: {vi nghĩa, rate v pack real cách đọc câu mẫu, mau tự phát câu mẫu (câu trong video), dung dừng nó lại trước khi thu, kia từ dễ lẫn, hide giấu câu mẫu để tự nhớ, onScore(kết quả), tiep() đạt từ 80% thì làm gì tiếp, chỉ gọi khi máy đang dẫn; 50 tới 79% thì đứng lại cho xem chữ nào chưa rõ}
function sayBox(el,text,o={}){
  // busy: '' rảnh, mau: đang đọc mẫu, hear: đang thu, wait: đang chấm, tape: máy không chấm được, chỉ ghi âm. lan: đổi số là mọi việc đang chờ tự thôi
  const st={busy:'',res:null,az:null,url:'',blob:null,msg:'',live:'',typed:false,ses:null,lan:0,hen:0,cho:0,nghe:'',dai:0}; el.classList.add('saybox');
  const qua=()=>st.res&&(st.az?st.az.score:st.res.pct)>=QUACAU, nut=(d,ic,t,cls='',x='')=>`<button type="button" class="btn ${cls}" ${d} ${x}>${ico(ic)}<span>${t}</span></button>`;
  const dong=(t,h,b,s='')=>`<div class="sbk" data-t="${t}" role="status">${h}<p${/dat|rot/.test(t)?' class="verdict"':''}><b>${b}</b>${s?`<span>${s}</span>`:''}</p></div>`, hinh=x=>`<i>${x}</i>`;
  const khung=()=>{ const B=st.busy, r=st.res;
    if(B==='mau') return dong('mau',hinh(ico('ear')),'Nghe câu mẫu','Dứt lời là tới bạn, máy tự thu.'); if(B==='hear') return dong('thu',hinh(ico('mic')),'Tới bạn, nói luôn!','Nói xong máy tự dừng.'); if(B==='wait') return dong('so',hinh('<span class="dots"><i></i><i></i><i></i></span>'),st.cho?'Đang mở bộ chấm giọng…':'Đang chấm…');
    if(!r||B) return o.hide&&!r?'':'<p class="tip sbh">Nghe câu mẫu, dứt lời là máy tự thu giọng bạn. Từ 50% là qua.</p>'; if(st.az) return '';
    return dong(qua()?'dat':'rot',`<span class="sbd" style="--p:${r.pct}"><b>${r.pct}<small>%</small></b></span>`,scoreWord(r.pct),`${r.ok}/${r.n} từ đúng.${!qua()&&st.nghe&&st.nghe.length<80?` Máy nghe thành “${esc(st.nghe)}”.`:''}`) };
  const draw=()=>{
    if(!el.isConnected&&st.res) return; const az=azure.on(), B=st.busy, h=B==='hear', t=B==='tape', kind=az?'azure':earKind(), r=!B&&st.res, hen=st.hen?`hent`:'';
    const giau=o.hide&&!st.res; // đang giấu câu mẫu: câu tiếng Việt là đề bài, đứng trên, chữ đậm
    el.innerHTML=`${giau&&o.vi?`<p class="vi debai">${esc(o.vi)}</p>`:''}<p class="en ${text.length>70?'long':''}">${giau?`<button type="button" class="lk" data-show>Hiện câu mẫu</button>`:st.res?wordsHTML(st.res,'',{near:'chưa rõ'}):plainWords(text)}</p>${o.vi&&!giau?`<p class="vi">${esc(o.vi)}</p>`:''}
    ${khung()}<p class="live" aria-live="polite">${esc(st.live)}</p>${st.msg?`<p class="note">${esc(st.msg)}</p>`:''}<p class="maytai" hidden></p>
    <div class="out">${st.az&&!B?azureHTML(st.az):r&&qua()?faultHTML(faults(r,2)):''}</div>
    <div class="mics">${B==='mau'?nut('data-mic','mic','Nói luôn','big soft'):h?nut('data-mic','stop','Nói xong','big mic on','aria-pressed="true"'):B==='wait'?nut('disabled','mic','Đang chấm…','big'):giau?nut('data-mic','mic','Nói để chấm','big mic'):nut('data-theo',r?'redo':'play',r?qua()?'Nghe và nói lại':'Nghe lại rồi nói lại':'Nghe rồi nói theo',`${r&&qua()?'soft':'big'} ${hen}`,hen?`style="--hen:${st.hen}ms"`:'')}${B==='hear'||B==='mau'||B==='wait'||kind==='azure'||kind==='gem'||!hasTape||mayNghe.duoc()?'':nut('data-tape',t?'stop':'rec',t?'Đang ghi, bấm để dừng':st.url?'Ghi lại':'Ghi âm giọng tôi',`line ${t?'on':''}`,`aria-pressed="${t}"`)}</div>
    ${B&&!t?'':`<div class="pair">${giau?'':nut('data-mic','mic','Nói luôn','soft')}${nut('data-model','play',o.mau?'Nghe câu này':'Giọng mẫu','soft')}${st.url?nut('data-mine','play','Giọng của tôi','soft')+nut('data-both','redo','Nghe hai giọng','soft'):''}</div>`}
    ${st.typed?`<form class="typed"><label>Đọc to câu trên, rồi gõ lại đúng những gì bạn vừa nói. Trên điện thoại: chọn bàn phím tiếng Anh rồi bấm micro của bàn phím.<textarea rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en"></textarea></label><button class="btn">Chấm</button></form>`:''}`; veTai();
  };
  const done=(res,az)=>{ st.res=res; st.az=az||null; st.busy=''; st.live=''; noteWords(res); addPt('say',az?az.score:res.pct); addWords(res.ok); if(res.pct>=90) dungSai(true); else if(res.pct<50) dungSai(false); draw(); o.onScore?.(res,az); return res };
  const fail=c=>{ st.busy=''; st.live=''; if(c==='type'||c==='denied'||c==='lang') st.typed=true; st.msg=c==='type'||c==='cancel'?'':c==='auto'?'Tới bạn rồi: bấm Nói luôn rồi nói.':c==='chua'?'Bộ chấm giọng chưa tải xong. Bản thu vẫn nghe lại được, lát nữa nói lại để chấm.':(EARMSG[c]||EARMSG.fail)(); draw(); return c };
  const setUrl=r=>{ if(st.url) URL.revokeObjectURL(st.url); st.url=r.url; st.blob=r.blob }, song=()=>el.isConnected&&el.getClientRects().length>0&&!document.hidden;
  // thôi mọi việc đang làm: câu mẫu, lượt thu, nút đang đếm lùi
  const ngat=()=>{ st.lan++; st.hen=0; const s=st.ses; st.ses=null; if(st.busy==='hear'||st.busy==='wait') s?.cancel?.(); hush(); o.dung?.(); st.busy='' };
  // thu một lượt rồi chấm. Trả kết quả, hoặc mã lỗi
  async function thu(auto){
    const n=st.lan; st.msg=''; st.live=''; st.typed=false; st.cho=0; st.nghe='';
    if(azure.on()){ st.busy='hear'; const s=st.ses=record({auto:true,max:25000}); draw(); const r=await s.done; if(n!==st.lan) return 'cancel'; if(r.code!=='ok') return fail(r.code); setUrl(r); st.busy='wait'; draw(); try{ const a=await azureScore(r.blob,text); return n!==st.lan?'cancel':done(a.res,a) }catch(e){ st.busy=''; st.msg=String(e?.message||e); draw(); return 'fail' } }
    if(earKind()==='type'&&!mayNghe.duoc()) return fail('type');
    st.busy='hear'; const s=st.ses=thuCham(text,{dai:st.dai,kia:o.kia,auto,chu:t=>{ st.live=t; const l=$('.live',el); if(l) l.textContent=t },xong:()=>{ if(n===st.lan&&st.busy==='hear'){ st.busy='wait'; draw() } },cho:()=>{ st.cho=1; if(n===st.lan&&st.busy==='wait') draw() }}); draw();
    const r=await s.done; if(n!==st.lan){ if(r.url) URL.revokeObjectURL(r.url); return 'cancel' } st.ses=null; if(r.url) setUrl(r); if(r.code!=='ok') return fail(r.code); st.nghe=r.text; return done(r.res);
  }
  const mau=()=>o.mau?o.mau():say(text,{rate:o.rate,v:o.v,pack:o.pack,real:o.real}); // o.mau: tự phát câu mẫu (câu trong video), o.dung: dừng nó lại trước khi thu
  // máy dẫn: đọc mẫu, tự thu, chấm; chưa qua thì làm lại
  async function theo(){
    ngat(); st.dan=true; const n=st.lan, con=()=>n===st.lan&&song(); let im=0; // dan: máy đang dẫn, phòng gọi thì câu sau cũng tự chạy
    if(mayNghe.duoc()||earKind()==='gem'){ st.busy='mau'; draw(); const m=await xinMic(); if(!con()) return; if(m!=='ok') return fail(m==='none'||m==='cancel'?'fail':m) }
    for(let k=0;k<3;k++){
      st.msg=''; st.typed=false; st.busy='mau'; draw(); const t0=performance.now(), r=await mau(); if(!con()||st.busy!=='mau'||!r&&talking) return; if(r&&!o.mau) st.dai=performance.now()-t0; o.dung?.(); await wait(90); if(!con()) return;
      const q=await thu(true); if(!con()) return; if(typeof q==='string'){ if(q!=='no-speech'||im++) return } else if(qua()){ if(!o.tiep||q.pct<80) return; await wait(1300); if(con()&&!st.busy&&!$('#sheet').open) o.tiep(); return }
      if(k===2){ st.msg='Câu này khó thật. Bấm Giọng mẫu nghe thêm vài lần cho quen tai, hoặc để sau quay lại.'; return draw() }
      st.hen=q==='no-speech'?1500:2400; draw(); await wait(st.hen); if(!con()||st.busy) return; st.hen=0;
    }
  }
  const mic=()=>{ if(st.busy==='hear') return st.ses?.stop(); if(st.busy==='wait') return; ngat(); return thu(false) };
  async function rec(){ if(st.busy==='tape') return st.ses?.stop(); if(st.busy) return; ngat(); st.busy='tape'; st.msg=''; const s=st.ses=record({auto:true}); draw(); const r=await s.done; st.busy=''; if(r.code!=='ok'){ st.msg=r.code==='cancel'?'':r.code==='denied'||r.code==='none'?EARMSG.denied():(EARMSG[r.code]||EARMSG.fail)(); return draw() } setUrl(r); draw(); await wait(isIOS?260:60); if(!st.busy&&!ear.cur&&el.isConnected) await playUrl(r.url) }
  el.onclick=async e=>{ const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
    if('theo' in d) return theo(); if('mic' in d) return mic(); if('tape' in d) return rec(); if('show' in d){ o.hide=false; return draw() }
    const dang=talking; if(st.busy||st.hen){ ngat(); draw() } else if(!('model' in d||'both' in d)) o.dung?.();
    if('model' in d) return dang?hush():mau(); if('mine' in d) return playUrl(st.url); if('both' in d){ if(await mau()) await playUrl(st.url); return }
    if(d.w){ const x=st.res.words[d.w]; return wordSheet(x.w,x.h,x.st) } if(d.pw!==undefined) return wordSheet(d.pw,d.h||'') };
  el.onsubmit=e=>{ e.preventDefault(); e.stopPropagation(); const v=$('textarea',el).value; if(v.trim()){ st.typed=false; st.msg=''; done(matchWords(text,v)) } };
  draw(); if(ls.get('may-mo')&&!mayNghe.san) mayNghe.mo(); return {st,draw,mic,theo,play:mau,ngat};
}

// ---- tờ giấy của một từ: phiên âm, khẩu hình từng âm, nghe chậm, nói thử ----
const PHTIP = {'θ':'Thò đầu lưỡi giữa hai hàm răng, thổi hơi.','ð':'Lưỡi như trên, cổ họng rung.','ʃ':'Chu môi: shhh.','tʃ':'Chu môi, bật ra: ch.','dʒ':'Chu môi, bật ra, cổ rung.','ʒ':'Chu môi, cổ rung.','iː':'Khoé miệng kéo ngang, giữ dài.','ɪ':'Thả lỏng môi, đọc ngắn.',i:'Như i nhưng ngắn.','æ':'Há rộng, khoé miệng kéo ngang.',e:'Hé miệng vừa.','ʌ':'Miệng thả lỏng, bật ngắn như ă.','ə':'Âm lướt, như ơ rất nhẹ.','ɑː':'Há miệng to, dài.','ɔː':'Miệng tròn, há sâu.','ʊ':'Môi hơi chu, ngắn.','uː':'Chu môi tròn, dài.','ɜː':'Môi hơi chu, giữ dài như ơ.','eɪ':'Từ e trượt lên i.','aɪ':'Từ a trượt lên i.','aʊ':'Từ a trượt sang u.','oʊ':'Môi tròn dần lại.','ɔɪ':'Từ o trượt lên i.',l:'Đầu lưỡi chạm lợi trên và giữ.',r:'Cong lưỡi, không chạm gì.',n:'Đầu lưỡi chạm lợi trên, hơi ra mũi.','ŋ':'Cuống lưỡi nâng, hơi ra mũi.',m:'Mím môi, hơi ra mũi.',p:'Mím môi rồi bật hơi.',b:'Mím môi, cổ rung.',f:'Răng trên chạm môi dưới, thổi hơi.',v:'Răng trên chạm môi dưới, cổ rung.',t:'Đầu lưỡi chạm lợi trên, bật hơi.',d:'Đầu lưỡi chạm lợi trên, cổ rung.',s:'Khép răng, xì hơi.',z:'Khép răng, cổ rung như tiếng ong.',k:'Cuống lưỡi chặn rồi bật hơi.','ɡ':'Cuống lưỡi chặn, cổ rung.',h:'Thở ra nhẹ.',w:'Chu môi rồi mở ra.',j:'Như i rồi trượt nhanh sang âm sau.'};
const wordLinks = w=>{ const k=encodeURIComponent(clean(w).replace(/[^a-z']/g,'')), a=conf('accent')==='uk'?'uk':'us'; return `<p class="links"><a href="https://youglish.com/pronounce/${k}/english/${a}" target="_blank" rel="noopener">Nghe người thật nói từ này (YouGlish) ${ico('out')}</a><a href="https://dictionary.cambridge.org/dictionary/english/${k}" target="_blank" rel="noopener">Từ điển Cambridge ${ico('out')}</a></p>` };
function wordSheet(raw,heard='',stt=''){
  const w=raw.replace(/^[^\w']+|[^\w']+$/g,''), many=/\s/.test(w), ip=many?ipaAll(w):ipaOf(w), ph=many?[]:phones(ip), y=stt==='ok'||stt==='skip'?null:heard||stt==='miss'||stt==='bad'?whyWord(w,heard):null, fix=y&&!y.ok, ctx=lastTap&&lastTap.en.split(/\s+/)[lastTap.at]?.includes(w)?lastTap:null, M=meanOf(w,ctx); let busy=false, ses=null; lastTap=null;
  const mouth=ph.length?`<div class="mrow"><div class="wm" data-live>${mouthSVG('',SHAPE[ph[0]],{dau:DAUPH[ph[0]]})}</div><div><div class="phs">${ph.map((p,i)=>`<button type="button" class="ph" data-ph="${i}">${esc(p)}</button>`).join('')}</div><p class="tip" id="phtip">Bấm từng âm để xem khẩu hình.</p></div></div>`:ip?'':'<p class="tip">Từ này chưa có phiên âm sẵn. Bấm nghe hoặc mở từ điển.</p>', note='<div class="nbx" id="nbx"></div>', phim=timCau(w);
  sheet(`<div class="wsheet"><h2 lang="en">${esc(w)}</h2>${ip?`<p class="ipa big">/${esc(ip)}/</p>`:''}${M.vi?`<p class="mean">${esc(M.vi)}${M.base?` <small>từ gốc: <span lang="en">${esc(nameW(M.base))}</span></small>`:''}</p>`:''}${y?`<p class="note">${esc(y.t)}</p>`:''}
  ${fix?'':note}<div class="pair tri"><button type="button" class="btn soft" data-n1>${ico('play')}<span>Nghe</span></button><button type="button" class="btn soft" data-s>${ico('slow')}<span>Chậm</span></button>${fix?'':`<button type="button" class="btn soft" data-m>${ico('mic')}<span>Nói thử</span></button>`}</div>${fix?`<button type="button" class="btn big mic" data-m>${ico('mic')}<span>Nói từ này</span></button>`:''}${phim.length?`<div class="wph"><button type="button" class="btn line" data-phim>${ico('film')}<span>Nghe trong phim, ${phim.length} câu</span></button></div>`:''}<p class="live" id="wsay" aria-live="polite"></p>${mouth}${fix?note:''}${wordLinks(w)}</div>`,d=>{
    const m=$('.mouth',d); if(m) mouthNow(m,SHAPE[ph[0]]); d.onclose=()=>{ silence(); d.onclose=null }; noteBox($('#nbx',d),w,ctx);
    $('.wsheet',d).onclick=async e=>{ const b=e.target.closest('button'); if(!b||b.closest('.nbx')) return;
      if(b.dataset.ph){ const p=ph[b.dataset.ph]; hush(); mouthTo(m,SHAPE[p]); $('.dau',m).innerHTML=dauMieng(DAUPH[p]); $('#phtip',d).textContent=`/${p}/ ${PHTIP[p]||''}`; $$('.ph',d).forEach(x=>x.classList.toggle('on',x===b)); return }
      if('phim' in b.dataset){ hush(); return timThe($('.wph',d),phim,w,{may:canhNho,gon:true}).phat() }
      if('n1' in b.dataset){ canhNho.stop(); return say(w) } if('s' in b.dataset){ canhNho.stop(); return say(w,{rate:.62}) }
      if('m' in b.dataset){ if(busy) return ses.stop(); const out=$('#wsay',d), sp=$('span',b); if(earKind()==='type'&&!mayNghe.duoc()){ out.textContent=EARMSG.denied(); return } busy=true; b.classList.add('on'); sp.textContent='Đang nghe'; out.textContent=''; ses=thuCham(w,{kia:kiaCua(w),im:6000,xong:()=>{ sp.textContent='Đang chấm…' }}); const r=await ses.done; if(r.url) URL.revokeObjectURL(r.url); busy=false; b.classList.remove('on'); sp.textContent='Nói lại'; if(r.code==='cancel') return; if(r.code!=='ok'){ out.textContent=r.code==='chua'?'Bộ chấm giọng chưa tải xong, lát nữa nói lại nhé.':(EARMSG[r.code]||EARMSG.fail)(); return } const k=chamTu(w,r); noteWords(k.ok&&!many?{words:[{w,st:'ok'}]}:r.res); out.className='live '+(k.ok?'good':'badt'); out.textContent=k.t } } });
}

// ---- thử micro trước buổi đầu ----
// Lần đầu cho phép micro, trang có thể tự tải lại một lần. Làm việc đó trước khi vào bài để không mất bài đang làm.
const micFresh = ()=>!ls.get('hearok',0)&&earKind()!=='type';
function micBox(el,done){
  let step=1, busy=false, ses=null, msg='', good='', giong=''; // giong: bản ghi của câu vừa nói, khi tai nghe giữ sẵn cho mình
  const xong=()=>{ silence(); if(giong) URL.revokeObjectURL(giong); giong=''; done() }, phatLai=async()=>{ await wait(isIOS?260:60); if(giong&&el.isConnected) await playUrl(giong) };
  const draw=()=>{ el.innerHTML=`<div class="saybox" data-live><h3>${step===1?'Cho thầy nghe giọng bạn trước':step===3?'Đây là giọng của bạn':'Thử ghi âm để nghe lại giọng mình'}</h3><p>${step===1?'Bấm nút, chọn <b>Cho phép</b>, rồi nói: <b lang="en">Hello, I am ready.</b>':step===3?'Bài nói nào bạn cũng nghe lại được giọng mình, ngay cạnh giọng mẫu.':'Bấm nút, nói một câu bất kỳ rồi ngừng. Máy phát lại ngay giọng của bạn.'}</p>${good?`<p class="note good">${esc(good)}</p>`:''}<p class="live" role="status"></p>${msg?`<p class="note">${esc(msg)}</p>`:''}<div class="btns">${step===3?`<button type="button" class="btn big" data-mb="skip">${ico('next')}<span>Vào bài</span></button><button type="button" class="btn soft" data-mb="lai">${ico('play')}<span>Nghe lại giọng tôi</span></button>`:`<button type="button" class="btn big mic ${busy?'on':''}" data-mb="go">${ico(busy?'stop':step===1?'mic':'rec')}<span>${busy?'Đang nghe':step===1?'Bật micro':'Ghi âm'}</span></button><button type="button" class="btn line" data-mb="skip">${step===1?'Không có micro, tôi gõ tay':'Vào bài luôn'}</button>`}</div>${step===1&&!SOLO?'<p class="tip">Lần đầu cho phép, trang có thể tự tải lại một lần. Khi đó bấm nút này lần nữa.</p>':''}</div>` };
  el.addEventListener('click',async e=>{ const b=e.target.closest('[data-mb]'); if(!b) return; e.stopPropagation(); if(b.dataset.mb==='skip'){ if(step===1) ls.set('hearok','skip'); return xong() } if(b.dataset.mb==='lai') return phatLai(); if(busy) return ses?.stop(); busy=true; msg='';
    if(step===1){ ses=hear({line:true,ref:'Hello, I am ready.',onText:t=>{ const l=$('.live',el); if(l) l.textContent=t }}); draw(); const r=await ses.done; busy=false; if(r.code==='cancel') return; if(r.code!=='ok'){ msg=(EARMSG[r.code]||EARMSG.fail)(); return draw() } ls.set('hearok',1); if(!hasTape) return done(); good=`Máy nghe được: “${r.text}”. Micro chạy tốt.`; if(r.blob){ giong=URL.createObjectURL(r.blob); step=3; draw(); return phatLai() } step=2; return draw() }
    ses=record({auto:true,max:8000}); draw(); const r=await ses.done; busy=false; if(r.code==='cancel') return; if(r.code!=='ok'){ good=''; msg=(EARMSG[r.code]||EARMSG.denied)(); return draw() } good='Đang phát lại giọng của bạn.'; draw(); await wait(isIOS?260:60); await playUrl(r.url); URL.revokeObjectURL(r.url); done() });
  draw();
}

// Phụ đề Anh + Việt cho mọi video YouTube trong app.
// Google Gemini nghe thẳng video công khai, chép lời tiếng Anh từng câu kèm giây bắt đầu và kết thúc, rồi dịch sang tiếng Việt theo đúng cảnh. Mỗi video làm một lần, sau đó đọc lại từ máy này.
// Khoá Gemini là khoá miễn phí của người học: chỉ nằm trong trình duyệt của máy này, không vào sổ học hay file sao lưu, và chỉ gửi tới generativelanguage.googleapis.com.
// Kho trên GitHub không chứa sẵn lời thoại phim, vì lời thoại là của hãng phim. Phụ đề được làm ngay trên máy người học, cho người đó dùng.
const gem = (()=>{
  const GOC='https://generativelanguage.googleapis.com/v1beta/', BANG=hid([GEMINI.chu,GEMINI.song,GEMINI.tai].map(x=>x.ten.join()+x.moi).join()); // BANG: dấu của bảng tên các bản (gemini.js), bảng đổi thì dấu đổi
  const oops=(code,msg='',o={})=>Object.assign(Error(msg||code),{code,...o});
  const get=()=>ls.get('gemini',null)||{}, on=()=>{ const c=get(); return !!(c.key&&c.list?.length) }, set=v=>{ ls.set('gemini',v?.key?v:null); tell('phude') };
  // nhớ riêng cho từng bản: het: hết lượt tới lúc nào, muc: mức yêu cầu bản đó hiểu được
  const nho=(m,o)=>{ const c=get(); if(!c.key) return; for(const [k,v] of Object.entries(o)) (c[k]??={})[m]=v; ls.set('gemini',c) };
  // đổi lỗi của Google sang mã lỗi của app
  async function loi(r,coVideo){
    let j={}; try{ j=await r.json() }catch{} const e=(Array.isArray(j)?j[0]:j)?.error||{}; return doc1(r.status||e.code,e,coVideo);
  }
  function doc1(s,e,coVideo){
    const m=String(e.message||''), D=Array.isArray(e.details)?e.details:[], ly=D.map(d=>d.reason||'').join(' '), Q=D.flatMap(d=>d.violations||[]).map(q=>q.quotaId||'').join(' '), cho=parseFloat(D.find(d=>d.retryDelay)?.retryDelay)||0;
    if(s===401||/API_KEY_INVALID/.test(ly)||/API key not (valid|found)|API key expired/i.test(m)) return oops('key_bad',m);
    if(/location is not supported/i.test(m)) return oops('gem_vung',m);
    if(s===403) return oops(coVideo&&!/API_KEY|SERVICE_|CONSUMER|BILLING/.test(ly)?'gem_video':'key_denied',m);
    if(s===404) return oops('model_gone',m);
    if(s===429) return oops(/PerDay/i.test(Q)||/limit: 0\b/.test(m)?'gem_het':'gem_cho',m,{cho});
    return oops(s>=500?'gem_ban':'gem_400',m);
  }
  // thử khoá và lấy danh sách các bản dùng được
  const cacBan=async key=>{ let r; try{ r=await fetch(GOC+'models?pageSize=200',{headers:{'x-goog-api-key':key}}) }catch{ throw oops('offline') } if(!r.ok) throw await loi(r); return ((await r.json()).models||[]).map(m=>({ten:String(m.name).replace(/^models\//,''),cach:m.supportedGenerationMethods||[]})) };
  const goiDuoc=(A,cach)=>A.filter(m=>m.cach.includes(cach)).map(m=>m.ten), locSong=A=>banGem('song',goiDuoc(A,'bidiGenerateContent')), locTai=A=>banGem('tai',A.map(m=>m.ten)), locChu=A=>banGem('chu',goiDuoc(A,'generateContent'));
  // các bản gọi được bằng giọng (goithat.js). Khoá nối từ trước chưa có danh sách này thì hỏi một lần rồi nhớ
  async function song(){ const c=get(); if(c.song?.length) return c.song; try{ const L=locSong(await cacBan(c.key)); if(L.length){ ls.set('gemini',{...get(),song:L}); return L } }catch(e){ if(e.code==='key_bad') throw e } return GEMINI.song.ten.slice(0,1) }
  // các bản chuyên chép lời nói ra chữ (tainghe.js)
  async function tai(){ const c=get(); if(c.tai?.length) return c.tai; try{ const L=locTai(await cacBan(c.key)); if(L.length){ ls.set('gemini',{...get(),tai:L}); return L } }catch(e){ if(e.code==='key_bad') throw e } return GEMINI.tai.ten }
  async function connect(key){
    key=String(key||'').trim(); if(!/^[\w.-]{20,200}$/.test(key)) throw oops('key_la');
    const A=await cacBan(key), L=locChu(A); if(!L.length) throw oops('model_gone'); set({key,list:L,song:locSong(A),tai:locTai(A),bang:BANG}); for(const k of ['gem-songhet','gt-day','gt-ghi']) ls.set(k,null); return L;
  }
  // bảng tên trong gemini.js vừa đổi mà khoá đã nối từ trước: lặng lẽ hỏi lại Google một lần rồi lấy đúng các bản theo bảng mới
  async function theoBang(){ const c=get(); if(!on()||c.bang===BANG) return; try{ const A=await cacBan(c.key), L=locChu(A); if(L.length&&get().key===c.key) ls.set('gemini',{...get(),list:L,song:locSong(A),tai:locTai(A),bang:BANG}) }catch{} }
  setTimeout(theoBang,5000);
  // gọi một bản Gemini, chữ về tới đâu đưa ra tới đó. Trả về {text, het: lý do dừng}
  async function goi(model,body,{onText,signal,cho=180000}={}){
    const ac=new AbortController(), bo=()=>ac.abort(); signal?.addEventListener('abort',bo); let hen=0, lau=false, text='', het=''; const doi=ms=>{ clearTimeout(hen); hen=setTimeout(()=>{ lau=true; bo() },ms) }, hong=e=>signal?.aborted||e?.code?e:oops(lau?'gem_ban':'offline',e?.message);
    const nhan=k=>{ const d=k.split(/\r?\n/).filter(x=>x.startsWith('data:')).map(x=>x.slice(5).trim()).join(''); if(!d||d==='[DONE]') return; let j; try{ j=JSON.parse(d) }catch{ return } if(j.error) throw doc1(j.error.code,j.error,true);
      if(j.promptFeedback?.blockReason) throw oops('gem_chan',j.promptFeedback.blockReason); const c=j.candidates?.[0]; if(!c) return; const t=(c.content?.parts||[]).filter(p=>!p.thought&&p.text).map(p=>p.text).join(''); if(t){ text+=t; onText?.(text) } if(c.finishReason) het=c.finishReason };
    try{ doi(cho); const r=await fetch(`${GOC}models/${model}:streamGenerateContent?alt=sse`,{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':get().key||''},body:JSON.stringify(body),signal:ac.signal}); if(!r.ok) throw await loi(r,true);
      const rd=r.body.getReader(), dc=new TextDecoder(); let dem=''; for(;;){ const {value,done}=await rd.read(); dem+=done?dc.decode()+'\n\n':dc.decode(value,{stream:true}); doi(Math.min(cho,90000)); let m; while(m=/\r?\n\r?\n/.exec(dem)){ const k=dem.slice(0,m.index); dem=dem.slice(m.index+m[0].length); nhan(k) } if(done) break } }
    catch(e){ throw hong(e) } finally{ clearTimeout(hen); signal?.removeEventListener('abort',bo) }
    if(/SAFETY|RECITATION|PROHIBITED|BLOCKLIST|SPII/.test(het)) throw oops('gem_chan',het); return {text,het};
  }
  return {get,set,on,nho,connect,song,tai,goi,oops,bang:BANG};
})();
const gemFail = e=>({tep_mat:'Không thấy video này trong máy nữa. Chọn lại video nhé.',tep_cam:'Video này không có tiếng, hoặc máy không đọc được phần tiếng.',key_la:'Khoá này chưa đúng dạng. Chép lại cả khoá rồi dán vào ô trên.',key_bad:'Google không nhận khoá này. Có thể chép thiếu, hoặc khoá đã bị xoá.',key_denied:'Khoá này chưa được dùng Gemini. Tạo khoá mới trong Google AI Studio rồi dán lại.',gem_vung:'Google chưa mở Gemini ở nơi bạn đang nối mạng. Nếu đang bật VPN thì tắt đi rồi thử lại.',
  gem_cho:'Google đang nhận quá nhiều yêu cầu. Đợi một phút rồi thử lại.',gem_het:`Hết lượt miễn phí của Google rồi, ${gioLai()} lại có. Giờ xem tạm bằng chữ của YouTube.`,model_gone:'Khoá này không có bản Gemini nào dùng được. Bấm Kiểm tra lại trong Cài đặt.',gem_ban:'Máy chủ của Google đang quá tải. Lát nữa thử lại.',gem_video:'Google không mở được video này. Xem tạm bằng chữ của YouTube.',
  gem_chan:'Google không chép lời video này. Xem tạm bằng chữ của YouTube.',offline:'Mất mạng giữa chừng. Có mạng lại thì app làm tiếp.'}[e?.code]||`Chưa làm được phụ đề. ${e?.message?'Google báo: '+String(e.message).slice(0,160):''}`);

// ---- nơi cất phụ đề trên máy này ----
const khoChu = (()=>{
  const nho=new Map(); let db=null;
  const mo=()=>db??=new Promise((ok,no)=>{ const r=indexedDB.open('fluentia-phim',1); r.onupgradeneeded=()=>{ for(const t of ['chu','phim']) if(!r.result.objectStoreNames.contains(t)) r.result.createObjectStore(t,{keyPath:'id'}) }; r.onsuccess=()=>{ r.result.onclose=()=>{ db=null }; ok(r.result) }; r.onerror=()=>no(r.error) });
  const viec=async(t,kieu,f,lan=0)=>{ try{ const d=await mo(); return await new Promise((ok,no)=>{ const x=d.transaction(t,kieu), r=f(x.objectStore(t)); x.oncomplete=()=>ok(r.result); x.onerror=x.onabort=()=>no(x.error) }) }catch(e){ db=null; if(lan) throw e; return viec(t,kieu,f,1) } }; // iPhone hay cắt kho khi app nằm nền lâu: mở lại một lần
  return {
    async lay(id){ try{ return await viec('chu','readonly',s=>s.get(id))||nho.get(id) }catch{ return nho.get(id) } },
    async cat(x){ nho.set(x.id,x); try{ await viec('chu','readwrite',s=>s.put(x)) }catch{} },
    async bo(id){ nho.delete(id); try{ await viec('chu','readwrite',s=>s.delete(id)) }catch{} },
    async xoa(){ nho.clear(); try{ await viec('chu','readwrite',s=>s.clear()) }catch{} },
    tep:{lay:id=>viec('phim','readonly',s=>s.get(id)),cat:x=>viec('phim','readwrite',s=>s.put(x)),bo:id=>viec('phim','readwrite',s=>s.delete(id)).catch(()=>{})} // video trong máy
  };
})();

// ---- làm phụ đề ----
// giờ Gemini ghi: 01:07.4, 67.4, 00:01:07.400 hoặc 01:07:400
const giayCua = t=>{ if(typeof t==='number') return t; const p=String(t??'').trim().replace(/s$/i,'').replace(',','.').split(':'); if(p.some(x=>!/^\d+(\.\d+)?$/.test(x))) return NaN; return p.length===3&&/^\d{3}$/.test(p[2])?+p[0]*60+ +p[1]+p[2]/1000:p.reduce((s,x)=>s*60+ +x,0) };
// nhặt các khối {…} đã về đủ trong dòng chữ đang chảy về; mỗi lần gọi chỉ trả về khối mới
const nhatKhoi = ()=>{ let i=0; return s=>{ const O=[]; for(;;){ const a=s.indexOf('{',i); if(a<0) break; let sau=0, trong=false, k=a; for(;k<s.length;k++){ const c=s[k]; if(trong){ if(c==='\\') k++; else if(c==='"') trong=false } else if(c==='"') trong=true; else if(c==='{') sau++; else if(c==='}'&&!--sau) break } if(k>=s.length) break; try{ const o=JSON.parse(s.slice(a,k+1)); O.push(...(o.en!==undefined?[o]:Object.values(o).filter(Array.isArray).flat())) }catch{} i=k+1 } return O } };
const phu = (()=>{
  const S=new Map(), N=new Map(), KHUC=300, LIEN=420; // video dài hơn 7 phút thì làm từng khúc 5 phút, gần xem tới mới làm khúc sau
  // Hai tay cùng làm một lúc. Tay nhanh: bản nhẹ của Gemini, chỉ nghe tiếng, từng đoạn ngắn, để vừa vào video là có chữ. Tay kỹ: bản giỏi nghe cả khúc dài, xem cả hình rồi mới dịch, viết tới đâu thì thay chữ của tay nhanh tới đó.
  const DAU=40, NOI=90, TRUOC=50; // tay nhanh: đoạn đầu 40 giây, các đoạn sau 90 giây, luôn viết trước chỗ đang xem ít nhất 50 giây
  const LUAT=`You make subtitles for a Vietnamese beginner who learns English from short video clips. Listen to the video and write down everything that is said, in order, word for word, cut into short lines.

One line is one small chunk of speech by one speaker: 3 to 10 words that belong together, about 1 to 4 seconds. A line never has more than 12 words. People talk in long sentences, so cut a long sentence into several lines where the speaker takes a breath or a new idea starts: after a comma, or before words like and, but, so, because, that, which, who, when, if. Do not cut inside a small unit such as "a cup of tea", "want to go" or "my best friend".
Every line has its own times and its own vi. The vi of a line says only what that line says, and the vi lines read one after another make the whole sentence in natural Vietnamese.
Example: someone says "When I was about ten my grandmother used to make this amazing soup with everything in it and we all loved it." That makes four lines:
1. When I was about ten = Hồi tôi chừng mười tuổi,
2. my grandmother used to make this amazing soup = bà tôi hay nấu một món súp ngon tuyệt
3. with everything in it = có đủ thứ trong đó,
4. and we all loved it. = và cả nhà ai cũng mê.

For each line give:
- a, b: when the line starts and ends in the video, as MM:SS.ss, for example 01:07.42. The learner loops single lines with these times, so they must hug the voice. a is the instant the first sound of the first word is heard. b is the instant the last sound of the last word has died away: keep a soft final consonant, but never stretch b over the silence, laughter or music that follows. Do not round to whole or half seconds.
- Lines never overlap: b of a line is always before a of the next line, even when the next words follow at once.
- en: exactly what is said, with normal spelling and punctuation. Keep contractions and spoken forms such as gonna, wanna, 'cause. Do not correct, shorten, or add anything that is not said.
- vi: what a skilled Vietnamese film subtitler would write for this line in this scene. Natural spoken Vietnamese, same feeling, true to the meaning. Pick the pronouns (anh, em, cậu, tớ, bố, mẹ, con, bạn, tôi) from who is talking to whom and keep them the same all the way through. Translate idioms and jokes by meaning, not word by word.
- n: only when the line has an idiom, slang or phrasal verb that a beginner cannot work out from the single words: a short note in Vietnamese, "expression: meaning". Otherwise an empty string.

Rules:
- Never put two speakers in one line, and never put a long sentence in one line.
- Leave out sung lyrics, laughter, music and other sounds. Do not describe the picture.
- Trust what you hear more than captions or text on the screen. Spell names the usual way.
- If a line cannot be heard, leave it out. Never invent speech. If nobody speaks, return an empty list.`, LUATN=LUAT.replace(/\n- n:.*/,''),
    // bài hát ở phòng âm nhạc: giữ lời hát, mỗi câu hát một dòng
    hatLuat=t=>t.replace('- Leave out sung lyrics, laughter, music and other sounds. Do not describe the picture.','- This clip is a song. Write the sung words: one line for each sung phrase, as the singer breathes, with b at the end of the last held note. Leave out laughter, instruments and sounds such as oh, ah and la la when they stand alone. Do not describe the picture.'), LUATH=hatLuat(LUAT), LUATHN=hatLuat(LUATN), laHat=s=>BAIHAT.some(b=>b.yt===s.id);
  const dang=O=>({type:'ARRAY',items:{type:'OBJECT',properties:Object.fromEntries(O.map(k=>[k,{type:'STRING',...(k==='en'?{description:'one short chunk, never more than 12 words'}:k==='vi'?{description:'this chunk only, in Vietnamese'}:{})}])),required:['a','b','en','vi'],propertyOrdering:O}}), DANG=dang(['a','b','en','vi','n']), DANGN=dang(['a','b','en','vi']);
  // yêu cầu gửi đi. nh: của tay nhanh. muc 0: đủ mọi tuỳ chọn; bản Gemini nào không hiểu thì hạ xuống 1 (bỏ tuỳ chọn mới), 2 (bỏ cả khuôn dạng)
  const than=(s,tu,den,muc,am,nh)=>{
    const chi=muc>1?`\nAnswer with only a JSON array of objects with the string fields a, b, en, vi${nh?'':', n'}.`:'', goi=(p,cau,them={})=>({systemInstruction:{parts:[{text:laHat(s)?nh?LUATHN:LUATH:nh?LUATN:LUAT}]},contents:[{role:'user',parts:[p,{text:cau+chi}]}],generationConfig:{responseMimeType:'application/json',...(muc<2?{responseSchema:nh?DANGN:DANG}:{}),...(muc?{}:{...them,thinkingConfig:{thinkingLevel:nh?'MINIMAL':'MEDIUM'}})}});
    if(am) return goi({inlineData:{mimeType:am.mime,data:am.data}},'The clip is given as sound only, without the picture. Make the lines for all of it. Count the times from the start of this audio.');
    const khuc=tu>0||den>0&&den<s.dur-1, cat=khuc?{startOffset:tu.toFixed(1)+'s',...(den<s.dur-1?{endOffset:den.toFixed(1)+'s'}:{})}:{}, v={fileData:{fileUri:'https://www.youtube.com/watch?v='+s.id}}; if(!muc){ v.mediaProcessing='STATIC'; v.videoMetadata={...cat,contentLayers:nh?['AUDIO','TRANSCRIPT']:['FRAMES','AUDIO','TRANSCRIPT']} } else if(khuc||nh) v.videoMetadata={...cat,...(nh&&muc<2?{fps:.5}:{})};
    return goi(v,`${s.title?`The learner's app calls this clip "${s.title}".\n`:''}${khuc?`Make the lines for the part from ${mmss(tu)} to ${mmss(den)} only. Count the times from the start of the full video.`:`Make the lines for the whole video, ${mmss(s.dur)} long.`}`,{mediaResolution:'MEDIA_RESOLUTION_LOW'});
  };
  // Mỗi video giữ: K, kd: các câu của tay kỹ và viết tới giây nào. T, P: các câu của tay nhanh và những đoạn đã viết. L: chữ để hiện, câu nào tay kỹ viết rồi thì lấy câu đó. v: số lần L đổi
  const bao=s=>N.get(s.id)?.forEach(f=>f(s));
  const nap=id=>{ let p=S.get(id); if(!p) S.set(id,p=khoChu.lay(id).then(r=>gop({id,tep:id.startsWith('tep:')?id.slice(4):'',duoc:false,K:r?.L||[],T:r?.T||[],P:r?.P||[],L:[],v:0,kd:r?.den||0,xong:!!r?.xong,dur:r?.dur||0,title:'',ac:null,ac2:null,loi:null,hong2:0,cho:0,tu:0,toi:0}))); return p };
  // theo dõi phụ đề của một video: f nhận trạng thái mỗi khi có gì mới. Trả về hàm thôi theo dõi
  const theo=(id,title,f)=>{ let bo=false; const g=s=>{ if(!bo) f(s) }; if(!N.has(id)) N.set(id,new Set()); N.get(id).add(g); nap(id).then(s=>{ if(title) s.title=title; g(s) }); return ()=>{ bo=true; N.get(id)?.delete(g) } };
  // Xếp lại theo giờ. Mốc cuối của câu trước không bao giờ lấn sang đầu câu sau, cũng không kéo dài quá mức người ta cần để nói chừng ấy từ. Chạy cả lúc lưu lẫn lúc mở ra, nên phụ đề đã làm từ trước cũng được sửa theo
  const don=(L,dur,hat)=>{ const tron=x=>Math.round(x*100)/100; L.sort((x,y)=>x.a-y.a); L.forEach((x,i)=>{ const y=L[i+1]; let b=Math.min(Math.max(x.b,x.a+.3),x.a+(hat?4+1.5*wordsOf(x.t).length:2.5+.9*wordsOf(x.t).length),dur||Infinity); if(y){ if(y.a<x.a+.34) y.a=tron(x.a+.34); b=Math.min(b,y.a-.04) } x.b=tron(b) }); return L };
  // câu nào Gemini vẫn viết dài thì cắt thành cụm ngắn ngay lúc hiện ra (catcau.js); bản cất trên máy giữ nguyên câu gốc
  const gop=s=>{ s.L.length=0; s.L.push(...don([...s.K,...(s.xong?[]:s.T.filter(x=>x.a>=s.kd-.05))],0,laHat(s)).flatMap(catCau)); s.v++; return s };
  // từ giây t, chữ đã có liền một mạch tới giây nào. Chưa có gì ở giây t thì trả về đúng t
  const lien=(s,t)=>{ if(s.xong) return Infinity; let d=t; for(let co=true;co;){ co=false; for(const [a,b] of [[0,s.kd],...s.P]) if(a<=d+.5&&b>d){ d=b; co=true } } return d };
  const luu=(s,m)=>khoChu.cat({id:s.id,L:s.K,den:s.kd,xong:s.xong,dur:s.dur,...(s.xong?{}:{T:s.T,P:s.P}),...(m?{m}:{}),d:Date.now()});
  // đọc các câu đang chảy về của khúc tu…den: sửa giờ, bỏ câu trùng và câu ngoài khúc, đưa từng câu cho ra(). Trả về true khi có câu mới
  const docCau=(s,tu,den,am,cuoi,ra)=>{ const nhat=nhatKhoi(); let bu=null; return t=>{ let moi=false; for(const o of nhat(t)){ let a=giayCua(o.a), b=giayCua(o.b); const en=String(o.en||'').trim(); if(!isFinite(a)||!/[a-z0-9]/i.test(en)) continue; bu??=am?am.tu:tu&&a<tu-3?tu:0; a+=bu; b=isFinite(b)?b+bu:a+wordsOf(en).length*.4; if(a<cuoi-.4||s.dur&&a>s.dur+1||den&&den<s.dur&&a>=den) continue; b=clamp(b,a+.4,a+12); ra({a:+a.toFixed(2),b:+b.toFixed(2),t:en,vi:String(o.vi||'').trim(),...(o.n?.trim?.()?{n:o.n.trim()}:{})},b); moi=true } return moi } };
  const la=r=>r.text.trim()&&!/[\]}]/.test(r.text)?gem.oops('gem_la',r.text.slice(0,80)):null; // trả lời không ra khuôn nào cả
  const conLuot=m=>!(gem.get().het?.[m]>Date.now()), hetLuot=m=>gem.nho(m,{het:Math.min(thayG.lucLai(),Date.now()+3*3600e3)});
  // ---- tay nhanh: bản nhẹ có nhiều lượt miễn phí nhất. Khoá không có bản nhẹ thì chỉ nhờ bản cuối danh sách làm đoạn đầu
  const nhe=()=>{ const L=(gem.get().list||[]).filter(conLuot), A=L.filter(GEMINI.nhe); return A.length?A:L.slice(-1) };
  let hang=Promise.resolve(); const layTieng=(...a)=>hang=hang.catch(()=>{}).then(()=>tepMay.tieng(...a)); // cắt tiếng của video trong máy lần lượt từng việc, kẻo điện thoại hết bộ nhớ
  const thoi2=s=>{ s.ac2?.abort(); s.ac2=null };
  async function nhanh(s,t){
    if(s.ac2||s.xong||!gem.on()||!s.dur||s.hong2>Date.now()) return; const M=nhe(), dau=lien(s,t), tu=dau>t?dau:Math.max(0,t-3), sau=Math.min(s.dur,...s.P.map(x=>x[0]).filter(x=>x>tu)); let den=Math.min(sau,tu+(dau>t?NOI:DAU)); if(sau-den<15) den=sau; if(!M.length||den-tu<2||s.P.length&&!GEMINI.nhe(M[0])) return;
    const ac=s.ac2=new AbortController(), P0=s.P, T0=s.T.filter(x=>x.a<tu-.3||x.a>=den); let xong=false, lau=45000; bao(s);
    try{ const am=s.tep?await layTieng(s.tep,tu,den):null; for(const m of M){ let muc=gem.get().mucN?.[m]||0, lan=0; for(;;){
      const moi=[]; s.T=T0.slice(); s.P=P0; const them=docCau(s,tu,den,am,tu,(x,b)=>{ if(s.ac2!==ac) return; moi.push(x); s.T=[...T0,...moi]; s.P=[...P0,[tu,Math.min(den,b)]] });
      try{ const r=await gem.goi(m,than(s,tu,den,muc,am,true),{signal:ac.signal,cho:45000,onText:x=>{ if(them(x)){ gop(s); bao(s) } }}), e=la(r); if(e) throw e; if(s.ac2===ac&&(r.het!=='MAX_TOKENS'||!moi.length)) s.P=[...P0,[tu,den]]; xong=true; break }
      catch(e){ if(ac.signal.aborted) throw e; if(e.code==='gem_400'&&muc<2){ gem.nho(m,{mucN:++muc}); continue } if(e.code==='gem_cho'&&!lan&&e.cho<=8){ lan++; await wait((e.cho||4)*1000+300); continue } if(e.code==='gem_het') hetLuot(m); if(moi.length){ xong=true; break } if(/^(key|gem_video|gem_vung|gem_chan|offline)/.test(e.code)){ if(e.code!=='offline') lau=36e5; throw e } break } }
      if(xong) break } }catch{}
    if(s.ac2!==ac) return; if(!xong){ s.T=T0; s.P=P0; s.hong2=Date.now()+lau } s.ac2=null; gop(s); if(xong) await luu(s); bao(s);
  }
  // ---- tay kỹ: đi lần lượt qua các bản Gemini miễn phí, bản nào hết lượt, đã ngừng hay từ chối thì sang bản sau
  async function viet(s,tu,den,cu){
    const c=gem.get(), M=(c.list||[]).filter(conLuot); let loi=gem.oops(c.key?'gem_het':'key_bad'), chan=0; const am=s.tep?await layTieng(s.tep,tu,den||Infinity):null; // video trong máy: gửi phần tiếng, giờ đếm từ đầu mẩu tiếng
    for(const m of M){ let muc=c.muc?.[m]||0, lan=0; for(;;){
      s.K=cu.slice(); s.kd=tu; gop(s); bao(s); const them=docCau(s,tu,den,am,cu.at(-1)?.b||0,(x,b)=>{ s.K.push(x); s.kd=Math.max(s.kd,b) });
      try{ const r=await gem.goi(m,than(s,tu,den,muc,am),{signal:s.ac.signal,onText:t=>{ if(them(t)){ gop(s); bao(s) } }}), e=la(r); if(e) throw e; return {m,dut:r.het==='MAX_TOKENS'&&s.K.length>cu.length} }
      catch(e){ if(s.ac.signal.aborted) throw e; loi=e;
        if(e.code==='gem_400'&&muc<2){ gem.nho(m,{muc:++muc}); continue }
        if(e.code==='gem_cho'&&lan<2&&e.cho<=90){ lan++; s.cho=Date.now()+(e.cho||20)*1000; bao(s); await wait((e.cho||20)*1000+400); s.cho=0; continue }
        if(e.code==='gem_ban'&&!lan){ lan++; await wait(2500); continue }
        if(e.code==='gem_het') hetLuot(m); if(['key_bad','key_denied','gem_vung','gem_video','offline'].includes(e.code)||e.code==='gem_chan'&&chan++) throw e; break } } }
    throw loi;
  }
  async function lam(s){
    if(s.ac||s.xong||!gem.on()||!s.dur) return; const tu=s.kd, den=tu||s.dur>(s.tep?360:LIEN)?(s.dur-tu<KHUC+60?s.dur:tu+KHUC):0, cu=s.K.slice(); s.ac=new AbortController(); s.loi=null; s.tu=tu; s.toi=den||s.dur; bao(s);
    try{ const r=await viet(s,tu,den,cu); don(s.K,s.dur,laHat(s)); if(!r.dut) s.kd=s.toi; s.xong=s.kd>=s.dur-1; if(s.xong){ thoi2(s); s.T=[]; s.P=[] } gop(s); await luu(s,r.m); if(s.xong) ls.set('phude',[...new Set([...ls.get('phude',[]),s.id])].slice(-900)) }
    catch(e){ if(!s.ac.signal.aborted){ s.loi=e; s.luc=Date.now(); if(s.K.length>cu.length&&e.code!=='gem_la') don(s.K,s.dur,laHat(s)); gop(s) } } // làm dở giữa chừng: câu nào đã về thì giữ, lần sau làm tiếp từ đó
    s.ac=null; s.cho=0; bao(s);
  }
  // khung video gọi đều đặn: cần thì tự làm đoạn tiếp theo. Mới mở trang, chưa bấm phát hay chưa biết đúng độ dài (chay=false) thì chỉ tay nhanh làm
  const can=(s,t,dur,chay=true)=>{ if(!s||s.xong||!gem.on()||s.tep&&!s.kd&&!s.P.length&&!s.duoc) return; s.dur=dur;
    if(!s.ac2&&!/^(key|gem_video|gem_vung|tep_)/.test(s.loi?.code||'')&&lien(s,t)<Math.min(dur-2,t+TRUOC)) nhanh(s,t);
    if(/^gem_(ban|cho)$/.test(s.loi?.code)&&Date.now()-s.luc>60000) s.loi=null;
    if(chay&&!s.ac&&!s.loi&&!(s.kd&&t<s.kd-100)) lam(s) };
  const lai=s=>{ if(s&&!s.ac){ s.loi=null; s.hong2=0; bao(s); lam(s) } };
  // video trong máy là của riêng bạn: chỉ gửi tiếng đi khi bạn bấm, mỗi video hỏi một lần
  const dongY=(s,dur)=>{ if(!s) return; s.duoc=true; if(dur) s.dur=dur; bao(s); if(gem.on()){ s.hong2=0; nhanh(s,0); lai(s) } };
  const quen=async id=>{ const p=S.get(id); S.delete(id); if(p){ const s=await p; s.ac?.abort(); thoi2(s) } await khoChu.bo(id); await khoChu.bo('gt:'+id); await khoChu.bo('mx:'+id); ls.set('phude',ls.get('phude',[]).filter(x=>x!==id)) };
  const go=f=>{ for(const p of S.values()) p.then(s=>{ s.hong2=0; if(s.loi&&f(s.loi.code)){ s.loi=null; bao(s) } else if(f('')) bao(s) }) };
  // chữ lệch tiếng thì dịch cả bài sớm hơn hoặc muộn hơn một chút; làm lại từ đầu khi cần
  const dich=(s,x)=>{ for(const o of [...s.K,...s.T]){ o.a=Math.max(0,+(o.a+x).toFixed(2)); o.b=Math.max(.4,+(o.b+x).toFixed(2)) } gop(s); luu(s); bao(s) };
  const lamLai=s=>{ if(s.ac) return; thoi2(s); khoChu.bo('gt:'+s.id); khoChu.bo('mx:'+s.id); Object.assign(s,{K:[],T:[],P:[],kd:0,xong:false,loi:null,hong2:0}); gop(s); ls.set('phude',ls.get('phude',[]).filter(x=>x!==s.id)); bao(s); lam(s) };
  // ---- làm sẵn trước, để mở ra là có chữ
  const ranh=()=>tube.co&&gem.on()&&!document.hidden&&!navigator.connection?.saveData, dem=(k,max)=>{ const d=ls.get('phude-san',{}), n=d.d===TODAY?d:{d:TODAY}; if((n[k]||0)>=max) return false; ls.set('phude-san',{...n,[k]:(n[k]||0)+1}); return true };
  // 40 giây đầu của một video: nhiều nhất 8 video một phút và 80 video một ngày, để dành lượt cho video bạn mở ra xem. Trả về false khi nên dừng lại
  const luot=[]; async function dauVideo(v){ const id=ytId(v); if(!id||!v.sec||rap.ok(v)) return true; const s=await nap(id); if(s.xong||s.ac||s.ac2||s.kd||s.P.length||s.hong2>Date.now()) return true; while(luot.length&&Date.now()-luot[0]>6e4) luot.shift(); if(luot.length>7||!GEMINI.nhe(nhe()[0]||'')||!dem('dau',80)) return false; luot.push(Date.now()); s.title||=v.t; s.dur=v.sec; await nhanh(s,0); return !!s.P.length }
  // app đang rảnh: đoạn đầu cho mọi video của bài hôm nay, rồi làm kỹ cả bài cho nhiều nhất 3 video một ngày
  async function chuanBi(){
    if(!ranh()) return; const L=planOf(TODAY).filter(x=>!isDone(x)).map(x=>vid(x.a)).filter(v=>ytId(v)&&v.sec&&!rap.ok(v));
    for(const v of L) if(!await dauVideo(v)) break;
    for(const v of L){ const s=await nap(ytId(v)); if(s.xong||s.kd||s.ac||s.loi) continue; if(!ranh()||!dem('n',3)) return; s.title||=v.t; s.dur=v.sec; await lam(s); if(s.loi) return }
  }
  setTimeout(chuanBi,7000); hearBus('phude',()=>setTimeout(chuanBi,3000));
  // đang xem một danh sách: dừng tay chừng hai giây thì làm sẵn đoạn đầu cho mấy video đang hiện trên màn hình
  let henXem=0, dangSan=false; const xemTrang=()=>{ clearTimeout(henXem); henXem=setTimeout(sanTrang,2200) };
  async function sanTrang(){
    if(dangSan||!ranh()) return; const h=location.hash, M=$$('#main a[href^="#xem-"],#main a[href^="#phim-f-"]').filter(a=>{ const r=a.getBoundingClientRect(); return r.width&&r.top<innerHeight-40&&r.bottom>60&&r.left<innerWidth-40&&r.right>40 }).map(a=>a.getAttribute('href').replace(/^#(xem|phim)-/,'')); dangSan=true;
    try{ for(const k of [...new Set(M)].slice(0,8)) if(!await dauVideo(vid(k))||location.hash!==h||!ranh()) break }finally{ dangSan=false; if(location.hash!==h) xemTrang() }
  }
  for(const x of ['hashchange','scroll','load']) addEventListener(x,xemTrang,{passive:true});
  hearBus('phude',()=>go(c=>!c||/^key|gem_het|model_gone/.test(c))); const lai1=()=>{ if(!document.hidden) go(c=>c==='offline') }; document.addEventListener('visibilitychange',lai1); addEventListener('online',lai1);
  return {theo,can,lai,dongY,quen,dich,lamLai,lien,cho:s=>!!s&&gem.on()&&!s.xong&&!s.L.length&&!!(s.ac||s.ac2),co:id=>ls.get('phude',[]).includes(id),dem:()=>ls.get('phude',[]).length,async xoa(){ await khoChu.xoa(); ls.set('phude',null); S.clear(); tell('phude') }};
})();
// dòng báo nằm dưới khung video
const pdTin = s=>{
  if(!s||s.nha) return ''; if(s.ac){ const p=Math.round(clamp((s.kd-s.tu)/Math.max(1,s.toi-s.tu),0,1)*100); return s.L.length?`<p><b>Đang xem bản dịch nhanh.</b> Bản dịch kỹ đang viết${p?`: ${p}%`:''}, câu nào xong thì tự thay vào.</p><span class="bar"><i style="width:${Math.max(3,p)}%"></i></span>`:s.cho>Date.now()?'<p><b>Google bảo đợi một chút…</b> Cứ xem trước, chữ tự hiện.</p>':'' } // chưa có câu nào thì ô chữ ngay dưới hình đã nói đang nghe video
  if(s.loi) return `<p class="note">${esc(s.L.length&&!s.ac2&&!/^key|gem_het/.test(s.loi.code)?gemFail(s.loi).replace(/ (Giờ xem|Xem) tạm bằng chữ của YouTube\./,'')+' Phần đã dịch vẫn xem được.':s.tep?gemFail(s.loi).replace(/ (Giờ xem|Xem) tạm bằng chữ của YouTube\./,''):gemFail(s.loi))}</p><div class="btns">${/^key/.test(s.loi.code)?`<button type="button" class="btn soft sm" data-y="khoa">${ico('key')}<span>Dán khoá khác</span></button>`:`<button type="button" class="btn soft sm" data-y="pdlai">${ico('redo')}<span>Thử lại</span></button>`}</div>`;
  if(s.xong) return s.L.length?'<p class="tip">Phụ đề do Gemini làm, có thể sai vài chỗ.</p>':'<p class="tip">Video này không có lời nói.</p>';
  if(s.tep) return s.kd||s.P.length||s.duoc&&gem.on()?'':`<button type="button" class="btn" data-y="lamcd">${ico('cc')}<span>Làm phụ đề Anh + Việt</span></button><p class="tip">App gửi phần tiếng của video này tới Google để chép lời và dịch. Bản miễn phí cho phép Google dùng lại nội dung gửi lên, nên đừng gửi video riêng tư.</p>`;
  return gem.on()?'':`<button type="button" class="btn sm" data-y="khoa">${ico('cc')}<span>Bật phụ đề Anh + Việt</span></button><p class="tip">Miễn phí, bật một lần cho mọi video. ${CHUGO.has(s.id)?'Giờ xem tạm từng thứ tiếng: chữ Anh do kênh tự gõ nên đúng, chữ Việt là bản YouTube dịch.':'Giờ xem tạm chữ của YouTube, do máy nghe nên hay sai.'}</p>`;
};

// ---- ô dán khoá: dùng trong tờ giấy nổi dưới video, trang #phu-de và Cài đặt ----
const pdBox = {msg:'',tot:false,ban:false,hien:false};
const pdHTML = kieu=>{ const noi=kieu==='noi'; // noi: ô này nằm trong tờ bật trò chuyện (mienphi.js), nên không kể chuyện phụ đề
  const m=pdBox.msg?`<p class="note ${pdBox.tot?'good':''}" role="status">${esc(pdBox.msg)}</p>`:'', giu=noi?'<p class="tip">Khoá chỉ nằm trong máy này và chỉ gửi tới Google. Đừng gửi khoá cho ai.</p>':'<p class="tip">Khoá chỉ nằm trong máy này và chỉ gửi tới Google. App gửi cho Google đường dẫn video công khai, không gửi sổ học của bạn. Video trong máy thì chỉ gửi phần tiếng, khi bạn bấm làm phụ đề. Bấm Giải thích thì gửi câu đó và hai câu ngay trước. Mổ xẻ phim thì gửi tên video và lời phụ đề của video đó. Đừng gửi khoá cho ai.</p>';
  if(gem.on()) return `<p class="state on"><b>Đang bật.</b> Video YouTube nào trong app cũng có phụ đề Anh và Việt, video bạn chọn từ máy cũng vậy.</p><p>${phu.dem()?`Đã có phụ đề cho ${phu.dem()} video, cất trên máy này.`:'Bản dịch nhanh hiện trước, bản dịch kỹ thay vào sau. Làm xong thì cất trên máy này, lần sau hiện ngay.'}</p>${m}<div class="btns"><button type="button" class="btn line" data-g="thu" ${pdBox.ban?'disabled':''}>${ico('redo')}<span>${pdBox.ban?'Đang thử khoá…':'Kiểm tra lại'}</span></button><button type="button" class="btn line" data-g="xoa">Xoá khoá khỏi máy này</button></div>${giu}`;
  return `<p>${noi?'':'Google Gemini nghe video, chép lời tiếng Anh từng câu rồi dịch sang tiếng Việt. '}Miễn phí, không cần thẻ ngân hàng. Làm ba bước này một lần thôi:</p><ol class="tips"><li>Bấm <b>Lấy khoá miễn phí</b>, đăng nhập Google.</li><li>Bấm <b>Create API key</b> (Tạo khoá API), rồi bấm <b>Copy</b>.</li><li>Quay lại đây, bấm <b>Dán khoá</b>.</li></ol>
    <div class="btns"><a class="btn" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">${ico('out')}<span>Lấy khoá miễn phí</span></a><button type="button" class="btn" data-g="dan" ${pdBox.ban?'disabled':''}>${ico('key')}<span>${pdBox.ban?'Đang thử khoá…':'Dán khoá'}</span></button></div>
    <label class="pdk">Hoặc tự dán vào đây<span class="inb"><input class="tx" type="${pdBox.hien?'text':'password'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Khoá Gemini"><button type="button" class="ib" data-g="mat" aria-label="${pdBox.hien?'Ẩn khoá':'Hiện khoá'}">${ico('eye')}</button></span></label>${m}${giu}`;
};
function pdGan(el,xong,kieu){
  if(!el) return; const ve=()=>{ if(el.isConnected) el.innerHTML=pdHTML(kieu) };
  const thu=async k=>{ if(pdBox.ban) return; pdBox.ban=true; pdBox.msg=''; ve(); try{ await gem.connect(k); pdBox.tot=true; pdBox.msg='Xong. Từ giờ video nào cũng có phụ đề Anh và Việt.'; toast(kieu==='noi'?'Google đã nhận khoá.':'Đã bật phụ đề Anh + Việt.') }catch(e){ pdBox.tot=false; pdBox.msg=gemFail(e) } pdBox.ban=false; ve(); if(pdBox.tot) xong?.(); else { const o=$('input',el); if(o) o.value=k } };
  el.onclick=async e=>{ const g=e.target.closest('[data-g]')?.dataset.g; if(!g) return;
    if(g==='dan'){ let t=''; try{ t=(await navigator.clipboard.readText()).trim() }catch{} if(t) return thu(t); const o=$('input',el); o?.focus(); toast('Chạm giữ vào ô bên dưới rồi chọn Dán.') }
    if(g==='mat'){ pdBox.hien=!pdBox.hien; const o=$('input',el), v=o.value; ve(); $('input',el).value=v } if(g==='thu') thu(gem.get().key); if(g==='xoa'){ gem.set(null); pdBox.tot=true; pdBox.msg='Đã xoá khoá khỏi máy này. Phụ đề đã làm vẫn còn.'; ve() } };
  el.oninput=e=>{ const v=e.target.value.trim(); if(v.length>=35&&/^[\w.-]+$/.test(v)) thu(v) }; el.onkeydown=e=>{ if(e.key==='Enter'&&e.target.matches('input')){ e.preventDefault(); thu(e.target.value.trim()) } };
  if(!pdBox.ban&&!pdBox.tot) pdBox.msg=''; ve(); pdBox.msg='';
}
const pdMo = (ten='Phụ đề Anh và Việt')=>xoay.tat()||sheet(`<div class="wsheet"><h2>${esc(ten)}</h2><div class="pdb"></div></div>`,d=>pdGan($('.pdb',d),()=>setTimeout(shut,1400)));
// nói theo một câu trong video: nghe đúng câu đó, nói lại, máy chấm từng từ
const pdNoi = (x,nghe)=>sheet('<div class="wsheet"><h2>Nói theo câu này</h2><div class="sb" data-live></div></div>',d=>{ sayBox($('.sb',d),x.t,{vi:x.vi,mau:nghe,dung:()=>tube.pause()}); nghe(); d.onclose=()=>{ silence(); tube.pause(); d.onclose=null } });

// ---- giải thích nhanh câu đang nghe ----
// Chỉ gửi ba thứ: tên video, câu đó (gom đủ các cụm của câu) và hai câu ngay trước (video trong máy thì không gửi tên). Không gửi gì về người học. Câu nào hỏi rồi thì cất trên máy này, cạnh phụ đề, nên bấm lại là có ngay, không tốn thêm lượt.
const giaiCau = (()=>{
  const LOI=`A Vietnamese learner of English, around level A2, is watching a short clip and wants one line explained quickly.
Answer in natural Vietnamese with full diacritics: 3 or 4 short lines, at most 70 words in all.
- First, the one or two most useful things in THE LINE for real conversation, one per line. Idioms, phrasal verbs, slang, spoken forms such as gonna, and set phrases come first; if there are none, take the phrase the learner can reuse most. Write each as **the English words**: what they mean here, then when people say it.
- The last line starts with "Sắc thái:" and says how the line sounds in this scene (polite, teasing, worried, sarcastic…) and what the speaker really wants.
The learner already sees a translation, so do not translate the whole line. Use the earlier lines only to understand the scene, and never make up facts about the story. No greeting, no heading, no numbering.`;
  const dang=new Map(); let hang=Promise.resolve(); // dang: câu đang hỏi dở, để bấm hai lần cũng chỉ hỏi một lần
  const khoa=(c,T)=>hid(['','',...T,c].slice(-3).join('|')), gon=t=>String(t||'').split('\n').map(x=>x.replace(/^\s*(?:[-•*]\s+|\d+[.)]\s+|#+\s*)/,'').trim()).filter(Boolean).slice(0,5).join('\n');
  const cat=(id,kh,t)=>hang=hang.then(async()=>{ const r=await khoChu.lay('gt:'+id); await khoChu.cat({id:'gt:'+id,m:{...r?.m,[kh]:t},d:Date.now()}) }).catch(()=>{});
  // cau: cả câu đang nghe; truoc: hai câu ngay trước
  const haiTruoc=(L,i)=>{ const O=[]; for(let n=0;n<2&&i>0;n++){ const [p]=caCau(L,i-1); O.unshift(ghepCum(L,p,i-1).t); i=p } return O };
  async function hoi({id,ten,cau:c,truoc},onText){
    const kh=khoa(c,truoc), cu=(await khoChu.lay('gt:'+id))?.m?.[kh]; if(cu) return cu; const x=dang.get(id+kh); if(x){ x.nghe=onText; if(x.t) onText?.(x.t); return x.p }
    if(!gem.on()&&!aiOn()) throw gem.oops('gt_khoa'); const y={t:'',nghe:onText,p:null}; dang.set(id+kh,y);
    const nhan=r=>{ y.t=gon(r.text); if(y.t) y.nghe?.(y.t) }, cau=`${LOI}\n\n${ten?`Clip: "${ten}"\n`:''}${truoc.length?`Earlier lines:\n${truoc.map(t=>'"'+t+'"').join('\n')}\n`:''}THE LINE: "${c}"`;
    y.p=(async()=>{ try{ const r=await (gem.on()?thayG.hoi(cau,{tai:true,onText:nhan}):ask(cau,{onText:nhan})), t=gon(r.text); if(!t) throw gem.oops('gem_chan'); await cat(id,kh,t); return t } finally{ dang.delete(id+kh) } })(); return y.p }
  return {hoi,haiTruoc,bo:id=>khoChu.bo('gt:'+id)};
})();
const giaiLoi = e=>e?.code==='gt_khoa'?'Cần khoá Gemini miễn phí để giải thích câu này. Dán một lần là dùng được mãi.':e?.code==='gem_chan'?'Google không giải thích câu này. Bấm vào từng từ trên dòng chữ để xem nghĩa nhé.':aiFail(e)||'Chưa hỏi được. Bấm Thử lại.';
// tờ giải thích. o: id (mã video), ten, L (các cụm), k (cụm đang nghe), nghe(i,j) (phát lại từ cụm i tới cụm j), dung (dừng phim)
function giaiMo(o){ const [i,j]=caCau(o.L,o.k), x=ghepCum(o.L,i,j), q={id:o.id,ten:o.ten,cau:x.t,truoc:giaiCau.haiTruoc(o.L,i)};
  sheet(`<div class="wsheet gtk"><p class="gtd">${ico('brain')}<span>Giải thích</span></p><h2 class="sen" lang="en">${esc(x.t)}</h2>${x.vi?`<p class="gtv">${esc(x.vi)}</p>`:''}<div class="gtb" aria-live="polite"></div><div class="btns"><button type="button" class="btn soft" data-gt="nghe">${ico('redo')}<span>Nghe lại câu này</span></button></div></div>`,d=>{ const b=$('.gtb',d);
    const ve=(t,xong)=>{ if(b.isConnected) b.innerHTML=md(t).replace('<p>Sắc thái:','<p class="gts"><b>Sắc thái:</b>')+(xong?'<p class="tip">Máy giải thích, có thể sai vài chỗ.</p>':'') };
    const hoi=async()=>{ b.innerHTML='<p class="wait">Đang xem câu này…</p>'; try{ ve(await giaiCau.hoi(q,t=>ve(t)),true) }catch(e){ if(b.isConnected) b.innerHTML=`<p class="note">${esc(giaiLoi(e))}</p><button type="button" class="btn sm" data-gt="${/^(gt_khoa|key_)/.test(e?.code||'')?'khoa':'lai'}">${/^(gt_khoa|key_)/.test(e?.code||'')?`${ico('key')}<span>Dán khoá</span>`:`${ico('redo')}<span>Thử lại</span>`}</button>` } };
    $('.gtk',d).onclick=e=>{ const v=e.target.closest('[data-gt]')?.dataset.gt; if(v==='nghe') o.nghe(i,j); if(v==='lai') hoi(); if(v==='khoa') pdMo('Khoá Gemini miễn phí') }; d.onclose=()=>{ o.dung(); d.onclose=null }; hoi() });
}
// nút nhỏ ngay dưới dòng chữ, chung cho video YouTube (d: y) và phim có sẵn (d: r)
const nutGiai = d=>`<button type="button" class="gtn" data-${d}="giai" aria-label="Giải thích câu này">${ico('brain')}<span>Giải thích</span></button>`;

ROOMS['phu-de']={open(root){
  const el=frame(root,{title:'Phụ đề Anh và Việt',sk:'nghe',lead:'Mọi video YouTube trong app có chữ Anh to, chữ Việt nhỏ ở dưới, khớp từng câu. Bấm vào từ nào là xem nghĩa từ đó.',back:['#nghe','Nghe']});
  el.innerHTML='<div class="card pdb pdt"></div><div class="btns"></div>'; const nut=()=>{ $('.btns:last-child',el).innerHTML=gem.on()?`<a class="btn big" href="#phim-${nextFilm()}">${ico('film')}<span>Mở một cảnh phim</span></a>`:'' }; pdGan($('.pdb',el),nut); nut();
}};

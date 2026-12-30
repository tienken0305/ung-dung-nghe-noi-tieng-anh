// Phụ đề Anh + Việt cho mọi video YouTube trong app.
// Google Gemini nghe thẳng video công khai, chép lời tiếng Anh từng câu kèm giây bắt đầu và kết thúc, rồi dịch sang tiếng Việt theo đúng cảnh. Mỗi video làm một lần, sau đó đọc lại từ máy này.
// Khoá Gemini là khoá miễn phí của người học: chỉ nằm trong trình duyệt của máy này, không vào sổ học hay file sao lưu, và chỉ gửi tới generativelanguage.googleapis.com.
// Kho trên GitHub không chứa sẵn lời thoại phim, vì lời thoại là của hãng phim. Phụ đề được làm ngay trên máy người học, cho người đó dùng.
const gem = (()=>{
  const GOC='https://generativelanguage.googleapis.com/v1beta/', UU=['gemini-helium','gemini-4-hydrogen','gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite']; // các bản có lượt dùng miễn phí, bản giỏi đứng trước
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
  const US=['gemini-4-live','gemini-3.8-live','gemini-live-1'], locSong=A=>{ const S=A.filter(m=>m.cach.includes('bidiGenerateContent')).map(m=>m.ten); return [...US.filter(x=>S.includes(x)),...S.filter(x=>!US.includes(x)&&/live|native-audio/.test(x)&&!/translate|transcribe|duplex|lyria|music|genie|tts/.test(x)).sort().reverse()].slice(0,4) };
  // các bản gọi được bằng giọng (goithat.js). Khoá nối từ trước chưa có danh sách này thì hỏi một lần rồi nhớ
  async function song(){ const c=get(); if(c.song?.length) return c.song; try{ const L=locSong(await cacBan(c.key)); if(L.length){ ls.set('gemini',{...get(),song:L}); return L } }catch(e){ if(e.code==='key_bad') throw e } return US.slice(0,1) }
  // các bản chuyên chép lời nói ra chữ (tainghe.js)
  const TAIS=['gemini-transcribe-live-1','gemini-3.5-transcribe-live'], locTai=A=>{ const S=A.map(m=>m.ten).filter(x=>/transcribe/.test(x)&&/live/.test(x)); return [...TAIS.filter(x=>S.includes(x)),...S.filter(x=>!TAIS.includes(x)).sort().reverse()].slice(0,3) };
  async function tai(){ const c=get(); if(c.tai?.length) return c.tai; try{ const L=locTai(await cacBan(c.key)); if(L.length){ ls.set('gemini',{...get(),tai:L}); return L } }catch(e){ if(e.code==='key_bad') throw e } return TAIS }
  async function connect(key){
    key=String(key||'').trim(); if(!/^[\w.-]{20,200}$/.test(key)) throw oops('key_la');
    const A=await cacBan(key), M=A.filter(m=>m.cach.includes('generateContent')).map(m=>m.ten);
    const L=[...UU.filter(x=>M.includes(x)),...M.filter(x=>!UU.includes(x)&&/^gemini-(\d[\d.]*-)?flash(-lite)?(-latest)?$/.test(x)).sort().reverse()].slice(0,5); if(!L.length) throw oops('model_gone'); set({key,list:L,song:locSong(A),tai:locTai(A)}); for(const k of ['gem-songhet','gt-day','gt-ghi']) ls.set(k,null); return L;
  }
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
  return {get,set,on,nho,connect,song,tai,goi,oops};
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
  const LUAT=`You make subtitles for a Vietnamese beginner who learns English from short video clips. Listen to the video and write down every spoken line, in order, word for word.

For each line give:
- a, b: when the line starts and ends in the video, as MM:SS.s, for example 01:07.4. a is the moment the first word starts, b the moment the last word ends. Be exact to a few tenths of a second, because the learner replays single lines with these times.
- en: exactly what is said, with normal spelling and punctuation. Keep contractions and spoken forms such as gonna, wanna, 'cause. Do not correct, shorten, or add anything that is not said.
- vi: what a skilled Vietnamese film subtitler would write for this line in this scene. Natural spoken Vietnamese, same feeling, true to the meaning. Pick the pronouns (anh, em, cậu, tớ, bố, mẹ, con, bạn, tôi) from who is talking to whom and keep them the same all the way through. Translate idioms and jokes by meaning, not word by word.
- n: only when the line has an idiom, slang or phrasal verb that a beginner cannot work out from the single words: a short note in Vietnamese, "expression: meaning". Otherwise an empty string.

Rules:
- One line is one sentence or one phrase by one speaker, at most about 12 words and 6 seconds. Split a long sentence at a natural pause. Never put two speakers in one line.
- Leave out sung lyrics, laughter, music and other sounds. Do not describe the picture.
- Trust what you hear more than captions or text on the screen. Spell names the usual way.
- If a line cannot be heard, leave it out. Never invent speech. If nobody speaks, return an empty list.`;
  const DANG={type:'ARRAY',items:{type:'OBJECT',properties:{a:{type:'STRING'},b:{type:'STRING'},en:{type:'STRING'},vi:{type:'STRING'},n:{type:'STRING'}},required:['a','b','en','vi'],propertyOrdering:['a','b','en','vi','n']}};
  // yêu cầu gửi đi. muc 0: đủ mọi tuỳ chọn; bản Gemini nào không hiểu thì hạ xuống 1 (bỏ tuỳ chọn mới), 2 (bỏ cả khuôn dạng)
  const than=(s,tu,den,muc,am)=>{
    if(am) return {systemInstruction:{parts:[{text:LUAT}]},contents:[{role:'user',parts:[{inlineData:{mimeType:am.mime,data:am.data}},{text:`The clip is given as sound only, without the picture. Make the lines for all of it. Count the times from the start of this audio.${muc>1?'\nAnswer with only a JSON array of objects with the string fields a, b, en, vi, n.':''}`}]}],generationConfig:{responseMimeType:'application/json',...(muc<2?{responseSchema:DANG}:{}),...(muc?{}:{thinkingConfig:{thinkingLevel:'MEDIUM'}})}};
    const cat=den?{startOffset:tu.toFixed(1)+'s',endOffset:den.toFixed(1)+'s'}:{}, v={fileData:{fileUri:'https://www.youtube.com/watch?v='+s.id}}; if(!muc){ v.mediaProcessing='STATIC'; v.videoMetadata={...cat,contentLayers:['FRAMES','AUDIO','TRANSCRIPT']} } else if(den) v.videoMetadata=cat;
    const cau=`${s.title?`The learner's app calls this clip "${s.title}".\n`:''}${den?`Make the lines for the part from ${mmss(tu)} to ${mmss(den)} only. Count the times from the start of the full video.`:`Make the lines for the whole video, ${mmss(s.dur)} long.`}${muc>1?'\nAnswer with only a JSON array of objects with the string fields a, b, en, vi, n.':''}`;
    return {systemInstruction:{parts:[{text:LUAT}]},contents:[{role:'user',parts:[v,{text:cau}]}],generationConfig:{responseMimeType:'application/json',...(muc<2?{responseSchema:DANG}:{}),...(muc?{}:{mediaResolution:'MEDIA_RESOLUTION_LOW',thinkingConfig:{thinkingLevel:'MEDIUM'}})}};
  };
  const bao=s=>N.get(s.id)?.forEach(f=>f(s));
  const nap=id=>{ let p=S.get(id); if(!p) S.set(id,p=khoChu.lay(id).then(r=>({id,tep:id.startsWith('tep:')?id.slice(4):'',duoc:false,L:r?.L||[],den:r?.den||0,xong:!!r?.xong,dur:r?.dur||0,title:'',ac:null,loi:null,cho:0,tu:0,toi:0}))); return p };
  // theo dõi phụ đề của một video: f nhận trạng thái mỗi khi có gì mới. Trả về hàm thôi theo dõi
  const theo=(id,title,f)=>{ let bo=false; const g=s=>{ if(!bo) f(s) }; if(!N.has(id)) N.set(id,new Set()); N.get(id).add(g); nap(id).then(s=>{ if(title) s.title=title; g(s) }); return ()=>{ bo=true; N.get(id)?.delete(g) } };
  // xếp lại theo giờ, câu nào lấn sang câu sau thì cắt bớt
  const don=(L,dur)=>{ L.sort((x,y)=>x.a-y.a); L.forEach((x,i)=>{ const y=L[i+1]; if(y&&x.b>y.a) x.b=Math.max(x.a+.3,y.a); if(dur) x.b=Math.min(x.b,dur) }) };
  // đi lần lượt qua các bản Gemini miễn phí: bản nào hết lượt, đã ngừng hay từ chối thì sang bản sau
  async function viet(s,tu,den,cu){
    const c=gem.get(), M=(c.list||[]).filter(m=>!(c.het?.[m]>Date.now())); let loi=gem.oops(c.key?'gem_het':'key_bad'), chan=0; const am=s.tep?await tepMay.tieng(s.tep,tu,den||Infinity):null; // video trong máy: gửi phần tiếng, giờ đếm từ đầu mẩu tiếng
    for(const m of M){ let muc=c.muc?.[m]||0, lan=0; for(;;){
      const nhat=nhatKhoi(), cuoi=cu.at(-1)?.b||0; let bu=null; s.L.length=0; s.L.push(...cu); s.den=tu; bao(s);
      const them=t=>{ let moi=false; for(const o of nhat(t)){ let a=giayCua(o.a), b=giayCua(o.b); const en=String(o.en||'').trim(); if(!isFinite(a)||!/[a-z0-9]/i.test(en)) continue; bu??=am?am.tu:den&&a<tu-3?tu:0; a+=bu; b=isFinite(b)?b+bu:a+wordsOf(en).length*.4; if(a<cuoi-.4||s.dur&&a>s.dur+1||den&&a>=den) continue; b=clamp(b,a+.4,a+12); s.L.push({a:+a.toFixed(2),b:+b.toFixed(2),t:en,vi:String(o.vi||'').trim(),...(o.n?.trim?.()?{n:o.n.trim()}:{})}); s.den=Math.max(s.den,b); moi=true } if(moi) bao(s) };
      try{ const r=await gem.goi(m,than(s,tu,den,muc,am),{signal:s.ac.signal,onText:them}); if(r.text.trim()&&!/[\]}]/.test(r.text)) throw gem.oops('gem_la',r.text.slice(0,80)); return {m,dut:r.het==='MAX_TOKENS'&&s.L.length>cu.length} }
      catch(e){ if(s.ac.signal.aborted) throw e; loi=e;
        if(e.code==='gem_400'&&muc<2){ gem.nho(m,{muc:++muc}); continue }
        if(e.code==='gem_cho'&&lan<2&&e.cho<=90){ lan++; s.cho=Date.now()+(e.cho||20)*1000; bao(s); await wait((e.cho||20)*1000+400); s.cho=0; continue }
        if(e.code==='gem_ban'&&!lan){ lan++; await wait(2500); continue }
        if(e.code==='gem_het') gem.nho(m,{het:Math.min(thayG.lucLai(),Date.now()+3*3600e3)}); if(['key_bad','key_denied','gem_vung','gem_video','offline'].includes(e.code)||e.code==='gem_chan'&&chan++) throw e; break } } }
    throw loi;
  }
  async function lam(s){
    if(s.ac||s.xong||!gem.on()||!s.dur) return; const tu=s.den, den=tu||s.dur>(s.tep?360:LIEN)?(s.dur-tu<KHUC+60?s.dur:tu+KHUC):0, cu=s.L.slice(); s.ac=new AbortController(); s.loi=null; s.tu=tu; s.toi=den||s.dur; bao(s);
    try{ const r=await viet(s,tu,den,cu); don(s.L,s.dur); if(!r.dut) s.den=s.toi; s.xong=s.den>=s.dur-1; await khoChu.cat({id:s.id,L:s.L,den:s.den,xong:s.xong,dur:s.dur,m:r.m,d:Date.now()}); if(s.xong) ls.set('phude',[...new Set([...ls.get('phude',[]),s.id])].slice(-900)) }
    catch(e){ if(!s.ac.signal.aborted){ s.loi=e; if(s.L.length>cu.length&&e.code!=='gem_la') don(s.L,s.dur) } } // làm dở giữa chừng: câu nào đã về thì giữ, lần sau làm tiếp từ đó
    s.ac=null; s.cho=0; bao(s);
  }
  // khung video gọi đều đặn: cần thì tự làm khúc tiếp theo
  const can=(s,t,dur)=>{ if(!s||s.ac||s.xong||s.loi||!gem.on()||s.den&&t<s.den-100||s.tep&&!s.den&&!s.duoc) return; s.dur=dur; lam(s) };
  const lai=s=>{ if(s&&!s.ac){ s.loi=null; bao(s); lam(s) } };
  // video trong máy là của riêng bạn: chỉ gửi tiếng đi khi bạn bấm, mỗi video hỏi một lần
  const dongY=(s,dur)=>{ if(!s) return; s.duoc=true; if(dur) s.dur=dur; bao(s); if(gem.on()) lai(s) };
  const quen=async id=>{ const p=S.get(id); S.delete(id); if(p) (await p).ac?.abort(); await khoChu.bo(id); ls.set('phude',ls.get('phude',[]).filter(x=>x!==id)) };
  const go=f=>{ for(const p of S.values()) p.then(s=>{ if(s.loi&&f(s.loi.code)){ s.loi=null; bao(s) } else if(f('')) bao(s) }) };
  // chữ lệch tiếng thì dịch cả bài sớm hơn hoặc muộn hơn một chút; làm lại từ đầu khi cần
  const cat=s=>khoChu.cat({id:s.id,L:s.L,den:s.den,xong:s.xong,dur:s.dur,d:Date.now()});
  const dich=(s,x)=>{ for(const o of s.L){ o.a=Math.max(0,+(o.a+x).toFixed(2)); o.b=Math.max(.4,+(o.b+x).toFixed(2)) } cat(s); bao(s) };
  const lamLai=s=>{ if(s.ac) return; Object.assign(s,{den:0,xong:false,loi:null}); s.L.length=0; ls.set('phude',ls.get('phude',[]).filter(x=>x!==s.id)); bao(s); lam(s) };
  // app đang rảnh thì làm trước phụ đề cho video của bài hôm nay, để mở ra là có. Mỗi ngày nhiều nhất 3 video
  async function chuanBi(){
    if(!tube.co||!gem.on()||document.hidden||navigator.connection?.saveData) return; for(const x of planOf(TODAY)){ const v=vid(x.a), id=ytId(v), d=ls.get('phude-san',{}), n=d.d===TODAY?d.n:0; if(!id||!v.sec||isDone(x)||rap.ok(v)||n>=3) continue;
      const s=await nap(id); if(s.xong||s.den||s.ac||s.loi) continue; ls.set('phude-san',{d:TODAY,n:n+1}); s.title=v.t; s.dur=v.sec; await lam(s); if(s.loi) return }
  }
  setTimeout(chuanBi,7000); hearBus('phude',()=>setTimeout(chuanBi,3000));
  hearBus('phude',()=>go(c=>!c||/^key|gem_het|model_gone/.test(c))); const lai1=()=>{ if(!document.hidden) go(c=>c==='offline') }; document.addEventListener('visibilitychange',lai1); addEventListener('online',lai1);
  return {theo,can,lai,dongY,quen,dich,lamLai,co:id=>ls.get('phude',[]).includes(id),dem:()=>ls.get('phude',[]).length,async xoa(){ await khoChu.xoa(); ls.set('phude',null); S.clear(); tell('phude') }};
})();
// dòng báo nằm dưới khung video
const pdTin = s=>{
  if(!s) return ''; if(s.ac){ const p=Math.round(clamp((s.den-s.tu)/Math.max(1,s.toi-s.tu),0,1)*100); return `<p><b>${s.cho>Date.now()?'Google bảo đợi một chút…':p?`Đang làm phụ đề Anh + Việt: ${p}%`:'Gemini đang nghe video…'}</b> Cứ xem trước, chữ tự hiện.</p><span class="bar"><i style="width:${Math.max(3,p)}%"></i></span>` }
  if(s.loi) return `<p class="note">${esc(s.tep?gemFail(s.loi).replace(/ (Giờ xem|Xem) tạm bằng chữ của YouTube\./,''):gemFail(s.loi))}</p><div class="btns">${/^key/.test(s.loi.code)?`<button type="button" class="btn soft sm" data-y="khoa">${ico('key')}<span>Dán khoá khác</span></button>`:`<button type="button" class="btn soft sm" data-y="pdlai">${ico('redo')}<span>Thử lại</span></button>`}</div>`;
  if(s.xong) return s.L.length?'<p class="tip">Phụ đề do Gemini nghe và dịch, có thể sai vài chỗ.</p>':'<p class="tip">Video này không có lời nói.</p>';
  if(s.tep) return s.den||s.duoc&&gem.on()?'':`<button type="button" class="btn" data-y="lamcd">${ico('cc')}<span>Làm phụ đề Anh + Việt</span></button><p class="tip">App gửi phần tiếng của video này tới Google để chép lời và dịch. Bản miễn phí cho phép Google dùng lại nội dung gửi lên, nên đừng gửi video riêng tư.</p>`;
  return gem.on()?'':`<button type="button" class="btn sm" data-y="khoa">${ico('cc')}<span>Bật phụ đề Anh + Việt</span></button><p class="tip">Miễn phí, bật một lần cho mọi video. ${CHUGO.has(s.id)?'Giờ xem tạm từng thứ tiếng: chữ Anh do kênh tự gõ nên đúng, chữ Việt là bản YouTube dịch.':'Giờ xem tạm chữ của YouTube, do máy nghe nên hay sai.'}</p>`;
};

// ---- ô dán khoá: dùng trong tờ giấy nổi dưới video, trang #phu-de và Cài đặt ----
const pdBox = {msg:'',tot:false,ban:false,hien:false};
const pdHTML = kieu=>{ const noi=kieu==='noi'; // noi: ô này nằm trong tờ bật trò chuyện (mienphi.js), nên không kể chuyện phụ đề
  const m=pdBox.msg?`<p class="note ${pdBox.tot?'good':''}" role="status">${esc(pdBox.msg)}</p>`:'', giu=noi?'<p class="tip">Khoá chỉ nằm trong máy này và chỉ gửi tới Google. Đừng gửi khoá cho ai.</p>':'<p class="tip">Khoá chỉ nằm trong máy này và chỉ gửi tới Google. App gửi cho Google đường dẫn video công khai, không gửi sổ học của bạn. Video trong máy thì chỉ gửi phần tiếng, khi bạn bấm làm phụ đề. Đừng gửi khoá cho ai.</p>';
  if(gem.on()) return `<p class="state on"><b>Đang bật.</b> Video YouTube nào trong app cũng có phụ đề Anh và Việt, video bạn chọn từ máy cũng vậy.</p><p>${phu.dem()?`Đã có phụ đề cho ${phu.dem()} video, cất trên máy này.`:'Video đầu tiên mất khoảng một phút. Làm xong thì cất trên máy này, lần sau hiện ngay.'}</p>${m}<div class="btns"><button type="button" class="btn line" data-g="thu" ${pdBox.ban?'disabled':''}>${ico('redo')}<span>${pdBox.ban?'Đang thử khoá…':'Kiểm tra lại'}</span></button><button type="button" class="btn line" data-g="xoa">Xoá khoá khỏi máy này</button></div>${giu}`;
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
const pdMo = ()=>sheet('<div class="wsheet"><h2>Phụ đề Anh và Việt</h2><div class="pdb"></div></div>',d=>pdGan($('.pdb',d),()=>setTimeout(shut,1400)));
// nói theo một câu trong video: nghe đúng câu đó, nói lại, máy chấm từng từ
const pdNoi = (x,nghe)=>sheet('<div class="wsheet"><h2>Nói theo câu này</h2><div class="sb" data-live></div></div>',d=>{ sayBox($('.sb',d),x.t,{vi:x.vi,mau:nghe,dung:()=>tube.pause()}); nghe(); d.onclose=()=>{ silence(); tube.pause(); d.onclose=null } });
ROOMS['phu-de']={open(root){
  const el=frame(root,{title:'Phụ đề Anh và Việt',sk:'nghe',lead:'Mọi video YouTube trong app có chữ Anh to, chữ Việt nhỏ ở dưới, khớp từng câu. Bấm vào từ nào là xem nghĩa từ đó.',back:['#nghe','Nghe']});
  el.innerHTML='<div class="card pdb pdt"></div><div class="btns"></div>'; const nut=()=>{ $('.btns:last-child',el).innerHTML=gem.on()?`<a class="btn big" href="#phim-${nextFilm()}">${ico('film')}<span>Mở một cảnh phim</span></a>`:'' }; pdGan($('.pdb',el),nut); nut();
}};

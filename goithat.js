// Gọi thật: tiếng nói của bạn đi thẳng tới Google Gemini, Bara nghe luôn giọng bạn rồi đáp ngay bằng giọng tự nhiên (Gemini Live, nối qua WebSocket).
// Dùng chung khoá Gemini với phần phụ đề, và chỉ chạy khi bạn đã bấm đồng ý. Micro chỉ mở trong lúc gọi; lúc Bara đang nói, lúc đang mở một tờ giấy hay app đang đọc mẫu thì không gửi tiếng đi.
// Không gọi được (hết lượt, Google đổi bản, mạng chặn) thì phòng trò chuyện quay về cách cũ: đổi lời nói thành chữ, trả lời bằng giọng của máy.
const goiThat = (()=>{
  const WS='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent', AC=window.AudioContext||window.webkitAudioContext;
  const het=()=>{ const x=ls.get('gem-songhet',null); return x?.den>Date.now()?x.vi:'' }, may=()=>!!(window.WebSocket&&AC&&navigator.mediaDevices?.getUserMedia), co=()=>SOLO&&thayG.on()&&!link.on()&&may(), duoc=()=>co()&&ls.get('gem-song',null)!==0&&!het();
  // giọng của từng vai, đổi được cho từng người trong tờ mở ra khi bấm vào mặt người đó
  const GIONG=[['Puck','Nam, vui'],['Charon','Nam, trầm'],['Aoede','Nữ, nhẹ'],['Sulafat','Nữ, ấm'],['Kore','Nữ, rõ']], VAI={m1:'Puck',m2:'Charon',m3:'Orus',w1:'Aoede',w2:'Leda',w3:'Kore',w4:'Zephyr',w5:'Sulafat'}, giong=(id,v)=>ls.get('pvs',{})[id]||VAI[v]||'Puck';
  const b64=u=>{ let s=''; for(let i=0;i<u.length;i+=8192) s+=String.fromCharCode.apply(null,u.subarray(i,i+8192)); return btoa(s) }, tu64=s=>{ const b=atob(s), u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u };
  const song32=u=>{ const v=new DataView(u.buffer,u.byteOffset,u.byteLength&~1), f=new Float32Array(v.byteLength>>1); for(let i=0;i<f.length;i++) f[i]=v.getInt16(i*2,true)/32768; return f }, ghiHet=e=>{ const ph={gem_het:60,model_gone:360,key_bad:10,gem_vung:60}[e.code]; if(ph) ls.set('gem-songhet',{den:Date.now()+ph*6e4,vi:e.code}) }; // mấy lỗi này thử lại ngay cũng vô ích, nên nghỉ chừng đó phút
  // đổi tiếng micro về 16 kHz như Google cần: mỗi mẫu mới là trung bình của các mẫu cũ nằm trong khoảng đó
  const giam=tu=>{ const r=tu/16000; let dem=new Float32Array(0), vi=0; return f=>{ const a=new Float32Array(dem.length+f.length); a.set(dem); a.set(f,dem.length); const n=Math.max(0,Math.floor((a.length-vi)/r)), o=new Int16Array(n); for(let i=0;i<n;i++){ const s=vi+i*r, e=s+r; let t=0, w=0; for(let k=Math.floor(s);k<e&&k<a.length;k++){ const g=Math.min(k+1,e)-Math.max(k,s); t+=a[k]*g; w+=g } o[i]=clamp(w?t/w:0,-1,1)*32767 } const x=vi+n*r, c=Math.floor(x); dem=a.slice(c); vi=x-c; return o } };
  // Google đóng đường dây thì kèm một mã và một câu lý do
  const loiDong=e=>{ const m=String(e.reason||''); return gem.oops(/api.?key/i.test(m)?'key_bad':/location is not supported/i.test(m)?'gem_vung':/quota|exhaust|billing|rate.?limit|exceeded/i.test(m)?'gem_het':/not found|not supported for bidi/i.test(m)?'model_gone':e.code===1007||e.code===1008||/invalid|unknown name|unsupported|not supported/i.test(m)?'gem_400':navigator.onLine===false?'offline':'song_dut',m,{ma:e.code}) };
  // mở một đường dây: gửi lời dặn, đợi Google báo sẵn sàng. muc 0: đủ mục, 1: bớt các mục tinh chỉnh, 2: bỏ cả giọng chọn sẵn
  const noi=(model,o,muc)=>new Promise((ok,no)=>{
    let san=false, minhDong=false; const ws=new WebSocket(WS+'?key='+encodeURIComponent(gem.get().key||'')), hen=setTimeout(()=>hong(gem.oops('song_dut','qua lau')),12000), hong=e=>{ clearTimeout(hen); minhDong=true; try{ ws.close() }catch{} if(!san){ san=true; no(e) } }; ws.binaryType='arraybuffer';
    ws.onopen=()=>ws.send(JSON.stringify({setup:o.dat?o.dat(model,muc):{model:'models/'+model,generationConfig:{responseModalities:['AUDIO'],...(muc<2&&o.giong?{speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:o.giong}}}}:{})},systemInstruction:{parts:[{text:o.sys}]},inputAudioTranscription:muc<1?{languageCodes:['en-US','vi-VN']}:{},outputAudioTranscription:{},...(muc<1?{realtimeInputConfig:{automaticActivityDetection:{prefixPaddingMs:300,silenceDurationMs:o.cho}}}:{})}}));
    ws.onmessage=e=>{ let j; try{ j=JSON.parse(typeof e.data==='string'?e.data:new TextDecoder().decode(e.data)) }catch{ return } if(j.setupComplete&&!san){ san=true; clearTimeout(hen); ok({ban:model,muc,dem:()=>ws.bufferedAmount,gui:x=>{ if(ws.readyState===1) ws.send(JSON.stringify(x)) },thoi:()=>{ minhDong=true; try{ ws.close(1000) }catch{} }}) } o.tin(j) };
    ws.onclose=e=>{ const l=loiDong(e); if(!san) hong(l); else if(!minhDong) o.dong(l) };
  });
  // o.ds: danh sách bản riêng, o.dat: lời mở đầu riêng (tainghe.js)
  // thử lần lượt các bản gọi được; bản nào chê một mục cài đặt thì bớt mục đó rồi thử lại, và nhớ cho lần sau
  async function goi(o){ let loi=gem.oops('model_gone'); for(const m of o.ds||await gem.song()){ for(let muc=gem.get().smuc?.[m]||0;muc<3;muc++){ try{ const d=await noi(m,o,muc); if(muc&&gem.get().smuc?.[m]!==muc) gem.nho(m,{smuc:muc}); return d }catch(e){ loi=e; if(e.code!=='gem_400') break } } if(!['model_gone','gem_400','gem_het'].includes(loi.code)) break } throw loi }
  const TAI=`registerProcessor('fl-mic',class extends AudioWorkletProcessor{constructor(){super();this.b=[];this.n=0}process(i){const c=i[0]&&i[0][0];if(c){this.b.push(c.slice());this.n+=c.length;if(this.n>=sampleRate/20){const o=new Float32Array(this.n);let k=0;for(const x of this.b){o.set(x,k);k+=x.length}this.port.postMessage(o,[o.buffer]);this.b=[];this.n=0}}return true}})`;
  // lấy tiếng micro ra từng mẩu 50 phần nghìn giây: f(tiếng 16 kHz, độ to). Máy cũ chưa có bộ xử lý mới thì dùng cách cũ
  async function hut(cx,nguon,f){ const xuong=giam(cx.sampleRate), cam0=cx.createGain(), nhan=a=>{ let t=0; for(let i=0;i<a.length;i++) t+=a[i]*a[i]; f(xuong(a),Math.sqrt(t/a.length)) }; let n; cam0.gain.value=0; cam0.connect(cx.destination);
    try{ const u=URL.createObjectURL(new Blob([TAI],{type:'text/javascript'})); await cx.audioWorklet.addModule(u); URL.revokeObjectURL(u); n=new AudioWorkletNode(cx,'fl-mic'); n.port.onmessage=e=>nhan(e.data) }
    catch{ if(cx.state==='closed') return null; n=cx.createScriptProcessor(2048,1,1); n.onaudioprocess=e=>nhan(e.inputBuffer.getChannelData(0).slice()) } nguon.connect(n); n.connect(cam0); return n }
  const phien=t=>{ try{ if(navigator.audioSession) navigator.audioSession.type=t }catch{} };

  // Một cuộc gọi. Phải gọi ngay trong cú bấm thì iPhone mới cho mở loa.
  // o: sys() lời dặn kèm những gì đã nói; dau câu dặn mở đầu; giong; cho: ngừng bao lâu thì coi là nói xong; mic: có mở micro không
  // o gọi lại: trang('noi'|'bara'|'nghe'|'nghi'|'cam'), ban(chữ bạn nói), bara(chữ), luot({ban,bara,tieng,doc}), muc(0–1), im() lặng lâu, lang() không nghe ra, micHong(mã), hong(lỗi)
  function mo(o){
    phien(o.mic?'play-and-record':'playback'); const cx=new AC({latencyHint:'interactive'}), ra=cx.createGain(), dang=new Set(); ra.connect(cx.destination); cx.resume?.()?.catch?.(()=>{}); { const s=cx.createBufferSource(); s.buffer=cx.createBuffer(1,1,24000); s.connect(ra); s.start(0) }
    let day=null, xong=false, tt='', cam=!o.mic, luong=null, nut=null, khoa=null, sapDut=false, dut=0, luc=0, tc=0, tn=0, tan=0, td=0, anLuc=0, roi=performance.now(), nhac=false, chuGui='';
    let ban='', bara='', T24=[], coLuot=false, cuoiLuot=false, hetLuot=true, bo=false, cho1=false, doDang=false, dangNoi=false, doc=null, sau=0, gom=[], gomN=0; // lượt đang diễn ra
    let nen=.004, noiN=0, coTieng=false, cuoi=0, nghiTu=0, giuc=false, g16=[], g16N=0; // tai nghe phía máy này
    const trang=t=>{ if(xong||tt===t) return; tt=t; if(t==='nghi'){ nghiTu=performance.now(); giuc=false } if(t==='bara') nhac=false; o.trang(t) }, thucLoa=()=>{ if(!xong&&!document.hidden&&cx.state!=='running') cx.resume?.()?.catch?.(()=>{}) };
    // ---- loa: các mẩu tiếng tới đâu xếp hàng phát tới đó ----
    const xep=f=>{ const b=cx.createBuffer(1,f.length,24000); b.getChannelData(0).set(f); const s=cx.createBufferSource(); s.buffer=b; s.connect(ra); const t=Math.max(cx.currentTime+(dang.size?.01:.1),sau); s.start(t); sau=t+b.duration; dang.add(s); s.onended=()=>{ dang.delete(s); if(!dang.size) can() } };
    const day1=()=>{ if(!gomN) return; const f=new Float32Array(gomN); let k=0; for(const x of gom){ f.set(x,k); k+=x.length } gom=[]; gomN=0; xep(f) };
    const nhan=u=>{ const f=song32(u); if(f.length<4) return; T24.push(f); gom.push(f); gomN+=f.length; if(gomN>=2400) day1() };
    const imLoa=()=>{ gom=[]; gomN=0; for(const s of dang){ s.onended=null; try{ s.stop() }catch{} } dang.clear(); sau=0; lipStop(); lipHet=0; lipCho='' };
    const can=()=>{ if(!hetLuot||xong) return; lipStop(); clearTimeout(tn); tn=setTimeout(nghe,260) }; // phát hết, đợi tiếng vọng tan rồi mới mở tai
    // miệng Bara nhép theo lời, lời tới từng mẩu
    let lipHet=0, lipCho=''; const nhep=t=>{ lipCho+=t; const n=performance.now(); if(n<lipHet||!/\s\S/.test(lipCho)) return; const c=lipCho; lipCho=''; lipHet=n+lipMs(c)/1.05; lipSync(c,1.05,true) };
    function nghe(){ if(xong||!hetLuot||dang.size) return; chot(); coTieng=false; noiN=0; g16=[]; g16N=0; if((!day||sapDut)&&(!cam||doDang)) return noiLai(); trang(cam?'cam':'nghe') }
    // hết một lượt: chữ hai bên và tiếng của Bara được chốt lại. Đợi một chút vì chữ có khi tới sau tiếng
    function chot(){ clearTimeout(tc); cuoiLuot=false; if(!coLuot) return; coLuot=false; const R={ban:ban.trim(),bara:bara.trim(),tieng:T24.length?nhip.wav(T24,24000):null,doc}; ban=bara=''; T24=[]; doc=null; o.luot(R) }
    function tin(j){
      if(j.goAway) sapDut=true; const c=j.serverContent; if(!c||xong) return;
      const it=c.inputTranscription?.text||'', tam=c.interimInputTranscription?.text||''; if(it) ban+=it; if((ban+tam).trim()&&(it||tam)) o.ban((ban+(it?'':tam)).trim());
      if(c.interrupted){ imLoa(); bo=false }
      const A=(c.modelTurn?.parts||[]).map(p=>p.inlineData).filter(d=>d?.data); if(A.length&&!bo){ if(cuoiLuot) chot(); if(hetLuot){ hetLuot=false; coLuot=true; coTieng=cho1=false; chuGui=''; clearTimeout(td); clearTimeout(tn); trang('bara') } for(const d of A) nhan(tu64(d.data)) }
      const ot=c.outputTranscription?.text||''; if(ot&&!bo){ coLuot=true; bara+=ot; if(!doc) o.bara(bara.trim()); nhep(ot) }
      if(c.generationComplete||c.turnComplete||c.interrupted){ const co1=coLuot; if(co1||tt==='nghi') clearTimeout(td); hetLuot=true; bo=cho1=false; day1(); if(co1){ cuoiLuot=true; clearTimeout(tc); tc=setTimeout(chot,350) } if(!dang.size&&(co1||tt==='nghi')) can() }
    }
    // ---- đường dây: đứt thì nối lại, kèm những gì đã nói ----
    async function noiDay(){ const me={}, d=await goi({sys:o.sys(),giong:o.giong(),cho:o.cho,tin:j=>{ if(day===me) tin(j) },dong:e=>{ if(day===me) matDay(e) }}); if(xong) return d.thoi(); day?.thoi(); Object.assign(me,d); day=me; sapDut=false; luc=performance.now() }
    function matDay(e){ day=null; if(['key_bad','gem_het','gem_vung'].includes(e.code)) return hong(e); if(tt==='cam'&&hetLuot&&!dang.size) return; if(performance.now()-luc>20000) dut=0; if(++dut>3) return hong(e); doDang=coTieng||tt==='nghi'; hetLuot=true; bo=false; day1(); if(!dang.size) nghe() }
    async function noiLai(cau){ if(dangNoi) return; dangNoi=true; const dd=doDang; doDang=false; if(dd) cau=cau||chuGui; trang('noi'); try{ await noiDay() }catch(e){ return hong(e) }finally{ dangNoi=false } if(xong) return; if(cau) return bao(cau); if(!dd) return trang(cam?'cam':'nghe'); bao('(The line dropped for a second and is back now. In one short sentence, kindly ask the learner to say the last thing again.)') }
    // nhắn cho Bara bằng chữ rồi đợi đáp. Lâu quá không thấy gì thì nhắn lại bằng đường khác, vẫn không được thì thôi
    const bao=t=>{ cho1=true; day?.gui({clientContent:{turns:[{role:'user',parts:[{text:t}]}],turnComplete:true}}); trang('nghi'); clearTimeout(td); td=setTimeout(()=>{ if(xong||tt!=='nghi') return; day?.gui({realtimeInput:{text:t}}); td=setTimeout(()=>{ if(!xong&&tt==='nghi') hong(gem.oops('song_dut','khong dap')) },9000) },8000) }, dua=t=>{ if(day&&!sapDut) bao(t); else noiLai(t) };
    // ---- micro ----
    async function moMic(){ if(luong) return; const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}); if(xong) return st.getTracks().forEach(t=>t.stop()); luong=st; nut=await hut(cx,cx.createMediaStreamSource(st),mau) }
    function mau(p,to){
      if(xong) return; const n=performance.now(), mo1=!!day&&!cam&&!cho1&&(tt==='nghe'||tt==='nghi')&&!talking&&!$('#sheet')?.open&&!document.hidden; o.muc(mo1?Math.min(1,to*8):0); if(!mo1) return;
      // đoán bạn còn nói hay đã ngừng, chỉ để đổi chữ trên màn hình. Lúc nào bạn nói xong là do Google quyết định
      nen=to<nen?to*.25+nen*.75:Math.min(nen*1.004,.05); if(to>Math.max(.012,nen*3.2)){ cuoi=n; if(++noiN>=3){ coTieng=true; if(tt==='nghi') trang('nghe') } } else noiN=Math.max(0,noiN-.5);
      if(tt==='nghe'&&coTieng&&n-cuoi>o.cho+300) trang('nghi'); if(tt==='nghi'){ if(!giuc&&n-nghiTu>7000){ giuc=true; day.gui({realtimeInput:{audioStreamEnd:true}}) } else if(n-nghiTu>15000){ coTieng=false; trang('nghe'); o.lang() } }
      g16.push(p); g16N+=p.length; if(g16N<1600) return; const a=new Int16Array(g16N); let k=0; for(const x of g16){ a.set(x,k); k+=x.length } g16=[]; g16N=0; day.gui({realtimeInput:{audio:{data:b64(new Uint8Array(a.buffer)),mimeType:'audio/pcm;rate=16000'}}});
    }
    // ---- giữ màn hình sáng, rời app thì dừng ----
    const sang=()=>{ try{ navigator.wakeLock?.request('screen').then(k=>{ xong?k.release():khoa=k },()=>{}) }catch{} }, an=()=>{ clearTimeout(tan); if(document.hidden){ anLuc=Date.now(); tan=setTimeout(()=>hong(gem.oops('song_an')),45000) } else if(anLuc&&Date.now()-anLuc>45000) hong(gem.oops('song_an')); else { thucLoa(); sang() } }; document.addEventListener('visibilitychange',an); sang();
    cx.onstatechange=thucLoa;
    // cứ hai giây ngó một lần: loa còn chạy không, bạn im đã lâu chưa. Im 12 giây thì nhắc cách gỡ bí, im 3 phút thì cúp máy
    const canh=setInterval(()=>{ const n=performance.now(); thucLoa(); if(dang.size&&cx.currentTime>sau+1){ dang.clear(); can() } if(tt!=='nghe'&&tt!=='cam'){ roi=n; return } const im=n-Math.max(roi,cuoi); if(tt==='nghe'&&!coTieng&&im>12000&&!nhac){ nhac=true; o.im() } if(im>180000){ if(tt==='nghe') return hong(gem.oops('song_im')); try{ khoa?.release() }catch{} khoa=null } },2000);
    function thoi(){ if(xong) return; xong=true; for(const x of [tc,tn,tan,td]) clearTimeout(x); clearInterval(canh); imLoa(); day?.thoi(); day=null; try{ nut?.disconnect() }catch{} luong?.getTracks().forEach(t=>t.stop()); luong=null; document.removeEventListener('visibilitychange',an); cx.onstatechange=null; cx.close?.()?.catch?.(()=>{}); try{ khoa?.release() }catch{} phien('auto') }
    function hong(e){ if(xong) return; chot(); ghiHet(e); thoi(); o.hong(e) }
    const micLoi=e=>{ cam=true; o.micHong(/NotAllowed|Security/.test(e?.name)?'denied':'nomic') };
    // micro và đường dây mở cùng lúc; đủ cả hai thì Bara nói trước
    trang('noi'); (async()=>{ const M=o.mic?moMic().catch(micLoi):0, D=noiDay(); D.catch(()=>{}); await M; try{ await D }catch(e){ return hong(e) } if(!xong) bao(o.dau()) })();
    return {thoi, get tt(){ return tt },
      xong(){ thucLoa(); if(tt==='nghe'&&day){ day.gui({realtimeInput:{audioStreamEnd:true}}); trang('nghi') } }, // bấm nút báo đã nói xong, khỏi đợi hết khoảng lặng
      chen(){ thucLoa(); if(tt!=='bara') return; if(!hetLuot) bo=true; hetLuot=true; imLoa(); clearTimeout(tc); chot(); can() }, // bấm để nói chen
      gui(t){ thucLoa(); if(tt==='noi') return false; if(tt==='bara') this.chen(); chot(); clearTimeout(tn); ban=chuGui=t; o.ban(t); dua(t); return true },
      doc(t){ thucLoa(); if(tt==='noi'||tt==='nghi') return false; if(tt==='bara') this.chen(); chot(); clearTimeout(tn); doc=t; dua(`(The learner wants to hear how this sounds. Say only this, once, clearly and a little slowly, and add nothing: "${t}")`); return true },
      async mic(on){ cam=!on; thucLoa(); if(on&&!luong){ phien('play-and-record'); try{ await moMic() }catch(e){ return micLoi(e) } } if(!on&&coTieng&&tt==='nghe') day?.gui({realtimeInput:{audioStreamEnd:true}}); coTieng=false; if(tt==='nghe'||tt==='cam') nghe() },
      doi(){ sapDut=true; if(tt==='nghe'||tt==='cam') nghe() }}; // đổi giọng: nối lại ngay khi rảnh
  }
  // ---- đọc mẫu: câu thầy AI vừa nghĩ ra và từ chưa thu sẵn cũng đọc bằng giọng tự nhiên này, thay cho giọng máy ----
  // Chỉ gửi chữ, không mở micro. Đọc rồi thì cất tiếng vào máy, lần sau bấm là có ngay, không tốn lượt. Đọc sai chữ thì bỏ, để giọng máy đọc.
  const LOIDOC=()=>`You are the reading voice of an English learning app. Every message gives you one line. Say exactly that line, word for word, once, in clear and natural ${conf('accent')==='uk'?'British':'American'} English, warm and unhurried, like a friendly teacher. Never answer the line. Never add, drop, explain or translate anything.`;
  const khoDoc=(()=>{ let db=null; const mo=()=>db??=new Promise((ok,no)=>{ const r=indexedDB.open('fluentia-tieng',1); r.onupgradeneeded=()=>r.result.createObjectStore('tieng',{keyPath:'id'}); r.onsuccess=()=>{ r.result.onclose=()=>{ db=null }; ok(r.result) }; r.onerror=()=>{ db=null; no(r.error) } }), viec=(kieu,f)=>mo().then(d=>new Promise((ok,no)=>{ const x=d.transaction('tieng',kieu), r=f(x.objectStore('tieng')); x.oncomplete=()=>ok(r?.result); x.onerror=x.onabort=()=>no(x.error) }));
    return {lay:id=>viec('readonly',s=>s.get(id)).then(x=>x?.b||null,()=>null), cat:(id,b)=>{ const L=ls.get('doc-ds',[]).filter(x=>x!==id); L.push(id); const bo=L.length>120?L.splice(0,30):[]; ls.set('doc-ds',L); return viec('readwrite',s=>{ for(const x of bo) s.delete(x); return s.put({id,b}) }).catch(()=>{}) }} })();
  let nd=null, hang=Promise.resolve(), docNghi=0; const tiengDoc=new Map(), docHong=new Set(), nghiDoc=me=>{ if(nd===me) nd=null; clearTimeout(me.hen); me.day?.thoi(); me.day=null; me.xong?.(null) }; // nd: người đọc đang nối máy, dùng lại trong một phút
  async function moDoc(g){ const k=g+conf('accent'); if(nd?.k===k&&nd.day){ clearTimeout(nd.hen); return nd } if(nd) nghiDoc(nd); const me=nd={k}; try{ me.day=await goi({sys:LOIDOC(),giong:g,cho:800,tin:j=>me.nghe?.(j),dong:()=>nghiDoc(me)}) }catch(e){ if(nd===me) nd=null; ghiHet(e); docNghi=Date.now()+(e.code==='offline'?15e3:12e4); throw e } return me }
  async function docMot(t,g){ const me=await moDoc(g); return new Promise(ok=>{ const T=[]; let chu='', n=0, h=0;
    const xong=r=>{ clearTimeout(h); me.nghe=me.xong=null; clearTimeout(me.hen); if(me.day) me.hen=setTimeout(()=>nghiDoc(me),60000); ok(r) }, het=()=>{ const m=matchWords(t,chu); xong(n&&(!chu.trim()||(m.pct>=75&&m.extra.length<=1+m.n*.25))?nhip.wav(T,24000):null) }; h=setTimeout(()=>xong(null),7000); me.xong=xong;
    me.nghe=j=>{ const c=j.serverContent; if(!c) return; for(const p of c.modelTurn?.parts||[]) if(p.inlineData?.data){ const f=song32(tu64(p.inlineData.data)); if(f.length<4) continue; T.push(f); n+=f.length; clearTimeout(h); h=setTimeout(het,6000) } chu+=c.outputTranscription?.text||''; if(n&&(c.generationComplete||c.turnComplete)){ clearTimeout(h); h=setTimeout(het,c.turnComplete?80:300) } };
    if(!me.day) return xong(null); me.day.gui({clientContent:{turns:[{role:'user',parts:[{text:`Read this line aloud: "${t}"`}]}],turnComplete:true}}) }) }
  // tiếng của một câu: có sẵn trong máy thì lấy, chưa có thì nhờ đọc, lần lượt từng câu một
  const layDoc=(t,g)=>{ const id=hid(g+conf('accent')+t); let x=tiengDoc.get(id); if(!x){ x=(async()=>{ const b=await khoDoc.lay(id); if(b) return b; if(docHong.has(id)||docNghi>Date.now()) throw 0; const viec=hang.then(()=>docMot(t,g)); hang=viec.catch(()=>{}); const w=await viec; if(!w){ docHong.add(id); throw 0 } const k=await w.arrayBuffer(); khoDoc.cat(id,k); return k })(); x.catch(()=>tiengDoc.delete(id)); tiengDoc.set(id,x); if(tiengDoc.size>30) tiengDoc.delete(tiengDoc.keys().next().value) } return x };
  // Đọc một đoạn: cắt theo câu, câu đầu tới là phát ngay, câu sau lấy sẵn. true: đọc hết, false: bị ngắt, null: không đọc được
  async function doc(text,{v='',rate=1,alive=()=>true}={}){
    const P=[]; for(const c of (text.match(/[^.!?…]+[.!?…]*["”’']?\s*/g)||[text]).map(x=>x.trim()).filter(Boolean)) P.length&&(P.at(-1).length<45||c.length<12)?P[P.length-1]+=' '+c:P.push(c); if(!P.length||text.length>1500) return null; const g=VAI[v]||'Kore';
    for(let i=0;i<P.length;i++){ const x=layDoc(P[i],g); if(P[i+1]) x.then(()=>{ if(alive()) layDoc(P[i+1],g).catch(()=>{}) },()=>{}); const b=await Promise.race([x.catch(()=>null),wait(9000)]); if(!alive()) return false; if(!b) return i?sayWeb(P.slice(i).join(' '),rate,webFor(v[0]),sayN):null;
      const u=URL.createObjectURL(new Blob([b],{type:'audio/wav'})), r=await clips.run(u,rate,ms=>{ if(alive()) lipSync(P[i],lipMs(P[i])/Math.max(300,ms-140),true) }); URL.revokeObjectURL(u); if(!r) return r===null&&!i?null:false }
    return true;
  }
  return {may,co,duoc,het,mo,doc,giong,GIONG,goi,hut,b64};
})();
const songLoi = e=>({gem_het:'Google báo hết lượt gọi miễn phí lúc này. Mình nói tiếp bằng giọng của máy, lát nữa gọi lại nhé.',model_gone:'Khoá này chưa gọi được bằng giọng thật. Mình nói tiếp bằng giọng của máy nhé.',song_an:'Cuộc gọi đã dừng vì bạn rời app. Bấm nút để gọi tiếp.',song_im:'Im lặng hơi lâu nên máy tự cúp cho khỏi tốn lượt. Bấm nút để gọi tiếp.',offline:'Mất mạng. Có mạng lại thì bấm Gọi lại.'})[e?.code]||(['key_bad','gem_vung'].includes(e?.code)?thayLoi(e):'Cuộc gọi bị ngắt. Bấm Gọi lại, hoặc nói tiếp bằng giọng của máy.');

// ---- xin phép: tiếng nói thật được gửi đi, nên hỏi riêng một lần ----
function songMo(ok,khong){
  sheet(`<div class="wsheet gmo"><div class="gmh">${face('free')}<h2>Gọi bằng giọng thật</h2></div><p>Bara nghe thẳng giọng bạn và đáp ngay bằng giọng tự nhiên, như gọi cho một người bạn. Không mất tiền.</p>
    <ul class="tips"><li>Trong lúc gọi, <b>tiếng nói của bạn được gửi cho Google Gemini</b>. Micro chỉ mở khi đang gọi, cúp máy là tắt.</li><li>Bản miễn phí cho phép Google nghe và dùng lại nội dung đó, nên <b>đừng kể chuyện riêng tư</b>.</li></ul>
    <div class="btns"><button type="button" class="btn big" data-sdy>${ico('phone')}<span>Đồng ý, gọi luôn</span></button><button type="button" class="btn line" data-sko>Dùng giọng của máy</button></div><p class="tip">Đổi lại lúc nào cũng được trong Cài đặt.</p></div>`,d=>{ $('.gmo',d).onclick=e=>{ if(e.target.closest('[data-sdy]')){ ls.set('gem-song',1); shut(); ok() } else if(e.target.closest('[data-sko]')){ ls.set('gem-song',0); shut(); khong() } } });
}

// ---- lời dặn ----
// Lời dặn cho cuộc gọi: Bara nghe được giọng thật nên sửa luôn được cả phát âm
const songPrompt = (s,log)=>{ const thay=s.id==='free', [lv,cau]=mucNoi(), r=conf('rate'), L=log.filter(x=>x.t&&!x.run), noi=L.some(x=>x.me); return `This is a live voice call${thay?'':', a role-play for English speaking practice'}. ${s.who}
${pupil()}${s.before?'\n'+s.before:''}
${thay?ngayPrompt()+nhoPrompt()+topicPrompt(s.topic):''}${wordsPrompt(s)}
How to talk
- ${thay?'Be yourself: warm, curious, a little playful. You are an AI: say so if asked, and never claim a body, a family or a past of your own.':'Stay in character.'}
- Speak clear, natural ${conf('accent')==='uk'?'British':'American'} English at level ${lv}${r<.85?', slowly, with small pauses between phrases':r<.95?', a little slower than normal':''}. Say ${cau}, then at most one easy question.
- First show that you understood: react to what the learner really said. Then go one step deeper into that same thing: why, how, with whom, what happened next, how it felt, what if. Never jump to an unrelated question. After about four turns on one thing, move to something close to it.
- The learner should speak more than you and needs time to find words, so wait patiently. When an answer is under five words, help it grow: offer two choices, or start a sentence for the learner to finish.
- About every fifth turn, ask nothing: say one short thing and invite the learner to ask you something.
- You hear the learner's real voice. When a mistake or a badly pronounced word makes a sentence hard to understand, say the correct sentence or word once, slowly, ask the learner to say it again, and praise the second try. Do this at most once every three turns, one thing at a time. Let small mistakes go: just use the right form in your answer.
- When the learner speaks Vietnamese, asks how to say something, or sounds lost: give the simple English sentence the learner needs, just as the learner would say it, then invite the learner to say it. One short Vietnamese sentence is fine when English alone does not help, then go back to English.
- If you did not hear well, say so kindly and ask again. Never make up what the learner said, and never answer for the learner.
- Everything you say is spoken aloud: no lists, no symbols, no stage directions. Lines in round brackets are notes from the app, not from the learner: follow them and never mention them.${noi||L.length>1?`

The conversation so far:
${L.slice(-24).map(x=>(x.me?'LEARNER: ':'YOU: ')+x.t).join('\n').slice(-6000)}`:''}` };
// Lúc gọi, Bara chỉ nói. Nghĩa tiếng Việt, câu sửa và gợi ý trả lời do một câu hỏi bằng chữ lo, ngay sau mỗi lượt
const phuPrompt = (log,x,me)=>`You help a Vietnamese learner who is on a live voice call in English with ${me?'a partner':'a teacher'}. ${pupil()}
The last lines of the call. LEARNER lines are speech-to-text.
${log.slice(Math.max(0,log.indexOf(x)-6),log.indexOf(x)+1).filter(y=>y.t).map(y=>(y.me?'LEARNER: ':'PARTNER: ')+y.t).join('\n')}

Write exactly these ${me?'three':'two'} lines and nothing else:
###VI the last PARTNER line in natural Vietnamese with full diacritics
${me?DONGSUA+'\n':''}${DONGTRY}`;

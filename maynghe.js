// Tai nghe trong máy: app tự nghe câu bạn vừa nói rồi chấm từng chữ, ngay trên máy. Không cần khoá, tiếng của bạn không gửi đi đâu.
// Vì sao cần: iPhone không cho trang vừa ghi âm vừa nhận giọng, lại đòi bấm micro từng câu. Có tai nghe này thì tới lượt bạn là máy tự thu, nói xong là biết chữ nào chưa rõ.
// Lần đầu tải 16 MB vào may/ rồi giữ lại trong máy. Phần tính toán nằm ở may/tho.js, chạy ở một luồng riêng. Cách làm ra các file đó: tools/may-nghe.py
const mayNghe = (()=>{
  const BASE=(FILE1?WEB:'')+'may/', KHO='fluentia-may-1', V='1', VT='2', NANG={'chay.bin':2796295,'nghe.bin':13161770}, TONG=NANG['chay.bin']+NANG['nghe.bin'];
  let tho=null, hua=null, tai=0, san=false, hong=0, so=0; const doi=new Map();
  // máy chạy được không: cần WebAssembly loại tính nhanh và luồng riêng, tức là iPhone từ iOS 16.4, Chrome và Firefox mấy năm gần đây
  const chayDuoc=(()=>{ try{ return !!(window.Worker&&window.DecompressionStream)&&WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])) }catch{ return false } })();
  const duoc=()=>chayDuoc&&hasTape&&hong<2&&!ls.get('may-tat',0);
  const bao=()=>tell('may');
  async function lay(ten,tien){
    const u=BASE+ten; let k=null; try{ k=await caches.open(KHO); const c=await k.match(u); if(c){ const b=await c.arrayBuffer(); tien?.(b.byteLength); return b } }catch{}
    const r=await fetch(u); if(!r.ok) throw Error(ten+' '+r.status); const L=[]; if(r.body?.getReader){ const d=r.body.getReader(); for(;;){ const x=await d.read(); if(x.done) break; L.push(x.value); tien?.(x.value.length) } } else L.push(await r.arrayBuffer());
    const b=await new Blob(L).arrayBuffer(); try{ await k?.put(u,new Response(b.slice(0))) }catch{} return b;
  }
  // file lớn để ở dạng nén; nơi nào tự bung sẵn rồi thì thôi
  const bung=async b=>{ const h=new Uint8Array(b,0,2); return h[0]===31&&h[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b };
  const chu=b=>new TextDecoder().decode(b), url=b=>URL.createObjectURL(new Blob([b],{type:'text/javascript'}));
  // tải về và mở. Gọi nhiều lần cũng chỉ làm một lần. Trả true khi dùng được
  function mo(){ if(!duoc()) return Promise.resolve(false); return hua??=(async()=>{ try{
      tai=0; let bn=0; const tien=n=>{ tai+=n; const p=Math.round(tai/TONG*50); if(p!==bn){ bn=p; bao() } };
      const [a,m,o,t,c]=await Promise.all([lay('chay.bin',tien),lay('nghe.bin',tien),lay('ort.js?v='+V),lay('tho.js?v='+VT),lay('chu.txt?v='+V)]), [wasm,may]=await Promise.all([bung(a),bung(m)]); tai=TONG; bao(); navigator.storage?.persist?.().catch?.(()=>{});
      const ms=await new Promise((ok,no)=>{ const u=url(t); tho=new Worker(u); const hen=setTimeout(()=>no(Error('mở lâu quá')),60000); tho.onerror=e=>{ clearTimeout(hen); no(Error(e.message||'worker')); hu() }; tho.onmessage=e=>{ const d=e.data; if(d.san!==undefined){ clearTimeout(hen); URL.revokeObjectURL(u); return ok(d.san) } if(d.id===undefined){ clearTimeout(hen); return no(Error(d.loi)) } const f=doi.get(d.id); doi.delete(d.id); f?.(d.loi?null:d) }; tho.postMessage({nap:{ort:url(o),wasm,may,chu:chu(c)}},[wasm,may]) });
      san=true; hong=0; ls.set('may-mo',Math.round(ms)); bao(); return true }catch(e){ hong++; san=false; tho?.terminate(); tho=null; hua=null; ls.set('may-loi',String(e?.message||e).slice(0,120)); bao(); return false } })() }
  function hu(){ san=false; tho?.terminate(); tho=null; hua=null; for(const f of doi.values()) f(null); doi.clear(); bao() }
  // chữ của câu mẫu, viết theo cách mô hình biết đọc: 10:30 thành ten thirty
  const doc1=w=>{ const c=clean(w).replace(/:/g,''); return /^[a-z']+$/.test(c)?c:String(forms(w)[0]||'').replace(/[^a-z' ]/g,'') };
  // x: tiếng 16 kHz. ref: câu mẫu, có thì chấm từng chữ. Trả {text, res, neo, ms} hoặc null nếu máy này không nghe được
  // giao: nhờ luồng riêng nghe một đoạn tiếng
  const giao=(x,o)=>new Promise(ok=>{ const id=++so, y=Float32Array.from(x), hen=setTimeout(()=>{ doi.delete(id); ok(null) },25000); doi.set(id,r=>{ clearTimeout(hen); ok(r) }); tho.postMessage({id,x:y,...o},[y.buffer]) });
  async function nghe(x,ref=''){
    if(!san||!x?.length) return null; if(ref&&wordsOf(ref).length<4) return tu(x,ref); const d=await giao(x,{ref:ref?wordsOf(ref).map(doc1):null}); if(!d) return null;
    ls.set('may-ms',Math.round(d.ms)); return {text:d.text,neo:d.neo,ms:d.ms,res:ref?cham(ref,d):null};
  }
  // Chữ nào có trong bản nghe được thì đúng. Chữ nào không có thì hỏi lại: ép câu mẫu lên tiếng vừa nói, khớp sát thì vẫn là đúng, khớp vừa thì "chưa rõ" và tính nửa điểm.
  // Hai mốc cân bằng 246 câu của diễn viên thật và các bản đọc nuốt âm cuối kiểu người Việt: đọc đúng thì 97% số chữ qua, đọc câu khác thì chỉ 5% (tools/may-nghe.py)
  function cham(ref,d,moc=-1.5){ const M=matchWords(ref,d.text); if(d.W) for(const o of M.words){ const g=d.W[o.i]; if(g&&(o.st==='bad'||o.st==='miss')){ if(g.s>=moc){ o.st='ok'; o.h='' } else if(g.s>=-4) o.st='near' } }
    const C=M.words.filter(o=>o.st!=='skip'), k=t=>C.filter(o=>o.st===t).length; M.ok=M.words.filter(o=>o.st==='ok').length; M.dung=k('ok'); M.pct=C.length?Math.round((k('ok')+k('near')*.5)/C.length*100):0; return M }
  // ---- một từ, hay một cụm ngắn ----
  // Mô hình quen nghe cả câu nên một từ đứng trơ trọi thì hay nghe lầm: đặt sẵn một câu dẫn ở trước thì chuẩn hơn hẳn.
  // Đo bằng 156 lượt đọc đúng của hai giọng thu sẵn: không có câu dẫn thì 77% được chấm là đúng, có câu dẫn thì 155 lượt.
  const DAN='Please eat it.'; let hDan=null;
  const layDan=()=>hDan??=clips.tape([{t:DAN,pack:'s-ii'}],0).then(async t=>{ if(!t) throw 0; const x=await nhip.pcm(t.url); URL.revokeObjectURL(t.url); return x }).catch(()=>{ hDan=null; return null });
  // độ to của từng khúc 20 ms; chỗ im nhất là tiếng ồn của phòng, chỗ to nhất là giọng nói
  const doTo=x=>{ const L=[]; for(let i=0;i+320<=x.length;i+=320){ let s=0; for(let k=0;k<320;k++) s+=x[i+k]*x[i+k]; L.push(Math.sqrt(s/320)) } return L };
  // kia: những từ dễ đọc lẫn sang. Tiếng vừa nói khớp với từ kia hơn hẳn thì chưa đạt, và nói cho bạn biết là giống từ nào
  async function tu(x,w,kia=[]){
    if(!san||!x?.length) return null; const E=doTo(x), S=[...E].sort((a,b)=>a-b), on=S[Math.floor(S.length*.1)]||0, to=S.at(-1)||.01, nguong=Math.max(on*2.5,to*.08), a=E.findIndex(v=>v>nguong), b=E.findLastIndex(v=>v>nguong), noi=x.subarray?x.subarray(Math.max(0,(a-12)*320),(b+14)*320):x;
    const D=await layDan(), n0=D?D.length+3200:4800, y=new Float32Array(n0+noi.length+3200); if(D){ const T=Math.max(...doTo(D)), k=to/(T||1); for(let i=0;i<D.length;i++) y[i]=D[i]*k } for(let i=0;i<y.length;i++) y[i]+=(Math.random()-.5)*on*1.7; for(let i=0;i<noi.length;i++) y[n0+i]=noi[i];
    const dw=D?wordsOf(DAN).map(doc1):[], d=await giao(y,{ref:[...dw,...wordsOf(w).map(doc1)],tu:n0/16000-.08,kem:kia.length?kia.map(k=>[...dw,...wordsOf(k).map(doc1)]):null}); if(!d) return null;
    d.W=d.W?.slice(dw.length); const res=cham(w,d,-2); let nham=''; if(d.K&&clean(d.text)!==clean(w)){ const t=Math.max(...d.K.slice(1)); if(t-d.K[0]>.5) nham=kia[d.K.indexOf(t,1)-1] } if(nham){ for(const o of res.words) if(o.st==='ok') o.st='near'; res.ok=res.dung=0; res.pct=Math.min(res.pct,40) }
    return {text:d.text,neo:d.neo,ms:d.ms,res,nham,K:d.K,W:d.W};
  }
  return {duoc,mo,nghe,tu,cham,hu,get san(){ return san },get dang(){ return !!hua&&!san },get tien(){ return Math.min(1,tai/TONG) },MB:Math.round(TONG/1e6)};
})();
// dòng báo đang tải: phòng nào cần thì đặt sẵn <p class="maytai" hidden></p>. Trên màn hình gọi là "bộ chấm giọng", vì nói "tai nghe" thì người học tưởng là tai nghe đeo tai
const veTai = ()=>$$('.maytai').forEach(o=>{ o.hidden=!mayNghe.dang; if(mayNghe.dang) o.textContent=mayNghe.tien<1?`Đang tải bộ chấm giọng, một lần duy nhất: ${Math.round(mayNghe.tien*mayNghe.MB)}/${mayNghe.MB} MB`:'Đang mở bộ chấm giọng…' }); hearBus('may',veTai);

// ---- một lượt nói rảnh tay ----
// Micro tự mở, nói xong tự dừng, rồi nghe ra từng chữ. Gọi được cả khi không có cú bấm nào, miễn là micro đã được cho phép từ trước.
// Ai nghe: tai nghe trong máy; chưa tải xong thì nhờ Google nếu bạn đã nối khoá Gemini; máy tính thì có thể nhờ trình duyệt. Không ai nghe được thì vẫn có bản thu để chấm nhịp, W để trống.
// ref: câu mẫu. dai: người ta nói câu đó mất bao nhiêu phần nghìn giây.
// o: {im chưa nói gì thì đợi bao lâu, quiet nói dở mà im bao lâu thì coi là xong (hàm nhận độ dài đã nói), kia các từ dễ đọc lẫn, lv(độ to), noi(lúc mở miệng), xong() đã nói xong, tieng(tiếng 16 kHz) có bản thu, cho() đang đợi tải tai nghe}
// done trả {code: 'ok' | 'im' không nghe thấy gì | 'cancel' | mã lỗi của micro, blob, url, x, W kết quả từng chữ, ra: mở miệng sau bao nhiêu phần nghìn giây, nham: đọc nghe giống từ nào hơn}
function luotNoi(ref,dai,o={}){
  const im=o.im||5000, max=Math.max(6000,dai*2.2+3500), k=mayNghe.san?'may':earKind()==='gem'?'gem':mayNghe.duoc()?'may':!isPhone&&earKind()==='web'&&ls.get('micok',0)?'web':''; let ra=null, H=null, R=null, huy=false, nham='';
  const noi=ms=>{ if(ra===null){ ra=ms; o.noi?.(ms) } };
  if(k==='gem') H=hear({ref,line:true,quiet:1100,wait:im,max,onLevel:o.lv,onStart:noi,onStop:()=>o.xong?.()});
  else { if(k==='web') H=hear({ref,line:true,quiet:1200,wait:im,onStart:noi}); R=record({auto:true,quiet:k==='web'?2400:o.quiet||(t=>t>dai*.8?900:1600),im,du:dai*1.5+(k==='web'?4000:1800),max,onLevel:o.lv,onStart:noi}) } // nói gần đủ câu thì đợi ngắn, còn đang vấp thì đợi lâu hơn
  const done=(async()=>{
    let chu=null; if(H){ chu=await H.done; if(R&&chu.code==='ok'){ await wait(150); R.stop() } } // trình duyệt không nghe ra thì cứ để thu cho hết câu
    const r=R?await R.done:chu.blob?{code:'ok',blob:chu.blob,url:URL.createObjectURL(chu.blob)}:{code:chu.code==='ok'?'fail':chu.code}; if(huy||r.code==='cancel') return {code:'cancel'};
    if(r.code==='no-speech'||r.noi===false&&chu?.code!=='ok'){ if(r.url) URL.revokeObjectURL(r.url); return {code:'im'} } if(r.code!=='ok') return r;
    o.xong?.(); await wait(30); let x=null, W=chu?.code==='ok'?matchWords(ref,chu.text):null; if(W) W.text=chu.text; try{ x=await nhip.pcm(r.blob) }catch{} if(x) o.tieng?.(x);
    if(!W&&k==='may'&&x){ if(!mayNghe.san) o.cho?.(); if(await Promise.race([mayNghe.mo(),wait(9000).then(()=>false)])){ const y=await (o.kia?.length?mayNghe.tu(x,ref,o.kia):mayNghe.nghe(x,ref)); if(y){ W=y.res; W.text=y.text; nham=y.nham||'' } } }
    return huy?{code:'cancel'}:{code:'ok',blob:r.blob,url:r.url,x,W,ra,nham} })();
  return {done,stop:()=>R?R.stop():H?.stop(),cancel:()=>{ huy=true; H?.cancel(); R?.cancel() }};
}

// ---- một lượt thu rồi chấm, phòng nói nào cũng dùng ----
const QUACAU = 50; // từ 50% là qua, mọi phòng như nhau
// những từ người Việt hay đọc lẫn với từ này, lấy từ bảng âm khó (plan.js)
const kiaCua = w=>{ const c=clean(w), O=new Set(); for(const s of SOUNDS){ s.say.forEach((x,i)=>{ if(s.lan&&clean(x)===c) s.lan[i].split('|').forEach(y=>O.add(y)) }); for(const [a,b] of s.pairs){ if(clean(a)===c) O.add(b.toLowerCase()); if(clean(b)===c) O.add(a.toLowerCase()) } } return [...O] };
// Xin dùng micro ngay trong cú bấm, được rồi thì tắt; tới lượt bạn mới mở lại. Trả 'ok' hoặc mã lỗi
const xinMic = async()=>{ if(!hasTape||Date.now()-(micSan.duoc||0)<48e4) return 'ok'; const r=await moSan(); if(r==='ok') boSan(); return r };
// Ai nghe: bộ chấm giọng trong máy; chưa tải xong thì Google hoặc trình duyệt nghe đỡ trong lúc tải; không ai nghe được thì đợi tải. Máy quá cũ thì mã 'type': gõ tay
// o: {dai câu mẫu dài bao nhiêu phần nghìn giây, kia từ dễ lẫn, im, quiet, auto: máy tự mở chứ không phải bạn bấm, chu(nghe được tới đâu), noi(), xong(), cho()}
// done trả {code:'ok', res kết quả từng chữ, text, nham, blob, url} hoặc {code: 'no-speech' | 'cancel' | 'chua' chưa tải xong bộ chấm | mã lỗi khác}
function thuCham(ref,o={}){
  const k=earKind(), may=mayNghe.san||mayNghe.duoc()&&(k==='type'||isIOS&&k==='web'), dai=o.dai||Math.max(700,lipMs(ref)*1.15); if(!mayNghe.san&&mayNghe.duoc()&&!navigator.connection?.saveData) mayNghe.mo();
  if(may){ const L=luotNoi(ref,dai,{im:o.im||9000,quiet:o.quiet||(t=>t>dai*1.6?1200:wordsOf(ref).length<4?1100:1900),kia:o.kia,lv:o.lv,noi:o.noi,xong:o.xong,cho:o.cho});
    return {kind:'may',stop:L.stop,cancel:L.cancel,done:L.done.then(r=>r.code==='im'?{...r,code:'no-speech'}:r.code!=='ok'?r:r.W?{code:'ok',res:r.W,text:r.W.text||'',nham:r.nham,blob:r.blob,url:r.url}:{...r,code:'chua'})} }
  const H=hear({ref,line:true,wait:o.im||9000,auto:o.auto,onText:o.chu,onStart:o.noi}), T=!isPhone&&hasTape&&ls.get('micok',0)&&H.kind==='web'?record({auto:false,max:60000}):null;
  return {kind:H.kind,stop:()=>H.stop?.(),cancel:()=>{ H.cancel(); T?.cancel() },done:(async()=>{ const r=await H.done; let {blob}=r, url=''; if(T){ await wait(150); T.stop(); const q=await T.done; if(q.code==='ok'){ blob=q.blob; url=q.url } } else if(blob) url=URL.createObjectURL(blob);
    return r.code==='ok'?{code:'ok',res:matchWords(ref,r.text),text:r.text,nham:'',blob,url}:{code:r.code,blob,url} })()};
}
// Lời nhận xét cho một từ vừa đọc. p: 100 rõ, 50 gần đúng, còn lại là chưa qua. Nghe giống từ khác hơn thì nói thẳng là từ nào, kèm cách sửa
function chamTu(w,r){ const many=/\s/.test(w.trim()), x=r.res, trung=!many&&!r.nham&&wordsOf(r.text).some(y=>clean(y)===clean(w)||sameSound(y,w)), p=trung?100:x.pct, ok=many?p>=80:p===100;
  if(ok) return {ok,p,t:'Đúng rồi, máy nghe ra ngay.'}; if(r.nham){ const s=SOUNDS.find(s=>s.say.some(y=>clean(y)===clean(w))); return {ok,p,t:ipaOf(r.nham)||!s?whyWord(w,r.nham).t:`Chưa ra ${s.n[0].toLowerCase()+s.n.slice(1)}. ${s.tip}`} } if(p>=QUACAU) return {ok,p,t:'Gần đúng rồi, đọc rõ hơn chút nữa.'};
  return {ok,p,t:many?`Máy nghe thành “${r.text}”. Nói lại lần nữa.`:whyWord(w,r.nham?'':r.text.split(' ')[0]).t} }

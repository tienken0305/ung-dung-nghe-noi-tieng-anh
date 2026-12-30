// Tai nghe trong máy: app tự nghe câu bạn vừa nói rồi chấm từng chữ, ngay trên máy. Không cần khoá, tiếng của bạn không gửi đi đâu.
// Vì sao cần: iPhone không cho trang vừa ghi âm vừa nhận giọng, lại đòi bấm micro từng câu. Có tai nghe này thì tới lượt bạn là máy tự thu, nói xong là biết chữ nào chưa rõ.
// Lần đầu tải 16 MB vào may/ rồi giữ lại trong máy. Phần tính toán nằm ở may/tho.js, chạy ở một luồng riêng. Cách làm ra các file đó: tools/may-nghe.py
const mayNghe = (()=>{
  const BASE=(FILE1?WEB:'')+'may/', KHO='fluentia-may-1', V='1', NANG={'chay.bin':2796295,'nghe.bin':13161770}, TONG=NANG['chay.bin']+NANG['nghe.bin'];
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
      const [a,m,o,t,c]=await Promise.all([lay('chay.bin',tien),lay('nghe.bin',tien),lay('ort.js?v='+V),lay('tho.js?v='+V),lay('chu.txt?v='+V)]), [wasm,may]=await Promise.all([bung(a),bung(m)]); tai=TONG; bao(); navigator.storage?.persist?.().catch?.(()=>{});
      const ms=await new Promise((ok,no)=>{ const u=url(t); tho=new Worker(u); const hen=setTimeout(()=>no(Error('mở lâu quá')),60000); tho.onerror=e=>{ clearTimeout(hen); no(Error(e.message||'worker')); hu() }; tho.onmessage=e=>{ const d=e.data; if(d.san!==undefined){ clearTimeout(hen); URL.revokeObjectURL(u); return ok(d.san) } if(d.id===undefined){ clearTimeout(hen); return no(Error(d.loi)) } const f=doi.get(d.id); doi.delete(d.id); f?.(d.loi?null:d) }; tho.postMessage({nap:{ort:url(o),wasm,may,chu:chu(c)}},[wasm,may]) });
      san=true; hong=0; ls.set('may-mo',Math.round(ms)); bao(); return true }catch(e){ hong++; san=false; tho?.terminate(); tho=null; hua=null; ls.set('may-loi',String(e?.message||e).slice(0,120)); bao(); return false } })() }
  function hu(){ san=false; tho?.terminate(); tho=null; hua=null; for(const f of doi.values()) f(null); doi.clear(); bao() }
  // chữ của câu mẫu, viết theo cách mô hình biết đọc: 10:30 thành ten thirty
  const doc1=w=>{ const c=clean(w).replace(/:/g,''); return /^[a-z']+$/.test(c)?c:String(forms(w)[0]||'').replace(/[^a-z' ]/g,'') };
  // x: tiếng 16 kHz. ref: câu mẫu, có thì chấm từng chữ. Trả {text, res, neo, ms} hoặc null nếu máy này không nghe được
  async function nghe(x,ref=''){
    if(!san||!x?.length) return null; const id=++so, y=Float32Array.from(x), d=await new Promise(ok=>{ const hen=setTimeout(()=>{ doi.delete(id); ok(null) },25000); doi.set(id,r=>{ clearTimeout(hen); ok(r) }); tho.postMessage({id,x:y,ref:ref?wordsOf(ref).map(doc1):null},[y.buffer]) }); if(!d) return null;
    ls.set('may-ms',Math.round(d.ms)); return {text:d.text,neo:d.neo,ms:d.ms,res:ref?cham(ref,d):null};
  }
  // Chữ nào có trong bản nghe được thì đúng. Chữ nào không có thì hỏi lại: ép câu mẫu lên tiếng vừa nói, khớp sát thì vẫn là đúng, khớp vừa thì "chưa rõ" và tính nửa điểm.
  // Hai mốc cân bằng 246 câu của diễn viên thật và các bản đọc nuốt âm cuối kiểu người Việt: đọc đúng thì 97% số chữ qua, đọc câu khác thì chỉ 5% (tools/may-nghe.py)
  function cham(ref,d){ const M=matchWords(ref,d.text); if(d.W) for(const o of M.words){ const g=d.W[o.i]; if(g&&(o.st==='bad'||o.st==='miss')){ if(g.s>=-1.5){ o.st='ok'; o.h='' } else if(g.s>=-4) o.st='near' } }
    const C=M.words.filter(o=>o.st!=='skip'), k=t=>C.filter(o=>o.st===t).length; M.ok=M.words.filter(o=>o.st==='ok').length; M.dung=k('ok'); M.pct=C.length?Math.round((k('ok')+k('near')*.5)/C.length*100):0; return M }
  return {duoc,mo,nghe,cham,hu,get san(){ return san },get dang(){ return !!hua&&!san },get tien(){ return Math.min(1,tai/TONG) },MB:Math.round(TONG/1e6)};
})();
// dòng báo đang tải: phòng nào cần thì đặt sẵn <p class="maytai" hidden></p>. Trên màn hình gọi là "bộ chấm giọng", vì nói "tai nghe" thì người học tưởng là tai nghe đeo tai
const veTai = ()=>$$('.maytai').forEach(o=>{ o.hidden=!mayNghe.dang; if(mayNghe.dang) o.textContent=mayNghe.tien<1?`Đang tải bộ chấm giọng, một lần duy nhất: ${Math.round(mayNghe.tien*mayNghe.MB)}/${mayNghe.MB} MB`:'Đang mở bộ chấm giọng…' }); hearBus('may',veTai);

// ---- một lượt nói rảnh tay ----
// Micro tự mở, nói xong tự dừng, rồi nghe ra từng chữ. Gọi được cả khi không có cú bấm nào, miễn là micro đã được cho phép từ trước.
// Ai nghe: tai nghe trong máy; chưa tải xong thì nhờ Google nếu bạn đã nối khoá Gemini; máy tính thì có thể nhờ trình duyệt. Không ai nghe được thì vẫn có bản thu để chấm nhịp, W để trống.
// ref: câu mẫu. dai: người ta nói câu đó mất bao nhiêu phần nghìn giây.
// o: {im chưa nói gì thì đợi bao lâu, lv(độ to), noi(lúc mở miệng), xong() đã nói xong, tieng(tiếng 16 kHz) có bản thu, cho() đang đợi tải tai nghe}
// done trả {code: 'ok' | 'im' không nghe thấy gì | 'cancel' | mã lỗi của micro, blob, url, x, W kết quả từng chữ, ra: mở miệng sau bao nhiêu phần nghìn giây}
function luotNoi(ref,dai,o={}){
  const im=o.im||5000, max=Math.max(6000,dai*2.2+3500), k=mayNghe.san?'may':earKind()==='gem'?'gem':mayNghe.duoc()?'may':!isPhone&&earKind()==='web'&&ls.get('micok',0)?'web':''; let ra=null, H=null, R=null, huy=false;
  const noi=ms=>{ if(ra===null){ ra=ms; o.noi?.(ms) } };
  if(k==='gem') H=hear({ref,line:true,quiet:1100,wait:im,max,onLevel:o.lv,onStart:noi,onStop:()=>o.xong?.()});
  else { if(k==='web') H=hear({ref,line:true,quiet:1200,wait:im,onStart:noi}); R=record({auto:true,quiet:k==='web'?2400:t=>t>dai*.8?900:1600,im,du:dai*1.5+(k==='web'?4000:1800),max,onLevel:o.lv,onStart:noi}) } // nói gần đủ câu thì đợi ngắn, còn đang vấp thì đợi lâu hơn
  const done=(async()=>{
    let chu=null; if(H){ chu=await H.done; if(R&&chu.code==='ok'){ await wait(150); R.stop() } } // trình duyệt không nghe ra thì cứ để thu cho hết câu
    const r=R?await R.done:chu.blob?{code:'ok',blob:chu.blob,url:URL.createObjectURL(chu.blob)}:{code:chu.code==='ok'?'fail':chu.code}; if(huy||r.code==='cancel') return {code:'cancel'};
    if(r.code==='no-speech'||r.noi===false&&chu?.code!=='ok'){ if(r.url) URL.revokeObjectURL(r.url); return {code:'im'} } if(r.code!=='ok') return r;
    o.xong?.(); await wait(30); let x=null, W=chu?.code==='ok'?matchWords(ref,chu.text):null; if(W) W.text=chu.text; try{ x=await nhip.pcm(r.blob) }catch{} if(x) o.tieng?.(x);
    if(!W&&k==='may'&&x){ if(!mayNghe.san) o.cho?.(); if(await Promise.race([mayNghe.mo(),wait(9000).then(()=>false)])){ const y=await mayNghe.nghe(x,ref); if(y){ W=y.res; W.text=y.text } } }
    return huy?{code:'cancel'}:{code:'ok',blob:r.blob,url:r.url,x,W,ra} })();
  return {done,stop:()=>R?R.stop():H?.stop(),cancel:()=>{ huy=true; H?.cancel(); R?.cancel() }};
}

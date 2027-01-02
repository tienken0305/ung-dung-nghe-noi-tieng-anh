// Giọng thu sẵn: mọi câu và từ trong bài được thu một lần bằng giọng tự nhiên, gói theo từng bài thành file mp3 trong thư mục audio/.
// audio/us.json và audio/uk.json: tên gói -> "mã câu:độ dài mã câu:độ dài …". Câu nằm ở đâu trong file = tổng độ dài các câu đứng trước.
// audio/tn.json và audio/tn/: giọng Mỹ mới, lên xuống như người nói chuyện (tools/giong-moi.py). Câu nào có ở đó thì dùng bản này trước bản trong audio/us; hai mục lục có chung khuôn nên trộn làm một.
// Gói v…, m… và p-… (phim một phút) là tiếng thật của người trong phim, cắt đúng từng câu theo thứ tự lời phim; chỉ có một bản, để trong audio/us.
// Mục ">file:chỗ" nghĩa là các câu sau đó nằm ở file này, bắt đầu từ byte này: dùng khi giữa hai câu có khúc bỏ qua, khi câu nằm ở gói bù v0-them, và khi nhiều gói nằm chung một file (tools/gop.js).
const clips = (()=>{
  const BASE=(FILE1?WEB:'')+'audio/', idx={}, packs=new Map(), A=new Audio(); A.preload='auto'; A.preservesPitch=A.webkitPreservesPitch=true;
  const that=p=>/^(?:[vm]|p-)\d/.test(p||''), giong=p=>that(p)||/^vh-(my|canada|khac-my|noi-my)(-2)?$/.test(p||'')?'us':/^vh-(anh|uc|khac-anh|noi-anh)(-2)?$/.test(p||'')?'uk':conf('accent'); let end=null, guard=0, woke=false;
  const lay=ten=>fetch(BASE+ten+'.json').then(r=>{ if(!r.ok) throw 0; return r.json() });
  const index=acc=>idx[acc]??=Promise.all([acc==='us'?lay('tn').catch(()=>null):null,lay(acc)]).then(([tn,j])=>{ const at=new Map(), by={}; for(const [J,d] of [[tn||{},'tn/'],[j,acc+'/']]) for(const p in J){ const m=by[p]??=new Map(); m.L=[]; let f=d+p, o=0; for(const x of J[p].split(' ')){ const [h,l]=x.split(':'); if(h[0]==='>'){ f=d+h.slice(1); o=parseInt(l,36); continue } const c={p:f,o,n:parseInt(l,36)}; m.L.push(c); if(!m.has(h)) m.set(h,c); if(!at.has(h)) at.set(h,c); o+=c.n } } return {at,by} }).catch(()=>{ delete idx[acc]; return null });
  // tìm cả câu; một từ thì bỏ dấu câu rồi tìm; nhiều câu thì ghép từng câu lại
  function find(I,text,pack){
    const get=t=>{ const h=hid(t); return I.by[pack]?.get(h)||I.at.get(h) }, t=text.trim(), a=get(t); if(a) return [a]; if(!/\s/.test(t)){ const w=get(t.toLowerCase().replace(/’/g,"'").replace(/[^a-z']/g,'')); return w?[w]:null }
    const L=(t.match(/[^.!?]+[.!?]+["”]?/g)||[]).map(s=>s.trim()); if(L.length<2||L.join(' ').length<t.length-2) return null; const out=L.map(get); return out.every(Boolean)?out:null;
  }
  const full=k=>{ let x=packs.get(k); if(!x){ x=fetch(BASE+k+'.mp3').then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer() }); x.catch(()=>packs.delete(k)); packs.set(k,x); if(packs.size>16) packs.delete(packs.keys().next().value) } return x };
  // chưa tải cả gói thì chỉ xin đúng đoạn cần; máy chủ không cho xin từng đoạn thì lấy cả gói
  async function part(c){
    const k=c.p, cut=b=>b.slice(c.o,c.o+c.n); if(packs.has(k)) return cut(await full(k));
    try{ const r=await fetch(BASE+k+'.mp3',{headers:{Range:`bytes=${c.o}-${c.o+c.n-1}`}}); if(r.ok){ const b=await r.arrayBuffer(); if(r.status===206&&b.byteLength===c.n) return b; if(r.status===200&&b.byteLength>=c.o+c.n){ packs.set(k,Promise.resolve(b)); return cut(b) } } }catch{}
    return cut(await full(k));
  }
  // phát trên một máy phát dùng chung. true: phát hết, false: bị ngắt, null: không phát được
  function run(src,rate=1,onGo){ stop(); return new Promise(ok=>{
    const fin=r=>{ if(end!==fin&&r!==false) return; clearTimeout(guard); A.onended=A.onerror=A.onplaying=null; end=null; ok(r) }; end=fin;
    A.onended=()=>fin(true); A.onerror=()=>fin(null); A.onplaying=()=>{ const ms=(isFinite(A.duration)&&A.duration>0?A.duration:8)*1000/rate; onGo?.(ms); clearTimeout(guard); guard=setTimeout(()=>fin(true),ms+2500) };
    A.src=src; A.defaultPlaybackRate=A.playbackRate=rate; guard=setTimeout(()=>fin(null),9000); A.play()?.catch(e=>{ if(e?.name!=='AbortError') fin(null) }) }) }
  function stop(){ const f=end; if(f){ try{ A.pause() }catch{} f(false) } }
  // câu chưa thu giọng Anh: máy có giọng Anh loại hay thì để máy đọc, không thì nghe bản giọng Mỹ, vì giọng máy thường nghe như robot
  const mayHay=()=>{ const v=goodVoices('uk')[0]; return !!v&&rankVoice(v)>=6 };
  async function say(text,{pack='',rate=1,alive=()=>true,onGo,only=''}={}){
    let acc=only||giong(pack), I=await index(acc), c=I&&find(I,text,pack); if(!c&&!only&&acc==='uk'&&!mayHay()){ I=await index(acc='us'); c=I&&find(I,text,pack) } if(!c) return null; if(!alive()) return false;
    try{ const b=await Promise.race([Promise.all(c.map(part)),wait(9000)]); if(!alive()) return false; if(!b) return null; const u=URL.createObjectURL(new Blob(b,{type:'audio/mpeg'})), r=await run(u,rate,onGo); URL.revokeObjectURL(u); return r }catch{ return alive()?null:false }
  }
  // Ghép nhiều câu thành một file liền, giữa hai câu có khoảng lặng: nghe lặp được cả khi tắt màn hình. L: [{t câu, pack, i số thứ tự trong phim}]
  // Hai câu liền nhau trong phim thì lấy luôn khúc tiếng thật nằm giữa, để chỗ nghỉ nghe y như trong phim.
  // Mọi câu thu ở 48 kbps, 24 kHz: 6 byte là một phần nghìn giây. Khung lặng là 4 byte đầu khung rồi toàn số 0.
  async function tape(L,gap=.7){
    let acc=giong(L[0]?.pack), I=await index(acc), get=()=>I&&L.map(x=>that(x.pack)&&I.by[x.pack]?.L[x.i]?[I.by[x.pack].L[x.i]]:find(I,x.t,x.pack)), C=get(); if(!C?.every(Boolean)&&acc==='uk'){ I=await index(acc='us'); C=get() } if(!C?.every(Boolean)) return null;
    const out=[], at=[]; let ms=0, head=null; const lull=s=>{ const n=Math.round(s/.024), b=new Uint8Array(n*144); for(let i=0;i<n;i++) b.set(head,i*144); out.push(b); ms+=n*24 };
    await Promise.all([...new Set(C.flat().map(c=>c.p))].map(full));
    for(let i=0;i<C.length;i++){ at.push(ms/1000); for(const c of C[i]){ const b=new Uint8Array(await part(c)); head??=b.slice(0,4); out.push(b); ms+=b.length/6 } const n=L[i+1], lien=n&&that(L[i].pack)&&n.pack===L[i].pack&&n.i===L[i].i+1; let nghi=lien?Math.min(1.2,n.a-L[i].b):n?gap:gap*2;
      if(lien){ const c=C[i][0], m=C[i+1][0], co=m.p===c.p?Math.min(m.o-c.o-c.n,Math.round(nghi/.024)*144):0; if(co>0){ out.push(new Uint8Array(await part({p:c.p,o:c.o+c.n,n:co}))); ms+=co/6; nghi-=co/6000 } }
      if(nghi>.03) lull(nghi) }
    return {url:URL.createObjectURL(new Blob(out,{type:'audio/mpeg'})),at,dur:ms/1000};
  }
  // vào một bài thì tải sẵn cả gói để bấm là nghe
  const ready=(pack,only)=>{ if((!only&&!that(pack)&&conf('voice')!=='auto')||navigator.connection?.saveData) return; const acc=only||giong(pack); index(acc).then(I=>{ const c=I?.by[pack]?.values().next().value; return c&&full(that(pack)?acc+'/'+pack:c.p) }).catch(()=>{}) };
  // iPhone chỉ cho phát tiếng sau một cú bấm: cú bấm đầu tiên trong trang mở khoá máy phát này
  const QUIET='data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACA'+'gICA'.repeat(133);
  addEventListener('click',()=>{ if(woke||end) return; woke=true; A.src=QUIET; A.play()?.catch(e=>{ if(e?.name==='NotAllowedError') woke=false }); if(isIOS) try{ const u=new SpeechSynthesisUtterance(' '); u.volume=0; speechSynthesis.speak(u) }catch{} },true);
  return {say,run,stop,ready,index,giong,that,tape,QUIET};
})();

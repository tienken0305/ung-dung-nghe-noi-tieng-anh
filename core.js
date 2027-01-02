// Tiện ích, ngày tháng, sổ lưu tiến độ, sao lưu và khôi phục.
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (n,a,b)=>Math.min(b,Math.max(a,n)), sum = a=>a.reduce((x,y)=>x+(+y||0),0), avg = a=>a.length?sum(a)/a.length:0;
const newId = ()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6), wait = ms=>new Promise(r=>setTimeout(r,ms));
const shuffle = a=>{ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a };
const dot = t=>/[.!?…]$/.test(t)?t:t+'.';
const vungSo = ()=>typeof ngon==='object'&&ngon.en?'en-US':'vi-VN', vnum = n=>Math.round(n).toLocaleString(vungSo()), num1 = n=>(Math.round(n*10)/10).toLocaleString(vungSo());
const mmss = s=>{ s=Math.max(0,Math.round(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0') };
const secs = t=>{ const p=String(t||'').split(':').map(Number); return p.some(isNaN)?0:p.reduce((a,b)=>a*60+b,0) };
const ls = { get(k,d){ try{ const v=localStorage.getItem('mm-'+k); return v===null?d:JSON.parse(v) }catch{ return d } }, set(k,v){ try{ v===null?localStorage.removeItem('mm-'+k):localStorage.setItem('mm-'+k,JSON.stringify(v)); return true }catch{ return false } } };
// Chế độ tập trung: lưu riêng trên từng máy (localStorage), không ghi vào sổ học hay file sao lưu; mặc định bật
const tapTrung = ()=>ls.get('tap',1)!==0;
// FILE1: bản ghép một file. SOLO: mọi nơi ngoài claude.ai, kể cả trang đặt trên GitHub Pages. PINNED: mở từ biểu tượng trên màn hình chính
const WEB = 'https://tienken0305.github.io/ung-dung-nghe-noi-tieng-anh/'; // bản trên GitHub Pages
const HOSTED = !window.MO_MIENG_SOLO&&!window.claude?.use&&!/claude/i.test(location.hostname)&&/^https?:$/.test(location.protocol); // trang đặt trên GitHub Pages: có sẵn thư mục lich/ và ghim được ra màn hình chính
const FILE1 = !!window.MO_MIENG_SOLO, SOLO = FILE1||(!window.claude?.use&&!/claude/i.test(location.hostname)), PINNED = navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;

// ---- ngày theo giờ máy của người học ----
const p2 = n=>String(n).padStart(2,'0');
const dkey = (d=new Date())=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const dparse = k=>{ const [y,m,d]=k.split('-').map(Number); return new Date(y,m-1,d,12) };
const dadd = (k,n)=>{ const d=dparse(k); d.setDate(d.getDate()+n); return dkey(d) };
const ddiff = (a,b)=>Math.round((dparse(b)-dparse(a))/864e5);
const dow = k=>(dparse(k).getDay()+6)%7, monday = k=>dadd(k,-dow(k));
const WD = ['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'], WDS = ['T2','T3','T4','T5','T6','T7','CN'];
const dvi = k=>{ const d=dparse(k); return `${d.getDate()}/${d.getMonth()+1}` }, dlong = k=>{ const d=dparse(k); return `${WD[dow(k)]}, ${d.getDate()} tháng ${d.getMonth()+1}` };
let TODAY = dkey();

// ---- biểu tượng ----
const ICON = {
 ngang:'M3.7 11.6h11.1a1.6 1.6 0 0 1 1.6 1.6v5.6a1.6 1.6 0 0 1-1.6 1.6H3.7a1.6 1.6 0 0 1-1.6-1.6v-5.6a1.6 1.6 0 0 1 1.6-1.6zM8.6 4.2h4.6a6.2 6.2 0 0 1 6.2 6.2v1.4M16.6 9.3l2.8 2.8 2.8-2.8',
 doc:'M12.4 3.7v11.1a1.6 1.6 0 0 0 1.6 1.6h5.6a1.6 1.6 0 0 0 1.6-1.6V3.7a1.6 1.6 0 0 0-1.6-1.6H14a1.6 1.6 0 0 0-1.6 1.6zM5 8.6v4.6a6.2 6.2 0 0 0 6.2 6.2h1.4M10.1 16.6l2.8 2.8-2.8 2.8',
 home:'M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z',ear:'M7 9.5a5 5 0 0 1 10 0c0 3.6-3.6 4.4-3.6 7.6A2.9 2.9 0 0 1 8.2 19M9.7 9.8a2.3 2.3 0 0 1 4.6 0c0 1.4-1.6 1.9-1.6 3.2',
 talk:'M4 6.5h16v10h-8.5L7 20v-3.5H4z',book:'M12 7c-2-1.6-4.6-2-8-2v13c3.4 0 6 .4 8 2 2-1.6 4.6-2 8-2V5c-3.4 0-6 .4-8 2zm0 0v13',pen:'M5 19l1-4.2L16.2 4.6l3.2 3.2L9.2 18zM14 6.8l3.2 3.2',
 chart:'M4 20h16M6.5 16v-4M12 16V6M17.5 16V9.5',cal:'M4.5 6.5h15V20h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4',gear:'M20.5 7h-10M13.5 17h-10M20 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
 mic:'M12 4a2.8 2.8 0 0 0-2.8 2.8v4.6a2.8 2.8 0 0 0 5.6 0V6.8A2.8 2.8 0 0 0 12 4zM6 11.2a6 6 0 0 0 12 0M12 17.2V20.5M9 20.5h6',play:'M8 5.5v13l10.5-6.5z',stop:'M7 7h10v10H7z',pause:'M9 7v10M15 7v10',rec:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
 tung:'M4.5 7h15M4.5 12h6.500M4.5 17h6.500M15 11.500v6M19 11.500v6',truoc:'M7 6v12M18 6.5v11L10 12z',sau:'M17 6v12M6 6.5v11L14 12z',check:'M5 12.5 10 17.5 19.5 7',x:'M6.5 6.5l11 11M17.5 6.5l-11 11',next:'M5 12h13M12.5 6.5 18 12l-5.5 5.5',back:'M19 12H6M11.5 6.5 6 12l5.5 5.5',out:'M9 5.5H5.5v13h13V15M13 5.5h5.5V11M18.5 5.5 11 13',
 cc:'M3.5 6h17v12h-17zM7 11h10M7 14.5h4M13.500 14.5h3.500',film:'M4.5 6h15v12h-15zM8.5 6v12M15.5 6v12M4.5 10h4M4.5 14h4M15.5 10h4M15.5 14h4',phone:'M8.2 4.5 10 8.7 8 10.4c.9 2.3 2.9 4.4 5.4 5.5l1.9-2 4.2 1.8c.2 2.4-1.2 4.2-3.4 4.2C10 19.900 4.300 14 4.100 7.900 4.100 5.700 5.800 4.300 8.200 4.500z',
 redo:'M19 12a7 7 0 1 1-2.1-5M19.500 4.500V8.500H15.500',mark:'M7 4.500h10V20l-5-3.700L7 20z',down:'M12 4.500V15M7.500 11 12 15.500 16.500 11M5 19.500h14',up:'M12 15.500V5M7.500 9.500 12 5l4.500 4.500M5 19.500h14',eye:'M3 12c2.200-4 5.200-6 9-6s6.800 2 9 6c-2.200 4-5.200 6-9 6s-6.800-2-9-6zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
 yeu:'M12 19.800S4.300 15.300 4.300 9.700A4.200 4.200 0 0 1 12 7.400 4.200 4.200 0 0 1 19.700 9.700C19.700 15.300 12 19.800 12 19.800z',
 find:'M10.500 5a5.500 5.500 0 1 0 0 11 5.500 5.500 0 0 0 0-11zM14.600 14.600 19.500 19.500',slow:'M12 5a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zM12 8.500v4l2.800 1.800',brain:'M9.500 18.500h5M10 21h4M8.600 15.500C7 14.300 6 12.600 6 10.500a6 6 0 0 1 12 0c0 2.100-1 3.800-2.600 5z',bolt:'M13 3.500 6 13.500h5l-1 7 7-10h-5z',cards:'M8 4.500h11.500v11H8zM16 15.500V19.500H4.500v-11H8',gift:'M4.500 9h15v4h-15zM6 13v7h12v-7M12 9v11M12 9C9 9 7.500 7.800 7.500 6.300S9.500 4 12 9c2.500-5 4.500-4.200 4.500-2.700S15 9 12 9z',list:'M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500h.01M4.500 12h.01M4.500 17.500h.01',plus:'M12 5v14M5 12h14',ask:'M9 9.300A3 3 0 0 1 12 6.500c1.700 0 3 1.100 3 2.700 0 2.200-3 2.400-3 4.800M12 17.500h.01',
 chat:'M4 5h12.500v8.500H9.500L6 16.500v-3H4zM19 9h1.500v8.500H19V20l-3-2.500h-4.500',head:'M4.500 15v-3a7.500 7.500 0 0 1 15 0v3M4.500 14H8v5.500H6A1.500 1.500 0 0 1 4.500 18zM19.500 14H16v5.500h2a1.500 1.500 0 0 0 1.500-1.500z',right:'M9.500 6 15.500 12l-6 6',star:'M12 4.200l2.400 4.900 5.400.8-3.900 3.800.9 5.300-4.800-2.500L7.200 19l.9-5.300-3.900-3.800 5.400-.8z',
 link:'M10 14.500a3.600 3.600 0 0 0 5.200 0l3-3a3.700 3.700 0 0 0-5.200-5.200l-1.200 1.200M14 9.500a3.600 3.600 0 0 0-5.200 0l-3 3a3.700 3.700 0 0 0 5.200 5.200l1.200-1.200',
 lua:'M12.5 3c.6 3.6 4.9 5.6 4.9 10.2A5.4 5.4 0 0 1 12 18.8a5.4 5.4 0 0 1-5.4-5.5c0-2.300 1.200-3.800 2.200-5 .3 1.400 1 2.200 1.800 2.500C10.3 8 10.8 5.2 12.5 3z',
 khoa:'M6.500 10.500h11A1.500 1.500 0 0 1 19 12v7a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 19v-7a1.500 1.500 0 0 1 1.500-1.500zM8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.500v2',mokhoa:'M6.500 10.500h11A1.500 1.500 0 0 1 19 12v7a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 19v-7a1.500 1.500 0 0 1 1.500-1.500zM8 10.500V7a4 4 0 0 1 7.800-1.200M12 14.500v2',
 noi:'M12 21.300s7-6.300 7-11.600a7 7 0 0 0-14 0c0 5.300 7 11.600 7 11.600zM14.600 9.800a2.600 2.600 0 1 1-5.200 0a2.600 2.600 0 0 1 5.200 0z',
 nhac:'M9 17.500V6.200l10.500-2.200v11.300M9 17.500a2.700 2.700 0 1 1-5.400 0a2.700 2.700 0 0 1 5.400 0zM19.500 15.300a2.700 2.700 0 1 1-5.400 0a2.700 2.700 0 0 1 5.400 0z',
 lap:'M16.500 3.500l3 3-3 3M4.500 11V9.500a3 3 0 0 1 3-3h12M7.500 20.500l-3-3 3-3M19.500 13v1.500a3 3 0 0 1-3 3h-12',lui:'M5 12a7 7 0 1 0 2.100-5M4.500 4.500V8.500H8.500',
 send:'M12 19V5.500M6 11l6-6 6 6',key:'M15 4.500a4.500 4.500 0 1 0-3.900 6.800L5 17.500V20h2.500v-2H10v-2.500l2.800-2.800A4.500 4.500 0 0 0 15 4.500zM16 8h.01',text:'M5 6h14a2.500 2.500 0 0 1 2.500 2.500v7a2.500 2.500 0 0 1-2.500 2.500H5a2.500 2.500 0 0 1-2.500-2.500v-7A2.500 2.500 0 0 1 5 6zM6.500 10h.01M10.200 10h.01M13.800 10h.01M17.500 10h.01M8.500 14.200h7',vi:'M4 6h9M8.500 4v2M11.500 6c-.8 3.600-3.500 6.200-7 7.700M6 9.300c1 2 2.800 3.600 5.200 4.400M12.500 20l4-9.500 4 9.500M14 16.800h5',edit:'M12 6.500V4M12 20v-2.500M17.500 12H20M4 12h2.500M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z'
};
const ico = (n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]||''}"/></svg>`;

// ---- sổ học ----
const COLS = ['days','cards','mist','journal','videos','lessons','prog','tests','reviews','talks','recs'];
const COLVI = {days:'ngày học',cards:'cụm từ',mist:'lỗi đã ghi',journal:'bài viết',videos:'video',lessons:'bài nghe',prog:'chỉ số',tests:'lần đo trình độ',reviews:'nhận xét tuần',talks:'cuộc nói chuyện',recs:'bản ghi giọng'};
const DB = {conf:{}}; COLS.forEach(c=>DB[c]={});
const CONF0 = {accent:'us',min:45,rest:[],voice:'auto',rate:1,ear:'auto',time:'20:00',cpd:100,cpv:'duoi',cpk:10,gat:1,mo:'tat',thich:[]};
const conf = k=>DB.conf[k]??CONF0[k];
const doc = (c,id)=>DB[c][id], docs = c=>Object.entries(DB[c]).map(([id,d])=>({id,...d}));
const store = {mode:'',uid:'',back:null,dirty:new Map(),busy:new Set(),wrote:new Map(),fail:'',tmr:0,left:false,old:false};
const bus = new EventTarget(), tell = (n,d)=>bus.dispatchEvent(new CustomEvent(n,{detail:d})), hearBus = (n,f)=>bus.addEventListener(n,e=>f(e.detail));
const plain = x=>JSON.parse(JSON.stringify(x));

function mut(col,id,fn){
  const cur = col==='conf'?DB.conf:DB[col][id], next = plain(cur||{});
  if(fn(next)===false) return cur;
  next.up = Date.now();
  if(col==='conf') DB.conf=next; else DB[col][id]=next;
  mark(col,id); tell('data',{col,id}); return next;
}
function drop(col,id){ delete DB[col][id]; mark(col,id,true); tell('data',{col,id}) }
function mark(col,id,gone){ store.dirty.set(col+'/'+id,{gone:!!gone,n:0}); clearTimeout(store.tmr); store.tmr=setTimeout(flush,500) }
async function flush(){
  if(!store.back) return;
  const jobs=[...store.dirty].filter(([k])=>!store.busy.has(k)).slice(0,store.mode==='claude'?4:200);
  await Promise.all(jobs.map(async([k,j])=>{
    const i=k.indexOf('/'), col=k.slice(0,i), id=k.slice(i+1);
    store.busy.add(k); store.dirty.delete(k);
    try{ j.gone?await store.back.del(col,id):await store.back.put(col,id,plain(col==='conf'?DB.conf:DB[col][id]||{})); store.wrote.set(k,Date.now()); if(store.fail){ store.fail=''; tell('save') } }
    catch(e){
      if(!store.dirty.has(k)) store.dirty.set(k,{gone:j.gone,n:j.n+1});
      const slow=/exhaust|rate/i.test(e?.code||'');
      if(j.n<2||slow) await wait(slow?4000:1500); else { store.fail=/quota/i.test(e?.code||'')?'Sổ học đã đầy. Vào Cài đặt, xuất dữ liệu rồi xoá bớt bản ghi giọng.':'Chưa lưu được phần vừa học. Kiểm tra mạng rồi bấm Lưu lại.'; tell('save') }
    } finally { store.busy.delete(k) }
  }));
  if(store.dirty.size&&!store.fail){ clearTimeout(store.tmr); store.tmr=setTimeout(flush,120) }
}
const saveAgain = ()=>{ store.fail=''; tell('save'); flush() };
document.addEventListener('visibilitychange',()=>{ if(document.hidden) flush() });

// nơi lưu 1: tài khoản Claude của người học
const offs=[], unhook = ()=>offs.splice(0).forEach(f=>{ try{ f?.() }catch{} }); // bỏ theo dõi trước khi mở lại hay đổi nơi lưu
function backClaude(db,uid){
  const root='data/users/'+uid, col=c=>db.collection(root+'/lists/'+c), at=(c,id)=>c==='conf'?db.doc(root+'/settings'):col(c).doc?col(c).doc(id):db.doc(`${root}/lists/${c}/${id}`);
  return { kind:'claude', put:(c,id,d)=>at(c,id).set(d), del:(c,id)=>at(c,id).delete(), get:async(c,id)=>{ const s=await at(c,id).get(); return s.exists?s.data():null },
    load(){ return new Promise((ok,no)=>{
      const need=new Set(['conf',...COLS]), late=k=>Date.now()-(store.wrote.get(k)||0)<15000; had=new Set(); let done=false;
      // quá 10 giây mà máy chủ chưa xác nhận: có bản lưu tạm của lần trước thì mở bằng bản đó, dữ liệu thật tới sau sẽ tự gộp
      const t=setTimeout(()=>{ if(done) return; if(had.has('days')&&[...need].every(c=>c==='conf'||had.has(c)||had.has('0'+c))){ done=true; store.old=true; ok() } else no({code:'timeout'}) },10000);
      const got=c=>{ need.delete(c); if(need.size) return; if(store.old){ store.old=false; tell('save') } if(!done){ done=true; clearTimeout(t); ok() } }, bad=e=>{ if(!done){ done=true; clearTimeout(t); no(e) } };
      const take=(c,id,d)=>{ const k=c+'/'+id, mine=c==='conf'?DB.conf:DB[c][id]; if(store.dirty.has(k)||store.busy.has(k)){ if(mine&&d&&mine.up!==d.up){ const m=mergeDoc(c,mine,d); c==='conf'?DB.conf=m:DB[c][id]=m } return false } if(mine&&(mine.up===d.up||(late(k)&&(mine.up||0)>(d.up||0)))) return false; c==='conf'?DB.conf=d:DB[c][id]=d; return true };
      offs.push(at('conf').onSnapshot(s=>{ if(s.exists){ if(take('conf','conf',s.data())&&done) tell('data',{col:'conf',far:1}) } if(!s.metadata?.fromCache) got('conf') },bad));
      for(const c of COLS) offs.push(col(c).onSnapshot(s=>{ let ch=false; const seen=new Set(); for(const x of s.docs){ seen.add(x.id); if(take(c,x.id,x.data())) ch=true }
        for(const id in DB[c]) if(!seen.has(id)&&!store.dirty.has(c+'/'+id)&&!store.busy.has(c+'/'+id)&&!late(c+'/'+id)&&!s.metadata?.fromCache){ delete DB[c][id]; ch=true }
        if(ch&&done) tell('data',{col:c,far:1}); if(!s.metadata?.fromCache) got(c); else had.add(s.docs.length?c:'0'+c) },bad));
    }) } };
}
// nơi lưu 2: bộ nhớ của trình duyệt này
function backLocal(){
  let idb=null; const req=r=>new Promise((ok,no)=>{ r.onsuccess=()=>ok(r.result); r.onerror=()=>no(r.error) }), PRE='mm-kv-';
  const open=()=>new Promise(ok=>{ try{ const r=indexedDB.open('mo-mieng',1); r.onupgradeneeded=()=>r.result.createObjectStore('kv'); r.onsuccess=()=>ok(r.result); r.onerror=()=>ok(null); r.onblocked=()=>ok(null); setTimeout(()=>ok(null),3000) }catch{ ok(null) } });
  const tx=m=>idb.transaction('kv',m).objectStore('kv');
  return { kind:'local',
    async put(c,id,d){ if(idb) return req(tx('readwrite').put(d,c+'/'+id)); localStorage.setItem(PRE+c+'/'+id,JSON.stringify(d)) },
    async del(c,id){ if(idb) return req(tx('readwrite').delete(c+'/'+id)); localStorage.removeItem(PRE+c+'/'+id) },
    async get(c,id){ if(idb) return (await req(tx('readonly').get(c+'/'+id)))||null; const v=localStorage.getItem(PRE+c+'/'+id); return v?JSON.parse(v):null },
    async load(T=DB){
      idb=await open(); const put=(k,d)=>{ const i=k.indexOf('/'), c=k.slice(0,i), id=k.slice(i+1); if(c==='conf') T.conf=d; else if(T[c]) T[c][id]=d };
      if(idb){ const s=tx('readonly'), [ks,vs]=await Promise.all([req(s.getAllKeys()),req(s.getAll())]); ks.forEach((k,i)=>put(k,vs[i])) }
      else try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k?.startsWith(PRE)) put(k.slice(PRE.length),JSON.parse(localStorage.getItem(k))) } }catch{}
      try{ navigator.storage?.persist?.() }catch{}
    } };
}
async function openStore(db,uid){
  unhook(); store.old=false;
  const b=db&&uid?backClaude(db,uid):backLocal();
  await b.load(); store.back=b; store.mode=b.kind; store.uid=uid||'';
  if(b.kind==='claude') try{ // có phần học tạm trên máy này không?
    const T={conf:{}}; COLS.forEach(c=>T[c]={}); const l=backLocal(); await l.load(T); if(Object.keys(T.days).length) store.left={D:T,back:l};
  }catch{}
}
async function takeLeft(onStep){ const {D,back}=store.left; await writeBackup({D,parts:{}},false,onStep); await back.del('conf','conf'); for(const c of COLS) for(const id in D[c]) await back.del(c,id); store.left=false; tell('save') }
const setConf = (k,v)=>mut('conf','conf',c=>{ c[k]=v });

// ---- gộp hai bản của cùng một mục ----
function mergeDoc(col,a,b){
  if(!a) return b; if(!b) return a;
  const [n,o]=(a.up||0)>=(b.up||0)?[a,b]:[b,a], r={...o,...n};
  if(col==='days'){
    const mx=(x={},y={})=>{ const z={...x}; for(const k in y) z[k]=Math.max(z[k]||0,y[k]||0); return z }, lg=(x=[],y=[])=>x.length>=y.length?x:y;
    r.m=mx(a.m,b.m); r.w=Math.max(a.w||0,b.w||0); r.done={...o.done,...n.done}; r.pts={}; for(const k of new Set([...Object.keys(a.pts||{}),...Object.keys(b.pts||{})])) r.pts[k]=lg(a.pts?.[k],b.pts?.[k]);
  } else if(col==='prog') for(const k in r){ if(typeof n[k]==='number'&&typeof o[k]==='number'&&k!=='up') r[k]=Math.max(n[k],o[k]); else if(n[k]&&o[k]&&typeof n[k]==='object'&&!Array.isArray(n[k])) r[k]={...o[k],...n[k]} }
  else if(col==='cards'){ // chữ nghĩa theo bản sửa sau, tiến độ ôn theo máy ôn nhiều hơn
    const p=(b.n||0)>(a.n||0)?b:(a.n||0)>(b.n||0)?a:n; for(const k of ['box','n','due']) if(k in p) r[k]=p[k]; else delete r[k]; if(o.used||n.used) r.used=Math.max(o.used||0,n.used||0);
  }
  r.up=Math.max(a.up||0,b.up||0); return r;
}

// ---- sao lưu và khôi phục ----
function brief(D){
  const ds=Object.entries(D.days||{}).filter(([,d])=>dayMin(d)>=1);
  return {days:ds.length,hours:Math.round(sum(ds.map(([,d])=>dayMin(d)))/6)/10,streak:streakOf(D.days||{}).now,best:streakOf(D.days||{}).best,tests:Object.keys(D.tests||{}).length,videos:Object.values(D.videos||{}).filter(v=>v.save).length,cards:Object.keys(D.cards||{}).length,mist:Object.keys(D.mist||{}).length,from:ds.map(x=>x[0]).sort()[0]||'',to:ds.map(x=>x[0]).sort().at(-1)||''};
}
async function makeBackup(withRec){
  const data=plain({conf:DB.conf,...Object.fromEntries(COLS.map(c=>[c,DB[c]]))}), out={app:'mo-mieng',v:1,at:Date.now(),day:TODAY,summary:brief(data),data};
  if(withRec){ out.parts={}; for(const [id,r] of Object.entries(DB.recs)) for(let i=0;i<(r.n||0);i++){ const p=await store.back.get('recparts',id+'-'+i).catch(()=>null); if(p) out.parts[id+'-'+i]=p } }
  return out;
}
function readBackup(text){
  let j; try{ j=JSON.parse(text) }catch{ throw 'File này không đọc được. Hãy chọn đúng file .json đã xuất từ Fluentia.' }
  if(j?.app!=='mo-mieng'||!j.data||typeof j.data!=='object') throw 'Đây không phải file sao lưu của Fluentia.';
  if(j.v>1) throw 'File này được tạo từ bản mới hơn. Hãy mở bản mới nhất rồi thử lại.';
  const D={conf:j.data.conf&&typeof j.data.conf==='object'?j.data.conf:{}}, okId=k=>/^[\w\-.~:@+]{1,120}$/.test(k);
  for(const c of COLS){ D[c]={}; const s=j.data[c]; if(s&&typeof s==='object') for(const k in s) if(okId(k)&&k!=='__proto__'&&s[k]&&typeof s[k]==='object') D[c][k]=s[k] }
  delete D.conf.azure; const parts={}; if(j.parts) for(const k in j.parts) if(okId(k)&&typeof j.parts[k]?.s==='string') parts[k]=j.parts[k];
  return {day:/^\d{4}-\d\d-\d\d$/.test(j.day)?j.day:'',at:+j.at||0,sum:brief(D),D,parts};
}
async function writeBackup(bk,whole,onStep){
  const same=(a,b)=>a&&b&&a.up===b.up&&JSON.stringify(a)===JSON.stringify(b); let n=0;
  if(whole) for(const c of COLS) for(const id of Object.keys(DB[c])) if(!bk.D[c][id]) drop(c,id);
  const c1=whole?bk.D.conf:{...bk.D.conf,...DB.conf}; if(Object.keys(c1).length){ DB.conf={...c1,up:Date.now()}; mark('conf','conf') }
  for(const c of COLS) for(const id in bk.D[c]){ const v=whole?bk.D[c][id]:mergeDoc(c,DB[c][id],bk.D[c][id]); if(!same(v,DB[c][id])){ DB[c][id]=v; mark(c,id); n++ } }
  for(const k in bk.parts){ await store.back.put('recparts',k,bk.parts[k]).catch(()=>{}) }
  const all=store.dirty.size||1; flush();
  for(let t=0;t<1200&&(store.dirty.size||store.busy.size);t++){ onStep?.(1-(store.dirty.size+store.busy.size)/all); if(store.fail) throw store.fail; await wait(100) }
  onStep?.(1); tell('data',{col:'all',far:1}); return n;
}
// đưa file cho người học: trang trên claude.ai phải qua cửa của Claude, nơi khác thì tải thẳng; app ghim trên iPhone đưa qua bảng Chia sẻ để lưu vào Tệp
async function giveFile(name,text,type='application/json'){
  if(SOLO&&isIOS&&PINNED){ const f=new File([text],name,{type}); if(navigator.canShare?.({files:[f]})) try{ await navigator.share({files:[f]}); return true }catch(e){ if(e?.name==='AbortError') return false } }
  if(SOLO||!window.claude?.use){ const u=URL.createObjectURL(new Blob([text],{type})), a=document.createElement('a'); a.href=u; a.download=name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),20000); return true }
  if(!cap.dl) throw 'Trang đang mở ở nơi không cho tải file. Hãy mở bằng Chrome hoặc Safari trên máy tính hoặc điện thoại.';
  try{ await cap.dl.save({filename:name,data:text}); return true }
  catch(e){ if(e?.code==='declined') return false; throw {host_unavailable:'Ứng dụng Claude trên máy này chưa cho lưu file. Mở trang bằng Chrome hoặc Safari rồi bấm lại.',rate_limited:'Bạn vừa bấm nhiều lần. Đợi một phút rồi thử lại.'}[e?.code]||'Chưa tải được file. Thử lại, hoặc mở trang bằng trình duyệt trên máy tính.' }
}

// Xuất file dự phòng trong một chạm: nút ở Cài đặt và thẻ nhắc ở Hôm nay cùng dùng. Trả về tên file, hoặc '' khi bạn đóng bảng lưu giữa chừng
async function xuatLuu(kemGiong){ clockSave(); const ten=`fluentia-${TODAY}.json`; if(!await giveFile(ten,JSON.stringify(await makeBackup(kemGiong)))) return ''; ls.set('backup',TODAY); ls.set('nag',null); return ten }
// Nhắc sao lưu: đã 7 ngày kể từ lần xuất .json gần nhất, chưa xuất lần nào thì tính từ ngày học đầu tiên. Bấm ẩn thì 3 ngày nữa mới nhắc lại. Sổ nằm trong tài khoản Claude thì không cần nhắc. Trả về số ngày đã qua, 0 là chưa phải nhắc
const HANLUU = 7, HOANLUU = 3;
function nhacLuu(){ if(store.mode!=='local') return 0; const b=brief(DB), tu=ls.get('backup','')||b.from, an=ls.get('nag',''), qua=an?ddiff(an,TODAY):-1; if(!b.days||qua>=0&&qua<HOANLUU) return 0; const n=ddiff(tu,TODAY); return n>=HANLUU?n:0 }

// ---- số liệu ----
const dayMin = d=>sum(Object.values(d?.m||{}))/60;
const today = ()=>DB.days[TODAY]||{};
const okDay = d=>dayMin(d)>=10||(d?.done&&d.plan&&d.plan.length&&d.plan.every(s=>d.done[s.id]));
// chuỗi ngày: nghỉ một ngày vẫn giữ, nghỉ hai ngày liền thì tính lại
function streakOf(days){
  const ks=Object.keys(days).filter(k=>okDay(days[k])).sort(); let best=0,run=0,prev='';
  for(const k of ks){ run=prev&&ddiff(prev,k)<=2?run+1:1; best=Math.max(best,run); prev=k }
  return {now:prev&&ddiff(prev,TODAY)<=2?run:0,best,last:prev,n:ks.length};
}
const addMin = (skill,s)=>{ if(s>=1) mut('days',TODAY,d=>{ d.m??={}; d.m[skill]=(d.m[skill]||0)+Math.round(s) }) };
const addPt = (k,v)=>{ if(isFinite(v)) mut('days',TODAY,d=>{ d.pts??={}; (d.pts[k]??=[]).push(Math.round(v*10)/10); if(d.pts[k].length>60) d.pts[k].shift() }) };
const addWords = n=>{ if(n>0) mut('days',TODAY,d=>{ d.w=(d.w||0)+n }) };
const allPts = (k,from,to)=>Object.entries(DB.days).filter(([d])=>(!from||d>=from)&&(!to||d<=to)).sort((a,b)=>a[0]<b[0]?-1:1).flatMap(([,d])=>d.pts?.[k]||[]);
const total = f=>sum(Object.values(DB.days).map(f));

// ---- thông báo và tờ giấy nổi ----
let toastT=0;
function toast(msg,label,fn){ const t=$('#toast'); t.innerHTML=`<span>${esc(msg)}</span>${label?`<button class="lk" type="button">${esc(label)}</button>`:''}`; t.classList.add('on'); if(label) $('button',t).onclick=()=>{ t.classList.remove('on'); fn() }; clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('on'),label?9000:4200) }
function sheet(html,onOpen){ const d=$('#sheet'); tell('sheet'); d.innerHTML=`<div class="in"><button class="ib close" type="button" aria-label="Đóng">${ico('x')}</button>${html}</div>`; if(!d.open) d.showModal(); $('.close',d).onclick=()=>d.close(); onOpen?.(d); return d }
// vẽ lại một trang mà mục gấp nào đang mở thì vẫn mở
function giuMo(root,ve){ const ten=s=>s.parentElement.id||s.textContent, M=new Set($$('details[open]>summary',root).map(ten)); ve(); if(M.size) $$('details>summary',root).forEach(s=>{ if(M.has(ten(s))) s.parentElement.open=true }) }
const shut = ()=>{ const d=$('#sheet'); if(d.open) d.close() };
// chữ Claude trả về: luôn thoát ký tự trước, chỉ hiểu đậm, gạch đầu dòng, xuống dòng
function md(t){
  const line=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>').replace(/`([^`]+)`/g,'<b>$1</b>');
  let out='',ul=false; for(const raw of String(t||'').split('\n')){ const s=raw.trim(), li=s.match(/^(?:[-•*]|\d+[.)])\s+(.*)/); if(li){ if(!ul){ out+='<ul>'; ul=true } out+=`<li>${line(li[1])}</li>`; continue } if(ul){ out+='</ul>'; ul=false } if(s) out+=`<p>${line(s.replace(/^#+\s*/,''))}</p>` } return out+(ul?'</ul>':'');
}
async function copyText(t){ try{ await navigator.clipboard.writeText(t); toast('Đã chép.'); return true }catch{ sheet(`<h2>Chép đoạn này</h2><textarea rows="8" readonly>${esc(t)}</textarea>`,d=>$('textarea',d).select()); return false } }

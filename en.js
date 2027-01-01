// Ngôn ngữ của app: Tiếng Việt hoặc English (conf('ngon'), nhớ thêm trên máy để lúc mở app khỏi chớp chữ Việt).
// Mọi trang vẫn viết bằng tiếng Việt; bật English thì chữ nào vừa hiện ra là được thay ngay theo ento.js, trước khi máy vẽ lên màn hình.
// Nghĩa của câu, của từ, phụ đề Việt và lời thầy viết riêng cho bạn không có trong bảng nên vẫn là tiếng Việt, để học.
const ngon = (()=>{
  const M=new Map, MAU=new Map, nho=new Map, goc=new WeakMap, gocTT=new WeakMap, TT=['aria-label','placeholder','title','alt']; let bat=false, mat=null, xong=false;
  const CHU=/[\p{L}]{2,}/gu, SO=/\d+(?:[.,:]\d+)*/g, VIET={test:s=>{ const w=s.split(/\s+/), n=w.filter(x=>/[À-ỹđĐ]/.test(x)).length; return n/w.length>.3 }}, TEN=/^(?:[\p{Lu}\d][^\s]*(?: |$)){1,4}$/u, // chữ Việt chưa dịch được thì chỉ cho qua nếu là tên riêng
    thoat=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  // mẫu có {}: xếp theo chữ dài nhất nằm ngoài {} để khỏi dò cả bảng
  function mo(){ if(xong) return; xong=true; const them=(v,e)=>{ if(v&&e&&v.length>3&&!M.has(v)) M.set(v,e) }; for(const d of ENTO.trim().split('\n')){ const [v,e]=d.split('¦'); M.set(v,e); if(!v.includes('{}')) continue; const tu=(v.replace(/\{\}/g,' ').match(CHU)||[]).sort((a,b)=>b.length-a.length)[0]; if(!tu) continue; if(!MAU.has(tu)) MAU.set(tu,[]); MAU.get(tu).push([v.length-2*v.split('{}').length,v,e]) } for(const L of MAU.values()) L.sort((a,b)=>b[0]-a[0]);
    // tên bài, tên chủ đề, tên sở thích đã có sẵn chữ Anh trong dữ liệu
    for(const b of Object.values(BAITX)) for(const l of b.split('\n')) if(/^[@#]/.test(l)){ const [v,e]=l.slice(1).split('|'); them(v,e) } for(const c of CHUDE) them(c[2],c[3]); for(const t of THEMES) them(t.vi,t.en); for(const l of LESSONS) them(l.vi,l.title); for(const t of THICH) them(t.n,t.en) }
  const dien=(e,g)=>{ let i=0; return e.replace(/\{(\d?)\}/g,(m,n)=>g[n?n-1:i++]??'') };
  const NHIEU={days:'day',hours:'hour',minutes:'minute',seconds:'second',words:'word',phrases:'phrase',sentences:'sentence',lines:'line',scenes:'scene',videos:'video',songs:'song',lessons:'lesson',mistakes:'mistake',cards:'card',rounds:'round',times:'time',things:'thing',badges:'badge',topics:'topic',oranges:'orange',questions:'question',turns:'turn',steps:'step',talks:'talk',groups:'group',stamps:'stamp',weeks:'week',stars:'star',recordings:'recording',points:'point',stages:'stage',stops:'stop',parts:'part'};
  const laTen=s=>{ const h=typeof DB==='object'&&DB?.conf?.hs||ls.get('chao-do'); return !!h&&(s===h.ten||s===h.bd) };
  const mot=s=>s.replace(/(^|[^\d.,:/])1 ((?:more |new |old |study |gold |saved |movie )*)([a-z]+)\b/g,(m,t,k,c)=>NHIEU[c]?t+'1 '+k+NHIEU[c]:m);
  function tim(s,sau){ // chữ đã gọn khoảng trắng → chữ Anh, hoặc null
    if(laTen(s)) return null; const co=M.get(s); if(co!==undefined&&!s.includes('{}')) return co; if(!/\p{L}/u.test(s)) return null;
    const so=[], k=s.replace(SO,x=>{ so.push(x); return '{}' }); if(so.length){ const e=M.get(k); if(e!==undefined) return mot(dien(e,so)) }
    const c0=s[0], doi=c0===c0.toLowerCase()?c0.toUpperCase():c0.toLowerCase(); if(doi!==c0){ const e=M.get(doi+s.slice(1)); if(e!==undefined&&!e.includes('{')) return c0<doi&&/^I\b|^[A-Z]{2}/.test(e)?e:(c0===c0.toUpperCase()?e[0].toUpperCase():e[0].toLowerCase())+e.slice(1) }
    if(sau<2){ const c=s.split(/(?<=[.!?…]) +/); if(c.length>1){ const d=c.map(x=>tim(x,sau+1)); if(d.every(Boolean)) return d.join(' ') } }
    const thu=new Set; for(const t of s.match(CHU)||[]) for(const m of MAU.get(t)||[]) thu.add(m);
    for(const m of [...thu].sort((a,b)=>b[0]-a[0])){ for(const k of [3,4]){ m[k]??=new RegExp('^'+m[1].split('{}').map(thoat).join(k===3?'([\\s\\S]*?)':'([\\s\\S]*)')+'$','u'); const g=m[k].exec(s); if(!g) break; let hong=false; const v=g.slice(1).map(x=>{ const t=x.trim(); if(!t||!VIET.test(t)) return x; const e=sau<3?tim(t,sau+1):null; if(e===null&&!TEN.test(t)&&!laTen(t)) hong=true; return e===null?x:x.replace(t,()=>e) }); if(hong) continue; return mot(dien(m[2],v).replace(/  +/g,' ')) } }
    if(sau<2){ const p=s.split(/( · |, |: )/); if(p.length>2){ const d=p.map((x,i)=>i%2?x:tim(x,3)??(VIET.test(x)&&!TEN.test(x)?null:x)); if(d.every(x=>x!==null)&&d.some((x,i)=>x!==p[i])) return d.join('') } }
    return null }
  function dich(s){ const t=s.replace(/\s+/g,' ').trim(); if(!t||t.length>900) return null; let e=nho.get(t); if(e===undefined){ e=tim(t,0); if(nho.size>4000) nho.clear(); nho.set(t,e) } return e===null?null:s.match(/^\s*/)[0]+e+s.match(/\s*$/)[0] }
  // chỗ không đụng vào: câu tiếng Anh, nghĩa đi kèm câu tiếng Anh, chữ người học gõ
  const BO='[lang=en],[lang=vi]:not(html),.vi,[data-vi],script,style,textarea,.phude,.vnh-bub', nghia=e=>/^(SMALL|P|SPAN|I|EM)$/.test(e.tagName)&&e.previousElementSibling?.lang==='en';
  const chuaRa=e=>!e||e.closest(BO)||nghia(e)||(e.parentElement&&nghia(e.parentElement));
  function chu(n){ const e=n.parentElement, c=goc.get(n); if(c&&c[1]===n.data) return; if(!/\p{L}/u.test(n.data)||(chuaRa(e)&&!/^\s*giọng \S+( \S+)?\s*$/i.test(n.data))) return; const m=e.dataset.en||dich(n.data); if(m===null||m===n.data) return; goc.set(n,[n.data,m]); n.data=m; const h=e.closest('h1'); if(h){ const o=h.closest('[style*="--n:"]'); o?.style.setProperty('--n',h.textContent.trim().length) } }
  function tt(e,a){ const v=e.getAttribute(a); if(!v) return; const c=gocTT.get(e)||{}; if(c[a]?.[1]===v||a==='alt'&&!v) return; const m=dich(v); if(m===null||m===v) return; c[a]=[v,m]; gocTT.set(e,c); e.setAttribute(a,m) }
  function quet(r){ if(r.nodeType===3) return chu(r); if(r.nodeType!==1) return; const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT), L=[]; while(w.nextNode()) L.push(w.currentNode); L.forEach(chu); for(const a of TT){ if(r.hasAttribute(a)) tt(r,a); for(const e of r.querySelectorAll('['+a+']')) tt(e,a) } }
  const xem=L=>{ for(const m of L){ if(m.type==='childList') m.addedNodes.forEach(n=>n.isConnected&&quet(n)); else if(m.type==='characterData') m.target.isConnected&&chu(m.target); else tt(m.target,m.attributeName) } mat.takeRecords() };
  function tra(r){ const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT); while(w.nextNode()){ const n=w.currentNode, c=goc.get(n); if(c&&c[1]===n.data) n.data=c[0]; goc.delete(n) } for(const a of TT) for(const e of r.querySelectorAll('['+a+']')){ const c=gocTT.get(e)?.[a]; if(c&&c[1]===e.getAttribute(a)) e.setAttribute(a,c[0]) } }
  function dat(k){ const b=k==='en'; if(b===bat) return; bat=b; ls.set('ngon',b?'en':null); document.documentElement.classList.toggle('chu-anh',b); if(b){ mo(); quet(document.body); mat??=new MutationObserver(xem); mat.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:TT}) } else { mat?.disconnect(); tra(document.body) } }
  if(ls.get('ngon')==='en') dat('en');
  return {dat,dich:s=>bat?dich(s)??s:s,get en(){ return bat }}
})();

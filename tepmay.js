// Video trong máy người học: đoạn TikTok, Facebook đã lưu về, video quay màn hình, phim tự có. Chọn một lần là luyện được như video YouTube: lặp từng câu, chữ Anh, chữ Việt.
// Video nằm trong kho của trình duyệt trên máy này, không vào sổ học hay file sao lưu, không lên mạng. Chỉ khi bạn bấm làm phụ đề thì phần tiếng (không có hình) được gửi tới Google bằng khoá của bạn.
// TikTok và Facebook không cho trang khác lấy tiếng từ đường dẫn: dán link của hai nơi đó thì chỉ mở được video, muốn có phụ đề phải chọn video đã lưu.
const tepMay = (()=>{
  const TOIDA=600e6, nho=new Map(); // nho: video vừa chọn, dùng được ngay cả khi máy không cho cất
  const ds=()=>ls.get('tep',{}), ghi=(k,v)=>{ const d=ds(); if(v) d[k]=v; else delete d[k]; if(!ls.set('tep',d)&&v){ d[k]={...v,im:''}; ls.set('tep',d) } };
  const co=k=>nho.has(k)||!!ds()[k], anh=k=>ds()[k]?.im||'', ma=k=>'tep:'+k, mb=n=>vnum(Math.max(1,Math.round(n/1e6)));
  const lay=async k=>nho.get(k)||(await khoChu.tep.lay(k).catch(()=>null))?.b||null;
  // mở thử: máy có phát được không, dài bao lâu, và chụp một khung hình làm ảnh bìa. Máy không cho chụp thì thôi
  const thu=f=>new Promise(ok=>{ const v=document.createElement('video'), u=URL.createObjectURL(f); let xong=false; const het=r=>{ if(xong) return; xong=true; clearTimeout(h); v.onerror=null; v.removeAttribute('src'); v.load(); URL.revokeObjectURL(u); ok(r) }, h=setTimeout(()=>het({d:v.duration||0,im:''}),8000);
    const chup=()=>{ let im=''; try{ if(v.videoWidth){ const c=document.createElement('canvas'), k=Math.max(320/v.videoWidth,200/v.videoHeight), w=v.videoWidth*k, g=v.videoHeight*k; c.width=320; c.height=200; c.getContext('2d').drawImage(v,(320-w)/2,(200-g)*.3,w,g); im=c.toDataURL('image/jpeg',.62) } }catch{} het({d:v.duration||0,im}) };
    v.muted=true; v.playsInline=true; v.preload='auto'; v.onerror=()=>het(null); v.onloadeddata=()=>{ v.onseeked=()=>v.requestVideoFrameCallback&&!document.hidden?(v.requestVideoFrameCallback(chup),setTimeout(chup,400)):chup(); v.currentTime=Math.min(1.5,(v.duration||0)/3) }; v.src=u });
  // tên tệp của điện thoại thường là một dãy số, khi đó đặt tên theo ngày; bạn đổi lại được trong bài
  const ten=f=>{ const t=String(f.name||'').replace(/\.\w{2,5}$/,'').replace(/[_+]+/g,' ').trim(); return !t||/^(img|vid|mov|video|movie|image|trim|rpreplay|screen ?rec|fullsize|snaptik|ssstik|copy|[\da-f]{6,}|v\d)/i.test(t)||!/[a-zà-ỹ]{3}/i.test(t)?`Video ngày ${dvi(TODAY)}`:t.slice(0,80) };
  async function nhan(f,k=''){
    if(!f) return ''; if(!/^(video|audio)\//.test(f.type)&&!/\.(mp4|m4v|mov|webm|3gp|mp3|m4a|aac|wav|ogg|opus)$/i.test(f.name)){ toast('Tệp này không phải video.'); return '' }
    if(f.size>TOIDA){ toast(`Video này nặng ${mb(f.size)} MB, quá sức của app. Cắt lấy đoạn bạn cần rồi chọn lại nhé.`); return '' }
    toast('Đang cất video vào app…'); const r=await thu(f); if(!r){ toast('Máy này không phát được tệp đó. Chọn video khác nhé.'); return '' }
    const id=k||'my-'+hid(f.name+f.size+(f.lastModified||'')), cu=co(id); nho.set(id,f); let giu=true; try{ await khoChu.tep.cat({id,b:f}) }catch{ giu=false }
    if(giu) ghi(id,{n:f.size,im:r.im}); if(cu&&k) await phu.quen(ma(id)); // thay video khác cho cùng một link thì phụ đề cũ không còn đúng
    mut('videos',id,x=>{ if(!x.url){ x.src='may'; x.t=x.t||ten(f) } if(isFinite(r.d)&&r.d) x.len=Math.round(r.d); x.save=x.save||TODAY; x.add??=TODAY; delete x.xoa });
    toast(giu?'Đã có trong app. Video chỉ nằm trên máy này.':'Bộ nhớ máy đang đầy nên video chỉ dùng được trong lần mở app này.'); return id;
  }
  async function bo(k){ nho.delete(k); ghi(k,null); await khoChu.tep.bo(k); await phu.quen(ma(k)); mut('videos',k,x=>{ x.save=0; if(!x.url) x.xoa=1 }) }

  // ---- lấy phần tiếng ----
  // Video điện thoại gần như luôn là mp4 hoặc mov có tiếng AAC. Đọc mục lục của tệp rồi nhặt đúng các mẩu tiếng cần dùng, không phải giải mã, nên nhanh và nhẹ kể cả khi video nặng vài trăm MB.
  const so=(d,o)=>d.getUint32(o), chu4=(d,o)=>String.fromCharCode(d.getUint8(o),d.getUint8(o+1),d.getUint8(o+2),d.getUint8(o+3)), so8=(d,o)=>so(d,o)*2**32+so(d,o+4);
  // các hộp nằm trong đoạn từ o đến e: [tên, đầu ruột, cuối]
  const hop=(d,o,e)=>{ const L=[]; while(o+8<=e){ let n=so(d,o), h=8; const t=chu4(d,o+4); if(n===1){ if(o+16>e) break; n=so8(d,o+8); h=16 } else if(!n) n=e-o; if(n<h||o+n>e) break; L.push([t,o+h,o+n]); o+=n } return L };
  const vao=(d,p,...T)=>{ for(const t of T) p=p&&hop(d,p[1],p[2]).find(x=>x[0]===t); return p };
  const mucLuc=async b=>{ let o=0; while(o+8<=b.size){ const d=new DataView(await b.slice(o,o+16).arrayBuffer()), t=chu4(d,4); let n=so(d,0), h=8; if(n===1){ n=so8(d,8); h=16 } else if(!n) n=b.size-o; if(n<h||t==='moof'||!/^[\w \u00a9-]{4}$/.test(t)) return null; if(t==='moov') return n>80e6?null:new DataView(await b.slice(o+h,o+n).arrayBuffer()); o+=n } return null };
  // cấu hình AAC nằm lồng trong ba lớp thẻ mô tả: [loại, thứ tự của tần số, số kênh]
  const cauHinh=(d,p,e)=>{ const the=()=>{ const t=d.getUint8(p++); let c, n=0; do{ c=d.getUint8(p++); n++ }while(c&128&&n<4); return t }; if(the()!==3) return null; p+=2; const f=d.getUint8(p++); if(f&128) p+=2; if(f&64) p+=1+d.getUint8(p); if(f&32) p+=2; if(the()!==4||d.getUint8(p)!==64) return null; p+=13; if(the()!==5) return null;
    let i=p*8; const lay=k=>{ let v=0; while(k--){ v=v<<1|d.getUint8(i>>3)>>7-(i&7)&1; i++ } return v }; let l=lay(5); const f1=lay(4), k=lay(4); if(l===5||l===29){ if(lay(4)===15) lay(24); l=lay(5) } return i>e*8||l<1||l>4||f1>12||!k||k>7?null:[l,f1,k] };
  function duongTieng(d){
    const G=hop(d,0,d.byteLength), mv=G.find(x=>x[0]==='mvhd'), nhip=p=>so(d,p[1]+(d.getUint8(p[1])?20:12)), chung=mv?nhip(mv):1000;
    for(const tr of G.filter(x=>x[0]==='trak')){ const md=vao(d,tr,'mdia'), hd=vao(d,md,'hdlr'), mh=vao(d,md,'mdhd'), B=vao(d,md,'minf','stbl'); if(!hd||!mh||!B||chu4(d,hd[1]+8)!=='soun') continue;
      const T=Object.fromEntries(hop(d,B[1],B[2]).map(x=>[x[0],x])), sd=T.stsd, sz=T.stsz, sc=T.stsc, tt=T.stts, co4=T.stco||T.co64; if(!sd||!sz||!sc||!tt||!co4||chu4(d,sd[1]+12)!=='mp4a') continue;
      let c=null; for(let p=sd[1]+16;p<sd[2]-12&&!c;p++) if(so(d,p)===0x65736473) c=cauHinh(d,p+8,sd[2]); if(!c) continue; const ts=nhip(mh), S=[]; // S: từng mẩu tiếng [chỗ nằm trong tệp, số byte, giây]
      const deu=so(d,sz[1]+4), n=so(d,sz[1]+8), nk=so(d,co4[1]+4), dai=T.stco?4:8, nc=so(d,sc[1]+4); let i=0, q=0, ti=0, con=so(d,tt[1]+4)?so(d,tt[1]+8):0, gio=0;
      for(let k=1;k<=nk&&i<n;k++){ while(q+1<nc&&so(d,sc[1]+8+12*(q+1))<=k) q++; let o=dai===4?so(d,co4[1]+4+4*k):so8(d,co4[1]+8*k); for(let j=so(d,sc[1]+12+12*q);j--&&i<n;i++){ const z=deu||so(d,sz[1]+12+4*i); S.push([o,z,gio/ts]); o+=z; while(!con&&ti+1<so(d,tt[1]+4)) con=so(d,tt[1]+8+8*++ti); gio+=so(d,tt[1]+12+8*ti); con-- } }
      // tệp có thể cho tiếng vào muộn hơn hình, hoặc bỏ một khúc đầu: dịch giờ theo đó để chữ khớp miệng
      const el=vao(d,tr,'edts','elst'), E=[]; if(el){ const v=d.getUint8(el[1]), m=so(d,el[1]+4); let p=el[1]+8, t=0; for(let k=0;k<m&&k<400;k++){ const x=(v?so8(d,p):so(d,p))/chung, y=v?(so(d,p+8)===0xffffffff?-1:so8(d,p+8)):d.getInt32(p+4); p+=v?20:12; if(y>=0) E.push([t,y/ts,x||Infinity]); t+=x } }
      if(E.length) return {c,S:E.flatMap(([t,y,x])=>S.filter(s=>s[2]>=y-.03&&s[2]<y+x).map(s=>[s[0],s[1],t+s[2]-y]))}; return {c,S} }
    return null;
  }
  async function nhatAac(b,tu,den){
    const d=await mucLuc(b), r=d&&duongTieng(d); if(!r) return null; const S=r.S.filter(s=>s[2]>=tu&&s[2]<den&&s[1]>0&&s[1]<8185), [l,f,k]=r.c; if(!S.length) return null;
    const K=[]; for(const s of S){ const x=K.at(-1); if(x&&x.o+x.n===s[0]) { x.n+=s[1]; x.L.push(s[1]) } else K.push({o:s[0],n:s[1],L:[s[1]]}) } if(K.some(x=>x.o+x.n>b.size)) return null;
    const ra=[]; for(let i=0;i<K.length;i+=24) ra.push(...await Promise.all(K.slice(i,i+24).map(async x=>{ const g=new Uint8Array(await b.slice(x.o,x.o+x.n).arrayBuffer()), m=new Uint8Array(x.n+7*x.L.length); let p=0, q=0; for(const z of x.L){ const n=z+7; m.set([255,241,l-1<<6|f<<2|k>>2,(k&3)<<6|n>>11,n>>3&255,(n&7)<<5|31,252],q); m.set(g.subarray(p,p+z),q+7); p+=z; q+=n } return m })));
    return {mime:'audio/aac',b:new Blob(ra),tu:S[0][2]};
  }
  // tệp kiểu khác thì nhờ trình duyệt giải mã, rồi ghi lại thành tiếng một kênh 16 kHz
  async function giaiMa(b,tu,den){
    const C=window.OfflineAudioContext||window.webkitOfflineAudioContext; if(!C||b.size>200e6) return null; const ab=await b.arrayBuffer(); let c; try{ c=new C(1,1,16000) }catch{ c=new C(1,1,44100) } const a=await new Promise((ok,no)=>{ const p=c.decodeAudioData(ab,ok,no); p?.catch?.(no) });
    const ti=a.sampleRate/16000, t0=Math.floor(tu*a.sampleRate), n=Math.floor((Math.min(den,a.duration)-tu)*16000), K=Array.from({length:a.numberOfChannels},(_,i)=>a.getChannelData(i)); if(n<1600) return null; const v=new DataView(new ArrayBuffer(44+n*2)), chu=(o,s)=>[...s].forEach((x,i)=>v.setUint8(o+i,x.charCodeAt(0)));
    chu(0,'RIFF'); v.setUint32(4,36+n*2,true); chu(8,'WAVEfmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,16000,true); v.setUint32(28,32000,true); v.setUint16(32,2,true); v.setUint16(34,16,true); chu(36,'data'); v.setUint32(40,n*2,true);
    for(let i=0;i<n;i++){ const x=t0+Math.floor(i*ti), y=Math.max(x+1,t0+Math.floor((i+1)*ti)); let s=0; for(const k of K) for(let j=x;j<y;j++) s+=k[j]||0; v.setInt16(44+i*2,clamp(s/(y-x)/K.length,-1,1)*32767,true) } return {mime:'audio/wav',b:new Blob([v]),tu};
  }
  const loi=code=>Object.assign(Error(code),{code});
  // phần tiếng từ giây tu tới giây den, sẵn để gửi đi: {mime, data, tu: giây thật của tiếng đầu tiên}
  async function tieng(k,tu,den){
    const b=await lay(k); if(!b) throw loi('tep_mat'); let r=null; try{ r=await nhatAac(b,tu,den) }catch{} if(!r) try{ r=await giaiMa(b,tu,den) }catch{} if(!r) throw loi('tep_cam');
    const data=await new Promise((ok,no)=>{ const f=new FileReader(); f.onload=()=>ok(String(f.result).split(',')[1]||''); f.onerror=()=>no(f.error); f.readAsDataURL(r.b) }); return {mime:r.mime,data,tu:r.tu};
  }
  const nut=(k='',t='Chọn video trong máy',c='soft')=>`<label class="btn ${c} file">${ico('film')}<span>${t}</span><input type="file" accept="video/*" data-tep="${esc(k)}"></label>`;
  // iPhone chỉ báo đã chọn xong khi ô chọn tệp còn nằm trong trang, nên ô nằm sẵn trong nút, bắt chung ở đây
  document.addEventListener('change',async e=>{ const i=e.target; if(i?.type!=='file'||i.dataset.tep===undefined) return; const f=i.files?.[0], lb=i.closest('label'), k=i.dataset.tep, h=location.hash; if(!f) return; lb.classList.add('ban'); i.disabled=true; const id=await nhan(f,k); i.disabled=false; i.value=''; lb.classList.remove('ban'); if(!id||location.hash!==h) return; if(h==='#xem-'+id) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash='#xem-'+id });
  return {co,anh,lay,nhan,bo,tieng,nut,ma,nang:k=>ds()[k]?.n||0};
})();

// ---- trang Video của bạn: dán link, chọn video trong máy, danh sách đã mang vào ----
const tepCua = ()=>Object.entries(DB.videos).filter(([k])=>k.startsWith('my-')&&vid(k)).sort((a,b)=>(b[1].add||'')<(a[1].add||'')?-1:1).map(x=>x[0]);
const oDan = ()=>`<div class="card odan"><form class="paste"><label class="vh" for="url">Đường dẫn video</label><input id="url" class="tx" type="text" inputmode="url" placeholder="Dán link YouTube, TikTok, Facebook" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">Luyện video này</button></form>${SOLO?`<p class="hoac"><span>hoặc</span></p>${tepMay.nut('','Chọn video trong điện thoại','soft rong')}<p class="tip">Dành cho video TikTok, Facebook bạn đã lưu về máy hoặc quay màn hình.</p>`:''}</div>`;
// ô còn trống mà bấm nút thì tự lấy đường dẫn vừa chép; người ta hay chia sẻ kèm cả câu chữ nên chỉ nhặt phần đường dẫn
async function guiLink(e){
  const o=e.target.closest?.('.paste')&&$('#url',e.target); if(!o) return; e.preventDefault(); let t=o.value.trim(); if(!t) try{ t=(await navigator.clipboard.readText()).trim() }catch{}
  const id=t&&addMine(t.match(/https?:\/\/\S+/)?.[0]||t); if(!id){ o.focus(); return toast(t?'Đường dẫn này chưa đúng. Mở video, bấm Chia sẻ rồi chọn Sao chép liên kết.':'Chạm giữ vào ô rồi chọn Dán nhé.') } location.hash='#xem-'+id;
}
// link TikTok, Facebook: chỉ cách mang video vào app. Chọn xong thì vẫn là bài này, có thêm phụ đề và nghe từng câu
const tepHuong = (v,hong)=>`<section class="card luu"><h2>${hong||v.src==='may'?'Chọn lại video':'Muốn có chữ Anh, chữ Việt và nghe lại từng câu?'}</h2>${hong?'<p>Không mở được video này trong máy. Có thể máy đã dọn bộ nhớ của app.</p>':v.src==='may'?'<p>Video này không nằm trên máy bạn đang dùng. Chọn lại video đó ở đây là học tiếp được.</p>':`<p>${v.src==='web'?'Trang này':esc(v.ch)} không cho app khác lấy tiếng từ đường dẫn, nên bạn mang video vào app bằng hai bước:</p><ol class="tips">${v.src==='tt'?'<li><b>Lưu video về máy.</b> Mở video trong TikTok, bấm <b>Chia sẻ</b>, chọn <b>Lưu video</b>. Không có nút đó thì quay màn hình.</li>':'<li><b>Quay màn hình đoạn bạn cần.</b> Trên iPhone: vuốt từ góc trên bên phải xuống, bấm nút tròn <b>Ghi màn hình</b>, rồi mở video cho chạy. Xong thì bấm nút đỏ ở trên cùng để dừng, video tự vào Ảnh.</li>'}<li><b>Chọn video vừa lưu</b> bằng nút dưới đây.</li></ol>${v.src==='tt'?'':'<p class="tip">Chưa thấy nút Ghi màn hình? Ngay ở chỗ vừa vuốt xuống, bấm dấu + ở góc trên bên trái, chọn Thêm điều khiển rồi chọn Ghi màn hình. iPhone đời cũ thì thêm trong Cài đặt, mục Trung tâm điều khiển.</p>'}`}
  <div class="btns">${tepMay.nut(v.key,hong||v.src==='may'?'Chọn lại video':'Chọn video vừa lưu','big')}</div>${hong||v.src==='may'?'':`<h3>Hoặc tìm đoạn đó trên YouTube</h3><p>Clip nổi tiếng thường có trên YouTube. Chép link rồi dán vào app là có phụ đề luôn, khỏi lưu.</p><form class="paste tim" action="https://www.youtube.com/results" target="_blank"><label class="vh" for="tyt">Video nói về gì</label><input id="tyt" name="search_query" class="tx" placeholder="Ví dụ: Ronaldo speech Dubai" autocomplete="off" required><button class="btn soft">Tìm trên YouTube</button></form>`}</section>`;
const tepTen = (k,xong)=>sheet(`<form class="wsheet"><h2>Đặt tên cho video</h2><label class="vh" for="tent">Tên video</label><input id="tent" class="tx" maxlength="80" value="${esc(vst(k).t||'')}" autocomplete="off"><div class="btns"><button class="btn big">Lưu tên</button></div></form>`,d=>{ const f=$('form',d), i=$('input',f); f.onsubmit=e=>{ e.preventDefault(); const t=i.value.trim(); if(t) mut('videos',k,x=>{ x.t=t }); shut(); if(t) xong() }; i.select() });
const tepBo = k=>sheet(`<div class="wsheet"><h2>Xoá video này khỏi app?</h2><p>Video gốc trong Ảnh của điện thoại vẫn còn. Phụ đề đã làm cho video này cũng mất theo.</p><div class="btns"><button type="button" class="btn big" data-x="1">Xoá khỏi app</button><button type="button" class="btn line" data-x="">Để lại</button></div></div>`,d=>{ $('.btns',d).onclick=async e=>{ const b=e.target.closest('[data-x]'); if(!b) return; shut(); if(!b.dataset.x) return; tube.close(); await tepMay.bo(k); toast('Đã xoá khỏi app.'); location.hash='#video-cua-toi' } });

// clip nên thử, lấy từ kênh chính thức của ban tổ chức trên YouTube: [mã, tên, kênh, dài, giới thiệu]
const GOIY = [
 ['A7sUbg4ki-M','“Stop the war, the world needs peace” - Cristiano Ronaldo','Globe Soccer Awards','1:07','Ronaldo kêu gọi ngừng chiến tranh khi lên nhận giải ở Dubai, tối 28/12/2026.'],
 ['M3AwglLVgnw','Cristiano Ronaldo | The Greatest 2026','Globe Soccer Awards','9:26','Phần Ronaldo nhận giải The Greatest, do ban tổ chức đăng.']
];
const gyThe = (g,i)=>{ const v={key:'',kind:'my',yt:g[0]}; return `<li class="cd"><a href="#clip-goi-y-${i}"><span class="im">${vidPhoto(v)}<em>${esc(g[2])}</em><i>${g[3]}</i></span><b lang="en">${esc(g[1])}</b><p>${esc(g[4])}</p></a></li>` };
ROOMS['clip-goi-y']={open(root,arg){ const g=GOIY[+arg]; if(!g) return lost(root); const id=addMine('https://www.youtube.com/watch?v='+g[0],g[1]); mut('videos',id,x=>{ x.s=g[4]; x.ch=g[2]; x.len=x.len||secs(g[3]) }); location.replace('#xem-'+id) }};
ROOMS['video-cua-toi']={open(root){
  const el=frame(root,{title:'Video của bạn',sk:'nghe',lead:'Đoạn nào hay trên YouTube, TikTok, Facebook thì mang vào đây: chữ Anh, chữ Việt, nghe lại từng câu tới khi hiểu.',back:['#nghe','Nghe']}), L=tepCua();
  el.innerHTML=`${oDan()}${L.length?`<h2>Đã mang vào</h2><ul class="grid">${L.map(k=>vidCard(k,{sum:true})).join('')}</ul>`:''}<h2>Ronaldo nhận giải ở Dubai</h2><ul class="grid">${GOIY.map(gyThe).join('')}</ul>
    <details class="hop"><summary>Cách lưu video TikTok, Facebook về máy</summary><ol class="tips"><li><b>TikTok:</b> mở video, bấm Chia sẻ, chọn Lưu video.</li><li><b>Facebook, hoặc video TikTok không cho lưu:</b> quay màn hình. Trên iPhone, vuốt từ góc trên bên phải xuống, bấm nút tròn Ghi màn hình, mở video cho chạy, xong thì bấm nút đỏ ở trên cùng để dừng.</li><li>Quay lại đây, bấm Chọn video trong máy.</li></ol><p class="tip">Video chọn từ máy chỉ nằm trên máy này, không lên mạng.</p></details>`;
  root.onsubmit=guiLink; acts(root,{mark:b=>markVid(b)});
}};

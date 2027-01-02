// Phim người thật: mỗi bài là một tập phim ngắn của VOA (thuộc phạm vi công cộng), nằm sẵn trong thư mục video/ nên chạy thẳng trong trang, không qua YouTube.
// CANH (phim.js): khoá bài -> {d: độ dài, l: [[người nói, câu, nghĩa, giây bắt đầu, giây kết thúc, mốc từng từ], …]}
const canhNguon = (()=>{
  const BASE=(FILE1?WEB:'')+'video/', kho=new Map();
  // trang trên claude.ai không chứa hết phim, nên phim nằm trong kho riêng của trang; video/kho.json (chỉ có ở đó) ghi mã của từng tập
  let ma=null; const duong=k=>(ma??=fetch(BASE+'kho.json').then(r=>r.ok?r.json():{}).catch(()=>{ ma=null; return {} })).then(m=>m[k]?'/_blob/'+m[k]:BASE+k+'.mp4');
  // ở đó cũng không xin được từng khúc của file, nên tải cả tập một lần rồi giữ lại
  return k=>SOLO?BASE+k+'.mp4':kho.get(k)||(()=>{ const p=duong(k).then(u=>fetch(u)).then(r=>{ if(!r.ok) throw 0; return r.blob() }).then(b=>URL.createObjectURL(new Blob([b],{type:'video/mp4'}))); p.then(u=>kho.set(k,u),()=>kho.delete(k)); kho.set(k,p); if(kho.size>5){ const [o,x]=kho.entries().next().value; kho.delete(o); Promise.resolve(x).then(u=>URL.revokeObjectURL(u)).catch(()=>{}) } return p })();
})();
// một máy chiếu phim, mỗi máy giữ một khung hình. canh: máy của các phòng luyện; canhNho: máy riêng của tờ xem từ, không đụng tới phim đang mở trong phòng
const mayChieu = ()=>{
  const nguon=canhNguon; let v=null, xong=null, raf=0, hen=0, dich=0, khoa='', cam0=[];
  const het=r=>{ const f=xong; if(!f) return; xong=null; cancelAnimationFrame(raf); clearTimeout(hen); clearTimeout(dich); v?.pause(); if(cam0.length&&v) v.muted=false; cam0=[]; v?.parentElement?.classList.remove('chay'); f(r); tell('phim') };
  const stop=()=>het(false), toi=t=>{ if(v&&!xong) try{ v.currentTime=t }catch{} };
  function close(){ stop(); if(v){ v.removeAttribute('src'); v.load(); v.remove(); v=null } khoa='' }
  // giu: sang phim khác mà vẫn dùng khung hình cũ, vì iPhone chỉ cho khung nào đã được bấm phát một lần tự chạy tiếp
  function open(box,k,t=0,giu=false){
    if(v&&khoa===k&&v.parentElement===box&&!v.muted) return; if(giu&&v&&v.parentElement===box&&!v.muted){ stop(); khoa=k; return nap(k,t) } close(); khoa=k; v=document.createElement('video'); Object.assign(v,{playsInline:true,preload:'auto',disableRemotePlayback:true}); v.setAttribute('playsinline',''); v.setAttribute('webkit-playsinline',''); v.setAttribute('disablepictureinpicture',''); v.preservesPitch=v.webkitPreservesPitch=true; v.tabIndex=-1; box.prepend(v); nap(k,t);
  }
  function nap(k,t){ const u=nguon(k), my=v, con=()=>v===my&&khoa===k; if(typeof u==='string') v.src=u+'#t='+t.toFixed(2); else u.then(u=>{ if(con()) v.src=u+'#t='+t.toFixed(2) }).catch(()=>{ if(con()) het(null) }) }
  // chỉ lấy hình, tắt tiếng: nơi gọi tự kéo hình chạy theo tiếng của mình
  function cam(box,k,t){ open(box,k,t); if(v){ v.muted=true; v.setAttribute('muted','') } return v }
  // Bấm dừng rồi mà loa còn phát nốt một chút, nên bấm sớm hơn đúng chừng đó (tre, giây). Mỗi lần dừng thì xem phim đứng lại thật ở đâu, lệch bao nhiêu thì lần sau chỉnh bấy nhiêu, riêng cho từng máy
  const treMay=()=>clamp(+ls.get('tre-may',.03)||.03,.01,.12), doTre=(my,b,rate)=>{ const l=performance.now(); my.addEventListener('pause',()=>{ const x=(my.currentTime-b)/rate; if(v!==my||xong||document.hidden||performance.now()-l>500||Math.abs(x)>.2) return; const t=clamp(treMay()+(x+.01)*.5,.01,.12); if(Math.abs(t-treMay())>.002) ls.set('tre-may',+t.toFixed(3)) },{once:true}) };
  // phát từ giây a tới giây b. true: phát hết, false: bị ngắt, null: không phát được. im: [[giây đầu, giây cuối], …] những khúc tắt tiếng để bạn lồng tiếng vào
  function play(a,b,{rate=1,tick,im=[]}={}){
    stop(); if(!v) return Promise.resolve(null); if(talking) hush();
    return new Promise(ok=>{ const my=v; xong=ok; cam0=im; const cua=()=>xong===ok&&v===my; clearTimeout(hen); hen=setTimeout(()=>{ if(cua()&&my.readyState<3) het(null) },20000); my.parentElement.classList.add('chay');
      // xem giờ theo từng khung hình; sắp tới nơi thì hẹn giờ cho đúng chỗ, vì một khung hình dài tới 16 hay 33 phần nghìn giây
      const tre=treMay(), dung=()=>{ if(!my.ended) doTre(my,b,rate); het(true) };
      const xem=()=>{ if(!cua()) return; const t=my.currentTime, con=(b-t)/rate-tre; if(con<=.003||my.ended) return dung(); if(con<.05){ clearTimeout(dich); dich=setTimeout(()=>{ if(cua()) dung() },con*1000) } if(im.length) my.muted=im.some(([x,y])=>t>=x-.03&&t<y); tick?.(t); raf=requestAnimationFrame(xem) };
      // đang đứng trễ hơn đầu câu thì phải tua lại, kẻo mất chữ đầu; đứng sớm hơn một chút thì khỏi
      const di=()=>{ if(!cua()) return; my.playbackRate=rate; const x=my.currentTime-a; if(x>.02||x<-.04) my.currentTime=a; const p=my.play(); p?.catch?.(e=>{ if(cua()&&e?.name!=='AbortError') het(e?.name==='NotAllowedError'?false:null) }); if(cua()){ my.ontimeupdate=()=>{ if(cua()&&my.currentTime>=b-tre*rate) dung() }; xem(); tell('phim') } };
      my.onerror=()=>{ if(cua()) het(null) }; if(my.readyState>=1) di(); else { my.addEventListener('loadedmetadata',di,{once:true}); my.play()?.catch?.(()=>{}) } });
  }
  // gọi ngay trong cú bấm: iPhone chỉ cho khung phim nào đã được bấm phát một lần tự chạy tiếp về sau, kể cả sau khi hỏi xin micro
  const khoi=()=>{ if(!v||xong) return; const m=v.muted; v.muted=true; v.play()?.catch?.(()=>{}); v.pause(); v.muted=m };
  hearBus('talk',()=>{ if(talking) stop() });
  return {open,cam,play,stop,toi,close,khoi,on:()=>!!xong,san:k=>{ if(!navigator.connection?.saveData) nguon(k) }};
};
const canh = mayChieu(), canhNho = mayChieu();
// các câu của một tập. a, b: giây bắt đầu, kết thúc trong phim; w: giây của từng từ tính từ a
const mocTu = w=>w?(w.match(/../g)||[]).map(x=>parseInt(x,36)/50):null;
const cauThat = k=>(CANH[k]?.l||[]).map(([who,t,vi,a,b,w],i)=>({who,t,vi,a,b,w:mocTu(w),i,key:k,pack:k,v:'w1'}));
// Hai mép để phát riêng khúc từ giây a tới giây b của tập k (mepTrai, mepPhai ở player.js). Mốc ghi trong phim.js đã chừa sẵn chừng 0,2 giây lặng ở đầu nào có chỗ nghỉ, nên chỉ nới thêm NOIPHIM giây cho máy dừng không hụt; câu bên cạnh nói liền thì không nới. Nới nhiều hơn là dính tiếng đệm không có trong phụ đề ("No.", "Okay.") nằm giữa hai câu. Phòng nào phát từng câu của phim cũng lấy mép ở đây, đừng tự cộng thêm giây
const NOIPHIM = .03;
const khitCau = (k,a,b)=>{ let p=-9, s=1e9; for(const [,,,x,y] of CANH[k].l) if(y<=a+.05) p=Math.max(p,y); else if(x>=b-.05){ s=x; break } return [mepTrai(a,p,NOIPHIM),Math.min(CANH[k].d-.02,mepPhai(b,s,NOIPHIM))] };
// các cảnh của một tập, mỗi cảnh chừng nửa phút. s: câu đầu của từng cảnh
const canhCua = k=>{ const L=cauThat(k), s=CANH[k]?.s||[0]; return L.length?s.map((x,i)=>L.slice(x,s[i+1]??L.length)):[] };
// Chép chính tả thì chép theo lượt nói trọn vẹn, không theo từng mẩu. n (phim.js): câu đầu của từng lượt.
// Câu ngắn của cùng một người được gom lại; người kia chỉ đáp một hai chữ thì vào chung lượt, cách nhau bằng gạch ngang. Lượt chỉ có tiếng đệm (Oh, Um) thì bỏ.
const luotCanh = (k,c)=>{ const L=canhCua(k)[c]||[], n=new Set(CANH[k]?.n||L.map(x=>x.i)), O=[];
  for(const x of L){ const o=O.at(-1); if(!o||n.has(x.i)){ O.push({...x,nguoi:1}); continue } const hai=o.who!==x.who, g=hai?' – ':' '; o.t+=g+x.t; o.vi+=g+x.vi; o.w=o.w&&x.w?[...o.w,...(hai?[x.a-o.a]:[]),...x.w.map(v=>v+x.a-o.a)]:null; o.b=x.b; o.who=x.who; if(hai) o.nguoi++ }
  const Q=O.filter(o=>wordsOf(o.t).some(w=>!laDem(w))); return Q.length?Q:O };
// một cảnh có tên là bài.số, ví dụ v1-7.3
const catKhoa = key=>{ const [k,so]=String(key||'').split('.'); return [k,Math.max(0,(+so||1)-1),!!so] };
const motCanh = key=>{ const [k,c]=catKhoa(key); return canhCua(k)[c]||[] };
const tenTap = k=>CANH[k]?.t||vid(k)?.t||'';
const tenCanh = key=>{ const [k,c]=catKhoa(key); return `${tenTap(k)}, cảnh ${c+1}` };
// hình đứng yên lúc chưa bấm phát: giữa câu đầu, vì khung ngay đầu cảnh hay trúng lúc chuyển cảnh, tối đen hoặc trắng xoá
const hinhCho = L=>L.length?(L[0].a+L[0].b)/2:0;
const daiCanh = L=>L.length?Math.round(L.at(-1).b-L[0].a):0;
// khung phim: phim đã cắt bỏ mép dưới, nơi in sẵn lời thoại, nên không lộ chữ. Cần chữ thì phuDe hiện từng câu ngay dưới phim
const phimBox = (k,c='')=>`<div class="phim ${c}" style="--h:${CANH[k]?.c||.73}"><button type="button" class="phat" data-act="phat" aria-label="Phát hoặc dừng đoạn phim">${ico('play')}</button></div>`;
// chữ chạy dưới phim: trả về hàm nhận giây hiện tại, câu nào đang nói thì hiện câu đó. Câu dài đã được cắt sẵn thành cụm ngắn (catcau.js). Bật cả hai thì chữ Anh to, chữ Việt nhỏ ở dưới; chỉ bật chữ Việt thì chữ Việt to
const phuDe = (o,L,vi=true,en=true)=>{ let cu; o.classList.toggle('hai',en&&vi); if(en||vi) o.innerHTML='<small class="phcho">Chữ hiện ở đây khi có người nói</small>'; return t=>{ let j=-1; for(let k=0;k<L.length;k++) if(t>=L[k].a-.08&&t<L[k].b+.25) j=k; const x=L[j]||null; if(x===cu||!x&&cu===undefined) return; cu=x; if(!x) return; o.innerHTML=en?`<span lang="en">${plainWords(x.t)}</span>${vi&&x.vi?`<small class="vi">${esc(x.vi)}</small>`:''}`:vi?`<span class="vi">${esc(x.vi||'')}</span>`:''; o.classList.toggle('dai',(en?x.t:x.vi||'').length>78); vuaO(o) } };
// ô chữ của phòng xem phim cao cố định để đổi câu thì hàng nút không nhảy: câu nào dài quá ô thì chữ tự nhỏ lại vừa đủ
const vuaO = o=>{ if(!o?.clientHeight||!o.closest('.xem')) return; o.style.removeProperty('--co'); const c=getComputedStyle(o), cho=o.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom)+1, cao=()=>[...o.children].reduce((s,x)=>s+x.offsetHeight+3,-3); for(let x=.96;x>.6&&cao()>cho;x-=.04) o.style.setProperty('--co',x.toFixed(2)) };
addEventListener('resize',()=>vuaO($('.xem .phude')),{passive:true});

// ---- rạp nhỏ trong trang: gọi giống tube (YouTube) nhưng chạy phim người thật có sẵn trong app, có nút lùi, chậm và bật tắt chữ ----
const rap = (()=>{
  let box=null, k='', L=[], d=0, o={}, en=false, vi=false, at=0, got=0, moi=0, tr=0, rate=1, chu=null, keo=false, lc=0, ln=1, ng=false, cv=null, cho=false, luot=0; // lc: lặp câu đang nghe (1 lặp mãi; 3, 5 lần rồi sang câu sau), ln: đang tới lần mấy, ng: hết mỗi câu thì dừng, cv: [cụm đầu, cụm cuối] của câu đang phát riêng, cho: đang nghỉ một nhịp giữa hai lần lặp
  const giay=t=>{ const r=$('.rapt',box); if(r&&!keo){ r.value=t; keoToi(r,t) } const g=$('.rapg',box); if(g) g.textContent=`${mmss(t)} / ${mmss(d)}` };
  // đang phát riêng một câu thì chữ đi theo các cụm của câu đó, không nháy sang câu trước hay câu sau
  const hien=()=>{ if(en||vi) chu(cv?clamp(at,L[cv[0]].a,(L[cv[1]].a+L[cv[1]].b)/2):at) };
  const tick=t=>{ const x=t-tr; if(x>0&&x<1.5) got+=x; tr=at=t; hien(); giay(t); if(got-moi>=1){ moi=got; o.on?.({got}) } };
  const nut=()=>{ if(!box) return; $('.phude',box).hidden=!en&&!vi; $('.man',box).classList.toggle('cochu',en||vi); $$('[data-r]',box).forEach(b=>{ const q=b.dataset.r; if(q==='nut'){ const c=dang(); b.innerHTML=ico(c?'pause':'play'); b.setAttribute('aria-label',c?'Dừng':'Phát') } else if(q==='clap') nhanLap(b,lc,ln); else if(/^(en|vi|cham|nghi)$/.test(q)) b.setAttribute('aria-pressed',q==='en'?en:q==='vi'?vi:q==='nghi'?ng:rate<1) }) };
  const laiChu=()=>{ const p=$('.phude',box); p.innerHTML=''; chu=phuDe(p,L,vi,en); hien() };
  const dang=()=>canh.on()||cho, dung=()=>{ cho=false; luot++; canh.stop() }, dau=i=>mepDau(L,i,NOIPHIM), duoi=i=>Math.min(d-.02,mepCuoi(L,i,NOIPHIM));
  // Câu dài thì chữ hiện từng cụm, còn lặp, dừng, lùi, tới đều đi trọn câu. ca: [cụm đầu, cụm cuối] của câu có cụm i; cauKe: cụm gần nhất chưa nói hết ở giây t; soCau: cụm đang nói hoặc vừa nói xong
  const ca=i=>tronCau(L,i), cauKe=t=>{ const i=L.findIndex((_,i)=>duoi(i)-.1>t); return i<0?L.length-1:i }, soCau=()=>{ let j=-1; for(let i=0;i<L.length&&dau(i)<=at+.01;i++) j=i; return j };
  const chay=async()=>{ if(!box) return; if(dang()){ dung(); return nut() } const my=++luot, b0=box, o0=o, con=()=>my===luot&&box===b0&&o===o0; if(at>=d-.4) at=0; tr=at; o.on?.({play:true}); let r, v=!L.length?null:lc?ca(Math.max(0,soCau())):ng?ca(cauKe(at)):null; ln=1;
    for(;;){ cv=v; const z=canh.play(!v?at:lc?dau(v[0]):Math.max(at,dau(v[0])),v?duoi(v[1]):d-.02,{rate,tick}); nut(); setTimeout(vaoNgang); r=await z; if(r!==true||!v||!lc||!con()) break;
      if(lc===1||ln<lc) ln++; else if(v[1]<L.length-1){ v=ca(v[1]+1); ln=1 } else { lc=0; break } cho=true; await wait(350); if(!con()) return; cho=false } // đủ lần thì sang câu sau, tới câu cuối thì thôi lặp
    nut(); if(!con()) return; if(r===true&&v&&v[1]<L.length-1){ at=duoi(v[1]); return } if(r===true){ at=0; o.on?.({end:true,got}) } else if(r===null) toast('Chưa tải được phim. Xem lại mạng rồi bấm lần nữa.') };
  const toi=t=>{ const c=dang(); dung(); cv=null; at=clamp(t,0,d); giay(at); hien(); canh.toi(at); if(c) chay(); else nut() };
  // nghe lại từ đầu câu đang nói (0), câu trước (-1) hoặc câu sau (1)
  const denCau=x=>{ if(!L.length) return; const j=soCau(), [p,q]=j<0?[0,-1]:ca(j); toi(dau(ca(clamp(x<0?p-1:x?q+1:p,0,L.length-1))[0])); if(!dang()) chay() };
  function open(b,key,op={}){
    if(box!==b||k!==key){ close(); box=b; k=key; L=cauThat(k).flatMap(catCau); d=CANH[k].d; rate=1; lc=0; ng=false;
      b.innerHTML=`<div class="xem" style="--h:${CANH[k].c||.73}"><div class="man lien">${phimBox(k)}<p class="phude" hidden></p><div class="hgt">${nutGiai('r')}${nutChinh()}${nutKhoa()}</div></div>${dkPhim('r',d,[['ctr','truoc','Câu trước'],['cll','redo','Nghe lại'],['nut'],['clap','lap','Lặp câu'],['csau','sau','Câu sau']],[['en','EN','Chữ Anh'],['vi','VI','Chữ Việt'],['cham','0,75','Chậm'],['nghi','tung','Từng câu']])}${nutGoc()}</div>`;
      canh.open($('.phim',b),k,hinhCho(L));
      b.onclick=e=>{ const x=e.target.closest('[data-r],[data-act=phat],[data-pw]'); if(!x) return; e.stopPropagation(); if(x.dataset.pw){ canh.stop(); return wordSheet(x.dataset.pw) } const q=x.dataset.r; if(x.dataset.act||q==='nut') return chay(); if(/^c(tr|ll|sau)$/.test(q)) return denCau(q==='ctr'?-1:q==='csau'?1:0); if(q==='giai'){ const j=soCau(); if(j<0) return toast('Chưa có ai nói. Đợi có chữ hiện lên rồi bấm nhé.'); dung(); nut(); return giaiMo({id:k,ten:tenTap(k),L,k:j,nghe:(i,j)=>{ dung(); cv=[i,j]; canh.play(dau(i),duoi(j),{rate,tick}).then(nut); nut() },dung:()=>{ dung(); nut() }}) }
        const c=dang(); if(q==='cham'){ rate=rate<1?1:.75; nut(); if(c){ dung(); chay() } return } if(q==='clap'||q==='nghi'){ if(q==='clap'){ const l=lc; lc=vongKe(l); ng=false; if(l&&lc){ ln=1; return nut() } } else { ng=!ng; lc=0 } nut(); if(c||lc){ dung(); chay() } return } if(q==='en') en=!en; else vi=!vi; laiChu(); nut() };
      const r=$('.rapt',b); r.oninput=()=>{ keo=true; keoToi(r,r.value); $('.rapg',b).textContent=`${mmss(+r.value)} / ${mmss(d)}` }; r.onchange=()=>{ keo=false; toi(+r.value) } }
    dung(); cv=null; o=op; got=moi=at=0; en=/en|hai/.test(op.cc); vi=/vi|hai/.test(op.cc); laiChu(); nut(); giay(0); canh.toi(hinhCho(L)); if(op.auto&&navigator.userActivation?.hasBeenActive!==false) chay(); // mở bài là phim chạy luôn; vừa tải lại trang mà chưa bấm gì thì đợi bạn bấm
  }
  function close(){ if(!box) return; dung(); canh.close(); box.onclick=null; box=null; k=''; o={} }
  hearBus('cochu',()=>{ if(box){ laiChu(); nut() } });
  return {ok:v=>!!CANH[v?.key],open,close,pause:()=>canh.stop(),live:()=>true,on:()=>canh.on(),len:key=>CANH[key].d};
})();

// ---- chép chính tả với người thật: gõ tới đâu chấm tới đó ----
// Từ cuối cùng đang gõ dở thì chưa chấm: chỉ hiện xanh khi đã đúng, còn lại để xám cho tới khi có dấu cách
function chamGo(cau,g,het=false){
  const all=matchWords(cau,g,{typed:true,open:true}).seq, dung=x=>x.st==='ok'||x.st==='skip'; if(het||!g||/[\s.,!?;:]$/.test(g)) return {S:all,do:''};
  const cu=g.replace(/\S+$/,''), S=matchWords(cau,cu,{typed:true,open:true}).seq, n=L=>L.filter(x=>x.st!=='todo').length, sai=L=>L.filter(x=>x.st!=='todo'&&!dung(x)).length; return n(all)>n(S)&&sai(all)<=sai(S)?{S:all,do:''}:{S,do:g.slice(cu.length)};
}
const chamHTML = ({S,do:d})=>{ const k=S.findIndex(x=>x.st==='todo'), o=S.map(x=>x.st==='todo'?'<i class="cho"></i>':x.st==='ok'||x.st==='skip'?`<b class="w ok">${esc(x.w)}</b>`:x.st==='miss'?'<b class="w sot" aria-label="sót một từ">?</b>':`<b class="w ${x.st==='near'?'near':'bad'}">${esc(x.h)}</b>`); if(d) o.splice(k<0?o.length:k,0,`<b class="w go">${esc(d)}</b>`); return o.join(' ') };

// DB.prog.chep[bài]: {c: {cảnh: phần trăm lần gần nhất}, d: ngày làm}
const chepOf = k=>doc('prog','chep')?.[k]||{};
// bài nào chưa có phim trong app thì lấy tập đầu tiên chưa chép
const coPhim = k=>CANH[k]?k:VOA.find(v=>CANH[v.id]&&!chepOf(v.id).d)?.id||'v1-1';
const canhToi = k=>{ const c=chepOf(k).c||{}, n=canhCua(k).length; for(let j=0;j<n;j++) if(c[j]===undefined) return j; return 0 };
// từ thứ mấy khi chấm (tách ở gạch nối) nằm trong chữ thứ mấy của câu (tách ở dấu cách), để tìm đúng mốc giây
const choTu = (t,n)=>{ let k=0, i=0; for(const w of t.split(/\s+/)){ k+=wordsOf(w).length; if(n<k) return i; i++ } return i };
ROOMS.chep={open(root,arg){
  const [key,so,co]=catKhoa(arg); if(!key) return chepList(root); const C=canhCua(key); if(!C.length) return lost(root);
  const c=Math.min(C.length-1,co?so:canhToi(key)), ca=C[c], L=luotCanh(key,c), pr=chepOf(key).c||{};
  const el=frame(root,{title:tenTap(key),sk:'nghe',lead:`Chép chính tả với người thật. ${C.length>1?`Cảnh ${c+1} trong ${C.length}: `:''}${daiCanh(ca)} giây, ${L.length} câu.`,back:cur.step?null:['#chep','Chép chính tả']});
  // i: -1 xem cả cảnh, 0… từng câu. sai: các từ nghe sót hoặc nghe nhầm lúc đầu
  let i=-1, val='', xem=false, goi='', mo=false, lan=0; const kq=[]; let sai=new Set();
  const x=()=>L[i], xanh=S=>S.every(w=>w.st==='ok'||w.st==='skip'||w.st==='near');
  el.innerHTML=phimBox(key,'dinh')+'<div class="duoi"></div>'; const box=$('.phim',el), d=$('.duoi',el); canh.open(box,key,hinhCho(ca));
  const phat=async(rate=1,a,b)=>{ if(canh.on()) return canh.stop(); const at=i, r=await canh.play(a??(i<0?ca[0].a:x().a),b??(i<0?ca.at(-1).b:x().b),{rate}); if(!el.isConnected||at!==i) return; if(r===null) return toast('Chưa tải được đoạn phim. Xem lại mạng rồi bấm lần nữa.'); if(r&&i<0&&!xem){ xem=true; draw() } if(i>=0&&r) lan++ };
  const loi=q=>{ const W=wordsOf(q.t).filter((_,k)=>sai.has(k)); return W.filter(w=>NHOCHEP.test(clean(w))).length>=W.length/2?'Bạn sót từ nhỏ. Người bản xứ lướt mấy từ này rất nhanh.':'Từ đỏ là từ bạn chưa nghe ra. Bấm vào để xem nghĩa.' };
  const draw=()=>{
    if(i<0){ d.innerHTML=`<p class="lead2">Xem cả cảnh một lần cho hiểu chuyện, rồi chép từng câu. Phim không có chữ, để bạn nghe thật.</p><div class="btns"><button type="button" class="btn ${xem?'soft':'big'}" data-act="nghe">${ico('play')}<span>${xem?'Xem lại cảnh':'Xem cả cảnh'}</span></button><button type="button" class="btn ${xem?'big':'line'}" data-act="batdau">${ico('pen')}<span>Chép từng câu</span></button></div>${C.length>1?`<p class="tip">Các cảnh của tập này:</p><div class="chips">${C.map((y,j)=>`<a class="chip" href="#chep-${key}.${j+1}" ${j===c?'aria-current="true"':''}>Cảnh ${j+1}${pr[j]!==undefined?`: ${pr[j]}%`:''}</a>`).join('')}</div>`:''}`; return }
    const q=x();
    d.innerHTML=`<div class="btns nho2"><button type="button" class="btn soft sm" data-act="nghe">${ico('redo')}<span>Nghe lại</span></button><button type="button" class="btn soft sm" data-act="cham">${ico('slow')}<span>Nghe chậm</span></button><span class="cnt">Câu ${i+1}/${L.length}</span></div><p class="en chamgo" lang="en" aria-live="polite"></p>${mo?`<div class="out">${q.vi?`<p class="vi">${esc(q.vi)}</p>`:''}<p class="verdict">${kq[i]===100?'<b>Đúng hết ngay lần đầu.</b>':`<b>Nghe đúng ${kq[i]}% số từ.</b> ${loi(q)}`}</p></div><div class="btns"><button type="button" class="btn big" data-act="next">${ico('next')}<span>${i+1<L.length?'Câu tiếp':'Xem kết quả'}</span></button></div>`:`<form class="dict"><label class="vh" for="dic">Gõ câu bạn nghe được</label><input id="dic" class="tx" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Gõ câu bạn nghe được (${wordsOf(q.t).length} từ${q.nguoi>1?', hai người nói':''})"></form><p class="tip goi">${goi}</p><div class="btns"><button type="button" class="btn line sm" data-act="goiy">Gợi ý một từ</button><button type="button" class="btn line sm" data-act="dapan">Hiện đáp án</button></div>`}`;
    const f=$('#dic',d); if(f){ f.value=val; if(!isPhone||lan||i) f.focus({preventScroll:true}) } to();
  };
  // tô màu dòng đang gõ. Xong câu thì hiện cả câu, từ nào lúc đầu nghe chưa ra thì đỏ
  const to=h=>{ const o=$('.chamgo',d); if(!o||i<0) return; if(mo){ o.innerHTML=wordsOf(x().t).map((w,k)=>`<button type="button" class="w ${sai.has(k)?'bad':'ok'}" data-pw="${esc(w)}">${esc(w)}</button>`).join(' '); return } const r=chamGo(x().t,val,h); r.S.forEach(w=>{ if((w.st==='bad'||w.st==='miss')&&w.i!==undefined) sai.add(w.i) }); if(r.S.some(w=>w.st==='extra')){ const n=r.S.find(w=>w.st==='todo'); if(n) sai.add(n.i) } o.innerHTML=chamHTML(r); if(val.trim()&&!r.do&&xanh(r.S)) xongCau() };
  const xongCau=()=>{ const all=wordsOf(x().t), n=all.filter((w,k,A)=>!isName(w,k,A)).length||1; mo=true; kq[i]=Math.max(0,Math.round((1-[...sai].length/n)*100)); const W=all.filter((_,k)=>sai.has(k)).map(clean); if(W.length) mut('prog','heard',m=>{ m.miss??={}; W.forEach(w=>m.miss[w]=(m.miss[w]||0)+1); const k=Object.keys(m.miss); if(k.length>120) k.sort((a,b)=>m.miss[a]-m.miss[b]).slice(0,k.length-120).forEach(y=>delete m.miss[y]) }); goi=''; draw(); if(kq[i]===100) loLen('mlem'); canh.stop(); phat(); $('[data-act=next]',d)?.focus({preventScroll:true}) };
  const conLai=()=>matchWords(x().t,val,{typed:true,open:true}).seq.filter(w=>w.i!==undefined&&!(w.st==='ok'||w.st==='skip'||w.st==='near'));
  const end=()=>{ const p=Math.round(avg(kq)); addPt('dict',p); addMin('viet',60); mut('prog','chep',m=>{ const t=m[key]??={}; (t.c??={})[c]=p; t.d=TODAY }); canh.close();
    finish(el,{diem:p,title:`Nghe đúng ${p}% số từ`,line:esc((p>=90?'Tai bạn bắt được gần hết.':p>=70?'Đủ để hiểu chuyện. Phần sót chủ yếu là từ nhỏ.':'Còn sót nhiều, bình thường với cảnh mới. Mai chép lại cảnh này là khác ngay.')+vs(p,'dict')),
      extra:`<h3>Xem lại cả cảnh, lần này có chữ</h3><div class="man">${phimBox(key)}<p class="phude"></p></div><ul class="phr">${L.map((y,k)=>`<li><span><b lang="en">${esc(y.t)}</b>${y.vi?`<small>${esc(y.vi)}</small>`:''}</span><span class="mn ${kq[k]>=90?'tot':''}">${kq[k]}%</span></li>`).join('')}</ul><div class="btns"><a class="btn soft" href="#shadowing-${key}.${c+1}">${ico('mic')}<span>Nói theo cảnh này</span></a>${c+1<C.length?`<a class="btn line" href="#chep-${key}.${c+2}">Cảnh tiếp theo</a>`:''}<a class="btn line" href="#chep">Chọn tập khác</a></div>`});
    const b=$('.end .phim',el), chu=phuDe($('.end .phude',el),ca); chu(ca[0].a); canh.open(b,key,hinhCho(ca)); i=-2; acts(root,{phat:()=>{ if(canh.on()) return canh.stop(); canh.play(ca[0].a,ca.at(-1).b,{tick:chu}) }}) };
  el.addEventListener('input',e=>{ if(e.target.id!=='dic'||mo) return; val=e.target.value; if(cur.step) lockPlan(); to() });
  el.onsubmit=e=>{ e.preventDefault(); if(!val.trim()) return toast('Gõ những từ bạn nghe được, sót cũng không sao.'); to(true); if(!mo){ loLen('ua'); toast('Còn chỗ chưa đúng. Nghe lại rồi sửa chỗ đỏ nhé.') } };
  // bấm nút nghe lại mà vẫn giữ bàn phím đang mở
  el.addEventListener('pointerdown',e=>{ if(document.activeElement?.id==='dic'&&e.target.closest('[data-act=nghe],[data-act=cham],[data-act=phat],[data-act=goiy]')) e.preventDefault() });
  acts(root,{phat:()=>phat(),nghe:()=>{ canh.stop(); phat() },cham:()=>{ canh.stop(); phat(.72) },batdau:()=>{ canh.stop(); i=0; draw(); phat() },
    goiy:()=>{ const w=conLai()[0]; if(!w) return; sai.add(w.i); const t=clean(w.w).replace(/[^a-z0-9]/g,''), q=x(); goi=`Từ thứ ${w.i+1} bắt đầu bằng <b lang="en">${esc(t[0])}</b>, có ${t.length} chữ cái.`; $('.goi',d).innerHTML=goi; const k=choTu(q.t,w.i); if(q.w?.[k]!==undefined){ canh.stop(); phat(.85,Math.max(q.a,q.a+q.w[k]-.25),q.w[k+2]!==undefined?q.a+q.w[k+2]+.1:q.b) } },
    dapan:()=>{ conLai().forEach(w=>sai.add(w.i)); xongCau() },
    next:()=>{ canh.stop(); i++; val=''; mo=false; goi=''; lan=0; if(i>=L.length) return end(); sai=new Set(); draw(); phat() }});
  el.addEventListener('click',e=>{ const b=e.target.closest('[data-pw]'); if(b) wordSheet(b.dataset.pw) }); draw(); return ()=>canh.close();
}};
// chọn một tập để chép, nghe ngược hoặc nghe lặp. ghi: dòng nhỏ dưới tên tập
const tapThe = (v,ghi,h)=>`<li class="cd"><a href="#${h}-${v.key}"><span class="im">${vidPhoto(v)}<em>${canhCua(v.key).length} cảnh</em></span><b lang="en">${esc(v.t)}</b><span class="ft">${ghi(v.key)}</span></a></li>`;
const tapGrid = (ghi,h)=>[1,2].map(lv=>{ const L=VOA.filter(v=>v.lv===lv&&CANH[v.id]); return L.length?`<h2>Cấp ${lv}</h2><ul class="grid">${L.map(v=>tapThe(vid(v.id),ghi,h)).join('')}</ul>`:'' }).join('');
function chepList(root){
  const ghi=k=>{ const p=Object.values(chepOf(k).c||{}); return p.length?`${ico('check')}<span>${p.length}/${canhCua(k).length} cảnh, đúng ${Math.round(avg(p))}%</span>`:'<span>Chưa chép</span>' };
  const nx=nextVoa(), el=frame(root,{title:'Chép chính tả',sk:'nghe',lead:'Xem một cảnh ngắn của người thật, rồi nghe từng câu và gõ lại. Đúng thì xanh, sai thì đỏ, ngay khi bạn gõ.',back:['#nghe','Nghe']});
  el.innerHTML=`${CANH[nx]?`<a class="btn big" href="#chep-${nx}">${ico('play')}<span>Bắt đầu: ${esc(tenTap(nx))}</span></a>`:''}<h2>Phim một phút</h2><ul class="grid">${TNGU.map((_,i)=>i+1).filter(n=>tngMo(n)).map(n=>tapThe(vid('p-'+n),ghi,'chep')).join('')}</ul>${tapGrid(ghi,'chep')}`; root.onclick=null;
}

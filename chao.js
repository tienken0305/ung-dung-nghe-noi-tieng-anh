// Màn chào lúc mới vào (#chao), thẻ học viên và trang hồ sơ (#ho-so).
// Hồ sơ nằm trong conf('hs'): ten tên, bd biệt danh, tuoi, gt giới tính, nhom 'hoc' đi học hay 'lam' đi làm, mat hình đại diện, nen hình nền, tu ngày vào học.
// Hồ sơ chỉ nằm trong sổ học và file sao lưu của người học. Không gửi tên, tuổi, giới tính cho máy chủ nào.
const hoSo = ()=>conf('hs')||{}, goiTen = ()=>hoSo().bd||hoSo().ten||'';
const TUOIS = ['Dưới 15','15 đến 17','18 đến 22','23 đến 29','30 đến 39','40 đến 49','Từ 50'], GTS = [['nu','Nữ'],['nam','Nam'],['khac','Khác'],['kin','Không muốn nói']];
const NHOM = {hoc:{n:'Đi học',l:'học sinh, sinh viên',d:'Hỏi bài thầy cô, làm việc nhóm, thuyết trình, kết bạn, thi nói',anh:'library'},lam:{n:'Đi làm',l:'người đi làm',d:'Họp, gọi điện, gặp khách hàng, đi công tác, phỏng vấn',anh:'meeting'}};
const GOIBD = ['Gấu','Mít','Bơ','Na','Bống','Tí','Su','Kem','Mây','Nắng','Sóc','Khoai','Sunny','Leo','Luna','Milo','Kiwi','Mochi','Coco','Max','Ruby','Teddy','Lucky','Bean'];

// ---- hình nền: bầu trời theo giờ (bautroi.js), tám cảnh vẽ (canhve.js), mấy ảnh thật trong canh/, hoặc để app tự đổi theo mùa ----
const NENANH = [['mountain','Hồ trên núi','62% 50%'],['island','Đảo xanh','46% 50%'],['lake','Hồ mùa hè','50% 50%'],['garden','Khu vườn','50% 50%'],['balloons','Khinh khí cầu','50% 50%'],['sunup','Hoàng hôn','40% 62%']];
function nenHinh(id){ const a=NENANH.find(x=>'a-'+x[0]===id), M=MUA[muaDang()]; return id==='troi'?veTroi({nho:1}):CANHVE[id]?veCanh(id,'nen'):a?anhRong(a[0],a[2]):anhRong(M.anh,M.vt) }
// màu dải sau đồng hồ của điện thoại theo hình nền đang dùng
function datNen(id=hoSo().nen){ const b=id==='troi'?troiBar():CANHVE[id]?.bar||(id?.startsWith('a-')?'#15223e':''), h=document.documentElement; b?h.style.setProperty('--troi',b):h.style.removeProperty('--troi'); $('meta[name=theme-color]')?.setAttribute('content',b||MUA[muaDang()].bar) }

// ---- thẻ học viên ----
const conDau = n=>`<svg class="hv-dau" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="hvd${n}" d="M60 60m-41 0a41 41 0 1 1 82 0a41 41 0 1 1 -82 0"/></defs><circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="60" cy="60" r="30" fill="none" stroke="currentColor" stroke-width="2.500"/><text font-size="13.500" font-weight="800" letter-spacing="1.500" fill="currentColor"><textPath href="#hvd${n}" startOffset="2%">THÀNH VIÊN FLUENTIA • THÀNH VIÊN •</textPath></text><text x="60" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">2027</text></svg>`;
let hvSo = 0;
function theHV(h=hoSo(),{dau=0,cls=''}={}){ const ten=h.ten||h.bd||'Tên của bạn', N=NHOM[h.nhom]; return `<div class="hv ${cls}"><div class="hv-anh">${nenHinh(h.nen||'troi')}<span class="hv-logo">${logoSVG()}<b>Fluentia</b></span>${N?`<span class="hv-nhom ${h.nhom}">${N.n}</span>`:''}</div><div class="hv-duoi"><span class="hv-mat">${thuSVG(h.mat||'bara')}${capSo()}</span><span class="hv-ten"><b class="${ten.length>16?'dai':''}">${esc(ten)}</b><small>${h.bd&&h.bd!==h.ten?esc(h.bd)+' · ':''}Vào học ${h.tu?dvi(h.tu)+'/'+h.tu.slice(0,4):'hôm nay'}</small></span>${dau?conDau(++hvSo):''}</div></div>` }
const chaoBuoi = (g=new Date().getHours())=>g<3?'Chào buổi khuya':g<11?'Chào buổi sáng':g<14?'Chào buổi trưa':g<18?'Chào buổi chiều':'Chào buổi tối';
// dòng chào ở trang Hôm nay: mặt và biệt danh, bấm vào là mở thẻ. Chưa có thẻ thì mời làm
const hvDong = ()=>{ const t=goiTen(), C=capNay(); return t?`<div class="hv-chao"><a class="hv-m" href="#ho-so" aria-label="Hồ sơ của bạn">${thuSVG(hoSo().mat||'bara')}${capSo(C.n)}</a><span><b>${chaoBuoi()}, ${esc(t)}</b><small class="date">${dlong(TODAY)}</small><a class="cdo-dg" href="#cap-do">${capKeo(C)}<small>Cấp ${C.n}, ${C.toi?`còn ${vnum(C.con)} điểm`:'cao nhất'}</small></a></span></div>`:`<p class="date">${dlong(TODAY)}</p>` };
const hvMoi = ()=>goiTen()?'':`<a class="hv-moi" href="#chao">${thuSVG('bara')}<span><b>Làm thẻ học viên</b><small>Chọn tên, hình đại diện và hình nền, chừng một phút</small></span>${ico('right')}</a>`;

// giấy màu rơi lúc xong việc, ba giây rồi tự hết
function giayMau(o,ms=3200){ if(still) return; const c=document.createElement('canvas'), k=Math.min(2,devicePixelRatio||1), W=o.clientWidth, H=Math.min(o.clientHeight,innerHeight), g=c.getContext('2d'); if(!g||!W) return; c.className='mc-giay'; c.width=W*k; c.height=H*k; c.style.height=H+'px'; c.setAttribute('aria-hidden','true'); o.append(c); g.scale(k,k);
  const M=['#ff7f50','#ffcb3d','#2f74ff','#18a77f','#f0355b','#7d6bf0','#fff'], L=Array.from({length:110},(_,i)=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.34,u:(Math.random()-.5)*W*1.5,v:-H*(.35+Math.random()*.75),q:Math.random()*6,w:(Math.random()-.5)*11,a:5+Math.random()*6,m:M[i%7]})); let t0=0, tr=0;
  const ve=t=>{ if(!c.isConnected) return; t0||=t; const d=Math.min(.04,(t-(tr||t))/1000), e=(t-t0)/ms; tr=t; g.clearRect(0,0,W,H); if(e>=1) return c.remove(); g.globalAlpha=e>.75?(1-e)*4:1; for(const p of L){ p.v+=H*1.15*d; p.u*=1-1.1*d; p.v*=1-.7*d; p.x+=p.u*d; p.y+=p.v*d; p.q+=p.w*d; g.save(); g.translate(p.x,p.y); g.rotate(p.q); g.fillStyle=p.m; g.fillRect(-p.a/2,-p.a*.32*Math.abs(Math.cos(p.q*1.3))-.8,p.a,p.a*.64*Math.abs(Math.cos(p.q*1.3))+1.6); g.restore() } requestAnimationFrame(ve) }; requestAnimationFrame(ve) }

// ---- nhạc của màn mở đầu và màn chào, mỗi cảnh một bài (modau.js). iPhone chỉ cho phát sau cú chạm, nên chạm lần đầu là nhạc lên; máy nào cho tự phát thì phát luôn. Không có nút bật tắt trên màn; muốn im hẳn thì vào Cài đặt, Màn mở đầu ----
const nhacChao = (()=>{ let ctx=null, src=null, vol=null, mo=0, nutEl=null, bai='audio/chao.mp3', nho=0, hen=0; const AC=window.AudioContext||window.webkitAudioContext, KHO={}, co=()=>!!AC&&!FILE1;
  const phien=t=>{ try{ if(navigator.audioSession) navigator.audioSession.type=t }catch{} };
  const lay=f=>KHO[f]||=fetch(f).then(r=>{ if(!r.ok) throw Error(r.status); return r.arrayBuffer() }).catch(e=>{ delete KHO[f]; throw e });
  async function bat(){ clearTimeout(hen); if(mo||!co()) return; const f=bai; mo=1; phien('playback'); try{ ctx||=new AC(); ctx.resume(); const b=await lay(f), buf=b.duration?b:await new Promise((o,x)=>ctx.decodeAudioData(b.slice(0),o,x)); KHO[f]=Promise.resolve(buf); if(!mo||src||f!==bai) return; src=ctx.createBufferSource(); vol=ctx.createGain(); src.buffer=buf; src.loop=true; const t=ctx.currentTime; vol.gain.setValueAtTime(.0001,t); vol.gain.linearRampToValueAtTime(.62,t+.7); src.connect(vol); vol.connect(ctx.destination); src.start() }catch{ mo=0 } }
  function tat(s=.6){ clearTimeout(hen); mo=0; if(src){ const t=ctx.currentTime, x=src; vol.gain.cancelScheduledValues(t); vol.gain.setValueAtTime(vol.gain.value,t); vol.gain.linearRampToValueAtTime(.0001,t+s); x.stop(t+s+.05); src=null; setTimeout(()=>{ if(!mo) phien('auto') },s*1000+200) } }
  document.addEventListener('visibilitychange',()=>{ if(ctx&&src) document.hidden?ctx.suspend():ctx.resume() });
  // mở một bài học hay có tiếng khác phát lên thì nhạc nhường chỗ
  addEventListener('hashchange',()=>{ if(mo&&!nutEl?.isConnected) tat(.9) }); document.addEventListener('play',()=>{ if(mo&&!nutEl?.isConnected) tat(.3) },true);
  return {nut(el){ nutEl=el; if(!ls.get('nhac-tu')){ ls.set('nhac-tu',1); if(ls.get('nhac-chao')===0) ls.set('nhac-chao',1) } if(el&&co()&&ls.get('nhac-chao')!==0) lay(bai).catch(()=>{}) },dat(f){ if(f===bai) return; if(mo) tat(.3); bai=f },
    thu(){ if(ls.get('nhac-chao')===0||!co()) return; try{ ctx||=new AC(); if(ctx.state==='running') return bat(); ctx.resume().then(()=>{ if(ctx.state==='running'&&nutEl?.isConnected&&ls.get('nhac-chao')!==0) bat() }).catch(()=>{}) }catch{} },
    cham(){ if(ls.get('nhac-chao')===0) return; if(mo&&ctx&&ctx.state!=='running') ctx.resume(); bat() },
    nhuong(){ if(mo&&!nutEl?.isConnected) tat(.3) },diu(k){ if(!src) return; const t=ctx.currentTime; vol.gain.cancelScheduledValues(t); vol.gain.setValueAtTime(vol.gain.value,t); vol.gain.linearRampToValueAtTime(k?.13:.62,t+(k?.18:.6)) },
    sau(s){ clearTimeout(hen); if(mo) hen=setTimeout(()=>tat(3.5),s*1000) },tat,get bai(){ return bai },get mo(){ return !!mo&&!!src }} })();

// ---- màn chào: một cảnh mở đầu (modau.js), bốn câu hỏi, rồi nhận thẻ. #chao-1 tới #chao-4 mở thẳng một câu để sửa ----
const canChao = ()=>!conf('hs')&&!ls.get('chao');
ROOMS['chao']={open(root,arg){
  const cu=conf('hs'), sua=!!cu&&/^[1-4]$/.test(arg), S={mat:'bara',nen:'troi',...ls.get('chao-do',{}),...cu}; S.tu||=Object.keys(DB.days).sort()[0]||TODAY; let b=sua?+arg:arg==='1'?1:0, noi=null; const canh=moChon(); let goi=shuffle(GOIBD).slice(0,7), hen=0;
  document.body.classList.add('chaom'); root.innerHTML=`<section class="mc" data-b="${b}" data-id="${canh}"><div class="mc-nen"></div><div class="mc-dau"></div><div class="mc-the"></div><div class="mc-o"></div></section>`;
  const M=$('.mc',root), O=$('.mc-o',M), giu=()=>{ if(!sua) ls.set('chao-do',{ten:S.ten,bd:S.bd,tuoi:S.tuoi,gt:S.gt,nhom:S.nhom,mat:S.mat,nen:S.nen}) };
  const the=()=>{ $('.mc-the',M).innerHTML=b?theHV(S,{dau:b===5}):'' }, nen=()=>{ const N=$('.mc-nen',M), k=b===0||S.nen==='troi'&&N.dataset.nen==='mo'?'mo':S.nen; if(N.dataset.nen!==k){ dungPhao(); N.innerHTML=k==='mo'?moCanh(canh):nenHinh(k); N.dataset.nen=k; if(k==='mo') dungPhao=phaoXa(N,canh==='nam'?2:0) } datNen(S.nen); if(k==='mo') $('meta[name=theme-color]')?.setAttribute('content',moBar(canh)) }; let dungPhao=()=>{};
  const nut=(t,a,on)=>`<button type="button" class="chip" data-m="${a}" aria-pressed="${!!on}">${esc(t)}</button>`, chan=(t,x='')=>`<div class="mc-nut"><button type="button" class="btn big" data-m="tiep">${t}</button>${x}</div>`;
  const loi=(t,sub='',k='')=>`<div class="mc-hoi"><div class="bub"><h1 tabindex="-1">${t}</h1>${sub?`<p>${sub}</p>`:''}</div>${temSVG('bara',{k})}</div>`;
  const BUOC=[
    ()=>`${moNoiO(canh)}<button type="button" class="md-noi mc-ngon" data-m="ngon" data-vi>${ngon.en?'Tiếng Việt':'English'}</button>${mdLoi(canh,' tabindex="-1"')}${moBub()}${chan('Bắt đầu','<button type="button" class="mc-bo" data-m="bo">Để sau</button>')}${moNhac(canh)}`,
    ()=>`${loi('Bạn tên gì?','Mình là Bara. Rất vui được gặp bạn!')}<label for="mc-ten">Tên của bạn</label><input id="mc-ten" class="tx" maxlength="28" autocomplete="given-name" autocapitalize="words" spellcheck="false" enterkeyhint="next" value="${esc(S.ten||'')}" placeholder="Ví dụ: Minh Anh">
      <label for="mc-bd">Biệt danh <small>không bắt buộc</small></label><input id="mc-bd" class="tx" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${esc(S.bd||'')}" placeholder="Có thì Bara gọi bạn bằng tên này"><div class="chips mc-goi">${goi.map(g=>nut(g,'bd:'+g,S.bd===g)).join('')}<button type="button" class="chip" data-m="doi" aria-label="Gợi ý khác">${ico('redo')}</button></div>${chan(sua?'Lưu':'Tiếp')}`,
    ()=>`${loi(`${S.bd||S.ten?`Chào ${esc(S.bd||S.ten)}!`:'Chào bạn!'}`,'Cho mình biết thêm một chút nhé.')}<h2>Độ tuổi</h2><div class="chips">${TUOIS.map(t=>nut(t,'tuoi:'+t,S.tuoi===t)).join('')}</div><h2>Giới tính</h2><div class="chips">${GTS.map(([k,t])=>nut(t,'gt:'+k,S.gt===k)).join('')}</div>${chan(sua?'Lưu':'Tiếp')}`,
    ()=>`${loi('Bạn đang đi học hay đi làm?','Để Bara biết bạn hay nói chuyện ở đâu.')}<div class="mc-hai">${Object.entries(NHOM).map(([k,n])=>`<button type="button" data-m="nhom:${k}" aria-pressed="${S.nhom===k}"><span class="im">${photo(n.anh)}<i>${ico('check')}</i></span><b>${n.n}</b><small>${n.d}</small></button>`).join('')}</div>${chan(sua?'Lưu':'Tiếp')}`,
    ()=>`${loi('Trang trí thẻ cho đẹp nào','','cuoi')}<h2>Hình đại diện</h2><div class="mc-cm">${matChon(S.mat)}</div><h2>Phụ kiện</h2><div class="mc-cp">${pkChon(S.mat)}</div><h2>Hình nền</h2>${nenChon(S.nen)}${chan(sua?'Lưu':'Nhận thẻ')}`,
    ()=>`${loi(`Xong rồi, ${esc(S.bd||S.ten||'bạn')}!`,`Thẻ này là của bạn. Từ giờ Bara gọi bạn là ${esc(S.bd||S.ten)}.`,'cuoi')}<ul class="mc-ke"><li>${ico('talk')}<span><b>Bài nói mỗi ngày</b><small>Năm câu hỏi, nghe mẫu rồi tự đáp</small></span></li><li>${ico('film')}<span><b>Phim người thật</b><small>Phụ đề Anh Việt, nghe từng câu</small></span></li><li>${ico('chat')}<span><b>Trò chuyện với Bara</b><small>Nói sai cũng được, có người chữa</small></span></li></ul>${chan('Vào học thôi')}`
  ];
  const ve=(lui=0)=>{ clearTimeout(hen); M.dataset.b=b; M.classList.toggle('sua',sua);
    $('.mc-dau',M).innerHTML=b===0?'':`<button type="button" class="ib" data-m="lui" aria-label="Quay lại">${ico('back')}</button>${sua?'<span></span>':`<span class="mc-vach" role="img" aria-label="Bước ${b} trên 5">${[1,2,3,4,5].map(i=>`<i class="${i<=b?'co':''}"></i>`).join('')}</span>`}${b<5&&!sua?'<button type="button" class="mc-bo" data-m="bo">Để sau</button>':'<span class="mc-cho"></span>'}`;
    nen(); the(); O.innerHTML=`<div class="mc-t ${lui?'lui':'toi'}">${BUOC[b]()}</div>`; M.scrollTop=0; scrollTo(0,0); noi?.dung(); noi=b===0?moNoi(O,canh,[...MOCHAO,...moCau(canh)]):null; if(root.isConnected&&ve.n++) $('h1',O)?.focus({preventScroll:true}); if(b===4) requestAnimationFrame(()=>$$('.mc-mat [aria-pressed=true]',O).forEach(x=>{ const r=x.parentElement; r.scrollLeft=x.offsetLeft-r.clientWidth/2+34 })); if(b===5){ sau('mung'); giayMau(M) } };
  ve.n=0; const sau=k=>{ $('.mc-hoi .tem',O).outerHTML=bara(k) };
  const ghi=()=>{ const x={...S}; for(const k of ['ten','bd']) x[k]=(x[k]||'').trim().replace(/\s+/g,' '); x.ten||=x.bd; mut('conf','conf',c=>{ c.hs=x }); ls.set('chao',1); ls.set('chao-do',null); datNen(); newMiles() };
  const ra=h=>{ location.replace(h) }; moGhi(canh); nhacChao.dat(moBai(canh)); nhacChao.nut(M); nhacChao.thu();
  const tiep=()=>{ if(b===1){ S.ten=$('#mc-ten',O).value.trim(); S.bd=$('#mc-bd',O).value.trim(); if(!S.ten){ toast('Cho Bara biết tên bạn đã nhé.'); return $('#mc-ten',O).focus() } }
    if(b===3&&!S.nhom) return toast('Chọn Đi học hoặc Đi làm. Sau này đổi lúc nào cũng được.'); giu(); if(sua){ ghi(); toast('Đã lưu.'); return ra('#ho-so') } if(b===4) ghi(); if(b===5) return ra('#hom-nay'); b++; ve() };
  root.onclick=e=>{ const t=e.target.closest('[data-m]'); nhacChao.cham(); if(e.target.closest('.md-bub')) return noi?.doc(); if(!t) return b===0?dungPhao.ban?.(e.clientX,e.clientY):0; const [k,...r]=t.dataset.m.split(':'), v=r.join(':'), nhom=s=>$$(s,O).forEach(x=>x.setAttribute('aria-pressed',x===t));
    if(k==='tiep') tiep(); else if(k==='lui'){ if(sua) return ra('#ho-so'); if(b===5) return ra('#hom-nay'); b--; ve(1) } else if(k==='bo'){ ls.set('chao',1); giu(); toast('Muốn làm thẻ thì vào Cài đặt, mục Hồ sơ.'); ra('#hom-nay') }
    else if(k==='ngon'){ const n=ngon.en?'vi':'en'; setConf('ngon',n); ngon.dat(n); ve() }
    else if(k==='doi'){ goi=shuffle(GOIBD.filter(x=>!goi.includes(x))).slice(0,7); $$('.mc-goi .chip',O).slice(0,-1).forEach((x,i)=>{ x.textContent=goi[i]; x.dataset.m='bd:'+goi[i]; x.setAttribute('aria-pressed',S.bd===goi[i]) }) }
    else if(k==='bd'){ S.bd=v; $('#mc-bd',O).value=v; nhom('.mc-goi .chip'); the() } else if(k==='tuoi'||k==='gt'){ S[k]=v; $$(`[data-m^="${k}:"]`,O).forEach(x=>x.setAttribute('aria-pressed',x===t)) }
    else if(k==='nhom'){ S.nhom=v; nhom('.mc-hai button'); the(); if(!sua){ clearTimeout(hen); hen=setTimeout(()=>{ if(root.isConnected&&b===3) tiep() },520) } } else if(k==='mat'){ S.mat=matGhep(S.mat,{c:v}); nhom('.mc-cm button'); const P=$('.mc-cp',O), x=$('.mc-pk',P).scrollLeft; P.innerHTML=pkChon(S.mat); $('.mc-pk',P).scrollLeft=x; the() } else if(k==='pk'){ S.mat=matGhep(S.mat,{x:v}); nhom('.mc-pk button'); the() } else if(k==='khoa') toast(capCon(+v)); else if(k==='nen'){ S.nen=v; $$('.hv-chon button',O).forEach(x=>x.setAttribute('aria-pressed',x===t)); nen(); the() } };
  root.oninput=e=>{ const k={'mc-ten':'ten','mc-bd':'bd'}[e.target.id]; if(!k) return; S[k]=e.target.value; the(); if(k==='bd') $$('.mc-goi .chip',O).forEach(x=>x.setAttribute('aria-pressed',x.dataset.m==='bd:'+S.bd.trim())) };
  root.onkeydown=e=>{ if(e.key!=='Enter'||e.isComposing||e.target.tagName!=='INPUT') return; e.preventDefault(); if(e.target.id==='mc-ten') $('#mc-bd',O).focus(); else { e.target.blur(); tiep() } };
  ve(); return ()=>{ clearTimeout(hen); noi?.dung(); dungPhao(); nhacChao.tat(2.4); document.body.classList.remove('chaom'); datNen() };
}};
// lưới chọn hình nền, dùng ở màn chào và trang hồ sơ
const nenChon = dang=>`<div class="hv-chon">${[['troi','Theo giờ'],...Object.entries(CANHVE).map(([k,c])=>[k,c.n]),...NENANH.map(a=>['a-'+a[0],a[1]]),['mua','Theo mùa']].map(([k,t])=>`<button type="button" data-m="nen:${k}" data-act="nen" data-v="${k}" aria-pressed="${(dang||'')===k}"><span>${nenHinh(k)}</span><b>${t}</b></button>`).join('')}</div>`;

// ---- trang hồ sơ ----
VIEWS['ho-so']={open(root){ if(!conf('hs')){ location.replace('#chao'); return }
  const draw=()=>{ const h=hoSo(), s=streakOf(DB.days), cu=doc('prog','miles')||{}, co=MILES.filter(m=>cu[m[0]]).sort((a,b)=>cu[a[0]]<cu[b[0]]?1:-1), gio=total(dayMin)/60;
    root.innerHTML=`<header class="vh1 hv-dt"><div class="anh">${nenHinh(h.nen)}<div class="wide"></div></div></header><div class="wide sec hv-tr"><div class="hv-tren">${theHV(h,{dau:1})}</div><h1 class="vh">Hồ sơ của ${esc(goiTen())}</h1>
      <div class="btns hv-sua"><a class="btn sm soft" href="#chao-1"><span>Đổi tên</span></a><a class="btn sm soft" href="#chao-4"><span>Đổi hình</span></a><a class="btn sm soft" href="#chao-3"><span>Đi học, đi làm</span></a></div>
      <ul class="hv-so"><li><b>${s.n}</b><small>ngày học</small></li><li><b>${gio<10?num1(gio):vnum(gio)}</b><small>giờ học</small></li><li><b>${s.now}</b><small>ngày liền</small></li><li><b>${co.length+1}</b><small>huy hiệu</small></li></ul>
      <h2>Huy hiệu</h2><ul class="hv-huy"><li>${conDau(++hvSo)}<b>Thành viên 2027</b></li>${co.slice(0,8).map(m=>`<li>${huyHieu(m[0],'co')}<b>${m[2]}</b></li>`).join('')}</ul>${mocHTML()}<h2>Hình nền</h2>${nenChon(h.nen||'mua')}<p class="tip">Tên, độ tuổi và giới tính chỉ nằm trong sổ học của bạn${store.mode==='claude'?'':' trên máy này'}, app không gửi đi đâu. <a href="#chao-2">Sửa độ tuổi, giới tính</a></p></div>`;
    acts(root,{moc:mocBam,nen:b=>{ mut('conf','conf',c=>{ c.hs={...c.hs,nen:b.dataset.v} }); datNen(); const y=scrollY; draw(); scrollTo(0,y); toast('Đã đổi hình nền.') }}) };
  draw(); capSau(draw); return {redraw:draw};
}};

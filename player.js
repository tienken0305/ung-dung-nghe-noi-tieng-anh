// Video YouTube chạy ngay trong trang, trong khung của app: ảnh và nút phát của app, không có nút đỏ, bấm một lần là phát.
// Chỉ làm được ở trang GitHub Pages. claude.ai không cho đặt khung của trang khác, còn file .html mở thẳng từ máy thì YouTube từ chối (lỗi 153): hai nơi đó vẫn mở bằng đường dẫn.
// Khung YouTube nằm riêng, không chạm được vào sổ học hay khoá của bạn. Trang chỉ nhắn qua lại với nó bằng postMessage: phát, dừng, tua, đổi phụ đề, đã xem bao nhiêu giây.
// Phụ đề có hai nguồn. Có phụ đề riêng của app (phude.js) thì chữ Anh và chữ Việt hiện ngay dưới khung, bật được cả hai. Chưa có thì dùng chữ của YouTube: chữ Anh do chủ video gõ hoặc do máy nghe ra, chữ Việt là bản YouTube dịch lại, mỗi lúc chỉ hiện được một thứ tiếng.
const ytId = v=>v?.yt||(v?.url||'').match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/)?.[1]||'';
// Xem phim kiểu ngang: hình to ra ở giữa, chữ ngay dưới, thanh kéo dưới cùng, nút chia hai bên, trọn trong đúng một màn hình (cách xếp ở cuối style.css, theo lớp ngang của thẻ html).
// Có hai đường vào: xoay điện thoại thật, hoặc bấm nút Xoay ngang. Nút này dùng được cả khi máy đang khoá xoay: máy nào cho trang mở toàn màn hình và khoá chiều ngang (Android) thì nhờ máy (data-xoay=may), còn iPhone thì app tự xoay phòng phim bằng CSS (data-xoay=css)
const NGANG=matchMedia('(orientation:landscape) and (max-height:500px) and (min-width:600px)');
const xoay=(()=>{ const H=document.documentElement, DU=!!window.CSS?.supports?.('height','100dvh'); let kieu='', Y=0; // Y: đang đọc tới đâu lúc cầm dọc, để dựng máy lại thì về đúng chỗ đó
  // Đang xoay bằng CSS thì ngón tay trượt dọc theo thân máy mà trình duyệt lại hiểu là vuốt trang, thanh đỏ không chạy theo: app tự tính chỗ ngón tay
  const keo=e=>{ const r=e.target.closest?.('.xem .rapt,.xem .chr'); if(!r) return; e.preventDefault(); const c=e.touches[0]; if(c){ const b=r.getBoundingClientRect(); r.value=+r.min+clamp((c.clientY-b.top-8)/(b.height-16),0,1)*(r.max-r.min) } r.dispatchEvent(new Event(c?'input':'change',{bubbles:true})) };
  // Bài mổ xẻ đang học từng đoạn (moxe.js) thì cần chỗ cho lời giảng bên cạnh hình, nên không dùng kiểu xem ngang trọn màn hình
  const ve=()=>{ const cu=H.classList.contains('ngang'), g=DU&&(NGANG.matches||!!kieu)&&!$('.mox.xongl'), css=kieu==='css'; H.classList.toggle('ngang',g); if(kieu) H.dataset.xoay=kieu; else delete H.dataset.xoay; for(const k of ['touchstart','touchmove','touchend','touchcancel']) document[css?'addEventListener':'removeEventListener'](k,keo,{passive:false}); if(cu&&!g&&$('.coi .xem')) scrollTo(0,Y); for(let i=0;i<2;i++) dispatchEvent(new Event('resize')) }; // resize: khung YouTube đậu lại đúng chỗ, chữ dài tự vừa ô
  addEventListener('scroll',()=>{ if(!kieu&&!NGANG.matches) Y=scrollY },{passive:true});
  const hen=(p,ms)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(Error('cham')),ms))]), thoat=()=>{ if(document.fullscreenElement) Promise.resolve(document.exitFullscreen()).catch(()=>{}) };
  const bat=async()=>{ if(kieu||NGANG.matches||!DU) return; const o=screen.orientation;
    if(document.fullscreenEnabled&&H.requestFullscreen&&o?.lock) try{ await hen(H.requestFullscreen({navigationUI:'hide'}),1500); await hen(o.lock('landscape'),1500); kieu='may'; return ve() }catch{ thoat() }
    if($('.coi .xem')){ kieu='css'; ve() } };
  const tat=()=>{ if(!kieu) return; const k=kieu; kieu=''; if(k==='may'){ try{ screen.orientation.unlock() }catch{} thoat() } ve() };
  document.addEventListener('fullscreenchange',()=>{ if(kieu==='may'&&!document.fullscreenElement) tat() });
  // máy tự xoay sang ngang thì thôi kiểu xoay bằng CSS. Dựng máy lại thì đưa phim về đầu màn hình
  NGANG.addEventListener?.('change',()=>{ if(kieu==='css') kieu=''; ve(); const p=$('.xem .phim'), r=p?.getBoundingClientRect(); if(!p||p.closest('.coi')&&NGANG.matches||!(tube.on()||rap.on())&&(r.bottom<0||r.top>innerHeight)) return; const di=()=>{ if(!p.isConnected) return; if(NGANG.matches) return vaoNgang(); const y=p.getBoundingClientRect().top+scrollY; scrollTo(0,y<280?0:y-70) }; for(const t of [60,420]) setTimeout(di,t) });
  document.addEventListener('click',e=>{ const b=e.target.closest?.('.xng,.nxoay,.nlui'); if(!b) return; if(b.matches('.xng')) return bat(); tat(); if(b.matches('.nlui')) $('.rhead .back')?.click() });
  ve(); return {bat,tat,css:()=>kieu==='css',duoc:()=>DU&&isPhone&&Math.min(screen.width,screen.height)<500,roi:()=>{ if(!$('.coi:not(.xongl) .xem')) tat() },moi:()=>{ Y=0 },lai:()=>{ if(NGANG.matches&&DU&&H.classList.contains('ngang')===!!$('.mox.xongl')) ve() }} })();
// phim nằm trong một bài khác (không phải phòng xem phim) mà điện thoại đang nằm ngang: kéo khung phim vào vừa trọn màn hình
const vaoNgang=()=>{ const x=$('.xem'); if(x&&NGANG.matches&&!x.closest('.coi')) scrollTo(0,x.getBoundingClientRect().top+scrollY-3) };
// nút Xoay ngang ở góc phải thanh tiêu đề; và hai nút chỉ hiện khi đang xem ngang: quay lại, về màn hình dọc
const nutXoay=()=>`<button type="button" class="xng">${ico('ngang')}<span>Xoay ngang</span></button>`;
const nutGoc=()=>`<button type="button" class="nlui" aria-label="Quay lại">${ico('back')}</button><button type="button" class="nxoay" aria-label="Về màn hình dọc">${ico('doc')}</button>`;
// Hàng nút dưới khung phim, chung cho video YouTube (d: y) và phim có sẵn trong app (d: r). B: các nút phát, C: các nút bật tắt; mỗi nút [tên, biểu tượng, chữ, lớp]
const dkPhim = (d,max,B,C)=>{ const n=([y,i,t,c=''])=>y==='nut'?`<button type="button" class="np to" data-${d}="nut" aria-label="Phát">${ico('play')}</button>`:`<button type="button" class="np ${c}" data-${d}="${y}">${ICON[i]?ico(i):`<b class="kt" aria-hidden="true">${i}</b>`}<span>${t}</span></button>`; return `<div class="dk"><div class="rapn"><input class="rapt" type="range" min="0" max="${max}" step="0.1" value="0" aria-label="Kéo tới chỗ khác"><span class="rapg"></span></div><div class="cau3">${B.map(n).join('')}</div><div class="nutp">${C.map(n).join('')}</div></div>` };
const keoToi = (r,v)=>{ r.style.setProperty('--keo',(+v/(+r.max||1)*100).toFixed(2)+'%') }; // phần đã xem trên thanh kéo thì đỏ
// Nút Lặp câu xoay vòng: lặp mãi (1), 3 lần, 5 lần rồi tự sang câu sau, tắt (0). Đang bật thì ô biểu tượng ghi ∞, ×3, ×5; lặp có hạn thì chữ bên dưới đếm đang tới lần mấy
const vongKe = x=>({0:1,1:3,3:5,5:0})[x];
const nhanLap = (b,x,n)=>{ const k=x+'.'+(x>1?n:''); if(b.dataset.lap===k) return; b.dataset.lap=k; b.setAttribute('aria-pressed',x>0); b.setAttribute('aria-label',!x?'Lặp câu':x===1?'Đang lặp mãi câu này':`Lặp mỗi câu ${x} lần, đang tới lần ${n}`); b.innerHTML=`${!x?ico('lap'):`<b class="kt ${x===1?'vomai':''}" aria-hidden="true">${x===1?'∞':'×'+x}</b>`}<span>${!x?'Lặp câu':x===1?'Lặp mãi':`Lặp ${n}/${x}`}</span>` };
// Đầu và cuối của câu thứ k khi phát riêng câu đó. Chỗ nghỉ giữa hai câu chia đôi: nửa đầu cho câu trước dứt hẳn âm cuối, nửa sau cho câu sau lấy hơi, nên phát câu nào cũng không dính chữ của câu bên cạnh
const giuaCau = (L,k)=>(L[k-1].b+L[k].a)/2;
// Chỗ cắt giữa hai cụm của một câu dài mà giờ chỉ là ước chừng (u, catcau.js) thì nới mỗi bên một chút: thà nghe dính một mẩu nhỏ còn hơn cụt mất âm
const mepDau = (L,k)=>Math.max(0,L[k].u?L[k].a-.14:k?Math.max(L[k].a-.15,giuaCau(L,k)):L[k].a-.15);
const mepCuoi = (L,k)=>Math.max(L[k].a+.3,k<L.length-1?L[k+1].u?Math.min(L[k].b+.2,L[k+1].a+.1):Math.min(L[k].b+.22,giuaCau(L,k+1)-.02):L[k].b+.22);
const tube = (()=>{
  const OK=SOLO&&!FILE1&&/^https?:$/.test(location.protocol), HOST='https://www.youtube-nocookie.com'; let me=null;
  const send=o=>{ try{ me.f.contentWindow.postMessage(JSON.stringify({id:'mm',channel:'widget',...o}),HOST) }catch{} };
  // video trong máy (tepmay.js) cũng chạy ở khung này, có đủ các nút như video YouTube: lệnh đi thẳng tới thẻ video, không qua khung nào khác
  const LV={playVideo:v=>v.play()?.catch(e=>{ if(me?.v===v&&e.name!=='AbortError'){ clearTimeout(me.ho); me.muon=false; che() } }),pauseVideo:v=>v.pause(),seekTo:(v,t)=>{ v.currentTime=t },setPlaybackRate:(v,r)=>{ v.defaultPlaybackRate=v.playbackRate=r }};
  const lenh=(func,...args)=>{ if(!me) return; if(me.v) LV[func]?.(me.v,...args); else send({event:'command',func,args}) };
  // Khung nạp sẵn, cho iPhone và Safari. Hai nơi đó chỉ cho video có tiếng chạy khi lệnh phát tới khung đúng lúc bạn chạm, mà khung mới mở phải tải một hai giây: tải xong thì cú chạm đã qua, thành ra phải bấm thêm lần nữa.
  // Vì vậy lúc bạn còn đang xem danh sách, app tải sẵn một khung trống. Bấm thẻ nào là gọi video đó vào khung ngay trong cú chạm, và cả buổi dùng lại đúng khung này. Dời khung sang chỗ khác trong trang là nó tải lại từ đầu, nên nó nằm riêng ở cuối trang và đậu đúng lên chỗ dành sẵn trong bài.
  const TRONG=OK&&(isIOS||/Safari\//.test(UA)&&!/Chrom(e|ium)\//.test(UA)), VIDS='a[href*="-t-"],a[href*="-f-"],a[href*="-k-"],a[href*="-my-"],a[href*="-yt-"]'; let kho=null, henKho=0;
  const khung=(src,ten)=>{ const f=document.createElement('iframe'); f.title=ten; f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; f.referrerPolicy='strict-origin-when-cross-origin'; f.src=HOST+'/embed/'+src; return f };
  const napKho=()=>{ const o=document.createElement('div'), f=khung('?'+new URLSearchParams({playsinline:1,rel:0,enablejsapi:1,controls:0,origin:location.origin}),'Video YouTube'), my=kho={o,f,san:false}; o.className='khosan'; o.append(f); document.body.append(o); let n=0;
    const go=setInterval(()=>{ if(my.san) return clearInterval(go); if(++n>70){ clearInterval(go); o.remove(); kho=null; return } try{ f.contentWindow.postMessage(JSON.stringify({event:'listening',id:'mm',channel:'widget'}),HOST) }catch{} },300) };
  const nap=root=>{ clearInterval(henKho); if(!TRONG||kho) return; let n=0; henKho=setInterval(()=>{ if(kho||!root.isConnected||++n>40) return clearInterval(henKho); if(root.querySelector(VIDS)) napKho() },700) };
  // đậu khung lên đúng chỗ dành sẵn. Hình đang dính trên đầu màn hình (lúc mở cả lời thoại) thì khung cũng dính theo. Phòng phim đang xoay bằng CSS thì rộng và cao đổi chỗ cho nhau
  const dau2=()=>{ if(!me?.k) return; const o=kho.o, s=o.style, r=me.p.getBoundingClientRect(), d=me.p.closest('.man'), c=d&&getComputedStyle(d), dinh=c?.position==='sticky'&&Math.abs(d.getBoundingClientRect().top-parseFloat(c.top))<1; o.classList.toggle('dinh',dinh); const e=o.getBoundingClientRect(), dat=(k,x)=>{ if(Math.abs(x)>.3) s[k]=(parseFloat(s[k])||0)+x+'px' }; dat('left',r.left-e.left); dat('top',r.top-e.top); const [a,b]=xoay.css()?['height','width']:['width','height']; if(Math.abs(r.width-e.width)>.3) s[a]=r.width+'px'; if(Math.abs(r.height-e.height)>.3) s[b]=r.height+'px'; const bo=getComputedStyle(me.p).borderRadius; if(s.borderRadius!==bo) s.borderRadius=bo };
  const hien=()=>{ if(!kho) return; const co=!!me?.k&&!me.p.classList.contains('yche'); if(co) dau2(); kho.o.classList.toggle('hien',co) };
  for(const x of ['scroll','resize']) addEventListener(x,()=>{ if(me?.k) dau2() },{passive:true});
  const close=()=>{ if(!me) return; clearInterval(me.tk); clearTimeout(me.ho); clearTimeout(me.ct); me.boChu?.(); thoiMot(); me.box.onclick=null; if(me.v){ me.v.pause(); me.v.removeAttribute('src'); me.v.load(); if(me.url) URL.revokeObjectURL(me.url) } if(me.k) lenh('stopVideo'); me.p.replaceChildren(); me=null; hien() };
  // màn che: ảnh của video và nút phát của app, chỉ nằm đó khi video chưa chạy. Video chạy là cất đi, không bao giờ đè lên khung đang chạy
  const mo=()=>{ if(!me) return; clearTimeout(me.ho); me.p.classList.remove('yche','ytai'); hien() };
  const che=(tai=false)=>{ if(!me) return; me.p.classList.add('yche'); me.p.classList.toggle('ytai',tai); hien() };
  // giây đang chiếu: khung chỉ báo giờ vài lần mỗi giây, ở giữa thì tự tính thêm để chữ khớp miệng
  const nay=()=>!me?0:me.v?me.v.currentTime:me.st===1&&!me.tua?me.at+clamp((performance.now()-me.tm)/1000,0,1.5)*(me.cham?.75:1):me.at;
  const giay=()=>{ const r=$('.rapt',me.box), g=$('.rapg',me.box); if(!r) return; if(!me.keo) r.value=me.at; keoToi(r,me.keo?r.value:me.at); if(me.dur) g.textContent=`${mmss(me.keo?+r.value:me.at)} / ${mmss(me.dur)}` };
  const nut=()=>{ if(!me) return; const on=me.st===1||me.st===3; me.p.classList.toggle('dangchay',me.st===1); for(const b of $$('[data-y]',me.box)){ const y=b.dataset.y;
    if(y==='nut'&&b.dataset.on!==String(on)){ b.dataset.on=on; b.innerHTML=ico(on?'pause':'play'); b.setAttribute('aria-label',on?'Dừng':'Phát') }
    if(y==='cham') b.setAttribute('aria-pressed',me.cham); if(y==='en'||y==='vi') b.setAttribute('aria-pressed',me[y]);
    if(y==='lap'){ b.setAttribute('aria-pressed',me.B!==null); $('span',b).textContent=me.B!==null?'Thôi lặp':me.A!==null?'Bấm ở cuối đoạn':'Lặp một đoạn' } if(y==='clap') nhanLap(b,me.lc,me.ln); if(y==='nghi') b.setAttribute('aria-pressed',me.ng); if(y==='kk'){ b.setAttribute('aria-pressed',me.kk!=='du'); $('span',b).textContent=KIEUHAT[me.kk][0] } } };
  // phụ đề: đợi khung báo có những chữ gì rồi mới bật, vì gọi sớm quá thì YouTube bỏ qua
  const chu=()=>{ if(!me?.ds) return; const co=l=>me.ds.find(x=>x.toLowerCase().startsWith(l)), en=co('en')||'en';
    lenh('setOption','captions','track',me.r||!me.en&&!me.vi?{}:me.en?{languageCode:en}:co('vi')?{languageCode:co('vi')}:{languageCode:en,translationLanguage:{languageCode:'vi',languageName:'Vietnamese'}}) };
  // chữ riêng của app: dòng chữ dưới khung, và dòng báo đang làm tới đâu
  const veChu=()=>{ const p=$('.phude',me.box); me.doi=!me.r&&phu.cho(me.s); p.hidden=!me.r&&!me.doi||!me.hat&&!me.en&&!me.vi; p.parentElement.classList.toggle('cochu',!p.hidden); p.innerHTML=me.doi?'<small class="phcho">Đang nghe video, chữ sắp hiện ở đây</small>':''; if(me.doi) p.classList.toggle('hai',me.hai); me.dong=!me.r||p.hidden?null:me.hat?karaDe(p,me.s.L,me.vi,me.kk):phuDe(p,me.s.L,me.vi,me.en); hienChu() };
  hearBus('cochu',()=>{ if(me) veChu() });
  const veTin=()=>{ const o=$('.pdn',me.box), h=pdTin(me.s); if(me.tin!==h) o.innerHTML=me.tin=h };
  const doiChu=x=>{ me.hai=x==='hai'; me.en=x==='en'||me.hai&&me.r; me.vi=x==='vi'||me.hai; if(!me.ds) lenh('loadModule','captions'); chu(); veChu(); nut() };
  // bấm một nút chữ: có chữ riêng thì bật tắt từng thứ tiếng, còn chữ của YouTube thì thứ này thay thứ kia
  const batChu=y=>{ if(!me.r) return doiChu(me[y]?'':y); me[y]=!me[y]; if(me.hat) ls.set('hat-vi',me.vi?1:0); me.hai=false; veChu(); nut(); me.on({chu:me.en&&me.vi?'hai':me.en?'en':me.vi?'vi':''}) };
  // chữ riêng đã viết tới giây đang xem thì dùng, xem vượt quá chỗ đã viết thì tạm quay về chữ của YouTube
  const chonChu=t=>{ const s=me.s, r=!!s?.L.length&&(s.xong||(me.r?phu.lien(s,Math.max(0,t-1))>Math.max(0,t-1):phu.lien(s,t)>=Math.min(t+5,(me.dur||1e9)-1))); if(r===me.r){ if(!r&&me.doi!==phu.cho(s)) veChu(); return } me.r=r; if(me.hat){ me.en=true; me.vi=r&&ls.get('hat-vi',1)===1; me.hai=false } else if(!r&&me.en&&me.vi){ me.en=false; me.hai=true } else if(r&&me.hai) me.en=me.vi=true; if(me.lc||me.A!==null) thoiLap(); me.box.classList.toggle('rieng',r); chu(); veChu(); nut() };
  // từng câu, khi đã có chữ riêng. Phim hết ngay sau câu cuối thì dừng sớm một chút, kẻo YouTube bày bảng gợi ý video khác ra
  const dau=k=>mepDau(me.s.L,k), duoi=k=>Math.min(mepCuoi(me.s.L,k),me.dur?me.dur-.12:1e9);
  // soCau: câu đang nói ở giây t, hoặc câu vừa nói xong. cauNay: câu bạn đang nghe. Lúc lặp, lúc nghe đúng một câu, hay app vừa dừng ở cuối câu thì vẫn là câu đó, dù giờ đã chạm mép câu sau. cauToi: câu gần nhất chưa nói hết
  const soCau=t=>{ const L=me.s?.L||[]; let j=-1; for(let k=0;k<L.length&&dau(k)-.01<=t;k++) j=k; return j };
  const cauNay=()=>{ const t=nay(), k=soCau(t); return me.lc&&me.B!==null?soCau((me.A+me.B)/2):me.mot?clamp(k,me.mot.tu,me.mot.k):me.dg&&k>0&&t<dau(k)+.5?k-1:k };
  const cauToi=t=>{ const k=Math.max(0,soCau(t)); return me.s?.L[k]&&t>=duoi(k)-.15?k+1:k };
  // chữ dưới hình cũng giữ đúng câu đang nghe, không nháy sang câu sau
  const hienChu=()=>{ if(!me?.dong) return; const t=nay(), x=(me.lc||me.mot||me.dg||me.ng)&&me.s.L[cauNay()]; me.dong(!x?t:me.hat?clamp(t,x.a,x.b):Math.min(t,(x.a+x.b)/2)) };
  const thoiLap=()=>{ me.lc=0; me.A=me.B=null }, thoiMot=()=>{ const m=me?.mot; if(m){ me.mot=null; m.ok(false) } };
  const vong=k=>{ me.ln=1; me.A=dau(k); me.B=duoi(k) }, vaoCau=k=>{ const x=me.s.L[k]; toi(dau(k)); me.dong?.((x.a+x.b)/2); phat(); sat() }, denCau=k=>{ thoiMot(); k=clamp(k,0,me.s.L.length-1); if(me.lc){ vong(k); nut() } vaoCau(k) };
  // phát đúng một câu rồi dừng, trả về true khi đã nói hết câu. tu: câu dài thì phát từ cụm này tới hết cụm k. cho: bạn dừng giữa chừng thì cứ đợi bạn bấm phát tiếp
  const motCau=(k,tu=k,cho=false)=>new Promise(ok=>{ if(!me?.r) return ok(false); thoiMot(); const m=me.mot={k,tu,b:duoi(k),cho,ok}, ms=(m.b-dau(tu))*1500+7000, han=()=>setTimeout(()=>{ if(me?.mot===m) cho&&(me.st===1||me.st===2)?han():thoiMot() },ms); vaoCau(tu); han() });
  // Bài mổ xẻ (moxe.js) cầm lái phim bằng ba lệnh này. doan: phát từ cụm a tới hết cụm b rồi dừng, trả về true khi đã nói hết; cham: chậm lại, chu: đổi chữ dưới hình. boi: bỏ dở đoạn đang phát. toc: chậm, hay về tốc độ thật
  let lanD=0; const toc=x=>{ if(!me||me.cham===!!x) return; me.cham=!!x; lenh('setPlaybackRate',me.cham?.75:1); nut() }, boi=()=>{ lanD++; thoiMot(); pause() };
  const doan=async(a,b,{cham=false,chu:c}={})=>{ const my=me, n=++lanD, bo=()=>me!==my||n!==lanD; for(let i=0;i<60&&!bo()&&!my?.s?.L[b];i++) await wait(50); if(!my||bo()||!my.s?.L[b]) return false;
    if(!my.r) chonChu(my.s.L[a].a); if(!my.r) return false; my.ng=false; thoiLap(); toc(cham); if(c!==undefined){ my.en=/en|hai/.test(c); my.vi=/vi|hai/.test(c); my.hai=false; veChu() } nut(); return motCau(b,a,true) };
  // Dừng cho đúng lúc dứt lời. Lệnh dừng gửi sang khung YouTube phải mất một chút mới tới tai, nên gửi sớm hơn đúng chừng đó (tre, giây). Mỗi lần dừng, khung báo nó dừng thật ở đâu: lệch bao nhiêu thì lần sau chỉnh bấy nhiêu, riêng cho từng máy
  let tre=clamp(+ls.get('tre-yt',.12)||.12,.02,.4); const som=()=>me.v?.02:tre*(me.cham?.75:1);
  const dung=b=>{ me.dg=true; me.gui=me.v?null:{b,l:performance.now()}; lenh('pauseVideo') };
  const doTre=t=>{ const g=me.gui; if(!g) return; me.gui=null; const x=(t-g.b)/(me.cham?.75:1); if(performance.now()-g.l<1500&&Math.abs(x)<.6){ tre=clamp(tre+x*.5,.02,.4); ls.set('tre-yt',+tre.toFixed(3)) } };
  // hết một vòng lặp: chưa đủ lần thì quay lại đầu câu; đủ rồi thì sang câu sau, nối liền thì để phim chạy luôn, cách xa mới tua tới. Câu cuối cùng mà đủ rồi thì thôi lặp, phim chạy nốt
  const hetVong=t=>{ if(!me.lc) return toi(me.A); if(me.lc===1||me.ln<me.lc){ me.ln++; nut(); return toi(me.A) } const k=cauNay()+1; if(k>=me.s.L.length) thoiLap(); else { vong(k); if(me.A-t>1.2) toi(me.A) } nut() };
  const soat=()=>{ if(!me||me.st!==1||me.tua) return; const t=nay(), s=som();
    if(me.mot){ if(t>=me.mot.b-s){ const m=me.mot; me.mot=null; dung(m.b); m.ok(true) } else if(me.mot.cho&&t<dau(me.mot.tu)-1.5) toi(dau(me.mot.tu)) } // khung chạy từ chỗ khác, chưa kịp nghe lệnh tua: tua lại cho đúng đoạn
    else if(me.B!==null){ if(t>=me.B-s||t<me.A-1.5) hetVong(t) }
    else if(me.ng&&me.r&&me.nk<me.s.L.length&&t>=duoi(me.nk)-s) dung(duoi(me.nk++)) };
  // đang lặp hay nghe từng câu thì soát theo từng khung hình (chừng 16 phần nghìn giây một lần); lúc khác, hoặc phim đang dừng, thì thôi cho đỡ tốn pin
  const sat=()=>{ const my=me; if(!my||my.raf) return; const f=()=>{ my.raf=0; if(me!==my||my.st===2||!my.mot&&my.B===null&&!my.ng) return; soat(); if(me===my) my.raf=requestAnimationFrame(f) }; my.raf=requestAnimationFrame(f) };
  // cả lời thoại: bấm nút là nghe từ câu đó, bấm từ là xem nghĩa. Mở ra thì video dính trên đầu màn hình
  const veLoi=()=>{ const o=$('.loit',me.box), L=me.s?.L||[]; o.hidden=!L.length; if(o.hidden){ me.nL=0; return } const cau=L.map((_,k)=>!k||caCau(L,k)[0]===k); $('summary span',o).textContent=`Cả lời thoại: ${cau.filter(Boolean).length} câu`; if(!o.open||me.nL===me.s.v) return; me.nL=me.s.v; $('.chinh',o).hidden=!me.s.xong||!!me.s.nha; me.hk=-1; $('ol',o).innerHTML=L.map((x,k)=>`<li${cau[k]?'':' class="nt"'}><button type="button" class="ib" data-c="${k}" aria-label="Nghe từ câu ${k+1}">${ico('play')}</button><div><p class="en" lang="en">${plainWords(x.t)}</p>${x.vi&&(k===L.length-1||cau[k+1]||L[k+1].vi!==x.vi)?`<p class="vi">${esc(x.vi)}</p>`:''}${x.n?`<p class="gi">${esc(x.n)}</p>`:''}</div></li>`).join('') };
  const sangCau=()=>{ const o=$('.loit',me.box); if(!o.open) return; const k=cauNay(); if(k===me.hk) return; const M=$$('li',o), c=M[me.hk]?.getBoundingClientRect(); me.hk=k; M.forEach((x,i)=>x.classList.toggle('on',i===k)); if(me.st===1&&M[k]&&(!c||c.bottom>0&&c.top<innerHeight)) M[k].scrollIntoView({block:'center',behavior:still?'auto':'smooth'}) }; // tự cuộn theo câu đang nói, trừ khi bạn đã kéo đi xem chỗ khác
  // gọi ngay trong lúc bấm thì iPhone mới cho video có tiếng chạy. Quá 2,5 giây chưa chạy mà cũng không báo bị chặn thì có thể đang là quảng cáo của YouTube: mở khung ra cho thấy
  const choChay=()=>{ che(true); clearTimeout(me.ho); me.ho=setTimeout(()=>{ if(me?.live) mo() },2500) };
  const phat=()=>{ if(!me) return; me.muon=true; if(!me.live&&Date.now()-me.t0>5000) return mo(); const k=me.nk, x=me.dg&&me.ng&&me.r&&me.s.L[k]; if(x&&me.at>dau(k)+.03&&me.at<x.a+.7) toi(dau(k)); lenh('playVideo'); if(me.st!==1) choChay() }; // nghe từng câu: lần dừng trước lỡ lấn sang câu sau một chút thì lùi về đúng đầu câu
  const toi=t=>{ if(!me) return; me.at=Math.max(0,t); me.tm=performance.now(); me.dg=false; me.gui=null; me.tua=me.v?null:{t:me.at,l:me.tm,w:Date.now()}; me.nk=cauToi(me.at); lenh('seekTo',me.at,true); giay(); me.dong?.(me.at) };
  // vừa tua xong mà khung còn gửi giờ của chỗ cũ thì bỏ qua, kẻo tưởng đã hết câu mà tua thêm lần nữa
  const conCu=i=>{ const q=me.tua; if(!q) return false; const l=performance.now()-q.l, t=i.currentTime; if(l<1500&&(i.currentTimeLastUpdated_*1000<q.w||t<q.t-.6||t>q.t+.4+l/800)) return true; me.tua=null; return false };
  const bam=e=>{ const w=e.target.closest('.phude [data-pw],.loit [data-pw]'); if(w&&me){ if(w.matches('.che:not(.mo1)')) return w.classList.add('mo1'); pause(); return wordSheet(w.dataset.pw) } const c=e.target.closest('[data-c]'); if(c&&me) return denCau(+c.dataset.c); const y=e.target.closest('[data-y]')?.dataset.y; if(!y||!me) return;
    if(y==='khoa'){ pause(); return pdMo() } if(y==='pdlai') return phu.lai(me.s); if(y==='lamcd'){ phu.dongY(me.s,me.dur); if(!gem.on()){ pause(); pdMo() } return }
    if(/^c(tr|ll|sau)$/.test(y)) return denCau(cauNay()+(y==='ctr'?-1:y==='csau'?1:0)); if(y==='clap'){ const c=me.lc, k=cauNay(); me.lc=vongKe(c); me.ng=false; if(!me.lc) thoiLap(); else if(c) me.ln=1; else denCau(k); return nut() } if(y==='nghi'){ me.ng=!me.ng; if(me.ng){ thoiLap(); sat() } me.nk=cauToi(nay()); return nut() } if(y==='som'||y==='muon') return phu.dich(me.s,y==='som'?-.3:.3); if(y==='lamlai') return phu.lamLai(me.s); if(y==='giai'){ const k=cauNay(), L=me.s?.L.slice()||[], cho=x=>Math.max(0,soCau((x.a+x.b)/2)); if(!L[k]) return toast('Chưa có ai nói. Đợi có chữ hiện lên rồi bấm nhé.'); pause(); return giaiMo({id:me.s.id,ten:me.v?'':me.s.title,L,k,nghe:(i,j)=>motCau(cho(L[j]),cho(L[i])),dung:pause}) }
    if(y==='noi'){ const k=Math.max(0,cauNay()), x=me.s.L[k]; pause(); return pdNoi(x,()=>me?.nhac?say(x.t,{pack:me.nhac.id,rate:me.cham?.8:1}):motCau(k)) }
    if(y==='kk') return doiHat(Object.keys(KIEUHAT)[(Object.keys(KIEUHAT).indexOf(me.kk)+1)%3]);
    if(!(y==='phat'&&me.mot?.cho)) thoiMot(); if(y==='phat') phat(); else if(y==='nut') me.st===1||me.st===3?lenh('pauseVideo'):phat(); else if(y==='lui') toi(me.at-5); else if(y==='cham'){ me.cham=!me.cham; lenh('setPlaybackRate',me.cham?.75:1); nut() } else if(y==='lap'){ const t=nay(); if(me.B!==null) me.A=me.B=null; else if(me.A===null) me.A=t; else if(t>me.A+1){ me.B=t; toi(me.A); phat(); sat() } nut() } else batChu(y) };
  // phòng hát (nhacxem.js): đủ chữ, đục lỗ, hay chỉ còn chữ cái đầu
  const doiHat=k=>{ if(!me?.hat) return; me.kk=k; veChu(); nut(); me.on({kk:k}) };
  const ke=(lui=false)=>{ if(!me) return; me.muon=true; lenh(lui?'previousVideo':'nextVideo') }; // sang video khác trong danh sách, chạy luôn
  const begin=()=>{ if(me.begun) return; me.begun=true; if(talking) hush(); vaoNgang(); me.on({play:true}) };
  // ds: id là mã một danh sách phát, chẳng hạn video mới nhất của một kênh. Sang video khác thì ảnh, giờ và phụ đề đổi theo video đó, và on nhận vid, name
  const noiChu=(my,id,title)=>{ my.boChu?.(); my.boChu=phu.theo(id,title,s=>{ if(my!==me||my.ds2&&my.vid!==id) return; const moi=!my.s; my.s=s; if(my.sv!==s.v){ my.sv=s.v; my.nk=cauToi(nay()); const k=my.lc?cauNay():-1; if(k>=0){ my.A=dau(k); my.B=duoi(k) } } if(moi||my.r!==!!s.L.length) chonChu(nay()); veTin(); veLoi() }) };
  const doiVid=(id,ten)=>{ if(id!==me.vid){ me.vid=id; thoiMot(); thoiLap(); if(me.en&&me.vi){ me.en=false; me.hai=true } Object.assign(me,{dur:0,at:0,got:0,told:0,begun:false,s:null,r:false}); me.box.classList.remove('rieng'); me.p.style.backgroundImage=`url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`; veChu(); veTin(); veLoi(); giay(); nut(); noiChu(me,id,ten) } me.ten=ten; me.on({vid:id,name:ten}) };
  // cc: chữ bật sẵn, '' là không chữ, 'en' chữ Anh, 'vi' chữ Việt, 'hai' cả hai (chữ của YouTube thì chỉ được chữ Việt). on nhận: play (bắt đầu chạy), got (thêm vài giây đã xem), end (hết video), err (chủ video không cho xem ngoài YouTube), chu (bạn vừa đổi chữ)
  // tu: bắt đầu từ giây nào
  // nhac: một bài của app (BHAPP ở amnhac.js), tiếng lấy từ thư mục audio, hình là cảnh vẽ, chữ có sẵn từng nốt. hat: chữ kiểu karaoke
  function open(box,id,{title='',cc='',auto=false,tep='',nhac=null,hat=false,ds=false,sec=0,tu=0,on=()=>{}}={}){
    if(me?.box===box&&me.id===id&&me.p.isConnected&&me.f.isConnected){ // nghe thêm lượt nữa: giữ khung cũ, tua về đầu, đổi chữ
      const my=me; Object.assign(me,{on,got:0,told:0,begun:false,A:null,B:null,lc:0}); toi(tu); doiChu(cc); if(!auto) return lenh('pauseVideo'); phat(); if(me.st===1) setTimeout(()=>{ if(me===my) begin() },0); return }
    close(); const k=!!kho?.san&&!tep&&!nhac&&!ds, nhanh=auto&&!isIOS&&(navigator.userActivation?.hasBeenActive??true); let f; if(nhac){ f=document.createElement('audio'); f.preload='auto' } else if(tep){ f=document.createElement('video'); f.playsInline=true; f.setAttribute('playsinline',''); f.preload='auto'; f.setAttribute('aria-label',title||'Video') } else if(k){ f=kho.f; f.title=title||'Video YouTube' } else {
    const q=new URLSearchParams({playsinline:1,rel:0,enablejsapi:1,controls:0,origin:location.origin,...(cc&&!phu.co(id)?{cc_load_policy:1,cc_lang_pref:'en'}:{}),...(nhanh?{autoplay:1}:{}),...(tu?{start:Math.floor(tu)}:{}),...(ds?{list:id}:{})}); f=khung(`${ds?'videoseries':id}?${q}`,title||'Video YouTube') }
    box.innerHTML=`<div class="xem"><div class="man lien"><div class="phim yt yche ytai${tep?' tep':nhac?' nhdc':''}" style="--h:1${tep||nhac||ds?'':`;background-image:url(https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg)`}">${nhac?nhac.hinh():''}<button type="button" class="phat" data-y="phat" aria-label="Phát video">${ico('play')}</button></div><p class="phude" hidden></p><div class="hgt">${nutGiai('y')}${nutChinh()}${nutKhoa()}</div></div>${dkPhim('y',1,[['ctr','truoc','Câu trước','rg'],['cll','redo','Nghe lại','rg'],['lui','lui','Lùi 5 giây','kg'],['nut'],['lap','lap','Lặp một đoạn','kg'],['clap','lap','Lặp câu','rg'],['csau','sau','Câu sau','rg']],[['en','EN','Chữ Anh',hat?'kg':''],...(hat?[['kk','text','Đủ chữ','rg']]:[]),['vi','VI','Chữ Việt'],['cham','0,75','Chậm'],['nghi','tung','Từng câu','rg'],['noi','mic','Nói theo','rg']])}${nutGoc()}</div><div class="pdn"></div><details class="loit" hidden><summary>${ico('list')}<span></span></summary><ol class="ll"></ol><div class="chinh" hidden><p class="tip">Chữ không khớp tiếng? Bấm vài lần cho tới khi khớp.</p><p class="mini"><button type="button" class="lk" data-y="som">Chữ sớm hơn</button><button type="button" class="lk" data-y="muon">Chữ muộn hơn</button><button type="button" class="lk" data-y="lamlai">Làm lại phụ đề</button></p></div></details>`; box.classList.remove('rieng');
    const p=$('.phim',box); if(!k) p.prepend(f); box.classList.toggle('co-tep',!!tep); me={box,id,p,f,k,moi:k,hat,nhac,tu:auto&&!!nhac,kk:'du',v:tep||nhac?f:null,url:'',ds2:ds,vid:'',ten:'',on,en:cc==='en',vi:cc==='vi'||cc==='hai',hai:cc==='hai',s:null,r:false,dong:null,tin:'',ds:null,live:!!tep||!!nhac||k,muon:nhanh,st:-1,at:tu,tm:0,got:0,told:0,begun:false,cham:false,A:null,B:null,lc:0,ln:1,ng:false,nk:0,truoc:0,mot:null,tua:null,gui:null,dg:false,raf:0,sv:0,nL:0,hk:-1,keo:false,t0:Date.now()}; const my=me; let n=0; box.onclick=bam; nut(); if(nhac) my.s={id,L:bhDong(nhac),xong:true,nha:true,v:1,title}; else if(!ds) noiChu(my,id,title);
    if(nhac){ chonChu(0); veTin(); veLoi() } if(tep||nhac) ganTep(my,tep,tu); if(k){ dau2(); lenh('setPlaybackRate',1); if(auto){ lenh('loadVideoById',{videoId:id,startSeconds:tu}); my.muon=true; choChay() } else { lenh('cueVideoById',{videoId:id}); che() } } const lt=$('.loit',box); lt.ontoggle=()=>{ if(my!==me) return; my.nL=0; veLoi(); p.parentElement.classList.toggle('dinh',lt.open) };
    const r=$('.rapt',box); r.oninput=()=>{ if(my===me){ my.keo=true; giay() } }; r.onchange=()=>{ my.keo=false; if(my===me) my.lc?denCau(soCau(+r.value)):toi(+r.value) }; // đang lặp câu mà kéo đi thì lặp câu ở chỗ mới
    me.tk=setInterval(()=>{ if(!(k?my.p:my.f).isConnected) return me===my?close():clearInterval(my.tk); n++; if(k&&me===my) dau2(); if(!my.v&&!my.dur&&n<200&&n%3===1) send({event:'listening'}); // gõ cửa cho tới khi khung kể đủ về video
      if(!my.live&&n===60) mo(); // 6 giây khung không trả lời: để lộ khung ra cho bạn bấm thẳng vào
      if(my!==me) return; const t=nay(); if(Math.abs(t-my.truoc)>1.7) my.nk=cauToi(t); my.truoc=t; if(my.tua&&performance.now()-my.tua.l>1500){ my.tua=null; my.tm=performance.now() } soat(); if(my!==me) return;
      if(n%10===1&&(my.dur||sec)) phu.can(my.s,t,my.dur||sec,!!my.dur&&(ds?my.got>6:auto||my.begun)); chonChu(t); hienChu(); sangCau() },100);
  }
  // video trong máy: các báo hiệu của thẻ video đưa về cùng một nhịp với khung YouTube
  const nhip=t=>{ const x=t-me.at; if(x>0&&x<3) me.got+=x; me.at=t; giay(); if(me.got-me.told>=5){ me.told=me.got; me.on({got:me.got}) } };
  const dai=(d,name='')=>{ if(!(d>0&&isFinite(d))||me.dur) return; me.dur=d; const r=$('.rapt',me.box); if(r) r.max=d; giay(); me.on({dur:d,name}) };
  function ganTep(my,k,tu){ const v=my.v, nghe=(e,f)=>v.addEventListener(e,()=>{ if(my===me) f() }), hinh=()=>{ const w=v.videoWidth, h=v.videoHeight; my.p.classList.toggle('doc',h>w); my.p.classList.toggle('tieng',!w); if(w) my.p.style.setProperty('--tl',w/h); else if(!$('.baranghe',my.p)) my.p.insertAdjacentHTML('beforeend',`<div class="baranghe" aria-hidden="true">${'<i></i>'.repeat(5)}${bara('nghe')}${'<i></i>'.repeat(5)}</div>`) }; let xong=false; const san=()=>{ if(xong||my!==me) return; xong=true; if(my.muon) phat(); else if(my.st!==1) che() };
    nghe('loadedmetadata',()=>{ if(!my.nhac) hinh(); dai(v.duration); setTimeout(san,1200) }); nghe('resize',hinh); nghe('durationchange',()=>dai(v.duration)); nghe('loadeddata',san); nghe('playing',()=>state(1)); nghe('waiting',()=>state(3)); nghe('pause',()=>{ if(!v.ended) state(2) }); nghe('ended',()=>state(0)); nghe('timeupdate',()=>nhip(v.currentTime)); nghe('error',()=>{ if(v.getAttribute('src')) my.on({err:'tep'}) });
    if(my.nhac){ v.src=(FILE1?WEB:'')+my.nhac.am; if(my.muon||my.tu){ xong=true; phat() } else setTimeout(san,4000); return }
    tepMay.lay(k).then(b=>{ if(my!==me) return; if(!b) return my.on({err:'tep'}); my.url=URL.createObjectURL(b); v.src=my.url+'#t='+(tu||.01); setTimeout(san,4000) }) }
  const state=s=>{ if(s===me.st) return; me.st=s; me.tm=performance.now(); nut(); if(s===1){ me.dg=false; mo(); begin(); if(!me) return; sat(); if(talking) hush() } if(s===0){ const m=me.mot; me.gui=null; if(m){ me.mot=null; m.ok(true) } if(me.B!==null){ hetVong(me.at); if(me.B!==null) return phat() } me.told=me.got; me.at=0; if(me.v) me.v.currentTime=0; giay(); che(); me.on({got:me.got,end:true}) } if(s===2&&me.got>me.told){ me.told=me.got; me.on({got:me.got}) } };
  const BAO=['onStateChange','onError','onApiChange','onAutoplayBlocked'];
  addEventListener('message',e=>{
    if(kho&&!kho.san&&e.origin===HOST&&e.source===kho.f.contentWindow){ kho.san=true; for(const x of BAO) kho.f.contentWindow.postMessage(JSON.stringify({event:'command',func:'addEventListener',args:[x],id:'mm',channel:'widget'}),HOST); return }
    if(!me||e.origin!==HOST||e.source!==me.f.contentWindow) return; let d; try{ d=typeof e.data==='string'?JSON.parse(e.data):e.data }catch{ return } if(!d?.event) return;
    if(me.moi){ if(d.info?.videoData?.video_id!==me.id) return; me.moi=false } // khung dùng lại: tin còn sót của video trước thì bỏ qua
    if(!me.live||d.event==='onReady'&&!me.k){ me.live=true; for(const x of BAO) send({event:'command',func:'addEventListener',args:[x]}); if(me.muon&&me.st!==1) phat(); else if(me.p.classList.contains('yche')) che() }
    if(d.event==='onError') return me.on({err:+d.info||1}); if(d.event==='onStateChange') return state(+d.info);
    if(d.event==='onAutoplayBlocked'){ clearTimeout(me.ho); me.muon=false; return che() } // máy chưa cho tự phát: để nút phát của app cho bạn bấm
    const i=d.info; if(!i||typeof i!=='object') return; const vd=i.videoData; if(me.ds2&&/^[\w-]{11}$/.test(vd?.video_id||'')&&(vd.video_id!==me.vid||vd.title&&vd.title!==me.ten)){ doiVid(vd.video_id,vd.title||''); if(!me) return }
    if(i.captions){ me.ds=(i.captions.tracklist||[]).map(x=>x.languageCode||'').filter(Boolean); clearTimeout(me.ct); me.ct=setTimeout(chu,60) }
    if(me.ds2&&me.dur&&i.duration>0&&Math.abs(i.duration-me.dur)>.5) me.dur=0;
    if(i.duration>0&&!me.dur){ dai(i.duration,i.videoData?.title||''); if(!me) return }
    if(typeof i.currentTime==='number'&&!conCu(i)){ if(i.playerState===2||me.st===2&&i.playerState===undefined) doTre(i.currentTime); const x=i.currentTime-me.at; if(x>0&&x<3) me.got+=x; me.at=i.currentTime; me.tm=performance.now()-clamp(i.currentTimeLastUpdated_?Date.now()-i.currentTimeLastUpdated_*1000:0,0,1500); giay(); if(me.got-me.told>=5){ me.told=me.got; me.on({got:me.got}); if(!me) return } } // tua đi thì không tính
    if(typeof i.playerState==='number') state(i.playerState);
  });
  // khung không trả lời thì vẫn biết bạn vừa bấm vào nó: trang mất tiêu điểm vào đúng khung đó
  addEventListener('blur',()=>setTimeout(()=>{ if(me&&!me.live&&document.activeElement===me.f) begin() },0));
  const pause=()=>{ if(me?.st===1||me?.st===3) lenh('pauseVideo') }; hearBus('talk',()=>{ if(talking) pause() });
  return {co:OK,ok:v=>!!v?.may||!!v?.am||OK&&!!ytId(v),kieu:doiHat,chu:()=>!!me?.r,open,close,pause,ke,nap,on:()=>me?.st===1,live:()=>!!me?.live,luc:()=>me?.at||0,toi,chay:phat,doan,boi,toc};
})();

// Video YouTube chạy ngay trong trang, trong khung của app: ảnh và nút phát của app, không có nút đỏ, bấm một lần là phát.
// Chỉ làm được ở trang GitHub Pages. claude.ai không cho đặt khung của trang khác, còn file .html mở thẳng từ máy thì YouTube từ chối (lỗi 153): hai nơi đó vẫn mở bằng đường dẫn.
// Khung YouTube nằm riêng, không chạm được vào sổ học hay khoá của bạn. Trang chỉ nhắn qua lại với nó bằng postMessage: phát, dừng, tua, đổi phụ đề, đã xem bao nhiêu giây.
// Phụ đề có hai nguồn. Có phụ đề riêng của app (phude.js) thì chữ Anh và chữ Việt hiện ngay dưới khung, bật được cả hai. Chưa có thì dùng chữ của YouTube: chữ Anh do chủ video gõ hoặc do máy nghe ra, chữ Việt là bản YouTube dịch lại, mỗi lúc chỉ hiện được một thứ tiếng.
const ytId = v=>v?.yt||(v?.url||'').match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/)?.[1]||'';
const tube = (()=>{
  const OK=SOLO&&!FILE1&&/^https?:$/.test(location.protocol), HOST='https://www.youtube-nocookie.com'; let me=null;
  const send=o=>{ try{ me.f.contentWindow.postMessage(JSON.stringify({id:'mm',channel:'widget',...o}),HOST) }catch{} };
  const lenh=(func,...args)=>{ if(me) send({event:'command',func,args}) };
  const close=()=>{ if(!me) return; clearInterval(me.tk); clearTimeout(me.ho); clearTimeout(me.ct); me.boChu?.(); thoiMot(); me.box.onclick=null; me.p.replaceChildren(); me=null };
  // màn che: ảnh của video và nút phát của app, chỉ nằm đó khi video chưa chạy. Video chạy là cất đi, không bao giờ đè lên khung đang chạy
  const mo=()=>{ if(!me) return; clearTimeout(me.ho); me.p.classList.remove('yche','ytai') };
  const che=(tai=false)=>{ if(!me) return; me.p.classList.add('yche'); me.p.classList.toggle('ytai',tai) };
  // giây đang chiếu: khung chỉ báo giờ vài lần mỗi giây, ở giữa thì tự tính thêm để chữ khớp miệng
  const nay=()=>!me?0:me.st===1?me.at+clamp((performance.now()-me.tm)/1000,0,1.5)*(me.cham?.75:1):me.at;
  const giay=()=>{ const r=$('.rapt',me.box), g=$('.rapg',me.box); if(!r) return; if(!me.keo) r.value=me.at; if(me.dur) g.textContent=`${mmss(me.keo?+r.value:me.at)} / ${mmss(me.dur)}` };
  const nut=()=>{ if(!me) return; const on=me.st===1||me.st===3; for(const b of $$('[data-y]',me.box)){ const y=b.dataset.y;
    if(y==='nut'&&b.dataset.on!==String(on)){ b.dataset.on=on; b.innerHTML=ico(on?'pause':'play'); b.setAttribute('aria-label',on?'Dừng':'Phát') }
    if(y==='cham') b.setAttribute('aria-pressed',me.cham); if(y==='en'||y==='vi') b.setAttribute('aria-pressed',me[y]);
    if(y==='lap'){ b.setAttribute('aria-pressed',me.B!==null); $('span',b).textContent=me.B!==null?'Thôi lặp':me.A!==null?'Bấm lần nữa ở cuối đoạn':'Lặp một đoạn' } if(y==='clap'){ b.setAttribute('aria-pressed',me.lc); $('span',b).textContent=me.lc?'Đang lặp câu này':'Lặp câu này' } if(y==='nghi') b.setAttribute('aria-pressed',me.ng) } };
  // phụ đề: đợi khung báo có những chữ gì rồi mới bật, vì gọi sớm quá thì YouTube bỏ qua
  const chu=()=>{ if(!me?.ds) return; const co=l=>me.ds.find(x=>x.toLowerCase().startsWith(l)), en=co('en')||'en';
    lenh('setOption','captions','track',me.r||!me.en&&!me.vi?{}:me.en?{languageCode:en}:co('vi')?{languageCode:co('vi')}:{languageCode:en,translationLanguage:{languageCode:'vi',languageName:'Vietnamese'}}) };
  // chữ riêng của app: dòng chữ dưới khung, và dòng báo đang làm tới đâu
  const veChu=()=>{ const p=$('.phude',me.box); p.hidden=!me.r||!me.en&&!me.vi; p.classList.toggle('hai',me.en&&me.vi); p.innerHTML=''; me.dong=p.hidden?null:phuDe(p,me.s.L,me.vi,me.en); me.dong?.(nay()) };
  const veTin=()=>{ const o=$('.pdn',me.box), h=pdTin(me.s); if(me.tin!==h) o.innerHTML=me.tin=h };
  const doiChu=x=>{ me.hai=x==='hai'; me.en=x==='en'||me.hai&&me.r; me.vi=x==='vi'||me.hai; if(!me.ds) lenh('loadModule','captions'); chu(); veChu(); nut() };
  // bấm một nút chữ: có chữ riêng thì bật tắt từng thứ tiếng, còn chữ của YouTube thì thứ này thay thứ kia
  const batChu=y=>{ if(!me.r) return doiChu(me[y]?'':y); me[y]=!me[y]; me.hai=false; veChu(); nut(); me.on({chu:me.en&&me.vi?'hai':me.en?'en':me.vi?'vi':''}) };
  // chữ riêng đã viết tới giây đang xem thì dùng, xem vượt quá chỗ đã viết thì tạm quay về chữ của YouTube
  const chonChu=t=>{ const s=me.s, r=!!s?.L.length&&(s.xong||(me.r?t<=s.den+1:t+8<=s.den)); if(r===me.r) return; me.r=r; if(!r&&me.en&&me.vi){ me.en=false; me.hai=true } else if(r&&me.hai) me.en=me.vi=true; if(me.lc||me.A!==null) thoiLap(); me.box.classList.toggle('rieng',r); chu(); veChu(); nut() };
  // từng câu, khi đã có chữ riêng. soCau: câu đang nói, hoặc câu vừa nói xong
  const soCau=t=>{ const L=me.s?.L||[]; let j=-1; for(let k=0;k<L.length&&L[k].a-.2<=t;k++) j=k; return j };
  const dau=k=>Math.max(0,me.s.L[k].a-.15), duoi=k=>{ const x=me.s.L[k], y=me.s.L[k+1]; return y?Math.min(x.b+.3,Math.max(x.b,y.a-.05)):x.b+.3 };
  const thoiLap=()=>{ me.lc=false; me.A=me.B=null }, thoiMot=()=>{ const m=me?.mot; if(m){ me.mot=null; m.ok(false) } };
  const denCau=k=>{ thoiMot(); k=clamp(k,0,me.s.L.length-1); if(me.lc){ me.A=dau(k); me.B=duoi(k) } toi(dau(k)); phat() };
  // phát đúng một câu rồi dừng, trả về true khi đã nói hết câu
  const motCau=k=>new Promise(ok=>{ if(!me?.r) return ok(false); thoiMot(); const m=me.mot={b:duoi(k),ok}; toi(dau(k)); phat(); setTimeout(()=>{ if(me?.mot===m) thoiMot() },(m.b-dau(k))*1500+7000) });
  // cả lời thoại: bấm nút là nghe từ câu đó, bấm từ là xem nghĩa. Mở ra thì video dính trên đầu màn hình
  const veLoi=()=>{ const o=$('.loit',me.box), L=me.s?.L||[]; o.hidden=!L.length; if(o.hidden){ me.nL=0; return } $('summary span',o).textContent=`Cả lời thoại: ${L.length} câu`; if(!o.open||me.nL===L.length) return; me.nL=L.length; $('.chinh',o).hidden=!me.s.xong; me.hk=-1; $('ol',o).innerHTML=L.map((x,k)=>`<li><button type="button" class="ib" data-c="${k}" aria-label="Nghe từ câu ${k+1}">${ico('play')}</button><div><p class="en" lang="en">${plainWords(x.t)}</p><p class="vi">${esc(x.vi)}</p>${x.n?`<p class="gi">${esc(x.n)}</p>`:''}</div></li>`).join('') };
  const sangCau=t=>{ const o=$('.loit',me.box); if(!o.open) return; const k=soCau(t); if(k===me.hk) return; const M=$$('li',o), c=M[me.hk]?.getBoundingClientRect(); me.hk=k; M.forEach((x,i)=>x.classList.toggle('on',i===k)); if(me.st===1&&M[k]&&(!c||c.bottom>0&&c.top<innerHeight)) M[k].scrollIntoView({block:'center',behavior:still?'auto':'smooth'}) }; // tự cuộn theo câu đang nói, trừ khi bạn đã kéo đi xem chỗ khác
  // gọi ngay trong lúc bấm thì iPhone mới cho video có tiếng chạy. Quá 2,5 giây chưa chạy mà cũng không báo bị chặn thì có thể đang là quảng cáo của YouTube: mở khung ra cho thấy
  const phat=()=>{ if(!me) return; me.muon=true; if(!me.live&&Date.now()-me.t0>5000) return mo(); lenh('playVideo'); if(me.st===1) return; che(true); clearTimeout(me.ho); me.ho=setTimeout(()=>{ if(me?.live) mo() },2500) };
  const toi=t=>{ if(!me) return; me.at=Math.max(0,t); me.tm=performance.now(); me.nk=Math.max(0,soCau(me.at)); lenh('seekTo',me.at,true); giay(); me.dong?.(me.at) };
  const bam=e=>{ const w=e.target.closest('.phude [data-pw],.loit [data-pw]'); if(w&&me){ pause(); return wordSheet(w.dataset.pw) } const c=e.target.closest('[data-c]'); if(c&&me) return denCau(+c.dataset.c); const y=e.target.closest('[data-y]')?.dataset.y; if(!y||!me) return;
    if(y==='khoa'){ pause(); return pdMo() } if(y==='pdlai') return phu.lai(me.s);
    if(/^c(tr|ll|sau)$/.test(y)) return denCau(soCau(nay())+(y==='ctr'?-1:y==='csau'?1:0)); if(y==='clap'){ if(me.lc) thoiLap(); else { me.lc=true; denCau(soCau(nay())) } return nut() } if(y==='nghi'){ me.ng=!me.ng; me.nk=Math.max(0,soCau(nay())); return nut() } if(y==='som'||y==='muon') return phu.dich(me.s,y==='som'?-.3:.3); if(y==='lamlai') return phu.lamLai(me.s); if(y==='noi'){ const k=Math.max(0,soCau(nay())), x=me.s.L[k]; pause(); return pdNoi(x,()=>motCau(k)) }
    thoiMot(); if(y==='phat') phat(); else if(y==='nut') me.st===1||me.st===3?lenh('pauseVideo'):phat(); else if(y==='lui') toi(me.at-5); else if(y==='cham'){ me.cham=!me.cham; lenh('setPlaybackRate',me.cham?.75:1); nut() } else if(y==='lap'){ const t=nay(); if(me.B!==null) me.A=me.B=null; else if(me.A===null) me.A=t; else if(t>me.A+1){ me.B=t; toi(me.A); phat() } nut() } else batChu(y) };
  const begin=()=>{ if(me.begun) return; me.begun=true; if(talking) hush(); me.on({play:true}) };
  // cc: chữ bật sẵn, '' là không chữ, 'en' chữ Anh, 'vi' chữ Việt, 'hai' cả hai (chữ của YouTube thì chỉ được chữ Việt). on nhận: play (bắt đầu chạy), got (thêm vài giây đã xem), end (hết video), err (chủ video không cho xem ngoài YouTube), chu (bạn vừa đổi chữ)
  function open(box,id,{title='',cc='',auto=false,on=()=>{}}={}){
    if(me?.box===box&&me.id===id&&me.f.isConnected){ // nghe thêm lượt nữa: giữ khung cũ, tua về đầu, đổi chữ
      const my=me; Object.assign(me,{on,got:0,told:0,begun:false,A:null,B:null,lc:false}); toi(0); doiChu(cc); if(!auto) return lenh('pauseVideo'); phat(); if(me.st===1) setTimeout(()=>{ if(me===my) begin() },0); return }
    close(); const f=document.createElement('iframe'), nhanh=auto&&!isIOS&&(navigator.userActivation?.hasBeenActive??true), q=new URLSearchParams({playsinline:1,rel:0,enablejsapi:1,controls:0,origin:location.origin,...(cc&&!phu.co(id)?{cc_load_policy:1,cc_lang_pref:'en'}:{}),...(nhanh?{autoplay:1}:{})});
    f.title=title||'Video YouTube'; f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; f.referrerPolicy='strict-origin-when-cross-origin'; f.src=`${HOST}/embed/${id}?${q}`;
    box.innerHTML=`<div class="man"><div class="phim yt yche ytai" style="--h:1;background-image:url(https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg)"><button type="button" class="phat" data-y="phat" aria-label="Phát video">${ico('play')}</button></div><p class="phude" hidden></p></div><div class="dk"><div class="cau3"><button type="button" class="btn soft sm" data-y="ctr">${ico('back')}<span>Câu trước</span></button><button type="button" class="btn soft sm" data-y="cll">${ico('redo')}<span>Nghe lại</span></button><button type="button" class="btn soft sm" data-y="csau"><span>Câu sau</span>${ico('next')}</button></div><div class="rapn"><button type="button" class="ib" data-y="nut" aria-label="Phát">${ico('play')}</button><input class="rapt" type="range" min="0" max="1" step="0.1" value="0" aria-label="Kéo tới chỗ khác"><span class="rapg"></span></div><div class="chips nutp"><button type="button" class="chip" data-y="en"><b class="kt" aria-hidden="true">EN</b><span>Chữ Anh</span></button><button type="button" class="chip" data-y="vi"><b class="kt" aria-hidden="true">VI</b><span>Chữ Việt</span></button><button type="button" class="chip" data-y="lui">${ico('lui')}<span>Lùi 5 giây</span></button><button type="button" class="chip" data-y="cham">${ico('slow')}<span>Chậm</span></button><button type="button" class="chip" data-y="lap">${ico('lap')}<span>Lặp một đoạn</span></button><button type="button" class="chip rg" data-y="clap">${ico('lap')}<span>Lặp câu này</span></button><button type="button" class="chip rg" data-y="nghi">${ico('pause')}<span>Dừng sau mỗi câu</span></button><button type="button" class="chip rg" data-y="noi">${ico('mic')}<span>Nói theo câu này</span></button></div></div><div class="pdn"></div><details class="loit" hidden><summary>${ico('list')}<span></span></summary><ol class="ll"></ol><div class="chinh" hidden><p class="tip">Chữ không khớp tiếng? Bấm vài lần cho tới khi khớp.</p><p class="mini"><button type="button" class="lk" data-y="som">Chữ sớm hơn</button><button type="button" class="lk" data-y="muon">Chữ muộn hơn</button><button type="button" class="lk" data-y="lamlai">Làm lại phụ đề</button></p></div></details>`; box.classList.remove('rieng');
    const p=$('.phim',box); p.prepend(f); me={box,id,p,f,on,en:cc==='en',vi:cc==='vi'||cc==='hai',hai:cc==='hai',s:null,r:false,dong:null,tin:'',ds:null,live:false,muon:nhanh,st:-1,at:0,tm:0,got:0,told:0,begun:false,cham:false,A:null,B:null,lc:false,ng:false,nk:0,truoc:0,mot:null,nL:0,hk:-1,keo:false,t0:Date.now()}; const my=me; let n=0; box.onclick=bam; nut(); my.boChu=phu.theo(id,title,s=>{ if(my!==me) return; const moi=!my.s; my.s=s; if(moi||my.r&&!s.L.length) chonChu(nay()); veTin(); veLoi() });
    const lt=$('.loit',box); lt.ontoggle=()=>{ if(my!==me) return; my.nL=0; veLoi(); p.parentElement.classList.toggle('dinh',lt.open) };
    const r=$('.rapt',box); r.oninput=()=>{ if(my===me){ my.keo=true; giay() } }; r.onchange=()=>{ my.keo=false; if(my===me) toi(+r.value) };
    me.tk=setInterval(()=>{ if(!my.f.isConnected) return me===my?close():clearInterval(my.tk); n++; if(!my.dur&&n<200&&n%3===1) send({event:'listening'}); // gõ cửa cho tới khi khung kể đủ về video
      if(!my.live&&n===60) mo(); // 6 giây khung không trả lời: để lộ khung ra cho bạn bấm thẳng vào
      if(my!==me) return; const t=nay(); if(Math.abs(t-my.truoc)>1.7) my.nk=Math.max(0,soCau(t)); my.truoc=t; if(my.mot){ if(my.st===1&&t>=my.mot.b){ const f=my.mot.ok; my.mot=null; lenh('pauseVideo'); f(true) } } else if(my.B!==null&&my.st===1&&(t>=my.B||t<my.A-1.5)) toi(my.A); else if(my.ng&&my.r&&my.st===1&&my.nk<my.s.L.length&&t>=duoi(my.nk)){ my.nk++; lenh('pauseVideo') }
      if(n%10===0&&my.dur&&(auto||my.begun)) phu.can(my.s,t,my.dur); chonChu(t); my.dong?.(t); sangCau(t) },100);
  }
  const state=s=>{ if(s===me.st) return; me.st=s; me.tm=performance.now(); nut(); if(s===1){ mo(); begin(); if(talking) hush() } if(s===0){ me.told=me.got; me.at=0; giay(); che(); me.on({got:me.got,end:true}) } if(s===2&&me.got>me.told){ me.told=me.got; me.on({got:me.got}) } };
  addEventListener('message',e=>{
    if(!me||e.origin!==HOST||e.source!==me.f.contentWindow) return; let d; try{ d=typeof e.data==='string'?JSON.parse(e.data):e.data }catch{ return } if(!d?.event) return;
    if(!me.live||d.event==='onReady'){ me.live=true; for(const x of ['onStateChange','onError','onApiChange','onAutoplayBlocked']) send({event:'command',func:'addEventListener',args:[x]}); if(me.muon&&me.st!==1) phat(); else if(me.p.classList.contains('yche')) che() }
    if(d.event==='onError') return me.on({err:+d.info||1}); if(d.event==='onStateChange') return state(+d.info);
    if(d.event==='onAutoplayBlocked'){ clearTimeout(me.ho); me.muon=false; return che() } // máy chưa cho tự phát: để nút phát của app cho bạn bấm
    const i=d.info; if(!i||typeof i!=='object') return; if(i.captions){ me.ds=(i.captions.tracklist||[]).map(x=>x.languageCode||'').filter(Boolean); clearTimeout(me.ct); me.ct=setTimeout(chu,60) }
    if(i.duration>0&&!me.dur){ me.dur=i.duration; const r=$('.rapt',me.box); if(r) r.max=i.duration; giay(); me.on({dur:i.duration,name:i.videoData?.title||''}); if(!me) return }
    if(typeof i.currentTime==='number'){ const x=i.currentTime-me.at; if(x>0&&x<3) me.got+=x; me.at=i.currentTime; me.tm=performance.now()-clamp(i.currentTimeLastUpdated_?Date.now()-i.currentTimeLastUpdated_*1000:0,0,1500); giay(); if(me.got-me.told>=5){ me.told=me.got; me.on({got:me.got}); if(!me) return } } // tua đi thì không tính
    if(typeof i.playerState==='number') state(i.playerState);
  });
  // khung không trả lời thì vẫn biết bạn vừa bấm vào nó: trang mất tiêu điểm vào đúng khung đó
  addEventListener('blur',()=>setTimeout(()=>{ if(me&&!me.live&&document.activeElement===me.f) begin() },0));
  const pause=()=>{ if(me?.st===1||me?.st===3) lenh('pauseVideo') }; hearBus('talk',()=>{ if(talking) pause() });
  return {co:OK,ok:v=>OK&&!!ytId(v),open,close,pause,on:()=>me?.st===1,live:()=>!!me?.live,luc:()=>me?.at||0,toi,chay:phat};
})();

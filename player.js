// Video YouTube chạy ngay trong trang, trong khung của app: ảnh và nút phát của app, không có nút đỏ, bấm một lần là phát.
// Chỉ làm được ở trang GitHub Pages. claude.ai không cho đặt khung của trang khác, còn file .html mở thẳng từ máy thì YouTube từ chối (lỗi 153): hai nơi đó vẫn mở bằng đường dẫn.
// Khung YouTube nằm riêng, không chạm được vào sổ học hay khoá của bạn. Trang chỉ nhắn qua lại với nó bằng postMessage: phát, dừng, tua, đổi phụ đề, đã xem bao nhiêu giây.
// Phụ đề là của YouTube: chữ Anh do chủ video gõ hoặc do máy của YouTube nghe ra, chữ Việt là bản YouTube dịch từ chữ Anh. YouTube chỉ hiện được một thứ tiếng mỗi lúc.
const ytId = v=>v?.yt||(v?.url||'').match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/)?.[1]||'';
const tube = (()=>{
  const OK=SOLO&&!FILE1&&/^https?:$/.test(location.protocol), HOST='https://www.youtube-nocookie.com'; let me=null;
  const send=o=>{ try{ me.f.contentWindow.postMessage(JSON.stringify({id:'mm',channel:'widget',...o}),HOST) }catch{} };
  const lenh=(func,...args)=>{ if(me) send({event:'command',func,args}) };
  const close=()=>{ if(!me) return; clearInterval(me.tk); clearTimeout(me.ho); clearTimeout(me.ct); me.box.onclick=null; me.p.replaceChildren(); me=null };
  // màn che: ảnh của video và nút phát của app, chỉ nằm đó khi video chưa chạy. Video chạy là cất đi, không bao giờ đè lên khung đang chạy
  const mo=()=>{ if(!me) return; clearTimeout(me.ho); me.p.classList.remove('yche','ytai') };
  const che=(tai=false)=>{ if(!me) return; me.p.classList.add('yche'); me.p.classList.toggle('ytai',tai) };
  const giay=()=>{ const r=$('.rapt',me.box), g=$('.rapg',me.box); if(!r) return; if(!me.keo) r.value=me.at; if(me.dur) g.textContent=`${mmss(me.keo?+r.value:me.at)} / ${mmss(me.dur)}` };
  const nut=()=>{ if(!me) return; const on=me.st===1||me.st===3; for(const b of $$('[data-y]',me.box)){ const y=b.dataset.y;
    if(y==='nut'&&b.dataset.on!==String(on)){ b.dataset.on=on; b.innerHTML=ico(on?'pause':'play'); b.setAttribute('aria-label',on?'Dừng':'Phát') }
    if(y==='cham') b.setAttribute('aria-pressed',me.cham); if(y==='en'||y==='vi') b.setAttribute('aria-pressed',me.cc===y);
    if(y==='lap'){ b.setAttribute('aria-pressed',me.B!==null); b.textContent=me.B!==null?'Thôi lặp':me.A!==null?'Bấm lần nữa ở cuối đoạn':'Lặp một đoạn' } } };
  // phụ đề: đợi khung báo có những chữ gì rồi mới bật, vì gọi sớm quá thì YouTube bỏ qua
  const chu=()=>{ if(!me?.ds) return; const co=l=>me.ds.find(x=>x.toLowerCase().startsWith(l)), en=co('en')||'en';
    lenh('setOption','captions','track',!me.cc?{}:me.cc==='en'?{languageCode:en}:co('vi')?{languageCode:co('vi')}:{languageCode:en,translationLanguage:{languageCode:'vi',languageName:'Vietnamese'}}) };
  const doiChu=x=>{ me.cc=x; if(!me.ds) lenh('loadModule','captions'); chu(); nut() };
  // gọi ngay trong lúc bấm thì iPhone mới cho video có tiếng chạy. Quá 2,5 giây chưa chạy mà cũng không báo bị chặn thì có thể đang là quảng cáo của YouTube: mở khung ra cho thấy
  const phat=()=>{ if(!me) return; me.muon=true; if(!me.live&&Date.now()-me.t0>5000) return mo(); lenh('playVideo'); if(me.st===1) return; che(true); clearTimeout(me.ho); me.ho=setTimeout(()=>{ if(me?.live) mo() },2500) };
  const toi=t=>{ if(!me) return; me.at=Math.max(0,t); lenh('seekTo',me.at,true); giay() };
  const bam=e=>{ const y=e.target.closest('[data-y]')?.dataset.y; if(!y||!me) return;
    if(y==='phat') phat(); else if(y==='nut') me.st===1||me.st===3?lenh('pauseVideo'):phat(); else if(y==='lui') toi(me.at-5); else if(y==='cham'){ me.cham=!me.cham; lenh('setPlaybackRate',me.cham?.75:1); nut() } else if(y==='lap'){ const t=me.at; if(me.B!==null) me.A=me.B=null; else if(me.A===null) me.A=t; else if(t>me.A+1){ me.B=t; toi(me.A); phat() } nut() } else doiChu(me.cc===y?'':y) };
  const begin=()=>{ if(me.begun) return; me.begun=true; if(talking) hush(); me.on({play:true}) };
  // cc: chữ bật sẵn, '' là không chữ, 'en' chữ Anh, 'vi' chữ Việt. on nhận: play (bắt đầu chạy), got (thêm vài giây đã xem), end (hết video), err (chủ video không cho xem ngoài YouTube)
  function open(box,id,{title='',cc='',auto=false,on=()=>{}}={}){
    if(me?.box===box&&me.id===id&&me.f.isConnected){ // nghe thêm lượt nữa: giữ khung cũ, tua về đầu, đổi chữ
      const my=me; Object.assign(me,{on,got:0,told:0,begun:false,A:null,B:null}); toi(0); doiChu(cc); if(!auto) return lenh('pauseVideo'); phat(); if(me.st===1) setTimeout(()=>{ if(me===my) begin() },0); return }
    close(); const f=document.createElement('iframe'), nhanh=auto&&!isIOS&&(navigator.userActivation?.hasBeenActive??true), q=new URLSearchParams({playsinline:1,rel:0,enablejsapi:1,controls:0,origin:location.origin,...(cc?{cc_load_policy:1,cc_lang_pref:'en'}:{}),...(nhanh?{autoplay:1}:{})});
    f.title=title||'Video YouTube'; f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; f.referrerPolicy='strict-origin-when-cross-origin'; f.src=`${HOST}/embed/${id}?${q}`;
    box.innerHTML=`<div class="phim yt yche ytai" style="--h:1;background-image:url(https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg)"><button type="button" class="phat" data-y="phat" aria-label="Phát video">${ico('play')}</button></div><div class="rapn"><button type="button" class="ib" data-y="nut" aria-label="Phát">${ico('play')}</button><input class="rapt" type="range" min="0" max="1" step="0.1" value="0" aria-label="Kéo tới chỗ khác"><span class="rapg"></span><div class="chips"><button type="button" class="chip" data-y="en">Chữ Anh</button><button type="button" class="chip" data-y="vi">Chữ Việt</button><button type="button" class="chip" data-y="lui">Lùi 5 giây</button><button type="button" class="chip" data-y="cham">Chậm</button><button type="button" class="chip" data-y="lap">Lặp một đoạn</button></div></div>`;
    const p=$('.phim',box); p.prepend(f); me={box,id,p,f,on,cc,ds:null,live:false,muon:nhanh,st:-1,at:0,got:0,told:0,begun:false,cham:false,A:null,B:null,keo:false,t0:Date.now()}; const my=me; let n=0; box.onclick=bam; nut();
    const r=$('.rapt',box); r.oninput=()=>{ if(my===me){ my.keo=true; giay() } }; r.onchange=()=>{ my.keo=false; if(my===me) toi(+r.value) };
    me.tk=setInterval(()=>{ if(!my.f.isConnected) return me===my?close():clearInterval(my.tk); if(!my.dur&&n++<80) send({event:'listening'}); // gõ cửa cho tới khi khung kể đủ về video
      if(!my.live&&n===24) mo(); // 6 giây khung không trả lời: để lộ khung ra cho bạn bấm thẳng vào
      if(my.B!==null&&my.st===1&&(my.at>=my.B||my.at<my.A-1.5)) toi(my.A) },250);
  }
  const state=s=>{ if(s===me.st) return; me.st=s; nut(); if(s===1){ mo(); begin(); if(talking) hush() } if(s===0){ me.told=me.got; me.at=0; giay(); che(); me.on({got:me.got,end:true}) } if(s===2&&me.got>me.told){ me.told=me.got; me.on({got:me.got}) } };
  addEventListener('message',e=>{
    if(!me||e.origin!==HOST||e.source!==me.f.contentWindow) return; let d; try{ d=typeof e.data==='string'?JSON.parse(e.data):e.data }catch{ return } if(!d?.event) return;
    if(!me.live||d.event==='onReady'){ me.live=true; for(const x of ['onStateChange','onError','onApiChange','onAutoplayBlocked']) send({event:'command',func:'addEventListener',args:[x]}); if(me.muon&&me.st!==1) phat(); else if(me.p.classList.contains('yche')) che() }
    if(d.event==='onError') return me.on({err:+d.info||1}); if(d.event==='onStateChange') return state(+d.info);
    if(d.event==='onAutoplayBlocked'){ clearTimeout(me.ho); me.muon=false; return che() } // máy chưa cho tự phát: để nút phát của app cho bạn bấm
    const i=d.info; if(!i||typeof i!=='object') return; if(i.captions){ me.ds=(i.captions.tracklist||[]).map(x=>x.languageCode||'').filter(Boolean); clearTimeout(me.ct); me.ct=setTimeout(chu,60) }
    if(i.duration>0&&!me.dur){ me.dur=i.duration; const r=$('.rapt',me.box); if(r) r.max=i.duration; giay(); me.on({dur:i.duration,name:i.videoData?.title||''}); if(!me) return }
    if(typeof i.currentTime==='number'){ const x=i.currentTime-me.at; if(x>0&&x<3) me.got+=x; me.at=i.currentTime; giay(); if(me.got-me.told>=5){ me.told=me.got; me.on({got:me.got}); if(!me) return } } // tua đi thì không tính
    if(typeof i.playerState==='number') state(i.playerState);
  });
  // khung không trả lời thì vẫn biết bạn vừa bấm vào nó: trang mất tiêu điểm vào đúng khung đó
  addEventListener('blur',()=>setTimeout(()=>{ if(me&&!me.live&&document.activeElement===me.f) begin() },0));
  const pause=()=>{ if(me?.st===1||me?.st===3) lenh('pauseVideo') }; hearBus('talk',()=>{ if(talking) pause() });
  return {ok:v=>OK&&!!ytId(v),open,close,pause,on:()=>me?.st===1,live:()=>!!me?.live,luc:()=>me?.at||0,toi,chay:phat};
})();

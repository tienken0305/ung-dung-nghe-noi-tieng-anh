// Video YouTube chạy ngay trong trang: bấm vào khung là chạy, không phải sang YouTube.
// Chỉ làm được ở trang GitHub Pages. claude.ai không cho đặt khung của trang khác, còn file .html mở thẳng từ máy thì YouTube từ chối (lỗi 153): hai nơi đó vẫn mở bằng đường dẫn.
// Khung YouTube nằm riêng, không chạm được vào sổ học hay khoá của bạn. Trang chỉ nhắn qua lại với nó bằng postMessage: đang chạy hay dừng, đã xem bao nhiêu giây.
const ytId = v=>v?.yt||(v?.url||'').match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/)?.[1]||'';
const tube = (()=>{
  const OK=SOLO&&!FILE1&&/^https?:$/.test(location.protocol), HOST='https://www.youtube-nocookie.com'; let me=null;
  const send=o=>{ try{ me.f.contentWindow.postMessage(JSON.stringify({id:'mm',channel:'widget',...o}),HOST) }catch{} };
  const close=()=>{ if(!me) return; clearInterval(me.tk); me.f.remove(); me=null };
  // cc: bật sẵn phụ đề tiếng Anh. on nhận: play (bắt đầu chạy), got (thêm vài giây đã xem), end (hết video), err (chủ video không cho xem ngoài YouTube)
  function open(box,id,{title='',cc=false,auto=false,on=()=>{}}={}){
    close(); const f=document.createElement('iframe'), q=new URLSearchParams({playsinline:1,rel:0,enablejsapi:1,origin:location.origin,...(cc?{cc_load_policy:1,cc_lang_pref:'en'}:{})});
    if(auto&&!isIOS&&(navigator.userActivation?.hasBeenActive??true)) q.set('autoplay',1); // iPhone chỉ cho video có tiếng chạy khi bấm đúng vào khung
    f.title=title||'Video YouTube'; f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; f.referrerPolicy='strict-origin-when-cross-origin'; f.src=`${HOST}/embed/${id}?${q}`;
    me={f,on,live:false,st:-1,at:0,got:0,told:0,begun:false}; box.style.backgroundImage=`url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`; box.replaceChildren(f); let n=0; const my=me;
    me.tk=setInterval(()=>{ if(!my.f.isConnected) return me===my?close():clearInterval(my.tk); if(!my.dur&&n++<60) send({event:'listening'}) },250); // gõ cửa cho tới khi khung kể đủ về video
  }
  const begin=()=>{ if(me.begun) return; me.begun=true; if(talking) hush(); me.on({play:true}) };
  const state=s=>{ if(s===me.st) return; me.st=s; if(s===1){ begin(); if(talking) hush() } if(s===0){ me.told=me.got; me.on({got:me.got,end:true}) } if(s===2&&me.got>me.told){ me.told=me.got; me.on({got:me.got}) } };
  addEventListener('message',e=>{
    if(!me||e.origin!==HOST||e.source!==me.f.contentWindow) return; let d; try{ d=typeof e.data==='string'?JSON.parse(e.data):e.data }catch{ return } if(!d?.event) return;
    if(!me.live||d.event==='onReady'){ me.live=true; for(const x of ['onStateChange','onError']) send({event:'command',func:'addEventListener',args:[x]}) }
    if(d.event==='onError') return me.on({err:+d.info||1}); if(d.event==='onStateChange') return state(+d.info);
    const i=d.info; if(!i||typeof i!=='object') return; if(i.duration>0&&!me.dur){ me.dur=i.duration; me.on({dur:i.duration,name:i.videoData?.title||''}) }
    if(typeof i.currentTime==='number'){ const x=i.currentTime-me.at; if(x>0&&x<3) me.got+=x; me.at=i.currentTime; if(me.got-me.told>=5){ me.told=me.got; me.on({got:me.got}) } } // tua đi thì không tính
    if(typeof i.playerState==='number') state(i.playerState);
  });
  // khung không trả lời thì vẫn biết bạn vừa bấm vào nó: trang mất tiêu điểm vào đúng khung đó
  addEventListener('blur',()=>setTimeout(()=>{ if(me&&!me.live&&document.activeElement===me.f) begin() },0));
  const pause=()=>{ if(me?.st===1) send({event:'command',func:'pauseVideo',args:[]}) }; hearBus('talk',()=>{ if(talking) pause() });
  // điều khiển khi luyện shadowing: tới giây t, đổi tốc độ, chạy tiếp; luc: đang ở giây bao nhiêu
  const lenh=(func,...args)=>{ if(me) send({event:'command',func,args}) };
  return {ok:v=>OK&&!!ytId(v),open,close,pause,on:()=>me?.st===1,live:()=>!!me?.live,luc:()=>me?.at||0,toi:t=>{ if(me){ me.at=t; lenh('seekTo',t,true) } },toc:r=>lenh('setPlaybackRate',r),chay:()=>lenh('playVideo')};
})();

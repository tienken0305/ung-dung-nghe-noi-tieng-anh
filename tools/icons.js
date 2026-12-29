// Vẽ lại các file trong icons/: mặt Bara trên nền trời xanh. node tools/icons.js (cần Playwright)
const fs=require('fs'), path=require('path'), {chromium}=require('playwright'); const R=path.join(__dirname,'..'), rd=f=>fs.readFileSync(path.join(R,f),'utf8');
// [tên file, cạnh, cỡ mặt]; vẽ hình khác thì đặt tên file khác, vì Safari nhớ hình theo tên; bản mask chừa mép rộng vì Android có thể cắt thành hình tròn
const OUT=[['bara-180',180,1],['bara-192',192,1],['bara-512',512,1],['bara-mask-512',512,.8]];
(async()=>{ const b=await chromium.launch(), p=await b.newPage({viewport:{width:600,height:600}});
  await p.setContent('<body style="margin:0"><div id="ic" style="overflow:hidden"></div></body>'); await p.addScriptTag({content:rd('ban.js')+';window.B={THU}'});
  for(const [name,size,k] of OUT){
    // mặt to kín khung, vai chạm mép dưới; viền trắng quanh mặt cho giống sticker trong app
    await p.evaluate(([size,k])=>{ const t=B.THU.bara, s='<path d="M36 199H164V240H36Z" fill="#a9693f"/>'+t.than+t.dau(''), d=document.getElementById('ic'), z=(k<1?1.02:.95)*k; d.style.width=d.style.height=size+'px';
      d.innerHTML=`<svg viewBox="0 0 200 200" width="${size}" height="${size}" style="display:block"><style>.v *{fill:#fff;stroke:#fff;stroke-width:13px;stroke-linejoin:round;stroke-linecap:round;opacity:1}</style><rect width="200" height="200" fill="${t.nen}"/><g transform="translate(100 ${k<1?104:107}) scale(${z}) translate(-100 -100)"><g class="v">${s.replace(/<g class="(?:mouth|chop)"[^>]*>.*?<\/g>/g,'')}</g>${s}</g></svg>` },[size,k]);
    await p.locator('#ic').screenshot({path:path.join(R,'icons',name+'.png')}) }
  await b.close() })();

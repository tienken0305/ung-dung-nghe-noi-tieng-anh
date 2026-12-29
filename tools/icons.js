// Vẽ lại các file trong icons/: cái miệng đang nói trong bong bóng trắng, nền xanh. node tools/icons.js (cần Playwright)
const fs=require('fs'), path=require('path'), {chromium}=require('playwright'); const R=path.join(__dirname,'..'), rd=f=>fs.readFileSync(path.join(R,f),'utf8');
// [tên file, cạnh, cỡ bong bóng]; bản maskable chừa mép rộng vì Android có thể cắt thành hình tròn
const OUT=[['apple-touch-icon',180,1],['icon-192',192,1],['icon-512',512,1],['icon-maskable-512',512,.8]];
(async()=>{ const b=await chromium.launch(), p=await b.newPage({viewport:{width:600,height:600}});
  await p.setContent('<div id="ic"></div>'); await p.addStyleTag({content:rd('style.css')+'body{padding:0!important}#ic{overflow:hidden}#ic svg{display:block;width:100%;height:100%}'}); await p.addScriptTag({content:'const IPA={}, talking=false;'+rd('mouth.js')+';window.M={mouthSVG,mouthNow}'});
  for(const [name,size,k] of OUT){
    await p.evaluate(([size,k])=>{ const pose={o:.62,s:1,w:.7}, d=document.getElementById('ic'), t=`translate(100 100) scale(${k}) translate(-100 -100)`; d.style.width=d.style.height=size+'px';
      d.innerHTML=`<svg viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#5b93ff"/><stop offset="1" stop-color="#2350c4"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><g transform="${t}"><path d="M54 33H146A30 30 0 0 1 176 63V117A30 30 0 0 1 146 147H106L72 176V147H54A30 30 0 0 1 24 117V63A30 30 0 0 1 54 33Z" fill="#173a9c" opacity=".28" transform="translate(0 5)"/><path d="M54 33H146A30 30 0 0 1 176 63V117A30 30 0 0 1 146 147H106L72 176V147H54A30 30 0 0 1 24 117V63A30 30 0 0 1 54 33Z" fill="#fff"/></g></svg>`;
      const g=d.querySelector('g'); g.insertAdjacentHTML('beforeend',M.mouthSVG('',pose).replace(/^<svg[^>]*>/,'<g class="mouth" transform="translate(28 31) scale(.36)">').replace(/<\/svg>$/,'</g>')); M.mouthNow(d.querySelector('.mouth'),pose) },[size,k]);
    await p.locator('#ic').screenshot({path:path.join(R,'icons',name+'.png')}) }
  await b.close() })();

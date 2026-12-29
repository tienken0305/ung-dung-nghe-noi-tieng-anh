// Vẽ lại các file trong icons/ từ chính cái miệng của app: node tools/icons.js (cần Playwright)
const fs=require('fs'), path=require('path'), {chromium}=require('playwright'); const R=path.join(__dirname,'..'), rd=f=>fs.readFileSync(path.join(R,f),'utf8');
// [tên file, cạnh, phần bề ngang cái miệng chiếm]; bản maskable chừa mép rộng vì Android có thể cắt thành hình tròn
const OUT=[['apple-touch-icon',180,.86],['icon-192',192,.86],['icon-512',512,.86],['icon-maskable-512',512,.66]];
(async()=>{ const b=await chromium.launch(), p=await b.newPage({viewport:{width:600,height:600},colorScheme:'light'});
  await p.setContent('<div id="ic"></div>'); await p.addStyleTag({content:rd('style.css')+'body{padding:0!important}#ic{background:var(--field);overflow:hidden}#ic svg{width:100%;height:100%}'}); await p.addScriptTag({content:'const IPA={}, talking=false;'+rd('mouth.js')+';window.M={mouthSVG,mouthNow}'});
  for(const [name,size,part] of OUT){
    await p.evaluate(([size,part])=>{ const pose={o:1,s:.5}, d=document.getElementById('ic'); d.style.width=d.style.height=size+'px'; d.innerHTML=M.mouthSVG('',pose,[0,0,0,1]); const v=d.firstChild; M.mouthNow(v,pose);
      const g=v.querySelector('.lip').getBBox(), w=g.width/part; v.setAttribute('viewBox',`${g.x+g.width/2-w/2} ${g.y+g.height/2-w/2} ${w} ${w}`) },[size,part]);
    await p.locator('#ic').screenshot({path:path.join(R,'icons',name+'.png')}) }
  await b.close() })();

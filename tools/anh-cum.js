// Cắt hình cho Kho cụm từ: mỗi cụm có cảnh phim được một hình đúng lúc người ta nói câu đó, để nhìn hình là nhớ cảnh.
// node tools/anh-cum.js        chỉ cắt hình còn thiếu, bỏ hình không cụm nào dùng nữa
// node tools/anh-cum.js het    cắt lại hết
// node tools/anh-cum.js "take off" "get on"    cắt lại mấy cụm này
// Hình nằm ở video/cum/<mã cụm>.webp. Cần ffmpeg, và Playwright như phần tests.
const {start,go}=require('../tests/run.js'), {execFile}=require('child_process'), fs=require('fs'), path=require('path');
const D=path.join(__dirname,'..','video'), R=path.join(D,'cum'), CUM=process.argv.slice(2), HET=CUM[0]==='het';
(async()=>{
  const S=await start({}), p=await S.mk({w:390,h:844}); await go(p,'');
  const L=await p.evaluate(()=>KHOA.filter(x=>x.p).map(x=>{ const c=canhKho(x); if(!c) return {w:x.w}; const y=c.y, t=x.h?(cauThat(c.k)[x.h].a+cauThat(c.k)[x.h].b)/2:y.w?y.a+y.w[c.at[0]]+.15:(y.a+y.b)/2; return {w:x.w,id:x.id.slice(2),k:c.k,t:x.h?t:Math.min(t,y.b-.1)} })); await S.stop();
  const hong=L.filter(x=>!x.id); if(hong.length) console.log('Không thấy cụm trong phim: '+hong.map(x=>x.w).join(', '));
  fs.mkdirSync(R,{recursive:true}); const can=new Set(L.map(x=>x.id+'.webp')); fs.readdirSync(R).filter(f=>f.endsWith('.webp')&&!can.has(f)).forEach(f=>{ console.log('bỏ',f); fs.unlinkSync(path.join(R,f)) });
  const Q=L.filter(x=>x.id&&(HET||CUM.includes(x.w)||!fs.existsSync(path.join(R,x.id+'.webp')))), chay=async()=>{ for(let x;x=Q.shift();) await new Promise((r,j)=>execFile('ffmpeg',['-v','error','-y','-ss',Math.max(0,x.t-.3).toFixed(2),'-t','0.7','-i',path.join(D,x.k+'.mp4'),'-vf','thumbnail=16,scale=400:-2','-frames:v','1','-c:v','libwebp','-quality','68',path.join(R,x.id+'.webp')],e=>e?j(new Error(x.w+': '+e.message)):r())) };
  const n=Q.length; await Promise.all([chay(),chay(),chay()]); const T=fs.readdirSync(R).map(f=>fs.statSync(path.join(R,f)).size); console.log(`cắt ${n} hình, cả thảy ${T.length} hình, ${Math.round(T.reduce((a,b)=>a+b,0)/1024)} KB`);
})();

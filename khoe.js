// Ảnh để khoe: vẽ phiếu cuối ngày thành một tấm ảnh dọc để lưu vào máy hoặc gửi bạn bè. Vẽ ngay trên máy, không gửi đi đâu.
const khoe = (()=>{
  const R=1080, C=1440, LE=56; // khung ảnh và lề hai bên
  const TEM='.vien *{fill:#fff;stroke:#fff;stroke-width:15px;stroke-linejoin:round;stroke-linecap:round;opacity:1}'; // viền sticker, như trong style.css
  const tai=src=>new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=()=>no(Error('anh')); i.src=src });
  const hinh=(svg,khung,w,h)=>tai('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace(/<svg[^>]*>/,`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${khung}"><style>${TEM}</style>`)));

  // số liệu của ngày: tựa hai dòng, ba con số, bảy ngày trong tuần
  function soLieu(){
    const d=today(), s=streakOf(DB.days), P=planOf(TODAY), n=P.filter(x=>isDone(x)).length, phut=Math.max(1,Math.round(dayMin(d))), mon=monday(TODAY), q=QUOTE[Math.abs(ddiff(YEAR0,TODAY))%QUOTE.length];
    const so=[[vnum(phut),'phút học']]; if(d.w>0) so.push([vnum(d.w),'từ nói ra']); if(s.now>1&&s.now!==s.n) so.push([vnum(s.now),'ngày liền']); if(so.length<3&&P.length) so.push([`${n}/${P.length}`,'việc xong']); if(so.length<3&&s.n) so.push([vnum(s.n),'quả cam']); // học đều từ đầu thì số ngày liền trùng với tựa, khỏi nói hai lần
    return {tua:okDay(d)?['Ngày học',`thứ ${vnum(s.n)}`]:['Hôm nay',`${phut} phút`],ngay:`${WD[dow(TODAY)]}, ${dvi(TODAY)}/${TODAY.slice(0,4)}`,so,q,tuan:WDS.map((w,i)=>{ const k=dadd(mon,i); return [w,okDay(DB.days[k]),k===TODAY] })};
  }

  async function ve(S){
    const cs=getComputedStyle(document.documentElement), m=k=>cs.getPropertyValue('--'+k).trim(), tay=m('tay'), than=m('body'), M=MUA[muaDang()];
    const chu=['Fluentia','Đỉnh nóc!',S.ngay,...S.tua,...S.so.flat(),...S.q,...S.tuan.map(x=>x[0])].join(' ');
    try{ await Promise.race([Promise.all([['800',tay],['800',than],['700',than],['600',than],['500',than]].map(([d,f])=>document.fonts.load(`${d} 60px ${f}`,chu))),wait(2500)]) }catch{}
    const [nen,ba,mat,lo]=await Promise.all([tai(canhPic(M.anh)).catch(()=>null),hinh(bara('mung'),'-20 -44 300 352',600,704),tai(canhPic('toi-mlem')).catch(()=>null),hinh(thuSVG('bara'),'0 0 200 200',92,92)]);
    const c=document.createElement('canvas'); c.width=R; c.height=C; const g=c.getContext('2d'); g.textBaseline='alphabetic'; g.lineJoin='round';
    const o=(x,y,w,h,r,mau)=>{ g.beginPath(); g.roundRect(x,y,w,h,r); g.fillStyle=mau; g.fill() };
    const co=(d,z,f)=>{ g.font=`${d} ${z}px ${f}` }, rong=t=>g.measureText(t).width;
    const vua=(t,w,d,z,f)=>{ co(d,z,f); while(z>20&&rong(t)>w) co(d,z-=2,f); return z }; // chữ dài thì nhỏ lại cho vừa chỗ
    const dong=(t,w)=>{ const L=['']; for(const x of t.split(' ')){ const y=L.at(-1); if(y&&rong(y+' '+x)>w) L.push(x); else L[L.length-1]=y?y+' '+x:x } return L };
    const vien=(t,x,y,day,mau)=>{ g.strokeStyle='#fff'; g.lineWidth=day; g.strokeText(t,x,y); g.fillStyle=mau; g.fillText(t,x,y) }; // chữ viết tay viền trắng

    // nền và ảnh thật ở nửa trên
    g.fillStyle=m('bg'); g.fillRect(0,0,R,C); const TREN=600, H=TREN+90; g.fillStyle=m('soft2'); g.fillRect(0,0,R,H);
    if(nen){ const [px,py,to]=muaDang()==='tet'?[0,1,1.08]:[...M.vt.split(' ').map(v=>parseFloat(v)/100),1], k=Math.max(R/nen.naturalWidth,H/nen.naturalHeight)*to, // ảnh hoa đào: né cành cây sẫm ở góc phải dưới
      w=nen.naturalWidth*k, h=nen.naturalHeight*k; g.save(); g.beginPath(); g.rect(0,0,R,H); g.clip(); g.drawImage(nen,(R-w)*px,(H-h)*py,w,h); g.restore() }
    o(0,TREN,R,C-TREN+100,86,m('bg'));

    // tên app
    g.fillStyle='#fff'; g.beginPath(); g.arc(LE+46,92,54,0,7); g.fill(); g.drawImage(lo,LE,46,92,92); co(800,58,tay); vien('Fluentia',LE+114,111,17,m('ink'));

    // câu của ngày trong bong bóng, Bara đứng bên phải
    const bw=470, bx=LE, by=176; let z=48, L, V; do{ co(700,z,than); L=dong(S.q[0],bw-84); co(500,Math.round(z*.68),than); V=dong(S.q[1],bw-84); z-=2 }while((L.length*z*1.28+V.length*z*.95)>300&&z>30); z+=2;
    const cao=L.length*z*1.26, bh=cao+V.length*z*.9+78; o(bx,by,bw,bh,50,'#fff'); g.beginPath(); g.moveTo(bx+bw-30,by+bh-96); g.lineTo(bx+bw+34,by+bh-34); g.lineTo(bx+bw-34,by+bh-46); g.closePath(); g.fillStyle='#fff'; g.fill();
    g.fillStyle=m('ink'); co(700,z,than); L.forEach((t,i)=>g.fillText(t,bx+42,by+34+z*.9+i*z*1.26)); g.fillStyle=m('ink2'); co(500,Math.round(z*.68),than); V.forEach((t,i)=>g.fillText(t,bx+42,by+34+cao+z*.72+i*z*.9));
    g.drawImage(ba,476,24,600,704);
    g.save(); g.translate(776,672); g.rotate(-7*Math.PI/180); g.textAlign='center'; co(800,86,tay); vien('Đỉnh nóc!',0,0,24,'#f0355b'); g.restore();

    // tựa viết tay
    g.fillStyle=m('ink2'); co(600,38,than); g.fillText(S.ngay,LE+4,TREN+84); g.fillStyle=m('ink'); const zt=Math.min(...S.tua.map(t=>vua(t,600,800,132,tay))); co(800,zt,tay); S.tua.forEach((t,i)=>g.fillText(t,LE,TREN+206+i*132));

    // ba con số
    const kc=26, tw=(R-2*LE-(S.so.length-1)*kc)/S.so.length, ty=TREN+402, th=190; S.so.forEach(([a,b],i)=>{ const x=LE+i*(tw+kc); o(x-5,ty-5,tw+10,th+20,47,m('line')); o(x,ty,tw,th,42,'#fff'); g.textAlign='center'; g.fillStyle=m('ink'); vua(a,tw-40,800,92,than); g.fillText(a,x+tw/2,ty+104); g.fillStyle=m('ink2'); vua(b,tw-30,600,35,than); g.fillText(b,x+tw/2,ty+156); g.textAlign='left' });

    // sticker của chủ app đứng trên ô số cuối, chỗ nền phẳng
    if(mat){ g.save(); g.translate(872,TREN+272); g.rotate(-5*Math.PI/180); g.drawImage(mat,-150,-150,300,300); g.restore() }

    // bảy ngày của tuần này
    const n=S.tuan.length, oo=92, gx=(R-2*LE-n*oo)/(n-1), wy=ty+th+44; S.tuan.forEach(([w,ok,nay],i)=>{ const x=LE+i*(oo+gx), mv=nay?m('pri'):ok?m('gold'):m('line'); o(x-5,wy-5,oo+10,oo+10,33,mv); o(x,wy,oo,oo,28,ok?m('gold'):'#fff'); if(ok){ g.strokeStyle='#4a2f00'; g.lineWidth=10; g.lineCap='round'; g.beginPath(); g.moveTo(x+28,wy+48); g.lineTo(x+42,wy+62); g.lineTo(x+66,wy+34); g.stroke() } g.textAlign='center'; g.fillStyle=nay?m('ink'):m('ink2'); co(nay?800:600,30,than); g.fillText(w,x+oo/2,wy+oo+42); g.textAlign='left' });
    return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('anh')),'image/jpeg',.93));
  }

  // mở tờ giấy có ảnh. Vẽ xong rồi mới hiện nút: iPhone chỉ mở bảng Chia sẻ khi có sẵn ảnh đúng lúc bấm
  let lan=0;
  async function mo(){
    const k=++lan, S=soLieu(), ten=`${S.tua.join(' ')}: ${S.so.map(x=>x.join(' ')).join(', ')}`, d=sheet(`<h2>Ảnh để khoe</h2><div class="khoe"><p role="status">Đang vẽ…</p></div><div class="khoen"></div>`), con=()=>k===lan&&d.open&&$('.khoe',d); let u='';
    try{
      const b=await ve(S); if(!con()) return; const f=new File([b],`fluentia-${TODAY}.jpg`,{type:'image/jpeg'}), gui=isPhone&&SOLO&&!!navigator.canShare?.({files:[f]}); u=URL.createObjectURL(b); d.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(u),60000),{once:true});
      const tha=()=>{ const a=document.createElement('a'); a.href=u; a.download=f.name; document.body.append(a); a.click(); a.remove() };
      $('.khoe',d).innerHTML=`<img src="${u}" alt="${esc(ten)}" width="${R}" height="${C}">`;
      $('.khoen',d).innerHTML=SOLO?`<div class="btns"><button type="button" class="btn big">${ico(gui?'up':'down')}<span>${gui?'Lưu hoặc gửi bạn bè':'Tải ảnh về máy'}</span></button></div>${gui&&isIOS?'<p class="tip">Bảng chia sẻ hiện ra: bấm Lưu hình ảnh để cất vào Ảnh, hoặc chọn Messenger, Zalo để gửi.</p>':''}`:'<p class="tip">Nhấn giữ vào ảnh rồi chọn Lưu. Trên máy tính thì bấm chuột phải.</p>';
      const n=$('.khoen button',d); if(n) n.onclick=async()=>{ if(!gui) return tha(); try{ await navigator.share({files:[f]}) }catch(e){ if(e?.name!=='AbortError') tha() } };
    }catch{ if(con()){ $('.khoe',d).innerHTML='<p>Máy chưa vẽ được ảnh. Bạn chụp màn hình phiếu này để khoe cũng đẹp.</p>' } }
  }
  return {mo,ve,soLieu};
})();

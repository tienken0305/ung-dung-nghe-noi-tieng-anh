// Suối cam của Bara: phần thưởng lớn dần theo ngày học. Mỗi ngày học một quả cam, đủ 30 quả thì đóng một thùng, tới mốc thì có bạn đến ngâm cùng.
// Số quả cam chính là số ngày đã học (okDay trong core.js), nên không phải lưu thêm gì và không bao giờ mất.
const HOISUOI = [['vit',2,'Vịt'],['fio',4,'Fio'],['en',7,'Én'],['mui',10,'Mùi'],['meo',14,'Mia'],['cho',21,'Sam'],['truc',30,'Ben'],['chuot',45,'Lucy'],['gau',60,'Ella'],['ho',80,'Alex'],['koala',100,'Grace'],['nhim',130,'Nora'],['canh',165,'Daniel'],['tho',200,'Dr. Lee'],['cu',250,'Ms. Carter']];
// chỗ ngồi theo thứ tự tới: [ngang, mặt nước, cỡ]. Ai tới trước ngồi gần hơn
const CHONGOI = [[322,268,.56],[78,268,.56],[134,212,.46],[268,212,.46],[32,216,.46],[370,216,.46],[200,166,.4],[84,172,.4],[318,172,.4],[142,164,.38],[260,164,.38],[46,138,.33],[354,138,.33],[114,132,.33],[288,132,.33]];
// 30 chỗ cho cam nổi, theo thứ tự thả
const CHOCAM = [[176,292],[232,296],[128,288],[276,284],[204,308],[92,300],[318,302],[150,308],[258,306],[56,288],[352,290],[20,302],[382,304],[136,240],[266,242],[300,288],[106,312],[180,274],[36,268],[372,262],[222,280],[340,312],[70,312],[284,312],[13,246],[387,240],[122,262],[280,262],[200,268],[242,266]];
const soCam = ()=>streakOf(DB.days).n, banToi = n=>HOISUOI.filter(b=>n>=b[1]), banKe = n=>HOISUOI.find(b=>b[1]>n), soThung = n=>n>0?Math.floor((n-1)/30):0;
const quaCam = (x,y,r,cls='')=>`<g transform="translate(${x} ${y}) scale(${(r/10).toFixed(2)})"><g class="qc ${cls}"><ellipse cy="8.500" rx="15" ry="4.500" fill="#c4edfd"/><circle r="10" fill="#ff9a26" stroke="#fff" stroke-width="5" paint-order="stroke"/><circle cx="-3.500" cy="-3.500" r="2.500" fill="#ffd596"/><path d="M0-8.500C1-15 7-17 12-15C11-9 6-6.500 0-8.500Z" fill="#39a845"/></g></g>`.replace(/\.500/g,'.5');
const quaSVG = (cls='fc')=>`<svg class="${cls}" viewBox="-20 -21 40 40" aria-hidden="true">${quaCam(0,2,13)}</svg>`;
const thungSVG = on=>`<svg class="thung ${on?'on':''}" viewBox="0 0 64 56" aria-hidden="true">${on?[[16,18],[32,15],[48,18],[24,23],[41,23]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9.5" fill="#ff9a26"/><circle cx="${x-3}" cy="${y-3}" r="2.4" fill="#ffd596"/>`).join('')+'<path d="M32 7C33 1 39 0 43 2C42 7 37 9 32 7Z" fill="#39a845"/>':''}<rect x="5" y="25" width="54" height="26" rx="5" class="go1"/><path d="M5 38H59" class="go2"/><path d="M15 25V51M49 25V51" class="go2"/></svg>`;
const DASUOI = (x,y,w,h,c)=>P_(`M${x-w} ${y}C${x-w*1.04} ${y-h*.8} ${x-w*.6} ${y-h} ${x-w*.05} ${y-h}C${x+w*.62} ${y-h} ${x+w*1.03} ${y-h*.72} ${x+w} ${y}Z`,c);
// một bạn ngâm tới cổ; phần dưới mặt nước được nước che đi
function ngamSuoi(id,[x,y,s],i,dau){
  const t=THU[id], w=84*s, n=v=>v.toFixed(1);
  return `<g class="nhun" style="--tre:${-(i*.73).toFixed(2)}s"><g transform="translate(${n(x-100*s)} ${n(y-168*s)}) scale(${s})">${vienTem(t.than+(dau||t.dau('')))}</g></g><path class="nuoc" d="M${n(x-w)} ${y}Q${x} ${n(y+13*s)} ${n(x+w)} ${y}V${n(y+46*s)}H${n(x-w)}Z"/><path class="gon" d="M${n(x-w)} ${y}Q${x} ${n(y+13*s)} ${n(x+w)} ${y}"/>`;
}
const CANHHOA = {tet:'#ff9dbb',xuan:'#ffb3cf',thu:'#f08a3c'};
// cả con suối. n: số ngày đã học, xong: hôm nay đã có cam chưa, gon: khung thấp cho trang chủ
function suoiSVG(n,xong,gon=false){
  const mu=MUA[muaDang()].doi, tuyet=muaDang()==='dong'||mu==='nam', A=banToi(n).map((b,i)=>({y:CHONGOI[i][1],h:ngamSuoi(b[0],CHONGOI[i],i+1)})), k=n?(n-1)%30+1:0, cam=CHOCAM.slice(0,k), cho=!xong&&CHOCAM[n%30];
  A.push({y:262,h:ngamSuoi('bara',[200,262,.74],0,dauBara('cuoi',mu))}); A.sort((a,b)=>a.y-b.y);
  const da=[[14,250,64,74,'#8e9cb5'],[120,246,56,50,'#a9b5c9'],[214,248,50,40,'#8e9cb5'],[318,246,60,54,'#a9b5c9'],[424,248,58,44,'#8e9cb5'],[526,246,62,60,'#a9b5c9'],[640,250,60,50,'#8e9cb5'],[752,250,70,82,'#a9b5c9']];
  const hoa=CANHHOA[mu]?[[60,150],[172,192],[298,196],[348,236],[24,190],[228,142],[100,236],[390,176]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="3.6" fill="${CANHHOA[mu]}" transform="rotate(${i*37%80-40} ${x} ${y})"/>`).join(''):'';
  return `<svg class="suoi" viewBox="${gon?'0 88 400 232':'0 40 400 280'}" aria-hidden="true"><g transform="scale(.5)">${vienTem(da.map(d=>DASUOI(...d)).join(''))}${tuyet?da.map(([x,y,w,h])=>P_(`M${x-w*.86} ${y-h*.62}C${x-w*.6} ${y-h} ${x-w*.2} ${y-h*1.02} ${x} ${y-h*1.02}C${x+w*.5} ${y-h*1.02} ${x+w*.8} ${y-h*.86} ${x+w*.92} ${y-h*.56}C${x+w*.6} ${y-h*.7} ${x+w*.4} ${y-h*.44} ${x+w*.1} ${y-h*.6}C${x-w*.2} ${y-h*.76} ${x-w*.5} ${y-h*.4} ${x-w*.86} ${y-h*.62}Z`,'#fff')).join(''):''}</g><path class="nuoc" d="M-10 116Q90 124 200 118T410 116V330H-10Z"/><path class="gon" d="M-10 116Q90 124 200 118T410 116"/>${hoa}${A.map(a=>a.h).join('')}${cam.map((p,i)=>[p,i]).sort((a,b)=>a[0][1]-b[0][1]).map(([p,i])=>quaCam(p[0],p[1],7.4+(p[1]-240)*.036,xong&&i===k-1?'moi':'')).join('')}${cho?`<g transform="translate(${cho[0]} ${cho[1]})"><circle class="chocam" r="${(8.4+(cho[1]-240)*.036).toFixed(1)}"/></g>`:''}<g class="khoi"><path d="M40 210C30 198 50 190 40 176M362 200C352 188 372 180 362 166M252 226C244 216 260 208 252 196"/></g></svg>`;
}
const cauKe = n=>{ const b=banKe(n); return b?`Còn ${b[1]-n} ngày học nữa là ${b[2]} tới.`:'Cả hội đã đông đủ.' };
const cauCam = (n,xong)=>xong?'Quả cam hôm nay đã ở trong suối.':n?'Học 10 phút là thả được quả cam hôm nay.':'Học 10 phút hôm nay là Bara có quả cam đầu tiên.';
// thẻ ở trang Hôm nay và Tiến bộ
const suoiCard = ()=>{ const n=soCam(), xong=okDay(today()), M=MUA[muaDang()]; return `<a class="card suoic" href="#suoi-cam"><span class="im">${anhRong(M.anh,M.vt)}${suoiSVG(n,xong,true)}<em>${n} quả cam</em></span><span class="in"><b>Suối cam của Bara</b><small><i>${n} quả cam. </i>${cauCam(n,xong)} ${cauKe(n)}</small></span></a>` };
// báo một lần trong ngày: vừa có thêm quả cam, và bạn nào vừa tới
function camMoi(){
  const n=soCam(); if(!okDay(today())||ls.get('cam','')===TODAY) return ''; ls.set('cam',TODAY); const b=HOISUOI.find(x=>x[1]===n), t=n>1&&(n-1)%30===0;
  return `<a class="mile camm" href="#suoi-cam">${b?thuSVG(b[0]):quaSVG()}<p><b>${b?`${b[2]} tới ngâm suối cùng Bara`:n===1?'Quả cam đầu tiên cho Bara':`Quả cam thứ ${n} cho Bara`}</b><br>${t?'Bara vừa đóng xong một thùng 30 quả. ':''}${cauKe(n)}</p></a>`;
}

VIEWS['suoi-cam']={open(root){
  const draw=()=>{ const n=soCam(), xong=okDay(today()), M=MUA[muaDang()], t=soThung(n), co=banToi(n).length, nx=nextStep(), k=n?(n-1)%30+1:0;
    root.innerHTML=`<header class="vh1 suoih"><div class="anh">${anhRong(M.anh,M.vt)}<div class="wide"><h1 class="vt">Suối cam của Bara</h1>${suoiSVG(n,xong)}</div></div>
      <div class="wide duoi"><p class="lead"><b>${cauCam(n,xong)}</b> ${cauKe(n)}</p>${!xong&&nx?`<a class="btn big" href="${stepText(nx).go}">${ico('play')}<span>${n?'Học lấy quả cam hôm nay':'Học lấy quả cam đầu tiên'}</span></a>`:''}
      <dl class="nums card"><div><dt>Quả cam</dt><dd>${n}</dd></div><div><dt>Thùng</dt><dd>${t}</dd></div><div><dt>Bạn tới</dt><dd>${co}/${HOISUOI.length}</dd></div></dl></div></header>
    <div class="wide sec"><section class="row1"><h2 class="sh">Hội ngâm suối</h2><ul class="hoisuoi">${HOISUOI.map(([id,m,ten])=>`<li class="${n>=m?'':'chuatoi'}">${thuSVG(id)}<b>${ten}</b><small>${n>=m?'đã tới':`ngày ${m}`}</small></li>`).join('')}</ul></section>
      <section class="row1"><h2 class="sh">Kho cam</h2><p class="shs">Đủ 30 quả là Bara đóng một thùng rồi thả tiếp mẻ mới. ${k&&k<30?`Mẻ này có ${k} quả, còn ${30-k} quả nữa.`:k?'Mẻ này đã đủ 30 quả.':''}</p><div class="kho1" role="img" aria-label="${t} thùng cam đã đóng">${Array.from({length:Math.max(12,Math.ceil(t/6)*6)},(_,i)=>thungSVG(i<t)).join('')}</div>
      <p class="tip">Mỗi ngày học từ 10 phút, hoặc xong hết bài thầy giao, là được một quả. Nghỉ ngày nào thì suối vẫn giữ nguyên, không mất quả nào.</p></section></div>`; };
  draw(); acts(root,{}); return {redraw:draw};
}};

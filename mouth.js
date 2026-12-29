// Cái miệng: vẽ bằng SVG, đổi hình theo tham số.
// o mở (0–1), w bẹt sang ngang, r chu tròn, t hai hàm răng khép, g lưỡi thò ra, u đầu lưỡi đưa lên, s cười, v răng trên chạm môi dưới
const REST = {o:0,w:.1,r:0,t:0,g:0,u:0,s:.3,v:0};
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const TW = [.6,.74,.9,1.2,1.2,.9,.74,.6], TWS = TW.reduce((a,b)=>a+b,0);

// Màu chuyển dùng chung cho mọi cái miệng và khuôn mặt, chèn một lần vào trang.
const GRADS = (()=>{
  const L=(id,s,o='x1="0" y1="0" x2="0" y2="1"')=>`<linearGradient id="${id}" ${o}>${s.map(([k,c,a=1])=>`<stop offset="${k}" stop-color="${c}"${a<1?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
  const R=(id,s,o='cx=".5" cy=".5" r=".5"')=>`<radialGradient id="${id}" ${o}>${s.map(([k,c,a=1])=>`<stop offset="${k}" stop-color="${c}"${a<1?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`;
  return L('gUp',[[0,'#fff',.2],[.4,'#fff',0],[1,'#4a0c1c',.4]])+L('gLo',[[0,'#4a0c1c',.34],[.3,'#4a0c1c',0],[.55,'#fff',.14],[1,'#4a0c1c',.26]])+L('gHole',[[0,'#1d070f'],[.55,'#4c1422'],[1,'#7a2836']])+L('gTooth',[[0,'#e9dfe0'],[.35,'#fffdfb'],[1,'#fff']])+L('gTooth2',[[0,'#efe8e6'],[1,'#d5c7c7']])+
    L('gSide',[[0,'#2a0a14',.62],[.2,'#2a0a14',0],[.8,'#2a0a14',0],[1,'#2a0a14',.62]],'x1="0" y1="0" x2="1" y2="0"')+R('gTong',[[0,'#f8a39f'],[.6,'#e9797d'],[1,'#c9525f']],'cx=".42" cy=".2" r=".9"')+R('gGl',[[0,'#fff',.85],[.5,'#fff',.35],[1,'#fff',0]])+R('gSh',[[0,'#a4513a',.5],[.6,'#a4513a',.2],[1,'#a4513a',0]])+R('gLi',[[0,'#fff',.6],[1,'#fff',0]])+
    R('gSkin',[[0,'#ffe6d3'],[.5,'#fbd0b0'],[1,'#eaa983']],'cx=".4" cy=".34" r=".78"');
})();
const gradsIn = ()=>{ if(!document.getElementById('grads')) document.body.insertAdjacentHTML('beforeend',`<svg id="grads" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${GRADS}</defs></svg>`) };

function mouthPaths(p,fat=1){ // fat: độ dày của môi, miệng trên khuôn mặt vẽ mỏng hơn
  const q={...REST,s:0,...p}, cx=200, cy=140, f=n=>n.toFixed(1), H=Math.max(q.o*116,q.t*27,q.g*36,q.v*15,q.t?0:q.r*24), kin=Math.min(1,Math.max(0,(H-4)/9))*(q.t?1:1-Math.min(1,Math.max(0,q.r-.7)*4)); // kin: 0 là không thấy răng
  const W=128+24*q.w+9*q.s-64*q.r-12*q.o, iw=Math.max(24,W-15-(q.t?5:20)*q.r), hu=1.6+H*.36, hl=1.6+H*.64;
  const tu=(31+9*q.r-6*q.w-4*q.s)*fat, tl=(42+9*q.r-8*q.w-4*q.s)*fat, yc=cy+3-17*q.s+H*.1, yT=cy-hu-tu, yB=cy+hl+tl, dip=(8+3*q.r)*fat;
  const x=k=>f(cx+W*k), up=k=>f(yc+(yT-yc)*k), lo=k=>f(yc+(yB-yc)*k);
  // viền ngoài: môi trên có nhân trung, khoé miệng thon dần chứ không gãy góc
  const top=`M${x(-1)} ${f(yc)}C${x(-.8)} ${up(.34)} ${x(-.5)} ${up(.98)} ${x(-.235)} ${up(1)}C${x(-.13)} ${up(1.01)} ${x(-.08)} ${f(yT+dip)} ${cx} ${f(yT+dip)}C${x(.08)} ${f(yT+dip)} ${x(.13)} ${up(1.01)} ${x(.235)} ${up(1)}C${x(.5)} ${up(.98)} ${x(.8)} ${up(.34)} ${x(1)} ${f(yc)}`;
  const bot=`C${x(.84)} ${lo(.62)} ${x(.52)} ${lo(1.02)} ${cx} ${lo(1.01)}C${x(-.52)} ${lo(1.02)} ${x(-.84)} ${lo(.62)} ${x(-1)} ${f(yc)}Z`;
  // mép trong
  const X=k=>f(cx+iw*k), yi=f(yc+.6), sag=H<10?(10-H)*.36:0, y1=f(cy-hu*1.13-sag*.3), y2=f(cy-hu*1.05-sag*.5), y3=f(cy-hu*.98+sag), z1=f(cy+hl*1.16+sag*.2), z2=f(cy+hl*1.05+sag*.6), z3=f(cy+hl*1.03+sag);
  const iR=`C${X(.7)} ${y1} ${X(.32)} ${y2} ${cx} ${y3}C${X(-.32)} ${y2} ${X(-.7)} ${y1} ${X(-1)} ${yi}`, iL=`C${X(-.7)} ${y1} ${X(-.32)} ${y2} ${cx} ${y3}C${X(.32)} ${y2} ${X(.7)} ${y1} ${X(1)} ${yi}`, iB=`C${X(.72)} ${z1} ${X(.36)} ${z2} ${cx} ${z3}C${X(-.36)} ${z2} ${X(-.72)} ${z1} ${X(-1)} ${yi}`, iBr=`C${X(-.72)} ${z1} ${X(-.36)} ${z2} ${cx} ${z3}C${X(.36)} ${z2} ${X(.72)} ${z1} ${X(1)} ${yi}`;
  const inn=`M${X(-1)} ${yi}${iL}${iB}Z`, ul=`${top}L${X(1)} ${yi}${iR}Z`, ll=`M${x(-1)} ${f(yc)}L${X(-1)} ${yi}${iBr}L${x(1)} ${f(yc)}${bot}`;
  // răng: một hàm liền, mép dưới lượn theo từng chiếc
  const th=19+9*Math.min(1,q.o*1.5)+4*q.t, ty=cy-hu*1.1-7, tw=Math.min(iw*1.02,118), arc=u=>-6*u*u;
  const hang=(y,h,dir,amp)=>{ let X0=cx-tw, d=`M${f(X0)} ${f(y+(dir>0?-14:14))}L${f(X0)} ${f(y+arc(-1)*dir+h*dir)}`, seams=''; TW.forEach((w,i)=>{ const a=X0+2*tw*TW.slice(0,i).reduce((m,n)=>m+n,0)/TWS, b=a+2*tw*w/TWS, ua=(a-cx)/tw, ub=(b-cx)/tw, ya=y+(h+arc(ua))*dir, yb=y+(h+arc(ub))*dir, e=(b-a)*.24; d+=`L${f(a)} ${f(ya-amp*dir)}C${f(a+1)} ${f(ya+amp*.6*dir)} ${f(a+e)} ${f(ya+amp*dir)} ${f((a+b)/2)} ${f((ya+yb)/2+amp*dir)}C${f(b-e)} ${f(yb+amp*dir)} ${f(b-1)} ${f(yb+amp*.6*dir)} ${f(b)} ${f(yb-amp*dir)}`; if(i) seams+=`M${f(a)} ${f(ya-amp*dir)}L${f(a+(cx-a)*.03)} ${f(ya-h*.62*dir)}` }); return [d+`L${f(cx+tw)} ${f(y+(dir>0?-14:14))}Z`,seams] };
  const [tu1,se1]=hang((q.v?ty+(cy+hl*.86-th-ty)*q.v:ty)-34*(1-kin),th,1,2.6), gap=ty+th+arc(0)+4, byo=cy+hl*1.03+3, by=byo+(gap+17-byo)*Math.max(q.t,q.g*.2), [tl1,se2]=hang(by+34*(1-kin),15,-1,2);
  // lưỡi: nằm yên, đưa đầu lên lợi, hoặc thò ra giữa hai hàm răng
  const base=cy+hl*1.3+8, tip=q.u>.05?ty+th*.66:cy+hl*(.42-.1*q.o)+4+9*q.t, tk=q.u>.05?.5:.72;
  const tg=`M${X(-tk)} ${f(base)}C${X(-tk*1.02)} ${f(tip+(base-tip)*.3)} ${X(-tk*.62)} ${f(tip)} ${X(-tk*.2)} ${f(tip)}Q${cx} ${f(tip+(q.u>.05?0:4))} ${X(tk*.2)} ${f(tip)}C${X(tk*.62)} ${f(tip)} ${X(tk*1.02)} ${f(tip+(base-tip)*.3)} ${X(tk)} ${f(base)}Z`;
  const tm=q.g>.05||q.u>.05?'M0 0':`M${cx} ${f(tip+9)}L${cx} ${f(base)}`;
  const ta=Math.min(iw*.5,60), g0=ty+th-7, g1=cy+hl*.98+20*q.g, tp=q.g>.05?`M${f(cx-ta)} ${f(g0)}L${f(cx+ta)} ${f(g0)}C${f(cx+ta*1.16)} ${f(g0+(g1-g0)*.62)} ${f(cx+ta*.72)} ${f(g1)} ${cx} ${f(g1)}C${f(cx-ta*.72)} ${f(g1)} ${f(cx-ta*1.16)} ${f(g0+(g1-g0)*.62)} ${f(cx-ta)} ${f(g0)}Z`:'M0 0';
  // vệt bóng trên môi: hai nét ở môi trên, một mảng ở môi dưới
  const ml=cy+hl+tl*.42, gl=`M${x(-.52)} ${f(ml-tl*.02)}C${x(-.4)} ${f(ml-tl*.2)} ${x(.05)} ${f(ml-tl*.13)} ${x(.2)} ${f(ml-tl*.07)}C${x(.1)} ${f(ml+tl*.17)} ${x(-.36)} ${f(ml+tl*.2)} ${x(-.52)} ${f(ml-tl*.02)}Z`;
  const bow=`M${x(-.44)} ${up(.7)}Q${x(-.3)} ${up(.88)} ${x(-.17)} ${up(.86)}M${x(.17)} ${up(.86)}Q${x(.27)} ${up(.87)} ${x(.36)} ${up(.78)}`;
  return {out:top+bot,ul,ll,inn,tu:tu1,tl:tl1,se:se1+se2,tg,tm,tp,gl,bow,yB,yT,W,q,cx,yc};
}
const MP=['ul','ll','inn','tu','tl','se','tg','tm','tp','gl','bow'];
// da: vẽ kèm phần mặt quanh miệng (mũi, nhân trung, cằm) để người học thấy đúng một khuôn miệng thật
function mouthSVG(cls='',p={},da=true){
  const id='m'+Math.random().toString(36).slice(2,8), m=mouthPaths(p), P=(c,x='')=>`<path class="${c}" ${x}d="${m[c.split(' ')[0]]}"/>`;
  const mat=da?`<rect class="da" width="400" height="300" fill="url(#gSkin)"/><g class="cam" transform="translate(0 ${(m.yB-200).toFixed(1)})"><ellipse cx="200" cy="216" rx="78" ry="17" fill="url(#gSh)"/><ellipse cx="190" cy="262" rx="74" ry="34" fill="url(#gLi)" opacity=".7"/></g><ellipse cx="200" cy="40" rx="74" ry="24" fill="url(#gSh)"/><path d="M142-6C132 18 146 34 164 31C176 40 188 43 200 43S224 40 236 31C254 34 268 18 258-6Z" fill="#f9c8a6"/><path d="M142-6C132 18 146 34 164 31C176 40 188 43 200 43S224 40 236 31C254 34 268 18 258-6" fill="none" stroke="#d58b66" stroke-width="3" stroke-linecap="round" opacity=".55"/><ellipse cx="190" cy="12" rx="26" ry="17" fill="url(#gLi)"/><path d="M165 27C170 17 182 18 186 29C180 33 171 32 165 27Z" fill="#a55a3e"/><path d="M235 27C230 17 218 18 214 29C220 33 229 32 235 27Z" fill="#a55a3e"/><path d="M193 52Q190 66 192 78M207 52Q210 66 208 78" fill="none" stroke="#d58b66" stroke-width="7" stroke-linecap="round" opacity=".15"/>`:'';
  return `<svg class="mouth ${da?'mat ':''}${cls}" viewBox="0 0 400 300" aria-hidden="true" data-m="${id}"><defs><clipPath id="${id}">${P('inn')}</clipPath></defs>${mat}${P('inn hole')}<g clip-path="url(#${id})">${P('tl','fill="url(#gTooth2)" ')}${P('tg','fill="url(#gTong)" ')}${P('tm')}${P('tu','fill="url(#gTooth)" ')}${P('se')}<path class="inn" fill="url(#gSide)" d="${m.inn}"/></g>${P('ll lip')}${P('ll','fill="url(#gLo)" ')}${P('ul lip')}${P('ul','fill="url(#gUp)" ')}${P('gl','fill="url(#gGl)" ')}${P('bow')}${P('tp','fill="url(#gTong)" ')}</svg>`;
}
// miệng trên khuôn mặt: ít nét hơn, vì vẽ rất nhỏ
function mouthPut(el,p){
  if(el.dataset.thu) return miengThu(el,p); // con vật (ban.js)
  const m=mouthPaths(p,el.localName==='g'?.62:1); for(const c of MP) for(const n of el.querySelectorAll('.'+c)) n.setAttribute('d',m[c]);
  el.querySelector('.cam')?.setAttribute('transform',`translate(0 ${(m.yB-200).toFixed(1)})`);
}
// bộ điều khiển: mỗi miệng trên trang có đích đến, một vòng lặp chung kéo dần về đích
const mouths=new Map(); let mraf=0;
function mouthTo(el,p,fast=.28){
  if(!el) return; const to={...REST,s:0,...p};
  const st=mouths.get(el)||{cur:{...REST,...(p||{})}}; st.to=to; st.k=still?1:fast; mouths.set(el,st);
  if(!mraf) mraf=requestAnimationFrame(mouthLoop);
}
function mouthLoop(){
  mraf=0; let run=false;
  for(const [el,st] of mouths){
    if(!el.isConnected){ mouths.delete(el); continue }
    let far=0; for(const k in st.to){ const d=st.to[k]-(st.cur[k]||0); st.cur[k]=Math.abs(d)<.004?st.to[k]:(st.cur[k]||0)+d*st.k; far=Math.max(far,Math.abs(st.to[k]-st.cur[k])) }
    mouthPut(el,st.cur); if(far>0) run=true;
  }
  if(run&&!mraf) mraf=requestAnimationFrame(mouthLoop);
}
const mouthNow=(el,p)=>{ mouths.set(el,{cur:{...REST,s:0,...p},to:{...REST,s:0,...p},k:1}); mouthPut(el,{...REST,s:0,...p}) };

// Hình miệng cho từng âm trong phiên âm
const SHAPE={
  p:{o:0},b:{o:0},m:{o:0},f:{o:.12,v:1,t:.2},v:{o:.12,v:1,t:.2},'θ':{o:.22,w:.15,g:1},'ð':{o:.22,w:.15,g:1},
  t:{o:.2,w:.2,u:1},d:{o:.2,w:.2,u:1},n:{o:.22,w:.15,u:1},l:{o:.3,w:.1,u:1},s:{o:.08,w:.45,t:1},z:{o:.08,w:.45,t:1},
  'ʃ':{o:.16,r:.75,t:1},'ʒ':{o:.16,r:.75,t:1},'tʃ':{o:.18,r:.7,t:1},'dʒ':{o:.18,r:.7,t:1},k:{o:.3},'ɡ':{o:.3},'ŋ':{o:.26},h:{o:.36},
  r:{o:.2,r:.6},w:{o:.1,r:1},j:{o:.14,w:.7},'iː':{o:.16,w:.95,t:.6},i:{o:.18,w:.7},'ɪ':{o:.24,w:.4},e:{o:.42,w:.4},'æ':{o:.74,w:.7},'ʌ':{o:.46},'ə':{o:.32},
  'ɑː':{o:1},'ɔː':{o:.76,r:.5},'ʊ':{o:.26,r:.6},'uː':{o:.14,r:1},'ɜː':{o:.3,r:.5},'eɪ':{o:.36,w:.55},'aɪ':{o:.7,w:.35},'aʊ':{o:.7,r:.3},'oʊ':{o:.4,r:.8},'ɔɪ':{o:.5,r:.6}
};
const PH=/tʃ|dʒ|iː|uː|ɑː|ɔː|ɜː|eɪ|aɪ|aʊ|oʊ|ɔɪ|./gu;
const phones=ipa=>(String(ipa||'').replace(/[ˈˌ.\s]/g,'').match(PH)||[]);
const VOW=new Set(['iː','i','ɪ','e','æ','ʌ','ə','ɑː','ɔː','ʊ','uː','ɜː','eɪ','aɪ','aʊ','oʊ','ɔɪ']);
const ipaOf=w=>{ const k=String(w).toLowerCase().replace(/[’]/g,"'").replace(/[^a-z']/g,''); return Object.hasOwn(IPA,k)?IPA[k]:'' };
// chuỗi hình miệng của một câu; từ lạ thì lấy tạm theo chữ cái
function shapesOf(text){
  const out=[]; for(const w of String(text).split(/\s+/)){ const p=phones(ipaOf(w)); if(p.length) out.push(...p); else for(const c of w.toLowerCase()) if(/[aeiou]/.test(c)) out.push('k',{a:'æ',e:'e',i:'ɪ',o:'oʊ',u:'ʌ'}[c]); out.push(' ') } return out;
}
let lipT=0;
function lipStop(p){ clearTimeout(lipT); lipT=0; document.querySelectorAll('[data-live] .mouth,.mouth[data-live]').forEach(e=>mouthTo(e,p||(e.dataset.thu?LIPS:REST))) }
const lipMs = text=>shapesOf(text).reduce((a,p)=>a+(p===' '?46:VOW.has(p)?108:70),0); // thời gian miệng cần để nhép hết câu ở tốc độ thường
function lipSync(text,rate=1,once=false){
  clearTimeout(lipT); const seq=shapesOf(text); let i=0; const els=()=>document.querySelectorAll('[data-live] .mouth,.mouth[data-live]');
  if(still){ els().forEach(e=>mouthTo(e,{o:.5})); return }
  const step=()=>{ if(i>=seq.length){ i=0; if(once||!talking) return lipStop() } const p=seq[i++], sh=SHAPE[p]||{o:.12}; els().forEach(e=>mouthTo(e,sh,.42)); lipT=setTimeout(step,(p===' '?46:VOW.has(p)?108:70)/rate) };
  step();
}

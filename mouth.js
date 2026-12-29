// Cái miệng: vẽ bằng SVG, đổi hình theo tham số.
// o mở (0–1), w bẹt sang ngang, r chu tròn, t hai hàm răng khép, g lưỡi thò ra, u đầu lưỡi đưa lên, s cười, v răng trên chạm môi dưới
const REST = {o:0,w:.1,r:0,t:0,g:0,u:0,s:.45,v:0};
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const TW = [.62,.72,.86,1,1.16,1.16,1,.86,.72,.62], TWS = TW.reduce((a,b)=>a+b,0);

function mouthPaths(p,fat=1){ // fat: độ dày của môi, miệng trên khuôn mặt vẽ mỏng hơn
  const q = {...REST,s:0,...p}, cx=200, cy=138, H=Math.max(q.o*124, q.t*38, q.g*34, q.v*14);
  const W=148+24*q.w+10*q.s-76*q.r, iw=Math.max(26,W-32-6*q.r), hu=3+H*.38, hl=3+H*.62;
  const tu=(33+8*q.r-4*q.w)*fat, tl=(45+9*q.r-6*q.w)*fat, yc=cy+4-20*q.s+H*.06, f=n=>n.toFixed(1);
  const X=k=>[f(cx-k),f(cx+k)], up=k=>f(cy-hu-tu*k), lo=k=>f(cy+hl+tl*k);
  const [a1,a2]=X(W),[b1,b2]=X(W*.72),[c1,c2]=X(W*.44),[d1,d2]=X(W*.2),[e1,e2]=X(W*.08);
  const top=`M${a1} ${f(yc)}C${b1} ${up(.42)} ${c1} ${up(1.06)} ${d1} ${up(1)}Q${e1} ${up(.98)} ${cx} ${up(.72)}Q${e2} ${up(.98)} ${d2} ${up(1)}C${c2} ${up(1.06)} ${b2} ${up(.42)} ${a2} ${f(yc)}`;
  const [g1,g2]=X(W*.78),[h1,h2]=X(W*.42);
  const out=top+`C${g2} ${lo(.62)} ${h2} ${lo(1.1)} ${cx} ${lo(1.08)}C${h1} ${lo(1.1)} ${g1} ${lo(.62)} ${a1} ${f(yc)}Z`;
  const [i1,i2]=X(iw),[j1,j2]=X(iw*.62),[k1,k2]=X(iw*.24),yi=f(yc+1);
  const iu=`M${i1} ${yi}C${j1} ${f(cy-hu*1.12)} ${k1} ${f(cy-hu*1.1)} ${cx} ${f(cy-hu*.9)}C${k2} ${f(cy-hu*1.1)} ${j2} ${f(cy-hu*1.12)} ${i2} ${yi}`;
  const inn=iu+`C${j2} ${f(cy+hl*1.16)} ${k2} ${f(cy+hl*1.1)} ${cx} ${f(cy+hl*1.1)}C${k1} ${f(cy+hl*1.1)} ${j1} ${f(cy+hl*1.16)} ${i1} ${yi}Z`;
  const ul=top+`L${i2} ${yi}`+`C${j2} ${f(cy-hu*1.12)} ${k2} ${f(cy-hu*1.1)} ${cx} ${f(cy-hu*.9)}C${k1} ${f(cy-hu*1.1)} ${j1} ${f(cy-hu*1.12)} ${i1} ${yi}Z`;
  const th=22+8*Math.min(1,q.o*1.6), ty=cy-hu*1.12-4, by0=cy+hl*1.12-15, by=by0+(ty+th-by0)*Math.max(q.t,0);
  const ty2=q.v? ty+(cy+hl*.9-th-ty)*q.v : ty;
  const tongueY=cy+hl*1.02, ry=hl*.5+6;
  const tg=q.g>.05?`M${f(cx-iw*.46)} ${f(cy+hl*1.3)}C${f(cx-iw*.5)} ${f(ty+th-6)} ${f(cx+iw*.5)} ${f(ty+th-6)} ${f(cx+iw*.46)} ${f(cy+hl*1.3)}Z`
    :q.u>.05?`M${f(cx-iw*.5)} ${f(cy+hl*1.4)}C${f(cx-iw*.46)} ${f(cy+hl*.3)} ${f(cx-iw*.2)} ${f(ty+th*.55)} ${cx} ${f(ty+th*.5)}C${f(cx+iw*.2)} ${f(ty+th*.55)} ${f(cx+iw*.46)} ${f(cy+hl*.3)} ${f(cx+iw*.5)} ${f(cy+hl*1.4)}Z`
    :`M${f(cx-iw*.64)} ${f(tongueY+ry)}C${f(cx-iw*.6)} ${f(tongueY-ry*1.1)} ${f(cx-iw*.12)} ${f(tongueY-ry*1.1)} ${cx} ${f(tongueY-ry*.72)}C${f(cx+iw*.12)} ${f(tongueY-ry*1.1)} ${f(cx+iw*.6)} ${f(tongueY-ry*1.1)} ${f(cx+iw*.64)} ${f(tongueY+ry)}Z`;
  const gl=`M${f(cx-W*.36)} ${lo(.42)}C${f(cx-W*.16)} ${lo(.62)} ${f(cx+W*.02)} ${lo(.62)} ${f(cx+W*.12)} ${lo(.52)}`;
  const bow=`M${f(cx-W*.3)} ${up(.66)}Q${f(cx-W*.2)} ${up(.78)} ${f(cx-W*.1)} ${up(.68)}`;
  const ta=iw*.36, y0=ty+th-3, y1=cy+hl*1.1+20*q.g, tp=q.g>.05?`M${f(cx-ta)} ${f(y0)}L${f(cx+ta)} ${f(y0)}C${f(cx+ta*1.12)} ${f(y1-3)} ${f(cx+ta*.6)} ${f(y1)} ${cx} ${f(y1)}C${f(cx-ta*.6)} ${f(y1)} ${f(cx-ta*1.12)} ${f(y1-3)} ${f(cx-ta)} ${f(y0)}Z`:'M0 0', tm=q.g>.05?`M${cx} ${f(y0+7)}L${cx} ${f(y1-11)}`:'M0 0';
  return {out,inn,ul,tg,tp,tm,gl,bow,ty:ty2,th,by,iw,cx,H,q};
}
function mouthSVG(cls='',p={},gold=[]){
  const id='m'+Math.random().toString(36).slice(2,8), m=mouthPaths(p);
  const teeth=(k)=>TW.map((_,i)=>`<rect class="${k}${k==='tu'&&gold[i]?' au':''}" rx="6"/>`).join('');
  const s=`<svg class="mouth ${cls}" viewBox="0 0 400 300" aria-hidden="true" data-m="${id}"><defs><clipPath id="${id}"><path class="inn" d="${m.inn}"/></clipPath></defs><path class="lip" d="${m.out}"/><path class="inn hole" d="${m.inn}"/><g clip-path="url(#${id})">${teeth('tl')}<path class="tg" d="${m.tg}"/>${teeth('tu')}</g><path class="ul" d="${m.ul}"/><path class="gl" d="${m.gl}"/><path class="gl b" d="${m.bow}"/><path class="tp" d="${m.tp}"/><path class="tm" d="${m.tm}"/></svg>`;
  return s;
}
function mouthPut(el,p){
  const m=mouthPaths(p,el.localName==='g'?.66:1), set=(c,d)=>el.querySelectorAll('.'+c).forEach(n=>n.setAttribute('d',d));
  set('lip',m.out); set('inn',m.inn); set('ul',m.ul); set('tg',m.tg); set('tp',m.tp); set('tm',m.tm); set('gl',m.gl); el.querySelector('.gl.b').setAttribute('d',m.bow);
  el.querySelector('.tg').classList.toggle('ra',m.q.g>.05);
  const put=(c,y,h)=>{let x=m.cx-m.iw*.98; el.querySelectorAll('.'+c).forEach((n,i)=>{const w=m.iw*1.96*TW[i]/TWS; n.setAttribute('x',(x+.8).toFixed(1)); n.setAttribute('width',(w-1.6).toFixed(1)); n.setAttribute('y',y.toFixed(1)); n.setAttribute('height',h); x+=w})};
  put('tu',m.ty,m.th); put('tl',m.by,m.H*.3+18);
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
function lipStop(p){ clearTimeout(lipT); lipT=0; document.querySelectorAll('[data-live] .mouth,.mouth[data-live]').forEach(e=>mouthTo(e,p||(e.closest('.fc')?{...REST,...LIPS}:{...REST}))) }
const lipMs = text=>shapesOf(text).reduce((a,p)=>a+(p===' '?46:VOW.has(p)?108:70),0); // thời gian miệng cần để nhép hết câu ở tốc độ thường
function lipSync(text,rate=1,once=false){
  clearTimeout(lipT); const seq=shapesOf(text); let i=0; const els=()=>document.querySelectorAll('[data-live] .mouth,.mouth[data-live]');
  if(still){ els().forEach(e=>mouthTo(e,{o:.5})); return }
  const step=()=>{ if(i>=seq.length){ i=0; if(once||!talking) return lipStop() } const p=seq[i++], sh=SHAPE[p]||{o:.12}; els().forEach(e=>mouthTo(e,sh,.42)); lipT=setTimeout(step,(p===' '?46:VOW.has(p)?108:70)/rate) };
  step();
}

// So giọng bạn với giọng diễn viên: chữ nào dài, chữ nào lướt, lên xuống giọng ở đâu, nhanh chậm ra sao, có ngắt giữa câu không.
// Tính ngay trên máy từ hai đoạn âm thanh, không gửi đi đâu và không cần mạng.
const nhip = (()=>{
  const SR=16000, H=160, N=512, MEL=22, CEP=12; // mỗi khung cách nhau 10 phần nghìn giây
  const kep=(v,a,b)=>Math.max(a,Math.min(b,v));
  // ---- mở một đoạn ghi âm thành dãy số, một kênh, 16 kHz ----
  async function pcm(src,SR=16000){
    const b=src instanceof ArrayBuffer?src:await (src instanceof Blob?src:await (await fetch(src)).blob()).arrayBuffer(), O=window.OfflineAudioContext||window.webkitOfflineAudioContext; let c; for(const r of [SR,48000]) try{ c=new O(1,1,r); break }catch{} // Safari cũ không mở được ở 16 kHz
    const a=await new Promise((ok,no)=>{ const p=c.decodeAudioData(b,ok,no); p?.then?.(ok,no) }), n=a.length, x=new Float32Array(n); for(let k=0;k<a.numberOfChannels;k++){ const d=a.getChannelData(k); for(let i=0;i<n;i++) x[i]+=d[i]/a.numberOfChannels }
    if(a.sampleRate===SR) return x; const q=a.sampleRate/SR, y=new Float32Array(Math.floor(n/q)); for(let i=0;i<y.length;i++){ let s=0, m=0; for(let j=Math.floor(i*q);j<(i+1)*q&&j<n;j++){ s+=x[j]; m++ } y[i]=m?s/m:0 } return y;
  }
  // ---- phổ: đủ để biết hai người đang ở cùng một chữ ----
  const HAN=new Float32Array(N).map((_,i)=>.5-.5*Math.cos(2*Math.PI*i/(N-1))), CO=new Float32Array(N/2).map((_,i)=>Math.cos(2*Math.PI*i/N)), SI=new Float32Array(N/2).map((_,i)=>-Math.sin(2*Math.PI*i/N));
  function fft(re,im){ for(let i=1,j=0;i<N;i++){ let b=N>>1; for(;j&b;b>>=1) j^=b; j^=b; if(i<j){ let t=re[i]; re[i]=re[j]; re[j]=t; t=im[i]; im[i]=im[j]; im[j]=t } }
    for(let l=2;l<=N;l<<=1){ const h=l>>1, s=N/l; for(let i=0;i<N;i+=l) for(let k=0;k<h;k++){ const c=CO[k*s], d=SI[k*s], a=i+k, b=a+h, r=re[b]*c-im[b]*d, m=re[b]*d+im[b]*c; re[b]=re[a]-r; im[b]=im[a]-m; re[a]+=r; im[a]+=m } } }
  const mel=f=>2595*Math.log10(1+f/700), hz=m=>700*(10**(m/2595)-1), MOC=Array.from({length:MEL+2},(_,i)=>hz(mel(120)+(mel(6500)-mel(120))*i/(MEL+1))*N/SR);
  const LOC=Array.from({length:MEL},(_,m)=>{ const w=[]; for(let k=Math.ceil(MOC[m]);k<MOC[m+2];k++) w.push([k,k<MOC[m+1]?(k-MOC[m])/(MOC[m+1]-MOC[m]):(MOC[m+2]-k)/(MOC[m+2]-MOC[m+1])]); return w });
  const DCT=Array.from({length:CEP},(_,c)=>Array.from({length:MEL},(_,m)=>Math.cos(Math.PI*(c+1)*(m+.5)/MEL)*Math.sqrt(2/MEL)));
  // ---- cao độ: đo chu kỳ lặp của sóng âm từng khung, rồi chọn đường liền nhất để khỏi nhảy quãng tám ----
  function caoDo(x,db,nen){
    const y=new Float32Array(x.length>>1), T=Math.floor(x.length/H), A=16, B=116, W=240, C=[]; for(let i=0;i<y.length;i++) y[i]=(x[2*i]+x[2*i+1])/2;
    for(let t=0;t<T;t++){ const L=[]; C.push(L); if(db[t]<nen) continue; const s=Math.max(0,Math.round(t*H/2-W/2)); if(s+W+B+1>=y.length) continue; const r=new Float32Array(B+2); let e0=1e-9; for(let i=0;i<W;i++) e0+=y[s+i]*y[s+i]; let e1=1e-9; for(let i=0;i<W;i++) e1+=y[s+A-1+i]*y[s+A-1+i];
      for(let l=A-1;l<=B+1;l++){ let c=0; for(let i=0;i<W;i++) c+=y[s+i]*y[s+l+i]; r[l]=c/Math.sqrt(e0*e1); e1+=y[s+l+W]*y[s+l+W]-y[s+l]*y[s+l] }
      for(let l=A;l<=B;l++) if(r[l]>.35&&r[l]>=r[l-1]&&r[l]>r[l+1]){ const d=(r[l-1]-r[l+1])/(2*(r[l-1]-2*r[l]+r[l+1])||1), f=8000/(l+Math.max(-.5,Math.min(.5,d))); L.push([Math.log2(f)*12,r[l]*(1-.12*l/B)]) } L.sort((p,q)=>q[1]-p[1]); L.length=Math.min(5,L.length) }
    // đường đi rẻ nhất: 0 là khung không có giọng
    const COST=(L,k)=>k?1-L[k-1][1]:(L.length&&L[0][1]>.5?.62:.4);
    const di=C=>{ let F=[0]; const back=[]; for(let t=0;t<T;t++){ const L=C[t], P=t?C[t-1]:[], G=[], K=[]; for(let k=0;k<=L.length;k++){ let m=1e9, w=0; for(let j=0;j<F.length;j++){ const g=F[j]+(!t?0:!k&&!j?0:!k||!j?.22:Math.min(1.4,Math.abs(L[k-1][0]-P[j-1][0])*.16)); if(g<m){ m=g; w=j } } G.push(m+COST(L,k)); K.push(w) } F=G; back.push(K) }
      const o=new Float32Array(T).fill(NaN); let k=F.indexOf(Math.min(...F)); for(let t=T-1;t>=0;t--){ if(k) o[t]=C[t][k-1][0]; k=back[t][k] } return o };
    // đi hai lượt: lượt đầu biết giọng người này cao chừng nào, lượt sau bỏ các chỗ lệch quá xa
    const g=q(di(C),.5), o=di(isNaN(g)?C:C.map(L=>L.filter(c=>c[0]>g-13&&c[0]<g+12)));
    // mẩu giọng dưới 4 khung thường là nhiễu
    for(let i=0;i<T;){ if(isNaN(o[i])){ i++; continue } let j=i; while(j<T&&!isNaN(o[j])) j++; if(j-i<4) o.fill(NaN,i,j); i=j } return o;
  }
  const q=(L,p)=>{ const a=Array.from(L).filter(v=>!isNaN(v)).sort((x,y)=>x-y); return a.length?a[Math.min(a.length-1,Math.floor(a.length*p))]:NaN };
  // ---- một đoạn tiếng thành các khung: độ to, cao độ, dáng phổ; bỏ khoảng lặng hai đầu ----
  function soi(x,cat=true){
    const T=Math.floor(x.length/H); if(T<12) return null; const db=new Float32Array(T), M=[], re=new Float32Array(N), im=new Float32Array(N);
    for(let t=0;t<T;t++){ let e=1e-10; const s=t*H+H/2-N/2; im.fill(0); let p=0; for(let i=0;i<N;i++){ const v=x[s+i]||0; re[i]=(v-.95*p)*HAN[i]; p=v; if(i>=N/2-H&&i<N/2+H) e+=v*v } db[t]=10*Math.log10(e/(2*H)); fft(re,im); M.push(LOC.map(w=>{ let a=1e-9; for(const [k,g] of w) a+=(re[k]*re[k]+im[k]*im[k])*g; return Math.log(a) })) }
    const hi=q(db,.95), lo=q(db,.08), nen=Math.max(hi-34,Math.min(lo+(hi-lo)*.3,hi-14)); let a=0, b=T; if(cat){ const to=t=>db[t]>nen&&db[t+1]>nen&&db[t+2]>nen; while(a<T-3&&!to(a)) a++; while(b>a+3&&!(db[b-1]>nen&&db[b-2]>nen&&db[b-3]>nen)) b--; a=Math.max(0,a-2); b=Math.min(T,b+3) } if(b-a<12) return null;
    const co=t=>db[t]>nen, C=M.map(m=>DCT.map(d=>d.reduce((s,v,i)=>s+v*m[i],0))), tb=Array(CEP).fill(0), lech=Array(CEP).fill(0); let n=0; for(let t=a;t<b;t++) if(co(t)){ n++; C[t].forEach((v,i)=>tb[i]+=v) } n=n||1; tb.forEach((v,i)=>tb[i]=v/n); for(let t=a;t<b;t++) if(co(t)) C[t].forEach((v,i)=>lech[i]+=(v-tb[i])**2);
    const Z=[], E=[], V=[]; for(let t=a;t<b;t++){ Z.push(C[t].map((v,i)=>kep((v-tb[i])/(Math.sqrt(lech[i]/n)||1),-3,3)*(co(t)?1:.2))); E.push(Math.max(-34,db[t]-hi)/34*2.2) }
    // mỗi khung: dáng phổ, dáng phổ đang đổi về đâu, và độ to
    Z.forEach((z,t)=>{ const u=Z[Math.max(0,t-2)], w=Z[Math.min(Z.length-1,t+2)]; const v=[...z,...w.map((x,i)=>(x-u[i])*.6),E[t]], d=Math.sqrt(v.reduce((s,x)=>s+x*x,0))||1; V.push(Float32Array.from(v,x=>x/d)) });
    // noi: có tiếng người hay chỉ có tiếng ồn. Người nói thì chênh to nhỏ từ 11 dB trở lên và có cao độ; tiếng ồn phòng chênh dưới 8, tiếng quạt thì đều đều
    const f=caoDo(x,db,nen).slice(a,b); return {a,n:b-a,V,db:db.slice(a,b),nen,hi,f,giua:q(f,.5),noi:hi>-56&&hi-lo>9&&f.filter(v=>!isNaN(v)).length>5};
  }
  // ---- kéo hai đoạn cho khớp nhau: khung nào của bạn ứng với khung nào của diễn viên ----
  function khop(P,Q){
    const n=P.n, m=Q.n, D=new Float32Array((n+1)*(m+1)).fill(1e9), W=m+1, B=new Uint8Array((n+1)*(m+1)), K=P.V[0].length; D[0]=0;
    for(let i=1;i<=n;i++){ const p=P.V[i-1]; for(let j=1;j<=m;j++){ const r=Q.V[j-1]; let d=1; for(let k=0;k<K;k++) d-=p[k]*r[k]; const x=D[(i-1)*W+j-1]+d*1.6, y=D[(i-1)*W+j]+d+.02, z=D[i*W+j-1]+d+.02, c=i*W+j; if(x<=y&&x<=z){ D[c]=x; B[c]=0 } else if(y<z){ D[c]=y; B[c]=1 } else { D[c]=z; B[c]=2 } } }
    const lo=new Int32Array(n).fill(m), hi=new Int32Array(n); let i=n, j=m, len=0, sum=0; while(i>0&&j>0){ lo[i-1]=Math.min(lo[i-1],j-1); hi[i-1]=Math.max(hi[i-1],j-1); len++; const b=B[i*W+j]; if(b===0){ i--; j-- } else if(b===1) i--; else j-- }
    return {lo,hi,cost:D[n*W+m]/len};
  }
  const tb=L=>L.length?L.reduce((a,b)=>a+b,0)/L.length:NaN;
  // ---- so. moc: giây bắt đầu của từng chữ trong tiếng diễn viên (đoạn dài dur giây), chu: các chữ ----
  function so(mau,toi,chu,moc,dur){
    const P=soi(mau), Q=soi(toi); if(!P) return null; if(!Q?.noi) return {im:true}; const {lo,hi,cost}=khop(P,Q), giua=i=>(lo[i]+hi[i])/2, at=s=>kep(Math.round(s*100)-P.a,0,P.n-1);
    const W=chu.map((w,k)=>{ const a=at(moc[k]), b=Math.max(a+1,k+1<chu.length?at(moc[k+1]):P.n-1), A=k?giua(a):0, B=k+1<chu.length?giua(b):Q.n-1; let lang=0, c=0; for(let j=Math.round(A);j<B;j++){ if(Q.db[j]<Q.nen) c++; else { if(c>=22) lang+=c; c=0 } } if(c>=22&&k+1<chu.length) lang+=c; let lm=0; c=0; for(let i=a;i<b;i++){ if(P.db[i]<P.nen) c++; else { if(c>=22) lm+=c; c=0 } } if(c>=22&&k+1<chu.length) lm+=c;
      const f=(X,x,y)=>{ const L=[]; for(let i=Math.round(x);i<=y&&i<X.n;i++) if(!isNaN(X.f[i])) L.push(X.f[i]-X.giua); return L }; return {w,a,b,A,B,m:Math.max(3,b-a-lm),t:Math.max(1,B-A-lang),lm,lt:lang,fm:f(P,a,b),ft:f(Q,A,B)} });
    const M=W.reduce((s,w)=>s+w.m,0), L=W.reduce((s,w)=>s+w.t,0); let khac=0; for(const w of W){ w.pm=w.m/M; w.pt=w.t/L; w.r=w.pt/w.pm; khac+=Math.abs(w.pm-w.pt)/2 }
    // cao độ của bạn, kéo về đúng chỗ của diễn viên để so từng khung
    const g=[]; for(let i=0;i<P.n;i++){ const S=[]; for(let j=lo[i];j<=hi[i];j++) if(!isNaN(Q.f[j])) S.push(Q.f[j]-Q.giua); g.push(tb(S)) } const min=o=>o.map((_,i)=>{ const S=o.slice(Math.max(0,i-3),i+4).filter(v=>!isNaN(v)); return isNaN(o[i])||S.length<2?NaN:tb(S) }), pm=min(Array.from(P.f,v=>v-P.giua)), pt=min(g);
    const C=pm.map((v,i)=>[v,pt[i]]).filter(c=>!isNaN(c[0])&&!isNaN(c[1])), mm=tb(C.map(c=>c[0])), mt=tb(C.map(c=>c[1])), sm=Math.sqrt(tb(C.map(c=>(c[0]-mm)**2))), st=Math.sqrt(tb(C.map(c=>(c[1]-mt)**2))), r=C.length>12&&sm>0&&st>0?tb(C.map(c=>(c[0]-mm)*(c[1]-mt)))/(sm*st):NaN;
    const toc=(L+W.reduce((s,w)=>s+w.lt,0))/(M+W.reduce((s,w)=>s+w.lm,0)), ngat=W.filter((w,k)=>w.lt>w.lm+18&&k+1<W.length).map(w=>w.w);
    // tiếng diễn viên có nhạc nền hay thì thào thì không đo được cao độ: khi đó chỉ xét nhịp
    let co=0, keu=0; for(let i=0;i<P.n;i++) if(P.db[i]>P.nen+6){ keu++; if(!isNaN(P.f[i])) co++ } const ro=co/keu>.42&&sm>.9;
    return {cost,khac,toc,ngat,W,r,sm,st,pm,pt,ro,n:P.n,dau:[P.a,Q.a],dai:[P.n,Q.n],tm:M,tt:L};
  }
  // ---- điểm và lời khuyên: nhiều nhất hai điều đáng sửa trước ----
  const LUOTNHE=new Set('a an the to of for at in on and or but as than from can could would should will is are was were am be been do does did have has had his her him them your you we it that'.split(' ')), tuT=w=>w.replace(/^[^\w']+|[^\w']+$/g,'');
  function cham(r){
    const rong=r.st/r.sm, W=r.W.map(w=>({...w,tu:tuT(w.w),nhe:LUOTNHE.has(tuT(w.w).toLowerCase()),cm:tb(w.fm),ct:tb(w.ft)})), O=[], ten=L=>L.map(w=>`“${w}”`).join(', ');
    const giong=r.ro&&!isNaN(r.r)?Math.round(kep((r.r+.2)/1.1,.01,1)**.7*kep(rong/.6,.25,1)*100):null, nhip=Math.round(kep(100-Math.max(0,r.khac-.05)*270-Math.min(30,r.ngat.length*12)-Math.min(30,Math.max(0,Math.abs(Math.log2(r.toc))-.45)*60),5,100));
    if(r.ngat.length) O.push([3+r.ngat.length,`Bạn ngắt sau chữ ${ten(r.ngat.slice(0,2).map(tuT))}. Người ta nói liền một hơi.`]);
    if(r.toc>1.35) O.push([Math.min(4.5,r.toc*2),`Bạn nói chậm hơn người ta ${r.toc.toFixed(1).replace('.',',')} lần. Nói theo vài lượt nữa cho miệng quen.`]); if(r.toc<.68) O.push([3,'Bạn nói nhanh hơn người ta. Chậm lại, giữ đủ từng chữ.']);
    if(giong!==null){ const C=W.filter(w=>w.fm.length>4&&w.ft.length>3), hi=[...C].sort((a,b)=>b.cm-a.cm), x=[...C].sort((a,b)=>Math.abs(b.cm-b.ct)-Math.abs(a.cm-a.ct))[0];
      if(rong<.45) O.push([5,`Giọng bạn còn đều đều.${hi.length>1?` Người ta lên cao ở “${hi[0].tu}”, xuống thấp ở “${hi.at(-1).tu}”.`:''}`]); else if(r.r<.4&&x&&Math.abs(x.cm-x.ct)>2) O.push([3.6,x.cm>x.ct?`Chữ “${x.tu}” người ta lên giọng cao hơn bạn.`:`Chữ “${x.tu}” người ta hạ giọng xuống, bạn đang lên.`]);
      const duoi=L=>{ const S=L.slice(-45).filter(v=>!isNaN(v)); return S.length<16?0:tb(S.slice(-6))-tb(S.slice(0,6)) }, dm=duoi(r.pm), dt=duoi(r.pt); if(Math.abs(dm)>2.5&&Math.abs(dt)>1.5&&dm*dt<0) O.push([3.2,dm>0?'Cuối câu người ta lên giọng, bạn đang xuống.':'Cuối câu người ta xuống giọng, bạn đang lên.']) }
    const nhanh=W.filter(w=>w.nhe&&w.r>1.75&&w.t>17), dai=W.filter(w=>!w.nhe&&w.r<.6&&w.m>28); if(nhanh.length) O.push([2.6,`Lướt nhanh hơn ở ${ten(nhanh.slice(0,2).map(w=>w.tu))}. Mấy chữ này người ta đọc rất nhẹ.`]); if(dai.length) O.push([2.4,`Kéo dài chữ “${dai[0].tu}” hơn, người ta nhấn ở đó.`]);
    const tong=giong===null?nhip:Math.round(nhip*.45+giong*.55), loi=O.sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1]); return {nhip,giong,tong,loi:loi.length?loi:[tong>=82?'Thử nói lại mà không nhìn chữ.':'Nghe hai giọng liền nhau để thấy chỗ khác, rồi thu lại.']};
  }
  // ---- ghép tiếng thành file wav để phát: hai giọng liền nhau, hoặc riêng một chữ ----
  const deu=(x,to=.09)=>{ let e=0, m=1e-6; for(const v of x){ e+=v*v; m=Math.max(m,Math.abs(v)) } const g=Math.min(to/(Math.sqrt(e/(x.length||1))||1),.97/m); return x.map(v=>v*g) };
  function wav(D,sr=SR){ const n=D.reduce((s,d)=>s+d.length,0), b=new DataView(new ArrayBuffer(44+n*2)), t=(o,s)=>[...s].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0))); t(0,'RIFF'); b.setUint32(4,36+n*2,true); t(8,'WAVEfmt '); b.setUint32(16,16,true); b.setUint16(20,1,true); b.setUint16(22,1,true); b.setUint32(24,sr,true); b.setUint32(28,sr*2,true); b.setUint16(32,2,true); b.setUint16(34,16,true); t(36,'data'); b.setUint32(40,n*2,true); let o=44; for(const d of D) for(let i=0;i<d.length;i++,o+=2) b.setInt16(o,kep(d[i],-1,1)*32767,true); return new Blob([b],{type:'audio/wav'}) }
  const khuc=(x,a,b)=>x.slice(Math.max(0,Math.round(a*H)),Math.round(b*H)), lang=s=>new Float32Array(Math.round(s*SR));
  // k: chữ thứ mấy; bỏ trống thì cả câu
  const hai=(mau,toi,r,k)=>{ const w=r.W[k], [p,q]=r.dau, v=w?6:0; return wav([deu(khuc(mau,p+(w?w.a:0)-v,p+(w?w.b:r.dai[0])+v)),lang(w?.3:.45),deu(khuc(toi,q+(w?w.A:0)-v,q+(w?w.B:r.dai[1])+v))]) };
  // ---- hình: hai đường lên xuống giọng trên cùng một câu. rong: bề ngang khung, tính bằng điểm ảnh ----
  function ve(r,rong){
    const n=r.W.length, X=Math.max(rong,n*34), x0=6, k=(X-12)/r.n, V=[...r.pm,...r.pt].filter(v=>!isNaN(v)), lo=Math.max(-11,Math.min(...V,-3)), hi=Math.min(13,Math.max(...V,3)), y=v=>14+(hi-kep(v,lo,hi))/(hi-lo)*112;
    const duong=M=>{ const L=Float32Array.from(M); for(let i=0;i<L.length;){ if(isNaN(L[i])){ i++; continue } let j=i; while(j<L.length&&!isNaN(L[j])) j++; if(j-i<6) L.fill(NaN,i,j); i=j } let d='', nghi=99; L.forEach((v,i)=>{ if(isNaN(v)){ nghi++; return } d+=`${nghi>7?'M':'L'}${(x0+i*k).toFixed(1)} ${y(v).toFixed(1)}`; nghi=0 }); return d };
    // chữ nào chạm chữ trước thì xuống hàng dưới
    const het=[0,0]; const chu=r.W.map((w,i)=>{ const t=tuT(w.w)||w.w, l=t.length*7.7+6, m=x0+(w.a+w.b)/2*k, c=kep(m,l/2+1,X-l/2-1), h=c-l/2>=het[0]?0:c-l/2>=het[1]?1:het[0]<=het[1]?0:1; het[h]=c+l/2; return `<g class="ct" data-act="tu" data-k="${i}" role="button" tabindex="0" aria-label="Nghe hai giọng đọc chữ ${esc(t)}"><rect x="${(x0+w.a*k).toFixed(1)}" y="0" width="${Math.max(8,(w.b-w.a)*k).toFixed(1)}" height="186" rx="8"/><text x="${c.toFixed(1)}" y="${h?176:154}">${esc(t)}</text></g>` }).join('');
    return `<div class="nhv"><svg width="${X.toFixed(0)}" height="186" viewBox="0 0 ${X.toFixed(0)} 186" role="group" aria-label="Đường lên xuống giọng của người ta và của bạn"><line x1="${x0}" x2="${X-6}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}"/>${chu}<path class="nm" d="${duong(r.pm)}"/><path class="nt" d="${duong(r.pt)}"/></svg></div>`;
  }
  return {pcm,so,cham,wav,hai,ve,deu,soi};
})();

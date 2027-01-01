// Tai nghe chạy ngay trong máy: đổi tiếng bạn nói thành chữ và chấm từng chữ, không gửi tiếng đi đâu.
// Mô hình: NVIDIA NeMo stt_en_conformer_ctc_small (CC BY 4.0), đã rút gọn (tools/may-nghe). Chạy bằng onnxruntime-web (MIT).
// Chạy trong một luồng riêng để màn hình không khựng. Nhận {id, x tiếng 16 kHz, ref câu mẫu, tu giây bắt đầu đọc chữ, kem các câu dễ lẫn với câu mẫu}, trả {id, text, W từng chữ, K độ khớp của câu mẫu rồi của từng câu dễ lẫn, neo}.
const CHO=1024; // ký hiệu "không có gì" của mô hình
let CHU=[], MA=new Map(), may=null;
// ---- phổ, đúng cách mô hình đã được dạy: 80 dải, cửa sổ 25 ms, bước 10 ms ----
const N=512, H=160, DAI=80, HAN=new Float64Array(N); for(let i=0;i<400;i++) HAN[i+56]=.5-.5*Math.cos(2*Math.PI*i/399);
const CO=new Float64Array(N/2).map((_,i)=>Math.cos(2*Math.PI*i/N)), SI=new Float64Array(N/2).map((_,i)=>-Math.sin(2*Math.PI*i/N));
function fft(re,im){ for(let i=1,j=0;i<N;i++){ let b=N>>1; for(;j&b;b>>=1) j^=b; j^=b; if(i<j){ let t=re[i]; re[i]=re[j]; re[j]=t; t=im[i]; im[i]=im[j]; im[j]=t } }
  for(let l=2;l<=N;l<<=1){ const h=l>>1, s=N/l; for(let i=0;i<N;i+=l) for(let k=0;k<h;k++){ const c=CO[k*s], d=SI[k*s], a=i+k, b=a+h, r=re[b]*c-im[b]*d, m=re[b]*d+im[b]*c; re[b]=re[a]-r; im[b]=im[a]-m; re[a]+=r; im[a]+=m } } }
const mel=f=>f<1000?f*3/200:15+Math.log(f/1000)/(Math.log(6.4)/27), hz=m=>m<15?m*200/3:1000*Math.exp((m-15)*Math.log(6.4)/27);
const LOC=(()=>{ const P=Array.from({length:DAI+2},(_,i)=>hz(mel(8000)*i/(DAI+1))), L=[]; for(let i=0;i<DAI;i++){ const [a,b,c]=[P[i],P[i+1],P[i+2]], w=[]; for(let k=0;k<=N/2;k++){ const f=k*16000/N, v=Math.min((f-a)/(b-a),(c-f)/(c-b)); if(v>0) w.push([k,v*2/(c-a)]) } L.push(w) } return L })();
function pho(x){ const n=x.length, T=Math.floor(n/H)+1, F=new Float32Array(DAI*T), re=new Float64Array(N), im=new Float64Array(N), y=new Float64Array(n); y[0]=x[0]||0; for(let i=1;i<n;i++) y[i]=x[i]-.97*x[i-1];
  for(let t=0;t<T;t++){ im.fill(0); const s=t*H-N/2; for(let i=0;i<N;i++){ const j=s+i; re[i]=(j>=0&&j<n?y[j]:0)*HAN[i] } fft(re,im); for(let d=0;d<DAI;d++){ let a=0; for(const [k,w] of LOC[d]) a+=(re[k]*re[k]+im[k]*im[k])*w; F[d*T+t]=Math.log(a+5.960464477539063e-8) } }
  for(let d=0;d<DAI;d++){ let m=0, s=0; for(let t=0;t<T;t++) m+=F[d*T+t]; m/=T; for(let t=0;t<T;t++) s+=(F[d*T+t]-m)**2; s=Math.sqrt(s/Math.max(1,T-1))+1e-5; for(let t=0;t<T;t++) F[d*T+t]=(F[d*T+t]-m)/s } return [F,T] }
// ---- chữ thành các mẩu của mô hình: cách cắt có tổng điểm cao nhất, mẩu đứng càng trên trong bảng thì càng hay gặp ----
function mau(w){ const x='▁'+w, n=x.length, D=[0], L=[null]; for(let j=1;j<=n;j++){ D[j]=1e9; for(let i=Math.max(0,j-16);i<j;i++){ const m=MA.get(x.slice(i,j)); if(m===undefined||D[i]>1e8) continue; const c=D[i]+2.5+.9*Math.log(m+1); if(c<D[j]){ D[j]=c; L[j]=[i,m] } } } if(D[n]>1e8) return []; const O=[]; for(let j=n;j>0;j=L[j][0]) O.unshift(L[j][1]); return O }
// ---- chữ nghe được: mỗi khung lấy mẩu chắc nhất ----
function doc(P,T,t0=0){ let cu=-1, s=''; for(let t=t0;t<T;t++){ let b=0, v=-1e9; for(let k=0;k<=CHO;k++) if(P[t*1025+k]>v){ v=P[t*1025+k]; b=k } if(b!==cu&&b!==CHO) s+=CHU[b]; cu=b } return s.replace(/▁/g,' ').trim() }
// ---- ép câu mẫu lên tiếng vừa nói: mỗi chữ nằm từ khung nào tới khung nào, và kém bao nhiêu so với cách nghe tự do ----
// Giữa hai chữ được phép có tiếng thừa (à, ừm, nói lắp), mỗi khung thừa bị trừ một chút
const THUA=.7;
function ep(P,T,W,neo){
  const L=W.flat(), n=L.length, S=2*n+1, hay=new Float32Array(T); for(let t=0;t<T;t++){ let v=-1e9; for(let k=0;k<=CHO;k++) if(P[t*1025+k]>v) v=P[t*1025+k]; hay[t]=v } if(!n||T<n) return Object.assign(W.map(()=>({s:-99,a:0,b:0})),{tong:-999});
  const dau=new Set([0]), chu=[]; { let k=0; for(const w of W){ k+=w.length; dau.add(k) } W.forEach((w,i)=>w.forEach(()=>chu.push(i))) }
  const ra=(t,s)=>s&1?P[t*1025+L[s>>1]]:dau.has(s>>1)?Math.max(P[t*1025+CHO],hay[t]-THUA):P[t*1025+CHO];
  let v=new Float32Array(S).fill(-1e9), u; const lui=new Uint8Array(T*S); v[0]=ra(0,0); v[1]=ra(0,1);
  for(let t=1;t<T;t++){ u=new Float32Array(S).fill(-1e9); for(let s=Math.max(0,S-2*(T-t)-1);s<Math.min(S,2*t+2);s++){ let b=v[s], k=0; if(s&&v[s-1]>b){ b=v[s-1]; k=1 } if(s&1&&s>2&&L[s>>1]!==L[(s>>1)-1]&&v[s-2]>b){ b=v[s-2]; k=2 } if(b>-1e8){ u[s]=b+ra(t,s); lui[t*S+s]=k } } v=u }
  let s=v[S-1]>=v[S-2]?S-1:S-2; const O=W.map(()=>({s:0,a:-1,b:-1})), di=new Int32Array(T); for(let t=T-1;t>=0;t--){ di[t]=s; s-=lui[t*S+s] }
  for(let t=0;t<T;t++) if(di[t]&1){ const o=O[chu[di[t]>>1]]; if(o.a<0) o.a=t; o.b=t } O.tong=0; for(let t=0;t<T;t++) O.tong+=ra(t,di[t])-hay[t]; for(const o of O) for(let t=o.a;t<=o.b;t++) o.s+=ra(t,di[t])-hay[t]; if(neo) for(let j=0;j<n;j++) neo.push(di.indexOf(2*j+1)); return O }
// ---- nhận việc ----
let SAN=null;
async function mo({wasm,may:m,chu}){ const u=URL.createObjectURL(new Blob([wasm],{type:'application/wasm'})), t=performance.now(); ort.env.logLevel='error'; ort.env.wasm.numThreads=1; ort.env.wasm.wasmPaths={'ort-wasm-simd.wasm':u};
  CHU=chu.trim().split('\n').map(l=>l.replace(/ \d+$/,'')); MA=new Map(CHU.slice(0,CHO).map((x,i)=>[x,i])); may=await ort.InferenceSession.create(m,{executionProviders:['wasm'],logSeverityLevel:3}); URL.revokeObjectURL(u); await tinh(new Float32Array(8000)); return performance.now()-t }
async function tinh(x){ const [F,T]=pho(x), r=(await may.run({audio_signal:new ort.Tensor('float32',F,[1,DAI,T]),length:new ort.Tensor('int64',BigInt64Array.from([BigInt(T)]),[1])})).logprobs; return [r.data,r.dims[1]] }
// đoạn dài thì cắt ở chỗ im nhất cho mỗi khúc dưới 18 giây
function khuc(x){ const M=288000, O=[]; let a=0; while(x.length-a>M){ let b=a+M, nho=1e9; for(let i=a+M/2;i+3200<a+M;i+=1600){ let e=0; for(let k=0;k<3200;k++) e+=x[i+k]*x[i+k]; if(e<nho){ nho=e; b=i+1600 } } O.push(x.subarray(a,b)); a=b } O.push(x.subarray(a)); return O }
// ref: các chữ của câu mẫu, viết đúng kiểu mô hình biết đọc. Trả từng chữ: s kém bao nhiêu cho mỗi mẩu (0 là khớp hẳn), a b giây; neo: giây của từng mẩu
async function nghe({x,ref,tu=0,kem}){ const t=performance.now(); let text='', W=null, neo=null, D=null; const K=khuc(x); for(const k of K){ const [P,T]=await tinh(k); text+=' '+doc(P,T,K.length===1?Math.floor(tu/.04):0); if(ref&&K.length===1){ const M=ref.map(w=>w.split(' ').flatMap(mau)), J=M.map((m,i)=>m.length?i:-1).filter(i=>i>=0), neoK=[], O=ep(P,T,J.map(i=>M[i]),neoK); W=ref.map(()=>null); J.forEach((i,j)=>W[i]={s:O[j].s/M[i].length,a:O[j].a*.04,b:(O[j].b+1)*.04}); neo=neoK.map(f=>f*.04+.02); if(kem) D=[O.tong,...kem.map(r=>ep(P,T,r.map(w=>w.split(' ').flatMap(mau)).filter(m=>m.length)).tong)] } } return {text:text.trim(),W,neo,K:D,ms:performance.now()-t} }
if(typeof importScripts==='function'){ let hang=Promise.resolve(); onmessage=e=>{ const d=e.data; hang=hang.then(async()=>{ try{ if(d.nap){ importScripts(d.nap.ort); postMessage({san:await mo(d.nap)}) } else postMessage({id:d.id,...await nghe(d)}) }catch(l){ postMessage({id:d.id,loi:String(l?.message||l).slice(0,200)}) } }) } }

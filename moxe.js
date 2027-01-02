// Mổ xẻ phim: bài học đi theo lời phim, cho mọi video YouTube đã có phụ đề riêng của app và cho video trong máy.
// Xem cả phim cho hiểu chuyện. Rồi từng đoạn ngắn: xem đoạn, giải nghĩa từng cụm khó, nghe ba lần bớt chữ dần, đố tai. Cuối cùng xem lại cả phim, không chữ.
// Lời giải nghĩa do Gemini viết từ phụ đề đã có trên máy: chỉ gửi tên phim và chữ của phụ đề, không gửi sổ học. Mỗi phim viết một lần rồi cất cạnh phụ đề. Gemini hết lượt hay mất mạng thì app tự chia đoạn và tra cụm bằng từ điển có sẵn.
// Kho trên GitHub không chứa lời phim nào: bài mổ xẻ chỉ nằm trên máy người học.

// chỗ đứng của một cụm trong câu: thứ tự các từ. Tìm đúng từng chữ trước, không thấy thì tìm theo dạng gốc ("turn it off" có "turn .. off")
const mxTu = (t,en,k='')=>{ const nor=w=>w.toLowerCase().replace(/’/g,"'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,''), A=String(t).split(/\s+/).map((w,i)=>[nor(w),i]).filter(x=>x[0]), B=String(en).split(/\s+/).map(nor).filter(Boolean); if(!B.length) return [];
  for(let i=0;i+B.length<=A.length;i++) if(B.every((x,j)=>A[i+j][0]===x)) return B.map((_,j)=>A[i+j][1]); return khop(chiaTu(t),cumTu(en))||k&&khop(chiaTu(t),cumTu(k))||[] };
const demTu = t=>String(t).split(/\s+/).filter(Boolean).length;
// các câu trọn vẹn của phim, gom lại từ những cụm ngắn đang hiện (catcau.js). p, q: câu gồm từ cụm thứ mấy tới cụm thứ mấy. u: có một đầu chỉ biết giờ ước chừng, vì nằm chung dòng phụ đề với câu khác
const mxCau = L=>{ const C=[]; for(let k=0;k<L.length;){ const q=Math.max(k,caCau(L,k)[1]); C.push({p:k,q,u:!!(L[k].u||L[q+1]?.u),...ghepCum(L,k,q)}); k=q+1 } return C };
// câu ngắn thì học trọn câu. Câu dài thì chỉ lấy mấy cụm ngắn có chữ đang học, thêm cụm kế bên cho đủ nghĩa. Đầu nào chỉ là giờ ước chừng thì nới ra tới chỗ có giờ thật (denThat), để tiếng nghe được khớp với chữ đang hiện
const mxVung = (L,c,w)=>{ if(c.p===c.q||demTu(c.t)<=16) return denThat(L,c.p,c.q); const O=mxTu(c.t,w.en,w.k), dai=(a,b)=>demTu(L.slice(a,b+1).map(x=>x.t).join(' ')); let n=0, i=-1, j=-1;
  for(let k=c.p;k<=c.q;k++){ const d=demTu(L[k].t); if(O.some(x=>x>=n&&x<n+d)){ if(i<0) i=k; j=k } n+=d } if(i<0) return denThat(L,c.p,c.q); while(dai(i,j)<7&&(i>c.p||j<c.q)) i>c.p&&(j>=c.q||dai(i-1,j)<=dai(i,j+1))?i--:j++; return denThat(L,i,j) };

// Google trả lời từng mẩu: đủ một khối {…} thì đọc được ngay, không đợi hết bài. Chuỗi trong JSON không bao giờ xuống dòng, nên gặp dòng mới mà còn đang trong chuỗi là khối đó viết hỏng: bỏ nó, tìm khối kế tiếp
const khoiJSON = ()=>{ let i=0, sau=0, tu=0, trong=false; return t=>{ const R=[]; for(;i<t.length;i++){ const c=t[i];
  if(trong){ if(c==='\\'){ if(i+1>=t.length) break; i++ } else if(c==='"') trong=false; else if(c==='\n'){ trong=false; sau=0 } continue }
  if(c==='"') trong=sau>0; else if(c==='{'){ if(!sau++) tu=i } else if(c==='}'&&sau&&!--sau) try{ R.push(JSON.parse(t.slice(tu,i+1))) }catch{} } return R } };

// ---- viết bài mổ xẻ ----
const mxBai = (()=>{
  const S=new Map(), N=new Map(), MAX=80; // mỗi lần nhờ mổ xẻ nhiều nhất chừng 80 câu, tức 4 tới 6 phút phim
  const LOI=`You are a brilliant English teacher for Vietnamese adults who learn from film clips. The learner is at level A2: people in films speak fast and use many words the learner does not know. Below are all the spoken lines of one clip, numbered, each with its Vietnamese subtitle. Take the clip apart, so that the learner fully understands the story and every useful phrase before listening to it again and again.

Answer with a JSON array only. The first object is about the whole clip:
{"story":"…","place":"…","people":[{"name":"…","who":"…"}],"tip":"…"}
Then one object for each part of the clip, in order:
{"from":0,"to":5,"title":"…","what":"…","items":[{"line":3,"en":"…","base":"…","vi":"…","why":"…","fast":"…","ex":"…","exvi":"…"}]}

The whole clip:
- story: 2 or 3 short Vietnamese sentences: who wants what, what happens, how it ends.
- place: where and when it happens, in Vietnamese, at most 8 words.
- people: everyone who speaks or matters, at most 5. name: as used in the clip, or a short Vietnamese description when no name is said. who: at most 8 Vietnamese words, who this person is to the others.
- tip: one Vietnamese sentence on what to listen for in this clip: the accent, a sound that disappears, a word that keeps coming back.

The parts:
- Cut where the situation, the topic or the goal of a speaker changes. A part has 3 to 8 lines and runs about 15 to 35 seconds. Every line belongs to exactly one part. from and to are line numbers.
- title: 2 to 6 Vietnamese words.
- what: 1 or 2 short Vietnamese sentences: what happens here and why they say it. Explain a joke, a feeling or a custom when the scene needs it.
- items: the 2 to 4 things in this part that a Vietnamese learner at A2 would miss or misunderstand, in the order they are said: idioms, phrasal verbs, set phrases, everyday chunks, grammar that changes the meaning, words that melt together. Prefer what people really say every day. Never pick easy single words such as hello, bear, house. Never pick the same phrase twice in the clip.

Each item:
- line: the number of the line it is said in.
- en: the words exactly as they stand in that line, 1 to 7 words.
- base: the form to learn, such as "look after", "get rid of" or "turn .. off", with two dots where other words go in the middle. Never write "someone" or "something" in it.
- vi: what it means in this scene, natural Vietnamese, at most 10 words.
- why: one or two short Vietnamese sentences, at most 30 words: what the words say literally, when people use it, what feeling it carries, or the trap for Vietnamese learners.
- fast: only when the words sound different at normal speed: how they really sound, spelled with plain English letters, such as "gonna", "whaddaya", "lemme", "an' then". Otherwise an empty string.
- ex: another short everyday sentence with the same phrase in a different situation, at most 9 words, level A2. exvi: its Vietnamese.

Write all Vietnamese with full diacritics, natural and warm, the way people in Vietnam talk today. No English inside the Vietnamese except names. Call the learner "bạn". Never copy several lines of the clip into one field.`;
  const bao=b=>N.get(b.id)?.forEach(f=>f(b)), dau=(C,n)=>hid(C.slice(0,n).map(x=>x.t).join('|')), gon=(x,n)=>str(x,n).trim();
  const trong={tt:null,P:[],n:0,h:'',tu:false,ac:null,loi:null};
  // Mỗi phim giữ: tt: chuyện phim, nhân vật, mẹo nghe. P: các đoạn {a,b: từ câu tới câu, t tên, s chuyện gì, w các cụm}. n: đã mổ xẻ tới câu thứ mấy. C: các câu, chac: đã chắc tới câu thứ mấy (chỉ tính bản dịch kỹ, không tính khúc đang viết dở). tu: app tự chia, chưa có lời của Gemini
  const nap=id=>{ let p=S.get(id); if(!p) S.set(id,p=khoChu.lay('mx:'+id).then(r=>({...trong,id,P:r?.P||[],tt:r?.tt||null,n:r?.n||0,h:r?.h||'',C:[],chac:0,dv:'',luc:0}))); return p };
  const theo=(id,f)=>{ let bo=false; const g=b=>{ if(!bo) f(b) }; if(!N.has(id)) N.set(id,new Set()); N.get(id).add(g); nap(id).then(g); return ()=>{ bo=true; N.get(id)?.delete(g) } };
  const cat=b=>{ b.h=dau(b.C,b.n); return khoChu.cat({id:'mx:'+b.id,tt:b.tt,P:b.P,n:b.n,h:b.h,d:Date.now()}) };
  const xemLoi=(b,s)=>{ const dv=[s.v,s.xong,!!s.ac,s.kd].join(); if(b.dv!==dv){ b.dv=dv; b.C=mxCau(s.L); b.chac=s.xong?b.C.length:Math.max(0,b.C.filter(c=>c.b<(s.ac?s.tu:s.kd)-.05).length-1) }
    if(b.n&&(b.n>b.C.length&&s.xong||b.C.length>=b.n&&b.h&&b.h!==dau(b.C,b.n))){ b.ac?.abort(); Object.assign(b,trong,{P:[]}) } }; // lời phim đã đổi (làm lại phụ đề): bài cũ không còn khớp thì viết lại
  const deBai=(b,s,tu,den)=>`${LOI}\n\n${s.tep?'':`The clip is called "${s.title}".`}${tu?' These lines are a later part of it: leave out the first object and answer with the parts only.':''}\nLines ${tu} to ${den-1}:\n${b.C.slice(tu,den).map((x,j)=>`${tu+j} [${mmss(x.a)}] ${x.t} || ${x.vi}`).join('\n')}`;
  // một mục giải nghĩa: phải chỉ được đúng chỗ trong lời phim thì mới dùng
  const muc=(w,C,a,z)=>{ const en=gon(w?.en,90), k=gon(w?.base,70).replace(/\s+(someone|something|somebody|sb|sth)\.?$/i,'')||en, vi=gon(w?.vi,120); if(!en||!vi) return null; const i=[+w.line,...Array.from({length:z-a+1},(_,j)=>a+j)].find(j=>j>=a&&j<=z&&mxTu(C[j].t,en,k).length); if(i===undefined) return null;
    const f=gon(w.fast,60); return {i,en,k,vi,n:gon(w.why,280),f:clean(f)===clean(en)?'':f,x:gon(w.ex,120),xv:gon(w.exvi,140)} };
  // nhận từng khối Gemini vừa viết xong. Đoạn sau luôn nối liền đoạn trước, không câu nào bị bỏ rơi
  const them=(b,o,tu,den)=>{
    if(o.story||o.people){ b.tt??={truyen:gon(o.story,600),noi:gon(o.place,90),meo:gon(o.tip,240),nguoi:(Array.isArray(o.people)?o.people:[]).map(x=>[gon(x?.name,40),gon(x?.who,70)]).filter(x=>x[0]).slice(0,6)}; return true }
    if(o.to===undefined||!Array.isArray(o.items)) return false; const c=b.P.at(-1), sau=c&&c.b>=tu?c:null; let a=sau?sau.b+1:tu; const x=Math.round(+o.from), y=Math.round(+o.to); if(a>=den||!isFinite(y)) return false; if(sau&&x>a&&x<den){ sau.b=x-1; a=x }
    const z=clamp(y,a,den-1), co=new Set(b.P.flatMap(p=>p.w.map(w=>w.k.toLowerCase()))); b.P.push({a,b:z,t:gon(o.title,60),s:gon(o.what,340),w:o.items.map(w=>muc(w,b.C,a,z)).filter(w=>w&&!co.has(w.k.toLowerCase())&&co.add(w.k.toLowerCase())).slice(0,5).sort((p,q)=>p.i-q.i)}); return true };
  async function lam(b,s){
    const tu=b.n, den=b.chac-tu<=MAX+20?b.chac:tu+MAX, P0=b.P.slice(), tt0=b.tt, ac=b.ac=new AbortController(); b.loi=null; b.toi=den; bao(b);
    let nhat=khoiJSON(), cu=''; const nhan=t=>{ if(b.ac!==ac) return; if(!t.startsWith(cu)){ nhat=khoiJSON(); b.P=P0.slice(); b.tt=tt0 } cu=t; let moi=false; for(const o of nhat(t)) for(const x of [o,...(Array.isArray(o.parts)?o.parts:[])]) if(them(b,x,tu,den)) moi=true; if(moi) bao(b) }; // bản Gemini này hỏng giữa chừng thì bản sau viết lại từ đầu
    try{ const r=await thayG.hoi(deBai(b,s,tu,den),{tai:true,json:true,effort:'medium',signal:ac.signal,onText:o=>nhan(o.text)}); nhan(r.text); if(b.P.length===P0.length) throw gem.oops('gem_la',r.text.slice(0,80)); const c=b.P.at(-1); if(r.truncated||den-1-c.b>8) b.n=c.b+1; else { c.b=den-1; b.n=den } b.tu=false; await cat(b) }
    catch(e){ if(!ac.signal.aborted){ b.loi=e; b.luc=Date.now(); if(b.P.length>P0.length){ b.n=b.P.at(-1).b+1; await cat(b) } else tuLam(b,tu,den) } }
    if(b.ac===ac) b.ac=null; bao(b);
  }
  // cần thì viết. tiep: người học sắp hết phần đã viết, viết thêm phần sau
  const can=(b,s,tiep=false)=>{ if(!b||!s) return; xemLoi(b,s); if(b.ac||b.n>=b.chac||b.P.length&&!tiep) return; if(!gem.on()) return tuLam(b,b.n,b.chac); if(!(b.loi&&Date.now()-b.luc<6e4)) lam(b,s) };
  const lai=(b,s)=>{ if(b.ac) return; Object.assign(b,trong,{P:[]}); lam(b,s) };

  // ---- app tự mổ xẻ: cắt ở chỗ người ta nghỉ lâu, cụm thì lấy từ ghi chú của phụ đề và từ điển cụm có sẵn ----
  const cumCua=(C,a,z,co)=>{ const O=[]; for(let i=a;i<=z;i++) for(const c of cumTrong(C[i].t)) if(c.n>1) O.push({i,en:docw(c.k),k:c.k,vi:c.vi,d:c.n}); return O.filter(w=>!co.has(w.k.toLowerCase())&&co.add(w.k.toLowerCase())).sort((x,y)=>y.d-x.d).slice(0,4).sort((x,y)=>x.i-y.i).map(({d,...w})=>({...w,n:'',f:'',x:'',xv:''})) };
  function tuLam(b,tu,den){ const C=b.C, P=[]; let d=tu; for(let k=tu;k<den;k++){ const dai=C[k].b-C[d].a, nghi=(C[k+1]?.a??1e9)-C[k].b, n=k-d+1; if(k===den-1||n>2&&(dai>=22||n>6)&&(nghi>.7||dai>34||n>8)||n>3&&nghi>3){ P.push({a:d,b:k}); d=k+1 } }
    if(P.length>1&&P.at(-1).b-P.at(-1).a<2){ const c=P.pop(); P.at(-1).b=c.b } const co=new Set(b.P.flatMap(p=>p.w.map(w=>w.k.toLowerCase()))); b.P=[...b.P,...P.map(p=>({...p,t:'',s:'',w:cumCua(C,p.a,p.b,co)}))]; b.n=den; b.h=dau(C,den); b.tu=true; bao(b) }
  return {theo,can,lai,xem:xemLoi};
})();

// Đố tai: nghe một câu của đoạn vừa học, chọn nghĩa đúng trong ba nghĩa lấy từ chính phim này. Ưu tiên câu có cụm vừa học
const mxDo = (C,p)=>{ const co=new Set(p.w.map(w=>w.i)), U=[], nor=x=>clean(khongDau(x)); for(let k=p.a;k<=p.b;k++){ const n=wordsOf(C[k].t).length; if(C[k].vi&&n>2&&n<22) U.push(k) }
  return shuffle(U).sort((x,y)=>!!C[x].u-!!C[y].u||co.has(y)-co.has(x)).slice(0,U.length>4?3:2).sort((x,y)=>x-y).map(k=>{ const dung=C[k].vi, M=new Map(); C.forEach((x,j)=>{ if(j!==k&&x.vi&&nor(x.vi)!==nor(dung)&&!M.has(x.vi)) M.set(x.vi,Math.abs(x.vi.length-dung.length)+(Math.abs(j-k)<3?9:0)) }); const sai=shuffle([...M].sort((x,y)=>x[1]-y[1]).slice(0,7).map(x=>x[0])).slice(0,2); return sai.length<2?null:{i:k,dung,C:shuffle([dung,...sai])} }).filter(Boolean) };

const moXe = {
  ma:v=>v.may?tepMay.ma(v.key):ytId(v),
  // phim của app (VOA) đã có bài riêng; video YouTube và video trong máy thì cần phụ đề của app, tức là cần khoá Gemini hoặc phụ đề đã làm từ trước
  hop:v=>!!v&&!rap.ok(v)&&tube.ok(v), co:v=>moXe.hop(v)&&(gem.on()||phu.co(moXe.ma(v))),
  ve:v=>[(v.kind==='film'?'#phim-':'#xem-')+v.key,'Trang phim'],
  // thẻ mời ngay dưới khung phim
  the:v=>{ if(!moXe.co(v)) return ''; const m=vst(v.key).mx; return `<a class="mxv" href="#mo-xe-${esc(v.key)}"><span class="mxo">${ico('brain')}</span><span><b>${m?.g==='xong'?'Mổ xẻ lại phim này':m?.g>1?`Mổ xẻ tiếp, đoạn ${m.g}`:'Mổ xẻ từng đoạn'}</b><small>Bara giải nghĩa từng cụm khó, rồi bạn nghe lại từng đoạn cho tới khi hiểu.</small></span>${ico('next')}</a>` }
};

// ---- phòng học ----
const MXB = ['Xem đoạn','Giải nghĩa','Nghe 3 lần','Đố tai'];
const MXN = [[true,'hai','Chậm, có cả hai thứ chữ','Nhìn chữ mà nghe, nhận ra các cụm vừa học.'],[false,'en','Tốc độ thật, chỉ chữ Anh','Mắt theo chữ, tai theo tiếng.'],[false,'','Tốc độ thật, không chữ','Chỉ nghe thôi. Cụm nào sáng lên là họ vừa nói cụm đó.']];
ROOMS['mo-xe']={open(root,key){
  const v=vid(key); if(!v) return lost(root); const ve0=moXe.ve(v), el=frame(root,{title:v.t,sk:'nghe',back:ve0});
  if(!moXe.co(v)){ el.innerHTML=moXe.hop(v)?`<div class="card"><p>Bài mổ xẻ đi theo lời phim, nên cần bật phụ đề Anh + Việt trước. Miễn phí, bật một lần cho mọi video.</p><div class="btns"><button type="button" class="btn big" data-act="khoa">${ico('cc')}<span>Bật phụ đề Anh + Việt</span></button></div></div>`:`<p class="note">Video này chưa mổ xẻ được ở đây.</p><div class="btns"><a class="btn" href="${ve0[0]}">${ico('film')}<span>Về trang phim</span></a></div>`; acts(root,{khoa:()=>pdMo()}); hearBus('phude',()=>{ if(el.isConnected&&moXe.co(v)) cur.off=ROOMS['mo-xe'].open(root,key) }); return }
  const tep=!!v.may, id=moXe.ma(v), dai=v.sec>420, T=document.createElement('div'); T.className='mxt'; root.classList.add('coi','mox'); // dai: video dài thì không bắt xem hết rồi mới mổ xẻ
  el.innerHTML='<ol class="mxd"></ol><div class="mxq"></div><div class="tube"></div><div class="mxb"></div>'; if(xoay.duoc()) $('.rhead .wrap',root).insertAdjacentHTML('beforeend',nutXoay()); const D=$('.mxd',el), Q4=$('.mxq',el), box=$('.tube',el), B=$('.mxb',el);
  const cu=vst(key).mx, M=cu?.g&&cu.g!=='xong'?cu:null, diem={...(cu?.ok||{})}, daXem=(vst(key).laps||0)>0; // M: lần trước đang học dở. diem: đoạn nào đã đố tai, đúng bao nhiêu phần trăm
  // g: chặng, 0 là nắm chuyện, 1… là từng đoạn, 'ca' là cả phim. bu: bước trong đoạn (0 xem, 1 giải nghĩa, 2 nghe ba lần, 3 đố tai, 4 xong đoạn). i: cụm hay câu đố thứ mấy. lu: lượt nghe
  // viec: 'mo' đang mở bài, 'chay' phim đang nói, 'xong' nói hết rồi, 'dung' bị ngắt giữa chừng, 'cho' đợi Bara viết đoạn sau
  let s=null, b=null, g=0, bu=0, i=0, lu=0, viec=M?'mo':'chay', lan=0, hen=0, tHen=0, het=false, de=null, xem=0, ngoi=false, chan=false, dongY=!tep||!!cu, ket=null;
  const song=()=>el.isConnected&&!ket, cung=n=>song()&&n===lan, doan=()=>b?.P[g-1], laDoan=()=>typeof g==='number'&&g>0, conNua=()=>!!b&&(!!b.ac||b.n<b.chac||!!s&&!s.xong&&!s.loi&&!!b.P.length); // video dài: phụ đề còn đang làm thì còn đoạn nữa
  const dat=(o,h)=>{ if(o._h!==h){ o._h=h; o.innerHTML=h } }, nut=(act,ic,t,cls='',x='')=>`<button type="button" class="btn ${cls}" data-act="${act}" ${x}>${ic?ico(ic):''}<span>${t}</span></button>`, np=(act,ic,t)=>`<button type="button" class="np" data-act="${act}">${ICON[ic]?ico(ic):`<b class="kt" aria-hidden="true">${ic}</b>`}<span>${t}</span></button>`;
  const ngat=()=>{ lan++; clearTimeout(tHen); hen=0; tube.boi() }, henDi=(ms,f)=>{ const n=lan; hen=ms; ve(); tHen=setTimeout(()=>{ if(cung(n)) f() },ms) }, giu=()=>{ if(hen){ clearTimeout(tHen); hen=0; ve() } }; // nút tự bấm: chạy đầy thanh thì đi tiếp, chạm chỗ khác thì đứng lại
  const chinh=(act,ic,t)=>nut(act,ic,t,hen?'big hent':'big',hen?`style="--hen:${hen}ms"`:''), nhac=()=>`<button type="button" class="np to" data-act="nhac" aria-label="${ngoi?'Dừng':'Phát'}">${ico(ngoi?'pause':'play')}</button>`;

  // ---- vẽ: đường đi ở đầu trang, lời giảng dưới hình, thanh nút ở đáy. Chỉ thay phần nào đổi ----
  const duong=()=>{ const P=b?.P||[], X=[0,...P.map((_,k)=>k+1),...(P.length?['ca']:[])], ten=k=>k===0?'Câu chuyện':k==='ca'?'Xem cả phim':`Đoạn ${k}${P[k-1].t?': '+P[k-1].t:''}`; return X.map(k=>`${k==='ca'&&conNua()?'<li class="nua"></li>':''}<li class="${k===g?'now':k===0?P.length&&g!==0?'done':'':diem[k]!==undefined?'done':''}"><button type="button" data-act="chang" data-g="${k}" ${k===g?'aria-current="step"':''} aria-label="${esc(ten(k))}"></button></li>`).join('') };
  const luuC=(w,k)=>{ const co=!!findCard(w.k); return `<button type="button" class="ib" data-act="luu" data-k="${k}" aria-pressed="${co}" aria-label="${co?'Đã có trong sổ từ':'Lưu vào sổ từ'}">${ico(co?'check':'mark')}</button>` };
  const cauCua=w=>{ const c=b.C[w.i], [p,q]=mxVung(s.L,c,w); return {p,q,...ghepCum(s.L,p,q)} };
  const cauTo=(x,w)=>{ const O=new Set(w?mxTu(x.t,w.en,w.k):[]); return `<p class="en" lang="en">${x.t.split(/\s+/).map((c,j)=>`<button type="button" class="w ${O.has(j)?'cumv':''}" data-pw="${esc(c)}">${esc(c)}</button>`).join(' ')}</p><p class="vi">${esc(x.vi)}</p>` };
  const ND={
    chuyen:()=>{ const t=b?.tt; return `<h2>${t?'Câu chuyện':'Xem cho hiểu chuyện'}</h2><p class="mxp">${esc(t?.truyen||v.s||'Xem một lượt xem ai đang nói với ai, chuyện gì đang xảy ra.')}</p>${t?.nguoi.length?`<ul class="mxg">${t.nguoi.map(([n,l])=>`<li><b>${esc(n)}</b>${l?`<span>${esc(l)}</span>`:''}</li>`).join('')}</ul>`:''}${t?.noi?`<p class="mxi">${ico('noi')}<span>${esc(t.noi)}</span></p>`:''}${t?.meo?`<p class="mxi">${ico('ear')}<span>${esc(t.meo)}</span></p>`:''}` },
    0:()=>{ const p=doan(); return `<h2>${esc(p.t||'Đoạn '+g)}</h2>${p.s?`<p class="mxp">${esc(p.s)}</p>`:'<p class="mxp">Xem đoạn này trước, có cả hai thứ chữ.</p>'}` },
    1:()=>{ const w=doan().w[i], ip=ipaAll(w.k); return `<div class="mxc">${cauTo(cauCua(w),w)}</div><div class="mxn"><div class="mxh"><div><h2 lang="en">${esc(cum1(w.k))}</h2>${ip?`<span class="ipa">/${esc(ip)}/</span>`:''}</div>${luuC(w,i)}</div><p class="y">${esc(w.vi)}</p>${w.n?`<p>${esc(w.n)}</p>`:''}${w.f?`<p class="nn">${ico('ear')}<span>Nói nhanh nghe như <b lang="en">${esc(w.f)}</b></span></p>`:''}${w.x?`<p class="vd"><b lang="en">${esc(w.x)}</b><small>${esc(w.xv)}</small></p>`:''}</div>` },
    2:()=>{ const n=MXN[lu], p=doan(); return `<ol class="tienc" aria-hidden="true">${MXN.map((_,k)=>`<li class="${k<lu?'qua1':k===lu?'nay1':''}"><button type="button" data-act="luot" data-k="${k}" tabindex="-1"></button></li>`).join('')}</ol><p class="mxl" role="status"><small>Lần ${lu+1} trong 3</small><b>${n[2]}</b><span>${n[3]}</span></p>${p.w.length?`<ul class="mxk">${p.w.map((w,k)=>`<li data-k="${k}" lang="en">${esc(cum1(w.k))}</li>`).join('')}</ul>`:''}` },
    3:()=>{ const q=de[i], x=q.chon, c=b.C[q.i]; return `<h2>${x===undefined?'Câu vừa nghe nghĩa là gì?':x===q.dung?'Đúng rồi!':'Chưa đúng, nghe lại câu này nhé'}</h2>${x===undefined?'':`<div class="mxc">${cauTo(c,doan().w.find(w=>w.i===q.i))}</div>`}<div class="opts dai">${q.C.map((t,k)=>x!==undefined&&t!==q.dung&&t!==x?'':`<button type="button" class="opt ${x===undefined?'':t===q.dung?'right':'wrong'}" data-act="chon" data-k="${k}" ${x===undefined?'':'disabled'}>${esc(t)}</button>`).join('')}</div>` },
    4:()=>{ const p=doan(), Q=de||[], n=Q.filter(q=>q.chon===q.dung).length; return `<h2>Xong đoạn ${g}</h2><p class="mxp">${Q.length?n===Q.length?`Nghe ra cả ${n} câu. Tai bạn bắt được rồi đó.`:n?`Nghe ra ${n} trong ${Q.length} câu. Nghe thêm một lượt nữa là chắc.`:'Đoạn này khó, nghe lại một lượt nữa nhé.':'Đi tiếp nào.'}</p>${dsCum(p.w)}` },
    ca:()=>het?`<h2>Bạn hiểu khoảng bao nhiêu?</h2><div class="btns rate">${RATE.map(([t,p])=>`<button type="button" class="btn soft" data-act="rate" data-p="${p}">${t}</button>`).join('')}</div>`:'<h2>Cả phim, không chữ</h2><p class="mxp">Cứ để phim chạy một mạch. So với lần xem đầu, lần này bạn nghe ra nhiều hơn hẳn. Bí quá thì bật Chữ Anh.</p>',
    cho:()=>'<p class="wait">Bara đang viết đoạn tiếp theo…</p>',mo:()=>'<p class="wait">Đang mở lại chỗ học dở…</p>',chan:()=>'<p class="note">Chủ video này chỉ cho xem trên YouTube, nên chưa mổ xẻ ở đây được. Bạn chọn phim khác nhé.</p>'};
  const dsCum=W=>W.length?`<ul class="phr">${W.map((w,k)=>`<li><span><b lang="en">${esc(cum1(w.k))}</b><small>${esc(w.vi)}</small></span>${luuC(w,k)}</li>`).join('')}</ul>`:'';
  const RATE=[['Dưới 60%',50],['60 đến 80%',70],['80 đến 95%',88],['Gần hết',97]];
  // thanh nút. Lúc nắm chuyện thì thanh này kể bài mổ xẻ viết tới đâu
  const tien=()=>{ const P=b?.P||[], cho=(t,p)=>`<p class="mxw"><span class="dots"><i></i><i></i><i></i></span><span>${t}</span></p>${p===undefined?'':`<span class="bar"><i style="width:${Math.max(4,Math.round(p))}%"></i></span>`}`;
    if(P.length) return `${b.tu&&gem.on()?'<p class="mxw"><span>Bara đang bận nên app tự chia đoạn. <button type="button" class="lk" data-act="vietlai">Nhờ Bara viết kỹ hơn</button></span></p>':''}<div class="mxr">${chinh('batdau','book','Mổ xẻ từng đoạn')}</div>`;
    if(!s) return ''; if(!dongY&&s.L.length&&(s.xong||s.kd)) return `<p class="mxw"><span>App gửi lời phụ đề của video này tới Google để viết lời giải nghĩa.</span></p><div class="mxr">${nut('dongy','brain','Nhờ Bara giải nghĩa','big')}</div>`;
    if(b?.ac||s.xong&&s.L.length) return cho('Bara đang giải nghĩa từng cụm khó…',92); if(s.xong) return '<p class="mxw"><span>Video này không có lời nói nên không có gì để mổ xẻ.</span></p>';
    if(s.loi&&!s.ac) return `<p class="mxw"><span>Chưa có lời phim nên chưa mổ xẻ được. Bấm Thử lại ở ngay dưới khung phim.</span></p>`; if(tep&&!s.duoc&&!s.kd) return '<p class="mxw"><span>Bấm Làm phụ đề ở trên trước, rồi Bara giải nghĩa từng đoạn cho bạn.</span></p>';
    const p=s.ac?clamp((s.kd-s.tu)/Math.max(1,s.toi-s.tu),0,1):0; return cho(`Bara đang chép lời phim để giải nghĩa cho bạn${p>.02?`: ${Math.round(p*100)}%`:'…'}`,p*85) };
  const buoc4=()=>`<ol class="mxs">${MXB.map((t,k)=>`<li class="${k<bu?'done':k===bu?'now':''}"><button type="button" data-act="buoc" data-k="${k}" ${k===bu?'aria-current="step"':''} ${k===1&&!doan().w.length?'disabled':''}>${t}</button></li>`).join('')}</ol>`;
  const TH={
    0:()=>nhac()+np('xemlai','redo','Xem lại')+chinh('tiep',doan().w.length?'book':'ear',doan().w.length?`Giải nghĩa ${doan().w.length} cụm`:'Nghe 3 lần'),
    1:()=>{ const n=doan().w.length; return np('lai','redo','Nghe lại')+np('cham','0,75','Chậm')+np('noi','mic','Nói theo')+chinh('tiep',i<n-1?'next':'ear',i<n-1?`Tiếp ${i+2}/${n}`:'Nghe 3 lần') },
    2:()=>nhac()+np('tudau','redo','Từ đầu')+nut('tiep','ask','Đố tai','big line'),
    3:()=>np('lai','redo','Nghe lại')+np('cham','0,75','Chậm')+(de[i].chon===undefined?nut('tiep','next','Bỏ qua','big line'):chinh('tiep','next','Tiếp')),
    4:()=>np('xemlai','redo','Học lại')+np('nghi','check','Nghỉ')+chinh('tiep',g<b.P.length||conNua()?'next':'film',g<b.P.length||conNua()?`Đoạn ${g+1}`:'Cả phim, không chữ')};
  const thanh=()=>viec==='mo'||chan?'':g===0?tien():g==='ca'?het?'':`<div class="mxr">${nut('daxem','check','Tôi đã xem xong','big line')}</div>`:viec==='cho'?'':`<div class="mxr">${TH[bu]()}</div>`;
  const ve=()=>{ if(!song()) return; const x=laDoan(); if(x&&viec!=='cho'&&!doan()) return; root.dataset.g=x?'doan':g===0?'chuyen':'ca'; root.dataset.b=x?bu:''; root.classList.toggle('xongl',x||het); root.classList.toggle('mxsan',!!b?.P.length); xoay.lai(); dat(D,duong()); dat(Q4,x&&viec!=='cho'?buoc4():''); dat(T,chan?ND.chan():viec==='mo'||viec==='cho'?ND[viec]():x?ND[bu]():g===0?ND.chuyen():ND.ca()); dat(B,thanh()) };

  // ---- đi: mỗi chặng, mỗi bước tự chạy phim rồi tự sang bước sau ----
  const veDau=()=>{ if(scrollY>12) scrollTo({top:0,behavior:still?'auto':'smooth'}) };
  const ghi=(o={})=>mut('videos',key,x=>{ x.mx={...x.mx,g,ok:diem,t:laDoan()&&doan()&&b.C[doan().a]?Math.floor(b.C[doan().a].a):0,d:TODAY,...o}; x.last=TODAY });
  const phim=(cc,tu=0)=>{ tube.open(box,id,{title:v.t,sec:v.sec,tep:tep?key:'',cc,auto:true,tu,on:nghe1}); if(T.parentNode!==box) box.append(T) };
  const chay=(a,z,o)=>tube.doan(...denThat(s.L,b.C[a].p,b.C[z].q),o);
  const di=(G,B2=0)=>{ ngat(); g=G; bu=B2; i=lu=0; het=false; if(!B2||B2===3&&de?.every(q=>q.chon!==undefined)) de=null; veDau(); xoay.tat();
    if(!laDoan()){ viec='chay'; tube.toc(false); phim(g===0?'hai':''); if(g==='ca') ghi(); return ve() }
    if(g>=b.P.length-1) mxBai.can(b,s,true); if(!doan()){ viec='cho'; tube.pause(); return ve() } ghi(); [xemDoan,()=>nghia(0),()=>nghe3(0),()=>doTai(0),hetDoan][bu]() };
  const xemDoan=async()=>{ const n=lan, p=doan(); viec='chay'; ve(); const r=await chay(p.a,p.b,{chu:'hai'}); if(!cung(n)) return; viec=r?'xong':'dung'; if(r) return henDi(clamp(2600+p.s.length*22,3000,6500),()=>di(g,p.w.length?1:2)); tube.pause(); ve() };
  const nghia=async(k,cham=false)=>{ const w=doan().w[k]; if(!w) return di(g,2); ngat(); const n=lan, x=cauCua(w); if(k!==i) veDau(); i=k; viec='chay'; ve(); await tube.doan(x.p,x.q,{cham}); if(cung(n)){ viec='xong'; ve() } };
  const nghe3=async k=>{ ngat(); const n=lan, p=doan(); for(lu=k;lu<3;lu++){ const [cham,chu]=MXN[lu]; viec='chay'; ve(); const r=await chay(p.a,p.b,{cham,chu}); if(!cung(n)) return; if(!r){ viec='dung'; tube.pause(); return ve() } await wait(900); if(!cung(n)) return } lu=2; di(g,3) };
  const doTai=async(k,cham=false)=>{ de??=mxDo(b.C,doan()); const q=de[k]; if(!q) return di(g,4); ngat(); const n=lan; i=k; viec='chay'; ve(); await chay(q.i,q.i,{cham}); if(cung(n)){ viec='xong'; ve() } };
  const chon=async k=>{ const q=de[i]; if(q.chon!==undefined) return; ngat(); tube.pause(); const n=lan; q.chon=q.C[k]; const dung=q.chon===q.dung; ve(); if(dung) return henDi(1500,()=>doTai(i+1)); await wait(700); if(!cung(n)) return; await chay(q.i,q.i,{cham:true}); if(cung(n)) henDi(3200,()=>doTai(i+1)) };
  const sau=()=>g<b.P.length||conNua()?g+1:'ca';
  const hetDoan=()=>{ tube.pause(); const Q=(de||[]).filter(q=>q.chon!==undefined), p=Q.length?Math.round(Q.filter(q=>q.chon===q.dung).length/Q.length*100):null; if(p!==null) addPt('comp',p); diem[g]=p??diem[g]??0; viec='xong'; if(p===100) loLen('mlem'); const k=sau(); ghi({g:k,t:b.P[k-1]?Math.floor(b.C[b.P[k-1].a]?.a||0):0}); henDi(p===null||p>=60?5000:9000,()=>di(sau())) };
  // xem trọn phim ở đây cũng là một lần xem: trang phim biết để sang lần kế tiếp
  const tinhLan=k=>mut('videos',key,x=>{ x.laps=(x.laps||0)+1; x.last=TODAY; x.lapDay=TODAY; x.lapMode=v.kind==='film'?'phim':'xem'; x.lapOk=[...new Set([...(x.lapOk||[]),k])].sort(); x.lapN=Math.max(x.lapN||0,Math.min(2,k+1)) });

  const nghe1=m=>{ if(!song()) return; if(m.err){ chan=true; ngat(); tube.close(); root.classList.remove('coi'); box.append(T); return ve() } if(m.dur){ if(!v.sec) v.sec=Math.round(m.dur); return }
    if(m.got!==undefined) xem=m.got; if(!m.end||laDoan()) return; if(!het&&xem>=(v.sec||0)*.4) tinhLan(g==='ca'?2:0); het=true; xoay.roi(); g===0&&b?.P.length?henDi(6000,()=>di(1)):ve(); if(g==='ca') T.scrollIntoView({block:'start',behavior:still?'auto':'smooth'}) };
  const xong=(tt,line,W)=>{ ngat(); tube.close(); ket=W; for(const x of [D,Q4,B]) x.remove(); root.dataset.g='het'; const moi=W.filter(w=>!findCard(w.k)); finish(el,{title:tt,line,extra:W.length?`<h3>${W.length} cụm bạn đã học</h3>${dsCum(W)}${moi.length>1?`<div class="btns">${nut('luuhet','mark',`Lưu cả ${moi.length} cụm vào sổ từ`,'line')}</div>`:''}`:''}) };
  const giuCum=w=>{ if(findCard(w.k)) return; const x=b.C[w.i]?cauCua(w):{t:'',vi:''}; keepWord({w:w.k,m:w.vi,en:x.t,vi:x.vi,src:v.t,note:w.n}) };
  acts(root,{
    chang:o=>{ const k=o.dataset.g; di(/^\d+$/.test(k)?+k:k) }, buoc:o=>di(g,+o.dataset.k), luot:o=>nghe3(+o.dataset.k),
    batdau:()=>{ if(!het&&xem>=(v.sec||1e9)*.5) tinhLan(0); di(1) }, vietlai:()=>mxBai.lai(b,s), dongy:()=>{ dongY=true; mxBai.can(b,s); ve() },
    nhac:()=>{ if(tube.on()) return tube.pause(); if(viec==='dung') return bu===2?nghe3(lu):di(g,bu); if(viec==='xong'&&bu===0) return di(g,0); tube.chay() },
    xemlai:()=>di(g,0), tudau:()=>nghe3(0), lai:()=>bu===3?doTai(i):nghia(i), cham:()=>bu===3?doTai(i,true):nghia(i,true), noi:()=>{ ngat(); const x=cauCua(doan().w[i]); viec='xong'; pdNoi(x,()=>tube.doan(x.p,x.q)) },
    tiep:()=>bu===0?di(g,doan().w.length?1:2):bu===1?nghia(i+1):bu===2?di(g,3):bu===3?(de[i].chon===undefined&&(de[i].chon=''),doTai(i+1)):di(sau()),
    chon:o=>chon(+o.dataset.k), luu:o=>{ const w=(ket||doan().w)[+o.dataset.k]; findCard(w.k)?toast('Cụm này đã có trong sổ từ.'):(giuCum(w),toast('Đã lưu vào sổ từ.')); if(ket){ o.setAttribute('aria-pressed','true'); o.innerHTML=ico('check') } else { clearTimeout(tHen); hen=0; ve() } },
    luuhet:o=>{ ket.forEach(giuCum); o.disabled=true; o.innerHTML=ico('check')+'<span>Đã lưu, mai app hỏi lại</span>'; $$('.phr .ib',el).forEach(x=>{ x.setAttribute('aria-pressed','true'); x.innerHTML=ico('check') }) },
    nghi:()=>{ const n=Object.keys(diem).length, c=b.P.length-g; xong(`Xong ${n} đoạn`,c>0?`Còn ${c} đoạn. Lần sau mở phim này là học tiếp ngay.`:'Còn lượt xem cả phim không chữ. Lần sau mở lại là tới đó ngay.',b.P.slice(0,g).flatMap(p=>p.w)) }, daxem:()=>{ if(!het) tinhLan(2); het=true; tube.pause(); xoay.roi(); ve() },
    rate:o=>{ const pct=+o.dataset.p, K=Object.values(diem); addPt('und',pct); mut('videos',key,x=>{ x.done=x.done||TODAY; x.pct=pct; x.lapN=0; x.lapDay=''; delete x.lapOk; x.mx={g:'xong',ok:diem,t:0,d:TODAY} }); cur.step??=planOf(TODAY).find(x=>x.a===key)||null; // phim này có trong bài hôm nay thì bước đó cũng xong luôn
      xong('Mổ xẻ xong cả phim',esc(`${K.length?`Đố tai đúng ${Math.round(avg(K))}%. `:''}Hiểu ${o.textContent.toLowerCase()}. ${pct<60?'Phim này còn khó. Vài hôm nữa mở lại nghe thêm một lượt nhé.':pct<80?'Đúng tầm rồi. Cuối tuần nghe lại một lần là chắc.':'Tai bạn theo kịp phim thật rồi đó.'}`),b.P.flatMap(p=>p.w)) }});
  // chạm vào chữ để xem nghĩa thì phim dừng; chạm chỗ nào khác nút đang tự bấm thì thôi đếm
  const cham=e=>{ const w=e.target.closest('.mxt [data-pw]'); if(w){ tube.pause(); wordSheet(w.dataset.pw) } }, ngung=e=>{ if(hen&&!e.target.closest('.hent')) giu() }; el.addEventListener('click',cham); el.addEventListener('pointerdown',ngung,{passive:true});

  const moLai=()=>{ if(viec!=='mo'||!s||!b) return; if(M.g==='ca'?b.P.length:b.P[M.g-1]) di(M.g); else if(!b.ac&&(s.xong||s.kd||s.loi)||b.ac&&b.P.length){ viec='chay'; ve() } };
  phim(M?M.g==='ca'?'':'hai':'hai',M?.t||0); ve(); let sanS=false;
  const moi=()=>{ if(!song()) return; if(s&&b){ mxBai.xem(b,s); if(dongY) mxBai.can(b,s,viec==='cho'||laDoan()&&g>=b.P.length-1) } moLai(); if(viec==='cho'&&laDoan()&&doan()) return di(g); if(!sanS&&g===0&&b?.P.length&&!b.ac&&viec==='chay'){ sanS=true; if((daXem||dai)&&!M||het) return henDi(9000,()=>di(1)) } ve() }; // phim đã xem rồi: đọc xong câu chuyện là vào mổ xẻ luôn
  const bo1=phu.theo(id,tep?'':v.t,x=>{ s=x; moi() }), bo2=mxBai.theo(id,x=>{ b=x; moi() });
  // cụm nào đang được nói thì sáng lên; nút phát theo đúng tình trạng của phim
  const tk=setInterval(()=>{ if(!song()) return clearInterval(tk); const on=tube.on(); if(on!==ngoi){ ngoi=on; if(laDoan()&&(bu===0||bu===2)) ve() } if(laDoan()&&bu===2&&viec==='chay'&&doan()){ const t=tube.luc(); $$('.mxk li',T).forEach(x=>{ const c=b.C[doan().w[+x.dataset.k].i]; x.classList.toggle('on',t>=c.a-.1&&t<=c.b+.2); x.classList.toggle('qua2',t>c.b+.2) }) } },150);
  return ()=>{ lan++; clearTimeout(tHen); clearInterval(tk); bo1(); bo2(); tube.close(); el.removeEventListener('click',cham); el.removeEventListener('pointerdown',ngung) };
}};

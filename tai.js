// Luyện tai, nghe ngược, nghe lặp: cả ba đều dùng cảnh phim người thật trong canh.js, không dùng giọng máy.

// ---- luyện tai từng kỹ năng nhỏ (micro-skills) ----
// Mỗi buổi 8 câu của một kỹ năng, câu hỏi tự sinh từ lời thoại thật: câu từng sai quay lại trước, rồi tới câu ít gặp nhất.
// DB.prog.tai: n số buổi, p phần trăm các buổi gần đây, last ngày luyện gần nhất, bad câu đang sai, seen số lần đã gặp
const TAI = [
 ['noi','Nối âm, nuốt âm','pick it up nghe dính thành một từ','Nghe người ta nói thật, rồi chọn cụm từ nằm ở chỗ trống.','link'],
 ['yeu','Từ nhỏ đọc lướt','and, to, of, can chỉ còn một hơi','Nghe người ta nói thật, rồi chọn từ nhỏ nằm ở chỗ trống.','slow'],
 ['cuoi','Âm cuối đổi nghĩa','friend hay friends, want hay wanted','Để ý chút xíu âm ở cuối từ. Bạn nghe được từ nào?','ear'],
 ['am','Âm gần giống nhau','live hay leave, bed hay bad','Nghe cả câu, rồi chọn đúng từ người ta vừa nói.','mic'],
 ['so','Số, giờ, giá tiền','fifteen hay fifty, 7 giờ hay 11 giờ','Nghe câu, rồi gõ con số bạn nghe được.','list'],
 ['xep','Xếp lại câu','nghe rồi bấm từng từ theo đúng thứ tự','Nghe câu, rồi bấm các từ theo đúng thứ tự. Có vài từ thừa.','text'],
 ['y','Bắt ý nhanh','nghe một lần là hiểu ý cả câu','Nghe rồi chọn đúng ý. Không cần nghe ra từng chữ.','bolt'],
];
const TAIO = {noi:'k<i class="tie">‿</i>i',yeu:'of',cuoi:'-s',am:'i/ee',so:'15',xep:'123',y:'!?'}; // chữ trên ô của từng kỹ năng
const taiOf = id=>TAI.find(x=>x[0]===id);
// đi hết bảy kỹ năng một vòng, sau đó ưu tiên chỗ yếu và chỗ lâu chưa luyện
function nextTai(){ const p=doc('prog','tai')||{}, first=TAI.find(x=>!p.n?.[x[0]]); if(first) return first[0]; const w=x=>avg((p.p?.[x[0]]||[]).slice(-3))-3*ddiff(p.last?.[x[0]]||YEAR0,TODAY); return [...TAI].sort((a,b)=>w(a)-w(b))[0][0] }
// kỹ năng còn yếu: ba buổi gần nhất chưa tới 80%, cho trang Tiến bộ và cho Claude biết
const taiYeu = ()=>{ const p=doc('prog','tai')?.p||{}; return TAI.filter(x=>p[x[0]]?.length).map(x=>({id:x[0],t:x[1],p:Math.round(avg(p[x[0]].slice(-3)))})).filter(x=>x.p<80).sort((a,b)=>a.p-b.p).slice(0,3) };

// từ nhỏ -> các từ tai hay nghe nhầm thành
const NHAM = {a:['the','her'],an:['the','and'],the:['a','this'],and:['in','or'],in:['and','on'],on:['in','and'],at:['that','in'],of:['have','off'],to:['the','a'],for:['from','of'],from:['for','of'],can:["can't",'could'],"can't":['can','could'],are:['were','or'],was:['is','were'],were:['are','was'],is:['was','as'],he:['she','it'],she:['he','they'],him:['them','it'],them:['him','then'],his:['this','her'],her:['his','the'],you:['he','we'],your:['you','her'],our:['are','your'],do:['did','to'],did:['do','would'],does:['did','was'],have:['had','of'],has:['is','had'],had:['have','has'],will:['would','well'],would:['will','could'],could:['can','would'],should:['could','would'],but:['that','and'],or:['are','and'],as:['is','at'],than:['then','that'],that:['this','at'],this:['that','these'],it:['he','that'],we:['he','they'],they:['he','there'],with:['when','of'],my:['me','your'],me:['my','him'],some:['the','same'],if:['of','it'],be:['been','me'],been:['be','in'],there:['they','here'],"i'm":['I','and'],"it's":['is','that'],"don't":["didn't",'do'],"didn't":["don't",'did'],"isn't":["wasn't",'is'],"we're":['were','we'],"you're":['your','you'],"he's":['his','she’s'],"she's":["he's",'she'],"that's":["that",'it’s']};
const hoaDau = (w,mau)=>/^[A-Z]/.test(mau)&&!/^I('|$)/.test(w)?w[0].toUpperCase()+w.slice(1):w, boDau = w=>w.replace(/^[^\w'$]+|[^\w'%]+$/g,'');
// các dạng khác của một từ chỉ khác âm cuối: friend, friends; want, wanted
function dangKhac(w){
  const has=x=>!!ipaOf(x)||Object.hasOwn(NGHIA,x), O=new Set(); if(w.length<3||NHAM[w]||/'/.test(w)) return [];
  const goc=[w.replace(/ies$/,'y'),w.replace(/es$/,''),w.replace(/s$/,''),w.replace(/ied$/,'y'),w.replace(/ed$/,''),w.replace(/d$/,'')].find(x=>x!==w&&x.length>2&&has(x)&&!/ss$/.test(w)), b=goc||w;
  for(const x of [b,/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':/(s|x|ch|sh)$/.test(b)?b+'es':b+'s',/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':/e$/.test(b)?b+'d':b+'ed']) if(x!==w&&(x===b||has(x))) O.add(x); return [...O];
}
// cặp từ chỉ khác nhau một âm mà người Việt hay lẫn
const LAN = [['iː','ɪ'],['e','æ'],['æ','ʌ'],['ʌ','ɑː'],['ʊ','uː'],['ɔː','oʊ'],['eɪ','e'],['θ','t'],['θ','s'],['ð','d'],['ð','z'],['ʃ','s'],['ʃ','tʃ'],['dʒ','tʃ'],['dʒ','z'],['v','b'],['v','w'],['l','r'],['l','n'],['p','b'],['p','f'],['t','d'],['k','ɡ'],['s','z'],['n','ŋ'],['aʊ','ʌ'],['ɜː','ɔː']];
let ghepAm=null; const XUNG=/^(ms|mr|mrs|miss|dr)$/;
const ganGiong = w=>{
  if(!ghepAm){ ghepAm=new Map(); for(const x of Object.keys(NGHIA)) if(/^[a-z]{2,}$/.test(x)){ const p=phones(ipaOf(x)).join(' '); if(p){ const L=ghepAm.get(p)||[]; L.push(x); ghepAm.set(p,L) } } }
  const P=phones(ipaOf(w)), O=[]; if(P.length<2) return O; const thu=q=>{ const x=(ghepAm.get(q.join(' '))||[]).find(x=>x!==w&&!NHAM[x]&&!XUNG.test(x)); if(x&&!O.includes(x)) O.push(x) }; // mỗi cách đọc chỉ lấy một từ
  P.forEach((p,i)=>LAN.forEach(([a,b])=>{ if(p===a||p===b) thu([...P.slice(0,i),p===a?b:a,...P.slice(i+1)]) })); return O;
};
const SOCHU = {two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
// mọi câu hỏi có thể đặt cho một câu thoại, theo từng kỹ năng. o: vị trí từ bị giấu
const HOI = {
  noi(x){ const W=x.t.split(/\s+/), S=soi(x.t), O=[]; if(S.length!==W.length) return O; for(let i=0;i+1<W.length;i++){ if(!S[i].n) continue; const j=S[i+1].n&&i+2<W.length?i+2:i+1, C=W.slice(i,j+1).map(boDau), k=C.map(clean); if(k.some((w,q)=>isName(C[q],q+i))||C.join('').length<5) continue;
      const D=[]; k.forEach((w,q)=>(NHAM[w]||[]).forEach(n=>D.push(C.map((y,z)=>z===q?hoaDau(n,y):y).join(' ')))); if(C.length>2&&NHAM[k[1]]) D.push([C[0],C[2]].join(' ')); k.forEach((w,q)=>{ const d=dangKhac(w)[0]; if(d) D.push(C.map((y,z)=>z===q?hoaDau(d,y):y).join(' ')) }); const a=C.join(' '), U=[...new Set(D)].filter(y=>y.toLowerCase()!==a.toLowerCase());
      if(U.length>1) O.push({o:[i,j],a,op:shuffle(U).slice(0,2),why:`Âm cuối của ${C[0]} dính sang ${C[1]}${j>i+1?`, rồi ${C[1]} dính sang ${C[2]}`:''}, nên nghe liền thành một từ.`}); i=j } return O },
  yeu(x){ const W=x.t.split(/\s+/); return W.flatMap((w,i)=>{ const b=boDau(w), k=clean(w); return NHAM[k]&&W.length>3&&(i||/^(can|do|did|does|is|are)$/.test(k))&&i<W.length-1&&!/[.!?]$/.test(w)?[{o:[i,i],a:b,op:NHAM[k].map(n=>hoaDau(n.replace('’',"'"),b)),why:ipaOf(k)&&LUOT.has(k)?`${b} đứng giữa câu thì đọc lướt rất nhanh, gần như mất tiếng.`:''}]:[] }) },
  cuoi(x){ const W=x.t.split(/\s+/); return W.flatMap((w,i)=>{ const b=boDau(w), k=clean(w); if(W.length<4||isName(b,i)) return []; const D=dangKhac(k); return D.length&&/(s|ed|[^aeiouy])$/.test(k)?[{o:[i,i],a:b,op:D.slice(0,2).map(d=>hoaDau(d,b)),why:/ed$/.test(k)?'Có âm t hoặc d rất nhẹ ở cuối: chuyện đã xảy ra rồi.':/s$/.test(k)?'Có hơi xì ra ở cuối từ.':'Cuối từ không có hơi xì, cũng không có âm t, d.'}]:[] }) },
  am(x){ const W=x.t.split(/\s+/); return W.flatMap((w,i)=>{ const b=boDau(w), k=clean(w); if(W.length<3||NHAM[k]||XUNG.test(k)||isName(b,i)||!/^[a-z]{2,8}$/.test(k)) return []; const D=ganGiong(k); return D.length?[{o:[i,i],a:b,op:shuffle(D).slice(0,2).map(d=>hoaDau(d,b)),ipa:1}]:[] }) },
  so(x){ const W=x.t.split(/\s+/), I=W.flatMap((w,i)=>{ const k=clean(w).replace(/[^a-z0-9:.]/g,''), n=/^\$?\d[\d:.,]*(am|pm|%)?$/.test(boDau(w).replace(/[.,]$/,''))?boDau(w).replace(/[$,%]|am|pm/g,'').replace(/[.]$/,''):SOCHU[k]?String(SOCHU[k]):''; return n?[{o:[i,i],a:n}]:[] }); return I.length===1&&W.length>2&&!/\d-\d/.test(x.t)?[{...I[0],type:'num'}]:[] },
  xep(x){ const W=x.t.split(/\s+/); if(W.length<4||W.length>9||/["…]|\.\.\./.test(x.t)) return []; const K=W.map(boDau), T=[...new Set(K.flatMap(w=>NHAM[clean(w)]||[]).map(w=>w.replace('’',"'")))].filter(w=>!K.some(y=>y.toLowerCase()===w.toLowerCase())); if(!T.length) return []; return [{o:[-1,-1],a:K.join(' '),type:'xep',W:K,T:shuffle(T).slice(0,W.length>6?2:1)}] },
  y(x){ return x.vi&&wordsOf(x.t).length>=4?[{o:[-1,-1],a:x.vi,viet:1}]:[] }
};
// lấy câu từ các tập đã học và mấy tập sắp tới. Câu có con số thì ít, nên nghe số tìm rộng hơn và chỉ tìm ở tập có số, để buổi nào cũng đủ câu. Trên claude.ai mỗi tập phải tải trọn nên chỉ lấy hai tập một buổi, thiếu câu mới lấy thêm
function nguonTai(id){
  const bad=Object.keys(doc('prog','tai')?.bad||{}).map(k=>k.split('|')).filter(p=>p[0]===id&&CANH[p[1]]).map(p=>p[1]), at=voaIdx(), A=VOA.slice(0,Math.max(id==='so'?22:8,at+5)).map(v=>v.id).filter(k=>CANH[k]&&(id!=='so'||cauThat(k).some(x=>HOI.so(x).length)));
  if(SOLO) return [...new Set([...A,...bad])];
  const K=new Set([...bad.slice(0,1),...shuffle(A.slice(-10)),...shuffle(A)]), R=[]; let c=0; for(const k of K){ if(R.length>=6||(R.length>1&&c>=8)) break; R.push(k); c+=cauThat(k).filter(x=>HOI[id](x).length).length } return R;
}
function cauTai(id,n=8){
  const p=doc('prog','tai')||{}, bad=p.bad||{}, seen=p.seen||{}, L=nguonTai(id).flatMap(cauThat), A=shuffle(L.flatMap(x=>HOI[id](x).map(q=>({...q,x,k:`${id}|${x.key}|${x.i}|${q.o[0]}`}))));
  const B=A.filter(q=>bad[q.k]).slice(0,n/2), co=new Set(B.map(q=>q.x.key+q.x.i)), C=A.filter(q=>!co.has(q.x.key+q.x.i)).sort((a,b)=>(seen[a.k]||0)-(seen[b.k]||0)), D=[]; for(const q of C){ if(D.length>=n-B.length) break; const t=q.x.key+q.x.i; if(co.has(t)) continue; co.add(t); D.push(q) }
  const Q=shuffle([...B,...D]); if(id==='y') Q.forEach(q=>{ const far=[...new Map(shuffle(L.filter(y=>y.vi&&y.vi.toLowerCase()!==q.a.toLowerCase()&&y.t!==q.x.t)).map(y=>[y.vi.toLowerCase(),y])).values()].sort((a,b)=>Math.abs(a.vi.length-q.a.length)-Math.abs(b.vi.length-q.a.length)); q.op=shuffle(far.slice(0,8)).slice(0,2).map(y=>y.vi) });
  return Q.map(q=>q.type?q:{...q,op:shuffle([q.a,...q.op])});
}
// con số: gõ 645, 6:45 hay 6h45 đều được; 4.5 cũng là 4.50
const soDung = (a,b)=>{ const d=t=>String(t).replace(/\D/g,'').replace(/^0+(?=\d)/,''), f=t=>parseFloat(String(t).replace(',','.').replace(/[^\d.]/g,'')); return !!d(b)&&(d(a)===d(b)||d(a)===d(b)+'00'||(/\./.test(a)&&f(a)===f(b))) };
ROOMS.tai={open(root,id){
  const T=taiOf(id); if(!T) return taiList(root); let Q=cauTai(id), i=0, pick=null, sai='', heard=false, xep=[]; const hit=[]; if(!Q.length) return lost(root);
  const el=frame(root,{title:T[1],sk:'nghe',lead:`${Q.length} câu, khoảng ${Math.max(1,Math.round(Q.length/2))} phút. ${T[3]}`,back:cur.step?null:['#tai','Các kỹ năng']});
  el.innerHTML='<p class="cnt"></p><div class="kp"></div><div class="duoi"></div>'; const kp=$('.kp',el), d=$('.duoi',el);
  const dung=q=>q.type==='num'?soDung(q.a,pick):q.type==='xep'?pick.toLowerCase()===q.a.toLowerCase():pick===q.a;
  const cau=(q,x)=>q.x.t.split(/\s+/).map((w,k)=>k<q.o[0]||k>q.o[1]?esc(w):k===q.o[0]?x+esc(q.x.t.split(/\s+/)[q.o[1]].match(/[^\w'%]*$/)[0]):'').filter(Boolean).join(' ');
  const cho='<span class="ho" role="img" aria-label="chỗ trống"></span>';
  const after=q=>{ const ok=dung(q); return `<p class="verdict" role="status">${ok?`<b>Đúng.</b>${hit.at(-1)<1?' Nghe lần hai là ra.':''}`:`<b>Chưa đúng.</b> ${q.type==='num'?`Bạn gõ ${esc(pick)}, đúng là <b>${esc(q.a)}</b>.`:q.type==='xep'?`Bạn xếp: <span lang="en">${esc(pick)}</span>`:q.viet?'':`Bạn chọn <span lang="en">${esc(pick)}</span>, đúng là <b lang="en">${esc(q.a)}</b>.`}`}</p>
    <p class="en">${id==='noi'?soiHTML(q.x.t):q.o[0]>=0?cau(q,`<mark>${esc(q.x.t.split(/\s+/).slice(q.o[0],q.o[1]+1).join(' ').replace(/[^\w'%]+$/,''))}</mark>`):plainWords(q.x.t)}</p>${q.x.vi?`<p class="vi">${esc(q.x.vi)}</p>`:''}${q.why?`<p class="tip">${esc(q.why)}</p>`:''}
    <div class="btns">${q.o[0]>=0&&q.x.w?`<button type="button" class="btn soft sm" data-act="cho">${ico('ear')}<span>Nghe riêng chỗ đó</span></button>`:''}<button type="button" class="btn soft sm" data-act="canh">${ico('film')}<span>Xem cả cảnh</span></button></div>
    <div class="btns"><button type="button" class="btn big" data-act="next">${ico('next')}<span>${i+1<Q.length?'Câu tiếp':'Xem kết quả'}</span></button></div>` };
  const draw=()=>{ const q=Q[i], xong=pick!==null; $('.cnt',el).textContent=`Câu ${i+1} trong ${Q.length}`;
    d.innerHTML=`<div class="btns nho2"><button type="button" class="btn ${heard?'soft':''} sm" data-act="nghe">${ico(heard?'redo':'play')}<span>${heard?'Nghe lại':'Nghe'}</span></button><button type="button" class="btn soft sm" data-act="cham">${ico('slow')}<span>Nghe chậm</span></button></div>${xong?after(q):`${q.o[0]>=0&&q.type!=='num'?`<p class="en">${cau(q,cho)}</p>`:q.type==='num'?`<p class="en">${cau(q,cho)}</p>`:''}
      ${q.type==='num'?`${sai?`<p class="note" role="status">Bạn gõ ${esc(sai)}, chưa đúng. Nghe lại rồi sửa nhé.</p>`:''}<form class="dict"><label class="vh" for="tg">Con số</label><input id="tg" class="tx" inputmode="numeric" placeholder="Gõ số bạn nghe được" autocomplete="off"><button class="btn big">Kiểm tra</button></form><p class="tip">Chỉ cần gõ chữ số, ví dụ 6:45 gõ là 645.</p>`
      :q.type==='xep'?`<p class="xepo" lang="en">${xep.map((k,n)=>`<button type="button" class="w" data-act="bo" data-n="${n}">${esc(q.O[k])}</button>`).join(' ')||'<span class="tip">Bấm các từ ở dưới theo thứ tự bạn nghe được.</span>'}</p><div class="xepw" lang="en">${q.O.map((w,k)=>`<button type="button" class="opt" data-act="${heard?'them':'doi'}" data-k="${k}" ${xep.includes(k)?'disabled':heard?'':'aria-disabled="true"'}>${esc(w)}</button>`).join('')}</div>`
      :`<div class="opts ${q.viet||q.op[0].length>18?'dai':q.op.length===3&&q.op.every(t=>t.length<10)?'ba3':''}">${q.op.map((o,k)=>`<button type="button" class="opt" data-act="${heard?'pick':'doi'}" data-k="${k}" ${heard?'':'aria-disabled="true"'}><b ${q.viet?'':'lang="en"'}>${esc(o)}</b>${q.ipa&&ipaOf(o)?`<small class="ipa">/${esc(ipaOf(o))}/</small>`:''}</button>`).join('')}</div>`}`}` };
  const mo=()=>{ const q=Q[i]; if(q.type==='xep') q.O??=shuffle([...q.W,...q.T]); kp.innerHTML=phimBox(q.x.key,'dinh nho'); canh.open($('.phim',kp),q.x.key,hinhCho([q.x])) };
  // nghe được nửa câu là cho trả lời, không bắt chờ hết
  const phat=async(rate=1,a,b)=>{ if(canh.on()) return canh.stop(); const q=Q[i], r=await canh.play(a??q.x.a,b??q.x.b,{rate}); if(!el.isConnected||Q[i]!==q) return; if(r===null) return toast('Chưa tải được đoạn phim. Xem lại mạng rồi bấm lần nữa.'); if(!heard){ const v=$('#tg',d)?.value; heard=true; if(pick===null){ draw(); const f=$('#tg',d); if(f){ f.value=v||''; if(!isPhone) f.focus({preventScroll:true}) } } } };
  const cham1=(q,v)=>{ hit.push(v); mut('prog','tai',p=>{ p.seen??={}; p.bad??={}; p.seen[q.k]=(p.seen[q.k]||0)+1; if(v<1) p.bad[q.k]=1; else delete p.bad[q.k]; const S=Object.keys(p.seen); if(S.length>900) S.slice(0,300).forEach(k=>{ if(!p.bad[k]) delete p.seen[k] }) }) };
  const tra=v=>{ if(cur.step) lockPlan(); const q=Q[i]; pick=v; dungSai(dung(q)); if(dung(q)) cham1(q,sai?.5:1); else if(q.type==='num'&&!sai){ sai=v; pick=null; draw(); canh.stop(); return phat() } else cham1(q,0); draw(); $('[data-act=next]',d)?.focus({preventScroll:true}); $('.verdict',d)?.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'}) };
  el.onsubmit=e=>{ e.preventDefault(); const v=$('#tg',el)?.value.trim(); if(!v) return toast('Gõ con số bạn nghe được đã.'); tra(v) };
  const end=()=>{ const p=Math.round(avg(hit)*100), was=doc('prog','tai')?.p?.[id]?.at(-1); mut('prog','tai',x=>{ x.n??={}; x.p??={}; x.last??={}; x.n[id]=(x.n[id]||0)+1; (x.p[id]??=[]).push(p); if(x.p[id].length>12) x.p[id].shift(); x.last[id]=TODAY }); addPt('tai',p); const m=Q.filter((_,k)=>hit[k]<1); canh.close();
    finish(el,{diem:p,title:`Đúng ${num1(sum(hit))}/${Q.length} câu`,line:esc((p>=90?'Tai bạn bắt được chỗ này rồi.':p>=60?'Đang quen dần. Câu nào sai sẽ quay lại buổi sau.':'Chỗ này khó với ai mới tập. Câu nào sai sẽ quay lại buổi sau.')+(was===undefined?'':was===p?' Bằng lần trước.':` Lần trước đúng ${was}%, lần này ${p}%.`)),
      extra:`${m.length?`<h3>Nghe lại mấy câu vừa sai</h3><div class="kp"></div><ul class="phr">${m.map(q=>`<li><span><b lang="en">${esc(q.x.t)}</b>${q.x.vi?`<small>${esc(q.x.vi)}</small>`:''}</span><button type="button" class="ib" data-act="lai" data-i="${Q.indexOf(q)}" aria-label="Nghe câu này">${ico('play')}</button></li>`).join('')}</ul>`:''}<div class="btns"><button type="button" class="btn line" data-act="again">Làm thêm một lượt</button><a class="btn line" href="#tai">Kỹ năng khác</a></div>`}) };
  const lam=()=>{ pick=null; sai=''; heard=false; xep=[]; mo(); draw(); scrollTo(0,0); phat() };
  acts(root,{phat:()=>phat(),doi:()=>{ if(canh.on()) return; toast('Nghe trước rồi chọn nhé.'); phat() },nghe:()=>{ canh.stop(); phat() },cham:()=>{ canh.stop(); phat(.72) },pick:b=>tra(Q[i].op[b.dataset.k]),
    them:b=>{ const q=Q[i]; if(xep.length<q.W.length) xep.push(+b.dataset.k); if(xep.length===q.W.length) return tra(xep.map(k=>q.O[k]).join(' ')); draw() },bo:b=>{ xep.splice(+b.dataset.n,1); draw() },
    cho:()=>{ const {x,o}=Q[i]; canh.stop(); phat(.8,Math.max(x.a,x.a+x.w[o[0]]-.12),x.w[o[1]+1]!==undefined?x.a+x.w[o[1]+1]+.08:x.b) },
    canh:()=>{ const x=Q[i].x, L=canhCua(x.key).find(c=>c.some(y=>y.i===x.i)); canh.stop(); phat(1,L[0].a,L.at(-1).b) },
    lai:async b=>{ const x=Q[b.dataset.i].x, k=$('.end .kp',el); if(k.dataset.k!==x.key){ k.dataset.k=x.key; k.innerHTML=phimBox(x.key,'nho'); canh.open($('.phim',k),x.key,x.a) } canh.stop(); canh.play(x.a,x.b) },
    next:()=>{ canh.stop(); i++; if(i>=Q.length) return end(); lam() },again:()=>{ el.innerHTML='<p class="cnt"></p><div class="kp"></div><div class="duoi"></div>'; ROOMS.tai.open(root,id) }});
  el.addEventListener('click',e=>{ const b=e.target.closest('[data-pw]'); if(b) wordSheet(b.dataset.pw) }); mo(); draw(); return ()=>canh.close();
}};
function taiList(root){
  const p=doc('prog','tai')||{}, nx=taiOf(nextTai()), el=frame(root,{title:'Luyện tai từng kỹ năng',sk:'nghe',lead:'Nghe không ra thường chỉ vì vài chỗ nhỏ: âm dính nhau, từ đọc lướt, con số. Luyện riêng từng chỗ, mỗi buổi 8 câu, toàn người thật nói trong phim.',back:['#nghe','Nghe']});
  el.innerHTML=`<a class="btn big" href="#tai-${nx[0]}">${ico('play')}<span>Luyện: ${esc(nx[1])}</span></a><ul class="rows card">${TAI.map(([k,t,d])=>{ const L=(p.p?.[k]||[]).slice(-3), v=L.length?Math.round(avg(L)):null; return `<li><a href="#tai-${k}"><span class="ic sk-nghe oc" aria-hidden="true"><span>${TAIO[k]}</span></span><span class="tx1"><b>${esc(t)}</b><small>${esc(d)}</small></span><span class="mn">${v===null?'':`đúng ${v}%`}</span></a></li>` }).join('')}</ul>`; root.onclick=null;
}

// ---- các cảnh để nghe đi nghe lại ----
// khoá: v1-7.3 là một cảnh, v1-7 là cả tập. Nhiều cảnh thì nối bằng dấu phẩy
const doanCua = key=>String(key||'').split(',').flatMap(k=>{ const [b,,co]=catKhoa(k); return co?motCanh(k):cauThat(b) });
const tenDoan = key=>{ const K=String(key||'').split(','), [b,c,co]=catKhoa(K[0]); return co?`${tenTap(b)}, cảnh ${K.map(k=>catKhoa(k)[1]+1).join(' và ')}`:tenTap(b) };
// danh sách từng câu, dùng chung cho nghe ngược và nghe lặp. mode: en, vi hoặc no; open: câu đã mở ra khi đang giấu chữ
const dongHTML = (L,{mode='en',on=-1,open=null,lock=false}={})=>`<ol class="ll ${mode}">${L.map((x,i)=>{ const see=mode!=='no'||open?.has(i); return `<li class="${i===on?'on':''} ${open?.has(i)?'kho':''}" data-i="${i}">${see?`<button type="button" class="ib" data-act="cau" data-i="${i}" aria-label="Nghe câu ${i+1}">${ico('play')}</button><div>${mode==='vi'?`<p class="vi">${esc(x.vi||'…')}</p>`:`<p class="en">${soiHTML(x.t)}</p>${open?.has(i)&&x.vi?`<p class="vi">${esc(x.vi)}</p>`:''}`}</div>`:`<button type="button" class="kin" data-act="mo" data-i="${i}" ${lock?'disabled':''}><b>Câu ${i+1}</b><span></span></button>`}</li>` }).join('')}</ol>`;
// tô câu đang đọc; chỉ cuộn theo khi người học vẫn đang nhìn chỗ đó
const inView = x=>{ const r=x.getBoundingClientRect(); return r.bottom>0&&r.top<innerHeight };
const dongOn = (el,i)=>{ const was=$('.ll>li.on',el), theo=!was||inView(was); $$('.ll>li',el).forEach(x=>x.classList.toggle('on',+x.dataset.i===i)); if(i>=0&&theo&&!document.hidden) $(`.ll>li[data-i="${i}"]`,el)?.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'}) };
// thanh nút dính ở đáy màn hình
const thanhNut = (btns,c='')=>`<div class="gan ${c}"><div class="btns">${btns}</div></div>`;
// các tập để chọn: vài tập vừa học, rồi mấy tập kế tiếp
const chonCanh = (h,ghi)=>{ const vi=Math.max(0,voaIdx()-6), L=VOA.slice(vi,vi+14).filter(v=>CANH[v.id]); return L.map((v,n)=>{ const C=canhCua(v.id); return `<details class="tapx" ${n===Math.min(voaIdx(),6)?'open':''}><summary lang="en"><span class="ap">${vidPhoto(vid(v.id))}</span>${esc(v.t)}</summary><ul class="rows">${C.map((c,j)=>{ const k=`${v.id}.${j+1}`; return `<li><a href="#${h}-${k}"><span class="ap">${hinhCanh(k)}</span><span class="tx1"><b>Cảnh ${j+1}</b><small lang="en">${esc(c[0].t)}</small></span><span class="mn">${esc(ghi(k)||daiCanh(c)+' giây')}</span></a></li>` }).join('')}</ul></details>` }).join('') };

// ---- nghe ngược (reverse listening): hiểu ý trước, nhìn chữ sau, cuối cùng chỉ còn hình và tiếng ----
// DB.prog.nguoc[cảnh]: d ngày làm, ok số câu nghe ra, n số câu, hard các câu chưa nghe ra
const nguocOf = k=>doc('prog','nguoc')?.[k];
function nextNguoc(){ const L=[...lastDone('voa',6),nextVoa()].filter(k=>CANH[k]).flatMap(k=>canhCua(k).map((_,j)=>`${k}.${j+1}`)); if(!L.length) return 'v1-1.1'; return L.find(k=>!nguocOf(k))||[...L].sort((a,b)=>nguocOf(a).d<nguocOf(b).d?-1:1)[0] }
const NGUOC = [['Hiểu ý trước','Mắt đọc tiếng Việt, tai nghe tiếng Anh. Chưa cần nghe ra từng chữ.'],['Nối tiếng với chữ','Giờ nhìn tiếng Anh và nghe lại. Để ý chỗ dính nhau, chỗ đọc lướt.'],['Chỉ còn hình và tiếng','Xem trọn cảnh mà không có chữ nào. Xong thì bấm vào câu nào chưa nghe ra.']];
ROOMS.nguoc={open(root,key){
  if(!key){ const nx=nextNguoc(), el=frame(root,{title:'Nghe ngược',sk:'nghe',lead:'Bình thường bạn nghe rồi mới đoán ý. Ở đây làm ngược lại: hiểu ý trước, nhìn chữ sau, cuối cùng chỉ xem và nghe. Khoảng 5 phút một cảnh.',back:['#nghe','Nghe']}); el.innerHTML=`<a class="btn big" href="#nguoc-${nx}">${ico('play')}<span>Nghe ngược: ${esc(tenDoan(nx))}</span></a><h2>Chọn cảnh khác</h2>${chonCanh('nguoc',k=>{ const x=nguocOf(k); return x?`${x.ok}/${x.n} câu`:'' })}`; root.onclick=null; return }
  if(/^[lr]-/.test(key)) key=nextNguoc(); // lịch học lưu từ bản cũ còn ghi bài đọc bằng giọng máy
  if(!/\./.test(key)) key+='.1'; const L=motCanh(key); if(!L.length) return lost(root); const el=frame(root,{title:'Nghe ngược',sk:'nghe',lead:`${esc(dot(tenDoan(key)))} Ba lượt: có tiếng Việt, có tiếng Anh, rồi không có chữ nào.`,back:cur.step?null:['#nguoc','Nghe ngược']});
  let r=0, on=-1, at=0; const xong=[false,false,false], kho=new Set(), k0=L[0].key, C=canhCua(k0).length, c0=catKhoa(key)[1];
  el.innerHTML=phimBox(k0,'dinh nho')+'<div class="duoi"></div>'; const d=$('.duoi',el); canh.open($('.phim',el),k0,hinhCho(L));
  const nhan=()=>canh.on()&&on>=0?'Dừng':at?'Xem tiếp':xong[r]?'Xem lại':'Xem cả cảnh';
  const draw=()=>{ d.innerHTML=`<ol class="rounds">${NGUOC.map(([t],k)=>`<li class="${k<r?'done':k===r?'now':''}" ${k===r?'aria-current="step"':''}>${t}</li>`).join('')}</ol><p class="lead2">${xong[r]&&r===2?'Câu nào chưa nghe ra thì bấm vào để xem chữ. Nghe ra hết thì bấm Xong.':NGUOC[r][1]}</p>
    ${dongHTML(L,{mode:['vi','en','no'][r],on,open:r===2?kho:null,lock:!xong[2]})}${r===1?SOINOTE:''}
    ${thanhNut(`<button type="button" class="btn ${xong[r]?'soft':'big'}" data-act="nghe">${ico(on>=0?'stop':'play')}<span>${nhan()}</span></button>${xong[r]?`<button type="button" class="btn big" data-act="next">${ico(r<2?'next':'check')}<span>${r<2?'Lượt '+(r+2):'Xong'}</span></button>`:''}`)}` };
  const nut=()=>{ const b=$('[data-act=nghe]',d); if(b) b.innerHTML=ico(on>=0?'stop':'play')+`<span>${nhan()}</span>` };
  const nghe=async()=>{ if(canh.on()&&on>=0) return canh.stop(); canh.stop(); const r0=r, p=canh.play(L[at].a,L.at(-1).b,{tick:t=>{ let i=L.length-1; while(i>0&&L[i].a>t+.08) i--; if(i!==on){ on=i; dongOn(d,i) } }}); on=at; dongOn(d,on); nut(); const ok=await p; if(!el.isConnected||r!==r0||!d.isConnected) return; if(ok===true){ on=-1; at=0; xong[r]=true; draw(); return $('.lead2',d)?.scrollIntoView({block:'center',behavior:still?'auto':'smooth'}) } at=Math.max(0,on); on=-1; dongOn(d,-1); nut(); if(ok===null) toast('Chưa tải được đoạn phim. Xem lại mạng rồi bấm lần nữa.') };
  const mot=async(i,rate=1)=>{ canh.stop(); await wait(0); dongOn(d,i); const x=L[i], ok=await canh.play(x.a,x.b,{rate}); if(el.isConnected&&ok!==false) dongOn(d,-1) };
  acts(root,{phat:nghe,nghe,cau:b=>mot(+b.dataset.i),mo:b=>{ const i=+b.dataset.i; kho.add(i); b.closest('li').outerHTML=$(`li[data-i="${i}"]`,Object.assign(document.createElement('div'),{innerHTML:dongHTML(L,{mode:'no',open:kho})})).outerHTML; mot(i,.8) },
    next:()=>{ canh.stop(); on=-1; at=0; if(r<2){ r++; draw(); scrollTo(0,0); return nghe() } const ok=L.length-kho.size, p=Math.round(ok/L.length*100), K=[...kho].sort((a,b)=>a-b); mut('prog','nguoc',x=>{ x[key]={d:TODAY,ok,n:L.length,hard:K} }); addPt('und',p); canh.close();
      finish(el,{diem:p,title:`Nghe ra ${ok}/${L.length} câu`,line:esc(p===100?'Không cần chữ mà vẫn hiểu hết. Tai bạn đã nối được tiếng với ý.':'Câu chưa nghe ra thì nghe lặp vài hôm là bật ra.'),extra:`${K.length?`<h3>Mấy câu cần nghe thêm</h3>${phimBox(k0,'nho')}<ul class="phr">${K.map(i=>`<li><span><b lang="en">${esc(L[i].t)}</b><small>${esc(L[i].vi||'')}</small></span><button type="button" class="ib" data-act="cau" data-i="${i}" aria-label="Nghe câu này">${ico('play')}</button></li>`).join('')}</ul>`:''}<div class="btns"><a class="btn line" href="#lap-${key}">${ico('redo')}<span>Nghe lặp cảnh này</span></a><a class="btn line" href="#chep-${key}">${ico('pen')}<span>Chép chính tả cảnh này</span></a>${c0+1<C?`<a class="btn line" href="#nguoc-${k0}.${c0+2}">Cảnh tiếp theo</a>`:''}</div>`});
      const b=$('.end .phim',el); if(b) canh.open(b,k0,hinhCho([L[K[0]]])); acts(root,{cau:b=>{ canh.stop(); const x=L[b.dataset.i]; canh.play(x.a,x.b) },phat:()=>{ if(canh.on()) return canh.stop(); const x=L[K[0]]; canh.play(x.a,x.b) }}) }});
  el.addEventListener('click',e=>{ const b=e.target.closest('[data-pw]'); if(b){ canh.stop(); wordSheet(b.dataset.pw) } }); draw(); return ()=>canh.close();
}};

// ---- nghe lặp: một hai cảnh ngắn, nghe đi nghe lại cả tuần ----
// Tiếng chạy bằng file riêng nên khoá màn hình vẫn nghe được; hình là phim tắt tiếng chạy theo.
// DB.prog.lap: wk tuần, src cảnh của tuần đó, goal số lượt mỗi ngày, d số lượt từng ngày, tot tổng số lượt của từng đoạn
const lapOf = ()=>doc('prog','lap')||{}, lapGoal = ()=>lapOf().goal||10, lapDay = (k=TODAY)=>lapOf().d?.[k]||0, tuanLap = ()=>TODAY.slice(0,7)+'-'+weekIn(TODAY);
// mỗi tuần một hai cảnh chừng một phút của tập vừa học, chưa nghe lặp bao giờ thì ưu tiên
function doanTuan(){ const p=lapOf(); if(p.wk===tuanLap()&&/^[vm].*\./.test(p.src||'')&&doanCua(p.src).length) return p.src;
  const K=[...lastDone('voa',2),nextVoa()].filter(k=>CANH[k]), O=K.flatMap(k=>{ const C=canhCua(k), R=[]; for(let j=0;j<C.length;j+=2) R.push(C[j+1]&&daiCanh(C[j])<45?`${k}.${j+1},${k}.${j+2}`:`${k}.${j+1}`); return R }); return O.find(k=>!p.tot?.[k])||O[weekIn(TODAY)%Math.max(1,O.length)]||'v1-1.1' }
const LAPTIP = ['Mấy lượt đầu: nhìn chữ, hiểu hết ý. Từ nào lạ thì bấm vào để xem nghĩa.','Chuyển sang Không chữ. Chỉ nhìn người ta nói, đoán ý qua nét mặt.','Đứng dậy, vừa đi vừa nghe. Nghe tới đâu thì tay chân làm theo tới đó.','Nói đè lên cùng họ, diễn cả vui buồn như bạn đang ở trong cảnh.'];
ROOMS.lap={open(root,arg){
  if(arg&&!/\./.test(arg)) arg+='.1'; const src=arg||doanTuan(), L=doanCua(src); if(!L.length) return lost(root); const k0=L[0].key, ten=tenDoan(src), el=frame(root,{title:'Nghe lặp',lead:'Một hai cảnh ngắn, nghe đi nghe lại cả tuần cho tới khi nó tự bật ra miệng. Cứ để chạy, khoá màn hình vẫn nghe được.',back:['#nghe','Nghe']});
  const A=new Audio(), ms=navigator.mediaSession; A.loop=true; A.preload='auto'; A.preservesPitch=A.webkitPreservesPitch=true; let T=null, on=-1, chay=false, cho=false, tay=0, mode=ls.get('lap-chu','en'), rate=ls.get('lap-toc',1), lt=0, lw=0, got=0, acc=0, dead=false, V=null;
  const san=clips.tape(L).then(t=>{ if(dead){ if(t) URL.revokeObjectURL(t.url); return null } T=t; const e=$('#lpd',el); if(e&&t) e.textContent=dai(); return t }).catch(()=>null);
  const dai=()=>`${L.length} câu${T?`, mỗi lượt ${mmss(T.dur/rate)}`:''}`;
  // tắt màn hình thì trình duyệt báo thưa hơn, nên tính số lượt theo giờ thật chứ không chỉ theo từng lần báo
  const dem=()=>{ if(!lw) return; const now=Date.now(), s=(now-lw)/1000*A.playbackRate, t=A.currentTime, D=isFinite(A.duration)&&A.duration>0?A.duration:T?.dur||1, n=Math.max(0,Math.round((lt+s-t)/D)); acc+=(now-lw)/1000; got+=s; lw=now; lt=t; if(n){ if(got>=D*.6) them(n); got=t } if(acc>=60) phut() };
  const phut=()=>{ if(acc>=5) addMin('nghe',acc); acc=0 };
  const them=n=>{ const was=lapDay(), g=lapGoal(); mut('prog','lap',p=>{ if(!arg){ p.wk=tuanLap(); p.src=src } p.d??={}; p.tot??={}; p.d[TODAY]=(p.d[TODAY]||0)+n; p.tot[src]=(p.tot[src]||0)+n; const k=Object.keys(p.d).sort(); k.slice(0,Math.max(0,k.length-60)).forEach(x=>delete p.d[x]) }); so(); if(was<g&&was+n>=g) toast(`Đủ ${g} lượt hôm nay. Muốn nghe tiếp thì cứ để chạy.`) };
  const moc=()=>Math.min(3,Math.floor((lapDay()+((lapOf().tot?.[src]||0)-lapDay()>=10?3:0))/3));
  const soHTML=()=>{ const n=lapDay(), g=lapGoal(), mon=monday(TODAY); return `<p class="big">${n}<small>/${g} lượt hôm nay</small></p><span class="bar"><i style="width:${clamp(n/g,0,1)*100}%"></i></span><ol class="wk" aria-label="Số lượt từng ngày trong tuần">${WDS.map((w,i)=>{ const k=dadd(mon,i), m=lapDay(k); return `<li class="${m>=g?'ok':''} ${k===TODAY?'now':''}"><i>${m||''}</i>${w}</li>` }).join('')}</ol>` };
  const so=()=>{ const e=$('.lapn',el); if(e) e.innerHTML=soHTML(); const c=$('.gan .dem',el); if(c) c.textContent=`${lapDay()}/${lapGoal()} lượt`; const t=$('#lpt',el); if(t) t.textContent=LAPTIP[moc()] };
  const dong=()=>mode==='no'?'':dongHTML(L,{mode,on})+(mode==='en'?SOINOTE:'');
  const nut=()=>{ const b=$('[data-act=go]',el); if(b){ b.disabled=cho; b.innerHTML=ico(chay?'stop':'play')+`<span>${cho?'Đang tải tiếng…':chay?'Dừng':lt||on>0?'Nghe tiếp':'Nghe lặp'}</span>` } $('.phim',el)?.classList.toggle('chay',chay) };
  const draw=()=>{ el.innerHTML=`${phimBox(k0,'dinh nho')}<section class="card lapc"><h2 lang="en">${esc(ten)}</h2><p class="sub" id="lpd">${dai()}</p><div class="lapn">${soHTML()}</div></section><p class="note" id="lpt" role="status">${LAPTIP[moc()]}</p>
    <div class="lapo"><div><p><b>Chữ</b></p>${seg('chu',[['en','Anh'],['vi','Việt'],['no','Không chữ']],mode)}</div><div><p><b>Tốc độ</b></p>${seg('toc',[[.85,'Chậm'],[1,'Thường'],[1.12,'Nhanh']],rate)}</div></div><div id="lpl">${dong()}</div>
    <h2>Nghe thuộc rồi thì nói ra</h2><div class="btns"><a class="btn line" href="#shadowing-${src.split(',')[0]}">${ico('mic')}<span>Shadowing cảnh này</span></a><a class="btn line" href="#ke-${k0}">${ico('talk')}<span>Kể lại bằng lời của bạn</span></a></div>
    <h2>Mỗi ngày bao nhiêu lượt</h2>${seg('goal',[[5,'5'],[10,'10'],[15,'15'],[20,'20']],lapGoal())}<p class="tip">Chia ra trong ngày cho nhẹ: sáng nghe, trưa nói theo, tối kể lại.</p>
    <h2>Đổi cảnh khác</h2>${arg&&src!==doanTuan()?`<button type="button" class="btn soft" data-act="tuan">${ico('check')}<span>Dùng cảnh này cho cả tuần</span></button>`:''}${chonCanh('lap',k=>{ const n=lapOf().tot?.[k]; return n?n+' lượt':'' })}
    ${thanhNut('<button type="button" class="btn big" data-act="go"></button><span class="dem"></span>')}`; V=canh.cam($('.phim',el),k0,hinhCho(L)); nut(); so() };
  // hình chạy theo tiếng; lệch quá một phần tư giây thì kéo lại cho khớp môi
  const hinh=()=>{ if(!V||!T||on<0) return; if(!chay||document.hidden){ V.pause(); return } const t=L[on].a+Math.max(0,A.currentTime-T.at[on]); if(V.readyState>=1&&Math.abs(V.currentTime-t)>.25) V.currentTime=t; if(V.playbackRate!==rate) V.playbackRate=rate; if(V.paused&&t<L[on].b+.3) V.play()?.catch(()=>{}) };
  const den=()=>{ if(!T) return; let i=T.at.length-1; while(i>0&&T.at[i]>A.currentTime+.05) i--; if(i!==on){ on=i; dongOn($('#lpl',el),i) } hinh() };
  const phat=()=>{ A.defaultPlaybackRate=A.playbackRate=rate; return A.play() };
  A.onplay=()=>{ lw=Date.now(); lt=A.currentTime; chay=true; nut() }; A.onpause=()=>{ dem(); lw=0; if(T&&A.src===T.url){ chay=false; phut(); nut(); hinh() } }; A.ontimeupdate=()=>{ if(T&&A.src===T.url){ dem(); den() } };
  const dung=()=>{ tay++; if(!A.paused) A.pause(); if(chay){ chay=false; canh.stop(); nut(); hinh() } };
  // không tải được file tiếng: lặp thẳng bằng phim, màn hình phải mở
  const lapPhim=async()=>{ const m=++tay; canh.open($('.phim',el),k0,L[0].a); V=null; chay=true; nut(); let t0=Date.now(); while(m===tay&&el.isConnected){ const ok=await canh.play(L[0].a,L.at(-1).b,{rate,tick:t=>{ let i=L.length-1; while(i>0&&L[i].a>t+.08) i--; if(i!==on){ on=i; dongOn($('#lpl',el),i) } }}); if(m!==tay||!el.isConnected) return; if(!ok){ if(ok===null) toast('Chưa tải được đoạn này. Xem lại mạng rồi bấm lần nữa.'); break } acc+=(Date.now()-t0)/1000; t0=Date.now(); them(1); phut(); await wait(900) } if(m===tay){ chay=false; nut() } };
  const go=async()=>{ if(chay) return dung(); hush(); if(!T){ cho=true; nut(); A.loop=false; A.src=clips.QUIET; A.play()?.catch(()=>{}); await san; cho=false; if(dead) return; A.loop=true } if(!T) return lapPhim(); if(A.src!==T.url){ A.src=T.url; lt=0 } try{ await phat() }catch(e){ if(e?.name!=='AbortError'&&!dead){ nut(); toast('Bấm Nghe lặp lần nữa để bắt đầu.') } } };
  acts(root,{go,phat:go,tuan:()=>{ mut('prog','lap',p=>{ p.wk=tuanLap(); p.src=src }); toast('Tuần này nghe cảnh này nhé.'); const a=chay; dung(); draw(); if(a) go() },
    cau:async b=>{ const i=+b.dataset.i; if(!T) await san; if(T){ if(lw) dem(); if(A.src!==T.url) A.src=T.url; try{ A.currentTime=T.at[i]+.01 }catch{} lt=T.at[i]; if(lw) lw=Date.now(); den(); if(!chay) phat()?.catch?.(()=>{}) } else { dung(); canh.open($('.phim',el),k0,L[i].a); V=null; canh.play(L[i].a,L[i].b,{rate}) } },
    seg:b=>{ const {g,v}=b.dataset; $$(`[data-g="${g}"]`,el).forEach(x=>x.setAttribute('aria-pressed',x===b)); if(g==='chu'){ mode=v; ls.set('lap-chu',v); $('#lpl',el).innerHTML=dong() } if(g==='toc'){ if(lw) dem(); rate=+v; ls.set('lap-toc',rate); A.defaultPlaybackRate=A.playbackRate=rate; $('#lpd',el).textContent=dai() } if(g==='goal'){ mut('prog','lap',p=>{ p.goal=+v }); so() } }});
  el.addEventListener('click',e=>{ const b=e.target.closest('[data-pw]'); if(b){ dung(); wordSheet(b.dataset.pw) } });
  if(ms&&window.MediaMetadata) try{ ms.metadata=new MediaMetadata({title:ten,artist:'Nghe lặp, Fluentia',artwork:[{src:new URL(window.MO_MIENG_PIC?.icon||'icons/bara-192.png',document.baseURI).href,sizes:'192x192',type:'image/png'}]}); ms.setActionHandler('play',()=>{ if(!chay) go() }); ms.setActionHandler('pause',dung) }catch{}
  const vis=()=>hinh(); document.addEventListener('visibilitychange',vis); draw(); return ()=>{ dung(); dead=true; phut(); document.removeEventListener('visibilitychange',vis); canh.close(); A.removeAttribute('src'); if(T) URL.revokeObjectURL(T.url); if(ms) try{ ms.metadata=null; ms.setActionHandler('play',null); ms.setActionHandler('pause',null) }catch{} };
}};
const lapLine = ()=>{ const n=lapDay(), g=lapGoal(); return `${tenDoan(doanTuan())}. ${n>=g?`Hôm nay đủ ${n} lượt`:`Hôm nay ${n}/${g} lượt`}` };

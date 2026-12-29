// Nói chuyện gì với Claude: lời mở đầu theo bài của ngày hoặc chủ đề bạn chọn, điều Claude nhớ về bạn, tờ chọn chủ đề, cách nói bằng micro của bàn phím.
const daNoi = ()=>docs('talks').filter(t=>t.kind==='goi'&&!t.sc&&talkWho(t)==='free'&&(t.log||[]).some(x=>x.me)).sort((a,b)=>(b.up||0)-(a.up||0));
const loiChao = ()=>{ const h=new Date().getHours(); return h<4?['Hi!','Chào bạn!']:h<12?['Good morning!','Chào buổi sáng!']:h<18?['Good afternoon!','Chào buổi chiều!']:['Good evening!','Chào buổi tối!'] };
const baiTheo = id=>{ const m=String(id).match(/^(\d+)-(\d+)$/); return m?baiThang(+m[1])[m[2]-1]||null:null };
const baiCua = cd=>Array.from({length:13},(_,m)=>baiThang(m)).flat().filter(b=>b.cd===cd);
const anhChuyen = M=>{ const c=M?.cd&&cdTheo(M.cd); return c?anhCd(c):photo('cups') };
// arg: free là bài của hôm nay, tu-do là nói gì cũng được, cd-<chủ đề>, bai-<tháng>-<số>.
// Trả về lời mở đầu {en,vi,tips}, tên chuyện để hiện {nhan,ten}, và phần dặn Claude {tenen, q câu có thể hỏi, w từ nên dùng}
function moLoi(arg='free',W=null){
  const T=daNoi(), n=T.filter(t=>t.day===TODAY).length, [h,hv]=loiChao(), chao=([en,vi])=>/^(hi|hello)\b/i.test(en)?[en,vi]:[`${h} ${en}`,`${hv} ${vi}`], cap2=L=>[{en:L[0],vi:L[1]},...(L[2]?[{en:L[2],vi:L[3]}]:[])];
  const ve=(b,lan)=>{ const c=cdTheo(b.cd), g={ten:b.vi,tenen:c?`${c[3]}: ${b.en}`:b.en,cd:c?.[1]||'',q:b.q.map(x=>x.q),w:b.w.map(x=>x.en)}; if(!lan&&b.mo){ const [en,vi]=chao(b.mo); return {...g,en,vi,tips:cap2(b.mo.slice(2))} } const x=b.q[(lan-1+b.q.length)%b.q.length]; return {...g,en:`Welcome back! I have another question for you. ${x.q}`,vi:`Chào mừng bạn quay lại! Thầy hỏi thêm một câu nhé. ${x.qv}`,tips:[{en:x.a,vi:x.av}]} };
  const veCd=(c,lan=0)=>{ const m=MOCD[c[0]], [en,vi]=chao(m); return {ten:c[2],tenen:c[3],cd:c[1],q:[],w:[],en,vi,tips:cap2(m.slice(2)),lan} };
  if(W){ const [en,vi]=chao(["Let's use some of your new words today. What did you do this morning?",'Hôm nay mình dùng thử mấy từ mới của bạn nhé. Sáng nay bạn đã làm gì?']); return {nhan:'Dùng từ trong sổ',ten:W.slice(0,3).map(c=>docw(c.w)).join(', '),tenen:'',cd:'',q:[],w:[],en,vi,tips:[{en:'I got up early and made coffee.',vi:'Tôi dậy sớm rồi pha cà phê.'}]} }
  if(arg==='tu-do'){ const [en,vi]=chao(["We can talk about anything you like. What's on your mind today?",'Mình nói gì cũng được. Hôm nay bạn đang nghĩ tới chuyện gì?']); return {nhan:'Nói tự do',ten:'Nói gì cũng được',tenen:'',cd:'',q:[],w:[],en,vi,tips:[{en:'I want to tell you about my day.',vi:'Tôi muốn kể về một ngày của tôi.'},{en:'Something funny happened today.',vi:'Hôm nay có một chuyện buồn cười.'}]} }
  const b0=arg.startsWith('bai-')?baiTheo(arg.slice(4)):null; if(b0) return {nhan:b0.id===baiNgay()?.id?'Chủ đề hôm nay':'Bài bạn chọn',...ve(b0,0)};
  const c0=arg.startsWith('cd-')?cdTheo(arg.slice(3)):null; if(c0){ const k=T.filter(t=>t.cd===c0[1]).length, L=baiCua(c0[1]); return {nhan:'Chủ đề bạn chọn',...(k&&L.length?{...ve(L[(k-1)%L.length],0)}:veCd(c0))} }
  if(!T.length) return {nhan:'Lần đầu gặp nhau',ten:`Làm quen với ${tenThay()}`,tenen:'getting to know each other: name, home, work, family, free time, and why the learner wants to speak English',cd:'',q:[],w:[],en:`Hi! I'm ${tenThay()}, your English teacher. I'm happy to meet you! What's your name?`,vi:`Chào bạn! Thầy là ${tenThay()}, thầy tiếng Anh của bạn. Rất vui được gặp bạn! Bạn tên là gì?`,tips:[{en:`Hi, ${tenThay()}! My name is Nam.`,vi:`Chào ${tenThay()}! Tôi tên là Nam.`},{en:'You can call me Linh.',vi:'Cứ gọi tôi là Linh.'}]};
  const b=baiNgay(), t0=T[0], c=cdNgay(), nay=b?ve(b,n):veCd(n?CHUDE[(CHUDE.indexOf(c)+n)%CHUDE.length]:c);
  if(t0.hello?.en&&!t0.hello.u&&t0.day<TODAY&&ddiff(t0.day,TODAY)<=5) return {...nay,nhan:'Nói tiếp chuyện lần trước',ten:t0.topic||nay.ten,cd:t0.cd||'',en:t0.hello.en,vi:t0.hello.vi,tips:arr(t0.hello.a),hello:t0.id};
  return {nhan:'Chủ đề hôm nay',...nay};
}
const topicPrompt = M=>!M?.tenen?'':`${M.hello?'Start from what the learner told you last time. When that is finished, move to today\'s topic. Topic':'Topic of this conversation'}: ${M.tenen}.${M.q.length?` Questions you may use, one at a time, in your own words, and only when they fit: ${M.q.join(' ')}`:''}${M.w.length?` Useful words for it, so use some of them yourself: ${M.w.join(', ')}.`:''} If the learner would rather talk about something else, happily follow.\n`;

// ---- điều Claude nhớ về bạn, ghi sau mỗi cuộc, xem và bỏ được ở trang Trò chuyện ----
const nhoL = ()=>arr(doc('prog','nho')?.L);
const nhoPrompt = ()=>{ const L=nhoL(); return L.length?`What you remember about the learner from earlier talks: ${L.map(x=>x.en).join(' ')} Use it only when it fits.\n`:'' };
function ghiNho(F){ const cu=new Set(nhoL().map(x=>bare1(x.en))), moi=F.filter(x=>!cu.has(bare1(x.en))); if(moi.length) mut('prog','nho',p=>{ p.L=[...arr(p.L),...moi.map(x=>({en:x.en,vi:x.vi,d:TODAY}))].slice(-30) }); return moi }
const sachDoi = (L,n)=>arr(L).map(x=>({en:str(x?.en,200).trim(),vi:str(x?.vi,240).trim()})).filter(x=>x.en&&x.vi).slice(0,n);
const sachHello = h=>{ const [x]=sachDoi([h],1); return x&&/\?/.test(x.en)?{...x,a:sachDoi(h.a,2)}:null };

// ---- chọn chủ đề: 36 chủ đề của năm, bắt đầu từ chủ đề đang học ----
const cdXoay = ()=>{ const i=CHUDE.indexOf(cdNgay()); return [...CHUDE.slice(i),...CHUDE.slice(0,i)] };
const cdCard = (c,h)=>{ const m=Math.floor(CHUDE.indexOf(c)/3)+1; return `<li class="cd"><a href="${esc(h)}"${ngoai(h)}><span class="im">${anhCd(c)}<em>Tháng ${m}</em></span><b>${esc(c[2])}</b></a></li>` };
function chonCd(phong='chat'){
  const b=baiNgay(), c=cdNgay(); sheet(`<h2>Mình nói về gì?</h2><ul class="tiles chon"><li><a href="#${phong}-${b?'bai-'+b.id:'cd-'+c[1]}">${ico('chat')}<span>Chủ đề hôm nay: ${esc(b?.vi||c[2])}</span></a></li><li><a href="#${phong}-tu-do">${ico('talk')}<span>Nói gì cũng được</span></a></li><li><a href="#tro-chuyen">${ico('phone')}<span>Đóng vai: gọi món, hỏi đường, phỏng vấn…</span></a></li></ul><ul class="grid hai">${cdXoay().map(x=>cdCard(x,`#${phong}-cd-${x[1]}`)).join('')}</ul>`,d=>{ const f=e=>{ if(e.target.closest('a')){ d.removeEventListener('click',f); shut() } }; d.addEventListener('click',f) });
}

// ---- trong ứng dụng Claude trang không được dùng micro: nói bằng micro của bàn phím ----
function banPhim(){ sheet(`<div class="wsheet"><h2>Nói bằng micro của bàn phím</h2><ol class="tips">${isIOS?`<li>Bấm vào ô chữ để bàn phím hiện ra.</li><li>Bấm giữ hình quả địa cầu, chọn <b>English</b>.</li><li>Bấm hình micro ở góc bàn phím, nói tiếng Anh, rồi bấm nút gửi.</li></ol><h3>Chưa có bàn phím English?</h3><p>Vào Cài đặt của iPhone, Cài đặt chung, Bàn phím, Bàn phím, Thêm bàn phím mới, chọn English.</p><h3>Không thấy hình micro?</h3><p>Cũng trong mục Bàn phím đó, bật Đọc chính tả.</p>`:`<li>Bấm vào ô chữ để bàn phím hiện ra.</li><li>Đổi bàn phím sang tiếng Anh.</li><li>Bấm hình micro trên bàn phím, nói, rồi bấm nút gửi.</li></ol>`}</div>`) }

// Bộ não xếp bài: hôm nay nghe gì, nói gì, bao nhiêu lần.
const YEAR0 = '2026-12-28'; // thứ Hai trước năm mới: tuần khởi động
const themeOf = k=>k<'2027-01-01'?{...THEMES[0],warm:true}:THEMES[dparse(k).getMonth()];
const themeBy = id=>THEMES.find(t=>t.id===id)||THEMES[0];
const weekIn = k=>k<'2027-01-01'?0:Math.min(3,Math.floor((dparse(k).getDate()-1)/7));
const weekNo = k=>Math.max(0,Math.floor(ddiff(YEAR0,monday(k))/7));
const ACC = {us:'Mỹ',ca:'Bắc Mỹ',uk:'Anh',au:'Úc',ie:'Ireland',kr:'Hàn',qt:'quốc tế'};

// một kiểu mô tả chung cho mọi video
function vid(key){
  if(!key) return null; let m;
  if(m=VOA.find(x=>x.id===key)){ const d=CANH[key]?mmss(CANH[key].d):m.d; return {key,kind:'voa',t:m.t,no:`Bài ${m.n}, cấp ${m.lv}`,ch:'VOA Learning English',acc:'us',lv:m.lv===1?'A1–A2':'A2–B1',dur:d,sec:secs(d),yt:m.yt,url:m.yt?'https://www.youtube.com/watch?v='+m.yt:`https://learningenglish.voanews.com/a/${m.u}.html`,page:`https://learningenglish.voanews.com/a/${m.u}.html`,s:m.s,L:m} }
  if(m=key.match(/^p-(\d+)$/)){ const X=TNGU[m[1]-1], u=X&&`https://learningenglish.voanews.com/a/${X[10]}.html`; if(X&&CANH[key]) return {key,kind:'phut',n:+m[1],X,t:X[0],ch:'English in a Minute',acc:'us',lv:'A2–B1',dur:mmss(CANH[key].d),sec:CANH[key].d,yt:'',url:u,page:u,s:X[1]} }
  if(m=key.match(/^t-([a-z]+)-(\d+)$/)){ const x=TOPICS[m[1]]?.[m[2]]; if(x) return {key,kind:'topic',th:m[1],t:x[1],ch:x[2],acc:x[3],lv:x[4],dur:x[5],sec:secs(x[5]),yt:x[0],url:'https://www.youtube.com/watch?v='+x[0],s:x[6]} }
  if(m=key.match(/^f-(\d+)$/)){ const x=FILMS[m[1]]; if(x) return {key,kind:'film',t:`${x[1]}: ${x[2]}`,film:x[1],ch:'Cảnh phim',acc:x[3],lv:x[4],dur:x[5],sec:secs(x[5]),yt:x[0],url:'https://www.youtube.com/watch?v='+x[0],s:x[6],th:x[7]} }
  if(m=KVID.get(key)||XVID.get(key)){ const [k,x]=m; return {key,kind:'kenh',k,t:x[1],ch:k[1],acc:k[3],lv:x[2],dur:x[3],sec:secs(x[3]),yt:x[0],url:'https://www.youtube.com/watch?v='+x[0],s:x[4]} }
  if(key.startsWith('my-')){ const x=DB.videos[key], h=/^https:\/\//.test(x?.url||''); if(x&&!x.xoa&&(h||x.src==='may')) return {key,kind:'my',src:x.src,may:tepMay.co(key),t:x.t||'Video của tôi',ch:h?x.ch||{yt:'YouTube',tt:'TikTok',fb:'Facebook'}[x.src]||'Liên kết':'Video trong máy',acc:'',lv:'',dur:x.len?mmss(x.len):'',sec:x.len||0,yt:'',url:h?x.url:'',s:x.s||''} }
  return null;
}
const vst = key=>DB.videos[key]||{}, seen = key=>(vst(key).laps||0)>=1;
// học hết rồi thì quay lại bài lâu nhất chưa nghe
const oldest = keys=>[...keys].sort((a,b)=>{ const x=vst(a).last||vst(a).done||'', y=vst(b).last||vst(b).done||''; return x<y?-1:x>y?1:0 })[0];
const voaIdx = ()=>doc('prog','voa')?.i||0;
const nextVoa = (skip=0)=>{ let n=0; for(let i=voaIdx();i<VOA.length;i++) if(!vst(VOA[i].id).done&&n++===skip) return VOA[i].id; return VOA.find(v=>!vst(v.id).done)?.id||oldest(VOA.map(v=>v.id)) };
function nextTopic(th){ const L=TOPICS[th].map((x,i)=>({k:`t-${th}-${i}`,acc:x[3],lv:x[4],i})), want=conf('accent')==='uk'?['uk','au']:['us','ca'], rank=l=>l<'B1'?0:1; const free=L.filter(x=>!vst(x.k).done&&!vst(x.k).skip); const s=(free.length?free:L).sort((a,b)=>rank(a.lv)-rank(b.lv)||(want.includes(b.acc)-want.includes(a.acc))||a.i-b.i); return s[0].k }
const nextFilm = (day=TODAY)=>phimKe(themeOf(day).id); // canhphim.js
// vòng đầu đi lần lượt 13 âm; sau đó chọn âm yếu nhất theo lỗi thật
function nextSound(){ const p=doc('prog','sounds')||{}, n=p.n||{}; const first=SOUNDS.find(s=>!n[s.id]); const bad=Object.entries(p.bad||{}).sort((a,b)=>b[1]-a[1])[0]; if(first){ if(bad&&bad[1]>=6&&!n[bad[0]]) return bad[0]; return first.id } return [...SOUNDS].sort((a,b)=>((p.bad?.[b.id]||0)/(n[b.id]||1))-((p.bad?.[a.id]||0)/(n[a.id]||1)))[0].id }
const lastDone = (kind,n)=>Object.entries(DB.videos).filter(([k,v])=>v.done&&vid(k)?.kind===kind).sort((a,b)=>a[1].done<b[1].done?1:-1).slice(0,n).map(x=>x[0]);
const lastSunday = k=>dow(k)===6&&dparse(dadd(k,7)).getMonth()!==dparse(k).getMonth();
// đo trình độ: Chủ nhật cuối tháng; lỡ buổi đó thì Chủ nhật sau nhắc lại
const testDue = k=>{ if(dow(k)!==6) return false; const l=docs('tests').map(t=>t.day||'').sort().at(-1)||''; return !l||ddiff(l,k)>=35||(lastSunday(k)&&ddiff(l,k)>=14) };
const dueCards = ()=>docs('cards').filter(c=>(c.due||'')<=TODAY), dueMist = ()=>docs('mist').filter(m=>!m.fixed&&(m.due||'')<=TODAY);

// các bước của một ngày; p = thứ tự ưu tiên khi ít thời gian; did = các bước hôm nay đã xong (khi đổi số phút giữa buổi)
function planFor(day,min,did=[]){
  const th=themeOf(day), w=weekIn(day), d=dow(day), S=(k,a,m,p,x)=>({id:k+(a?'-'+a:''),k,a:a||'',min:m,p,...x}), len=(k,l=3)=>Math.max(3,Math.round((vid(k)?.sec||240)*l/60)+1);
  const dk=did.find(x=>/^(xem|chep|nhai|phim)$/.test(x.k))?.a||'', keep1=(re,f)=>re.test(dk)?dk:f(), A=keep1(/^v/,nextVoa), n=min>=45?6:min>=30?5:3, cap=m=>Math.min(m,Math.max(15,min)), it=min<=20; let L, more=[]; // cap: buổi ngắn thì một video nghe hai hôm cho đủ 3 lần
  const goi=(i=0)=>S('goi',SCENE_OF[th.id][(w+i)%2],8), tai=(p=2.5)=>S('tai',nextTai(),5,p), nguoc=(p=2.7)=>S('nguoc',nextNguoc(),7,p), nghi=S('nghi','',7), choi=S('choi','',15), phan=S('phan',th.id,8), nhat=S('nhat','',8), bai=(p=1.6)=>S('bai',baiNgay(day).id,7,p), // bai: ngày nào cũng có bài nói của ngày đó
    hocKho=dueCards().length<8&&khoMoi(1).length>0, kho=(p,q=5)=>S('cum','',hocKho?7:5,min>=45?p:q); // kho: buổi 45 phút trở lên ngày nào cũng có. Ít thẻ đến hạn thì học bốn cụm mới, đầu buổi vẫn ôn thẻ cũ; nhiều thẻ thì hôm đó chỉ ôn
  if(!docs('tests').some(t=>t.day<day)&&!Object.keys(DB.days).some(k=>k<day&&okDay(DB.days[k]))) L=[...(docs('tests').length?[]:[S('do','',12,1)]),S('xem',A,cap(len(A)),2),S('nhai',A,6,3),bai(4),S('chep',coPhim(A),8,5),...(min>=45?[kho(6)]:[])];
  else if(d===0) L=[S('xem',A,cap(len(A)),1),tai(),S('chep',coPhim(A),8,3),S('nhai',A,8,2),bai(),S('ke',A,6,5.5),kho(2.4),S('phan',th.id,8,6)], more=[nghi,nhat,S('doc',th.id,7),choi];
  else if(d===1){ const t=keep1(/^t-/,()=>nextTopic(th.id)); L=[S('xem',t,cap(Math.min(20,len(t))),1),nguoc(),bai(),S('ke',`tp-${th.id}-${w}`,7,4.5),S('phan',th.id,8,3),S('nhat','',8,4),kho(2.9)]; more=[goi(1),nghi,choi] }
  else if(d===2){ const sc=SCENE_OF[th.id][w%2]; L=[S('xem',A,cap(len(A)),it?2.9:1),tai(5),S('chep',coPhim(A),8,2.5),S('nhai',A,8,2),bai(2.2),kho(2.6),S('goi',sc,8,2.8),S('phan',th.id,8,6)]; more=[nghi,nhat,choi] }
  else if(d===3){ const t=lastDone('topic',1)[0]; L=[S('am',nextSound(),12,1),...(t?[S('on',t,len(t,1),3)]:[]),bai(),S('nghi','',7,5.5),S('doi',th.id,7,2.8),S('doc',th.id,7,min>=45?2.9:4),kho(2.7),S('nhat','',8,6)]; more=[tai(),phan,goi(),choi] }
  else if(d===4){ const g=nextNguoc(), v=lastDone('voa',3).filter(k=>k!==catKhoa(g)[0]), sc=SCENE_OF[th.id][(w+1)%2]; L=[tai(),...v.slice(0,1).map(k=>S('on',k,len(k,1),3.5)),nguoc(min>=45?3.2:2.2),bai(),kho(2.1,2.1),S('goi',sc,10,1),S('phan',th.id,8,3),S('nhat','',8,2.9),S('loi','',5,6)]; more=[nghi,choi] }
  else if(d===5){ const f=keep1(/^f-/,()=>nextFilm(day)); L=[S('phim',f,cap(len(f)+3),1),tai(),S('ke',f,6,2),bai(),S('nghi','',7,3),kho(2.4,2.4),S('choi','',15,6)]; more=[goi(),phan,S('loi','',5)] }
  else L=[...lastDone('voa',1).map(k=>S('on',k,len(k,1),4)),...(testDue(day)?[S('do','',12,1)]:[]),S('loi','',6,2),bai(1.7),kho(1.9,3),S('tuan','',5,1.5)], more=[goi(1),choi,nghi,phan];
  // chọn theo ưu tiên cho vừa số phút, giữ thứ tự làm; video quá dài so với buổi học thì để hôm khác, và chưa xem thì chưa kể lại
  const kho1=s=>s.k==='cum'&&did.some(x=>x.k==='kho'), did1=s=>kho1(s)||did.some(x=>x.id===s.id||(x.k===s.k&&!/^(on|ke|goi)$/.test(s.k))); L=L.filter(s=>!did1(s)); more=more.filter(s=>!kho1(s)&&!did.some(x=>x.k===s.k));
  let left=min+4; const keep=new Set(), long=new Set(L.filter(s=>s.min>left&&L.some(x=>x.min<=left)).map(s=>s.a));
  for(const s of [...L].sort((a,b)=>a.p-b.p)){ if(long.has(s.a)&&/^(xem|phim|ke|on)$/.test(s.k)) continue; if(keep.size&&s.min>left) continue; keep.add(s.id); left-=s.min; if(left<4) break }
  // còn dư giờ thì thêm việc nói, nghe cho đủ buổi
  for(const s of more) if(s.min<=left-2&&!L.some(x=>x.k===s.k&&keep.has(x.id))){ L=L.filter(x=>x.id!==s.id); const t=L.findIndex(x=>x.k==='tuan'); L.splice(t<0?L.length:t,0,s); keep.add(s.id); left-=s.min }
  return L.filter(s=>keep.has(s.id)).map(({p,...s})=>({...s,...(s.k==='cum'&&hocKho?{id:'kho',k:'kho'}:{}),...(s.k==='nhai'||s.k==='chep'?{n:s.k==='nhai'?Math.max(3,n-1):n}:{})}));
}
// lời giao bài, viết đủ: làm gì, mấy lần, làm thế nào
function stepText(s){
  const v=vid(s.a), th=themeBy(s.a), f=(t,d,sk,ic,go)=>({t,d,sk,ic,go});
  switch(s.k){
    case 'xem': return f(v?`Nghe: ${v.t}`:'Nghe',`${v?.ch||''}, ${v?.dur||''}. Xem 3 lần: lần 1 chữ Việt, lần 2 chữ Anh, lần 3 tắt chữ.`,'nghe','ear','#xem-'+s.a);
    case 'on': return f(v?`Nghe lại: ${v.t}`:'Nghe lại','1 lần, không phụ đề. Để ý xem lần này bạn nghe thêm được gì.','nghe','redo','#on-'+s.a);
    case 'phim': return f(v?`Xem phim: ${v.t}`:'Xem phim',`${v?.dur||''}. Xem 3 lần như RM của BTS: chữ Việt, chữ Anh, rồi tắt chữ. Chép 3 câu bạn nghe được.`,'nghe','film','#phim-'+s.a);
    case 'chep': return f(`Chép chính tả: ${tenTap(s.a)}`,'Một cảnh phim người thật, chừng nửa phút. Xem cả cảnh, rồi gõ lại từng câu: đúng thì xanh, sai thì đỏ.','nghe','pen','#chep-'+s.a);
    case 'tai': return f(`Luyện tai: ${(taiOf(s.a)||TAI[0])[1].toLowerCase()}`,'8 câu người thật nói trong phim. Nghe rồi chọn hoặc gõ, sai thì thầy chỉ đúng chỗ tai bỏ sót.','nghe','ear','#tai-'+s.a);
    case 'nguoc': return f(`Nghe ngược: ${tenDoan(s.a)}`,'Một cảnh phim, 3 lượt: hiểu ý bằng tiếng Việt trước, rồi nhìn chữ tiếng Anh, cuối cùng chỉ còn hình và tiếng.','nghe','head','#nguoc-'+s.a);
    case 'doi': return f('Đổi câu mẫu thành câu của bạn','5 câu mẫu. Nghe cách thay một phần, rồi nói bằng chuyện thật của bạn.','noi','talk','#doi-'+s.a);
    case 'nhai': return f(`Shadowing: ${tenTap(s.a)}`,'Một cảnh phim người thật: nghe, nói theo, tới lượt bạn là máy tự thu. Từ 50% là qua câu, rồi tập phản xạ và lồng tiếng cho nhân vật.','noi','mic','#shadowing-'+s.a);
    case 'ke':{ const m=s.a.match(/^tp-([a-z]+)-(\d)$/); return m?f(`Nói về: ${themeBy(m[1]).weeks[m[2]]}`,'Nói 3 lượt liền: 60 giây, 45 giây, 30 giây. Cùng một ý, mỗi lượt nhanh và gọn hơn.','noi','talk','#ke-'+s.a):f(v?.kind==='film'?'Kể lại cảnh phim':'Kể lại bài vừa nghe','3 lượt: 60 giây, 45 giây, 30 giây. Sai cứ nói tiếp, thầy chữa sau.','noi','talk','#ke-'+s.a) }
    case 'bai': return f(`Bài nói: ${baiTheo(s.a)?.vi||''}`,'Năm câu hỏi. Nghe câu mẫu rồi nói theo, sau đó không nhìn chữ, nghe hỏi là đáp ngay.','noi','talk','#bai-'+s.a);
    case 'phan': return f('Phản xạ với phim',`${PXSO} câu. Người trong phim nói thì đáp ngay, thấy câu tiếng Việt thì bật ra tiếng Anh. Máy bấm giờ.`,'noi','bolt','#phan-xa-'+s.a);
    case 'goi': return f(`Trò chuyện: ${scene(s.a).vi.toLowerCase()}`,`Nói chuyện với ${person(s.a).n} khoảng ${s.min||8} phút, không nhìn chữ. Cuối buổi thầy đưa danh sách lỗi.`,'noi','phone','#goi-'+s.a);
    case 'am':{ const x=SOUNDS.find(q=>q.id===s.a)||SOUNDS[0]; return f(`Mở khẩu hình: ${x.n}`,'Xem khẩu hình, nghe phân biệt 8 lần, rồi đọc 6 từ và 3 câu cho máy chấm.','noi','mic','#am-'+x.id) }
    case 'nghi': return f('Nghĩ bằng tiếng Anh','Tả một vật cho thầy đoán, rồi tự nói một mình 60 giây. Không dịch trong đầu.','noi','brain','#nghi');
    case 'doc': return f(`Đọc: ${READS[s.a]?.t||''}`,'Đọc thầm có bấm giờ, trả lời 3 câu, rồi đọc to một đoạn.','doc','book','#doc-'+s.a);
    case 'nhat': return f('Viết nhật ký 5 câu','Viết 5 câu về ngày hôm nay, thầy chữa, rồi đọc to bản đã sửa.','viet','pen','#nhat-ky');
    case 'kho': return f('Cụm từ trong phim',`${khoHomNay().map(x=>(x.w||x.en).replace(/[.?!]$/,'')).join(', ')}. Xem người thật nói, nói theo, rồi dùng luôn.`,'noi','cards','#kho-hoc');
    case 'cum': return f('Ôn từ và cụm từ','Nhìn nghĩa tiếng Việt, nói to cả câu tiếng Anh, rồi mới lật xem.','noi','cards','#cum-tu');
    case 'loi': return f('Sửa lỗi cũ','Nói lại cho đúng những câu bạn từng sai.','viet','redo','#so-loi');
    case 'tuan': return f('Thầy nhận xét tuần này','Xem mình tiến bộ gì, lỗi nào còn lặp, tuần sau tập trung vào đâu.','doc','chart','#tuan');
    case 'do': return f('Đo trình độ','Khoảng 12 phút, đủ nghe, nói, đọc, viết. Để biết bạn đang ở đâu và so với tháng sau.','nghe','chart','#do-trinh-do');
    case 'choi': return f('Xem thoải mái','Một video bạn thích trong Kênh của bạn, 15 phút, không bài tập. Để tai quen dần.','nghe','play','#nghe');
  } return f(s.k,'','nghe','ear','#hom-nay');
}
const PLANV = 1;
const planOf = k=>{ const d=DB.days[k]; if(d?.plan&&d.pv===PLANV) return d.plan; return planFor(k,d?.b||conf('min')) };
const lockPlan = ()=>{ const d=today(); if(!d.plan) mut('days',TODAY,x=>{ x.plan=planFor(TODAY,x.b||conf('min')); x.pv=PLANV }) };
const isDone = (s,k=TODAY)=>!!DB.days[k]?.done?.[s.id];
const nextStep = ()=>planOf(TODAY).find(s=>!isDone(s));
const stepAt = hash=>planOf(TODAY).find(s=>stepText(s).go===hash);
// các mốc
const MILES = [['d1',()=>streakOf(DB.days).n>=1,'Ngày đầu tiên','Bạn đã bắt đầu. Đây là ngày khó nhất.'],['d7',()=>streakOf(DB.days).n>=7,'Bảy ngày học','Một tuần tiếng Anh thật sự.'],['d30',()=>streakOf(DB.days).n>=30,'Ba mươi ngày học','Đã thành thói quen.'],['d100',()=>streakOf(DB.days).n>=100,'Một trăm ngày học','Rất ít người đi tới đây.'],['d200',()=>streakOf(DB.days).n>=200,'Hai trăm ngày học','Bạn đã đi quá nửa năm.'],['d300',()=>streakOf(DB.days).n>=300,'Ba trăm ngày học','Gần trọn một năm nghiêm túc.'],
 ['h10',()=>total(dayMin)>=600,'Mười giờ đầu tiên','Tai bạn đã nghe 10 giờ tiếng Anh có hướng dẫn.'],['h50',()=>total(dayMin)>=3000,'Năm mươi giờ','Bằng một khoá học buổi tối.'],['h100',()=>total(dayMin)>=6000,'Một trăm giờ','Nửa chặng của một bậc trình độ.'],['h200',()=>total(dayMin)>=12000,'Hai trăm giờ','Chừng này giờ thường đủ lên một bậc.'],
 ['w1k',()=>total(d=>d.w||0)>=1000,'Một nghìn từ nói ra miệng','Một nghìn từ máy nghe rõ.'],['w10k',()=>total(d=>d.w||0)>=10000,'Mười nghìn từ','Miệng bạn đã quen việc.'],['w50k',()=>total(d=>d.w||0)>=50000,'Năm mươi nghìn từ','Dài bằng một cuốn tiểu thuyết ngắn.'],
 ['r3',()=>{ const r=allPts('react').slice(-8); return r.length>=8&&avg(r)<3 },'Phản xạ dưới 3 giây','Tám câu gần nhất, trung bình chưa tới 3 giây.'],['c90',()=>{ const r=allPts('dict').slice(-3); return r.length>=3&&avg(r)>=90 },'Tai thính','Ba lần chép gần nhất đều trên 90%.'],
 ['t4',()=>trDem()>=4,'Bốn trạm đầu tiên','Bốn tình huống thật, bạn đã có câu để nói.'],['t12',()=>trDem()>=12,'Mười hai trạm','Bằng trọn một con đường.'],['t24',()=>trDem()>=24,'Hai mươi bốn trạm','Ở trường hay ở chỗ làm, bạn đều mở miệng được.'],
 ['n10',()=>bnDem()>=10,'Mười bài nói','Năm mươi câu hỏi, bạn đã tự trả lời.'],['n30',()=>bnDem()>=30,'Ba mươi bài nói','Một tháng ngày nào cũng mở miệng.'],['n100',()=>bnDem()>=100,'Một trăm bài nói','Một trăm chuyện bạn nói được bằng tiếng Anh.'],['n365',()=>bnDem()>=365,'Trọn 365 bài nói','Cả năm không sót chuyện nào.'],
 ['v10',()=>docs('videos').filter(v=>v.done&&/^v\d/.test(v.id)).length>=10,'Mười bài VOA','Bạn đã theo Anna qua 10 tập.'],['v26',()=>docs('videos').filter(v=>v.done&&/^v\d/.test(v.id)).length>=26,'Nửa cấp một VOA','26 tập, tai đã quen giọng Mỹ.'],['v52',()=>docs('videos').filter(v=>v.done&&/^v\d/.test(v.id)).length>=52,'Xong cấp một VOA','52 tập. Lên cấp hai.'],
 ['f5',()=>docs('videos').filter(v=>v.done&&/^f-/.test(v.id)).length>=5,'Năm cảnh phim','Năm cảnh xem không cần phụ đề.'],['f20',()=>docs('videos').filter(v=>v.done&&/^f-/.test(v.id)).length>=20,'Hai mươi cảnh phim','Bạn xem phim bằng tai rồi.'],['m20',()=>docs('mist').filter(m=>m.fixed).length>=20,'Hai mươi lỗi đã sửa','Hai mươi câu bạn không còn nói sai.'],['k50',()=>docs('cards').filter(wordDone).length>=50,'Năm mươi cụm nhớ chắc','Năm mươi cụm bật ra được mà không phải ghép từng từ.'],['k150',()=>docs('cards').filter(wordDone).length>=150,'Một trăm rưỡi cụm nhớ chắc','Đủ để nói chuyện hằng ngày bằng cả cụm.']];
const milesToday = ()=>{ const g=doc('prog','miles')||{}; return MILES.filter(m=>g[m[0]]===TODAY) };
function newMiles(){ const g=doc('prog','miles')||{}, L=MILES.filter(m=>!g[m[0]]&&m[1]()); if(L.length) mut('prog','miles',x=>{ L.forEach(m=>x[m[0]]=TODAY) }); return L }
// sao vàng: mỗi tuần có từ 5 ngày học được một ngôi
const goldWeeks = ()=>{ const w={}; for(const [k,d] of Object.entries(DB.days)) if(okDay(d)){ const m=monday(k); w[m]=(w[m]||0)+1 } return Object.entries(w).filter(([,n])=>n>=5).map(x=>x[0]).sort() };
const starRow = ()=>{ const n=goldWeeks().length, k=Math.min(10,Math.max(5,Math.ceil(n/5)*5)); return `<p class="stars" role="img" aria-label="${n} sao vàng">${n>10?`${ico('star')}<b>${n} sao vàng</b>`:Array.from({length:k},(_,i)=>ico('star',i<n?'':'off')).join('')}</p>` };

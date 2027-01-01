// Gom mọi câu, mọi từ tiếng Anh mà app đọc thành từng gói, chọn sẵn ai đọc câu nào.
// node tools/voice-text.js > texts.json   rồi đưa cho tools/voices.py để thu giọng. Thêm tên gói ở cuối (ví dụ mo) thì chỉ lấy mấy gói đó.
// Lời thoại phim VOA không nằm ở đây: gói tiếng v1-1… cắt thẳng từ phim, do người thật nói.
const fs=require('fs'), vm=require('vm'), path=require('path'), D=path.join(__dirname,'..');
const src=['ipa.js','data.js','voa.js','videos.js','plan.js','lines.js','skills.js','cum.js','cumphim.js','nghia.js','bai.js','tram.js','modau.js','vanhoa.js','vansu.js','vannuoc.js','damminh.js','thichvd.js','thich.js','amnhac.js','thanhngu.js'].map(f=>fs.readFileSync(path.join(D,f),'utf8')).join('\n;\n')+'\n;({IPA,THEMES,LESSONS,SCENES,VOA,SOUNDS,READS,TESTS,SPOKEN,PLAYS,PEOPLE,lineVoice,askVoice,SWAP,COLLO,KHO,KHOP,KHOH,khoGiong,CUM,slot,baiThang,bnDoi,MODAU,MOCHAO,VANHOA,vhCau,KEVIET,nsCau,dmCau,SUGOI,THICH,thCau,BAIHAT,BHAPP,bhCau,tnCau})';
const {IPA,THEMES,LESSONS,SCENES,VOA,SOUNDS,READS,TESTS,SPOKEN,PLAYS,PEOPLE,lineVoice,askVoice,SWAP,COLLO,KHO,KHOP,KHOH,khoGiong,CUM,slot,baiThang,bnDoi,MODAU,MOCHAO,VANHOA,vhCau,KEVIET,nsCau,dmCau,SUGOI,THICH,thCau,BAIHAT,BHAPP,bhCau,tnCau}=vm.runInNewContext(src);
const packs=[], P=(id,L,acc)=>{ const seen=new Set(), items=L.filter(x=>x[0]&&!seen.has(x[0])&&seen.add(x[0])); if(items.length) packs.push({id,items,...(acc?{acc}:{})}) };
LESSONS.forEach(v=>P(v.id,v.lines.map(([w,t])=>[t,lineVoice(v.id,w)])));
THEMES.forEach(t=>P('t-'+t.id,[...t.chunks.map(c=>[c[1],'w1']),...t.q.map(q=>[q,askVoice(q)])]));
SOUNDS.forEach(s=>P('s-'+s.id,[...s.pairs.flat().map(w=>[w,'w1','word']),...(s.count||[]).map((c,i)=>[c[0],i%2?'m1':'w1']),...s.say.map(w=>[w,'w1',w.includes(' ')?'':'word']),...s.sent.map(x=>[x,'w1'])]));
const sents=t=>t.match(/[^.!?]+[.!?]+["”]?/g).map(s=>s.trim());
THEMES.forEach((t,i)=>P('r-'+t.id,sents(READS[t.id].x).map(s=>[s,i%2?'m1':'w1'])));
TESTS.forEach((t,i)=>P('d-'+i,[...t.d.map((x,k)=>[x,k%2?'m1':'w1']),...t.s.map(x=>[x,'w1'])]));
P('say',SPOKEN.map(x=>[x,'w1'])); Object.entries(PLAYS).forEach(([id,L])=>P('c-'+id,[...L.map(x=>[x[0],PEOPLE[id].v]),...L.map(x=>[x[2],PEOPLE[id].v[0]==='m'?'w1':'m1'])]));
// câu mẫu đổi được một phần, cụm từ của tháng, và các cụm trong sổ từ vựng
const docw=k=>k.replace(/\s*\.\.+\s*/g,' ').replace(/\bone's\b/g,'my').trim();
THEMES.forEach(t=>P('x-'+t.id,[...SWAP[t.id].flatMap(([s,alt])=>[slot(s),...alt.map(a=>slot(s,a))].map(x=>[x,'w1'])),...COLLO[t.id].flatMap(([p,,en])=>[[docw(p),'w1'],[en,'w1']])]));
Object.keys(CUM).map(docw).forEach((k,i,L)=>{ if(i%62===0) P('cum-'+i/62,L.slice(i,i+62).map(x=>[x,'w1'])) });
// từ lẻ: mọi từ có phiên âm sẵn, chia vào 48 gói nhỏ để bấm từ nào cũng tải nhanh
// từ nào cũng thu cả giọng Mỹ và giọng Anh; từ không có trong bài nào thì có dấu 1 ở cuối, thu và gói sau cùng
const used=new Set(packs.flatMap(p=>p.items.flatMap(x=>x[0].toLowerCase().replace(/’/g,"'").match(/[a-z]+(?:'[a-z]+)?/g)||[])));
const hid=s=>{ let h=5381; for(const c of s) h=((h*33)^c.codePointAt(0))>>>0; return h }, W={}; Object.keys(IPA).filter(w=>w!=='mm'&&!/^[a-z]'s$/.test(w)&&!/^(fuck|shit|bitch|ass|dick|cock|pussy|damn|crap|sex|porn|bastard|piss|cunt|slut|whore|nigg)/.test(w)).forEach(w=>{ (W[hid(w)%48]??=[]).push(used.has(w)?[w,'w1','word']:[w,'w1','word',1]) }); for(let i=0;i<48;i++) P('w-'+i,W[i]||[]);
// kho cụm từ (cum.js): mỗi nhóm một gói k-…, chỉ gom những câu và cụm chưa nằm ở gói nào khác
const co=new Set(packs.flatMap(p=>p.items.map(x=>x[0]))); KHO.forEach(g=>P('k-'+g.id,g.L.flatMap(([w,,en])=>[[w.replace(/\s*…\s*/g,' '),'w1'],[en,'w1']]).filter(x=>!co.has(x[0]))));
// bài nói từng ngày: mỗi bài một gói b-<tháng>-<ngày>, có câu hỏi, câu trả lời mẫu, lời mở đầu và các cụm từ mới. Một người hỏi, một người trả lời, đổi giọng theo bài. Để cuối cùng để các gói cũ không đổi.
const goiBai=m=>baiThang(m).forEach(b=>{ const [h,d]=bnDoi(b); P('b-'+b.id,[...b.q.flatMap(x=>[[x.q,h],[x.a,d]]),...(b.mo?[[b.mo[0],'w1'],[b.mo[2],d]]:[]),...b.w.filter(x=>/[\s-]/.test(x.en)).map(x=>[x.en,'w1'])].map(x=>[...x,'bai'])) }); for(let m=0;m<=12;m++) goiBai(m);
// kho cụm từ, phần học qua phim (cumphim.js): cụm, câu hỏi và câu đáp mẫu của từng nhóm; rồi câu hỏi cho những cụm cũ ở cum.js. Chỉ có giọng mới (tools/giong-moi.py).
const cu=new Set(packs.flatMap(p=>p.items.map(x=>x[0]))), them=(id,L)=>P(id,L.filter(x=>!cu.has(x[0])).map(x=>[...x,'bai'])); KHOP.forEach(g=>them('k-'+g.id,g.L.flatMap(([w,,,,,q,,en])=>{ const [h,d]=khoGiong(w); return [[w.replace(/\s*…\s*/g,' '),'w1'],[q,h],[en,d]] })));
KHO.forEach(g=>them('kh-'+g.id,g.L.filter(([w])=>KHOH[w]).map(([w])=>[KHOH[w][3],khoGiong(w)[0]])));
// màn mở đầu (modau.js): lời chào và câu nói của từng cảnh, đổi giọng theo câu
P('mo',[...MOCHAO.map(x=>[x[0],'w3']),...Object.values(MODAU).flatMap((m,i)=>[...m.tua,...m.cau,...(m.trong||[])].map((x,j)=>[x[0],['w3','m1','w5','m3','w1','m2'][(i+j)%6]]))]);
// văn hoá (vanhoa.js): mỗi nước một gói, nước nào nghe giọng nước đó nên chỉ thu một giọng (acc); trang kể về nước mình thì theo giọng người học chọn. Sở thích (thich.js): mỗi sở thích một gói. Đổi người đọc theo câu.
const DOI5=['w1','m1','w3','m3','w5'], doiG=(L,k)=>L.map(([t,l],i)=>[t,l?'w1':DOI5[(i+k)%5],l||'bai']); VANHOA.forEach((v,k)=>P('vh-'+v.id,doiG(vhCau(v),k),v.acc)); SUGOI.forEach(([id,L,acc],k)=>P(id,doiG(L,Math.min(k,1)),acc)); VANHOA.forEach((v,k)=>P('vh-'+v.id+'-2',v.id==='viet'?KEVIET.flatMap((x,i)=>[...x.cau.map(c=>[c[0],DOI5[i%5],'bai']),[x.hoi[0],DOI5[(i+1)%5],'bai']]):doiG(nsCau(v.id),k+2),v.acc)); THICH.forEach((t,k)=>P('th-'+t.id,doiG(thCau(t),k)));
// âm nhạc (amnhac.js): câu hát của ba bài tự viết, mỗi bài một gói; từ khoá của các bài khác chưa có ở gói từ lẻ nào thì gom vào gói bh-tu
// nghe cho thấm, đắm mình (damminh.js)
P('dam',doiG(dmCau(),2));
P('tngu',doiG(tnCau(),2));
// hai đường học cho người đi học và người đi làm (tram.js): cùng cách với bài nói từng ngày, gói b-h-1 … b-l-12
['h','l'].forEach(goiBai);
BHAPP.forEach((b,k)=>P('bh-'+b.id,doiG(bhCau(b).map(x=>[x[0]]),k))); P('bh-tu',[...BAIHAT,...BHAPP].flatMap(b=>b.tu.map(x=>x[0])).filter(w=>/[\s-]/.test(w)||!IPA[w.toLowerCase()]).map(w=>[w,'w1',/\s/.test(w)?'bai':'word']));
const chi=process.argv.slice(2); process.stdout.write(JSON.stringify(chi.length?packs.filter(p=>chi.includes(p.id)):packs));

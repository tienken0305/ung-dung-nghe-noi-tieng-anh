// Gom mọi câu, mọi từ tiếng Anh mà app đọc thành từng gói, chọn sẵn ai đọc câu nào.
// node tools/voice-text.js > texts.json   rồi đưa cho tools/voices.py để thu giọng.
const fs=require('fs'), vm=require('vm'), path=require('path'), D=path.join(__dirname,'..');
const src=['ipa.js','data.js','voa.js','videos.js','plan.js','lines.js','skills.js','nghia.js'].map(f=>fs.readFileSync(path.join(D,f),'utf8')).join('\n;\n')+'\n;({IPA,THEMES,LESSONS,SCENES,VOA,SOUNDS,READS,TESTS,SPOKEN,PLAYS,PEOPLE,lineVoice,askVoice,NOI,YEU,CUOI,SO,TEN,SWAP,COLLO,CUM,slot})';
const {IPA,THEMES,LESSONS,SCENES,VOA,SOUNDS,READS,TESTS,SPOKEN,PLAYS,PEOPLE,lineVoice,askVoice,NOI,YEU,CUOI,SO,TEN,SWAP,COLLO,CUM,slot}=vm.runInNewContext(src);
const packs=[], P=(id,L)=>{ const seen=new Set(), items=L.filter(x=>x[0]&&!seen.has(x[0])&&seen.add(x[0])); if(items.length) packs.push({id,items}) };
VOA.forEach(v=>P(v.id,v.l.map(([w,t])=>[t,lineVoice(v.id,w)])));
LESSONS.forEach(v=>P(v.id,v.lines.map(([w,t])=>[t,lineVoice(v.id,w)])));
THEMES.forEach(t=>P('t-'+t.id,[...t.chunks.map(c=>[c[1],'w1']),...t.q.map(q=>[q,askVoice(q)])]));
SOUNDS.forEach(s=>P('s-'+s.id,[...s.pairs.flat().map(w=>[w,'w1','word']),...(s.count||[]).map((c,i)=>[c[0],i%2?'m1':'w1']),...s.say.map(w=>[w,'w1',w.includes(' ')?'':'word']),...s.sent.map(x=>[x,'w1'])]));
const sents=t=>t.match(/[^.!?]+[.!?]+["”]?/g).map(s=>s.trim());
THEMES.forEach((t,i)=>P('r-'+t.id,sents(READS[t.id].x).map(s=>[s,i%2?'m1':'w1'])));
TESTS.forEach((t,i)=>P('d-'+i,[...t.d.map((x,k)=>[x,k%2?'m1':'w1']),...t.s.map(x=>[x,'w1'])]));
P('say',SPOKEN.map(x=>[x,'w1'])); Object.entries(PLAYS).forEach(([id,L])=>P('c-'+id,[...L.map(x=>[x[0],PEOPLE[id].v]),...L.map(x=>[x[2],PEOPLE[id].v[0]==='m'?'w1':'m1'])]));
// luyện tai (skills.js), nhiều giọng thay nhau. Câu nối âm và âm lướt có thêm bản nói như thật: chữ bắt đầu bằng ~, chỉ có giọng Mỹ, cách đọc ghi ở NAT trong voices.py
const TAI=['w1','m1','w2','m2','w4','m3'], tai=i=>TAI[i%6], hai=(L,k)=>L.flatMap((x,i)=>{ const t=slot(x[0]); return [[t,tai(i+k)],['~'+t,tai(i+k),'',1]] });
P('n-noi',hai(NOI,0)); P('n-yeu',hai(YEU,3)); P('n-cuoi',CUOI.flatMap((x,i)=>[[x[0],tai(i)],[x[1],tai(i)]])); P('n-so',SO.map((x,i)=>[x[0],tai(i)])); P('n-ten',TEN.map((x,i)=>[x[0],tai(i+2)]));
// câu mẫu đổi được một phần, cụm từ của tháng, và các cụm trong sổ từ vựng
const docw=k=>k.replace(/\s*\.\.+\s*/g,' ').replace(/\bone's\b/g,'my').trim();
THEMES.forEach(t=>P('x-'+t.id,[...SWAP[t.id].flatMap(([s,alt])=>[slot(s),...alt.map(a=>slot(s,a))].map(x=>[x,'w1'])),...COLLO[t.id].flatMap(([p,,en])=>[[docw(p),'w1'],[en,'w1']])]));
Object.keys(CUM).map(docw).forEach((k,i,L)=>{ if(i%62===0) P('cum-'+i/62,L.slice(i,i+62).map(x=>[x,'w1'])) });
// từ lẻ: mọi từ có phiên âm sẵn, chia vào 48 gói nhỏ để bấm từ nào cũng tải nhanh
// từ có trong bài thì thu cả giọng Mỹ và giọng Anh; từ thông dụng khác chỉ thu giọng Mỹ (dấu 1 ở cuối)
const used=new Set(packs.flatMap(p=>p.items.flatMap(x=>x[0].toLowerCase().replace(/’/g,"'").match(/[a-z]+(?:'[a-z]+)?/g)||[])));
const hid=s=>{ let h=5381; for(const c of s) h=((h*33)^c.codePointAt(0))>>>0; return h }, W={}; Object.keys(IPA).filter(w=>w!=='mm'&&!/^[a-z]'s$/.test(w)&&!/^(fuck|shit|bitch|ass|dick|cock|pussy|damn|crap|sex|porn|bastard|piss|cunt|slut|whore|nigg)/.test(w)).forEach(w=>{ (W[hid(w)%48]??=[]).push(used.has(w)?[w,'w1','word']:[w,'w1','word',1]) }); for(let i=0;i<48;i++) P('w-'+i,W[i]||[]);
process.stdout.write(JSON.stringify(packs));

// Xếp cụm trong kho theo độ phổ biến: đếm xem trong lời nói thật người ta dùng cụm đó bao nhiêu lần, rồi ghi ra phobien.js.
// node tools/pho-bien.js <lời thoại 1> <lời thoại 2>…            ghi phobien.js cho mọi cụm trong cum.js và cumphim.js
// node tools/pho-bien.js <lời thoại 1>… --thu <file cụm>         chỉ in ra, để chọn cụm nào nên đưa vào kho trước
// Mỗi file lời thoại là chữ thường, mỗi dòng một lượt nói, và được tính ngang nhau. Đã dùng hai file:
//   phim và phim bộ: Cornell Movie-Dialogs (617 phim), 10 mùa Friends (emorynlp/character-mining), 9 mùa The Office (bradlindblad/schrute), 4,4 triệu từ
//   chuyện hằng ngày: DailyDialog, 13 nghìn cuộc nói chuyện, 1,1 triệu từ
// Chỉ lấy con số, không chép câu nào vào app.
const fs=require('fs'), vm=require('vm'), path=require('path'), D=path.join(__dirname,'..'), A=process.argv.slice(2), k=A.indexOf('--thu'), THU=k<0?'':A[k+1], F=k<0?A:A.slice(0,k);
if(!F.length){ console.log('Cần file lời thoại, xem hướng dẫn ở đầu file này.'); process.exit(1) }
const src=['ipa.js','data.js','voa.js','videos.js','plan.js','lines.js','skills.js','cum.js','cumphim.js','nghia.js'].map(f=>fs.readFileSync(path.join(D,f),'utf8')).join('\n;\n')+'\n;({KHO,KHOP,chiaTu,cumTu,khop})', {KHO,KHOP,chiaTu,cumTu,khop}=vm.runInNewContext(src);
const BO=new Set(['a','an','the','some','any']), nho=x=>BO.has(x.a[0])||x.a.includes("one's")&&!x.a.includes('be'); // take the bus, take a bus, take my bus: cùng một cụm
const DAU=new Set('so well then first now plus besides next'.split(' ')), CUOI=new Set(['too','either']); // mấy từ này còn nghĩa khác khi đứng giữa câu (so good, my first job, too big)
const KHONG=new Set('i you we they he she it who not do would will really to be look feel sound seem smell taste like just also always never people'.split(' ')); // trước “like” mà là mấy từ này thì là “thích” hoặc “trông như”, không phải “kiểu như”
const KHOI=F.map(f=>{ const W=fs.readFileSync(f,'utf8').split('\n').flatMap(l=>l.split(/(?<=[.!?…]["”]?)\s+/)).filter(Boolean).map(chiaTu), V=W.map(w=>w.some(nho)?w.filter(x=>!nho(x)):w), B=new Map(); let tu=0; W.forEach((w,i)=>{ tu+=new Set(w.map(x=>x.i)).size; for(const a of new Set(w.flatMap(x=>x.a))){ let L=B.get(a); if(!L) B.set(a,L=[]); L.push(i) } }); return {W,V,B,tu} });
// số lần trong một triệu từ, lấy trung bình của các file. noi: từ nối và câu cửa miệng thì phải đúng từng chữ
const dem=(w,noi)=>{ const s=w.toLowerCase(), p0=cumTu(w), r=p0.filter(x=>!BO.has(x)&&x!=="one's"), chat=noi||r.filter(x=>x!=='..').length<2, p=chat?p0:r; return KHOI.map(({W,V,B,tu})=>{ const X=chat?W:V, T=p.filter(x=>x!=='..').map(x=>B.get(x)||[]).sort((a,b)=>a.length-b.length)[0]||[]; let n=0; for(const i of T){ const at=khop(X[i],p); if(!at) continue; const j=X[i].findIndex(x=>x.i===at[0]); if(DAU.has(s)&&j||CUOI.has(s)&&!X[i][j].end&&j<X[i].length-1||s==='like'&&(!j||KHONG.has(X[i][j-1].a[0]))) continue; n++ } return n/tu*1e6 }) };
const tb=L=>L.reduce((a,x)=>a+x,0)/L.length, gon=x=>x>=10?Math.round(x):Math.round(x*10)/10;
console.log(KHOI.map((x,i)=>`${path.basename(F[i])}: ${x.W.length} câu, ${x.tu} từ`).join('\n'));
if(THU){ let noi=false; for(const l of fs.readFileSync(THU,'utf8').split('\n').filter(Boolean)){ if(l[0]==='#'){ noi=/noi|chunk/.test(l); console.log('\n'+l); continue } console.log([...new Set(l.split('|'))].map(w=>[w,tb(dem(w,noi))]).sort((a,b)=>b[1]-a[1]).map(([w,n])=>`${w} ${gon(n)}`).join(' | ')) } process.exit(0) }
const C=[...new Map([...KHOP,...KHO].flatMap(g=>g.L.map(x=>[x[0],g.id==='noi'||g.id==='y'||g.loai==='cau'])))].map(([w,noi])=>[w,gon(tb(dem(w,noi)))]).sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1));
fs.writeFileSync(path.join(D,'phobien.js'),`// Mỗi cụm được nói bao nhiêu lần trong một triệu từ, đếm trên lời thoại phim và chuyện hằng ngày. File này do tools/pho-bien.js ghi ra, đừng sửa tay.\nconst PHO = {\n${C.map(([w,n])=>JSON.stringify(w)+':'+n).reduce((a,x)=>{ const l=a.at(-1); if(l&&l.length+x.length<150) a[a.length-1]=l+','+x; else a.push(x); return a },[]).join(',\n')}\n};\n`);
console.log(`${C.length} cụm; không gặp lần nào: ${C.filter(x=>!x[1]).map(x=>x[0]).join(' | ')||'không có'}`);

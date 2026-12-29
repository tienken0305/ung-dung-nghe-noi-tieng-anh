// Trang trên claude.ai chỉ nhận tối đa 512 file. Lệnh này gộp vài gói giọng vào chung một file, clips.js đọc được cả hai kiểu.
// node tools/gop.js uk <thư mục ra>   -> <ra>/uk.json và <ra>/uk/*.mp3
const fs=require('fs'), path=require('path'), [,,acc,out]=process.argv, D=path.join(__dirname,'..','audio'); if(!acc||!out) throw Error('thiếu giọng hoặc thư mục ra');
const J=JSON.parse(fs.readFileSync(path.join(D,acc+'.json'),'utf8')), R={}, F={}, b36=n=>n.toString(36);
const nhom=p=>{ const [,k,n]=p.match(/^(w|v\d)-(\d+)$/)||[]; return !k?p:k==='w'?'chung-w'+n%16:p }; // 48 gói từ lẻ thành 16; tiếng phim để riêng từng tập
for(const p in J){ const f=nhom(p), x=F[f]??={n:0,b:[]}, b=fs.readFileSync(path.join(D,acc,p+'.mp3')); R[p]=(f===p?'':`>${f}:${b36(x.n)} `)+J[p]; x.b.push(b); x.n+=b.length }
for(const m of new Set(Object.values(J).join(' ').match(/>[^: ]+/g)||[])){ const f=m.slice(1); if(!F[f]){ const b=fs.readFileSync(path.join(D,acc,f+'.mp3')); F[f]={n:b.length,b:[b]} } } // file bù mà mục lục có nhắc tới
fs.rmSync(path.join(out,acc),{recursive:true,force:true}); fs.mkdirSync(path.join(out,acc),{recursive:true}); for(const f in F) fs.writeFileSync(path.join(out,acc,f+'.mp3'),Buffer.concat(F[f].b)); fs.writeFileSync(path.join(out,acc+'.json'),JSON.stringify(R));
console.log(acc,Object.keys(J).length,'gói trong',Object.keys(F).length,'file, lớn nhất',Math.round(Math.max(...Object.values(F).map(x=>x.n))/1000),'KB');

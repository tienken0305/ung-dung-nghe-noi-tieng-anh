// Trang trên claude.ai chỉ nhận tối đa 512 file. Lệnh này gộp các gói giọng vào ít file hơn, clips.js đọc được cả hai kiểu.
// node tools/gop.js uk <thư mục ra>   -> <ra>/uk.json và <ra>/uk/*.mp3
const fs=require('fs'), path=require('path'), [,,acc,out]=process.argv, D=path.join(__dirname,'..','audio'); if(!acc||!out) throw Error('thiếu giọng hoặc thư mục ra');
const J=JSON.parse(fs.readFileSync(path.join(D,acc+'.json'),'utf8')), R={}, F={}, b36=n=>n.toString(36), doc=f=>fs.readFileSync(path.join(D,acc,f+'.mp3')), so={};
// từ lẻ: 48 gói thành 16. Cùng một chủ đề (hội thoại, câu hỏi, đổi câu, bài đọc): một file. Còn lại: ba gói liền nhau một file. Tiếng phim: mỗi tập một file, file bù nối vào cuối
const nhom=p=>{ const b=p.match(/^b-([hl])-(\d+)$/); if(b) return `chung-b${b[1]}${Math.floor((b[2]-1)/4)}`; const w=p.match(/^w-(\d+)$/), t=p.match(/^[lrtx]-(\w+)$/), n=p.match(/^(c|s|k|d|cum)-/); if(w) return 'chung-w'+w[1]%16; if(t) return 'chung-'+t[1]; if(n){ const i=so[n[1]]=(so[n[1]]??-1)+1; return `chung-${n[1]}${Math.floor(i/3)}` } return p };
for(const p in J) if(/^b-\d/.test(p)) delete J[p]; // bài nói từng ngày: hơn 360 file nữa thì quá hạn 512 file và 256 MB, trên claude.ai giọng của Claude đọc. Hai con đường đi học, đi làm (b-h, b-l) thì giữ, bốn trạm một file
const them=(f,b)=>{ const x=F[f]??={n:0,b:[]}, o=x.n; x.b.push(b); x.n+=b.length; return o };
for(const p in J){ const f=nhom(p), o=them(f,doc(p)); R[p]=(f===p?'':`>${f}:${b36(o)} `)+J[p] }
const bu={}; for(const p in R) R[p]=R[p].replace(/>(\S+?)-them:(\w+)/g,(_,f,o)=>`>${f}:${b36((bu[f]??=them(f,doc(f+'-them')))+parseInt(o,36))}`);
for(const m of new Set(Object.values(R).join(' ').match(/>[^: ]+/g)||[])) if(!F[m.slice(1)]) throw Error('mục lục nhắc tới file không có: '+m);
fs.rmSync(path.join(out,acc),{recursive:true,force:true}); fs.mkdirSync(path.join(out,acc),{recursive:true}); for(const f in F) fs.writeFileSync(path.join(out,acc,f+'.mp3'),Buffer.concat(F[f].b)); fs.writeFileSync(path.join(out,acc+'.json'),JSON.stringify(R));
console.log(acc,Object.keys(J).length,'gói trong',Object.keys(F).length,'file, lớn nhất',Math.round(Math.max(...Object.values(F).map(x=>x.n))/1000),'KB');

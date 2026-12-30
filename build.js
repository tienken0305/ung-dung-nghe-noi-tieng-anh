// Ghép mọi file thành một bản chạy riêng: node build.js
// Kết quả: mo-mieng.html (mở bằng Chrome)
// và thư mục lich/ (file lịch nhắc cho từng giờ học, để trang trên GitHub Pages mở thẳng được trên iPhone).
const fs=require('fs'), path=require('path'), D=__dirname, rd=f=>fs.readFileSync(path.join(D,f),'utf8');
let h=rd('index.html');
const js=[...h.matchAll(/<script src="([\w.-]+)"><\/script>\n?/g)].map(m=>m[1]);
new (require('vm').Script)(js.map(f=>`// ${f}\n`+rd(f)).join('\n;\n')); // các file dùng chung một không gian tên: trùng tên là báo ngay
const safe=(s,f)=>{ if(/<\/script/i.test(s)||/<!--/.test(s)) throw Error('Có chuỗi đóng thẻ script trong '+f); return s };
// ảnh nhúng thẳng vào file; giọng thu sẵn thì nặng nên bản này lấy từ trang trên GitHub Pages khi có mạng
const b64=f=>fs.readFileSync(path.join(D,f)).toString('base64'), pics={icon:'data:image/png;base64,'+b64('icons/bara-192.png')}; for(const f of fs.readdirSync(path.join(D,'img')).sort()) pics[f.replace(/\.jpg$/,'')]='data:image/jpeg;base64,'+b64('img/'+f); for(const f of fs.readdirSync(path.join(D,'canh')).sort()) pics['c-'+f.replace(/\.webp$/,'')]='data:image/webp;base64,'+b64('canh/'+f);
h=h.replace(/<script src="[\w.-]+"><\/script>\n?/g,'');
h=h.replace('<link rel="stylesheet" href="style.css">',()=>'<style>\n'+rd('style.css')+'</style>');
h=h.replace(/<meta name="claude:search"[^>]*>\n/,()=>'<meta name="description" content="Người thầy tiếng Anh kèm riêng cho năm 2027: mỗi ngày giao đúng một buổi nghe, nói, đọc, viết.">\n');
h=h.replace(/<script>\/\* (?:mở bằng đường dẫn ghim|mạng yếu)[^\n]*\n|<link rel="apple-touch-icon"[^>]*>\n/g,'').replace(/(href|src)="icons\/bara-192\.png"/g,(_,a)=>`${a}="${pics.icon}"`); // bản một file thì không ghim được, chỉ giữ biểu tượng của thẻ
const sdk=safe(rd('vendor/speechsdk-1.53.0.min.js').replace(/\n?\/\/# sourceMappingURL=.*$/m,''),'speechsdk');
const lic=safe(rd('vendor/speechsdk-LICENSE.txt'),'license').trim(), csdk=safe(rd('vendor/anthropic-sdk-1.21.0.min.js'),'anthropic-sdk'), clic=safe(rd('vendor/anthropic-sdk-LICENSE.txt'),'license').trim();
h=h.replace('</body>',()=>`<script type="text/plain" id="azsdk">/*\nMicrosoft Cognitive Services Speech SDK for JavaScript 1.53.0\n${lic.replace(/\*\//g,'* /')}\n*/\n${sdk}\n</script>\n<script type="text/plain" id="claudesdk">/*\nAnthropic SDK for TypeScript 1.21.0\n${clic.replace(/\*\//g,'* /')}\n*/\n${csdk}\n</script>\n<script>window.MO_MIENG_SOLO=true;window.MO_MIENG_PIC=${JSON.stringify(pics)}</script>\n${js.map(f=>`<script>\n${safe(rd(f),f)}</script>`).join('\n')}\n</body>`);
fs.writeFileSync(path.join(D,'mo-mieng.html'),h);
const {CALTIMES,calPath,calText}=require('./calendar.js'); fs.mkdirSync(path.join(D,'lich'),{recursive:true}); for(const t of CALTIMES) fs.writeFileSync(path.join(D,calPath(t)),calText(t));
console.log('mo-mieng.html',(h.length/1024).toFixed(0)+' KB,',js.length,'file js');

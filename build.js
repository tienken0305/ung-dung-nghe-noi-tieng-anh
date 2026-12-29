// Ghép mọi file thành một bản chạy riêng: node build.js
// Kết quả: mo-mieng.html (mở bằng Chrome) và solo.json (để trang trên claude.ai cho tải bản đó về).
const fs=require('fs'), path=require('path'), D=__dirname, rd=f=>fs.readFileSync(path.join(D,f),'utf8');
let h=rd('index.html');
const js=[...h.matchAll(/<script src="([\w.-]+)"><\/script>\n?/g)].map(m=>m[1]);
new (require('vm').Script)(js.map(f=>`// ${f}\n`+rd(f)).join('\n;\n')); // các file dùng chung một không gian tên: trùng tên là báo ngay
const safe=(s,f)=>{ if(/<\/script/i.test(s)||/<!--/.test(s)) throw Error('Có chuỗi đóng thẻ script trong '+f); return s };
h=h.replace(/<script src="[\w.-]+"><\/script>\n?/g,'');
h=h.replace('<link rel="stylesheet" href="style.css">',()=>'<style>\n'+rd('style.css')+'</style>');
h=h.replace(/<meta name="claude:search"[^>]*>\n/,()=>'<meta name="description" content="Người thầy tiếng Anh kèm riêng cho năm 2027: mỗi ngày giao đúng một buổi nghe, nói, đọc, viết.">\n');
const sdk=safe(rd('vendor/speechsdk-1.53.0.min.js').replace(/\n?\/\/# sourceMappingURL=.*$/m,''),'speechsdk');
const lic=safe(rd('vendor/speechsdk-LICENSE.txt'),'license').trim();
h=h.replace('</body>',()=>`<script type="text/plain" id="azsdk">/*\nMicrosoft Cognitive Services Speech SDK for JavaScript 1.53.0\n${lic.replace(/\*\//g,'* /')}\n*/\n${sdk}\n</script>\n<script>window.MO_MIENG_SOLO=true</script>\n${js.map(f=>`<script>\n${safe(rd(f),f)}</script>`).join('\n')}\n</body>`);
fs.writeFileSync(path.join(D,'mo-mieng.html'),h); fs.writeFileSync(path.join(D,'solo.json'),JSON.stringify([h]));
console.log('mo-mieng.html',(h.length/1024).toFixed(0)+' KB,',js.length,'file js');

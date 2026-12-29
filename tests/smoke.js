const {start,go}=require('./run.js');
(async()=>{ const S=await start(); const p=await S.mk({w:1280}); await go(p,'');
 console.log('title',await p.title(),'| h1:',await p.textContent('h1'));
 const pages=['#hom-nay','#nghe','#noi','#doc-viet','#tien-bo','#nam-2027','#cai-dat','#xem-v1-1','#on','#phim-f-0','#chep','#chep-v1-1','#chep-v1-7.2','#nhai-v1-1','#ke-tp-daily-0','#ke-v1-1','#phan-xa-daily','#goi-free','#tro-chuyen','#chat-free','#chat-cafe','#am-th','#nghi','#cum-tu','#cum-tu-so','#so-tu','#kho','#kho-hoc','#kho-hoc-khach','#kho-hoc-thang-daily','#kho-nhom-noi','#kho-nhom-thang-food','#tai','#tai-noi','#tai-yeu','#tai-cuoi','#tai-am','#tai-so','#tai-xep','#tai-y','#nguoc','#nguoc-l-daily','#nguoc-v1-1','#lap','#lap-v1-7.2,v1-7.3','#lap-v1-1','#doi-daily','#doi-opinion','#doc-daily','#nhat-ky','#so-loi','#do-trinh-do','#tuan','#hoi-thay','#xong','#khong-co'];
 for(const h of pages){ const n=p.errs.length; await go(p,h); const t=await p.evaluate(()=>[document.querySelector('#main h1')?.textContent,document.documentElement.scrollWidth-innerWidth,document.querySelector('#main').textContent.trim().length]); console.log(h.padEnd(16),JSON.stringify(t),p.errs.slice(n).join(' | ')) }
 console.log('db writes on load:',await p.evaluate(()=>JSON.stringify(__log.filter(x=>x[0]==='set').slice(0,8))));
 await S.stop() })().catch(e=>{ console.error(e); process.exit(1) });

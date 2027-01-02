// Chế độ tập trung: node taptrung.js macdinh homnay nghe hoso en
const {start,go}=require('./run.js'), F=require('./rooms.js'), {ok,has,txt}=F, T={}, NAY='2027-01-02T08:00:00+07:00', PH={w:390,h:844,touch:true,gap:true,tap:1,now:NAY};
const loiCua=p=>{ const L=[]; p.on('pageerror',e=>L.push(e.message)); return L };
const SOT=()=>{ const o=[], w=document.createTreeWalker(document.querySelector('#main'),NodeFilter.SHOW_TEXT); while(w.nextNode()){ const t=w.currentNode, e=t.parentElement, s=t.data.trim(); if(!/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(s)||e.closest('[lang=en],[lang=vi]:not(html),.vi,[data-vi],.phude,script,style')||e.previousElementSibling?.lang==='en'||e.parentElement?.previousElementSibling?.lang==='en') continue; o.push(s.slice(0,60)) } return o };

// mặc định bật Chế độ tập trung, lưu riêng trong localStorage (không chạm sổ học hay file sao lưu), màn mở đầu mặc định tắt
T.macdinh=async()=>{ const S=await start({solo:1}), p=await S.mk({...PH,mo:1}), L=loiCua(p); await go(p,'');
 const r=await p.evaluate(async()=>{ const bk=await makeBackup(false); return {tap:tapTrung(),mo:conf('mo'),md:!!document.querySelector('.md'),conf:Object.keys(DB.conf),bkTap:'tap' in (bk.data.conf||{}),bkMo:'mo' in (bk.data.conf||{})} });
 ok(r.tap&&r.mo==='tat'&&!r.md&&!r.conf.length&&!r.bkTap&&!r.bkMo,'mặc định bật Chế độ tập trung, tắt Màn mở đầu, không ghi gì vào DB.conf hay file sao lưu '+JSON.stringify(r));
 await go(p,'#cai-dat'); ok(await p.getAttribute('#s-tap [data-g=tap][data-v="1"]','aria-pressed')==='true'&&await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Cài đặt: công tắc Chế độ tập trung đang bật, không tràn');
 await p.click('#s-tap [data-g=tap][data-v="0"]'); ok(await p.evaluate(async()=>!tapTrung()&&ls.get('tap')===0&&!('tap' in DB.conf)&&!('tap' in (await makeBackup(false)).data.conf)),'tắt Chế độ tập trung chỉ lưu localStorage, không chạm file sao lưu');
 await p.waitForTimeout(300); await p.reload(); await p.waitForSelector('#s-tap'); ok(await p.evaluate(()=>!tapTrung())&&await p.getAttribute('#s-tap [data-g=tap][data-v="0"]','aria-pressed')==='true','tải lại trang vẫn nhớ trạng thái tắt');
 await p.click('#s-tap [data-g=tap][data-v="1"]'); ok(await p.evaluate(()=>tapTrung()&&ls.get('tap')===1),'bật lại được ngay'); ok(!L.length,'không lỗi '+L.join()); await S.stop() };

// trang Hôm nay: gọn khoảng 1 màn iPhone, 1 danh sách, phút nghe/nói + chuỗi ngày, tắt animation nền, giữ nhắc sao lưu; tắt thì hiện lại đủ như cũ
T.homnay=async()=>{ const S=await start({solo:1});
 for(const o of [PH,{w:1280,h:860,gap:true,tap:1,now:NAY}]){ const p=await S.mk(o), L=loiCua(p); await go(p,'#hom-nay');
  const a=await p.evaluate(()=>({gon:!!document.querySelector('.home.gon'),h:document.documentElement.scrollHeight,tran:document.documentElement.scrollWidth-innerWidth,go:!!document.querySelector('.btn.go'),steps:document.querySelectorAll('.plan .steps>li').length,dupBtn:document.querySelectorAll('.plan .steps .btn').length,cdo:!!document.querySelector('.cdo-tha'),cap2:!!document.querySelector('.cap2'),rails:document.querySelectorAll('.rail').length,suoi:!!document.querySelector('.suoic'),weekc:!!document.querySelector('.weekc'),hero:!!document.querySelector('.vh1.nha'),anim:document.getAnimations().length,budOpen:!!document.querySelector('.budget-gon[open]'),td:document.querySelector('.td-gon')?.innerText.replace(/\s+/g,' ')}));
  ok(a.gon&&a.tran<=0&&a.go&&a.steps>=3&&!a.dupBtn&&!a.cdo&&!a.cap2&&!a.rails&&!a.suoi&&!a.weekc&&!a.hero&&a.anim===0&&!a.budOpen,`${o.w}: Hôm nay gọn, 1 danh sách, 0 hiệu ứng nền, không tràn ${JSON.stringify(a)}`);
  if(o.w===390) ok(a.h<=1050,`390px: chiều cao gọn trong khoảng 1 màn (${a.h}px)`);
  // bấm mở chọn thời lượng và đổi sang 15 phút
  await p.click('.budget-gon>summary'); ok(await has(p,'.budget-gon[open] .seg'),'bấm 1 dòng là mở chọn thời lượng');
  await p.click('.budget-gon [data-g=b][data-v="15"]'); ok(/15 phút/.test(await txt(p,'.budget-gon summary em'))&&await p.locator('.plan .steps>li').count()<=3,'đổi sang 15 phút cập nhật ngay danh sách');
  // phút nghe, nói, chuỗi ngày và nhắc sao lưu
  await p.evaluate(()=>{ mut('days',dadd(TODAY,-8),d=>{ d.m={nghe:900} }); mut('days',dadd(TODAY,-2),d=>{ d.m={nghe:900} }); mut('days',dadd(TODAY,-1),d=>{ d.m={noi:900} }); mut('days',TODAY,d=>{ d.m={nghe:900,noi:600} }) });
  await go(p,'#nghe'); await go(p,'#hom-nay'); const td=await txt(p,'.td-gon');
  ok(/15 phút[\s\S]*Nghe hôm nay/.test(td)&&/10 phút[\s\S]*Nói hôm nay/.test(td)&&/3 ngày[\s\S]*Chuỗi ngày học/.test(td)&&await has(p,'.luuc'),`${o.w}: hiện đúng phút nghe, nói, chuỗi ngày và giữ thẻ nhắc sao lưu (${td.replace(/\s+/g,' ')})`);
  // tắt Chế độ tập trung -> quay lại đầy đủ như trước
  await go(p,'#cai-dat'); await p.click('#s-tap [data-g=tap][data-v="0"]'); await go(p,'#hom-nay');
  const b=await p.evaluate(()=>({gon:!!document.querySelector('.home.gon'),hero:!!document.querySelector('.vh1.nha'),cdo:!!document.querySelector('.cdo-tha'),cap2:!!document.querySelector('.cap2'),rails:document.querySelectorAll('.rail').length,suoi:!!document.querySelector('.suoic'),weekc:!!document.querySelector('.weekc'),tran:document.documentElement.scrollWidth-innerWidth}));
  ok(!b.gon&&b.hero&&b.cdo&&b.cap2&&b.rails>=5&&b.suoi&&b.weekc&&b.tran<=0,`${o.w}: tắt Chế độ tập trung thì Hôm nay hiện lại đầy đủ như cũ ${JSON.stringify(b)}`);
  ok(!L.length,'không lỗi '+L.join()); await p.context().close() } await S.stop() };

// trang Nghe: Bài kế tiếp lên đầu, 4 hàng cốt lõi, mục Khám phá gấp gọn gom toàn bộ mục phụ; tắt thì về nguyên bản
T.nghe=async()=>{ const S=await start({solo:1});
 for(const o of [PH,{w:1280,h:860,gap:true,tap:1,now:NAY}]){ const p=await S.mk(o), L=loiCua(p); await go(p,'#nghe');
  const a=await p.evaluate(()=>({h2:[...document.querySelectorAll('.sec>.row1>h2')].map(x=>x.textContent.trim()),dm:!!document.querySelector('.dmi-the'),kp:!!document.querySelector('#nghe-kp'),kpOpen:!!document.querySelector('#nghe-kp[open]'),feedTab:!!document.querySelector('.tabs2 [data-v=feed]'),tran:document.documentElement.scrollWidth-innerWidth}));
  ok(a.h2[0]==='Bài kế tiếp của bạn'&&a.h2.length===4&&!a.dm&&a.kp&&!a.kpOpen&&!a.feedTab&&a.tran<=0,`${o.w}: trang Nghe gọn, Bài kế tiếp lên đầu, 4 hàng cốt lõi, có Khám phá gấp gọn ${JSON.stringify(a)}`);
  await p.click('#nghe-kp>summary'); const hrefs=await p.evaluate(()=>[...document.querySelectorAll('#nghe-kp a')].map(a=>a.getAttribute('href')));
  ok(['#van-hoa','#thich','#dam-minh','#tham','#am-nhac','#phong-van','#phut','#video-cua-toi'].every(h=>hrefs.includes(h))&&await has(p,'#nghe-kp [data-v=feed]'),`${o.w}: mở Khám phá đủ các mục phụ`);
  await p.click('#nghe-kp [data-v=feed]'); ok(/Kênh nên theo dõi/.test(await txt(p,'#main'))&&await has(p,'[data-act=tab][data-v=next]'),`${o.w}: mở được Mạng xã hội và có nút về mục Nghe`);
  await p.click('[data-act=tab][data-v=next]'); ok(await has(p,'#nghe-kp'),`${o.w}: quay lại mục Nghe chính`);
  // tắt Chế độ tập trung -> về nguyên bản
  await go(p,'#cai-dat'); await p.click('#s-tap [data-g=tap][data-v="0"]'); await go(p,'#nghe');
  const b=await p.evaluate(()=>({dm:!!document.querySelector('.dmi-the'),kp:!!document.querySelector('#nghe-kp'),feedTab:!!document.querySelector('.tabs2 [data-v=feed]'),h2:document.querySelectorAll('.sec>.row1>h2').length,tran:document.documentElement.scrollWidth-innerWidth}));
  ok(b.dm&&!b.kp&&b.feedTab&&b.h2>=8&&b.tran<=0,`${o.w}: tắt Chế độ tập trung thì trang Nghe hiện đầy đủ như cũ ${JSON.stringify(b)}`);
  ok(!L.length,'không lỗi '+L.join()); await p.context().close() } await S.stop() };

// Hồ sơ chứa các hệ thống đo phụ, màn mở quà lên cấp tắt khi bật Chế độ tập trung, mọi route phụ vẫn chạy bình thường
T.hoso=async()=>{ const S=await start({solo:1}), p=await S.mk({...PH,cap:1}), L=loiCua(p); await go(p,'#nghe');
 await p.evaluate(()=>{ mut('conf','conf',c=>{ c.hs={ten:'Minh Anh',bd:'Mèo',nhom:'lam',mat:'meo',nen:'phao',tu:'2026-12-20'} }); for(let i=1;i<=7;i++) mut('days',dadd(TODAY,-i),d=>{ d.m={nghe:1200,noi:1200} }); mut('prog','vanhoa',v=>{ v.dau={my:'2027-01-01'} }) });
 await go(p,'#hom-nay'); await p.waitForTimeout(950); ok(!await p.evaluate(()=>document.querySelector('#sheet').open)&&!await has(p,'.hv-chao .cdo-so')&&!await has(p,'.hv-chao .cdo-dg'),'Chế độ tập trung: không bật màn mở quà lên cấp và ẩn thanh cấp độ ở Hôm nay');
 await go(p,'#ho-so'); await p.waitForTimeout(950); ok(!await p.evaluate(()=>document.querySelector('#sheet').open),'ở Hồ sơ cũng không bật màn mở quà khi tập trung');
 const h=await p.evaluate(()=>({cap:document.querySelector('.hv-cap')?.innerText.replace(/\s+/g,' '),tt:!!document.querySelector('.cdo-tha .cdo-tt'),vh:document.querySelector('a[href="#van-hoa"]')?.innerText.replace(/\s+/g,' '),tham:!!document.querySelector('.hv-cay svg'),suoi:!!document.querySelector('a[href="#suoi-cam"]'),mat:!!document.querySelector('.hv-phu a[href="#chao-4"]'),moc:!!document.querySelector('.moc'),tran:document.documentElement.scrollWidth-innerWidth}));
 ok(/Cấp 3/.test(h.cap)&&h.tt&&/1 trong 8 con dấu/.test(h.vh)&&h.tham&&h.suoi&&h.mat&&h.moc&&h.tran<=0,'Hồ sơ gom đủ cấp độ, thử thách, hộ chiếu, cây nghe, suối cam, hình đại diện/phụ kiện và huy hiệu '+JSON.stringify(h));
 // mọi route phụ vẫn truy cập bình thường
 for(const r of ['#van-hoa','#thich','#am-nhac','#dam-minh','#tham','#cap-do','#suoi-cam','#phut','#phong-van']){ await go(p,r); ok(await p.evaluate(()=>!!document.querySelector('#main h1')&&document.documentElement.scrollWidth<=innerWidth),'route vẫn chạy: '+r) }
 // tắt Chế độ tập trung thì màn mở quà lên cấp lại hoạt động
 await p.evaluate(()=>ls.set('tap',0)); await go(p,'#hom-nay'); await p.waitForSelector('#sheet[open] .cdo-mung',{timeout:5000}); ok(true,'tắt Chế độ tập trung thì màn mở quà lên cấp chạy lại bình thường');
 ok(!L.length,'không lỗi '+L.join()); await S.stop() };

// giao diện tiếng Anh ở Chế độ tập trung: không tràn, dịch đủ
T.en=async()=>{ const S=await start({solo:1}), p=await S.mk(PH), L=loiCua(p); await go(p,'#cai-dat');
 await p.evaluate(()=>{ mut('conf','conf',c=>{ c.hs={ten:'Minh Anh',bd:'Mèo',nhom:'lam',mat:'meo'}; c.ngon='en' }); ngon.dat('en') });
 for(const h of ['#hom-nay','#nghe','#ho-so','#cai-dat']){ await go(p,h); if(h==='#nghe') await p.click('#nghe-kp>summary'); await p.waitForTimeout(100);
  const [tr,s]=await p.evaluate(f=>[document.documentElement.scrollWidth-innerWidth,eval('('+f+')()')],SOT.toString());
  ok(tr<=0&&s.length<=({'#nghe':16}[h]||4),`EN ${h}: không tràn (${tr}), sót ${s.length} ${s.slice(0,4).join(' / ')}`) }
 ok(!L.length,'không lỗi '+L.join()); await S.stop() };

module.exports=T;
if(require.main===module) (async()=>{ for(const k of process.argv.slice(2).length?process.argv.slice(2):Object.keys(T)){ console.log('== '+k); try{ await T[k]() }catch(e){ F.T._bad++; console.log('  FAIL ngoại lệ',String(e.stack||e).split('\n').slice(0,4).join(' ')) } } console.log(F.T._bad?F.T._bad+' LỖI':'tất cả đạt'); process.exit(F.T._bad?1:0) })();

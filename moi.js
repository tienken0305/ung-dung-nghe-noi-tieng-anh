// Bản mới của app, và dòng "Mới" ở trang Hôm nay.
// Trang đặt trên GitHub: mỗi lần mở hoặc quay lại app thì hỏi máy chủ cỡ của từng file đang chạy (chỉ hỏi phần đầu thư, vài KB). Cỡ khác là đã có bản mới: tải sẵn về rồi mở lại trang.
// iPhone hay giữ app ghim trong bộ nhớ nhiều ngày; không có phần này thì phải tự đóng hẳn app rồi mở lại mới thấy thứ vừa thêm.
const banMoi = (()=>{
  const R={co:false}; let luc=0, dang=null, ky='';
  const duong=u=>new URL(u,location.href).pathname;
  const files=()=>[...new Set([location.pathname,...$$('script[src],link[rel=stylesheet]').map(x=>x.src||x.href).filter(u=>new URL(u,location.href).origin===location.origin).map(duong)])];
  // GitHub ghi cỡ thật của file ở cuối ETag, sau dấu gạch; nơi khác thì xem Content-Length nếu file không bị nén
  const co=r=>{ const m=/-([0-9a-f]+)"$/i.exec(r.headers.get('etag')||''); return m?parseInt(m[1],16):r.headers.get('content-encoding')?0:+r.headers.get('content-length')||0 };
  async function hoi(){
    const L=files(), H=await Promise.all(L.map(u=>fetch(u,{method:'HEAD',cache:'no-store'}))); if(H.some(r=>!r.ok)) return 'loi';
    const nay={}, cu={...ls.get('ban',{})}; L.forEach((u,i)=>{ nay[u]=co(H[i]) }); // trình duyệt cũ không cho biết cỡ file đang chạy thì dùng số ghi lại lần trước
    for(const e of [...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]) if(e.decodedBodySize&&/^(navigation|script|link)$/.test(e.initiatorType)) cu[duong(e.name)]=e.decodedBodySize;
    ky=L.map(u=>nay[u]).join(); const khac=L.some(u=>nay[u]&&cu[u]&&cu[u]!==nay[u]);
    if(!khac||ls.get('ban-thu','')===ky){ ls.set('ban',nay); return 'nhu-cu' } // đã mở lại vì đúng bản này một lần rồi thì thôi, khỏi quay vòng
    await Promise.all(L.map(async u=>{ const r=await fetch(u,{cache:'reload'}); if(!r.ok) throw 0; await r.arrayBuffer() }));
    ls.set('ban',nay); R.co=true; tell('ban'); return 'moi';
  }
  // trả về: moi, nhu-cu, loi, hoặc rỗng khi vừa hỏi xong chưa tới một phút
  R.xem=(ep=false)=>{ if(!HOSTED) return Promise.resolve(''); if(R.co) return Promise.resolve('moi'); if(dang) return dang; if(!ep&&Date.now()-luc<60000) return Promise.resolve(''); luc=Date.now(); return dang=hoi().catch(()=>'loi').finally(()=>{ dang=null }) };
  R.mo=()=>{ ls.set('ban-thu',ky); ls.set('ban-xong',1); clockSave(); location.reload() };
  return R;
})();

// Thứ vừa thêm, mới nhất đứng trước: [mã, ngày lên, tên, đường dẫn]. Trang Hôm nay hiện một dòng cho mục mới nhất chưa bấm vào, trong 14 ngày.
const MOI = [
 ['noi-theo','2027-01-01','Phần Nói: bấm một lần, nghe mẫu xong là máy tự thu, từ 50% mới qua. Từng từ đọc lẻ cũng được chấm chuẩn hơn hẳn.','#noi'],
 ['mo-xe','2027-01-01','Phim khó thì mổ xẻ từng đoạn: Bara kể chuyện, giải nghĩa từng cụm, bạn nghe lại ba lần rồi đố tai. Mở một phim, bấm Mổ xẻ từng đoạn','#phim-anh'],
 ['hai-duong','2027-01-01','Hai con đường riêng cho người đi học và người đi làm: mỗi đường 12 trạm, mỗi trạm là một tình huống có thật, nói xong thì nhập vai','#lo-trinh'],
 ['phim-phut','2027-01-01','Phim thưởng theo cấp độ: 20 phim một phút, mỗi phim một thành ngữ do người thật nói, lên một cấp mở thêm hai phim','#phut'],
 ['cap-do','2027-01-01','Mười cấp độ và quà: học là có điểm, lên cấp thì mở thêm hình đại diện và phụ kiện, mỗi ngày ba thử thách nhỏ chừng 5 phút','#cap-do'],
 ['tieng-anh','2027-01-01','App có thêm giao diện tiếng Anh: vào Cài đặt, mục Ngôn ngữ của app, chọn English. Nghĩa và phụ đề vẫn có tiếng Việt','#cai-dat'],
 ['nghe-tham','2027-01-01','Hai cách học mới: Nghe cho thấm (nghe thứ mình hiểu, cây lớn theo giờ nghe) và Đắm mình (mỗi ngày bốn việc nhỏ, thử thách 30 ngày, dán chữ khắp nhà)','#tham'],
 ['van-hoa-nuoc','2027-01-01','Mỗi nước một trang sâu hơn: lịch sử, một ngày sống, món ăn, chỗ đi chơi, 95 video mới; và sáu chuyện kể về Việt Nam bằng tiếng Anh dễ','#van-hoa'],
 ['van-hoa-sau','2027-01-01','Văn hoá đi sâu: chuyện của tiếng Anh từ thời Viking, Anh Anh khác Anh Mỹ chỗ nào, và tiếng Anh ở mười hai nơi trên bản đồ','#van-hoa'],
 ['so-thich-2','2027-01-01','Sở thích: 31 điều để mê, hơn 900 video chia nhóm. Thêm V-pop, lịch sử, địa lý, chính trị, giá vàng, nhà đất, AI, huyền học, thể thao, xe…','#thich'],
 ['am-nhac','2027-01-01','Phòng Âm nhạc: 84 bài hát thật, nghe hiểu, bắt từ, rồi hát theo như karaoke. Có ba bài app tự viết, chữ chạy đúng từng nốt.','#am-nhac'],
 ['van-hoa','2026-12-31','Mục mới: Văn hoá. Hiểu người Mỹ, Anh, Úc, Canada sống và nói chuyện thế nào, rồi nhận con dấu vào hộ chiếu','#van-hoa'],
 ['so-thich','2026-12-31','Mục mới: Sở thích và Phỏng vấn. Mê K-pop, bóng đá hay cà phê thì học qua đúng điều đó','#thich'],
 ['mo-dau','2026-12-31','Màn mở đầu mới: mỗi lần mở app là một nơi khác, một bản nhạc khác, kèm vài câu tiếng Anh. Sắp Tết nên có cảnh Tết','#cai-dat-modau'],
 ['khoa-man','2026-12-31','Khoá màn hình lúc xem phim: phim to hết cỡ, chung quanh là ánh màu của phim',SOLO?'#phim-f-0':'#xem-v1-1'],
 ['the-hv','2026-12-31','Màn bắt đầu mới có nhạc, thẻ học viên và hình nền của bạn','#ho-so'],
 ['chu-gon','2026-12-31','Phụ đề gọn từng cụm, tự chỉnh được cỡ chữ và chỗ đặt',SOLO?'#phim-f-0':'#xem-v1-1'],
 ['phong-phim','2026-12-31','Phòng phim: Giải thích câu, lặp ×3 ×5, Xoay ngang',SOLO?'#phim-f-0':'#xem-v1-1'],
 ['gat','2026-12-31','Gạt ngang bằng một ngón để chuyển mục','#cai-dat-gat'],
 ['bong-tu','2026-12-31','Shadowing tự thu giọng bạn, trên 50% mới qua câu','#shadowing'],
 ['phim-toi','2026-12-30','Xem phim nền tối như rạp, chữ gọn ngay dưới hình','#phim-anh'],
 ['kho-cau','2026-12-30','Kho: câu cửa miệng, từ nối, mỗi câu một cảnh phim thật','#kho'],
 ['kho-9','2026-12-30','Kho cụm từ: thêm have, make, do, go, come, look, give, turn, put','#kho'],
 ['kho-phim','2026-12-30','Kho cụm từ: xem người thật nói take, get rồi dùng luôn','#kho'],
 ['giong-moi','2026-12-30','Bài nói có giọng đọc mới, lên xuống như người nói chuyện','#noi'],
 ['phude-nhanh','2026-12-30','Phụ đề hiện sớm hơn, bản dịch kỹ tự thay vào sau','#phim-anh'],
 ['bai-365','2026-12-30','Đủ 365 bài nói, mỗi ngày một bài: nói theo rồi tự đáp','#noi'],
 ...(isIOS?[['tai-gem','2026-12-30','iPhone nghe được giọng bạn ở mọi bài nói','#noi']]:[]),
 ...(isIOS&&!CLAPP&&SOLO?[['mot-cham','2026-12-30','Video YouTube: bấm một lần là chạy ngay','#nghe']]:[]),
 ['tim','2026-12-30','Gõ một câu tiếng Anh, nghe người trong phim nói','#tim'],
 ['canh-moi','2026-12-30','46 cảnh phim mới, bấm là chạy, có phụ đề','#phim-anh'],
 ['lotrinh','2026-12-30','Lộ trình 36 chủ đề, mỗi chủ đề đủ sáu phần','#lo-trinh'],
 ['phanxa','2026-12-30','Phản xạ với phim: nghe là đáp, máy bấm giờ','#phan-xa'],
 ['kenh','2026-12-30','13 kênh YouTube của bạn, có video mới nhất','#kenh'],
 ['bara-goi','2026-12-30','Gọi cho Bara: nói thật, nghe giọng tự nhiên','#tro-chuyen'],
 ['tepmay','2026-12-30','Video Facebook, TikTok: chữ Anh + Việt, nghe lại từng câu','#video-cua-toi'],
 ['phim','2026-12-30','Phim ảnh: 12 chủ đề, thêm nhiều cảnh mới','#phim-anh'],
 ['phude','2026-12-30','Phụ đề Anh + Việt, nghe lại từng câu','#phu-de'],
 ['rm','2026-12-30','Xem phim 3 lần như RM của BTS','#phim-f-12']
];
const moiDong = ()=>{ const xem=ls.get('moi-xem',[]), m=MOI.find(x=>{ const d=ddiff(x[1],TODAY); return d>-2&&d<14&&!xem.includes(x[0]) }); return m?`<a class="moi" href="${m[3]}" data-moi="${m[0]}"><em>Mới</em><span>${esc(m[2])}</span>${ico('right')}</a>`:'' };
document.addEventListener('click',e=>{ const a=e.target.closest?.('[data-moi]'); if(a) ls.set('moi-xem',[...new Set([...ls.get('moi-xem',[]),a.dataset.moi])].slice(-30)) },true);

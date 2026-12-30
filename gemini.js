// Tên các bản Google Gemini mà app dùng, gom về đúng một bảng này. Google ra bản mới hay bỏ bản cũ thì chỉ sửa ở đây, các file khác không ghi tên bản nào.
// Khoá của bạn gọi được những bản nào thì app tự hỏi Google rồi chỉ giữ bản có thật, nên ghi thừa một tên cũng không sao. Trong mỗi hàng, bản đứng trước được dùng trước.
// Sửa bảng xong, máy đã nối khoá từ trước tự hỏi lại Google một lần để lấy bản mới, không phải dán lại khoá (phude.js, hàm theoBang).
const GEMINI = {
  // phụ đề, trò chuyện, chữa bài, giải thích câu đang phát: các bản có lượt miễn phí, bản giỏi đứng trước, bản nhẹ đứng cuối
  chu:{ten:['gemini-helium','gemini-4-hydrogen','gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite'],giu:5,moi:x=>/^gemini-(\d[\d.]*-)?flash(-lite)?(-latest)?$/.test(x)},
  // gọi điện với Bara bằng giọng thật
  song:{ten:['gemini-4-live','gemini-3.8-live','gemini-live-1'],giu:4,moi:x=>/live|native-audio/.test(x)&&!/translate|transcribe|duplex|lyria|music|genie|tts/.test(x)},
  // nghe giúp: chép lời bạn nói ra chữ ngay lúc nói
  tai:{ten:['gemini-transcribe-live-1','gemini-3.5-transcribe-live'],giu:3,moi:x=>/transcribe/.test(x)&&/live/.test(x)},
  // bản nhẹ: trả lời nhanh nhất, nhiều lượt miễn phí nhất. Trò chuyện, Giải thích và đoạn phụ đề đầu tiên gọi bản này trước
  nhe:x=>/lite/.test(x),
  // mức nghĩ của từng bản: [lúc cần nhanh, lúc cần kỹ]. Nghĩ càng ít thì trả lời càng nhanh
  nghi:x=>GEMINI.nhe(x)?['MINIMAL','MEDIUM']:/helium/.test(x)?['MINIMAL','LOW']:['LOW','LOW']
};
// Chọn trong các tên mà khoá gọi được: tên có trong bảng trước, rồi tới bản chưa ghi trong bảng mà hợp khuôn (moi), bản mới nhất đứng trước. giu: giữ lại tối đa mấy bản
const banGem = (loai,co)=>{ const {ten,moi,giu}=GEMINI[loai]; return [...ten.filter(x=>co.includes(x)),...co.filter(x=>!ten.includes(x)&&moi(x)).sort().reverse()].slice(0,giu) };

# Fluentia

Ứng dụng kèm tiếng Anh cho người Việt mới bắt đầu, dồn sức vào nghe và nói. Mỗi ngày ứng dụng giao đúng một buổi học: nghe video nào, nghe mấy lần, nói chủ đề gì, nói mấy lần. Sau đó ứng dụng sửa lỗi, chấm phát âm và ghi lại tiến bộ của bốn kỹ năng nghe, nói, đọc, viết. Muốn nói chuyện thì bấm hình tròn mặt Bara ở giữa thanh dưới: bạn nói tiếng Anh, Bara nghe rồi đáp ngay bằng giọng tự nhiên.

## Bara và các bạn

Bara (capybara) dẫn đường ở trang Hôm nay và là người trò chuyện chính. Fio (cáo) lo phần nghe, Én phần nói, Mùi (dê) phần đọc viết, Vịt phần sổ từ; các con khác đóng vai trong 15 tình huống. Tất cả là hình vẽ riêng bằng SVG trong `ban.js`, dán như sticker lên ảnh thật.

**Suối cam của Bara** là phần thưởng lớn dần: mỗi ngày học từ 10 phút (hoặc xong hết bài thầy giao) thả được một quả cam vào suối, đủ 30 quả thì đóng một thùng, tới mốc 2, 4, 7, 10… ngày thì có thêm một bạn đến ngâm, đủ 15 bạn ở ngày thứ 250. Nghỉ ngày nào cũng không mất quả nào.

Giao diện tự đổi theo mùa và ngày lễ: mùa đông, năm mới, Tết Đinh Mùi, mùa xuân, mùa hè, mùa thu. Muốn giữ một kiểu thì vào **Cài đặt**, mục **Giao diện**. Ngày bắt đầu và kết thúc từng dịp nằm ở đầu `mua.js`.

Hai sticker ảnh `canh/toi-ua.webp` và `canh/toi-mlem.webp` là ảnh của chủ nhân app. Ai chép kho này về dùng thì thay bằng ảnh của mình.

## Màn chào và thẻ học viên

Mở app lần đầu là màn bắt đầu: hồ và núi dưới bầu trời đổi theo giờ trên máy (đêm, bình minh, ban ngày, hoàng hôn), chữ hello tự viết ra, Bara đi khinh khí cầu vẫy tay, và một bản nhạc vui. Rồi tới mấy câu hỏi: tên và biệt danh, độ tuổi và giới tính, đi học hay đi làm, hình đại diện và hình nền. Mỗi câu trả lời hiện ngay lên **thẻ học viên**; xong thì thẻ có con dấu thành viên 2027. Bấm **Để sau** thì vào học luôn, app không hỏi lại, muốn làm lúc nào thì vào **Cài đặt**.

- **Màn mở đầu** (`modau.js`, `canhmo.js`): mỗi lần mở app, Bara bay khinh khí cầu tới một nơi khác trong 13 nơi, kèm một bản nhạc khác và ba câu tiếng Anh nói được ngay; bấm bong bóng là nghe đọc. Từ 45 ngày trước Tết, cứ hai lần mở thì một lần là cảnh Tết hay năm mới, có số ngày còn lại. Tải lại trang giữa chừng hoặc mở thẳng một bài thì không hiện. Tắt, đổi thành mỗi ngày một lần, hay xem lại một nơi: Cài đặt, Màn mở đầu.
- **Nhạc mở đầu** (`audio/mo/`, `audio/chao.mp3`): máy nào cho tự phát thì nhạc lên ngay; iPhone chỉ cho phát sau cú chạm, nên chạm lần đầu là nhạc lên. Tắt rồi thì app nhớ. "Hello, Hello", "Tet Is Coming" và "River of Flowers" soạn riêng cho app, chơi bằng bộ tiếng nhạc cụ Fluid R3 của Frank Wen (giấy phép MIT). Các bài còn lại của Kevin MacLeod (incompetech.com), giấy phép Creative Commons Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/), đã cắt ngắn và chỉnh độ to: "Life of Riley", "Hep Cats", "Beachfront Celebration", "Happy Boy End Theme", "Carefree", "Monkeys Spinning Monkeys", "Cheery Monday", "Fluffing a Duck", "Local Forecast - Elevator", "Wallpaper".
- **Hình nền:** bầu trời theo giờ, mười hai cảnh vẽ riêng cho app (pháo hoa, Hồ Gươm hoa đào, Hạ Long, ruộng bậc thang, Hội An, Sài Gòn, cực quang, sân khấu, sân bóng, phòng game, trường quay, vũ trụ), sáu ảnh thật, hoặc để app tự đổi theo mùa. Hình đã chọn nằm ở đầu trang Hôm nay.
- **Hồ sơ của bạn** (`#ho-so`): thẻ, số ngày và giờ đã học, huy hiệu, đổi tên, đổi hình. Vào bằng cách bấm hình đại diện cạnh dòng chào ở trang Hôm nay.
- **Mười cấp độ và quà** (`#cap-do`, `capdo.js`): 1 phút học 1 điểm, mỗi ngày học 10, mỗi huy hiệu 50, mỗi thử thách trong ngày 5. Lên cấp thì mở thêm con vật và phụ kiện cho hình đại diện (24 con vật, 20 phụ kiện, `phukien.js`). Hình đang dùng từ trước không bị khoá.
- **Hai con đường cho người đi học và người đi làm** (`#lo-trinh-hoc`, `#lo-trinh-lam`, `tram.js`, `tramxem.js`): mỗi đường 12 trạm, mỗi trạm là một tình huống sẽ gặp thật, từ ngày đầu vào lớp tới phỏng vấn học bổng, từ ngày đầu nhận việc tới phỏng vấn xin việc. Mỗi trạm học trong phòng bài nói (`#bai-h-1` … `#bai-l-12`) rồi lấy đủ ba sao: luyện nói, nhập vai với thầy AI, mang ra đời thật. App theo thẻ học viên mà chọn đường, và đổi được bất cứ lúc nào.
- **Phim một phút, phần thưởng theo cấp** (`#phut`, `tnguxem.js`): 20 phim "English in a Minute" của VOA, mỗi phim một thành ngữ do người thật nói, có phụ đề Anh và Việt. Mỗi cấp mở hai phim. Xem ba lần, nói theo câu chính của phim, rồi nói một câu của chính mình; phim nào cũng có Shadowing và Chép chính tả.
- **Thử thách hôm nay:** mỗi ngày ba việc ngắn, một việc nghe, một việc nói, một việc về từ hoặc đọc viết, đếm thẳng từ sổ học.
- Hồ sơ nằm trong sổ học và file sao lưu. App không gửi tên, tuổi, giới tính cho máy chủ nào.

## Văn hoá, Sở thích, Phỏng vấn

Hiểu người ta trước, học câu sau; thích gì thì học qua điều đó.

- **Văn hoá** (`#van-hoa`, `vanhoa.js`, `vhxem.js`): Mỹ, Anh, Úc, Canada, mỗi nước một trang có cảnh vẽ riêng: hiểu trong một phút, cách người ta chào, khen, nhờ, từ chối, nên và không nên, câu mình hay nói mà người ta nghe khác, từ hay gặp, ngày vui trong năm. Câu nào cũng nghe được bằng giọng đọc tự nhiên và nói theo được. Trang Mỹ, Canada luôn đọc giọng Bắc Mỹ, trang Anh đọc giọng Anh; trang Úc cũng đọc giọng Anh, còn giọng Úc thật thì nghe trong video.
- **Từng nước, phần sâu** (`vannuoc.js`, `vnxem.js`): bảy chặng lịch sử, một ngày sống theo giờ, món ăn và câu gọi món, nơi đáng tới, câu hỏi để người ta kể cả buổi, 95 video chia nhóm. Trang Việt Nam có sáu chuyện kể bằng tiếng Anh dễ (Hồ Gươm, bánh Tết, áo dài, Hai Bà Trưng, cà phê sữa đá, qua đường): nghe cả chuyện, che chữ Anh rồi tự kể.
- **Văn hoá đi sâu** (`vansu.js`, `vsxem.js`): `#van-hoa-goc` kể chuyện của tiếng Anh qua mười chặng từ trước năm 449 tới hôm nay, chặng nào cũng có cảnh vẽ, từ để lại và một điều dùng được ngay; `#van-hoa-anh-my` đặt giọng Anh và giọng Mỹ cạnh nhau (âm, tên gọi, chính tả, con số, ý thật sau câu nói) và có đố tai; `#van-hoa-cac-nuoc` là bản đồ chấm với mười hai nơi nói tiếng Anh theo cách riêng. Bản đồ dựng từ Natural Earth (dữ liệu dùng tự do). Chữ riêng của từng nơi không có giọng máy, muốn nghe thật thì xem video.
- **Hộ chiếu:** cuối mỗi trang có 4 tình huống "Bạn sẽ làm gì?", trúng từ 3 trở lên là có con dấu của nước đó, ghi ngày nhận.
- **Kể về Việt Nam:** 12 câu bạn nước ngoài hay hỏi, nghe câu hỏi, tự đáp trước rồi mới mở câu mẫu.
- **Nghe cho thấm** (`#tham`, Comprehensible Input): nghe một mạch những video vừa tầm, chọn theo ba tầm nghe, độ dài và sở thích; nghe xong chấm mức hiểu, app mời lên hoặc xuống tầm. Cái cây lớn qua chín chặng theo tổng số giờ nghe, giờ nghe ngoài app cũng ghi vào được.
- **Đắm mình** (`#dam-minh`, Immersion): mỗi buổi một việc nhỏ bằng tiếng Anh, thử thách 30 ngày, nói một mình theo việc đang làm, 48 chữ để dán khắp nhà, mười thứ đổi một lần lợi cả năm.
- **Ngôn ngữ của app**: Tiếng Việt hoặc English, đổi ở Cài đặt hoặc ngay màn chào. Nút, tựa, lời hướng dẫn đổi hết; nghĩa của câu, phụ đề và mấy trang kể chuyện văn hoá vẫn là tiếng Việt.
- **Âm nhạc** (`#am-nhac`, `amnhac.js`, `nhacxem.js`): mỗi bài ba bước. Nghe và hiểu (phòng xem có phụ đề), Bắt từ (nghe thấy từ nào thì chạm từ đó), Hát theo (karaoke, màu chạy theo tiếng hát, ba mức: Đủ chữ, Đục lỗ, Thuộc lòng). Ba bài của app có giờ từng âm sẵn; bài trên YouTube dùng phụ đề làm trên máy người học hoặc chữ của YouTube. Repo không chứa lời bài hát của người khác.
- **Sở thích** (`#thich`, `thich.js`, `thichvd.js`, `thxem.js`): 31 điều xếp thành năm ngăn (nghe và xem, thể thao, hiểu thế giới, công nghệ và tiền bạc, sống mỗi ngày), từ K-pop, V-pop, bóng đá tới lịch sử, chính trị, giá vàng, AI, huyền học. Mỗi điều có 20 tới 48 video người thật chia nhóm (bóng đá theo câu lạc bộ, âm nhạc theo ca sĩ…), sáu câu hay nói, mười từ hay gặp, ba câu hỏi để bắt chuyện. Chạm trái tim để theo dõi, trang Hôm nay sẽ có câu của ngày và video về điều đó, mỗi ngày xen một kiểu khác. Thêm video: thêm một dòng vào nhóm ở `thichvd.js`.
- **Phỏng vấn** (`#phong-van`): ca sĩ K-pop, diễn viên châu Á, diễn viên và ca sĩ Âu Mỹ, cầu thủ, bài phát biểu. Video chạy ngay trong app, có phụ đề Anh và Việt như phim.

## Ba nơi chạy, cùng một mã nguồn

| Nơi chạy | Có gì | Tiến độ lưu ở đâu |
|---|---|---|
| Trang riêng trên claude.ai | Trò chuyện với Claude và được chữa bài ngay, không cần khoá, Claude nói bằng giọng tự nhiên | Tài khoản Claude |
| GitHub Pages (`index.html`) | Ghim được ra màn hình chính. Bật Bara (Google Gemini, miễn phí) thì gọi bằng giọng thật, trò chuyện và chữa bài được, dán khoá Azure Speech thì chấm được từng âm. Không có khoá vẫn học được, kể cả 15 cuộc trò chuyện theo kịch bản | Trình duyệt của máy đang dùng |
| Một file `mo-mieng.html` | Như GitHub Pages, mở thẳng từ máy, không ghim được. Giọng thu sẵn lấy từ trang GitHub Pages nên cần mạng | Trình duyệt của máy đang dùng |

Ba nơi này không tự chung tiến độ. Muốn chuyển: Cài đặt, **Xuất dữ liệu (.json)** ở nơi cũ rồi **Khôi phục dữ liệu (.json)** ở nơi mới.

## Trò chuyện

Bấm hình Bara ở giữa thanh dưới là vào nói luôn. Người trả lời là **Bara** (Google Gemini, miễn phí) hoặc **Claude**, tuỳ máy đang nối với ai.

- **Thầy mở lời trước** theo bài của ngày. Hôm sau thì hỏi tiếp đúng chuyện bạn kể hôm trước. Bấm **Đổi** để chọn một trong 36 chủ đề của năm, nói gì cũng được, hoặc đóng vai một tình huống.
- **Bí thì nói tiếng Việt:** bấm **Bí? Nói tiếng Việt**, nói câu muốn nói, thầy đưa ngay câu tiếng Anh để nói theo.
- **Sửa ngay dưới câu vừa nói**, nghe lại và nói lại cho quen được. Máy nghe nhầm thì bấm nói lại, câu cũ được thay.
- **Bấm Xong:** thầy chữa lỗi, đưa câu hay hơn, viết sẵn câu hỏi cho lần sau và ghi vài điều đáng nhớ về bạn. Những điều đó hiện ở cuối trang Trò chuyện, chỗ nào sai thì bỏ đi.
- **Lỡ thoát ra** hoặc trang tự tải lại sau khi cho phép micro: vào lại trong khoảng 20 phút là nói tiếp cuộc đang dở.
- **Gọi điện** là nói mà không nhìn chữ. Nghe xong máy tự bật micro, trên iPhone thì sau khi bạn bấm micro lần đầu.
- **Gọi bằng giọng thật** (Bara miễn phí, trên GitHub Pages): bấm **Gọi cho Bara** một lần rồi cứ nói. Tiếng nói đi thẳng tới Google Gemini Live, Bara nghe được cả cách phát âm và đáp ngay bằng giọng tự nhiên. Nghĩa tiếng Việt, câu sửa và gợi ý vẫn hiện dưới mỗi câu; bấm **Nghe** là nghe lại đúng tiếng vừa nói. Nói xong thì ngừng một chút, hoặc bấm nút giữa. Bara đang nói mà muốn chen thì cũng bấm nút giữa. Đổi giọng nam, nữ, tốc độ và thời gian chờ bằng cách bấm vào mặt Bara. Ra khỏi cuộc gọi, câu thầy vừa chữa và từ chưa thu sẵn cũng được đọc bằng giọng tự nhiên này: app chỉ gửi chữ, tiếng đọc cất trong máy nên lần sau nghe lại không tốn lượt.

Nối với ai:

- **Miễn phí, trên GitHub Pages:** vào Trò chuyện, bấm **Bật và nói chuyện ngay**. App dùng chung khoá Gemini của phần phụ đề; chưa có khoá thì tờ hướng dẫn chỉ cách lấy trong ba bước, không cần thẻ ngân hàng. Chỉ bật sau khi bạn bấm đồng ý: câu nói, bài viết, câu hỏi, trình độ, lỗi hay mắc và điều Bara ghi nhớ được gửi tới Google, và bản miễn phí cho phép Google đọc, dùng lại nội dung đó. Trò chuyện hỏi bản Gemini nhẹ trước để trả lời nhanh và để dành lượt của bản giỏi cho phụ đề; bản nào hết lượt thì tự sang bản sau. Gọi bằng giọng thật thì tiếng nói của bạn cũng được gửi đi, chỉ trong lúc gọi; micro tắt khi cúp máy hoặc khi rời app quá 45 giây. Google hết lượt gọi miễn phí thì phòng tự quay về cách cũ: chữ và giọng của máy. Tắt riêng phần gọi, hoặc tắt hẳn, trong Cài đặt.
- **Claude, trên claude.ai:** có sẵn, chọn Cho phép ở lần đầu. Mỗi câu tính vào lượt dùng của gói Claude đang có. Trong ứng dụng Claude trên điện thoại, trang không được dùng micro nên app hướng dẫn nói bằng micro của bàn phím; mở trang bằng Safari hoặc Chrome thì có micro.
- **Claude, trên GitHub Pages, không cần khoá:** vào Trò chuyện, mở mục **Muốn nói chuyện với Claude?**, dán đường dẫn của trang riêng trên claude.ai một lần. Từ đó bấm hình Bara là mở thẳng phòng nói chuyện bên đó, không cần khoá. Đường dẫn chỉ lưu trên máy đó. App ghim trên iPhone có bộ nhớ riêng, nên muốn khỏi dán lại thì mở `…/?claude=<mã trang>` bằng Safari rồi mới ghim; mã trang là phần cuối của đường dẫn claude.ai.
- **Claude, trên GitHub Pages, bằng khoá riêng:** cũng trong mục đó, dán khoá Claude API lấy ở [platform.claude.com](https://platform.claude.com/keys/api-keys). Khoá API trả tiền theo lượng dùng, tính riêng với gói Claude hằng tháng, nên hãy đặt mức chi tối đa mỗi tháng. Khoá chỉ nằm trong trình duyệt của máy đó và chỉ được gửi tới Claude.
- **Không nối với ai:** vẫn tập được 15 tình huống theo kịch bản, có giọng thu sẵn và câu mẫu để so.

## Bốn cách luyện tai, toàn người thật

Cả bốn phần dùng phim ngắn Let's Learn English của VOA, diễn viên người Mỹ. Phim nằm sẵn trong `video/`, chạy ngay trong trang, đã cắt bỏ mép dưới nơi in sẵn lời thoại nên không lộ chữ. Mỗi tập chia thành vài cảnh chừng nửa phút. Không phần nào dùng giọng máy.

- **Chép chính tả:** xem cả cảnh một lần, rồi nghe từng câu trọn vẹn và gõ lại. Câu cắt khít theo tiếng nói; các câu cụt như "Yes!" hay "Hi there!" được gom vào một lượt. Gõ tới đâu chấm tới đó: đúng thì xanh, sai thì đỏ, sót từ thì hiện dấu hỏi. Có nút nghe chậm và gợi ý một từ.
- **Luyện tai từng kỹ năng:** nối âm, từ nhỏ đọc lướt, âm cuối, âm gần giống nhau, con số, xếp lại câu, bắt ý. Mỗi buổi 8 câu lấy từ lời thoại trong phim, câu nào sai thì buổi sau gặp lại.
- **Nghe ngược:** hiểu ý bằng tiếng Việt trước, rồi nghe và nhìn chữ tiếng Anh, cuối cùng chỉ còn hình và tiếng. Câu nào không nghe ra thì bấm để xem.
- **Nghe lặp cả tuần:** mỗi tuần một hai cảnh, tự chạy lại và tự đếm lượt, mặc định 10 lượt mỗi ngày. Tắt màn hình vẫn nghe được.

Phòng nghe các bài VOA cũng chạy phim này tại chỗ, có nút lùi 5 giây, chậm lại, bật chữ Anh và chữ Việt.

## Tìm: gõ một câu, nghe người thật nói

Ô tìm nằm trên cùng trang **Nghe**. Gõ một từ hay một cụm tiếng Anh (hoặc tiếng Việt, có dấu hay không dấu) thì ra hai thứ:

- **Người thật nói:** mọi câu trong 82 phim có đúng chữ đó. Bấm phát là phim chạy đúng câu ấy, bấm Sau là sang người khác nói; có Chậm, Nghe liền các câu, và đường sang Shadowing của đúng cảnh.
- **Video:** cảnh phim, video của các kênh, video theo chủ đề, phim VOA, video Shadowing và video bạn tự thêm, lọc được theo loại, giọng và độ khó.

Chạm vào một từ ở bất cứ đâu trong app cũng có nút **Nghe trong phim**.

## Shadowing: máy tự dẫn, tự thu

Vào **Nói**, mục **Shadowing**. Bấm **Bắt đầu** một lần rồi để máy dẫn:

1. **Nghe:** xem cả cảnh phim cho hiểu chuyện.
2. **Nói theo:** mỗi câu đi bốn bước. Nghe họ nói, nói cùng họ chậm và nhỏ, nói cùng họ to như thật, rồi tới bạn: máy tự thu ngay, nói xong tự dừng và chấm. Từ 50% là qua câu. Chưa tới thì máy cho nghe lại rồi thu lại; ba lần chưa qua thì hỏi bạn muốn nói tiếp hay để lại sau.
3. **Phản xạ:** giấu chữ Anh, chỉ còn nghĩa tiếng Việt. Người trong phim vừa dứt lời là bạn nói, máy đếm bạn mở miệng sau mấy giây.
4. **Lồng tiếng:** phim im tiếng ở câu của bạn, bạn nói thay diễn viên, rồi xem lại phim với giọng của mình.

Điểm một câu gồm đúng chữ (6 phần) và nhịp, lên xuống giọng (4 phần). Chưa đúng được nửa số chữ thì chưa qua, dù giọng giống tới đâu. Phần nghe chữ chạy ngay trong máy: lần đầu tải 16 MB, không cần khoá, tiếng của bạn không gửi đi đâu. Cần iPhone từ iOS 16.4, hoặc Chrome, Edge, Firefox mấy năm gần đây; máy cũ hơn thì chỉ chấm nhịp và giọng.

## Lộ trình 36 chủ đề

Vào **Nói**, mục **Lộ trình 36 chủ đề**, hoặc bấm thẻ chủ đề ở trang Hôm nay. Mỗi tháng ba chủ đề, mỗi chủ đề chừng mười ngày. Trang của từng chủ đề gom đủ sáu phần, phần nào cũng đếm số đã làm:

1. **Bài nói từng ngày:** mỗi ngày một bài, xem mục dưới.
2. **Nghe rồi chép:** ba cảnh phim ngắn.
3. **Shadowing:** bốn cảnh.
4. **Phản xạ:** hai mươi câu.
5. **Nói ba lượt:** cùng một ý, 60, 45 rồi 30 giây. Lượt đầu có bốn câu hỏi kèm nghĩa và mẫu câu để mượn, lượt sau chỉ còn tiếng Anh.
6. **Trò chuyện** về đúng chủ đề đó.

Dưới sáu phần là danh sách bài nói từng ngày, cảnh phim người thật, video YouTube và cảnh phim cùng chủ đề.

## 365 bài nói, mỗi ngày một bài

Cả năm 2027 ngày nào cũng có bài riêng: năm câu hỏi, năm câu trả lời mẫu, sáu từ mới (2.190 từ, không từ nào lặp lại), thêm bốn bài khởi động cho những ngày trước năm mới. Ngày nào trong lịch cũng có bài của ngày đó, mở nhanh thì vào **Nói**, thẻ **Bài nói hôm nay**. Mỗi bài chừng bảy phút, hai lượt:

- **Ô nói theo dùng chung cho mọi phòng** (`sayBox` trong `voice.js`): bấm **Nghe rồi nói theo** một lần, máy đọc mẫu, dứt lời là tự thu, nói xong tự chấm. Từ 50% là qua; chưa tới thì máy đọc mẫu lại cho bạn nói lại, nhiều nhất ba lần. Muốn bỏ câu mẫu thì bấm **Nói luôn**.
- **Mở khẩu hình:** phần đọc từ cũng chỉ bấm một lần, máy dẫn từng từ. Đọc lẫn sang từ khác (think thành sink) thì máy nói ra từ đó và chỉ cách sửa.
- **Nói theo:** một bạn hỏi, một bạn trả lời mẫu, rồi bạn nói lại câu trả lời. Từ nào đúng thì xanh, sai thì đỏ.
- **Tự đáp:** chữ được giấu đi, chỉ còn câu hỏi. Bạn trả lời bằng chuyện của mình, máy bấm giờ từ lúc hỏi xong tới lúc bạn mở miệng. Bí quá bốn giây thì hiện gợi ý.

Câu nào đáp ngay thì vài hôm sau mới hỏi lại, rồi một tuần, hai tuần, một tháng. Câu nào chưa ra thì mai hỏi lại. Mỗi bài trộn tối đa ba câu cũ vào cuối lượt tự đáp, nên câu hỏi quay lại tới khi bạn đáp được mà không phải nghĩ. Xong bài thì nhờ thầy chữa năm câu vừa nói, cất sáu từ vào sổ, hoặc nói chuyện tiếp về đúng chuyện đó.

## Phản xạ: nghe là đáp, thấy là bật ra

Vào **Nói**, thẻ **Phản xạ**. Hơn 1.000 câu trong phim người thật, xếp theo 36 chủ đề của cả năm. Mỗi buổi 12 câu, có hai kiểu trộn nhau:

- **Đáp lại:** người trong phim nói, phim dừng, micro mở và đồng hồ chạy. Nói khác phim cũng được tính, miễn là thành câu. Đáp xong phim nói câu thật để so.
- **Bật ra:** chỉ hiện câu tiếng Việt, bạn nói ngay bằng tiếng Anh. Từ đúng tô xanh, từ sai tô đỏ, rồi phim nói câu thật.

Đúng và mở miệng trong 4 giây là nhanh. Câu nào đúng và nhanh trong ba ngày khác nhau thì tính là **tự bật ra**, và trang Phản xạ đếm số câu ấy theo từng tháng. Câu đã học quay lại sau 1, 3, 7, 16, 35 rồi 60 ngày; câu sai được hỏi lại cuối buổi và hỏi lại hôm sau. Máy không nghe được giọng thì bạn tự bấm giờ và tự chấm.

## Phòng xem phim

Cảnh phim, video của các kênh, phim VOA và video bạn tự mang vào đều mở trong cùng một phòng nền than, chữ Anh và chữ Việt nằm ngay dưới hình.

- **Ba lần xem:** vạch mỏng **Lần 1, Lần 2, Lần 3** nằm sát video, chạm là sang lần khác, không phải cuộn xuống cuối trang. Vạch đỏ dài ra theo phần đã xem.
- **Lặp câu:** một nút, bấm để xoay vòng: lặp mãi (∞), lặp 3 lần rồi tự sang câu sau (×3), lặp 5 lần (×5), tắt. Đang bật thì nút sáng lên và ghi đang tới lần thứ mấy. Lúc nào cũng lặp trọn câu từ chữ đầu tới chữ cuối, kể cả câu dài mà chữ hiện thành mấy cụm.
- **Từng câu:** phim tự dừng khi dứt mỗi câu. App xem giờ của video liên tục, và nhớ máy của bạn dừng trễ bao nhiêu để lần sau bấm dừng sớm lên bấy nhiêu.
- **Phụ đề gọn từng cụm:** câu nói dài được cắt thành các cụm ngắn, mỗi cụm một ý, hiện lần lượt theo tiếng nói; chữ Việt được cắt cùng lúc nên cụm nào ra nghĩa cụm đó. Cỡ vừa thì mỗi thứ tiếng nhiều nhất hai dòng. Chữ hiện từng cụm, còn Câu trước, Nghe lại, Câu sau, Lặp câu và Từng câu đều đi trọn câu. Nói theo cũng lấy cả câu, câu dài hơn 16 từ thì lấy cụm đang hiện. Phụ đề đã cất trên máy từ trước cũng tự gọn lại lúc mở ra, bản cất vẫn giữ câu gốc (`catcau.js`).
- **Chỉnh chữ:** nút cạnh nút Giải thích. Kéo cỡ chữ, chọn chữ nằm trên hình, trong hình hay dưới hình, và cách hình bao xa; phim vẫn chạy ngay phía trên nên thấy chữ đổi theo tay. Chữ trong hình chỉ có ở phim của app và video từ máy, vì YouTube không cho đặt gì đè lên khung của họ. Bảng này cũng có trong Cài đặt > Phụ đề (`cochu.js`).
- **Giải thích:** nút nhỏ dưới dòng chữ. Bấm là có ba bốn dòng tiếng Việt về cụm hay, thành ngữ và sắc thái của câu đang phát. App chỉ gửi cả câu đó, hai câu ngay trước và tên video cho bản Gemini nhẹ. Câu đã hỏi thì cất trên máy, xem lại không tốn lượt.
- **Mổ xẻ từng đoạn:** thẻ ngay dưới khung phim, cho mọi video YouTube và video từ máy đã có phụ đề (`moxe.js`). Xem một lượt để nắm chuyện trong lúc Bara viết bài; rồi phim chia thành từng đoạn ngắn, mỗi đoạn bốn bước: xem đoạn, giải nghĩa từng cụm khó (câu trong phim có tô màu cụm đó, nghĩa, khi nào dùng, nói nhanh nghe thành gì, một ví dụ khác), nghe ba lần (chậm hai thứ chữ, tốc độ thật chữ Anh, tốc độ thật không chữ), đố tai. Xong các đoạn thì xem cả phim không chữ. Bỏ dở lúc nào thì lần sau học tiếp đúng đoạn đó. Mỗi phim chỉ hỏi Gemini một lần rồi cất trên máy; hết lượt thì app tự chia đoạn và lấy nghĩa từ từ điển có sẵn. Video riêng của người học thì phải bấm đồng ý mới gửi lời phụ đề đi.
- **Xoay ngang:** nút ở góc trên bên phải, dùng được cả khi iPhone đang khoá xoay dọc. Xem ngang thì phim, chữ và thanh tua nằm gọn trong một màn hình, các nút xếp thành hai cột hai bên.
- **Khoá màn hình:** nút ổ khoá cạnh nút Chỉnh chữ. Khoá thì phòng phim thành rạp: mọi nút lặn đi, phim nở ra hết cỡ, phụ đề to hơn, chung quanh là ánh màu của phim. Chạm nhầm cũng không dừng hay tua. Chạm vào màn hình thì hiện nút Mở khoá (cầm dọc còn có nút Xoay ngang)

Phụ đề làm từ trước cũng được nắn lại cho câu này không lấn sang câu kia. Muốn mốc giờ khít hơn nữa thì mở **Cả lời thoại**, bấm **Làm lại phụ đề**.

## Video của bạn: YouTube, TikTok, Facebook

Vào **Nghe**, mục **Video của bạn**. Trên bản GitHub Pages, video nào mang vào đây cũng có chữ Anh, chữ Việt, lặp một câu, dừng sau mỗi câu, nói theo từng câu.

- **YouTube:** dán link là xem được ngay.
- **TikTok, Facebook:** hai nơi này không cho trang khác lấy tiếng từ đường dẫn. Lưu video về máy (TikTok: Chia sẻ, Lưu video) hoặc quay màn hình đoạn cần học, rồi bấm **Chọn video trong điện thoại**.
- **Phụ đề** do Google Gemini nghe và dịch, dùng khoá miễn phí của người học. Với video chọn từ máy, app chỉ gửi phần tiếng, và chỉ gửi khi người học bấm **Làm phụ đề Anh + Việt**. Bản miễn phí cho phép Google dùng lại nội dung gửi lên, nên đừng gửi video riêng tư.
- Video chọn từ máy chỉ nằm trong trình duyệt của máy đó, không vào file sao lưu.

**Đổi câu** nằm ở trang Nói: nghe ba câu cùng khung, rồi thay bằng chuyện của mình. Nối với Claude thì được chữa ngay.

Bốn phần luyện tai có sẵn trong lịch học mỗi tuần. Nghe lặp còn nằm ở trang Hôm nay, nghe lúc nào cũng được.

## Sổ từ vựng

- **Lưu từ:** bấm một từ trong bất kỳ câu nào, xem nghĩa và cách đọc, rồi bấm Lưu. Từ vào sổ kèm cả câu đang học và cả cụm đi liền với nó, ví dụ bấm `off` thì lưu `turn … off`.
- **Claude ghi thêm** nghĩa trong đúng câu đó, ba cụm hay đi cùng và lưu ý. Không nối với Claude thì nghĩa lấy trong bảng có sẵn (`nghia.js`, khoảng 2.600 từ và 490 cụm, thêm 2.190 từ của các bài nói).
- **Ôn:** thẻ nào nhớ thì thưa dần, thẻ nào quên thì mai gặp lại. Mặt trước là nghĩa và câu có chỗ trống, nói to cả câu rồi mới lật.
- **Trò chuyện:** Claude biết các từ đang học và gợi để người học dùng lại. Dùng được từ nào thì từ đó được ghi nhận ngay.

## Kho cụm từ

Mở từ trang Hôm nay, trang Nói hoặc từ Sổ từ vựng. Có 446 cụm người bản xứ dùng hằng ngày và 96 mẫu câu theo tháng. Không học thuộc danh sách: vào kho là luyện luôn, mỗi cụm nằm trong một cảnh có đầu có đuôi.

- **Cảnh thật:** 319 cụm có đúng đoạn diễn viên VOA nói cụm đó, kèm lời thoại, nghĩa và một dòng kể chuyện gì đang xảy ra.
- **Theo từng động từ:** mở `take`, `get`, `have`, `make`, `do`, `go`, `come`, `look` hay `give, turn, put` là thấy mọi cụm đi với từ đó, cụm hay gặp đứng trước.
- **Theo kiểu câu:** câu hỏi, câu đáp, nhờ và mời, nói về mình, 67 từ nối, và một trang gom hết các cụm động từ. Mỗi ngày bốn cụm, mỗi kiểu một cụm.
- **Mỗi cụm ba bước:** xem người thật nói, nói theo đúng câu đó, rồi có người hỏi và bạn trả lời bằng chuyện của mình, máy xem câu của bạn có dùng cụm vừa học không. Chỗ nào người Việt hay dịch từng chữ thì có nhắc.
- **Cuối buổi:** đáp nhanh không nhìn chữ, rồi chọn một cụm mang ra đời thực trong ngày. Dùng ngoài đời rồi thì bấm “Tôi vừa dùng rồi”, app đếm số lần.
- **Ba cấp phổ biến:** cấp 1 là cụm gần như ngày nào cũng gặp, cấp 2 tuần nào cũng gặp, cấp 3 thỉnh thoảng gặp. Buổi học hằng ngày lấy cấp 1 trước. Cách đếm nằm ở mục [Xếp cấp phổ biến](#xếp-cấp-phổ-biến).
- **Vào thẳng Sổ từ vựng:** học xong thì cụm thành thẻ trong sổ, giữ cả câu bạn vừa nói, tự quay lại lúc sắp quên, và Bara gợi để dùng lại khi trò chuyện.
- **Trong lịch học:** buổi 45 phút trở lên ngày nào cũng có bước này, buổi 30 phút thì có vào ba ngày cuối tuần. Hôm nào có ít hơn 8 thẻ đến hạn thì học bốn cụm mới; nhiều thẻ thì hôm đó chỉ ôn.

## Bật GitHub Pages

1. Trong kho này, vào **Settings**, chọn **Pages**.
2. Ở **Source** chọn **Deploy from a branch**. Ở **Branch** chọn `main`, thư mục `/ (root)`, bấm **Save**.
3. Đợi vài phút rồi mở `https://tienken0305.github.io/ung-dung-nghe-noi-tieng-anh/`. Trang vào thẳng ứng dụng.

Một trang trên GitHub Pages chỉ chứa [tối đa 1 GB](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Kho đang khoảng 725 MB (2/1/2027), phần lớn là phim và giọng đọc. Trước khi thêm nhiều phim, xem lại con số bằng `git ls-files -z | xargs -0 du -cb | tail -1`.

## Ghim ra màn hình chính iPhone

1. Mở địa chỉ trên bằng **Safari**, bấm **Chia sẻ** (không thấy thì bấm dấu ba chấm trước).
2. Chọn **Thêm vào MH chính**, rồi **Thêm**.

App ghim có sổ học riêng, không chung với Safari, nên hãy ghim trước rồi mới học. Trên iOS cũ, app ghim có thể chưa chấm được từng từ bằng micro; khi đó hãy cập nhật iOS hoặc mở trang bằng Safari.

### iPhone nghe được giọng nói ở mọi bài

Nhiều iPhone đời iOS 26 và 27 có lỗi ở bộ nhận giọng có sẵn: lần đầu nghe được, những lần sau micro vẫn sáng mà không ra chữ nào ([lỗi WebKit 321436](https://bugs.webkit.org/show_bug.cgi?id=321436)). App có cách khác: nhờ **Google Gemini** nghe giúp, miễn phí, chung khoá với phần phụ đề.

- Lần đầu vào một bài nói, app hỏi ý trước. Đồng ý rồi thì cứ bấm micro là nói, chữ hiện ra ngay trong lúc nói, từ đúng xanh, từ sai hoặc thiếu đỏ, và nghe lại được giọng mình cạnh giọng mẫu.
- Bài **Phản xạ**: người trong phim nói xong là micro tự mở, không phải bấm.
- Tiếng nói chỉ được gửi cho Google trong lúc micro đang mở. Bản miễn phí cho phép Google nghe và dùng lại, nên đừng kể chuyện riêng tư. Tắt trong Cài đặt, mục **Micro**.
- Google hết lượt miễn phí trong ngày thì app quay về bộ nhận giọng của máy.

## Gạt ngang để chuyển mục

Ở năm trang chính, gạt ngang bằng một ngón là chuyển mục: gạt sang phải thì đi từ Hôm nay tới Nghe, Trò chuyện, Nói, Đọc viết; gạt sang trái thì quay lại. Thấy ngược tay thì vào **Cài đặt**, mục **Gạt để chuyển mục**, chọn chiều kia hoặc tắt hẳn.

## Nhắc sao lưu

Sổ học nằm trong trình duyệt của máy, xoá dữ liệu trang web là mất. Đã 7 ngày kể từ lần xuất file gần nhất thì trang Hôm nay hiện một thẻ nhỏ: bấm **Xuất file** là có bản dự phòng, bấm × thì 3 ngày nữa mới nhắc lại. Trang trên claude.ai lưu trong tài khoản nên không nhắc.

## Lịch nhắc học

Trong Cài đặt, mục **Giờ học và lịch nhắc**: chọn giờ, tải file `.ics`, mở file rồi bấm **Thêm vào lịch** (hoặc **Thêm tất cả**). Lịch lặp mỗi ngày từ 1/1 đến 31/12/2027 và báo đúng giờ đã chọn.

Nếu dùng cách **Đăng ký trong Lịch**, nhớ tắt công tắc xoá cảnh báo (Remove Alarms). Để công tắc đó bật thì lịch vẫn hiện mà máy không nhắc.

## Ghép lại sau khi sửa mã

Cần Node.js, không phải cài thêm gì:

```
node build.js
```

Lệnh này tạo `mo-mieng.html` và các file trong `lich/`. Trang trên claude.ai gồm `index.html`, `style.css`, các file `.js` có tên trong `index.html`, `manifest.json`, `icons/`, `img/`, `canh/`, `may/`, `audio/` và các ảnh trong `video/`. Một trang trên claude.ai chỉ chứa tối đa 512 file và 256 MB, nên phim nằm trong kho riêng của trang (mục `assets`, tối đa 1 GB), còn `video/kho.json`, chỉ có ở đó, ghi tập nào có mã nào: `{"v1-1":"mã 32 ký tự",…}`. Giọng Anh cần gộp bớt bằng `node tools/gop.js uk <thư mục ra>` trước khi đưa lên. Trang đó khai báo dùng `sample` (có `webSearch`), `tts`, `dictation`, `speech`, `microphone`, `db`, `assets`, `user`, `downloads` và `ui`.

## Khi Google đổi tên các bản Gemini

Tên các bản Gemini mà app gọi nằm trong đúng một bảng, `gemini.js`: hàng `chu` cho phụ đề, trò chuyện, chữa bài và giải thích câu; hàng `song` cho gọi bằng giọng thật; hàng `tai` cho nghe giúp. Bản đứng trước được dùng trước. Thêm, bớt hay đổi thứ tự ở đó là xong: máy nào đã nối khoá thì tự hỏi lại Google một lần rồi theo bảng mới, không phải dán lại khoá. Bản chưa ghi trong bảng mà hợp khuôn tên thì app tự xếp vào sau.

## Thu lại giọng đọc sau khi sửa câu

Câu mẫu, câu hỏi và từ lẻ được thu trước bằng giọng máy học. Giọng Mỹ có hai bản: `audio/tn/` là bản mới, lên xuống giọng gần như người nói chuyện, app dùng trước, có đủ mọi câu trong bài; `audio/us/` giữ từ lẻ, tiếng thật của diễn viên VOA và bản cũ để dự phòng. Giọng Anh ở `audio/uk/`. Lời thoại phim VOA thì không: đó là tiếng thật của diễn viên. Câu nào chưa thu thì app dùng giọng của Claude, của Azure hoặc của máy. Sửa câu trong các file nội dung xong thì thu thêm:

```
node tools/voice-text.js > texts.json       # gom mọi câu và từ cần thu
python tools/giong-moi.py thu texts.json …  # giọng Mỹ mới: thu, nghe lại bằng máy
python tools/giong-moi.py goi texts.json …  # gói những bài đã đủ câu vào audio/tn/
python tools/voices.py ...                  # từ lẻ và giọng Anh: thu, nghe lại, rồi gói vào audio/us, audio/uk
```

Cách cài và các bước nằm ở đầu hai file đó. Chạy lại thì chỉ thu những câu mới. Chữ nào giọng mới đọc sai (pho, latte, tên người Việt) thì ghi cách đọc vào bảng `DOC` ở đầu `tools/giong-moi.py`.

## Cắt lại phim

`tools/phim/` giữ các bước đã dùng để cắt phim VOA thành từng cảnh, từng câu, cùng nghĩa tiếng Việt của mọi câu. Thứ tự và cách chạy nằm trong `tools/phim/README.md`.

## Thêm cụm vào kho

Cụm mới viết vào `cumphim.js`, cách viết một dòng nằm ở đầu file đó. Viết xong thì chạy:

```
node tools/anh-cum.js                       # cắt cho mỗi cụm một tấm hình đúng lúc diễn viên nói cụm đó
node tools/pho-bien.js phim.txt ngay.txt    # đếm lại độ phổ biến, ghi vào phobien.js
```

### Xếp cấp phổ biến

`tools/pho-bien.js` đếm mỗi cụm được nói bao nhiêu lần trong một triệu từ, lấy trung bình của hai phần: lời thoại phim và phim bộ (4,4 triệu từ), và chuyện hằng ngày (1,1 triệu từ). Nghe tiếng Anh chừng hai tiếng là khoảng 15 nghìn từ, nên cụm từ 40 lần trở lên thì gần như ngày nào cũng gặp (cấp 1), từ 10 lần thì tuần nào cũng gặp (cấp 2), còn lại là cấp 3. App chỉ giữ con số, không chép câu nào của các bộ lời thoại đó.

## File nào làm gì

| File | Việc |
|---|---|
| `index.html`, `style.css` | Khung trang và giao diện |
| `goiy.js` | Câu hỏi và mẫu câu để mượn cho 48 chủ đề nói ba lượt |
| `data.js`, `voa.js`, `videos.js`, `plan.js`, `ipa.js` | Nội dung: chủ đề, 82 bài VOA, video, âm khó, bài đo, phiên âm |
| `core.js` | Lưu tiến độ, sao lưu, khôi phục và tính ngày nhắc sao lưu |
| `calendar.js`, `lich/` | Lịch nhắc học: cách tạo file `.ics`, và file tạo sẵn cho từng giờ |
| `manifest.json`, `icons/`, `.nojekyll` | Để ghim ra màn hình chính và để GitHub Pages mở thẳng ứng dụng |
| `coach.js` | Xếp buổi học mỗi ngày, tính điểm tiến bộ |
| `talk.js`, `lines.js` | Trang và phòng Trò chuyện, gọi điện, kịch bản của 15 tình huống |
| `chuyen.js` | Claude mở lời bằng chuyện gì, nhớ gì về bạn, tờ chọn chủ đề |
| `chude.js`, `bai.js` | 36 chủ đề của năm và bài của từng ngày: 5 câu hỏi kèm câu trả lời mẫu, 6 từ mới, lời mở đầu. Đủ 365 ngày của năm 2027 và bốn bài khởi động |
| `bainoi.js` | Phòng luyện của từng bài (`#bai-<tháng>-<ngày>`): nói theo, tự đáp, hỏi lại câu cũ |
| `lotrinh.js` | Lộ trình 36 chủ đề và trang của từng chủ đề |
| `shadow.js`, `nhip.js` | Mục Shadowing: máy tự dẫn bốn bước, chấm từng câu, vẽ lên xuống giọng, phản xạ, lồng tiếng vào phim |
| `maynghe.js`, `may/` | Tai nghe trong máy: nghe câu bạn nói và chấm từng chữ, không cần khoá. Làm lại các file này bằng `tools/may-nghe.py`, giấy phép ở `may/BAN-QUYEN.txt` |
| `phanxa.js` | Mục Phản xạ: nghe là đáp, máy bấm giờ |
| `tim.js` | Ô tìm chung: câu trong phim và mọi video |
| `teacher.js` | Lời nhờ Claude chữa bài, đóng vai, nhận xét |
| `sotu.js` | Sổ từ vựng: lưu từ, Claude ghi thêm, trang sổ từ, nối với phần ôn và trò chuyện |
| `nghia.js` | Nghĩa tiếng Việt của khoảng 2.600 từ và 490 cụm, tìm từ gốc, tìm cụm trong một câu |
| `phim.js`, `video/` | Phim người thật: lời, nghĩa, mốc giây từng câu và lượt chép chính tả; mỗi tập một file `.mp4` và một ảnh |
| `canh.js` | Chạy phim tại chỗ theo từng câu, từng cảnh; phòng Chép chính tả |
| `tai.js` | Luyện tai từng kỹ năng, nghe ngược, nghe lặp |
| `cum.js`, `cumphim.js`, `phobien.js` | Nội dung kho cụm từ: cụm theo nhóm việc, cụm có cảnh phim, và số lần mỗi cụm được nói |
| `kho.js` | Kho cụm từ: trang kho, trang một nhóm, và buổi luyện |
| `skills.js` | Câu để thay phần giữa, cụm từ theo tháng, nghĩa của bài đọc |
| `link.js` | Nối với Claude bằng khoá API riêng khi mở app ngoài claude.ai |
| `moc.js` | Huy hiệu cột mốc ở trang Tiến bộ |
| `khoe.js` | Vẽ phiếu cuối ngày thành một tấm ảnh để lưu hoặc gửi bạn bè, vẽ ngay trên máy |
| `mienphi.js` | Thầy miễn phí: Bara trả lời bằng Google Gemini, chung khoá với `phude.js`; tờ xin phép trước khi gửi |
| `goithat.js` | Gọi bằng giọng thật: micro tới Gemini Live qua WebSocket, tiếng đáp phát ngay; lời dặn cho cuộc gọi, tờ xin phép gửi tiếng nói; đọc mẫu câu chưa thu sẵn bằng giọng đó |
| `tainghe.js` | Tai nghe cho iPhone: Gemini chép lời ngay trong lúc nói; đường dây hỏng thì gửi cả đoạn vừa thu; tờ xin phép |
| `player.js` | Cho video YouTube chạy ngay trong trang (chỉ bản trên GitHub Pages): lặp câu, dừng từng câu, bù độ trễ của máy, nút Xoay ngang. Trên iPhone và Safari có một khung nạp sẵn lúc đang xem danh sách, nên bấm thẻ một lần là video chạy có tiếng |
| `catcau.js` | Cắt câu phụ đề dài thành cụm ngắn, chữ Anh và chữ Việt cắt cùng một lúc |
| `khoaman.js` | Khoá màn hình khi xem phim |
| `cochu.js` | Cỡ chữ và chỗ đặt phụ đề, bảng Chỉnh chữ |
| `chao.js` | Màn chào lúc mới vào, thẻ học viên, trang hồ sơ, chọn hình nền |
| `bautroi.js` | Bầu trời theo giờ, khinh khí cầu, pháo hoa |
| `canhmo.js` | Bảy cảnh vẽ cho màn mở đầu và trang Văn hoá: Hồ Gươm ngày Tết, chợ hoa miền Tây, Sài Gòn đêm năm mới, London, New York, Sydney, hồ núi Canada |
| `vanhoa.js`, `vhxem.js` | Văn hoá: nội dung bốn nước và trang kể về Việt Nam; trang, hộ chiếu, con dấu, đố vui |
| `phukien.js` | Tám con vật mới và hai mươi phụ kiện cho hình đại diện; mã hình có dạng `cho` hoặc `cho+vuongmien` |
| `tram.js`, `tramxem.js` | Hai con đường đi học, đi làm: 24 bài (ghi giống `bai.js`, mã `h-1` … `l-12`), tình huống, vai của thầy, việc ngoài đời; con đường 12 trạm ở trang Lộ trình, thẻ trạm kế tiếp, ba sao |
| `phimphut.js`, `thanhngu.js`, `tnguxem.js` | Phim một phút: lời và mốc giây (tạo bằng `tools/phim/phut/`), bảng thành ngữ, trang `#phut` và phần nói sau khi xem |
| `capdo.js` | Mười cấp độ, điểm tính từ sổ học, ba thử thách mỗi ngày, màn mở quà, trang `#cap-do`. Sổ riêng ở `prog/cap` |
| `damminh.js`, `damxem.js` | Nghe cho thấm và Đắm mình: chữ và video; trang, cái cây, cách chọn video vừa tầm. Sổ riêng ở `prog/dam` |
| `en.js`, `ento.js` | Giao diện tiếng Anh: `ento.js` là bảng chữ (mỗi dòng: chữ Việt¦chữ Anh, `{}` là chỗ điền số hoặc tên), `en.js` thay chữ ngay lúc trang hiện ra. Trang nào cũng vẫn viết bằng tiếng Việt; thêm chữ mới thì thêm một dòng vào bảng, thiếu thì chỗ đó hiện tiếng Việt |
| `vannuoc.js`, `vnxem.js` | Văn hoá từng nước, phần sâu: lịch sử, một ngày, món ăn, nơi chốn, sáu chuyện kể về Việt Nam |
| `vansu.js`, `vsxem.js` | Văn hoá đi sâu: chuyện của tiếng Anh, Anh Anh và Anh Mỹ, tiếng Anh ở mười hai nơi; dòng thời gian, bản đồ chấm, đố tai |
| `amnhac.js`, `nhacxem.js` | Âm nhạc: 84 bài hát trên YouTube (chỉ tên bài, từ khoá và lời dẫn, không có lời bài hát), ba bài app tự viết có giờ từng âm; trang bài, trò Bắt từ, phòng karaoke |
| `thich.js`, `thichvd.js`, `thxem.js` | Sở thích và Phỏng vấn: câu, từ, câu hỏi của 31 sở thích; bảng video chia nhóm; các trang và nút theo dõi |
| `modau.js` | Màn mở đầu: 13 nơi, lời chào, câu tiếng Anh, bản nhạc của từng nơi, cách xoay vòng |
| `canhve.js` | Hai mươi tám hình nền vẽ bằng SVG, dùng cả cho thẻ Sở thích và trang Phỏng vấn |
| `gemini.js` | Bảng tên các bản Google Gemini, một chỗ duy nhất để đổi |
| `voice.js`, `clips.js`, `match.js`, `azure.js` | Micro, giọng đọc, giọng thu sẵn, so khớp từng từ, chấm từng âm |
| `audio/` | Mỗi bài một file `.mp3`, `us.json` và `uk.json` ghi câu nào nằm ở đâu. Gói `v…` là tiếng thật cắt từ phim, gói `b-…` là bài nói từng ngày, các gói khác là giọng thu sẵn |
| `rooms1.js`, `rooms2.js` | Các phòng luyện nghe, nói, đọc, viết |
| `rooms3.js` | Soi chỗ nối âm trong một câu, phòng đổi câu |
| `views.js`, `settings.js`, `mouth.js`, `app.js` | Các trang chính, Cài đặt, hình cái miệng, chuyển trang |
| `ban.js` | Bara và các bạn: hình vẽ, dáng đứng, đồ theo mùa, miệng nhúc nhích theo tiếng |
| `canhphim.js` | Mục Phim ảnh: cảnh phim chính hãng trên YouTube xếp theo 12 chủ đề và theo từng bộ phim; danh sách nằm ở `FILMS` trong `videos.js` |
| `kenh.js`, `kenhxem.js` | Kênh của bạn: 13 kênh YouTube hay xem, mỗi kênh hơn chục video đã thử chạy trong app, xếp từ dễ tới khó; trang kênh lấy video mới nhất thẳng từ YouTube |
| `phude.js` | Phụ đề Anh + Việt cho mọi video YouTube: Google Gemini nghe và dịch bằng khoá miễn phí của người học, cất trên máy đó. Hai tay cùng làm: bản nhẹ viết từng đoạn ngắn để có chữ sớm, bản giỏi nghe cả khúc dài rồi thay bằng bản dịch kỹ. Đang xem danh sách nào thì app làm sẵn 40 giây đầu cho mấy video đang hiện. Nắn mốc giờ cho câu này không lấn sang câu kia, và giải thích câu đang phát. Kho này không chứa lời thoại phim |
| `tepmay.js` | Trang Video của bạn, video chọn từ máy: cất, làm ảnh bìa, nhặt phần tiếng để làm phụ đề, chỉ cách lưu video TikTok và Facebook |
| `moxe.js` | Mổ xẻ phim từng đoạn: gom phụ đề thành câu, nhờ Gemini chia đoạn và giải nghĩa cụm, rồi cầm lái phim qua bốn bước xem, giải nghĩa, nghe ba lần, đố tai |
| `suoi.js` | Suối cam của Bara: phần thưởng theo số ngày học, trang riêng và thẻ ở Hôm nay, Tiến bộ |
| `moi.js` | Tự lấy bản mới trên GitHub Pages (so cỡ từng file với máy chủ mỗi lần mở app), và danh sách `MOI` cho dòng "Mới" ở Hôm nay |
| `mua.js`, `canh/` | Sáu giao diện theo mùa, đầu trang có ảnh thật, hai sticker ảnh |
| `art.js`, `img/` | Ảnh minh hoạ cho từng bài và tên người chụp |
| `vendor/` | Bộ chấm phát âm của Microsoft và thư viện của Anthropic, kèm giấy phép |
| `tools/` | Vẽ lại biểu tượng, gom câu cần thu, thu và gói giọng đọc, gộp gói cho trang trên claude.ai, cắt phim |

## Thử sau khi sửa

Cần Playwright. Chạy trong thư mục `tests`, mỗi lệnh in `ok` hoặc `FAIL` từng mục:

```
node smoke.js                                      # mở mọi trang, tìm lỗi và tràn khung
node rooms.js firstday                             # học trọn buổi đầu tiên
node rooms.js sound think write resume saybox denied
node rooms.js tube tubes cham ve rap trongcau      # video YouTube và phim VOA chạy ngay trong trang, nút quay lại về đúng chỗ, lặp và dừng trọn câu
node chat.js live call errors script               # trò chuyện: có Claude, gọi điện, lỗi, theo kịch bản
node chat.js mo le viet giu app                    # lời mở đầu, ngày lễ, nói tiếng Việt khi bí, nói tiếp cuộc dở, trong ứng dụng Claude trên iPhone
node chat.js page pin key stream voice norange     # đường dẫn sang claude.ai, đường dẫn ghim, khoá Claude API (máy chủ giả), giọng thu sẵn
node mienphi.js bat noi hoi loi tat                # thầy miễn phí bằng khoá Gemini, với máy chủ Google giả
node goithat.js goi loi dut go mic im tat doc      # gọi bằng giọng thật, đọc mẫu bằng giọng tự nhiên, với máy chủ Gemini Live giả
node tainghe.js nghe xin loi rot may phong noitheo tat diec thu   # iPhone nghe bằng Gemini, với máy chủ Gemini Live giả
node moc.js bang moi bam gap khoe                  # huy hiệu cột mốc, các dòng gấp mở, ảnh để khoe
node notebook.js save fill noai page find review chat merge   # sổ từ vựng
node kho.js nd cap page hoc mot dolai on lich phim thang noai iphone    # kho cụm từ: nội dung khớp câu và cảnh phim, cấp phổ biến, trọn một buổi, ôn, xếp lịch
node phimanh.js                                   # mục Phim ảnh: chủ đề, trang phim, tìm phim, phim thứ Bảy
node kenh.js                                      # Kênh của bạn: danh sách, video mới nhất, phòng xem, Shadowing, kênh chặn phát
node bong.js trang cau kho px long im chan yt      # Shadowing với phim thật, tai nghe thật và micro giả biết nói: tự thu, mốc 50%, phản xạ, lồng tiếng rồi ghép vào phim, tiếng ồn, micro bị chặn
node noi.js o tu cham im                            # Ô nói theo và phòng Mở khẩu hình, với tai nghe thật và micro giả biết nói: tự thu sau câu mẫu, mốc 50%, đọc lẫn từ, im lặng, rời trang
node phanxa.js dulieu trang buoi sua lich tay iphone claude   # Phản xạ: kho câu, một buổi trọn vẹn, câu quay lại theo ngày, tự chấm, iPhone
node lotrinh.js dulieu trang chude ke goiy claude duong phong  # Lộ trình 36 chủ đề: đường dẫn, số đã làm, nói ba lượt theo chủ đề; hai con đường đi học, đi làm
node bai.js trang noi bi tay iphone on lich         # Bài nói từng ngày: nói theo, tự đáp, câu cũ quay lại, tự chấm, iPhone, lịch cả năm
node tim.js dulieu trang video to claude           # Tìm chung: câu trong phim, lọc video, tờ xem từ nghe trong phim
node chat.js san                                   # đường sang trang Claude ghi sẵn trên bản GitHub
node phude.js khoa lam nhanh cau khit loi dai san trang nhin co tron ngan   # phụ đề Anh + Việt, bản nhanh và bản kỹ, làm sẵn, cỡ chữ, nghe lại từng câu, cắt câu cho khít, với máy chủ Google giả
node phude.js kin                                  # nút khoá màn hình khi xem phim
node phude.js giai lan ngang xoay xoaykho bang     # giải thích câu, thanh ba lần xem, cầm ngang máy, nút Xoay ngang, bảng tên Gemini
node amnhac.js dulieu trang bat hat              # Âm nhạc: danh sách bài, trang bài, Bắt từ, karaoke
node capdo.js bang trang mo viec chon phim  # Cấp độ, quà, thử thách mỗi ngày: điểm cộng đúng, mỗi cấp mở quà một lần, hình đang dùng không bị khoá; phim một phút mở đúng cấp
node dam.js dulieu trang nghe ngay  # Nghe cho thấm và Đắm mình: chọn video vừa tầm, cây lớn theo giờ nghe, việc trong ngày, thử thách 30 ngày
node en.js bang doi trang chao       # Giao diện tiếng Anh: bảng chữ sạch, đổi qua đổi lại, hai mươi trang không tràn, màn chào
node vanhoa.js dulieu trang do sau nuoc theo tieng tro  # Văn hoá, Sở thích, Phỏng vấn: nội dung, giọng đọc, đố vui, con dấu, theo dõi
node chao.js mo bo cu sua nen nhac modau canh    # màn chào, thẻ học viên, hồ sơ, hình nền, nhạc, màn mở đầu
node tepmay.js chon link xoa goi-y tieng          # video chọn từ máy, link TikTok và Facebook, clip gợi ý
node moxe.js dulieu bai dodang hetluot rieng dai ngang   # mổ xẻ phim từng đoạn: trọn một bài, học dở, hết lượt Gemini, video riêng, video dài, cầm ngang
node suoi.js dem trang moi                        # suối cam: số cam, thùng, bạn tới đúng với số ngày học
node rooms3.js phim soi chep tai typed y           # phim đủ và đúng mốc, chép chính tả, luyện tai
node rooms3.js nguoc lap laptay doi doinoai loa giong   # nghe ngược, nghe lặp, đổi câu, giọng Claude
node rooms3.js khen                                # điểm thấp thì động viên, sticker ló lên không che nút
node audio.js file cau gop                         # câu nào trong bài cũng có bản thu, file khớp mục lục, bản gộp cho claude.ai
node backup.js backup replace merge solo nhac      # sao lưu, khôi phục, bản chạy riêng, thẻ nhắc sau 7 ngày (chạy node build.js trước)
node pages.js safari pinned oldios desktop claude onefile insets capnhat rot sang gap gat   # GitHub Pages, app ghim, lịch nhắc, tự lấy bản mới, giữ màn hình sáng, gạt ngang để chuyển mục
node azure-phone-offline.js azure realsdk phone offline fail noai
node schedule.js choi seg midnight sunday fresh    # xếp lịch, đổi số phút, qua nửa đêm
node cache.js cache cacheNew mixed retry           # mạng chậm
node contrast.js 390 0 '#hom-nay' '#tro-chuyen'    # độ rõ của chữ trên nền; thêm MUA=tet ở đầu để thử giao diện Tết
node year.js                                       # cả năm 2027, chạy lâu
```

Muốn thử app vào một ngày khác thì đặt giờ ở đầu lệnh, ví dụ mùng 1 Tết: `NGAY=2027-02-06T08:00:00+07:00 node rooms.js firstday`. Lời chào và lời mở đầu của các ngày lễ nằm trong bảng `LE` ở `chuyen.js`.

## Không đưa lên đây

Khoá Claude API, khoá Azure, khoá Gemini, video người học chọn từ máy và file sao lưu tiến độ (`fluentia-….json`, bản cũ là `mo-mieng-….json`). Ứng dụng chỉ giữ khoá trong trình duyệt, không ghi vào file sao lưu.

## Nguồn

- Hội thoại, phim và tiếng trong phim Let's Learn English: VOA Learning English, [learningenglish.voanews.com](https://learningenglish.voanews.com), thuộc phạm vi công cộng. Phim đã cắt bỏ phần không có lời thoại và mép dưới của khung hình, rồi nén lại. Nghĩa tiếng Việt do app này dịch.
- Phiên âm: CMU Pronouncing Dictionary (giấy phép ở đầu `ipa.js`). Danh sách từ thông dụng: wordfreq, CC BY-SA 4.0.
- Chấm từng âm: Microsoft Cognitive Services Speech SDK 1.53.0, giấy phép MIT.
- Giọng Mỹ mới cho câu mẫu (`audio/tn/`): tạo bằng [Supertonic 3](https://github.com/supertone-inc/supertonic), gói chạy trên [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx), giấy phép MIT. Cũng là giọng máy học, không phải người thật đọc.
- Giọng thu sẵn cho từ lẻ và giọng Anh: tạo bằng [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) v1.0, cách đọc từng từ theo [misaki](https://github.com/hexgrad/misaki), cả hai theo giấy phép Apache 2.0. Đây là giọng máy học, không phải người thật đọc.
- Độ phổ biến của cụm từ: đếm trên [Cornell Movie-Dialogs](https://www.cs.cornell.edu/~cristian/Cornell_Movie-Dialogs_Corpus.html), lời thoại Friends trong [character-mining](https://github.com/emorynlp/character-mining), The Office trong [schrute](https://github.com/bradlindblad/schrute), và [DailyDialog](http://yanran.li/dailydialog). Ở đây chỉ có con số đếm được.
- Ảnh minh hoạ: 53 ảnh trên Flickr, giấy phép [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), đã cắt và thu nhỏ. Tên người chụp và đường dẫn ảnh gốc nằm ở cuối `art.js` và trong Cài đặt, mục Nguồn bài học.
- Bara và các bạn: vẽ riêng cho app này bằng mã trong `ban.js`. Phông chữ: Google Sans Flex và Shantell Sans, giấy phép OFL, lấy từ Google Fonts.
- Nối với Claude: Anthropic SDK for TypeScript 1.21.0, giấy phép Apache 2.0. Giấy phép của các gói đi kèm nằm trong `vendor/anthropic-sdk-LICENSE.txt`. Bản trong `vendor/` được đóng gói bằng esbuild 0.28.2 từ mã gốc, không sửa gì: `esbuild --bundle --minify --format=iife --platform=browser`, gán vào `globalThis.AnthropicSDK`.
- Các video khác chỉ là đường dẫn tới YouTube và thuộc về kênh gốc.

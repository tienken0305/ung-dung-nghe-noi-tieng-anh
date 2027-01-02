# Cắt phim VOA thành từng cảnh, từng câu

Phim gốc: Let's Learn English cấp 1 (52 tập) và cấp 2 (30 tập) của VOA Learning English, [learningenglish.voanews.com](https://learningenglish.voanews.com), thuộc phạm vi công cộng. Kết quả nằm sẵn trong `phim.js`, `video/` và `audio/us/v*.mp3`, nên chỉ cần chạy lại khi muốn sửa câu hoặc thêm phim.

Cần `ffmpeg`, Python có `numpy`, `soundfile`, `sherpa_onnx` (nghe lại bằng mô hình parakeet), và `opencv-python-headless` bản 4 cho ảnh bìa. `<S>` là thư mục làm việc chứa mô hình, `<voa>` là thư mục dữ liệu, chép `du-lieu/` vào đó trước.

| Bước | Lệnh | Việc |
|---|---|---|
| 1 | `tai-trang.py <kho> <voa>/trang`, `tai-phim.py <voa>` | Tải trang bài và phim gốc, tách tiếng |
| 2 | `loi.py <voa>`, `bo-loi.py <voa>` | Đọc lời thoại trên trang, bỏ phần giảng ngữ pháp và lời hát |
| 3 | `nghe-phim.py`, `mat-na.py` | Máy nghe cả phim để lấy giờ từng từ, tìm đoạn phim dừng cho học viên tập nói |
| 4 | `cat-phim.py <S> <voa> tinh <bài,…>` | Khớp lời với giờ, chia câu, chia cảnh, ghi `moc/` |
| 4b | `va-moc.py <S> <voa>` | Vá tay vài chỗ máy gán câu vào nhầm đoạn phim. `nghe-ky.py` nghe lại một câu ở nhiều tốc độ để quyết định chữ nào đúng |
| 5 | `nghia.py <voa>` | Ghép nghĩa tiếng Việt trong `vi/` và các chỗ sửa trong `sua/`, ghi `moc-xong/` |
| 6 | `cat-phim.py <S> <voa> phim <bài,…>` | Cắt và nén phim. Phải chạy trước bước 7 |
| 7 | `tieng-xong.py <S> <voa> <bài,…>` | Cắt tiếng từng câu rồi cho máy nghe lại |
| 8 | `soat.py <voa>`, `soat-mep.py <voa> <bài …>` | In các câu mà máy nghe khác với chữ, để sửa tiếp trong `sua/` |
| 9 | `anh-phim.py <voa> <voa>/anh <bài,…>` | Lấy một khung hình làm ảnh bìa |
| 10 | `goi-phim.py <kho> <voa>` | Chép phim, ảnh, tiếng vào kho và ghi `phim.js` |

Trong `vi/` mỗi dòng là `số câu|nghĩa`. Có thể thêm `=câu tiếng Anh|nghĩa` để sửa chữ, `+` để nhập vào câu trước, `-` để bỏ câu. File bắt đầu bằng `a` đánh số theo `moc-cu/`, các file khác theo `moc/`. Trong `sua/` cách viết giống vậy, đánh số theo `moc-xong/` lúc chưa sửa, thêm `@đầu,cuối` để nới hai mép câu.

## Cắt lại mép câu và gom lượt chép chính tả

Thư mục `mep/` làm việc trên `phim.js` đang có, không cần phim gốc. Mỗi câu bắt đầu ngay trước tiếng nói đầu tiên và hết ngay sau tiếng cuối, câu bị bẻ đôi được nối lại, rồi các câu ngắn được gom thành lượt để chép (`n` trong `phim.js`). File tiếng cũ giữ nguyên, chỉ ghi lại mục lục `audio/us.json`; đoạn nào file cũ không có thì nằm ở `audio/us/<tập>-them.mp3`. Sau khi `goi-phim.py` ghi lại `phim.js` thì phải chạy lại phần này.

Tạo một thư mục trống rồi đứng trong đó mà chạy. Đặt `MO_HINH` là thư mục mô hình parakeet, `VAD` là file `silero_vad.onnx`. `<4>` là chạy bốn phần `0/4` tới `3/4` cùng lúc.

| Bước | Lệnh | Việc |
|---|---|---|
| 1 | `lay.py <kho>` | Lấy câu ra `canh.json`, tách tiếng ra `wav/` |
| 2 | `sua_cau.py canh.json a.json` | Nối các câu bị bẻ đôi theo danh sách `SUA` (đã làm một lần rồi thì để danh sách trống) |
| 3 | `vad.py`, `nghe-phim.py <4>` | Tìm chỗ có tiếng người; nghe cả tập để lấy giờ từng từ |
| 4 | `mep.py a.json b.json` | Đặt lại hai mép của từng câu |
| 5 | `nghi.py b.json b.txt`, `nghe-cau.py b.json n.json b.txt <4>`, `so.py b.json n.json` | Chọn câu đáng ngờ, nghe riêng từng câu, so với lời |
| 6 | `thu-mep.py b.json n.json c.json`, `mep-cu.py c.json d.json` | Câu còn thừa thiếu thì thử mép khác, giữ mép nghe ra đúng nhất. Kết quả của lệnh sau nằm ở `d.json.va` để xem rồi sửa vào `c.json` |
| 7 | `git -C <kho> show aa11e69:phim.js > goc.js`, `git -C <kho> show aa11e69:audio/us.json > us-goc.json`, `lay.py <kho> goc.js goc.json` | Lấy bản đầu tiên, lúc các file `audio/us/v*.mp3` được cắt ra. Mọi lần sửa đều tính chỗ trong file từ bản này |
| 7b | `goi.py <kho> goc.json c.json us-goc.json` | Gom lượt chép, ghi `phim.js`, `audio/us.json` và các gói bù |
| 8 | `soat-tieng.py <kho>` | So hình sóng: tiếng của từng câu có đúng là câu đó trong phim không |

### Dời một mép cho đúng

Nghe thấy một câu còn thừa hay thiếu chữ thì chỉ sửa đúng chỗ đó, không chạy lại cả bảng trên:

```
python tools/phim/mep/doi-mep.py <kho> v1-17 33 103.115        # hai câu nói liền: câu 32 hết và câu 33 bắt đầu ở giây 103,115
python tools/phim/mep/doi-mep.py <kho> v1-32 55 cuoi=209.87    # cạnh câu là quãng trống: chỉ dời mép cuối của câu 55
python tools/phim/mep/doi-mep.py <kho> v2-3 35 dau=144.33 144.36    # chỉ dời mép đầu; số cuối là giây mở miệng nói chữ đầu
```

Câu đếm từ 0. Lệnh sửa mốc giờ trong `phim.js` (hoặc `phimphut.js`), nén lại tiếng của đúng những câu đó và sửa mục lục `audio/us.json`. Chỉ cần `ffmpeg`. Xong thì chạy `node build.js`, rồi trong `tests/`: `node rooms3.js phim`, `node audio.js file`.

Giờ từng từ do máy nghe ra hay bị trễ, nên bước 4 (`mep.py`) từng đặt nhiều mép lấn vào chữ đầu của câu sau. Ngày 2/1/2027 đã đặt lại 396 chỗ nối giữa hai câu và 56 mép cạnh quãng trống. Chạy lại bước 4 là mất các chỗ này.

`cum.js` trỏ tới câu phim bằng số thứ tự (`p:'v1-20.40'`), nên nối hay bỏ câu thì phải đổi số theo. `node tests/kho.js phim` bắt được chỗ trỏ sai.

## Phim một phút (`phut/`)

Phim "English in a Minute" của VOA, cùng cách làm nhưng ngắn hơn. `<P>` là thư mục làm việc ở ngoài kho, có `thutu.txt` (số, mã trang VOA, thành ngữ) và phim gốc.

| Bước | Lệnh | Việc |
|---|---|---|
| 1 | `cat-phut.py <P> <số,…>` | Bỏ lời chào đầu và cuối, cắt mép có chữ in sẵn, nén phim |
| 2 | `lap.py <P> <P>/lam` | Ghép lời, nghĩa (`loi-1.txt`) và mốc giờ từng từ |
| 3 | `tieng-xong.py` (thư mục trên) | Cắt tiếng từng câu, `soat.py` nghe lại xem có đúng lời không |
| 4 | `anh-phut.py <P>/lam <phần>` | Ảnh bìa và dải khung hình |
| 5 | `goi-phut.py <kho> <P>/lam` | Chép vào `video/`, `audio/us/`, ghi `phimphut.js` và mục lục tiếng |

Câu mẫu và câu hỏi của từng thành ngữ nằm ở `hang.txt`, đã đưa vào `thanhngu.js`.

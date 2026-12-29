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

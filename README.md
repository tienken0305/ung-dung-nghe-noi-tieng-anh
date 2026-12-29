# Mở miệng 2027

Ứng dụng kèm tiếng Anh cho người Việt mới bắt đầu, dồn sức vào nghe và nói. Mỗi ngày ứng dụng giao đúng một buổi học: nghe video nào, nghe mấy lần, nói chủ đề gì, nói mấy lần. Sau đó ứng dụng sửa lỗi, chấm phát âm và ghi lại tiến bộ của bốn kỹ năng nghe, nói, đọc, viết.

## Ba nơi chạy, cùng một mã nguồn

| Nơi chạy | Có gì | Tiến độ lưu ở đâu |
|---|---|---|
| Trang riêng trên claude.ai | Claude chữa bài, gọi điện đóng vai người nước ngoài | Tài khoản Claude |
| GitHub Pages (`index.html`) | Ghim được ra màn hình chính, chấm từng âm bằng Azure Speech nếu có khoá, không có Claude chữa bài | Trình duyệt của máy đang dùng |
| Một file `mo-mieng.html` | Như GitHub Pages, mở được khi không có trang web, không ghim được | Trình duyệt của máy đang dùng |

Ba nơi này không tự chung tiến độ. Muốn chuyển: Cài đặt, **Xuất dữ liệu (.json)** ở nơi cũ rồi **Khôi phục dữ liệu (.json)** ở nơi mới.

## Bật GitHub Pages

1. Trong kho này, vào **Settings**, chọn **Pages**.
2. Ở **Source** chọn **Deploy from a branch**. Ở **Branch** chọn `main`, thư mục `/ (root)`, bấm **Save**.
3. Đợi vài phút rồi mở `https://tienken0305.github.io/ung-dung-nghe-noi-tieng-anh/`. Trang vào thẳng ứng dụng.

## Ghim ra màn hình chính iPhone

1. Mở địa chỉ trên bằng **Safari**, bấm **Chia sẻ** (không thấy thì bấm dấu ba chấm trước).
2. Chọn **Thêm vào MH chính**, rồi **Thêm**.

App ghim có sổ học riêng, không chung với Safari, nên hãy ghim trước rồi mới học. Trên iOS cũ, app ghim có thể chưa chấm được từng từ bằng micro; khi đó hãy cập nhật iOS hoặc mở trang bằng Safari.

## Lịch nhắc học

Trong Cài đặt, mục **Giờ học và lịch nhắc**: chọn giờ, tải file `.ics`, mở file rồi bấm **Thêm vào lịch** (hoặc **Thêm tất cả**). Lịch lặp mỗi ngày từ 1/1 đến 31/12/2027 và báo đúng giờ đã chọn.

Nếu dùng cách **Đăng ký trong Lịch**, nhớ tắt công tắc xoá cảnh báo (Remove Alarms). Để công tắc đó bật thì lịch vẫn hiện mà máy không nhắc.

## Ghép lại sau khi sửa mã

Cần Node.js, không phải cài thêm gì:

```
node build.js
```

Lệnh này tạo `mo-mieng.html`, `solo.json` và các file trong `lich/`. Trang trên claude.ai gồm `index.html`, `style.css`, các file `.js` có tên trong `index.html`, `manifest.json`, `icons/` và `solo.json`.

## File nào làm gì

| File | Việc |
|---|---|
| `index.html`, `style.css` | Khung trang và giao diện |
| `data.js`, `voa.js`, `videos.js`, `plan.js`, `ipa.js` | Nội dung: chủ đề, 82 bài VOA, video, âm khó, bài đo, phiên âm |
| `core.js` | Lưu tiến độ, sao lưu và khôi phục |
| `calendar.js`, `lich/` | Lịch nhắc học: cách tạo file `.ics`, và file tạo sẵn cho từng giờ |
| `manifest.json`, `icons/`, `.nojekyll` | Để ghim ra màn hình chính và để GitHub Pages mở thẳng ứng dụng |
| `coach.js` | Xếp buổi học mỗi ngày, tính điểm tiến bộ |
| `teacher.js` | Nhờ Claude chữa bài, đóng vai, nhận xét |
| `voice.js`, `match.js`, `azure.js` | Micro, giọng đọc, so khớp từng từ, chấm từng âm |
| `rooms1.js`, `rooms2.js` | Các phòng luyện nghe, nói, đọc, viết |
| `views.js`, `settings.js`, `mouth.js`, `app.js` | Các trang chính, Cài đặt, hình cái miệng, chuyển trang |
| `vendor/` | Bộ chấm phát âm của Microsoft, kèm giấy phép |
| `tools/icons.js` | Vẽ lại biểu tượng từ cái miệng của app |

## Thử sau khi sửa

Cần Playwright. Chạy trong thư mục `tests`, mỗi lệnh in `ok` hoặc `FAIL` từng mục:

```
node smoke.js                                      # mở mọi trang, tìm lỗi và tràn khung
node rooms.js firstday                             # học trọn buổi đầu tiên
node rooms.js call sound think write resume saybox denied
node backup.js backup replace merge solo           # sao lưu, khôi phục, bản chạy riêng (chạy node build.js trước)
node solo-button.js                                # nút tải bản chạy riêng
node pages.js safari pinned oldios desktop claude onefile insets   # GitHub Pages, app ghim, lịch nhắc
node azure-phone-offline.js azure realsdk phone offline fail noai
node schedule.js choi seg midnight sunday fresh    # xếp lịch, đổi số phút, qua nửa đêm
node cache.js cache cacheNew mixed retry           # mạng chậm
node year.js                                       # cả năm 2027, chạy lâu
```

## Không đưa lên đây

Khoá Azure và file sao lưu tiến độ (`mo-mieng-….json`). Ứng dụng chỉ giữ khoá trong trình duyệt, không ghi vào file sao lưu.

## Nguồn

- Hội thoại và video Let's Learn English: VOA Learning English, thuộc phạm vi công cộng.
- Phiên âm: CMU Pronouncing Dictionary (giấy phép ở đầu `ipa.js`). Danh sách từ thông dụng: wordfreq, CC BY-SA 4.0.
- Chấm từng âm: Microsoft Cognitive Services Speech SDK 1.53.0, giấy phép MIT.
- Các video khác chỉ là đường dẫn tới YouTube và thuộc về kênh gốc.

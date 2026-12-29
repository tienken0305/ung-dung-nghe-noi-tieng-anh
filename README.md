# Mở miệng 2027

Ứng dụng kèm tiếng Anh cho người Việt mới bắt đầu, dồn sức vào nghe và nói. Mỗi ngày ứng dụng giao đúng một buổi học: nghe video nào, nghe mấy lần, nói chủ đề gì, nói mấy lần. Sau đó ứng dụng sửa lỗi, chấm phát âm và ghi lại tiến bộ của bốn kỹ năng nghe, nói, đọc, viết.

## Hai bản, cùng một mã nguồn

| Bản | Có gì | Tiến độ lưu ở đâu |
|---|---|---|
| Trang riêng trên claude.ai | Claude chữa bài, gọi điện đóng vai người nước ngoài | Tài khoản Claude |
| Bản chạy riêng `mo-mieng.html` | Chấm từng âm bằng Azure Speech nếu có khoá, không có Claude chữa bài | Trình duyệt của máy đang dùng |

Tạo bản chạy riêng (cần Node.js, không phải cài thêm gì):

```
node build.js
```

Lệnh này tạo `mo-mieng.html` và `solo.json`. Trang trên claude.ai gồm `index.html`, `style.css`, các file `.js` có tên trong `index.html`, và `solo.json`.

## File nào làm gì

| File | Việc |
|---|---|
| `index.html`, `style.css` | Khung trang và giao diện |
| `data.js`, `voa.js`, `videos.js`, `plan.js`, `ipa.js` | Nội dung: chủ đề, 82 bài VOA, video, âm khó, bài đo, phiên âm |
| `core.js` | Lưu tiến độ, sao lưu và khôi phục |
| `coach.js` | Xếp buổi học mỗi ngày, tính điểm tiến bộ |
| `teacher.js` | Nhờ Claude chữa bài, đóng vai, nhận xét |
| `voice.js`, `match.js`, `azure.js` | Micro, giọng đọc, so khớp từng từ, chấm từng âm |
| `rooms1.js`, `rooms2.js` | Các phòng luyện nghe, nói, đọc, viết |
| `views.js`, `settings.js`, `mouth.js`, `app.js` | Các trang chính, Cài đặt, hình cái miệng, chuyển trang |
| `vendor/` | Bộ chấm phát âm của Microsoft, kèm giấy phép |

## Thử sau khi sửa

Cần Playwright. Chạy trong thư mục `tests`, mỗi lệnh in `ok` hoặc `FAIL` từng mục:

```
node smoke.js                                      # mở mọi trang, tìm lỗi và tràn khung
node rooms.js firstday                             # học trọn buổi đầu tiên
node rooms.js call sound think write resume saybox denied
node backup.js backup replace merge solo           # sao lưu, khôi phục, bản chạy riêng (chạy node build.js trước)
node solo-button.js                                # nút tải bản chạy riêng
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

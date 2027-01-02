# AGENTS.md: hồ sơ hoàn công của Fluentia

Dành cho lập trình viên hoặc AI vào bảo trì sau này. Đọc hết file này trước khi sửa. Chi tiết từng phần nằm ở `README.md` và ở dòng ghi chú đầu mỗi file mã. Số liệu đếm ngày 2/1/2027.

Fluentia là app học nghe, nói tiếng Anh kèm 1-1 cho người Việt mới học, dùng chủ yếu trên iPhone: https://tienken0305.github.io/ung-dung-nghe-noi-tieng-anh/. Đây là web tĩnh, không framework, không bundler, không máy chủ riêng. Giao diện, ghi chú trong mã và lời commit đều viết bằng tiếng Việt.

## 1. Kiến trúc

### App chạy thế nào

- `index.html` nạp 92 file `.js` theo thứ tự bằng `<script src>`. Các file dùng chung một không gian tên, nên tên khai báo ở ngoài cùng không được trùng nhau. Thêm file mới thì phải thêm vào `index.html`.
- `app.js` đọc phần sau dấu `#` của địa chỉ, rồi mở trang chính trong `VIEWS` hoặc phòng học trong `ROOMS`.
- Tiến độ của người học nằm trong biến `DB` ở `core.js`. Chỉ ghi qua `mut()`, `setConf()` và `drop()`, đừng gán thẳng vào `DB`.
- Cùng một bộ mã chạy ở ba nơi: GitHub Pages, một trang riêng trên claude.ai, và bản một file `mo-mieng.html`. Mã phân biệt bằng `HOSTED`, `SOLO`, `FILE1` ở `core.js`. Sửa gì cũng phải chạy được ở cả ba.

### Thư mục

| Thư mục | Vai trò |
|---|---|
| gốc repo | Toàn bộ mã của app. GitHub Pages phục vụ thẳng từ đây, nên `index.html` và `.nojekyll` phải nằm yên ở gốc |
| `audio/` | 1.313 file, 351 MB: câu và từ thu sẵn, tiếng phim, nhạc nền (`audio/mo/`) |
| `video/` | 625 file, 349 MB: phim VOA đã cắt (`.mp4`) và ảnh |
| `img/`, `canh/`, `icons/` | Ảnh minh hoạ; ảnh theo mùa và sticker; biểu tượng app |
| `may/` | Bộ nhận giọng nói chạy ngay trên điện thoại, chấm nói không cần khoá |
| `lich/` | 80 file lịch nhắc `.ics`, do `build.js` sinh ra, đừng sửa tay |
| `vendor/` | Thư viện Microsoft Speech và Anthropic, kèm giấy phép |
| `tests/` | Bộ thử bằng Playwright: `run.js` là khung chung, `mock.js` giả lập micro, giọng nói và Claude |
| `tools/` | Thu giọng, cắt phim, vẽ biểu tượng, đếm độ phổ biến. App không nạp gì từ đây |
| `.github/workflows/` | `test.yml` thử app, `trang.yml` chạy lại khi cập nhật trang bị hỏng |

### File cốt lõi

Bảng đủ từng file nằm ở mục "File nào làm gì" trong README. Những file cần biết trước:

| Mảng | File |
|---|---|
| Giao diện | `index.html`, `style.css`; `app.js` chuyển trang; `views.js` các trang chính; `settings.js` Cài đặt; `rooms1.js`, `rooms2.js`, `rooms3.js` các phòng luyện |
| Dữ liệu bài học | `data.js`, `voa.js`, `videos.js`, `plan.js`, `ipa.js`, `bai.js`, `chude.js`, `tram.js`, `phim.js`, `cum.js`, `cumphim.js`, `nghia.js`, `vanhoa.js`, `thich.js`. Cách ghi một dòng nằm ở đầu từng file |
| Tiến độ | `core.js` sổ học, sao lưu, khôi phục; `coach.js` xếp buổi học mỗi ngày và tính điểm |
| Audio | `clips.js` tìm và phát bản thu; `voice.js` chọn giọng, giữ micro; `match.js`, `maynghe.js`, `azure.js` chấm nói |
| Video và phụ đề | `player.js` video YouTube và video chọn từ máy; `canh.js` phim có sẵn; `phude.js` phụ đề Anh, Việt làm bằng Gemini; `catcau.js` cắt câu |
| Thầy AI | `teacher.js`, `talk.js`, `link.js` với Claude; `mienphi.js`, `goithat.js`, `tainghe.js` với Gemini; `gemini.js` là chỗ duy nhất ghi tên các bản Gemini |
| Tự lên bản mới | `moi.js`: mỗi lần mở app thì so cỡ từng file với máy chủ, khác thì tải bản mới. Danh sách `MOI` trong đó là dòng "Mới" ở trang Hôm nay |

**Chế độ tập trung** (mặc định bật) rút gọn trang Hôm nay và trang Nghe:

- `core.js`: hàm `tapTrung()` đọc khoá `mm-tap` trong localStorage.
- `views.js`: nhánh `gon` vẽ hai trang gọn. `app.js` gắn lớp `tap-nha` vào `body` khi trang Hôm nay gọn đang mở.
- `capdo.js`: tắt màn mở quà lên cấp và lời báo điểm. `chao.js`: lời chào ngắn, và trang Hồ sơ (`#ho-so`) gom cấp độ, thử thách, hộ chiếu, cây nghe, huy hiệu.
- `settings.js`: công tắc `#s-tap`. `style.css`: khối `/* ---- chế độ tập trung ---- */`.

**Bảng dịch `ento.js`** dùng cho giao diện tiếng Anh, khoảng 4.500 dòng. Trang nào cũng viết bằng tiếng Việt, `en.js` thay chữ ngay khi trang hiện ra. Mỗi dòng là `chữ Việt¦chữ Anh`, `{}` là chỗ điền số hoặc tên. Thêm hay sửa chữ trên giao diện thì phải thêm dòng tương ứng, nếu không chỗ đó vẫn hiện tiếng Việt khi người học chọn English. Nghĩa của câu, phụ đề Việt và lời thầy viết riêng thì cố ý giữ tiếng Việt, đừng đưa vào bảng.

## 2. Build, thử, đưa lên

### Build

```
node build.js
```

Chỉ cần Node.js, không phải cài gì thêm. Lệnh này ghép ra `mo-mieng.html` (git bỏ qua file này) và tạo lại `lich/`. GitHub Pages chạy thẳng file gốc nên không cần bước build, nhưng vẫn phải chạy lệnh này sau mỗi lần sửa mã: tên trùng nhau và lỗi cú pháp bị báo ở đây.

### Thử

Cài một lần, trong thư mục `tests`:

```
npm ci && npx playwright install --with-deps chromium
```

Máy ảo đã có sẵn Playwright và Chromium (như môi trường đám mây của Claude Code) thì bỏ qua bước này, vì `npm ci` có thể kéo về một bản Playwright đòi Chromium khác.

Tối thiểu trước mỗi lần đẩy lên:

```
node smoke.js                                   # mở mọi trang, cỡ máy tính
node smoke.js 390                               # cỡ iPhone
node smoke.js 390 off                           # cỡ iPhone, tắt Chế độ tập trung
node taptrung.js macdinh homnay nghe hoso en    # Chế độ tập trung
node en.js bang                                 # bảng dịch
node backup.js backup replace merge solo nhac   # sao lưu, khôi phục; chạy node build.js trước
node audio.js file moi cau gop                  # câu nào cũng có bản thu, mục lục khớp file
```

- Sửa phần nào thì chạy thêm bài của phần đó, danh sách ở mục "Thử sau khi sửa" trong README. Mỗi mục in `ok` hoặc `FAIL`, có lỗi thì lệnh thoát với mã 1.
- Luôn ghi tên bài sau tên file như trên. Mười một file, trong đó có `backup.js`, `rooms.js`, `chat.js`, `pages.js`, `en.js`, mà gọi không kèm tên bài thì không thử gì cả nhưng vẫn thoát như đã đạt, phần lớn còn in "tất cả đạt".
- Nhiều bài đo thời gian thật. Gặp `FAIL` lúc máy đang bận thì chạy lại riêng bài đó rồi hãy kết luận.
- `run.js` tắt Chế độ tập trung cho các bài thử cũ. Muốn thử khi bật thì truyền `tap:1` vào `S.mk()`.
- Google, Claude và YouTube trong bộ thử đều là giả, nên vẫn cần mở thử trên iPhone thật sau khi đưa lên.

### Đưa lên GitHub Pages

1. Chạy `git pull --rebase origin main` rồi `git push origin main`. Không dùng `--force`, vì có thể có người hoặc phiên AI khác cùng đẩy lên nhánh này.
2. `pages-build-deployment` của GitHub dựng lại trang, mất chừng 2 phút. Người học mở lại app là `moi.js` tự lấy bản mới, chậm nhất khoảng 10 phút vì bộ nhớ đệm của GitHub. `moi.js` chỉ so cỡ file: sửa mà mọi file giữ nguyên số byte thì app đang mở sẵn không nhận ra.
3. `test.yml` ("Thử ứng dụng") chạy `build.js` và `smoke.js` ở hai cỡ màn hình. Việc này chạy song song và không chặn bản hỏng, nên phải thử trước khi đẩy.
4. `trang.yml` ("Chạy lại khi cập nhật trang bị hỏng"): bước 2 mà hỏng thì chờ 60 giây rồi tự chạy lại, tối đa hai lần, và chỉ khi commit đó vẫn là bản mới nhất của `main`. Có việc này vì ngày 1/1/2027 máy của GitHub nghẽn mạng, trang đứng yên ở bản cũ. Tính tới 2/1/2027 trang chưa hỏng thêm lần nào, nên việc này chưa từng phải chạy thật. Vẫn hỏng sau hai lần thì vào tab Actions bấm chạy lại bằng tay.

GitHub Pages cho tối đa 1 GB, repo đang khoảng 725 MB. Xem con số này trước khi thêm phim hay giọng đọc.

## 3. Quy tắc sống còn

### Giữ nguyên định dạng sao lưu `.json`

File người học đã xuất, kể cả file cũ tên `mo-mieng-….json`, phải luôn khôi phục được. Khuôn hiện nay, do `makeBackup()` ghi và `readBackup()` đọc:

```
{ "app":"mo-mieng", "v":1, "at":…, "day":"2027-01-02", "summary":{…},
  "data":{ "conf":{…}, "days":{…}, "cards":{…}, "mist":{…}, "journal":{…}, "videos":{…},
           "lessons":{…}, "prog":{…}, "tests":{…}, "reviews":{…}, "talks":{…}, "recs":{…} },
  "parts":{…} }        // chỉ có khi người học chọn kèm bản ghi giọng
```

- `app` vẫn là `mo-mieng` dù app đã đổi tên thành Fluentia, `v` vẫn là 1. File có `app` khác hoặc `v` lớn hơn 1 thì bị từ chối.
- Không đổi tên, không bỏ mục nào trong `COLS`. Cần chỗ lưu mới thì mở một sổ con trong `prog`, như `prog/cap` và `prog/dam` đã làm.
- Mã của từng mục chỉ gồm chữ không dấu, số và các dấu `_ - . ~ : @ +`, dài tối đa 120. Mã khác kiểu này sẽ bị bỏ khi khôi phục mà không báo gì.
- Không đổi tên kho trên máy người học: IndexedDB `mo-mieng` và tiền tố `mm-` trong localStorage. Đổi là họ mất tiến độ.
- Khoá Claude, Azure, Gemini và lựa chọn riêng của từng máy (như `mm-tap`) chỉ nằm trong localStorage, không bao giờ ghi vào `DB` hay file sao lưu.

### Giữ Chế độ tập trung gọn

- Mặc định bật, lưu riêng trên từng máy. Màn mở đầu mặc định tắt (`mo:'tat'` trong `CONF0`).
- Hôm nay chỉ có: lời chào, một nút bắt đầu, ba con số (phút nghe, phút nói, chuỗi ngày), một danh sách bước, và một dòng gấp để chọn thời lượng. Tất cả vừa khoảng một màn iPhone, không hiệu ứng chuyển động, không hàng thẻ, không cấp độ. Ngoại lệ duy nhất là thẻ nhắc sao lưu, phải giữ.
- Nghe chỉ có bốn hàng, "Bài kế tiếp của bạn" đứng đầu. Các phòng phụ nằm trong mục gấp "Khám phá".
- Tính năng mới đặt vào "Khám phá" hoặc trang Hồ sơ, đừng thêm vào Hôm nay.
- Gọn nhưng không xoá: trang nào cũng vẫn mở được bằng địa chỉ của nó, và tắt công tắc thì bản đầy đủ hiện lại như cũ.

### Giữ cấu trúc gói audio

- `audio/<tn|us|uk>/<gói>.mp3` là nhiều bản thu nối liền nhau. `audio/<tn|us|uk>.json` là mục lục: `"gói":"mã:độ-dài mã:độ-dài …"`, số ghi ở hệ 36, đúng thứ tự trong file. App chỉ tải đúng khúc cần phát, nên đổi file mp3 mà không làm lại mục lục là phát sai câu.
- Mã tính từ nguyên văn câu (`hid()` trong `teacher.js`). Sửa một chữ hay một dấu trong câu là câu đó mất bản thu, phải thu lại.
- Mục `>file:chỗ` nghĩa là các câu đứng sau nằm ở file đó, từ byte đó. 92 file `audio/us/…-them.mp3` (79 của phim VOA, 13 của phim một phút) không đứng tên trong mục lục nhưng được trỏ tới bằng cách này. Đừng tưởng thừa mà xoá.
- Giọng Mỹ tìm trong `tn` (giọng mới, tự nhiên) rồi tới `us`. Giọng Anh tìm trong `uk`, thiếu thì dùng giọng Anh loại hay của máy hoặc bản giọng Mỹ. Không có bản thu nào mới tới giọng Gemini, Claude, Azure hay giọng của máy.
- Gói `v<số>…` (phim VOA) và `p-<số>` (phim một phút) là tiếng người thật, khớp từng mốc giây với hình. Không thay bằng giọng máy, không nén lại, không đặt tên gói giọng máy theo kiểu này.
- Mọi bản thu là mp3 mono 24 kHz, tốc độ cố định, bắt đầu đúng ở một khung mp3. Tiếng phim phải giữ 48 kbps vì `clips.tape()` (Nghe lặp, Shadowing) tính giờ theo số byte.
- Thu thêm câu thì theo mục "Thu lại giọng đọc sau khi sửa câu" trong README. Ba chỗ dễ làm hỏng: `giong-moi.py goi` viết lại cả `tn.json` nên phải đưa đủ danh sách câu; `voices.py … them` viết đè cả gói; chỉ thêm vài từ lẻ thì dùng `noi`.

### Cắt câu trong phim

Áp dụng cho mọi chỗ phát riêng một câu: phòng xem phim, Nói theo, Shadowing, Phản xạ, Kho cụm từ, Ô tìm.

- Trong `phim.js` và `phimphut.js`, `a` và `b` là giây bắt đầu và kết thúc của câu. Cạnh câu có chỗ nghỉ thì mốc đã chừa sẵn chừng 0,2 giây lặng; hai câu nói liền thì `b` của câu trước bằng đúng `a` của câu sau.
- Phát một câu của phim có sẵn thì lấy hai mép từ `khitCau()` ở `canh.js`, đừng tự cộng thêm giây. Lỗi dính chữ của câu sau (như "so") là do từng phòng tự cộng 0,05 tới 0,12 giây.
- Câu dài được `catcau.js` cắt thành cụm để hiện chữ. Nút nào phát tiếng thì phải đi trọn câu bằng `tronCau()`, hoặc ít nhất trọn một dòng phụ đề gốc bằng `denThat()`. Không cắt tiếng ở đầu cụm có cờ `u`: giờ ở đó chỉ là ước chừng, lệch trung bình 0,4 giây.
- Máy nào cũng dừng trễ một chút. App tự đo rồi bấm dừng sớm lên: `mm-tre-may` cho phim có sẵn, `mm-tre-yt` cho YouTube. Đừng bù thêm bằng tay.
- Một câu còn thừa hay thiếu chữ thì dời đúng mép đó bằng `tools/phim/mep/doi-mep.py`, lệnh này sửa luôn bản thu. Đừng chạy lại `mep.py` cho cả phim: ngày 2/1/2027 hơn 400 mép đã được đặt lại sau bước đó, chạy lại là mất.

### Repo công khai

- Không đưa lên: khoá API, `.env`, file sao lưu của người học, `mo-mieng.html`, `node_modules/`. `.gitignore` đã chặn các tên quen thuộc, nhưng vẫn phải xem lại `git status` trước khi commit.
- Chỉ phim VOA (phạm vi công cộng) được lưu thành file. Video YouTube thì nhúng, không chép hình hay lời của họ vào repo, không đặt lớp nào đè lên khung phát.

## 4. Lỗi đã biết, chưa sửa

Tới 2/1/2027 không còn lỗi nào đã biết mà chưa sửa.

Lỗi từng ghi ở đây (đang nghe từng câu, dùng "Nói theo" xong thì lần bấm Phát đầu tiên dừng lại ngay) đã sửa ngày 2/1/2027 trong `soat()` của `player.js`. Bài `khit` của `tests/phude.js` giữ chỗ này, thử cả tờ "Nói theo" lẫn tờ "Giải thích".

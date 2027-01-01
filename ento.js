// Chữ giao diện tiếng Anh, mỗi dòng: chữ Việt¦chữ Anh. {} là chỗ app điền số hoặc tên; {2} là chỗ thứ hai của câu Việt. Cách dùng nằm ở en.js
const ENTO=`
Hôm nay¦Today
nghe¦listen
Nghe¦Listen
Nói¦Speak
Trò chuyện¦Chat
Đọc viết¦Read & write
Tiến bộ¦Progress
Fluentia, về hôm nay¦Fluentia, back to today
Mục chính¦Main sections
Năm 2027¦Year 2027
Hỏi thầy¦Ask teacher
Cài đặt¦Settings
Quay lại¦Back
phải¦right
trái¦left
Gạt {} thì sang mục bên phải.¦Swipe {} to open the tab on the right.
Đổi chiều¦Reverse
Đã đổi: gạt {} thì sang mục bên phải.¦Changed: swipe {} to open the tab on the right.
Lưu lại¦Save again
Mạng chậm, đang hiện bản lưu gần nhất. Cứ học tiếp, app tự nối lại khi có mạng.¦Slow network. This is your last saved copy. Keep learning, the app will reconnect by itself.
Có phần học tạm lưu trên máy này ({} ngày).¦Some study is saved only on this device ({} days).
Gộp vào sổ học¦Add to my study book
Có bản mới của app.¦A new version is ready.
Cập nhật¦Update
Đang gộp…¦Adding…
Đã gộp vào sổ học.¦Added to your study book.
Chưa gộp được. Thử lại sau.¦Could not add it. Try again later.
Ngày mới rồi. Thầy đã xếp bài mới.¦It's a new day. Your teacher has set new lessons.
Đã lên bản mới.¦You are on the new version.
Mạng đang chậm, chưa mở được sổ học trong tài khoản.¦The network is slow, so your study book could not open.
Thử lại¦Try again
Học tạm trên máy này¦Study on this device for now
Phần học tạm sẽ được gộp vào sổ khi có mạng.¦This study will be added to your book when you are online.
Đang mở sổ học của bạn…¦Opening your study book…
Thứ Hai¦Monday
Thứ Ba¦Tuesday
Thứ Tư¦Wednesday
Thứ Năm¦Thursday
Thứ Sáu¦Friday
Thứ Bảy¦Saturday
Chủ nhật¦Sunday
{}, {} tháng {}¦{}, {2}/{3}
cụm từ¦phrases
lỗi đã ghi¦saved mistakes
bài viết¦texts
bài nghe¦listening lessons
chỉ số¦scores
lần đo trình độ¦level checks
nhận xét tuần¦weekly reviews
cuộc nói chuyện¦chats
bản ghi giọng¦voice recordings
Sổ học đã đầy. Vào Cài đặt, xuất dữ liệu rồi xoá bớt bản ghi giọng.¦Your study book is full. Go to Settings, export your data, then delete some recordings.
Chưa lưu được phần vừa học. Kiểm tra mạng rồi bấm Lưu lại.¦Your last study was not saved. Check the network, then tap Save again.
File này không đọc được. Hãy chọn đúng file .json đã xuất từ Fluentia.¦This file can't be read. Choose the .json file you exported from Fluentia.
Đây không phải file sao lưu của Fluentia.¦This is not a Fluentia backup file.
File này được tạo từ bản mới hơn. Hãy mở bản mới nhất rồi thử lại.¦This file comes from a newer version. Open the newest version and try again.
Trang đang mở ở nơi không cho tải file. Hãy mở bằng Chrome hoặc Safari trên máy tính hoặc điện thoại.¦This page can't download files here. Open it in Chrome or Safari.
Ứng dụng Claude trên máy này chưa cho lưu file. Mở trang bằng Chrome hoặc Safari rồi bấm lại.¦The Claude app on this device can't save files. Open the page in Chrome or Safari and tap again.
Bạn vừa bấm nhiều lần. Đợi một phút rồi thử lại.¦Too many taps. Wait a minute, then try again.
Chưa tải được file. Thử lại, hoặc mở trang bằng trình duyệt trên máy tính.¦The file did not download. Try again, or open the page in a browser on a computer.
Đóng¦Close
Đã chép.¦Copied.
Chép đoạn này¦Copy this
xong¦done
Chép chính tả¦Dictation
Phim ảnh¦Movies
Sở thích¦Interests
Văn hoá¦Culture
Tháng {}¦Month {}
{} phút¦{} min
Nghe cho thấm¦Soak it in
Đắm mình¦Immersion
Giọng {}¦{} accent
Kênh của bạn¦Your channels
Tháng {}: {}¦Month {}: {}
Kho cụm từ¦Phrase bank
Sổ từ vựng¦Word book
Học tiếp¦Continue
Phản xạ¦Quick replies
Âm nhạc¦Music
Theo chủ đề¦By topic
Đọc¦Read
Viết¦Write
Phê quá~¦So good~
Đã lưu¦Saved
Viết nhật ký¦Write a diary
phút¦min
Nói rõ¦Clear speech
giây¦sec
mục tiêu {} phút¦goal {} min
15 phút¦15 min
30 phút¦30 min
45 phút¦45 min
60 phút¦60 min
Chưa xuất được. Thử lại.¦Export failed. Try again.
Nói theo người thật, có phim¦Speak along with real people on film
Nghe ngược¦Reverse listening
Nghe lặp¦Loop listening
Hôm nay {}/{} lượt¦Today {}/{} rounds
Tốc độ nói¦Speaking speed
chưa có¦not yet
Tìm trên YouTube¦Search YouTube
Phỏng vấn¦Interviews
Chủ đề: {}¦Topic: {}
Phim ngắn VOA¦VOA short films
{} từ và cụm, {}¦{} words and phrases, {}
{} đến hạn ôn¦{} to review
hôm nay chưa phải ôn¦nothing to review today
Bấm từ nào lưu từ đó, kèm cả câu¦Tap any word to save it with its sentence
Bài {}¦Lesson {}
Lưu {}¦Save {}
Hiểu {}%¦Understood {}%
Đã lưu video.¦Video saved.
Đã bỏ lưu.¦Removed from saved.
Hiểu {}/3¦Understood {}/3
1 phút đọc¦1 minute read
Làm bước này¦Do this step
Thứ Hai mở bài mới: nghe kỹ một bài, luyện tai một kỹ năng nhỏ, rồi nói lại đúng bài đó.¦Monday opens a new lesson: listen closely, train one ear skill, then retell it.
Thứ Ba nghe người thật nói về chủ đề của tháng, nghe ngược một đoạn, rồi bạn nói về chính mình.¦Tuesday: real people talk about this month's topic, you listen in reverse, then talk about yourself.
Thứ Tư thêm một bài mới, cuối buổi trò chuyện để dùng luôn.¦Wednesday adds a new lesson, with a chat at the end to use it right away.
Thứ Năm dành cho cái miệng: khẩu hình, nói một mình, và đổi câu mẫu thành chuyện của bạn.¦Thursday is for your mouth: mouth shapes, talking to yourself, and turning model sentences into your own story.
Thứ Sáu gom lại: lấy những gì đã học ra nói chuyện thật lâu, đáp thật nhanh, rồi viết vài câu.¦Friday brings it together: a long chat, fast replies, then a few written lines.
Thứ Bảy xem phim, đúng ba lần: hiểu chuyện, phụ đề tiếng Anh, tắt phụ đề.¦Saturday is movie day, three times: get the story, English subtitles, no subtitles.
Chủ nhật ôn lỗi cũ và nghe thầy nhận xét cả tuần.¦Sunday: fix old mistakes and hear your weekly review.
Thứ Hai mở bài mới: nghe kỹ, rồi nói lại đúng bài đó.¦Monday opens a new lesson: listen closely, then retell it.
Hôm nay nghe người thật nói về chủ đề tháng, rồi bạn nói về mình.¦Today real people talk about this month's topic, then you talk about yourself.
Thêm một bài mới, cuối buổi trò chuyện để dùng luôn.¦One more new lesson, with a chat at the end to use it right away.
Hôm nay dành cho cái miệng: nói nhiều, sai cứ nói!¦Today is for your mouth: talk a lot, mistakes are fine!
Thứ Sáu gom lại bài đã học, rồi nói chuyện thật lâu.¦Friday brings your lessons together in one long chat.
Thứ Bảy xem phim, đúng ba lần. Bắp rang đâu rồi?¦Saturday is movie day, three times. Where's the popcorn?
Chủ nhật nhẹ thôi: sửa lỗi cũ, rồi nhìn lại cả tuần.¦Easy Sunday: fix old mistakes, then look back at your week.
Đủ bài rồi đó! Ngâm mình nghỉ đi, mai thầy giao bài mới.¦All done! Go relax, new lessons tomorrow.
Chào {}, mình là Bara! Bấm Bắt đầu học, mình dẫn bạn đi từng bước.¦Hi {}, I'm Bara! Tap Start learning and I'll guide you step by step.
Xong {}/{} bước rồi. Đang đà, làm luôn bước sau nha!¦{}/{} steps done. Keep going, do the next one!
Nghỉ {} ngày rồi đó. Khỏi học bù, làm một bước thôi cũng được.¦You rested {} days. No need to catch up, one step is enough.
Hôm qua nghỉ, không sao. Hôm nay học là chuỗi ngày vẫn còn.¦You rested yesterday, that's fine. Study today and your streak stays alive.
Tuần trước đủ 5 ngày, bạn có thêm một sao vàng. Tuần mới, bài mới!¦You studied 5 days last week, so you get a gold star. New week, new lessons!
Hôm nay để ý nhé: “{}” nên là “{}”.¦Watch out today: “{}” should be “{}”.
Nghe nè~¦Listen up~
Nói đi!¦Say it!
Đọc nha~¦Read it~
Viết nha~¦Write it~
Nhắc sao lưu¦Backup reminder
Sổ học chỉ nằm trên máy này¦Your study book is only on this device
Xuất file¦Export file
Ẩn, {} ngày nữa nhắc lại¦Hide, remind me in {} days
{} ngày chưa sao lưu¦{} days without a backup
Chưa sao lưu lần nào¦No backup yet
Khò khò…¦Zzz…
Học thôi!¦Let's go!
Nghe thầy đọc một câu tiếng Anh¦Hear one English sentence
Bài thầy giao¦Lessons from your teacher
{}Chỉ đổi cho hôm nay. Muốn đổi cho mọi ngày thì vào¦{}Changed for today only. To change it for every day, go to
Vì sao hôm nay học như thế này?¦Why study this way today?
{} Nghe trước rồi mới nói, vì miệng chỉ bật ra được thứ tai đã quen. Mỗi thứ đều lặp nhiều lần: nghe 3 lần, nói theo 3 lượt, kể 3 lượt. Ngày nào cũng có một bài nói năm câu hỏi, câu cũ thì vài hôm hỏi lại, tới khi bạn đáp ngay không phải nghĩ.¦{} Listen first, then speak, because your mouth can only say what your ear already knows. Everything repeats: listen 3 times, speak along 3 rounds, retell 3 rounds. Every day has one five-question talk. Old questions come back every few days, until you can answer without thinking.
Không cần học một mạch. Chia ra sáng nghe, trưa nói theo, tối trò chuyện cũng được, bước nào xong vẫn được giữ.¦You don't have to do it all at once. Listen in the morning, speak at noon, chat at night. Every finished step is kept.
Xem cả tuần và cả năm¦See the whole week and year
trên {} phút hôm nay¦of {} minutes today
ngày học liền nhau¦days in a row
tuần đạt sao vàng¦gold star weeks
Tuần này¦This week
Nghe lặp cả tuần¦Loop listening this week
Hôm nay:¦Today:
Người nổi tiếng nói tiếng Anh¦Famous people speaking English
Hôm nay đã xong¦Done for today
Còn {} việc hôm nay¦{} things left today
{} việc cho hôm nay¦{} things for today
Xem phiếu cuối ngày¦See today's summary
Đủ {} bước, {} phút¦All {} steps, {} min
{}, {} phút¦{}, {} min
Bắt đầu học¦Start learning
Còn sức thì làm thêm¦Still have energy? Do more
Hoặc nhờ thầy giao thêm¦Or ask your teacher for more
Hôm nay bạn có bao lâu?¦How much time do you have today?
Các bước đã xong vẫn được giữ.¦Finished steps are kept.
Nghỉ một ngày vẫn giữ chuỗi, nghỉ hai ngày liền thì tính lại.¦One day off keeps your streak. Two days off in a row starts it again.
Mỗi tuần học đủ 5 ngày, bạn được một ngôi sao vàng.¦Study 5 days in a week and you get a gold star.
{} trong {} con dấu hộ chiếu¦{} of {} passport stamps
Lịch sử tiếng Anh và các nước¦The story of English, and the countries
Đã nghe {}¦Listened {}
Nghe thứ mình hiểu, tự ngấm¦Listen to what you understand
Bài đọc¦Reading
Trò chuyện thêm 5 phút¦Chat for 5 more minutes
Phản xạ {} câu¦{} quick replies
Nghe thêm một video chủ đề này¦One more video on this topic
Đã xuất {}. Cất vào iCloud hoặc Drive nhé.¦Exported {}. Keep it in iCloud or Drive.
Đã ẩn. {} ngày nữa nhắc lại.¦Hidden. You will see it again in {} days.
Mở YouTube, tạo một danh sách phát tên “English”.¦Open YouTube and make a playlist called “English”.
Theo dõi Bob the Canadian¦Follow Bob the Canadian
Theo dõi BBC Learning English¦Follow BBC Learning English
Theo dõi VOA Learning English¦Follow VOA Learning English
Video tiếng Việt hiện ra: bấm ba chấm, chọn Không quan tâm. Làm 3 ngày là trang chủ đổi hẳn.¦When a Vietnamese video shows up, tap the three dots and choose Not interested. After 3 days your home page changes completely.
Vào Cài đặt, Ngôn ngữ, thêm English vào ngôn ngữ video.¦Go to Settings, Language, and add English as a video language.
Tìm hashtag của tháng (nút bên dưới), xem hết 5 video, thả tim.¦Search this month's hashtag (button below), watch 5 videos to the end, tap the heart.
Video hay: Chia sẻ, Chép liên kết, rồi dán vào mục Dán đường dẫn ở thẻ Khám phá để thầy dẫn nghe 3 lần.¦Found a good video? Tap Share, Copy link, then paste it under Paste a link in the Discover tab. Your teacher will guide you through it 3 times.
Vào Reels, lướt tới video tiếng Anh thì xem hết, thả tim.¦Open Reels, and when an English video shows up, watch it to the end and tap the heart.
Theo dõi 2 trang tiếng Anh về đúng sở thích của bạn, đừng chỉ theo dõi trang dạy tiếng Anh.¦Follow 2 English pages about something you love, not only pages that teach English.
Reel hay: Sao chép liên kết rồi dán vào thẻ Khám phá.¦Found a good reel? Copy the link and paste it in the Discover tab.
Video của bạn{}¦Your videos{}
Thấy đoạn nào hay trên YouTube, TikTok, Facebook thì mang vào đây.¦Found something good on YouTube, TikTok or Facebook? Bring it here.
Bài hôm nay: xem thoải mái 15 phút.¦Today's lesson: watch anything for 15 minutes.
Chọn video nào bạn thích, trong Kênh của bạn hay trên điện thoại. Không bài tập, không cần hiểu hết.¦Pick any video you like, in Your channels or on your phone. No exercises, no need to understand everything.
Tôi đã xem 15 phút¦I watched for 15 minutes
Bài kế tiếp của bạn¦Your next lesson
{} kênh YouTube bạn hay xem, có video mới nhất của từng kênh.¦{} YouTube channels you watch, with the newest video from each.
Thử ngay: Ronaldo nhận giải ở Dubai¦Try it now: Ronaldo gets an award in Dubai
Theo cô Anna từ ngày đầu đến Washington. Mỗi tuần thầy giao 2 bài.¦Follow Anna from day one to Washington. 2 lessons a week.
{} cảnh phim theo 12 chủ đề. {}¦{} movie scenes in 12 topics. {}
Chủ đề¦Topics
Let's Learn English là loạt phim ngắn dạy tiếng Anh của VOA, đi theo cô Anna từ ngày đầu đến Washington. Mỗi tuần thầy giao 2 bài.¦Let's Learn English is VOA's series of short films. It follows Anna from day one to Washington. 2 lessons a week.
Cấp 1: 52 bài¦Level 1: 52 lessons
Cấp 2: 30 bài¦Level 2: 30 lessons
Chưa có video nào. Bấm hình dấu trang trên ảnh video, hoặc dán đường dẫn ở mục Khám phá.¦No videos yet. Tap the bookmark on a video, or paste a link in the Discover tab.
Kênh nên theo dõi¦Channels to follow
Để điện thoại tự đưa tiếng Anh đến¦Let your phone bring English to you
Tìm theo chủ đề tháng này¦Search by this month's topic
Trang này không đăng nhập được vào YouTube, TikTok hay Facebook của bạn, nên các bước trên bạn tự bấm một lần.¦This page can't sign in to your YouTube, TikTok or Facebook, so you do these steps once yourself.
Tìm phim, video, câu tiếng Anh¦Search movies, videos, English sentences
Bốn cách luyện tai với người thật, có hình có tiếng. Ở dưới là video để nghe, bấm vào là thầy dẫn từng lần.¦Four ways to train your ear with real people, on film. Below are videos to listen to. Tap one and your teacher guides you.
Luyện tai¦Ear training
Nối âm, âm lướt, con số¦Linking, weak sounds, numbers
Hiểu ý trước, nghe sau¦Meaning first, sound after
Xem cảnh ngắn, gõ từng câu¦Watch a short scene, type each line
Khám phá¦Discover
82 bài VOA¦82 VOA lessons
Mạng xã hội¦Social media
Đã ghi 15 phút.¦15 minutes added.
Nói 3 lượt¦Talk in 3 rounds
60, 45, 30 giây¦60, 45, 30 seconds
Sai cứ nói. Máy chấm từng từ, thầy chữa sau, miệng bạn làm phần còn lại.¦Mistakes are fine. The app checks each word, your teacher fixes it later, your mouth does the rest.
Tả đồ vật, tự nói 60 giây¦Describe a thing, then talk for 60 seconds
Phim người thật. Người ta nói tới đâu, miệng bạn nói theo tới đó.¦Real people on film. As they talk, your mouth follows.
Nói về chủ đề tháng này¦Talk about this month's topic
{}. Cùng một ý nói ba lượt, mỗi lượt gọn hơn.¦{}. Say the same idea in three rounds, shorter each time.
Mở khẩu hình¦Mouth shapes
{} buổi{}¦{} times{}
, rõ {}%¦, clear {}%
chưa luyện¦not yet
Theo lỗi thật của bạn, nên luyện trước: {}.¦From your real mistakes, start with: {}.
13 chỗ người Việt hay vấp, mỗi tuần một âm. Bạn nói sai nhiều ở đâu, thầy đưa âm đó lên trước.¦13 sounds that are hard for Vietnamese speakers, one a week. The ones you miss most come first.
Lộ trình 36 chủ đề¦The 36-topic path
Mỗi chủ đề có đủ sáu phần: bài nói từng ngày, nghe chép, Shadowing, phản xạ, nói ba lượt, trò chuyện.¦Each topic has six parts: daily talks, dictation, Shadowing, quick replies, three-round talks and chat.
Tra một từ¦Look up a word
Từ tiếng Anh¦English word
Gõ một từ, ví dụ: comfortable¦Type a word, like: comfortable
Xem nghĩa và cách đọc¦See its meaning and sound
Ngữ pháp vừa đủ dùng¦Just enough grammar
Không học công thức riêng. Dùng đúng mấy mẫu này khi nói và viết, thầy chữa ngay trên bài của bạn.¦No rules to memorise. Use these patterns when you speak and write, and your teacher fixes your own sentences.
Nhật ký¦Diary
Đọc và viết¦Read and write
Đọc để có chữ mà nói, viết để thấy rõ lỗi của mình. Mỗi thứ vài phút là đủ.¦Read to find words for speaking. Write to see your mistakes clearly. A few minutes each is enough.
Xem trang hôm nay¦See today's page
5 câu về ngày của bạn¦5 lines about your day
Sổ lỗi¦Mistake book
{} lỗi đến hạn sửa¦{} mistakes to fix
Đọc bài tháng này¦Read this month's text
Mỗi bài khoảng 100 từ, có bấm giờ và 3 câu hỏi. Bấm vào từ nào cũng nghe được.¦Each text has about 100 words, a timer and 3 questions. Tap any word to hear it.
{} trang. Trang gần nhất:¦{} pages. Last page:
Bản thầy chữa¦Corrected by your teacher
Chưa có trang nào. Trang đầu tiên thường ngắn và nhiều lỗi, đó chính là thứ đáng giữ để cuối năm đọc lại.¦No pages yet. The first page is often short and full of mistakes. That is what you will love to read again in December.
Ô này tra từ tiếng Anh. Muốn tra từ tiếng Việt thì mở Sổ từ vựng.¦This box looks up English words. To search in Vietnamese, open your Word book.
Xem bảng số¦See the numbers
chưa có số liệu¦no data yet
Tuần {}¦Week {}
chép đúng số từ nghe được¦words you wrote down correctly
tốc độ, phản xạ và độ đúng¦speed, quick replies and accuracy
hiểu bài và tốc độ đọc¦understanding and reading speed
độ đúng và độ dài¦accuracy and length
Phút học mỗi tuần¦Study minutes each week
% từ nghe đúng, tuần này {}¦% of words heard correctly, this week {}
% câu nghe đúng khi luyện từng kỹ năng¦% of sentences heard correctly in ear training
% từ máy nghe ra đúng¦% of words the app heard clearly
Giống người bản xứ¦Like a native speaker
% đúng chữ, đúng nhịp và lên xuống giọng khi Shadowing¦% right words, rhythm and tone in Shadowing
giây để mở miệng, càng thấp càng tốt¦seconds before you start talking, lower is better
từ mỗi phút khi nói một mình¦words a minute when you talk alone
Tốc độ đọc¦Reading speed
từ mỗi phút¦words a minute
Thời gian¦Time
Ngày đã học¦Days studied
Từ đã nói ra¦Words spoken
Chuỗi dài nhất¦Longest streak
{} ngày¦{} days
Mỗi tuần¦Every week
Lỗi hay lặp¦Common mistakes
Từ hay nói sai¦Words you often miss
Giọng của bạn qua từng tháng¦Your voice, month by month
Điểm được tính thế nào?¦How is the score made?
Nghe: phần trăm từ chép đúng. Nói: 40% tốc độ (so với 110 từ mỗi phút), 30% phản xạ, 30% độ đúng do thầy AI chấm. Đọc: 70% trả lời đúng, 30% tốc độ (so với 160 từ mỗi phút). Viết: 60% độ đúng, 40% độ dài (so với 80 từ). Thang này để so bạn với chính bạn, không thay cho bài thi quốc tế.¦Listening: % of words written correctly. Speaking: 40% speed (against 110 words a minute), 30% quick replies, 30% accuracy marked by the AI teacher. Reading: 70% right answers, 30% speed (against 160 words a minute). Writing: 60% accuracy, 40% length (against 80 words). It compares you with yourself. It does not replace an international test.
{} tăng nhiều nhất: {} điểm¦{} grew the most: {} points
Bạn đang giữ nhịp¦You are keeping a steady pace
Điểm xuất phát: khoảng {}¦Starting point: about {}
Bạn đang ở đâu?¦Where are you now?
Thầy nhận xét tuần¦Weekly review
So lần đo {} với {}, trên thang 100.¦{} compared with {}, out of 100.
Đo ngày {}, trên thang 100. Đo lại vào Chủ nhật cuối tháng để thấy đường đi lên.¦Checked on {}, out of 100. Check again on the last Sunday of the month to see your line go up.
Đo một lần khoảng 12 phút, để cuối tháng có cái mà so.¦One check takes about 12 minutes, so you have something to compare with at the end of the month.
{} {}, lần đầu {}¦{} {}, first time {}
tăng¦up
giảm¦down
Đo lại¦Check again
Các đường còn lại hiện ra sau hai buổi có số liệu: chép chính tả, nói rõ, Shadowing, phản xạ, tốc độ nói.¦The other lines appear after two days with data: dictation, clear speech, Shadowing, quick replies, speaking speed.
Học vài buổi là ở đây có biểu đồ: phút học, chép chính tả, nói rõ, Shadowing, phản xạ, tốc độ nói.¦Study for a few days and charts appear here: study minutes, dictation, clear speech, Shadowing, quick replies, speaking speed.
Mở sổ lỗi¦Open the mistake book
· {} lần¦· {} times
Chưa có lỗi nào. Nói hoặc viết một bài để thầy ghi.¦No mistakes yet. Speak or write something and your teacher will note them.
Bấm vào từ để xem khẩu hình và nói lại. Nói đúng ba lần là từ đó biến mất.¦Tap a word to see the mouth shape and say it again. Say it right three times and it disappears.
Máy sẽ ghi lại từ nào nó nghe nhầm khi bạn nói.¦The app notes the words it hears wrongly when you speak.
Từ hay nghe sót¦Words you often miss by ear
Tai còn yếu ở¦Your ear is still weak at
Âm cần luyện¦Sounds to practise
Xem đủ {} bản ghi¦See all {} recordings
Mỗi lần đo trình độ, bấm Ghi âm giọng tôi ở phần nói. Bản ghi giữ ở đây để tháng 12 nghe lại giọng tháng 1.¦At each level check, tap Record my voice in the speaking part. Recordings stay here, so in December you can hear yourself in January.
Nhận xét các tuần¦Reviews by week
Bài VOA mới: nghe 3 lần, luyện tai, chép một cảnh, Shadowing, kể lại¦New VOA lesson: listen 3 times, ear training, dictation, Shadowing, retell
Video theo chủ đề tháng, nghe ngược, phản xạ¦Video on this month's topic, reverse listening, quick replies
Bài VOA thứ hai: nghe, luyện tai, chép, Shadowing, rồi trò chuyện¦Second VOA lesson: listen, ear training, dictation, Shadowing, then chat
Khẩu hình một âm khó, đổi câu mẫu thành chuyện của bạn, bài đọc¦One hard sound, turn model sentences into your story, reading
Luyện tai, trò chuyện 10 phút, phản xạ, nhật ký¦Ear training, 10-minute chat, quick replies, diary
Xem một cảnh phim 3 lần, kể lại, luyện tai, tự nói một mình¦One movie scene 3 times, retell, ear training, talk to yourself
Sửa lỗi cũ, ôn cụm từ, trò chuyện, xem thoải mái, thầy nhận xét; Chủ nhật cuối tháng đo trình độ¦Fix old mistakes, review phrases, chat, free watching, weekly review. Level check on the last Sunday of the month
Bốn chặng¦Four stages
12 tháng, 36 chủ đề{}¦12 months, 36 topics{}
Nhịp một tuần¦Your week
Buổi 45 phút nào cũng có bài nói của ngày và bốn cụm từ trong phim. Ngày bận thì chọn 15 phút, thầy tự cắt còn việc quan trọng nhất. Quy tắc duy nhất: không nghỉ hai ngày liền.¦Every 45-minute day has a daily talk and four movie phrases. On busy days choose 15 minutes and your teacher keeps only what matters most. One rule: never rest two days in a row.
Năm 2027 của bạn¦Your 2027
{} phút mỗi ngày là khoảng {} giờ trong năm. Cambridge ước tính lên một bậc trình độ cần chừng 200 giờ học có hướng dẫn, nên đi đều cả năm là đủ để lên khoảng một bậc.¦{} minutes a day is about {} hours a year. Cambridge says one level takes about 200 guided hours, so a steady year is enough to go up about one level.
Bản đồ năm: {} ngày đã học trong 2027¦Year map: {} days studied in 2027
Ít¦Less
45 phút trở lên. {} ngày đã học.¦45 minutes or more. {} days studied.
{}: {} phút¦{}: {} min
Mốc:¦Milestone:
Nói theo¦Say it
Nghe lại¦Play again
Dừng¦Stop
Phát¦Play
Câu trước¦Previous line
Lặp câu¦Repeat line
Câu sau¦Next line
Chữ Anh¦English
Chữ Việt¦Vietnamese
Chậm¦Slow
Từng câu¦Line by line
Chưa có ai nói. Đợi có chữ hiện lên rồi bấm nhé.¦No one is talking yet. Wait for the words, then tap.
Đủ chữ¦All words
Về màn hình dọc¦Back to portrait
Kéo tới chỗ khác¦Move to another place
Đang lặp mãi câu này¦Repeating this line
Lặp mỗi câu {} lần, đang tới lần {}¦Each line {} times, now time {}
Lặp mãi¦Repeat
Lặp {}/{}¦Repeat {}/{}
Thôi lặp¦Stop repeating
Bấm ở cuối đoạn¦Tap at the end
Lặp một đoạn¦Repeat a part
Đang nghe video, chữ sắp hiện ở đây¦Listening to the video, the words will show here
Cả lời thoại: {} câu¦Full script: {} lines
Nghe từ câu {}¦Play from line {}
Phát video¦Play video
Chữ không khớp tiếng? Bấm vài lần cho tới khi khớp.¦Words don't match the sound? Tap a few times until they do.
Chữ sớm hơn¦Words earlier
Chữ muộn hơn¦Words later
Làm lại phụ đề¦Make the subtitles again
Lùi 5 giây¦Back 5 sec
phim¦movies
Mỹ¦USA
Bắc Mỹ¦North American
Úc¦Australia
Hàn¦Korean
quốc tế¦international
Bài {}, cấp {}¦Lesson {}, level {}
Cảnh phim¦Movie scenes
Video của tôi¦My videos
Liên kết¦Link
Video trong máy¦Videos on this device
xem¦watch
Nghe: {}¦Listen: {}
{}, {}. Xem 3 lần: lần 1 chữ Việt, lần 2 chữ Anh, lần 3 tắt chữ.¦{}, {}. Watch 3 times: Vietnamese words, English words, then no words.
Nghe lại: {}¦Listen again: {}
1 lần, không phụ đề. Để ý xem lần này bạn nghe thêm được gì.¦Once, no subtitles. Notice what more you can hear this time.
Xem phim: {}¦Watch a movie: {}
Xem phim¦Watch a movie
{}. Xem 3 lần như RM của BTS: chữ Việt, chữ Anh, rồi tắt chữ. Chép 3 câu bạn nghe được.¦{}. Watch 3 times like RM of BTS: Vietnamese words, English words, then none. Write down 3 lines you hear.
Chép chính tả: {}¦Dictation: {}
Một cảnh phim người thật, chừng nửa phút. Xem cả cảnh, rồi gõ lại từng câu: đúng thì xanh, sai thì đỏ.¦A real movie scene, about half a minute. Watch it all, then type each line. Right is green, wrong is red.
Luyện tai: {}¦Ear training: {}
8 câu người thật nói trong phim. Nghe rồi chọn hoặc gõ, sai thì thầy chỉ đúng chỗ tai bỏ sót.¦8 lines from real people on film. Listen, then choose or type. If you miss, your teacher shows where.
Nghe ngược: {}¦Reverse listening: {}
Một cảnh phim, 3 lượt: hiểu ý bằng tiếng Việt trước, rồi nhìn chữ tiếng Anh, cuối cùng chỉ còn hình và tiếng.¦One movie scene, 3 rounds: meaning in Vietnamese first, then English words, then only picture and sound.
Đổi câu mẫu thành câu của bạn¦Turn model sentences into yours
5 câu mẫu. Nghe cách thay một phần, rồi nói bằng chuyện thật của bạn.¦5 model sentences. Hear how one part changes, then use your own real story.
Một cảnh phim người thật: nghe, nói theo, tới lượt bạn là máy tự thu. Từ 50% là qua câu, rồi tập phản xạ và lồng tiếng cho nhân vật.¦A real movie scene: listen, speak along, and on your turn the app records by itself. 50% passes the line. Then quick replies and dubbing.
Nói về: {}¦Talk about: {}
Nói 3 lượt liền: 60 giây, 45 giây, 30 giây. Cùng một ý, mỗi lượt nhanh và gọn hơn.¦3 rounds: 60, 45, 30 seconds. Same idea, faster and shorter each time.
Kể lại cảnh phim¦Retell the movie scene
Kể lại bài vừa nghe¦Retell the lesson
3 lượt: 60 giây, 45 giây, 30 giây. Sai cứ nói tiếp, thầy chữa sau.¦3 rounds: 60, 45, 30 seconds. Keep talking even with mistakes. Your teacher fixes them later.
Bài nói: {}¦Daily talk: {}
Năm câu hỏi. Nghe câu mẫu rồi nói theo, sau đó không nhìn chữ, nghe hỏi là đáp ngay.¦Five questions. Hear the model and speak along, then answer right away without reading.
Phản xạ với phim¦Quick replies with a movie
{} câu. Người trong phim nói thì đáp ngay, thấy câu tiếng Việt thì bật ra tiếng Anh. Máy bấm giờ.¦{} lines. When the person on film speaks, answer at once. When you see Vietnamese, say it in English. The app times you.
Trò chuyện: {}¦Chat: {}
Nói chuyện với {} khoảng {} phút, không nhìn chữ. Cuối buổi thầy đưa danh sách lỗi.¦Talk with {} for about {} minutes without reading. At the end your teacher lists your mistakes.
Mở khẩu hình: {}¦Mouth shapes: {}
Xem khẩu hình, nghe phân biệt 8 lần, rồi đọc 6 từ và 3 câu cho máy chấm.¦See the mouth shape, tell sounds apart 8 times, then read 6 words and 3 sentences for the app to check.
Nghĩ bằng tiếng Anh¦Think in English
Tả một vật cho thầy đoán, rồi tự nói một mình 60 giây. Không dịch trong đầu.¦Describe a thing for your teacher to guess, then talk alone for 60 seconds. No translating in your head.
Đọc: {}¦Read: {}
Đọc thầm có bấm giờ, trả lời 3 câu, rồi đọc to một đoạn.¦Read with a timer, answer 3 questions, then read one part aloud.
Viết nhật ký 5 câu¦Write a 5-line diary
Viết 5 câu về ngày hôm nay, thầy chữa, rồi đọc to bản đã sửa.¦Write 5 lines about today, get them corrected, then read the fixed version aloud.
Cụm từ trong phim¦Movie phrases
{}. Xem người thật nói, nói theo, rồi dùng luôn.¦{}. Watch real people say it, speak along, then use it right away.
Ôn từ và cụm từ¦Review words and phrases
Nhìn nghĩa tiếng Việt, nói to cả câu tiếng Anh, rồi mới lật xem.¦Look at the Vietnamese meaning, say the whole English sentence, then flip the card.
Sửa lỗi cũ¦Fix old mistakes
Nói lại cho đúng những câu bạn từng sai.¦Say the sentences you once got wrong, the right way.
Thầy nhận xét tuần này¦This week's review
Xem mình tiến bộ gì, lỗi nào còn lặp, tuần sau tập trung vào đâu.¦See what got better, what still repeats and what to focus on next week.
Đo trình độ¦Level check
Khoảng 12 phút, đủ nghe, nói, đọc, viết. Để biết bạn đang ở đâu và so với tháng sau.¦About 12 minutes: listening, speaking, reading, writing. See where you are and compare next month.
Xem thoải mái¦Free watching
Một video bạn thích trong Kênh của bạn, 15 phút, không bài tập. Để tai quen dần.¦One video you like in Your channels, 15 minutes, no exercises. It helps your ear get used to English.
Ngày đầu tiên¦First day
Bạn đã bắt đầu. Đây là ngày khó nhất.¦You have started. This is the hardest day.
Bảy ngày học¦Seven days
Một tuần tiếng Anh thật sự.¦One real week of English.
Ba mươi ngày học¦Thirty days
Đã thành thói quen.¦It's a habit now.
Một trăm ngày học¦One hundred days
Rất ít người đi tới đây.¦Very few people get here.
Hai trăm ngày học¦Two hundred days
Bạn đã đi quá nửa năm.¦You are past half a year.
Ba trăm ngày học¦Three hundred days
Gần trọn một năm nghiêm túc.¦Almost a full year of real work.
Mười giờ đầu tiên¦First ten hours
Tai bạn đã nghe 10 giờ tiếng Anh có hướng dẫn.¦Your ears have heard 10 hours of guided English.
Năm mươi giờ¦Fifty hours
Bằng một khoá học buổi tối.¦As much as an evening course.
Một trăm giờ¦One hundred hours
Nửa chặng của một bậc trình độ.¦Halfway through one level.
Hai trăm giờ¦Two hundred hours
Chừng này giờ thường đủ lên một bậc.¦This is often enough to go up one level.
Một nghìn từ nói ra miệng¦One thousand words spoken
Một nghìn từ máy nghe rõ.¦One thousand words the app heard clearly.
Mười nghìn từ¦Ten thousand words
Miệng bạn đã quen việc.¦Your mouth knows its job.
Năm mươi nghìn từ¦Fifty thousand words
Dài bằng một cuốn tiểu thuyết ngắn.¦As long as a short novel.
Phản xạ dưới 3 giây¦Replies under 3 seconds
Tám câu gần nhất, trung bình chưa tới 3 giây.¦Your last eight answers took under 3 seconds on average.
Tai thính¦Sharp ears
Ba lần chép gần nhất đều trên 90%.¦Your last three dictations were all over 90%.
Mười bài nói¦Ten daily talks
Năm mươi câu hỏi, bạn đã tự trả lời.¦Fifty questions, and you answered them all yourself.
Ba mươi bài nói¦Thirty daily talks
Một tháng ngày nào cũng mở miệng.¦A month of speaking every day.
Một trăm bài nói¦One hundred daily talks
Một trăm chuyện bạn nói được bằng tiếng Anh.¦One hundred things you can talk about in English.
Trọn 365 bài nói¦All 365 daily talks
Cả năm không sót chuyện nào.¦A whole year, nothing missed.
Mười bài VOA¦Ten VOA lessons
Bạn đã theo Anna qua 10 tập.¦You followed Anna for 10 episodes.
Nửa cấp một VOA¦Half of VOA level one
26 tập, tai đã quen giọng Mỹ.¦26 episodes. Your ear knows American voices now.
Xong cấp một VOA¦VOA level one done
52 tập. Lên cấp hai.¦52 episodes. On to level two.
Năm cảnh phim¦Five movie scenes
Năm cảnh xem không cần phụ đề.¦Five scenes without subtitles.
Hai mươi cảnh phim¦Twenty movie scenes
Bạn xem phim bằng tai rồi.¦You watch movies with your ears now.
Hai mươi lỗi đã sửa¦Twenty mistakes fixed
Hai mươi câu bạn không còn nói sai.¦Twenty sentences you no longer get wrong.
Năm mươi cụm nhớ chắc¦Fifty phrases learned
Năm mươi cụm bật ra được mà không phải ghép từng từ.¦Fifty phrases that come out whole, not word by word.
Một trăm rưỡi cụm nhớ chắc¦One hundred and fifty phrases learned
Đủ để nói chuyện hằng ngày bằng cả cụm.¦Enough for everyday talk in whole phrases.
{} sao vàng¦{} gold stars
cảnh¦scenes
Ngày học¦Study days
bài¦lessons
Giờ học¦Study hours
giờ¦hours
Bài nói¦Daily talks
Từ nói ra¦Words spoken
từ¦words
Bài VOA¦VOA lessons
Cụm từ¦Phrases
cụm¦phrases
Tai và miệng¦Ear and mouth
Cần 8 câu có đo phản xạ, đang có {}.¦Needs 8 timed answers, you have {}.
Tám câu gần nhất trung bình {} giây.¦Your last eight took {} seconds on average.
Cần ba bài chép chính tả, đang có {}.¦Needs three dictations, you have {}.
Ba lần chép gần nhất trung bình {}%.¦Your last three were {}% on average.
Còn {} lỗi nữa. Vào Sổ lỗi để sửa.¦{} mistakes left. Open the Mistake book to fix them.
Còn {} {} nữa.¦{} {} to go.
, đạt ngày {}. {}¦, earned on {}. {}
Bạn có¦You have
trên {} huy hiệu.¦of {} badges.
Gần tới nhất: {}. {}¦Next up: {}. {}
Học xong buổi đầu tiên là có huy hiệu đầu tiên.¦Finish your first day to get your first badge.
đã đạt¦earned
chưa đạt¦not yet
Xem cả {} huy hiệu mới¦See all {} new badges
Bắt đầu¦Start
Dưới 15¦Under 15
15 đến 17¦15 to 17
18 đến 22¦18 to 22
23 đến 29¦23 to 29
30 đến 39¦30 to 39
40 đến 49¦40 to 49
Từ 50¦50 or over
Nữ¦Female
Nam¦Male
Khác¦Other
Không muốn nói¦Rather not say
Đi học¦At school
học sinh, sinh viên¦students
Hỏi bài thầy cô, làm việc nhóm, thuyết trình, kết bạn, thi nói¦Ask teachers, work in groups, give talks, make friends, speaking tests
Đi làm¦At work
người đi làm¦people at work
Họp, gọi điện, gặp khách hàng, đi công tác, phỏng vấn¦Meetings, phone calls, clients, business trips, interviews
Hồ trên núi¦Mountain lake
Đảo xanh¦Green island
Hồ mùa hè¦Summer lake
Khu vườn¦Garden
Khinh khí cầu¦Hot-air balloon
Hoàng hôn¦Sunset
THÀNH VIÊN FLUENTIA • THÀNH VIÊN •¦FLUENTIA MEMBER • FLUENTIA MEMBER •
Tên của bạn¦Your name
{}Vào học {}¦{}Joined {}
hôm nay¦today
Chào buổi khuya¦Good evening
Chào buổi sáng¦Good morning
Chào buổi trưa¦Good afternoon
Chào buổi chiều¦Good afternoon
Chào buổi tối¦Good evening
Làm thẻ học viên¦Make my student card
Chọn tên, hình đại diện và hình nền, chừng một phút¦Pick a name, a picture and a background. About one minute
Để sau¦Later
Ví dụ: Minh Anh¦For example: Minh Anh
Biệt danh¦Nickname
không bắt buộc¦optional
Có thì Bara gọi bạn bằng tên này¦If you add one, Bara will use it
Gợi ý khác¦More ideas
Bạn tên gì?¦What's your name?
Mình là Bara. Rất vui được gặp bạn!¦I'm Bara. Nice to meet you!
Lưu¦Save
Tiếp¦Next
Độ tuổi¦Age
Giới tính¦Gender
Chào {}!¦Hi {}!
Chào bạn!¦Hi there!
Cho mình biết thêm một chút nhé.¦Tell me a little more about you.
Bạn đang đi học hay đi làm?¦Are you at school or at work?
Để Bara biết bạn hay nói chuyện ở đâu.¦So Bara knows where you speak English.
Hình đại diện¦Profile picture
Hình nền¦Background
Trang trí thẻ cho đẹp nào¦Make your card beautiful
Hình {}¦Avatar {}
Nhận thẻ¦Get my card
Bài nói mỗi ngày¦Daily talks
Năm câu hỏi, nghe mẫu rồi tự đáp¦Five questions, hear the model, then answer
Phim người thật¦Real people on film
Phụ đề Anh Việt, nghe từng câu¦English and Vietnamese subtitles, line by line
Trò chuyện với Bara¦Chat with Bara
Nói sai cũng được, có người chữa¦Mistakes are fine, someone will fix them
Xong rồi, {}!¦All done, {}!
bạn¦friend
Thẻ này là của bạn. Từ giờ Bara gọi bạn là {}.¦This card is yours. From now on Bara will call you {}.
Vào học thôi¦Start learning
Bước {} trên 5¦Step {} of 5
Cho Bara biết tên bạn đã nhé.¦Tell Bara your name first.
Chọn Đi học hoặc Đi làm. Sau này đổi lúc nào cũng được.¦Choose At school or At work. You can change it any time.
Đã lưu.¦Saved.
Muốn làm thẻ thì vào Cài đặt, mục Hồ sơ.¦To make a card, go to Settings, Profile.
Theo giờ¦By time of day
Theo mùa¦By season
Hồ sơ của {}¦{}'s profile
Đổi tên¦Change name
Đổi hình¦Change picture
Đi học, đi làm¦School or work
ngày học¦study days
giờ học¦study hours
ngày liền¦days in a row
huy hiệu¦badges
Huy hiệu¦Badges
Thành viên 2027¦Member 2027
Tên, độ tuổi và giới tính chỉ nằm trong sổ học của bạn{}, app không gửi đi đâu.¦Your name, age and gender stay in your study book{}. The app sends them nowhere.
Sửa độ tuổi, giới tính¦Edit age and gender
trên máy này¦on this device
Đã đổi hình nền.¦Background changed.
Cỡ chữ¦Text size
Cách hình¦Distance
Trên hình¦Above the picture
Trong hình¦On the picture
Dưới hình¦Below the picture
Chỉnh cỡ chữ và chỗ đặt phụ đề¦Adjust subtitle size and place
Chỉnh chữ¦Adjust text
Chữ nhỏ lại¦Smaller text
Gần hình hơn¦Closer to the picture
Chữ to lên¦Bigger text
Xa hình hơn¦Further from the picture
Chỉnh phụ đề¦Adjust subtitles
Chỗ đặt¦Place
Như ban đầu¦Reset
Xong¦Done
Chữ trong hình có ở phim của app và video bạn chọn từ máy. YouTube không cho đặt chữ đè lên hình của họ, nên ở đó chữ nằm sát dưới hình.¦Text on the picture works with the app's own films and videos from your device. YouTube does not allow text over its picture, so there the words sit just below.
Đưa phụ đề về như ban đầu¦Subtitles are back to normal
Phụ đề của bạn sẽ hiện như thế này.¦Your subtitles will look like this.
YouTube không cho đặt chữ đè lên hình của họ. Chữ trong hình dùng được ở phim của app và video bạn chọn từ máy.¦YouTube does not allow text over its picture. Text on the picture works with the app's own films and videos from your device.
Khoá màn hình¦Lock the screen
Khoá¦Lock
Mở khoá¦Unlock
chậm¦slow
Phụ đề¦Subtitles
Nghe vui đấy!¦Nice listening!
Sáng¦Morning
Trưa¦Noon
Chiều¦Afternoon
Tối¦Evening
Gọi bằng giọng thật¦Call with a real voice
Nói chuyện với Bara¦Talk with Bara
Màn mở đầu¦Opening screen
Giọng Anh¦British accent
Giọng Mỹ¦American accent
Đang bật.¦On.
Đang thử khoá…¦Testing the key…
Bấm¦Tap
Ẩn khoá¦Hide key
Hiện khoá¦Show key
{} ngày học, {} giờ, chuỗi {} ngày (dài nhất {}), {} lần đo trình độ, {} video đã lưu, {} cụm từ, {} lỗi đã ghi¦{} study days, {} hours, {}-day streak (longest {}), {} level checks, {} saved videos, {} phrases, {} mistakes
{}:{} ngày {}/{}/{}¦{}:{} on {}/{}/{}
Giọng thu sẵn (nên dùng)¦Recorded voice (best)
Ấn Độ¦India
Chế độ này gửi bản ghi giọng của bạn sang Microsoft Azure để chấm¦This mode sends your recordings to Microsoft Azure to check
từng âm, trọng âm, ngữ điệu và độ trôi chảy¦every sound, word stress, tone and fluency
. Trang này nằm trong tài khoản Claude, nơi không cho gọi sang máy chủ khác, nên phần Azure ở¦. This page is inside your Claude account, which can't call other servers, so the Azure part is in
bản trên web¦the web version
: cùng bài học, cùng giao diện.¦: same lessons, same design.
Mở bản trên web¦Open the web version
Hai bản giữ sổ tiến độ riêng. Muốn mang tiến độ sang: bấm Xuất dữ liệu ở mục dưới, rồi Khôi phục dữ liệu ở bản kia. Ở đây, cách chấm miễn phí vẫn bật: từ đúng màu xanh, từ sai hoặc thiếu màu đỏ.¦Each version keeps its own study book. To move your progress: tap Export data below, then Restore data in the other version. Free checking still works here: right words are green, wrong or missing words are red.
Dán KEY 1 của Azure Speech¦Paste KEY 1 from Azure Speech
ví dụ southeastasia¦for example southeastasia
Chấm theo¦Check against
Giọng Mỹ: đủ từng âm¦American: every sound
Giọng Anh: chỉ từng từ¦British: words only
Giọng Mỹ được chấm cả trọng âm và ngữ điệu. Giọng Anh thì Azure chỉ cho điểm từng từ.¦American gets word stress and tone too. For British, Azure only scores each word.
Lấy khoá ở đâu?¦Where do I get a key?
Vào¦Go to
, tạo tài nguyên¦, create a
, chọn vùng gần Việt Nam như Southeast Asia và gói¦resource, choose a region near you such as Southeast Asia and the plan
Mở tài nguyên vừa tạo, vào¦Open the new resource, go to
, chép¦, copy
và¦and
Dán vào hai ô trên.¦Paste them into the two boxes above.
Theo¦On
trang giá của Microsoft¦Microsoft's price page
, gói F0 có 5 giờ nhận giọng nói miễn phí mỗi tháng. Xem lại giá trước khi đổi sang gói trả tiền.¦, plan F0 has 5 free hours of speech each month. Check the price before you move to a paid plan.
Khoá chỉ lưu trong trình duyệt của máy này, không nằm trong file sao lưu. Khi bật, bản ghi từng câu bạn nói được gửi tới Azure ở vùng bạn chọn.¦The key stays in this browser only. It is not in your backup file. When this is on, each sentence you say goes to Azure in the region you chose.
Đang tắt.¦Off.
Mọi câu nói theo mẫu được Azure chấm từng âm.¦Azure checks every sound in every model sentence you say.
App đang chấm miễn phí. Dán đủ hai ô dưới đây là tự chuyển sang chấm từng âm.¦The app is checking for free. Fill in the two boxes below to check every sound.
Thử khoá¦Test key
Xoá khoá¦Delete key
Bật lại¦Turn on again
Tắt, chấm miễn phí¦Turn off, check for free
Tải lịch nhắc (.ics)¦Download reminders (.ics)
Đăng ký trong Lịch¦Subscribe in Calendar
bấm¦tap
Thêm vào lịch¦Add to Calendar
(Add to Calendar) hoặc¦or
Thêm tất cả¦Add All
rồi chọn¦then choose
Đăng ký¦Subscribe
(Subscribe). Nhớ tắt công tắc xoá cảnh báo (Remove Alarms), nếu không lịch vẫn hiện mà máy không nhắc.¦. Turn off Remove Alarms, or the calendar will show but not remind you.
Bấm nút trên rồi mở file vừa tải. iPhone hiện buổi học: {}.¦Tap the button above, then open the file. iPhone shows the lessons: {}.
Mở file vừa tải bằng ứng dụng Lịch. Trên iPhone, {}.¦Open the file with the Calendar app. On iPhone, {}.
Tải trên máy tính thì gửi file sang iPhone qua Mail hoặc AirDrop, rồi mở ở đó.¦If you downloaded it on a computer, send the file to your iPhone by Mail or AirDrop and open it there.
Bấm {}¦Tap {}
Cách khác: bấm¦Another way: tap
Tải lịch nhắc¦Download reminders
, chọn¦, choose
Lưu vào Tệp¦Save to Files
, mở file trong ứng dụng Tệp rồi {}.¦, open it in the Files app, then {}.
. iPhone hiện buổi học: {}.¦. iPhone shows the lessons: {}.
Không thấy hiện ra thì bấm {}¦If nothing shows, tap {}
Chỉ dùng một trong hai cách, để khỏi bị nhắc hai lần.¦Use only one of the two ways, so you are not reminded twice.
Muốn đổi giờ: trong ứng dụng Lịch, xoá buổi học cũ cùng mọi buổi sau{}, rồi thêm lịch mới.¦To change the time: in the Calendar app, delete the old lesson and all later ones{}, then add the new calendar.
(hoặc huỷ lịch đã đăng ký)¦(or unsubscribe)
Chọn giờ bạn học mỗi ngày, rồi thêm lịch nhắc vào ứng dụng Lịch. Từ 1/1 đến 31/12/2027, đúng giờ là máy báo.¦Choose your study time, then add reminders to your Calendar app. Your phone will remind you on time from 1/1 to 31/12/2027.
Giờ học mỗi ngày¦Study time each day
Xuất ra một file gồm tiến độ học, chuỗi ngày, điểm các lần đo, danh sách video đã lưu, cụm từ, sổ lỗi và nhật ký. Giữ file này để nạp lại khi đổi máy hoặc lỡ xoá lịch sử trình duyệt.¦Export one file with your progress, streak, level checks, saved videos, phrases, mistakes and diary. Keep it for when you change devices or clear your browser.
Đang có: {}.{}¦You have: {}.{}
Xuất dữ liệu (.json)¦Export data (.json)
Khôi phục dữ liệu (.json)¦Restore data (.json)
Lần xuất gần nhất: {}.¦Last export: {}.
Chưa xuất lần nào.¦Never exported.
Kèm {} bản ghi giọng (khoảng {} MB)¦Include {} voice recordings (about {} MB)
Cách khôi phục¦How to restore
ngày {}/{}¦on {}/{}
đã chọn¦chosen
Gộp vào dữ liệu đang có¦Add to my current data
Giữ cả hai bên, mục nào mới hơn thì lấy mục đó.¦Keep both sides. The newer one wins.
Thay toàn bộ¦Replace everything
Xoá những gì đang có trên trang này rồi nạp file.¦Delete what is on this page, then load the file.
Dữ liệu hiện tại sẽ mất. Nếu chưa chắc, bấm Xuất dữ liệu trước.¦Your current data will be lost. If you are not sure, tap Export data first.
Thôi¦Cancel
Gộp và khôi phục¦Add and restore
Dùng Claude thay cho Gemini¦Use Claude instead of Gemini
Không cần khoá¦No key needed
Bằng khoá của bạn¦With your own key
Bara đang bật, miễn phí.¦Bara is on, for free.
Trò chuyện, chữa bài và hỏi thầy đều dùng Google Gemini, chung khoá với phần phụ đề.¦Chat, corrections and Ask teacher all use Google Gemini, with the same key as the subtitles.
Câu bạn nói, bài bạn viết và câu bạn hỏi được gửi tới Google. Bản miễn phí cho phép Google đọc và dùng lại, nên đừng kể chuyện riêng tư.¦What you say, write and ask is sent to Google. The free plan lets Google read and use it, so don't share private things.
Tắt¦Turn off
Gọi bằng giọng thật: tiếng nói của bạn được gửi cho Google trong lúc gọi, Bara đáp bằng giọng tự nhiên¦Call with a real voice: your speech is sent to Google during the call, and Bara answers in a natural voice
Để trò chuyện thật, được chữa bài và hỏi thầy ngay trong app. Miễn phí, chung khoá Gemini với phần phụ đề.¦Real chat, corrections and Ask teacher, right in the app. Free, with the same Gemini key as the subtitles.
Buổi học¦Lessons
Giọng muốn học theo¦The accent I want
Chọn một giọng để bắt chước. Tai vẫn nghe cả hai: thầy ưu tiên video theo giọng bạn chọn.¦Choose one accent to copy. You still hear both, but your teacher picks videos with your accent first.
Mỗi ngày học bao lâu¦Study time a day
Thầy và phụ đề¦Teacher and subtitles
Cỡ chữ và chỗ đặt phụ đề¦Subtitle size and place
Mặc định: miễn phí, dùng ngay¦Default: free, ready to use
Máy nghe câu bạn nói rồi so từng từ với câu mẫu.¦The app listens to you and compares each word with the model.
là từ đọc đúng,¦means a right word,
đỏ¦red
là từ đọc sai,¦means a wrong word,
đỏ viền đứt¦red dashes
là từ thiếu. Từ nào sai, thầy so phiên âm để chỉ ra âm bị lệch.¦mean a missing word. For wrong words, your teacher shows which sound was off.
Cách này dựa vào việc máy nghe ra chữ gì, nên đôi khi máy đoán giúp bạn. Nghe lại giọng mình cạnh giọng mẫu vẫn là cách kiểm tra tốt nhất.¦This depends on what the app hears, so sometimes it guesses in your favour. Playing your voice next to the model is still the best check.
Nâng cao: chấm từng âm bằng Microsoft Azure¦Advanced: check every sound with Microsoft Azure
Nghe và nói¦Listening and speaking
Mọi câu và từ trong bài đã được thu sẵn bằng giọng tự nhiên. {}¦Every sentence and word in the lessons has a natural recorded voice. {}
Giọng¦Voice
Tốc độ¦Speed
Nghe thử¦Try the voice
Đang nghe bằng:¦Now playing with:
Thử nghe giọng¦Try this voice
Cách nghe¦How the app listens
Micro không chạy trên điện thoại?¦Microphone not working on your phone?
Mở trang bằng¦Open the page in
(iPhone) hoặc¦(iPhone) or
(Android). Trong ứng dụng Claude, Zalo, Facebook thì micro thường bị chặn.¦(Android). Inside the Claude, Zalo or Facebook apps the microphone is often blocked.
iPhone: Cài đặt, Cài đặt chung, Bàn phím, bật¦iPhone: Settings, General, Keyboard, turn on
Đọc chính tả¦Dictation
. Rồi Cài đặt, Ứng dụng, Safari, Micro: Cho phép.¦. Then Settings, Apps, Safari, Microphone: Allow.
Android: bấm biểu tượng cạnh thanh địa chỉ, Quyền, Micro: Cho phép. Cập nhật Chrome và ứng dụng Google.¦Android: tap the icon next to the address bar, Permissions, Microphone: Allow. Update Chrome and the Google app.
Trên máy này¦On this device
Mỗi lần mở app, Bara bay tới một nơi khác, kèm một bản nhạc và vài câu tiếng Anh.¦Each time you open the app, Bara flies to a new place with music and a few English lines.
Nhạc¦Music
Xem lại một nơi¦See a place again
App tự đổi theo mùa và ngày lễ. Muốn giữ một kiểu thì bấm vào hình.¦The app changes with seasons and holidays. To keep one look, tap a picture.
Tự đổi theo ngày¦Change by date
Dữ liệu của bạn¦Your data
Phim, tiếng và hội thoại Let's Learn English: VOA Learning English, learningenglish.voanews.com, thuộc phạm vi công cộng. App chỉ cắt phim thành từng cảnh và dịch nghĩa. Video chủ đề, phát âm và cảnh phim: đường dẫn tới YouTube, thuộc về các kênh gốc. Phiên âm: CMU Pronouncing Dictionary, đổi sang ký hiệu IPA. Bài đọc, bài đo và câu mẫu: viết riêng cho app này.¦Films, sound and scripts of Let's Learn English: VOA Learning English, learningenglish.voanews.com, public domain. The app only cuts the films into scenes and translates them. Topic videos, pronunciation and movie scenes: links to YouTube that belong to their channels. Phonetics: CMU Pronouncing Dictionary, turned into IPA. Texts, tests and model sentences: written for this app.
Nhạc màn mở đầu: {} của Kevin MacLeod, incompetech.com, giấy phép Creative Commons Attribution 4.0, đã cắt ngắn. Hello, Hello, Tet Is Coming và River of Flowers: soạn riêng cho app.¦Opening music: {} by Kevin MacLeod, incompetech.com, Creative Commons Attribution 4.0, shortened. Hello, Hello, Tet Is Coming and River of Flowers: made for this app.
Câu mẫu giọng Mỹ: máy đọc Supertonic 3, giấy phép MIT. Từ lẻ và giọng Anh: máy đọc Kokoro-82M, giấy phép Apache 2.0. Luyện tai, nghe ngược, nghe lặp và chép chính tả chỉ dùng tiếng người thật. Các con vật là hình vẽ riêng cho app này.{}¦American model sentences: Supertonic 3 voice, MIT licence. Single words and British voice: Kokoro-82M, Apache 2.0 licence. Ear training, reverse listening, loop listening and dictation use real people only. The animals were drawn for this app.{}
Ảnh trong app và tác giả¦Photos and photographers
Ảnh từ Flickr, giấy phép¦Photos from Flickr, licence
, đã cắt khung và nén lại.¦, cropped and compressed.
Hồ sơ của bạn¦Your profile
{}. Đổi tên, hình đại diện, hình nền¦{}. Change name, picture, background
Hồ sơ¦Profile
Chọn tên, hình đại diện và hình nền¦Choose a name, picture and background
Thầy trò chuyện và chữa bài¦Chat and correction teacher
Nối với Claude¦Connect to Claude
Claude, bằng khoá của bạn¦Claude, with your own key
Bara đang bật, miễn phí¦Bara is on, free
Chưa bật¦Off
Đang bật¦On
Để trò chuyện thật, được chữa bài và hỏi thầy ngay trong app.¦Real chat, corrections and Ask teacher, right in the app.
Phụ đề video YouTube¦Subtitles for YouTube videos
Đang bật Anh và Việt, cỡ chữ¦English and Vietnamese on, text size
Chưa bật, cỡ chữ¦Off, text size
Chấm phát âm¦Pronunciation check
Microsoft Azure, từng âm¦Microsoft Azure, every sound
Miễn phí, từng từ¦Free, word by word
Giọng đọc mẫu¦Model voice
Giọng thu sẵn¦Recorded voice
Giọng của máy¦Device voice
hơi chậm¦a little slow
tốc độ thường¦normal speed
Câu Claude nghĩ ra lúc trò chuyện thì đọc bằng giọng Claude.¦New sentences from Claude in a chat use Claude's voice.
Câu Claude nghĩ ra lúc trò chuyện thì đọc bằng giọng Azure.¦New sentences from Claude in a chat use an Azure voice.
Câu thầy AI nghĩ ra và từ chưa thu sẵn thì đọc bằng giọng tự nhiên của Google Gemini, chỉ khi Google hết lượt miễn phí mới dùng giọng của máy.¦New sentences from the AI teacher and words not yet recorded use a natural Google Gemini voice. The device voice is used only when Google's free turns run out.
Riêng câu thầy AI nghĩ ra lúc trò chuyện do giọng có sẵn của máy đọc, nên nghe cứng hơn. Muốn tự nhiên thì {}, hoặc nối Azure ở mục Chấm phát âm.¦New sentences from the AI teacher are read by the device voice, so they sound stiffer. For a natural voice, {}, or connect Azure under Pronunciation check.
bật¦turn it on
ở mục trò chuyện bên trên¦in the chat section above
bật trò chuyện miễn phí ở mục trò chuyện bên trên¦turn on free chat in the chat section above
Giọng Claude khi trò chuyện¦Claude's voice in chats
Giọng bạn đang dùng trong Claude¦The voice you use in Claude
Claude mới cho app dùng mấy giọng này, chưa có Mellow. Khi nào Claude mở thêm thì tự có ở đây.¦Claude gives apps only these voices for now, not Mellow yet. When it adds more, they will show up here.
Hơi chậm¦A little slow
Bình thường¦Normal
Bạn đang dùng giọng khác cho mọi câu. Chọn lại Giọng tự nhiên thu sẵn nếu nghe thấy cứng.¦You are using another voice for all sentences. Choose the recorded natural voice again if it sounds stiff.
Trình duyệt tự nghe¦The browser listens
Google Gemini nghe giúp¦Google Gemini listens for you
Gõ tay, chưa có micro¦Type it, no microphone
nhận giọng nói của trình duyệt¦browser speech recognition
nhận giọng nói của Claude¦Claude speech recognition
Google Gemini, miễn phí¦Google Gemini, free
gõ tay (chưa có micro)¦typing (no microphone)
Thử ghi âm¦Test recording
Nhờ Google Gemini nghe giúp¦Let Google Gemini listen
{}Lúc bạn bấm micro, tiếng nói được gửi cho Google để chép thành chữ. Miễn phí.¦{}When you tap the microphone, your speech goes to Google to be turned into text. Free.
Nhiều iPhone đời mới chỉ tự nghe được lần đầu, những lần sau không ra chữ nào.¦Many newer iPhones can hear you the first time only, then no text appears.
{} Nhờ Google Gemini nghe giúp là được, miễn phí.¦{} Let Google Gemini listen instead, for free.
Nhờ Google nghe giúp¦Let Google listen
Trình duyệt này không tự nghe được giọng nói.¦This browser can't hear speech by itself.
Tự chọn¦Automatic
Trình duyệt¦Browser
Gõ tay¦Type
Điện thoại chỉ cho một việc dùng micro mỗi lúc, nên¦A phone lets only one thing use the microphone at a time, so
Nói để chấm¦Speak to be checked
Ghi âm giọng tôi¦Record my voice
là hai nút riêng.¦are two separate buttons.
Giờ học và lịch nhắc¦Study time and reminders
Học lúc {}¦Study at {}
Đang ở mục Nghe, gạt bên nào thì sang Trò chuyện?¦In Listen, which way do you swipe to reach Chat?
Dùng một ngón, ở năm mục chính. Trong bài học thì không gạt, để khỏi lỡ tay thoát bài.¦Use one finger, on the five main tabs. It is off inside lessons, so you never leave one by accident.
Gạt để chuyển mục¦Swipe to change tabs
Gạt phải sang mục bên phải¦Swipe right for the tab on the right
Gạt trái sang mục bên phải¦Swipe left for the tab on the right
Đang tắt¦Off
Gạt phải¦Swipe right
Gạt trái¦Swipe left
Mỗi ngày một lần¦Once a day
Mỗi lần mở app¦Every time I open the app
Mỗi lần mở¦Every time
Có nhạc¦With music
Không nhạc¦No music
Giao diện¦Look
Mở trang này bằng Safari, bấm nút¦Open this page in Safari, tap the button
Chia sẻ¦Share
. Không thấy nút đó thì bấm dấu ba chấm trước.¦. If you don't see it, tap the three dots first.
Chọn¦Choose
Thêm vào MH chính¦Add to Home Screen
, rồi¦, then
Thêm¦Add
. Biểu tượng Bara hiện ra như một app, mở lên trọn màn hình.¦. The Bara icon appears like an app and opens full screen.
App ghim có sổ học riêng, không chung với Safari. Hãy ghim trước rồi học trong đó. Lỡ học ở đây rồi thì vào mục Sao lưu và khôi phục, bấm¦The pinned app has its own study book, not shared with Safari. Pin it first, then study there. If you already studied here, go to Backup and restore, tap
Xuất dữ liệu¦Export data
, rồi mở app ghim và bấm¦, then open the pinned app and tap
Khôi phục dữ liệu¦Restore data
Ghim ra màn hình chính¦Pin to the home screen
Mở lên như một app¦Opens like an app
Bản đang dùng lên lúc {}. Mỗi lần mở, app tự lấy bản mới nếu có.¦This version went live at {}. The app gets the newest version each time it opens.
Kiểm tra bản mới¦Check for updates
Bản của app¦App version
Lên lúc {}¦Live since {}
Sao lưu và khôi phục¦Backup and restore
Lần gần nhất: {}¦Last time: {}
Chưa xuất lần nào¦Never exported
Nơi lưu tiến độ¦Where progress is saved
Trong tài khoản Claude của bạn¦In your Claude account
Trong trình duyệt của máy này¦In this browser
Tiến độ lưu riêng trong tài khoản Claude của bạn, mở trên máy nào cũng thấy.¦Your progress is saved privately in your Claude account. You see it on any device.
Tiến độ đang lưu trong trình duyệt của máy này. Xoá lịch sử trình duyệt là mất, nên hãy xuất file sao lưu mỗi tuần.¦Your progress is saved in this browser. Clearing the browser deletes it, so export a backup every week.
Đúng, xoá hết và học lại từ đầu¦Yes, delete all and start again
Giữ lại¦Keep it
Xoá toàn bộ tiến độ¦Delete all progress
Không lấy lại được nếu bạn chưa xuất file sao lưu.¦You can't get it back unless you exported a backup.
Nguồn bài học¦Lesson sources
Phim, tiếng, ảnh và tác giả¦Films, sound, photos and credits
Phần nối với Claude: thư viện chính thức của Anthropic, bản 1.21.0, giấy phép Apache 2.0. Bộ chấm phát âm: Microsoft Speech SDK 1.53.0, giấy phép MIT.¦Claude connection: Anthropic's official library, version 1.21.0, Apache 2.0 licence. Pronunciation check: Microsoft Speech SDK 1.53.0, MIT licence.
Khoá dùng được. Từ giờ mọi câu nói theo mẫu được chấm từng âm.¦The key works. From now on every sound in model sentences is checked.
Từ giờ bấm micro là Google nghe giúp.¦From now on Google listens when you tap the microphone.
Đã tắt. Tiếng nói của bạn lúc làm bài không gửi đi nữa.¦Turned off. Your speech in lessons is no longer sent anywhere.
Lần tới bấm gọi là Bara nói bằng giọng thật.¦Next time you call, Bara will use a real voice.
Đã tắt. Bara đọc bằng giọng của máy, tiếng nói của bạn không gửi đi nữa.¦Turned off. Bara uses the device voice and your speech is no longer sent.
File quá lớn, không phải file sao lưu.¦The file is too big. It is not a backup file.
File này đọc được nhưng chưa có dữ liệu học nào.¦This file opens but has no study data.
Không đọc được file này.¦Can't read this file.
Đã tắt Bara. Không câu nào được gửi đi nữa.¦Bara is off. Nothing is sent any more.
Nói một câu tiếng Anh: Hello, how are you?¦Say something in English: Hello, how are you?
Máy nghe được: “{}”. Micro chạy tốt.¦The app heard: “{}”. Your microphone works.
Đang ghi, nói vài từ rồi ngừng…¦Recording. Say a few words, then stop…
Đang phát lại giọng của bạn.¦Playing your voice.
Ghi âm chạy tốt.¦Recording works.
Đã xoá khoá khỏi máy này.¦Key deleted from this device.
Đã tải lịch nhắc lúc {}. Mở file để thêm vào Lịch.¦Reminders for {} downloaded. Open the file to add them to Calendar.
Chưa tải được. Thử lại.¦Download failed. Try again.
Đã xuất file {}. Cất vào Drive, iCloud hoặc gửi cho chính mình.¦Exported {}. Keep it in Drive or iCloud, or send it to yourself.
Chưa hỏi được máy chủ. Xem lại mạng rồi thử lại.¦Could not reach the server. Check your network and try again.
Đang là bản mới nhất.¦You have the newest version.
Đã khôi phục: {}.¦Restored: {}.
Khôi phục chưa xong. Bấm lại để tiếp tục, phần đã nạp vẫn giữ.¦Restore is not finished. Tap again to go on. What was loaded is kept.
Đã xoá. Bắt đầu lại từ ngày một.¦Deleted. Starting again from day one.
Bắt đầu nói¦Start talking
{} giây¦{} seconds
Đỉnh nóc!¦Top notch!
Tốt.¦Good.
Bước {} trong {}¦Step {} of {}
Không tìm thấy bài này¦Lesson not found
Có thể bài đã được đổi. Quay về hôm nay để học tiếp.¦It may have changed. Go back to today to keep learning.
Làm tốt lắm.¦Great work.
Bạn vừa làm việc mà hôm qua còn ngại.¦You just did what felt hard yesterday.
Đều tay thế này là đúng cách.¦Steady work like this is the right way.
Không cần giỏi ngay, chỉ cần quay lại.¦No need to be good yet. Just come back.
Miệng đã mở, tai đã quen.¦Your mouth is open, your ear is warm.
Ngày mai sẽ nhẹ hơn hôm nay một chút.¦Tomorrow will feel a little easier.
Thầy ghi nhận.¦Your teacher is proud.
Mỗi lần lặp lại là một lần não nhớ sâu hơn.¦Every repeat makes the memory deeper.
Giữ nhịp này, đừng vội.¦Keep this pace, no rush.
Cố lên nè~¦You can do it~
Nhận phiếu cuối ngày¦Get today's summary
Tiếp: {}¦Next: {}
Về hôm nay¦Back to today
Bằng lần trước.¦Same as last time.
Lần trước {}{}, {} {}{}.¦Last time {}{}, {} {}{}.
tốt hơn¦better by
thấp hơn¦lower by
điểm¦points
Lần 1: phụ đề Việt, hiểu chuyện¦Time 1: Vietnamese subtitles, get the story
Bật phụ đề tiếng Việt nếu có. Xem một mạch, nắm được ai, ở đâu, chuyện gì.¦Turn on Vietnamese subtitles if there are any. Watch it through: who, where, what happens.
Lần 2: phụ đề Anh¦Time 2: English subtitles
Đổi sang phụ đề tiếng Anh. Nối tiếng nghe được với chữ. Gặp câu hay thì dừng lại, đọc to theo 2 lần.¦Switch to English subtitles. Match the sound to the words. Stop at good lines and say them aloud twice.
Lần 3: tắt phụ đề, nói theo¦Time 3: no subtitles, speak along
Nghe lại từ đầu, không nhìn chữ. Miệng nói theo ngay sau người ta. Không cần đúng hết, cần mở miệng.¦Start again without looking at words. Speak right after them. You don't need to get it all, just open your mouth.
Lần 1: chữ Việt, hiểu chuyện¦Time 1: Vietnamese words, get the story
Chữ Việt tự bật. Xem một mạch, nắm được ai, ở đâu, chuyện gì.¦Vietnamese words turn on by themselves. Watch it through: who, where, what happens.
Lần 2: chữ Anh, nối tiếng với chữ¦Time 2: English words, match sound to words
Chữ Anh tự bật. Từ lạ thì bấm vào để xem nghĩa, câu chưa hiểu thì bấm Chữ Việt. Câu nào thích thì nghe lại và đọc to theo.¦English words turn on by themselves. Tap a new word for its meaning. Tap Vietnamese if a line is unclear. Replay lines you like and say them aloud.
Lần 3: tắt chữ, nói theo¦Time 3: no words, speak along
Xem lại từ đầu, không nhìn chữ. Miệng nói theo ngay sau người ta, bắt chước cả giọng điệu.¦Watch again without words. Speak right after them and copy their tone.
Lần 1: chữ Anh và chữ Việt, hiểu hết¦Time 1: English and Vietnamese, understand it all
Câu nào chưa rõ thì bấm Nghe lại, hoặc Lặp câu cho tới khi nghe ra. Từ lạ thì bấm vào từ đó để xem nghĩa.¦If a line is unclear, tap Play again or Repeat line until you hear it. Tap a new word to see its meaning.
Lần 2: chỉ chữ Anh¦Time 2: English words only
Mắt nhìn chữ, tai bắt tiếng. Câu nào hay thì bấm Nói theo câu này.¦Eyes on the words, ears on the sound. Tap Say this line when you like one.
Nghe một mạch¦Listen straight through
Nhìn hình mà đoán, hiểu ý là được, sót vài chữ cũng không sao. Khó quá thì bật chữ Anh. Chán thì đổi video khác, không ai chấm điểm.¦Use the pictures to guess. Getting the idea is enough. Too hard? Turn on English words. Bored? Change the video. No one is scoring you.
Nghe lại, không phụ đề¦Listen again, no subtitles
Nghe trọn một lần, không dừng. Để ý câu nào lần trước chưa nghe ra mà giờ nghe ra.¦Listen once without stopping. Notice what you can hear now that you missed before.
Xem 3 lần như RM của BTS học qua phim Friends: chữ Việt, chữ Anh, rồi tắt chữ.¦Watch 3 times like RM of BTS did with Friends: Vietnamese words, English words, then none.
Nghe đi nghe lại từng câu cho tới khi hiểu hết, rồi nói theo.¦Play each line again until you understand it all, then speak along.
giọng {}¦{} accent
Hiểu ý là được. Cứ nghe, tiếng Anh tự ngấm.¦Getting the idea is enough. Just listen and let it sink in.
Nghe 1 lần, không phụ đề.¦Listen once, no subtitles.
Ba lần xem¦Three times
Xong {}, sang phần cuối¦{} done, go to the last part
, đã xem xong¦, done
Xong lần {}¦Time {} done
Lần {}¦Time {}
Sang phần cuối¦Go to the last part
Lần {}: {}¦Time {}: {}
chữ Anh¦English words
tắt chữ¦no words
Lưu video này¦Save this video
{}Đổi video khác¦{}Another video
{}Shadowing video này¦{}Shadow this video
{}Xem bản đầy đủ trên YouTube¦{}Watch the full version on YouTube
{}Không hiện video? Mở YouTube¦{}No video? Open YouTube
{}Đổi tên¦{}Rename
{}Mở link gốc¦{}Open the original link
{}Xoá video khỏi app¦{}Remove video from the app
Video đã bị xoá? Tìm lại¦Video deleted? Search again
Không mở được? Tìm lại¦Won't open? Search again
Chủ video này chỉ cho xem trên YouTube. Bấm Mở video ở dưới, nghe xong thì quay lại đây.¦The owner allows this video only on YouTube. Tap Open video below, listen, then come back.
Video dài, lần này chỉ cần 5 phút đầu.¦This is a long video. The first 5 minutes are enough this time.
Mở lại video¦Open the video again
Mở video¦Open video
Tôi đã nghe xong {}¦I finished listening {}
lần {}¦time {}
{} Bạn đã nghe hết trên máy khác chưa?¦{} Did you finish it on another device?
Rồi, đã nghe hết¦Yes, I finished it
Bạn mới xem {}.¦You have watched only {}.
Video chưa chạy ở đây.¦The video has not played here yet.
Bạn mới rời trang {}.¦You left the page {} ago.
Video đã chạy hết.¦The video has ended.
Bạn đã xem khoảng {}.¦You watched about {}.
Nghe xong thì bấm nút trên.¦When you finish, tap the button above.
Bấm nút phát ở trên là chạy ngay tại đây.¦Tap play above. It plays right here.
Nghe xong thì quay lại đây bấm nút trên.¦When you finish, come back and tap the button above.
Dưới 60%¦Under 60%
60 đến 80%¦60 to 80%
80 đến 95%¦80 to 95%
Gần hết¦Almost all
Bạn hiểu khoảng bao nhiêu?¦How much did you understand?
Ba câu kiểm tra¦Three check questions
Đúng¦True
Sai¦False
Chính xác.¦Correct.
Chưa đúng. Câu này {} với bài.¦Not quite. This one is {}.
đúng¦true
Ba câu thoại bạn nghe được¦Three lines you heard
Ba điều bạn nghe được¦Three things you heard
Chép lại theo tai, sai chính tả cũng được. Rồi nói to mỗi câu 3 lần như nhân vật.¦Write what you hear, spelling mistakes are fine. Then say each line 3 times like the character.
Viết tiếng Anh, từ hay cụm từ cũng được.¦Write in English, single words are fine.
Điều {}¦Thing {}
Thầy đã đổi sang video khác.¦Your teacher picked another video.
Trả lời nốt ba câu ở trên đã.¦Answer the three questions above first.
Bài này còn khó, không sao cả. Thầy sẽ cho nghe lại cuối tuần.¦This one is still hard, and that's fine. You'll hear it again at the weekend.
Đúng tầm rồi. Nghe lại một lần nữa vào cuối tuần là chắc.¦Just the right level. One more listen this weekend and you've got it.
Vừa sức nhất để tai lên tay.¦This is the best level to grow your ear.
Bạn nghe tốt bài này.¦You heard this one well.
Nghe lại xong¦Listened again
Xong ba lần xem¦All three times done
{}Hiểu {}. {}¦{}Understood {}. {}
Đúng {}/3 câu.¦{}/3 correct.
Bài này dễ quá, nhảy thêm 3 bài¦Too easy, jump 3 lessons ahead
Shadowing video này¦Shadow this video
Video khác của kênh¦More from this channel
Về {}¦Back to {}
Đã đổi sang tầm {}.¦Changed to level {}.
Đã nhảy 3 bài¦Jumped 3 lessons ahead
Có những ai, họ đang ở đâu?¦Who is there, and where are they?
Đầu tiên có chuyện gì?¦What happens first?
Rồi chuyện gì xảy ra, kết thúc ra sao?¦Then what, and how does it end?
Bạn thích gì, hay bất ngờ điều gì?¦What did you like, or what surprised you?
Chuyện kể về một người…¦It's about someone who…
Đầu tiên… Rồi…¦First… Then…
Cuối cùng…¦In the end…
Tôi thích vì…¦I liked it because…
Kể lại: {}¦Retell: {}
Cùng một ý, nói 3 lượt. Bí từ thì nói cách khác, đừng dừng.¦Same idea, 3 rounds. Missing a word? Say it another way, don't stop.
{} giây{}¦{} seconds{}
: {} từ¦: {} words
Vẫn những ý này, nói gọn hơn¦Same ideas, said shorter
Nói về những ý này¦Talk about these ideas
Mẫu câu để mượn¦Sentences you can borrow
Dừng sớm¦Stop early
Nói lượt {}, {} giây¦Round {}, {} seconds
Máy này chưa nghe được giọng nói. Bạn cứ nói to theo đồng hồ, xong ba lượt gõ lại vài câu để thầy chữa.¦This device can't hear speech. Just talk with the clock, then type a few sentences for your teacher to fix.
Thầy chữa¦Teacher's fixes
Nhờ thầy chữa¦Ask for corrections
Bỏ qua¦Skip
Ba lượt của bạn¦Your three rounds
Lượt¦Round
Số từ¦Words
Từ mỗi phút¦Words a minute
Lượt sau nói nhanh hơn lượt đầu là miệng đang trôi chảy lên.¦If later rounds are faster than the first, you are getting more fluent.
{}Nghe lại¦{}Play again
Đây là điều máy nghe được. Sửa lại nếu máy nghe nhầm.¦This is what the app heard. Fix it if it's wrong.
Gõ lại vài câu bạn vừa nói.¦Type a few sentences you just said.
Cần ít nhất một câu để thầy chữa.¦Your teacher needs at least one sentence.
nói¦speaking
Xong phần nói¦Speaking done
Nói lại bản đã chữa¦Say the fixed version
Đã nói đủ ba lượt¦All three rounds done
{} từ. Tốc độ {} từ mỗi phút.¦{} words. Speed {} words a minute.
từ {} lên {}¦from {} to {}
Ba lượt, hơn hai phút mở miệng liên tục.¦Three rounds, over two minutes of non-stop talking.
Nói lại¦Say it again
Câu tiếp¦Next sentence
Gõ câu bạn nghe được¦Type what you hear
Xong ngày {}¦Done with {}
Nghe mẫu¦Hear the model
Chưa nhớ¦Not yet
Nhớ rồi¦Got it
Lật xem¦Flip
Đang nghe¦Listening
Nói câu này¦Say this sentence
Nhớ {}/{} thẻ¦{}/{} cards remembered
{} từ¦{} words
Xem khẩu hình¦See the mouth shape
Nghe phân biệt¦Tell sounds apart
Đọc từ¦Read words
Đọc câu¦Read sentences
Đặt điện thoại hoặc gương trước mặt, bắt chước đúng hình miệng này. Đọc thử:¦Put your phone or a mirror in front of you and copy this mouth shape. Try:
Sang phần nghe¦Go to listening
Video hướng dẫn âm này¦Video guide for this sound
Không hiện video? Mở YouTube¦No video? Open YouTube
Xem video hướng dẫn âm này¦Watch the video guide for this sound
Câu {} trong {}¦{} of {}
Nghe rồi đếm xem câu có mấy từ.¦Listen, then count the words in the sentence.
Nghe rồi chọn từ bạn nghe được.¦Listen, then choose the word you hear.
Đúng.¦Correct.
Chưa đúng.¦Not quite.
Đó là “{}”.¦It was “{}”.
Nghe cả hai từ¦Hear both words
Bấm loa nghe mẫu, bấm micro rồi đọc. Máy nghe ra đúng từ là đạt.¦Tap the speaker for the model, tap the microphone and read. If the app hears the right word, you pass.
Sang đọc câu¦Go to sentences
Nghe {}¦Listen {}
Đọc {}¦Read {}
Video hướng dẫn: {}¦Video guide: {}
Đạt¦Passed
Máy nghe thành “{}”.¦The app heard “{}”.
Khẩu hình đã mở¦Mouth shape done
Nghe phân biệt đúng {}/{}.¦Sounds told apart: {}/{}.
Đọc từ đạt {}/{}.¦Words passed: {}/{}.
Đọc câu rõ {}%.¦Sentences {}% clear.
Nhìn vật là bật ra tiếng Anh, không đi qua tiếng Việt. Hai trò, khoảng 7 phút.¦See a thing, say it in English, without going through Vietnamese. Two games, about 7 minutes.
Trò 1: tả cho thầy đoán, {} trong {}¦Game 1: describe it, {} of {}
Tả vật này, đừng nói tên nó¦Describe this without its name
Gợi ý khung:¦Frame to use:
Nghe câu tả hay hơn¦Hear a better description
Nói to, rồi gõ câu tả của bạn.¦Say it aloud, then type your description.
Đưa thầy đoán¦Let your teacher guess
Tả xong¦Done describing
Thầy đang đoán…¦Your teacher is guessing…
Tả lại¦Describe again
Bắt đầu tả¦Start describing
Trò 2: tự nói một mình 60 giây¦Game 2: talk to yourself for 60 seconds
Cứ 15 giây thầy đổi câu nhắc. Bí từ thì nói vòng, không dừng, không dịch.¦Every 15 seconds you get a new prompt. Missing a word? Go around it. Don't stop, don't translate.
Nói 60 giây¦Talk for 60 seconds
Bạn lỡ nói tên của nó rồi. Tả lại, tránh từ đó ra.¦You said its name. Try again without that word.
{} từ. Đủ để người ta đoán ra.¦{} words. Enough for people to guess.
{} từ. Thêm nó dùng để làm gì và thấy nó ở đâu.¦{} words. Add what it is for and where you see it.
Thầy đoán: {}. Trúng rồi, tả rất rõ.¦Teacher's guess: {}. Right, very clear.
Thầy đoán: {}. Chưa đúng, thử thêm một chi tiết nữa.¦Teacher's guess: {}. Not it. Add one more detail.
Thầy chưa đoán ra. Thêm một câu về cách dùng nó.¦Your teacher can't guess yet. Add how you use it.
Thử lại.¦Try again.
Não đã chạy bằng tiếng Anh¦Your brain ran in English
60 giây tự nói, {} từ. Trong ngày, thử tự gọi tên ba thứ trước mặt bằng tiếng Anh.¦60 seconds alone, {} words. Today, try naming three things in front of you in English.
Tự nói xong 60 giây. Trong ngày, thử tự gọi tên ba thứ trước mặt bằng tiếng Anh.¦You talked for 60 seconds. Today, try naming three things in front of you in English.
Từ trong sổ¦Words from my book
Ôn sổ từ vựng¦Review your word book
Nhìn nghĩa, nói to cả câu tiếng Anh. Nói xong mới lật.¦Look at the meaning and say the whole English sentence. Then flip.
Sổ chưa có từ nào để ôn. Bấm vào một từ trong bài rồi bấm Lưu nhé.¦No words to review yet. Tap a word in any lesson, then tap Save.
Hôm nay không có thẻ nào đến hạn. Gặp từ mới thì bấm vào từ đó rồi bấm Lưu nhé.¦No cards to review today. When you meet a new word, tap it, then tap Save.
Mở sổ từ vựng¦Open the word book
Học cụm mới trong kho¦Learn new phrases from the bank
Không còn thẻ nào phải ôn¦No more cards to review
Trí nhớ đang theo kịp.¦Your memory is keeping up.
· mẫu câu mới¦· new sentence pattern
· từ trong sổ¦· word from your book
Thẻ nào nhớ sẽ quay lại thưa dần, thẻ nào quên thì mai gặp lại.¦Cards you know come back less often. Cards you forgot come back tomorrow.
{} từ. Đọc thầm một mạch, đừng tra từ. Bấm giờ từ lúc bạn mở bài.¦{} words. Read it silently in one go, don't look up words. The timer starts when you open it.
Mở bài và bấm giờ¦Open and start the timer
Tôi đọc xong¦I finished reading
Tốc độ {} từ mỗi phút. Bấm vào từ bất kỳ để nghe và xem phiên âm.¦{} words a minute. Tap any word to hear it and see its sounds.
Ba câu hỏi¦Three questions
Đọc to¦Read aloud
Đọc hai đoạn này cho máy nghe. Chậm, rõ âm cuối.¦Read these two parts to the app. Slowly, with clear final sounds.
Xong bài đọc¦Reading done
Nhanh quá, thầy chưa tin. Đọc lại từ đầu nhé.¦That was very fast. Read it again from the start.
Hiểu {}/3 câu¦Understood {}/3
Tốc độ {} từ mỗi phút.{}¦{} words a minute.{}
Nhật ký 5 câu¦5-line diary
Viết 5 câu tiếng Anh. Câu ngắn, đúng điều bạn muốn nói. Thử dùng:¦Write 5 sentences in English. Short ones, exactly what you mean. Try to use:
Bài viết¦Your text
Nhờ thầy chữa lại¦Ask for corrections again
Bài cũ ({})¦Old texts ({})
{} câu, {} từ¦{} sentences, {} words
Xong bài viết¦Writing done
Đọc to hai câu đầu¦Read the first two sentences aloud
Viết thêm vài câu nữa để thầy có cái chữa.¦Write a few more sentences so your teacher has something to fix.
nhật ký¦diary
Xong một trang nhật ký¦One diary page done
{} từ{}. Tháng sau đọc lại trang này, bạn sẽ thấy mình khác.¦{} words{}. Read it again next month and you'll see a different you.
, {} chỗ cần sửa¦, {} things to fix
Sổ lỗi của bạn¦Your mistake book
Lỗi nào sai rồi sẽ quay lại hỏi bạn sau 1, 3 và 7 ngày. Nói đúng ba lần thì gạch khỏi sổ.¦Each mistake comes back after 1, 3 and 7 days. Say it right three times and it leaves the book.
khác¦other
Tất cả lỗi đã ghi¦All saved mistakes
· gặp {} lần¦· {} times
· đã sửa¦· fixed
Sổ còn trắng. Khi thầy chữa bài nói, bài viết, lỗi sẽ tự vào đây.¦Nothing here yet. When your teacher fixes your speaking or writing, mistakes appear here.
Nói bài hôm nay¦Do today's talk
Nói đúng {}/{} câu¦{}/{} sentences right
Hôm nay không có lỗi nào phải ôn¦No mistakes to review today
Lỗi nói đúng sẽ hỏi lại thưa hơn.¦Mistakes you fixed will come back less often.
Sổ lỗi đang sạch. Cứ nói nhiều lên, sai thì thầy ghi.¦Your book is clean. Talk more, and your teacher will note the mistakes.
Lỗi {} trong {}¦Mistake {} of {}
Bạn từng nói¦You once said
Nói lại cho đúng.¦Say it the right way.
Chưa chắc¦Not sure
Tôi nói đúng rồi¦I said it right
Khoảng 12 phút, bốn phần. Làm một mạch, không tra từ. Kết quả để so với chính bạn tháng sau.¦About 12 minutes, four parts. Do it in one go, don't look up words. You will compare it with yourself next month.
Nghe:¦Listening:
6 câu, mỗi câu nghe 2 lần rồi gõ lại.¦6 sentences, hear each one twice, then type it.
Nói:¦Speaking:
3 câu hỏi, mỗi câu nói tới 40 giây, và đọc to một câu cố định để sau này nghe lại giọng mình.¦3 questions, up to 40 seconds each, and one fixed sentence to read aloud so you can compare your voice later.
Đọc:¦Reading:
một bài ngắn và 4 câu hỏi.¦one short text and 4 questions.
Viết:¦Writing:
5 phút viết một đoạn.¦5 minutes to write one paragraph.
Lần gần nhất: {}, nghe {}, nói {}, đọc {}, viết {}.¦Last time: {}, listening {}, speaking {}, reading {}, writing {}.
Bạn đang làm dở, tới phần {}. Các câu đã làm vẫn còn.¦You stopped at part {}. Your answers are still here.
Làm tiếp¦Continue
Làm lại từ đầu¦Start again
Câu {} trong 6¦Sentence {} of 6
Gõ câu nghe được¦Type what you hear
Nghe lần cuối¦Last listen
Hết lượt nghe¦No listens left
Câu {} trong 3¦Question {} of 3
Nói to câu trả lời, rồi gõ lại.¦Say your answer aloud, then type it.
Tôi nói xong¦I'm done
Bấm và trả lời¦Tap and answer
Nghe câu hỏi rồi trả lời¦Listen to the question, then answer
Đọc to câu này. Lần nào đo cũng đọc đúng câu này, để tháng sau bạn nghe lại giọng mình.¦Read this sentence aloud. It is the same every time, so you can hear how your voice changes.
Sang phần đọc¦Go to reading
Sang phần viết¦Go to writing
Viết tiếng Anh, 5 câu trở lên. Còn¦Write in English, 5 sentences or more. Left:
Nộp bài¦Hand in
Thầy đang chấm…¦Your teacher is marking…
đo trình độ¦level check
Khoảng {}¦About {}
Đây là ước lượng của app để so với chính bạn, không phải điểm thi.¦This is the app's estimate for comparing with yourself, not a test score.
Tháng này tập trung:¦This month, focus on:
{} Phần nói và viết tạm chấm theo độ dài.¦{} Speaking and writing are scored by length for now.
{} chỗ cần sửa¦{} things to fix
Bạn nghe được {}%, nên bắt đầu từ bài VOA {} là vừa sức.¦You heard {}%, so VOA lesson {} is a good place to start.
Bắt đầu từ bài đó¦Start from that lesson
1 của cấp 2¦1 of level 2
Đọc hết bài rồi hẵng bấm nhé.¦Read to the end before you tap.
Bạn chưa viết gì. Bấm lần nữa nếu muốn nộp trắng.¦You haven't written anything. Tap again to hand in an empty page.
Đã xếp¦Sorted
lần trước {}¦last time {}
Không tìm thấy bản ghi này.¦Recording not found.
Trình duyệt này không mở được bản ghi, có thể vì nó được ghi trên máy khác.¦This browser can't open the recording. It may come from another device.
Tuần này của bạn¦Your week
{} đến {}. {} ngày học, {} phút.¦{} to {}. {} study days, {} minutes.
tuần trước {}{}¦last week {}{}
tuần trước chưa có¦nothing last week
bằng nhau¦the same
nhanh hơn¦faster by
chậm hơn¦slower by
hơn¦up
kém¦down
Thời gian học¦Study time
Chép đúng¦Dictation
Xong tuần này¦Week done
Phút học mỗi ngày¦Study minutes each day
Tuần này chưa có số liệu. Làm một bước bất kỳ rồi quay lại đây.¦No data this week yet. Do any step, then come back.
Vào bài hôm nay¦Go to today's lessons
Nhờ thầy nhận xét lại¦Ask for a new review
Nghe thầy nhận xét¦Hear your review
So với tuần trước¦Compared with last week
Tuần chưa hết, nên phút học và từ nói ra chỉ so với {} tuần trước.{}¦The week isn't over, so minutes and words are compared with {} last week.{}
thứ Hai¦Monday
{} ngày đầu¦the first {} days
Học thêm {} phút là bằng.¦{} more minutes to match it.
{} ngày trong tuần, rất đều.¦{} days this week, very steady.
{} ngày. Tuần sau thử thêm một ngày nữa, ngắn thôi cũng được.¦{} days. Try one more next week, even a short one.
Tuần sau bắt đầu lại bằng một buổi 15 phút.¦Start next week with one 15-minute lesson.
Bạn nói ra {} từ máy nghe rõ.¦You said {} words the app heard clearly.
“{}” sửa thành “{}”.¦“{}” becomes “{}”.
Phần ít nhất tuần này: {}, {} phút.¦Least time this week: {}, {} min.
Thầy đang xem lại cả tuần…¦Your teacher is looking back at your week…
Khép lại một tuần¦One week closed
{} ngày, {} phút, {} bước đã làm.¦{} days, {} minutes, {} steps done.
Bạn làm được¦What you did well
Còn lặp lại¦Still repeating
Tuần sau¦Next week
Câu của tuần¦Line of the week
Hỏi bằng tiếng Việt hay tiếng Anh đều được: một câu nói sao cho tự nhiên, vì sao sai, nên học gì tiếp.¦Ask in Vietnamese or English: how to say something, why it's wrong, what to learn next.
“Tôi đang rảnh” nói tự nhiên thế nào?¦How do I say “Tôi đang rảnh” naturally?
Khi nào dùng in, on, at với thời gian?¦When do I use in, on, at with time?
Tôi nghe được từng từ nhưng không hiểu cả câu, làm sao?¦I hear every word but don't get the sentence. What can I do?
Hôm nay chỉ có 10 phút, tôi nên làm gì?¦I only have 10 minutes today. What should I do?
{} chép lời giới thiệu dưới đây, dán vào Claude rồi hỏi tiếp, Claude sẽ biết trình độ và số liệu của bạn.¦{} copy the text below, paste it into Claude and keep asking. Claude will know your level and your numbers.
Chép lời giới thiệu¦Copy the text
Mở Claude¦Open Claude
Bật Bara để hỏi ngay ở đây. Miễn phí, chung khoá Gemini với phần phụ đề.¦Turn on Bara to ask right here. Free, with the same Gemini key as the subtitles.
Hoặc hỏi ở Claude¦Or ask in Claude
Bật và hỏi ngay¦Turn on and ask now
Bạn¦You
Claude chưa được bật cho trang này. Bạn có thể¦Claude is not on for this page. You can
Câu hỏi¦Your question
Hỏi thầy điều gì đó¦Ask your teacher anything
Gửi¦Send
Luyện video này¦Practise this video
Thầy đang nghĩ…¦Your teacher is thinking…
Tìm video về điều này¦Find videos about this
{} Câu hỏi: {}¦{} Question: {}
Gõ chủ đề bạn muốn nghe, ví dụ: nấu ăn, bóng đá, du lịch.¦Type a topic you want to hear about: cooking, football, travel.
Tìm video: {}¦Find videos: {}
Thầy không lấy được đường dẫn trực tiếp. Tìm theo tên trên YouTube nhé.¦Your teacher couldn't get a direct link. Search by name on YouTube.
Mở kết quả tìm trên YouTube¦Open the YouTube search
Mở đường dẫn này rồi dán link video vào mục Nghe nhé.¦Open this link, then paste the video link in the Listen tab.
Hôm nay tới đây¦That's it for today
Phiếu của bạn hôm nay.¦Your summary for today.
Phút học¦Minutes
Từ đã nói¦Words spoken
Bước xong¦Steps done
Chuỗi ngày¦Streak
Nghe và nói theo một lần¦Hear it and say it once
Xem tiến bộ¦See progress
Đợi nè~¦Wait for me~
Hôm nay chưa học¦No study yet today
Không sao, 10 phút cũng tính là một ngày học. Làm một bước ngắn thôi nhé.¦That's OK. 10 minutes counts as a study day. Do one short step.
Hôm qua bạn nói {} từ, hôm nay {}.¦You said {} words yesterday and {} today.
Tuần này đã đủ 5 ngày: bạn có thêm một ngôi sao vàng.¦5 days this week: you get one more gold star.
Tuần này {} ngày. Đủ 5 ngày là được một ngôi sao vàng.¦{} days this week. 5 days gets you a gold star.
Làm ảnh để khoe¦Make a picture to share
Phần thưởng: xem không cần học¦Reward: watch, no studying
Một cảnh phim, không bài tập, không chấm điểm.¦One movie scene. No exercises, no score.
Đóng sổ hôm nay¦Close today's book
Nghe câu này¦Hear this sentence
Đang nghe, bấm để dừng¦Playing, tap to stop
Xong phần này¦Finish this part
là chỗ hai từ đọc dính nhau.¦shows where two words join.
Chữ nhạt¦Pale letters
là chỗ đọc lướt, gần như mất. Từ nào lạ thì bấm vào để xem nghĩa và lưu.¦show sounds that almost disappear. Tap a new word to see its meaning and save it.
Đổi câu thành của mình¦Make it your own
{}. 5 câu mẫu. Nghe người ta thay một phần, rồi thay bằng chuyện thật của bạn.¦{}. 5 model sentences. Hear one part change, then put in your own real story.
Mẫu {} trong {}¦Pattern {} of {}
Giờ tới bạn¦Now you
Phần tô vàng:¦The yellow part:
. Thay bằng chuyện thật của bạn rồi nói cả câu.{}¦. Swap in your own real story and say the whole sentence.{}
Câu của bạn¦Your sentence
Hoặc gõ câu của bạn vào đây¦Or type your sentence here
Kiểm tra¦Check
Nghe cả ba câu¦Hear all three
Lần trước bạn nói:¦Last time you said:
Nói câu khác¦Say another one
Nói câu của tôi¦Say my sentence
Thầy đang xem câu của bạn…¦Your teacher is reading your sentence…
Mẫu tiếp¦Next pattern
Bỏ qua mẫu này¦Skip this pattern
Nói liền cả năm câu¦Say all five in a row
Câu này giống câu mẫu.¦That's the same as the model.
Thay phần tô vàng bằng chuyện thật của bạn.¦Put your own real story in the yellow part.
Chưa đúng khung câu.¦The frame isn't right yet.
Giữ nguyên phần không tô vàng, chỉ thay phần tô vàng.¦Keep the other words, change only the yellow part.
Chuẩn, nói thế là tự nhiên.¦Yes, that sounds natural.
Gần đúng rồi. Nói thế này:¦Almost. Say it like this:
Đúng khung câu rồi.¦The frame is right.
Gần đúng khung câu.¦The frame is almost right.
Nói lại lần nữa cho trơn miệng.¦Say it once more until it flows.
Câu của bạn, theo mẫu: {}¦Your sentence with the pattern: {}
{} câu của chính bạn¦{} sentences of your own
Nói lại lần nữa mà không nhìn, hoặc bấm Xong.¦Say it again without looking, or tap Done.
Nói liền một mạch từ trên xuống, như đang kể cho bạn nghe.¦Say them all in a row, like you're telling a friend.
{}/{} từ rõ.¦{}/{} words clear.
Nói liền {} câu¦Say {} sentences in a row
{} câu nói về bạn¦{} sentences about you
Xong phần đổi câu¦Sentences done
Hôm nay thử dùng một câu trong lúc trò chuyện.{}¦Try one of them in a chat today.{}
Nói liền một mạch, rõ {}%.¦In a row, {}% clear.
Lần sau thử thay bằng chuyện của bạn nhé.¦Next time, try using your own story.
Bấm hình dấu trang để lưu câu vào phần ôn cụm từ.¦Tap the bookmark to save a sentence for review.
Lưu câu này để ôn¦Save this sentence to review
Gõ cả câu, ví dụ: {}¦Type the whole sentence, like: {}
Máy này chưa nghe được giọng nói. Nói to rồi gõ lại câu của bạn.¦This device can't hear speech. Say it aloud, then type it.
Máy này chưa nghe được giọng nói. Bạn cứ nói to cả năm câu rồi bấm Xong.¦This device can't hear speech. Say all five aloud, then tap Done.
đổi câu¦your sentences
Đã lưu, mai sẽ ôn lại.¦Saved. You'll review it tomorrow.
Xoá khoá khỏi máy này¦Delete the key from this device
Kiểm tra lại¦Check again
Đang tìm Claude…¦Looking for Claude…
Dùng tài khoản Claude của bạn¦Use your Claude account
Đã nối với {}¦Connected to {}
Miễn phí, chưa bật¦Free, not on yet
Claude chưa được bật cho trang này¦Claude is not on for this page
Nên nói:¦Better:
Không cần khoá. Mỗi câu trò chuyện và mỗi bài chữa tính vào lượt dùng của gói Claude bạn đang có.¦No key needed. Each chat turn and each correction counts toward your own Claude plan.
Tải lại trang, bấm Nói chuyện, rồi chọn Cho phép khi được hỏi.¦Reload the page, tap Talk, then choose Allow when asked.
Khoá chỉ lưu trong trình duyệt của máy này, không nằm trong file sao lưu, và chỉ được gửi thẳng tới Claude. Đừng gửi khoá cho ai.¦The key stays in this browser only. It is not in your backup file and goes straight to Claude. Never share it.
Trò chuyện, chữa bài và hỏi thầy đều dùng Claude này.¦Chat, corrections and Ask teacher all use this Claude.
Mỗi lượt nói được tính tiền theo¦Each turn is charged by the
bảng giá Claude API¦Claude API price list
. Nên đặt mức chi tối đa mỗi tháng trong platform.claude.com.¦. Set a monthly limit at platform.claude.com.
Bản Claude¦Claude model
Khoá Claude API¦Claude API key
Dán khoá bắt đầu bằng sk-ant-¦Paste the key that starts with sk-ant-
Lấy khoá ở đâu, có mất tiền không?¦Where do I get a key, and does it cost money?
, đăng nhập, bấm tạo khoá mới (Create key) rồi chép lại.¦, sign in, tap Create key, then copy it.
Nạp một ít tiền trong mục Billing và đặt mức chi tối đa mỗi tháng.¦Add a little money under Billing and set a monthly limit.
Dán khoá vào ô trên, bấm Nối với Claude.¦Paste the key above, tap Connect to Claude.
Khoá API trả tiền theo lượng dùng và tính riêng với gói Claude hằng tháng, xem¦An API key is paid by use and is separate from your monthly Claude plan, see the
bảng giá¦price list
Bấm là vào nói chuyện ngay bằng tài khoản Claude của bạn, Claude nói bằng giọng tự nhiên. Lần đầu có thể phải đăng nhập.¦One tap and you talk with your own Claude account, in a natural voice. You may need to sign in the first time.
Nói chuyện với Claude¦Talk with Claude
Đổi đường dẫn¦Change the link
Bản đó giữ sổ tiến độ riêng trong tài khoản Claude.¦That version keeps its own study book in your Claude account.
Bản Fluentia nằm trong tài khoản Claude của bạn trò chuyện được ngay, Claude nói bằng giọng tự nhiên. Dán đường dẫn của bản đó vào đây một lần, lần sau bấm là mở.¦The Fluentia page inside your Claude account can chat right away in a natural voice. Paste its link here once, then it opens with one tap.
Đường dẫn bản Claude¦Link to the Claude page
Lưu đường dẫn¦Save link
Nối được rồi, đang dùng {}. Giờ bạn nói chuyện được.¦Connected to {}. You can talk now.
Claude từ chối khoá này. Có thể chép thiếu, hoặc khoá đã bị xoá. Chép lại cả khoá rồi dán vào ô trên.¦Claude refused this key. Part of it may be missing, or it was deleted. Copy the whole key and paste it again.
Chưa nối được. Thử lại.¦Could not connect. Try again.
Đường dẫn bắt đầu bằng https://claude.ai/. Chép lại cả dòng rồi dán vào đây.¦The link starts with https://claude.ai/. Copy the whole line and paste it here.
Đã lưu trên máy này.¦Saved on this device.
Khoá Claude API bắt đầu bằng sk-ant- và khá dài. Chép lại cả khoá rồi dán vào đây.¦A Claude API key starts with sk-ant- and is quite long. Copy the whole key and paste it here.
Từ giờ dùng {}.¦Now using {}.
Thầy đang nghe lại cuộc trò chuyện…¦Your teacher is listening to the chat again…
trò chuyện¦chat
Lần tới {} sẽ hỏi bạn¦Next time {} will ask you
{} vừa ghi nhớ¦{} just noted
Bạn nói được trọn một cuộc.¦You held a whole conversation.
{}Không cần khoá¦{}No key needed
Chưa có đường dẫn?¦No link yet?
Chép lời mở đầu này, sang Claude dán vào rồi trò chuyện. Ứng dụng Claude trên điện thoại có nút nói bằng giọng.¦Copy this opening, paste it into Claude and start talking. The Claude phone app has a voice button.
Chép lời mở đầu¦Copy the opening
{}Nối thẳng ở đây bằng khoá của bạn¦{}Connect here with your own key
{}Bật Claude cho trang này¦{}Turn on Claude for this page
Tải lại trang, bấm Nói chuyện, rồi chọn Cho phép khi được hỏi. Trong lúc chờ, bạn vẫn nói theo kịch bản được.¦Reload the page, tap Talk, then choose Allow when asked. While you wait, you can still practise with a script.
Nói chuyện với {}¦Talk with {}
Đóng vai một tình huống¦Role-play a scene
{} người đầu hợp với chủ đề tháng này: {}.¦The first {} fit this month's topic: {}.
Muốn hỏi bằng tiếng Việt?¦Want to ask in Vietnamese?
Hỏi thầy: câu này nói thế nào, sai ở đâu¦Ask your teacher: how do I say this, what's wrong here
Sửa những lỗi bạn hay lặp lại¦Fix the mistakes you repeat
Nói tiếng Anh với một người luôn chờ bạn nói hết câu. Sai cứ nói, câu đúng hiện ngay bên dưới.¦Speak English with someone who always waits for you to finish. Mistakes are fine, the right sentence shows up just below.
Đang chờ bạn¦Waiting for you
Hôm nay mình nói về:¦Today we talk about:
. Cứ nói tiếng Anh, bí thì nói tiếng Việt, {} chỉ ngay câu tiếng Anh.{}¦. Speak English. If you're stuck, say it in Vietnamese and {} gives you the English right away.{}
Bara nghe thẳng giọng bạn và đáp bằng giọng tự nhiên.¦Bara hears your real voice and answers in a natural voice.
Bara nghe thẳng giọng bạn, đáp ngay bằng giọng tự nhiên, sai chỗ nào chỉ chỗ đó.¦Bara hears your real voice, answers at once in a natural voice and points out what's wrong.
Bara nghe câu bạn nói, trả lời đúng câu đó và chỉ chỗ sai.¦Bara hears what you say, answers it and points out what's wrong.
Dùng luôn khoá Gemini bạn đã có trên máy, bật là nói được ngay.¦Uses the Gemini key you already have here. Turn it on and talk.
Cần một khoá Gemini miễn phí, làm một lần, dùng chung với phần phụ đề.¦Needs a free Gemini key. Set it up once and share it with the subtitles.
Nói chuyện ngay¦Talk now
Gọi điện¦Call
Tập theo kịch bản¦Practise with a script
Bật và nói chuyện ngay¦Turn on and talk now
Hoặc nói chuyện với Claude¦Or talk with Claude
Mở trang Claude riêng của bạn, không cần khoá, không phải dán gì. Lần đầu có thể phải đăng nhập.¦Opens your own Claude page. No key, nothing to paste. You may need to sign in the first time.
Mở Claude và nói ngay¦Open Claude and talk
Nói về một chủ đề¦Talk about a topic
36 chủ đề của cả năm, bắt đầu từ chủ đề đang học.¦36 topics for the year, starting with your current one.
Nói về điều bạn mê¦Talk about what you love
Có giọng thu sẵn và câu mẫu. Hai¦Recorded voices and model sentences. The first
{} nhớ gì về bạn¦What {} remembers about you
{} tự ghi sau mỗi cuộc để lần sau hỏi tiếp. Chỗ nào sai thì bỏ đi.¦{} takes notes after each chat to ask you more next time. Remove anything that's wrong.
Bỏ: {}¦Remove: {}
Những lần trước¦Earlier chats
{}, {} lượt nói, {} từ{}¦{}, {} turns, {} words{}
, chưa chữa¦, not corrected
Đổi đường dẫn hoặc dùng khoá riêng¦Change the link or use your own key
Muốn nói chuyện với Claude?¦Want to talk with Claude?
{} sẽ không nhắc chuyện đó nữa.¦{} won't bring that up again.
{}, {}, {} phút¦{}, {}, {} min
Nói chuyện tiếp¦Keep talking
Nói lại cho hay hơn¦Say it better
Nhờ {} chữa cuộc này¦Ask {} to correct this chat
Nói bằng micro của bàn phím tiếng Anh: bấm vào ô chữ, bấm micro trên bàn phím, nói xong bấm gửi.¦To speak with the English keyboard: tap the text box, tap the microphone on the keyboard, talk, then tap send.
Google đang hết lượt gọi bằng giọng thật, nên tạm dùng giọng của máy. Khoảng một tiếng nữa thử lại nhé.¦Google has no real-voice calls left for now, so the device voice is used. Try again in about an hour.
Câu vừa rồi chưa có trả lời.¦Your last message has no answer yet.
Micro đã bật. Bấm micro rồi nói nhé.¦The microphone is on. Tap it and talk.
Mình nói tiếp cuộc đang dở nhé.¦Let's go on where we stopped.
Đang nối máy…¦Connecting…
{} đang nói. Bấm nút giữa để nói chen¦{} is speaking. Tap the middle button to jump in
{} đang nghe. Nói xong cứ ngừng một chút¦{} is listening. Just pause when you finish
{} đang nghĩ¦{} is thinking
Micro đang tắt. Gõ câu của bạn, hoặc bấm micro để nói¦The microphone is off. Type, or tap it to talk
{} đang chờ bạn gọi¦{} is waiting for your call
{} đang nói¦{} is speaking
Nếu Claude hỏi xin phép, bạn bấm Cho phép¦If Claude asks for permission, tap Allow
{} đang nghĩ kỹ, chờ một chút nhé¦{} is thinking hard, one moment
Chạm vào màn hình để nghe {} chào¦Touch the screen to hear {} say hello
Đến lượt bạn¦Your turn
Đến lượt bạn. Bí thì cứ gõ tiếng Việt¦Your turn. If you're stuck, type in Vietnamese
Bấm micro rồi nói, máy hỏi thì bấm Cho phép¦Tap the microphone and talk. If asked, tap Allow
Đến lượt bạn. Bấm micro rồi nói¦Your turn. Tap the microphone and talk
Đang nghe tiếng Việt. Nói xong thì bấm lần nữa¦Listening in Vietnamese. Tap again when you finish
Đang nghe. Nói xong thì bấm lần nữa¦Listening. Tap again when you finish
Hết kịch bản rồi¦That's the end of the script
{}Máy nghe nhầm, nói lại¦{}Heard wrong, say it again
{}Nghe câu này¦{}Hear this
Câu mẫu để so¦Model to compare
Tiếng Anh nói là¦In English you say
Nói thế này tự nhiên hơn¦This sounds more natural
{}Nói lại cho quen¦{}Say it again
{} Câu này đúng rồi.¦{} This one is right.
{} Dùng được từ trong sổ:¦{} You used words from your book:
Đang nghĩ¦Thinking
Đang dịch…¦Translating…
{}Nghe¦{}Listen
{}Chậm¦{}Slow
{}Dịch¦{}Translate
Đổi¦Change
Bấm vào từ nào cũng xem được cách đọc.¦Tap any word to see how to say it.
Đóng vai¦Role-play
Đang nói theo kịch bản có sẵn: người kia chưa hiểu câu bạn vừa nói. {}¦This is a ready-made script. The other person didn't understand what you just said. {}
Muốn được trả lời thật thì nói với Claude.¦For real answers, talk with Claude.
Bật Bara để được trả lời thật, miễn phí{}.¦Turn on Bara for real answers, free{}.
, hoặc nói với Claude¦, or talk with Claude
Bật Claude cho trang này để được trả lời thật.¦Turn on Claude for this page to get real answers.
Nói thật với Bara¦Really talk with Bara
Nói thật với Claude¦Really talk with Claude
Tôi nói xong rồi¦I'm done talking
Gọi tiếp¦Call again
Gọi cho {}¦Call {}
Gõ chữ¦Type
Cúp máy¦Hang up
Nói lại từ đầu¦Start over
Chuyển sang nói¦Switch to speaking
Nói to, rồi gõ lại¦Say it aloud, then type it
Gõ câu của bạn¦Type your message
Hiện chữ¦Show words
Gọi điện, không nhìn chữ¦Call, no words on screen
Gọi lại¦Call again
Cách nói bằng bàn phím¦How to speak with the keyboard
Nói cuộc mới¦New chat
Xem cách làm từng bước¦See it step by step
Cách nói bằng micro của bàn phím¦How to speak with the keyboard microphone
Nói chen¦Jump in
Nói xong¦Done talking
Bấm để nói¦Tap to talk
Bỏ câu này¦Drop this one
Bí? Nói tiếng Việt¦Stuck? Say it in Vietnamese
{}Ẩn gợi ý¦{}Hide ideas
{}Gợi ý câu trả lời¦{}Ideas for an answer
Đủ giờ rồi. Nói nốt rồi bấm Xong để thầy chữa.¦Time's up. Finish your thought, then tap Done to get corrections.
Đổi giọng và tốc độ của {}¦Change {}'s voice and speed
Bấm nút loa này để nghe {} nói¦Tap this speaker to hear {}
Cuộc trò chuyện¦Chat
Tập nghe bằng tai. Bí quá thì bấm biểu tượng chữ ở góc trên để xem lời.¦Practise with your ears. Really stuck? Tap the words icon at the top to see the text.
Gõ câu tiếng Việt bạn muốn nói, {} chỉ cách nói tiếng Anh.¦Type what you want to say in Vietnamese and {} will show you the English.
Máy này không nghe được tiếng Việt. Bạn gõ câu tiếng Việt nhé.¦This device can't hear Vietnamese. Please type it.
Đang nối máy, đợi một chút nhé.¦Connecting, one moment.
(Bấm Nghe để nghe lại)¦(Tap Listen to hear it again)
Bí thì cứ nói tiếng Việt, hoặc nói theo một câu gợi ý.¦If you're stuck, speak Vietnamese or use one of the ideas.
{} chưa nghe rõ. Bạn nói lại, to hơn một chút nhé.¦{} didn't hear that well. Say it again, a little louder.
Micro đang bị chặn nên bạn gõ chữ nhé, {} vẫn trả lời bằng giọng thật. Muốn nói thì bấm micro rồi chọn Cho phép.¦The microphone is blocked, so please type. {} still answers in a real voice. To talk, tap the microphone and choose Allow.
Chưa nghe được câu trả lời.¦Couldn't hear the answer.
Xong cuộc trò chuyện với {}¦Chat with {} finished
{} phút, {} lượt nói, {} từ.{}{}¦{} min, {} turns, {} words.{}{}
Nghe xong, trung bình {} giây là bạn mở miệng.¦You started talking {} seconds after each question on average.
Dùng được {} từ trong sổ: {}.¦You used {} words from your book: {}.
Xem lại lời hai bên¦See the whole chat
Nói tiếp¦Keep talking
Cuộc này còn ngắn. Lần tới nói thêm vài câu, thầy sẽ có nhiều thứ để chữa hơn.¦That was a short one. Say a few more things next time and your teacher will have more to fix.
Nói chuyện xong¦Finished talking
{} lượt nói, {} từ, {} phút trò chuyện bằng tiếng Anh.¦{} turns, {} words, {} minutes of real English.
Bạn ngừng bao lâu thì coi là nói xong?¦How long is your pause when you've finished?
Thời gian chờ¦Waiting time
Luôn hiện nghĩa tiếng Việt¦Always show Vietnamese
Kịch bản dùng giọng thu sẵn. Khi trò chuyện thật, bạn chọn được giọng ở đây.¦Scripts use recorded voices. In a real chat you can choose the voice here.
Giọng của {} khi gọi¦{}'s voice in calls
Giọng khi gọi¦Call voice
Giọng của {}¦{}'s voice
Claude mới cho app dùng mấy giọng này. Khi nào mở thêm, như Mellow, thì tự có ở đây.¦Claude gives apps only these voices for now. When it adds more, like Mellow, they will show up here.
2 giây¦2 seconds
3 giây¦3 seconds
6 giây¦6 seconds
Từ câu sau là giọng mới.¦The new voice starts from the next line.
Cuộc gọi tới sẽ dùng giọng này.¦Your next call will use this voice.
Trò chuyện với Claude¦Chat with Claude
Đã ghi là bạn làm xong bước này.¦This step is marked as done.
Nói lại cho quen¦Say it until it's easy
Nghe một lần, rồi nói theo. Nói tới khi nào thấy thuận miệng.¦Listen once, then say it. Repeat until it feels natural.
Chưa dịch được.¦Couldn't translate it.
Chưa tải được phim. Xem lại mạng rồi bấm lần nữa.¦The film didn't load. Check your network and tap again.
Nói theo cảnh này¦Speak along with this scene
Bài hát¦Songs
Vừa¦Medium
Tất cả¦All
Dễ¦Easy
Khó¦Hard
Tìm¦Search
Video của bạn¦Your videos
Trước¦Before
Nghe liền các câu¦Play all lines
{} trong {} câu¦{} of {} lines
Phỏng vấn, sở thích¦Interviews, interests
Tìm câu tiếng Anh, phim hoặc video¦Find English lines, movies or videos
Câu tiếng Anh, phim, chủ đề¦English line, movie, topic
Nghe người thật nói¦Hear real people say it
Gõ một từ hay một cụm là nghe đúng câu đó trong phim. Có {} câu, tìm bằng tiếng Việt cũng được.¦Type a word or phrase and hear that exact line in a film. {} lines, and you can search in Vietnamese too.
Trong phim chưa có câu nào có chữ này.{}¦No line in the films has these words yet.{}
Nghe trên YouGlish {}¦Hear it on YouGlish {}
Người thật nói¦Real people say it
Xem thêm câu¦More lines
Nghĩa và cách đọc¦Meaning and sound
Xem thêm {} video¦{} more videos
Chưa có video nào như vậy.{}¦No videos like that yet.{}
Thử bỏ bớt mục đang chọn ở trên.¦Try removing a filter above.
Bạn thử tên phim bằng tiếng Anh, hoặc dán link vào¦Try the English movie title, or paste a link in
Mùa đông¦Winter
Núi tuyết, khăn len xanh¦Snowy mountains, blue scarf
Năm mới¦New Year
Pháo hoa, mũ tiệc¦Fireworks, party hat
Tết Đinh Mùi¦Tet 2027
Hoa đào, khăn đóng, lì xì¦Peach blossoms, turban, lucky money
Mùa xuân¦Spring
Đồng xanh, hoa cài tai¦Green fields, flower behind the ear
Mùa hè¦Summer
Biển xanh, kính râm¦Blue sea, sunglasses
Mùa thu¦Autumn
Hoàng hôn, mũ nồi¦Sunset, beret
Thổi hơi¦Blow air out
Cổ rung¦Throat hums
Đầu lưỡi đưa lên¦Tongue tip up
Kéo ngang như cười¦Lips wide, like a smile
Há miệng rộng¦Open wide
Chu môi ra trước¦Round your lips
Bật hơi ra¦Puff of air
Nối liền hai từ¦Two words join
Đọc lướt thật nhẹ¦Say it very lightly
mở lâu quá¦took too long to open
Đang tải bộ chấm giọng, một lần duy nhất: {}/{} MB¦Downloading the voice checker, one time only: {}/{} MB
Đang mở bộ chấm giọng…¦Opening the voice checker…
Máy không nghe thấy từ này. Nói chậm lại một nhịp{}¦The app didn't hear this word. Slow down a little{}
, giữ rõ âm cuối /{}/.¦, and keep the final sound /{}/ clear.
Thiếu âm cuối. Máy nghe thành “{}”. {}¦The final sound is missing. The app heard “{}”. {}
Máy nghe thành “{}”. Nghe lại giọng mẫu rồi thử lần nữa.¦The app heard “{}”. Listen to the model and try again.
Âm giống nhau, máy chỉ viết khác. Từ này không sao.¦Same sound, different spelling. This word is fine.
ở cuối từ¦at the end of the word
ở đầu từ¦at the start of the word
Máy nghe thành “{}”, khác khá nhiều. Nói từng âm tiết một.¦The app heard “{}”, quite different. Say it one syllable at a time.
Thiếu âm /{}/{}. Máy nghe thành “{}”.¦Missing sound /{}/{}. The app heard “{}”.
Thừa âm /{}/{}. Máy nghe thành “{}”.¦Extra sound /{}/{}. The app heard “{}”.
Âm /{}/{} nghe ra /{}/, nên máy nghe thành “{}”.¦Sound /{}/{} came out as /{}/, so the app heard “{}”.
Hai cách học mới: Nghe cho thấm (nghe thứ mình hiểu, cây lớn theo giờ nghe) và Đắm mình (mỗi ngày bốn việc nhỏ, thử thách 30 ngày, dán chữ khắp nhà)¦Two new ways to learn: Soak it in (listen to what you understand, and a tree grows with your hours) and Immersion (four small things a day, a 30-day challenge, words all over your home)
Mỗi nước một trang sâu hơn: lịch sử, một ngày sống, món ăn, chỗ đi chơi, 95 video mới; và sáu chuyện kể về Việt Nam bằng tiếng Anh dễ¦Each country has a deeper page: history, one day of life, food, places to go, 95 new videos. Plus six stories about Vietnam in easy English
Văn hoá đi sâu: chuyện của tiếng Anh từ thời Viking, Anh Anh khác Anh Mỹ chỗ nào, và tiếng Anh ở mười hai nơi trên bản đồ¦Culture goes deep: the story of English since the Vikings, British or American, and English in twelve places on the map
Sở thích: 31 điều để mê, hơn 900 video chia nhóm. Thêm V-pop, lịch sử, địa lý, chính trị, giá vàng, nhà đất, AI, huyền học, thể thao, xe…¦Interests: 31 things to love, over 900 videos in groups. New: V-pop, history, geography, politics, gold, property, AI, fortune-telling, sports, cars…
Phòng Âm nhạc: 84 bài hát thật, nghe hiểu, bắt từ, rồi hát theo như karaoke. Có ba bài app tự viết, chữ chạy đúng từng nốt.¦Music room: 84 real songs. Understand, catch the words, then sing along like karaoke. Three songs made for this app, with words on every note.
Mục mới: Văn hoá. Hiểu người Mỹ, Anh, Úc, Canada sống và nói chuyện thế nào, rồi nhận con dấu vào hộ chiếu¦New: Culture. See how people in the US, UK, Australia and Canada live and talk, then get stamps in your passport
Mục mới: Sở thích và Phỏng vấn. Mê K-pop, bóng đá hay cà phê thì học qua đúng điều đó¦New: Interests and Interviews. Love K-pop, football or coffee? Learn through it
Màn mở đầu mới: mỗi lần mở app là một nơi khác, một bản nhạc khác, kèm vài câu tiếng Anh. Sắp Tết nên có cảnh Tết¦New opening: a new place and new music every time, with a few English lines. Tet is coming, so there is a Tet scene
Khoá màn hình lúc xem phim: phim to hết cỡ, chung quanh là ánh màu của phim¦Lock the screen in movies: the picture fills the screen with its own colours around it
Màn bắt đầu mới có nhạc, thẻ học viên và hình nền của bạn¦New start screen with music, a student card and your own background
Phụ đề gọn từng cụm, tự chỉnh được cỡ chữ và chỗ đặt¦Subtitles in short pieces. You choose the size and place
Phòng phim: Giải thích câu, lặp ×3 ×5, Xoay ngang¦Movie room: explain a line, repeat ×3 ×5, landscape
Gạt ngang bằng một ngón để chuyển mục¦Swipe with one finger to change tabs
Shadowing tự thu giọng bạn, trên 50% mới qua câu¦Shadowing records you by itself, and 50% passes a line
Xem phim nền tối như rạp, chữ gọn ngay dưới hình¦Watch movies in the dark like a cinema, with neat words below the picture
Kho: câu cửa miệng, từ nối, mỗi câu một cảnh phim thật¦Phrase bank: everyday lines and linking words, each with a real movie scene
Kho cụm từ: thêm have, make, do, go, come, look, give, turn, put¦Phrase bank: added have, make, do, go, come, look, give, turn, put
Kho cụm từ: xem người thật nói take, get rồi dùng luôn¦Phrase bank: see real people say take and get, then use them
Bài nói có giọng đọc mới, lên xuống như người nói chuyện¦Daily talks have a new voice that rises and falls like a real person
Phụ đề hiện sớm hơn, bản dịch kỹ tự thay vào sau¦Subtitles show up sooner, and the careful translation replaces them later
Đủ 365 bài nói, mỗi ngày một bài: nói theo rồi tự đáp¦All 365 daily talks are here: speak along, then answer by yourself
iPhone nghe được giọng bạn ở mọi bài nói¦iPhone can hear you in every speaking lesson
Video YouTube: bấm một lần là chạy ngay¦YouTube videos: one tap and they play
Gõ một câu tiếng Anh, nghe người trong phim nói¦Type an English line and hear it in a film
46 cảnh phim mới, bấm là chạy, có phụ đề¦46 new movie scenes, one tap, with subtitles
Lộ trình 36 chủ đề, mỗi chủ đề đủ sáu phần¦The 36-topic path, six parts each
Phản xạ với phim: nghe là đáp, máy bấm giờ¦Quick replies with a movie: hear it, answer it, the app times you
13 kênh YouTube của bạn, có video mới nhất¦Your 13 YouTube channels, with the newest videos
Gọi cho Bara: nói thật, nghe giọng tự nhiên¦Call Bara: talk for real, hear a natural voice
Video Facebook, TikTok: chữ Anh + Việt, nghe lại từng câu¦Facebook and TikTok videos: English + Vietnamese words, line by line
Phim ảnh: 12 chủ đề, thêm nhiều cảnh mới¦Movies: 12 topics and many new scenes
Phụ đề Anh + Việt, nghe lại từng câu¦English + Vietnamese subtitles, line by line
Xem phim 3 lần như RM của BTS¦Watch a movie 3 times like RM of BTS
Mới¦New
Đã nói theo {} cảnh¦{} scenes shadowed
Giống lắm¦Very close
Khá giống¦Quite close
Được một nửa¦Halfway there
Còn khác nhiều¦Still quite different
Còn {} câu chưa qua¦{} lines not passed yet
Đạt {}%¦Scored {}%
Có người dẫn từng câu¦Someone leads you
Họ đọc rồi chừa chỗ cho bạn nói theo. Bắt đầu ở đây cho dễ.¦They read, then leave space for you. An easy place to start.
Hội thoại đời thường¦Everyday talk
Đi ăn, trả hàng, dọn nhà, đi chơi. Nói theo cả hai vai.¦Eating out, returning things, cleaning, going out. Play both parts.
Nối âm và nhịp¦Linking and rhythm
Luyện cho câu liền một hơi, lên xuống như người bản xứ.¦Make each sentence one breath, rising and falling like a native speaker.
Nói theo người nổi tiếng¦Speak along with famous people
Giọng thật, tốc độ thật. Để dành khi miệng đã quen.¦Real voices, real speed. Save it for when your mouth is ready.
{} cảnh{}¦{} scenes{}
Bắt đầu cảnh hôm nay¦Start today's scene
Cảnh hôm nay¦Today's scene
Cảnh {}, dài {} giây, {} câu. Chừng 7 phút.¦Scene {}, {} seconds, {} lines. About 7 minutes.
Phim người thật theo chủ đề¦Real people on film, by topic
36 chủ đề của năm, bắt đầu từ chủ đề đang học.¦36 topics for the year, starting with your current one.
Nói theo!¦Say it with me!
Người ta nói tới đâu, miệng bạn nói theo tới đó. Toàn người thật, có phim, có chữ Anh và chữ Việt.¦As they talk, your mouth follows. All real people, on film, with English and Vietnamese words.
Đã làm {} cảnh, trung bình đạt {}%.¦{} scenes done, {}% on average.
Shadowing với {} cảnh phim người thật{}.¦Shadowing with {} scenes of real people{}.
và {} video YouTube¦and {} YouTube videos
Xem thêm {} cảnh¦{} more scenes
Lồng tiếng¦Dub it
Nghe họ nói¦Listen
Chưa cần nói, nghe cho rõ đã.¦Don't speak yet, just listen well.
Nói chậm¦Say it slowly
Nói cùng họ, nhỏ và chậm¦Say it with them, softly and slowly
Nói thầm cũng được, vấp không sao.¦Whispering is fine. Stumbling is fine.
Nói thật¦Say it for real
Nói cùng họ, to như thật¦Say it with them, out loud
Chưa thu đâu, cứ bắt chước y hệt.¦Not recording yet. Copy them exactly.
Tới bạn¦Your turn
Tới bạn, nói luôn!¦Your turn, go!
Máy đang thu, nói xong tự dừng.¦Recording. It stops by itself when you finish.
Giống lắm!¦Very close!
Rõ rồi, qua câu!¦Clear, next line!
Qua câu này!¦Line passed!
Chưa tới {}%, nói lại nhé¦Not {}% yet, say it again
Shadowing cảnh {} trong {}: {} giây, {} câu.¦Shadowing scene {} of {}: {} seconds, {} lines.
Câu {}{}¦Line {}{}
, đã qua¦, passed
, chưa qua¦, not passed
Mở đầu:¦Opening:
chưa rõ¦not clear
Đúng chữ¦Right words
Nhịp, giọng¦Rhythm, tone
Bật ra sau¦Started after
Nói xong rồi¦I'm done
Tiếp tục¦Go on
{} phần trăm¦{} percent
Đang chấm¦Checking
Câu trong phim đây¦Here is the line from the film
So với câu bạn vừa nói.¦Compare it with yours.
Câu này khó thật¦This line is really hard
Nghe lại từ đầu cho quen tai, hoặc để lại sau cũng được.¦Listen again from the start, or leave it for later.
Bấm Cho phép để dùng micro¦Tap Allow to use the microphone
Tới lượt bạn là máy tự thu, không phải bấm nữa.¦On your turn it records by itself. No more tapping.
Đang chấm…¦Checking…
Chưa nghe thấy bạn¦Can't hear you yet
Nói to hơn, gần máy hơn, rồi bấm Tiếp tục.¦Speak louder, closer to the phone, then tap Go on.
Nghe lại một lần rồi nói luôn nhé.¦Listen once more, then say it.
Học tiếp từ câu {}¦Go on from line {}
Lần trước bạn dừng ở đây.¦You stopped here last time.
Đang dừng¦Paused
Bấm Tiếp tục là chạy lại từ câu này.¦Tap Go on to play this line again.
Bật ra luôn!¦Say it at once!
Micro đang tắt nên câu này không chấm.¦The microphone is off, so this line is not scored.
Đang nghe bạn…¦Listening to you…
Bật ra sau {}¦Started after {}
Nghe {} nói¦Listen to {}
Dứt lời là bạn nói ngay.¦Speak right after they stop.
Bạn nói trước¦You go first
Đọc nghĩa rồi bật ra tiếng Anh.¦Read the meaning, then say it in English.
Nói lại {} câu đó¦Say those {} lines again
Sang phản xạ¦Go to quick replies
Tập phản xạ¦Practise quick replies
Lồng tiếng luôn¦Dub it now
Tập lại {} câu đó¦Practise those {} lines again
Lồng tiếng cả cảnh¦Dub the whole scene
Xong cảnh này¦Finish this scene
Tôi không dùng micro¦I don't use a microphone
Để câu này lại sau¦Leave this line for later
Nghe lại rồi nói tiếp¦Play it, then go on
Nghe lại rồi nói lại¦Play it, then say it again
Máy mới nghe ra {} trong {} chữ{}.¦The app heard {} of {} words{}.
Chữ “{}”: {}¦The word “{}”: {}
Chữ “{}” chưa rõ. Bấm vào chữ đó để nghe riêng.¦The word “{}” isn't clear yet. Tap it to hear it alone.
Xem kỹ câu này¦Look closely at this line
Chữ¦Word
Người ta¦Them
Bấm vào một chữ để nghe hai giọng¦Tap a word to hear both voices
Nghe hai giọng liền nhau¦Hear both voices
Giọng của tôi¦My voice
Vào nói luôn¦Start speaking now
Bấm một lần, máy dẫn tới hết.¦One tap and it guides you to the end.
Xem cả cảnh cho hiểu chuyện, rồi mỗi câu đi bốn bước. Tới lượt bạn thì máy tự thu. Từ {}% là qua câu, chưa tới thì nghe lại rồi nói lại.¦Watch the whole scene first, then each line has four steps. On your turn it records by itself. {}% passes the line. If not, listen and say it again.
Chưa chấm được câu này. Xem lại mạng rồi bấm Tiếp tục.¦Could not check this line. Check your network, then tap Go on.
Còn {} câu chưa tới {}%¦{} lines are under {}%
Nói lại ngay lúc này là nhớ nhất.¦Say them again now, while they are fresh.
Qua hết {} câu{}¦All {} lines passed{}
Giờ tập phản xạ: máy giấu chữ Anh, người ta vừa dứt lời là bạn nói.¦Now quick replies: the English words are hidden, and you speak right after they stop.
, trung bình {}%¦, {}% on average
{}/{} câu tự bật ra¦{}/{} lines came out by themselves
Mở miệng sau {} giây.¦You started after {} seconds.
Còn {} câu chưa ra, tập lại một lần nữa nhé.¦{} lines didn't come out yet. Try them once more.
Giờ bạn vào vai luôn: phim im tiếng, bạn nói thay diễn viên.¦Now you play the part: the film goes silent and you speak for the actor.
Bạn nói¦You speak
Câu tiếp của bạn¦Your next line
{} câu, tính trung bình¦{} lines, average
Chưa nghe thấy giọng bạn¦Can't hear your voice yet
Nói to hơn, gần micro hơn một chút rồi lồng lại nhé.¦Speak louder, a little closer to the microphone, and dub it again.
Đã lồng tiếng xong¦Dubbing done
Xem phim với giọng của bạn¦Watch it with your voice
Lồng lại¦Dub it again
Đổi vai¦Change parts
Giờ bạn là diễn viên. Tới câu của bạn thì phim im tiếng, chữ chạy tới đâu bạn nói tới đó.¦You are the actor now. On your lines the film goes silent. Speak as the words run.
Đeo tai nghe thì bản thu sạch hơn.¦Headphones make the recording cleaner.
Bạn đóng vai nào?¦Which part do you want?
Cả cảnh¦The whole scene
Bắt đầu lồng tiếng¦Start dubbing
Chuẩn bị nhé…¦Get ready…
Đang ghép giọng bạn vào phim…¦Putting your voice into the film…
Xong một cảnh¦One scene done
Bật ra sau {} giây.¦Started after {} seconds.
Còn {} câu chưa tới {}%, nằm ở đầu danh sách.¦{} lines are under {}%. They are at the top of the list.
Miệng đã chạy theo người ta cả cảnh rồi.¦Your mouth kept up with the whole scene.
Chọn cảnh khác¦Choose another scene
{}, giọng {}. Nghe tới đâu nói theo tới đó.¦{}, {} accent. Say it as you hear it.
Nói đè:¦Speak over them:
nói cùng lúc với họ, kể cả khi chưa kịp chữ.¦talk at the same time, even before you catch every word.
Nói sau:¦Speak after them:
họ dừng thì bạn nhại lại cả câu, giống từng chỗ lên xuống giọng.¦when they stop, copy the whole line, every rise and fall.
Câu nào vấp thì bấm Lặp một đoạn, nói theo 5 lần.¦If a line is hard, tap Repeat a part and say it 5 times.
Mở video trên YouTube¦Open the video on YouTube
{} Nói theo xong thì quay lại đây bấm Xong.¦{} When you finish, come back and tap Done.
Chủ video này chỉ cho xem trên YouTube.¦The owner allows this video only on YouTube.
Ở đây chưa chạy được YouTube trong trang.¦YouTube can't play inside this page here.
Dừng thu¦Stop recording
Thu giọng tôi¦Record my voice
Nghe giọng tôi¦Hear my voice
Miệng đã chạy theo¦Your mouth kept up
Bạn đã nói theo {}.¦You spoke along for {}.
Mai nói theo lại video này một lần nữa là thấy trơn hơn hẳn.¦Do this video again tomorrow and it will feel much smoother.
Chọn video khác¦Choose another video
Nghe tiếp¦Keep listening
Nối âm, nuốt âm¦Linking and dropped sounds
pick it up nghe dính thành một từ¦pick it up sounds like one word
Nghe người ta nói thật, rồi chọn cụm từ nằm ở chỗ trống.¦Listen to real people, then choose the missing phrase.
Từ nhỏ đọc lướt¦Small weak words
and, to, of, can chỉ còn một hơi¦and, to, of, can become just a breath
Nghe người ta nói thật, rồi chọn từ nhỏ nằm ở chỗ trống.¦Listen to real people, then choose the missing small word.
Âm cuối đổi nghĩa¦Endings that change meaning
Để ý chút xíu âm ở cuối từ. Bạn nghe được từ nào?¦Notice the tiny sound at the end. Which word do you hear?
Âm gần giống nhau¦Sounds that are alike
Nghe cả câu, rồi chọn đúng từ người ta vừa nói.¦Hear the whole sentence, then choose the word they said.
Số, giờ, giá tiền¦Numbers, times, prices
fifteen hay fifty, 7 giờ hay 11 giờ¦fifteen or fifty, 7 o'clock or 11
Nghe câu, rồi gõ con số bạn nghe được.¦Hear the sentence, then type the number.
Xếp lại câu¦Build the sentence
nghe rồi bấm từng từ theo đúng thứ tự¦listen, then tap the words in order
Nghe câu, rồi bấm các từ theo đúng thứ tự. Có vài từ thừa.¦Hear the sentence, then tap the words in order. There are a few extra words.
Bắt ý nhanh¦Catch the idea
nghe một lần là hiểu ý cả câu¦hear it once, get the whole idea
Nghe rồi chọn đúng ý. Không cần nghe ra từng chữ.¦Listen, then choose the right idea. You don't need every word.
Âm cuối của {} dính sang {}{}, nên nghe liền thành một từ.¦The end of {} joins {}{}, so it sounds like one word.
, rồi {} dính sang {}¦, then {} joins {}
{} đứng giữa câu thì đọc lướt rất nhanh, gần như mất tiếng.¦In the middle of a sentence, {} is said so fast it almost disappears.
Có âm t hoặc d rất nhẹ ở cuối: chuyện đã xảy ra rồi.¦There is a very light t or d at the end: it already happened.
Có hơi xì ra ở cuối từ.¦There is a hiss at the end of the word.
Cuối từ không có hơi xì, cũng không có âm t, d.¦No hiss at the end, and no t or d.
{} câu, khoảng {} phút. {}¦{} questions, about {} minutes. {}
Các kỹ năng¦All skills
chỗ trống¦blank
Nghe lần hai là ra.¦You got it on the second listen.
Bạn gõ {}, đúng là¦You typed {}, the answer is
Bạn xếp:¦You built:
Bạn chọn¦You chose
, đúng là¦, the answer is
Nghe riêng chỗ đó¦Hear just that part
Con số¦Number
Gõ số bạn nghe được¦Type the number you hear
Chỉ cần gõ chữ số, ví dụ 6:45 gõ là 645.¦Digits only. For 6:45 type 645.
Bạn gõ {}, chưa đúng. Nghe lại rồi sửa nhé.¦You typed {}. Not yet. Listen again and fix it.
Bấm các từ ở dưới theo thứ tự bạn nghe được.¦Tap the words below in the order you hear them.
Gõ con số bạn nghe được đã.¦Type the number you hear first.
Đúng {}/{} câu¦{}/{} correct
Tai bạn bắt được chỗ này rồi.¦Your ear has this one now.
Đang quen dần. Câu nào sai sẽ quay lại buổi sau.¦Getting used to it. Missed ones come back next time.
Chỗ này khó với ai mới tập. Câu nào sai sẽ quay lại buổi sau.¦This is hard for beginners. Missed ones come back next time.
Lần trước đúng {}%, lần này {}%.¦Last time {}%, this time {}%.
Làm thêm một lượt¦One more round
Kỹ năng khác¦Another skill
Nghe lại mấy câu vừa sai¦Hear the ones you missed
Nghe trước rồi chọn nhé.¦Listen first, then choose.
Luyện tai từng kỹ năng¦Train one ear skill at a time
Nghe không ra thường chỉ vì vài chỗ nhỏ: âm dính nhau, từ đọc lướt, con số. Luyện riêng từng chỗ, mỗi buổi 8 câu, toàn người thật nói trong phim.¦Most of the time you miss small things: linked sounds, weak words, numbers. Train each one, 8 sentences a time, all real people on film.
Luyện: {}¦Practise: {}
đúng {}%¦{}% right
Nghe câu {}¦Hear line {}
Câu {}¦Line {}
Cảnh {}¦Scene {}
Hiểu ý trước¦Meaning first
Mắt đọc tiếng Việt, tai nghe tiếng Anh. Chưa cần nghe ra từng chữ.¦Read Vietnamese, hear English. No need to catch every word.
Nối tiếng với chữ¦Match sound to words
Giờ nhìn tiếng Anh và nghe lại. Để ý chỗ dính nhau, chỗ đọc lướt.¦Now look at the English and listen again. Notice linked and weak sounds.
Chỉ còn hình và tiếng¦Only picture and sound
Xem trọn cảnh mà không có chữ nào. Xong thì bấm vào câu nào chưa nghe ra.¦Watch the whole scene with no words. Then tap the lines you didn't hear.
Bình thường bạn nghe rồi mới đoán ý. Ở đây làm ngược lại: hiểu ý trước, nhìn chữ sau, cuối cùng chỉ xem và nghe. Khoảng 5 phút một cảnh.¦Usually you listen, then guess. Here it's the other way round: meaning first, then words, then only picture and sound. About 5 minutes a scene.
{}/{} câu¦{}/{} lines
{} Ba lượt: có tiếng Việt, có tiếng Anh, rồi không có chữ nào.¦{} Three rounds: with Vietnamese, with English, then with no words.
Xem tiếp¦Go on
Câu nào chưa nghe ra thì bấm vào để xem chữ. Nghe ra hết thì bấm Xong.¦Tap any line you didn't hear to see the words. If you heard them all, tap Done.
Lượt {}¦Round {}
Nghe ra {}/{} câu¦Heard {}/{} lines
Không cần chữ mà vẫn hiểu hết. Tai bạn đã nối được tiếng với ý.¦No words, and you still understood. Your ear now joins sound and meaning.
Câu chưa nghe ra thì nghe lặp vài hôm là bật ra.¦Loop the lines you missed for a few days and they will come.
Nghe lặp cảnh này¦Loop this scene
Chép chính tả cảnh này¦Dictation with this scene
Mấy câu cần nghe thêm¦Lines to hear more
Mấy lượt đầu: nhìn chữ, hiểu hết ý. Từ nào lạ thì bấm vào để xem nghĩa.¦First rounds: look at the words, get all the meaning. Tap new words to see it.
Chuyển sang Không chữ. Chỉ nhìn người ta nói, đoán ý qua nét mặt.¦Switch to No words. Watch their faces and guess.
Đứng dậy, vừa đi vừa nghe. Nghe tới đâu thì tay chân làm theo tới đó.¦Stand up and walk while you listen. Let your hands and feet follow the words.
Nói đè lên cùng họ, diễn cả vui buồn như bạn đang ở trong cảnh.¦Speak over them and act it out, happy or sad, like you are in the scene.
Một hai cảnh ngắn, nghe đi nghe lại cả tuần cho tới khi nó tự bật ra miệng. Cứ để chạy, khoá màn hình vẫn nghe được.¦One or two short scenes, all week, until they come out by themselves. Let it play. It works with the screen locked.
{} câu{}¦{} lines{}
, mỗi lượt {}¦, {} each round
Đủ {} lượt hôm nay. Muốn nghe tiếp thì cứ để chạy.¦{} rounds done today. Want more? Let it play.
/{} lượt hôm nay¦/{} rounds today
Số lượt từng ngày trong tuần¦Rounds for each day this week
{}/{} lượt¦{}/{} rounds
Đang tải tiếng…¦Loading the sound…
Nghe thuộc rồi thì nói ra¦Know it by heart? Now say it
Shadowing cảnh này¦Shadow this scene
Kể lại bằng lời của bạn¦Retell it in your own words
Mỗi ngày bao nhiêu lượt¦Rounds a day
Chia ra trong ngày cho nhẹ: sáng nghe, trưa nói theo, tối kể lại.¦Spread it out: listen in the morning, speak along at noon, retell at night.
Đổi cảnh khác¦Another scene
Việt¦Viet
Không chữ¦No words
Thường¦Normal
Dùng cảnh này cho cả tuần¦Use this scene all week
{} lượt¦{} rounds
Chưa tải được đoạn này. Xem lại mạng rồi bấm lần nữa.¦This part didn't load. Check your network and tap again.
Bấm Nghe lặp lần nữa để bắt đầu.¦Tap Loop again to start.
Tuần này nghe cảnh này nhé.¦This is your scene for the week.
Nghe lặp, Fluentia¦Loop listening, Fluentia
Hôm nay đủ {} lượt¦{} rounds done today
Không thấy video này trong máy nữa. Chọn lại video nhé.¦This video is not on this device any more. Choose it again.
Video này không có tiếng, hoặc máy không đọc được phần tiếng.¦This video has no sound, or the device can't read it.
Khoá này chưa đúng dạng. Chép lại cả khoá rồi dán vào ô trên.¦The key doesn't look right. Copy the whole key and paste it above.
Google không nhận khoá này. Có thể chép thiếu, hoặc khoá đã bị xoá.¦Google didn't accept this key. Part of it may be missing, or it was deleted.
Khoá này chưa được dùng Gemini. Tạo khoá mới trong Google AI Studio rồi dán lại.¦This key can't use Gemini yet. Make a new one in Google AI Studio and paste it.
Google chưa mở Gemini ở nơi bạn đang nối mạng. Nếu đang bật VPN thì tắt đi rồi thử lại.¦Google hasn't opened Gemini where you are. If you use a VPN, turn it off and try again.
Google đang nhận quá nhiều yêu cầu. Đợi một phút rồi thử lại.¦Google is getting too many requests. Wait a minute, then try again.
Hết lượt miễn phí của Google rồi, {} lại có. Giờ xem tạm bằng chữ của YouTube.¦Google's free turns are used up. More {}. For now, watch with YouTube's own words.
Khoá này không có bản Gemini nào dùng được. Bấm Kiểm tra lại trong Cài đặt.¦This key has no Gemini model that works. Tap Check again in Settings.
Máy chủ của Google đang quá tải. Lát nữa thử lại.¦Google's server is too busy. Try again soon.
Google không mở được video này. Xem tạm bằng chữ của YouTube.¦Google can't open this video. Use YouTube's own words for now.
Google không chép lời video này. Xem tạm bằng chữ của YouTube.¦Google won't write out this video. Use YouTube's own words for now.
Mất mạng giữa chừng. Có mạng lại thì app làm tiếp.¦The network dropped. The app goes on when you are back online.
Chưa làm được phụ đề. {}¦The subtitles are not ready. {}
Google báo: {}¦Google says: {}
Đang xem bản dịch nhanh.¦You are seeing the quick translation.
Bản dịch kỹ đang viết{}, câu nào xong thì tự thay vào.¦The careful translation is coming{}. Finished lines replace the quick ones.
Google bảo đợi một chút…¦Google asks us to wait a moment…
Cứ xem trước, chữ tự hiện.¦Start watching, the words will show up.
{} Phần đã dịch vẫn xem được.¦{} What is already translated still works.
Dán khoá khác¦Paste another key
Phụ đề do Gemini làm, có thể sai vài chỗ.¦Subtitles by Gemini, so there may be small mistakes.
Video này không có lời nói.¦No one speaks in this video.
Làm phụ đề Anh + Việt¦Make English + Vietnamese subtitles
App gửi phần tiếng của video này tới Google để chép lời và dịch. Bản miễn phí cho phép Google dùng lại nội dung gửi lên, nên đừng gửi video riêng tư.¦The app sends this video's sound to Google to write it out and translate it. The free plan lets Google reuse it, so don't send private videos.
Bật phụ đề Anh + Việt¦Turn on English + Vietnamese subtitles
Miễn phí, bật một lần cho mọi video. {}¦Free. Turn it on once for every video. {}
Giờ xem tạm từng thứ tiếng: chữ Anh do kênh tự gõ nên đúng, chữ Việt là bản YouTube dịch.¦For now you see one language at a time: the English was typed by the channel, so it's right. The Vietnamese is YouTube's translation.
Giờ xem tạm chữ của YouTube, do máy nghe nên hay sai.¦For now you see YouTube's own words. A machine made them, so they are often wrong.
Khoá chỉ nằm trong máy này và chỉ gửi tới Google. Đừng gửi khoá cho ai.¦The key stays on this device and goes only to Google. Never share it.
Video YouTube nào trong app cũng có phụ đề Anh và Việt, video bạn chọn từ máy cũng vậy.¦Every YouTube video in the app gets English and Vietnamese subtitles, and so do videos from your device.
Đã có phụ đề cho {} video, cất trên máy này.¦{} videos have subtitles, saved on this device.
Bản dịch nhanh hiện trước, bản dịch kỹ thay vào sau. Làm xong thì cất trên máy này, lần sau hiện ngay.¦The quick translation shows first, the careful one replaces it. Then it's saved here and opens at once next time.
{}Miễn phí, không cần thẻ ngân hàng. Làm ba bước này một lần thôi:¦{}Free, no bank card. Do these three steps once:
Lấy khoá miễn phí¦Get a free key
, đăng nhập Google.¦, sign in to Google.
(Tạo khoá API), rồi bấm¦, then tap
Quay lại đây, bấm¦Come back here, tap
Dán khoá¦Paste key
Hoặc tự dán vào đây¦Or paste it here yourself
Khoá Gemini¦Gemini key
Google Gemini nghe video, chép lời tiếng Anh từng câu rồi dịch sang tiếng Việt.¦Google Gemini listens to the video, writes out each English line and translates it into Vietnamese.
Xong. Từ giờ video nào cũng có phụ đề Anh và Việt.¦Done. Every video now has English and Vietnamese subtitles.
Google đã nhận khoá.¦Google accepted the key.
Đã bật phụ đề Anh + Việt.¦English + Vietnamese subtitles are on.
Chạm giữ vào ô bên dưới rồi chọn Dán.¦Hold the box below, then choose Paste.
Đã xoá khoá khỏi máy này. Phụ đề đã làm vẫn còn.¦Key deleted from this device. Your finished subtitles are still here.
Phụ đề Anh và Việt¦English and Vietnamese subtitles
Nói theo câu này¦Say this line
Cần khoá Gemini miễn phí để giải thích câu này. Dán một lần là dùng được mãi.¦You need a free Gemini key to explain this line. Paste it once and it works for good.
Google không giải thích câu này. Bấm vào từng từ trên dòng chữ để xem nghĩa nhé.¦Google can't explain this line. Tap each word to see its meaning.
Chưa hỏi được. Bấm Thử lại.¦Could not ask. Tap Try again.
Giải thích¦Explain
Nghe lại câu này¦Hear this line again
Sắc thái:¦Tone:
Máy giải thích, có thể sai vài chỗ.¦Explained by AI, so there may be small mistakes.
Đang xem câu này…¦Reading this line…
Khoá Gemini miễn phí¦Free Gemini key
Giải thích câu này¦Explain this line
Mọi video YouTube trong app có chữ Anh to, chữ Việt nhỏ ở dưới, khớp từng câu. Bấm vào từ nào là xem nghĩa từ đó.¦Every YouTube video in the app has big English words with small Vietnamese below, line by line. Tap a word to see what it means.
Mở một cảnh phim¦Open a movie scene
khoảng {} giờ {}¦at about {}:00 {}
ngày mai¦tomorrow
Hết lượt miễn phí của Google rồi, {} lại có. Trong lúc chờ, bạn vào Shadowing nói theo phim nhé.¦Google's free turns are used up. More {}. While you wait, try Shadowing with a film.
Google đang nhận nhiều yêu cầu quá. Đợi khoảng một phút rồi bấm Thử lại.¦Google has too many requests. Wait about a minute, then tap Try again.
Máy chủ của Google đang bận. Bấm thử lại sau một lát.¦Google's server is busy. Try again in a moment.
Google không trả lời câu này. Bạn thử nói cách khác nhé.¦Google didn't answer this one. Try saying it another way.
Mất mạng. Có mạng lại thì bấm Thử lại.¦No network. When you are back online, tap Try again.
Google không nhận khoá này nữa. Vào Cài đặt, mục Phụ đề, dán lại khoá.¦Google no longer accepts this key. Go to Settings, Subtitles, and paste it again.
Chưa làm được phụ đề.¦The subtitles are not ready.
Chưa hỏi được Bara.¦Could not ask Bara.
Bara trả lời bằng¦Bara answers with
bản miễn phí, dùng chung một khoá với phần phụ đề.¦the free plan, using the same key as the subtitles.
App gửi cho Google câu bạn nói, bài bạn viết, câu bạn hỏi, kèm trình độ, lỗi hay mắc và điều Bara ghi nhớ về bạn. {}¦The app sends Google what you say, write and ask, plus your level, your common mistakes and what Bara remembers about you. {}
Bản miễn phí cho phép Google đọc và dùng lại nội dung đó, nên¦The free plan lets Google read and reuse it, so
Bara nghe thẳng giọng bạn và đáp ngay bằng giọng tự nhiên, chỉ chỗ sai và chữa bài viết. Không mất tiền.¦Bara hears your real voice, answers at once in a natural voice, points out mistakes and corrects your writing. Free.
Bara nghe câu bạn nói, trả lời đúng câu đó, chỉ chỗ sai và chữa bài viết. Không mất tiền.¦Bara hears what you say, answers it, points out mistakes and corrects your writing. Free.
Lúc gọi và lúc làm bài nói thì gửi cả¦In calls and speaking lessons it also sends
tiếng nói của bạn¦your voice
, nói xong là thôi.¦, only while you speak.
Đồng ý, bật luôn¦Agree and turn on
Tắt lúc nào cũng được trong Cài đặt.¦You can turn it off any time in Settings.
Cần một khoá Gemini¦You need a Gemini key
Bara sẵn sàng nói chuyện rồi.¦Bara is ready to talk.
Bật Bara miễn phí¦Turn on Bara for free
Video ngày {}¦Video from {}
Tệp này không phải video.¦This file is not a video.
Video này nặng {} MB, quá sức của app. Cắt lấy đoạn bạn cần rồi chọn lại nhé.¦This video is {} MB, too big for the app. Cut the part you need and choose it again.
Đang cất video vào app…¦Saving the video in the app…
Máy này không phát được tệp đó. Chọn video khác nhé.¦This device can't play that file. Choose another video.
Đã có trong app. Video chỉ nằm trên máy này.¦It's in the app now. The video stays on this device only.
Bộ nhớ máy đang đầy nên video chỉ dùng được trong lần mở app này.¦Your storage is full, so the video works only until you close the app.
Chọn video trong máy¦Choose a video on this device
Đường dẫn video¦Video link
Dán link YouTube, TikTok, Facebook¦Paste a YouTube, TikTok or Facebook link
Dành cho video TikTok, Facebook bạn đã lưu về máy hoặc quay màn hình.¦For TikTok or Facebook videos you saved or screen-recorded.
Chọn video trong điện thoại¦Choose a video on my phone
Đường dẫn này chưa đúng. Mở video, bấm Chia sẻ rồi chọn Sao chép liên kết.¦This link isn't right. Open the video, tap Share, then Copy link.
Chạm giữ vào ô rồi chọn Dán nhé.¦Hold the box, then choose Paste.
Chọn lại video¦Choose the video again
Muốn có chữ Anh, chữ Việt và nghe lại từng câu?¦Want English and Vietnamese words, line by line?
Không mở được video này trong máy. Có thể máy đã dọn bộ nhớ của app.¦Can't open this video on this device. The phone may have cleared the app's storage.
Video này không nằm trên máy bạn đang dùng. Chọn lại video đó ở đây là học tiếp được.¦This video isn't on the device you are using. Choose it here again to keep learning.
{} không cho app khác lấy tiếng từ đường dẫn, nên bạn mang video vào app bằng hai bước:¦{} doesn't let other apps take sound from a link, so bring the video in with two steps:
Chọn video vừa lưu¦Choose the video you saved
bằng nút dưới đây.¦with the button below.
Trang này¦This page
Lưu video về máy.¦Save the video to your phone.
Mở video trong TikTok, bấm¦Open the video in TikTok, tap
Lưu video¦Save video
. Không có nút đó thì quay màn hình.¦. No such button? Record your screen.
Quay màn hình đoạn bạn cần.¦Record the part you need.
Trên iPhone: vuốt từ góc trên bên phải xuống, bấm nút tròn¦On iPhone: swipe down from the top right, tap the round button
Ghi màn hình¦Screen Recording
, rồi mở video cho chạy. Xong thì bấm nút đỏ ở trên cùng để dừng, video tự vào Ảnh.¦, then play the video. Tap the red button at the top to stop. The video goes to Photos.
Chưa thấy nút Ghi màn hình? Ngay ở chỗ vừa vuốt xuống, bấm dấu + ở góc trên bên trái, chọn Thêm điều khiển rồi chọn Ghi màn hình. iPhone đời cũ thì thêm trong Cài đặt, mục Trung tâm điều khiển.¦No Screen Recording button? In the same place, tap + at the top left, Add a Control, then Screen Recording. On older iPhones, add it in Settings, Control Center.
Hoặc tìm đoạn đó trên YouTube¦Or find that clip on YouTube
Clip nổi tiếng thường có trên YouTube. Chép link rồi dán vào app là có phụ đề luôn, khỏi lưu.¦Famous clips are often on YouTube. Copy the link, paste it here and you get subtitles, no saving needed.
Video nói về gì¦What is the video about?
Ví dụ: Ronaldo speech Dubai¦For example: Ronaldo speech Dubai
Đặt tên cho video¦Name the video
Tên video¦Video name
Lưu tên¦Save name
Xoá video này khỏi app?¦Remove this video from the app?
Video gốc trong Ảnh của điện thoại vẫn còn. Phụ đề đã làm cho video này cũng mất theo.¦The original stays in your Photos. The subtitles made for it will be gone.
Xoá khỏi app¦Remove from the app
Để lại¦Keep it
Đã xoá khỏi app.¦Removed from the app.
Ronaldo kêu gọi ngừng chiến tranh khi lên nhận giải ở Dubai, tối 28/12/2026.¦Ronaldo calls for an end to war while receiving an award in Dubai, evening of 28/12/2026.
Phần Ronaldo nhận giải The Greatest, do ban tổ chức đăng.¦Ronaldo receives The Greatest award, posted by the organisers.
Đoạn nào hay trên YouTube, TikTok, Facebook thì mang vào đây: chữ Anh, chữ Việt, nghe lại từng câu tới khi hiểu.¦Found something good on YouTube, TikTok or Facebook? Bring it here: English words, Vietnamese words, line by line until you understand.
Ronaldo nhận giải ở Dubai¦Ronaldo gets an award in Dubai
Cách lưu video TikTok, Facebook về máy¦How to save TikTok and Facebook videos
mở video, bấm Chia sẻ, chọn Lưu video.¦open the video, tap Share, choose Save video.
Facebook, hoặc video TikTok không cho lưu:¦Facebook, or TikTok videos you can't save:
quay màn hình. Trên iPhone, vuốt từ góc trên bên phải xuống, bấm nút tròn Ghi màn hình, mở video cho chạy, xong thì bấm nút đỏ ở trên cùng để dừng.¦record your screen. On iPhone, swipe down from the top right, tap the round Screen Recording button, play the video, then tap the red button at the top to stop.
Quay lại đây, bấm Chọn video trong máy.¦Come back here and tap Choose a video on this device.
Video chọn từ máy chỉ nằm trên máy này, không lên mạng.¦Videos from your device stay on this device, never online.
Đã mang vào¦Brought in
Sáu người bạn thân ở New York. RM của BTS kể anh tự học tiếng Anh bằng phim này.¦Six close friends in New York. RM of BTS says he learned English from this show.
Ted kể cho hai con nghe chuyện mình gặp mẹ của chúng, cùng bốn người bạn ở New York.¦Ted tells his two children how he met their mother, with four friends in New York.
Sophie kể cho con trai nghe chuyện mình gặp bố của con. Phim nối tiếp How I Met Your Mother.¦Sophie tells her son how she met his father. It follows How I Met Your Mother.
Hai anh chàng rất giỏi vật lý và cô hàng xóm Penny. Penny nói dễ nghe nhất.¦Two men who are great at physics and Penny next door. Penny is the easiest to understand.
Sheldon hồi còn bé, sống cùng gia đình ở Texas.¦Sheldon as a child, living with his family in Texas.
Ba người trong phòng máy tính dưới tầng hầm. Giọng Anh, nói rõ, rất vui.¦Three people in the computer room downstairs. British, clear and very funny.
Bản gốc của Anh: chuyện công sở ở một công ty bán giấy.¦The British original: office life at a paper company.
Ba gia đình họ hàng với nhau, nói toàn chuyện trong nhà.¦Three related families, talking about home life.
Cậu bé Chris lớn lên ở Brooklyn, nhà đông và bố rất tiết kiệm.¦Young Chris grows up in Brooklyn with a big family and a dad who hates spending.
Chú gấu lịch sự nhất London. Giọng Anh rõ, nói chậm.¦London's most polite bear. Clear British voices, slow speech.
Trường phép thuật Hogwarts. Giọng Anh, nhiều câu đối thoại ngắn.¦Hogwarts, the school of magic. British voices, lots of short talk.
Gia đình cún ở Úc, chơi cùng nhau mỗi ngày. Câu ngắn, đời thường.¦A family of Australian dogs who play every day. Short, everyday lines.
Hai anh em ở nước Anh. Giọng trẻ con, câu ngắn, hợp khi mới bắt đầu.¦Two siblings in England. Children's voices, short lines, good for beginners.
{}Phụ đề Anh + Việt đang bật cho mọi {}.¦{}English + Vietnamese subtitles are on for all {}.
Bật chữ Anh + Việt cho mọi {}¦Turn on English + Vietnamese words for all {}
Đã xem {} cảnh¦{} scenes watched
{} cảnh ngắn của {} bộ phim, mỗi cảnh vài phút.{} {}¦{} short scenes from {} movies and shows, a few minutes each.{} {}
Chọn theo chủ đề¦Choose by topic
Muốn xem cả phim¦Want the whole film?
Bạn đã xem {}.¦You watched {}.
Tháng này: {}¦This month: {}
Chọn theo phim¦Choose by movie
Theo một phim lâu dài thì quen giọng nhân vật, nghe nhanh lên thấy rõ.¦Stay with one show and you get used to the voices. Your ear improves fast.
{} cảnh phim. {}¦{} movie scenes. {}
Chủ đề khác¦Other topics
Dễ nghe, xem trước¦Easy to hear, start here
Nói nhanh như ngoài đời¦Fast, like real life
{}{} cảnh ngắn trên YouTube.¦{}{} short scenes on YouTube.
Tất cả phim¦All movies
Đây là những đoạn chính hãng đăng công khai. Muốn xem cả tập thì mở phim ở nơi bạn hay xem, rồi học cũng đúng ba bước này.¦These clips were posted by the studios. To watch full episodes, open them where you usually watch and use the same three steps.
{} bộ phim, {} cảnh.¦{} movies and shows, {} scenes.
Tìm phim¦Find a movie
Tìm tên phim hoặc tên cảnh¦Search a movie or scene name
Phim bộ¦Series
Hoạt hình và thiếu nhi¦Cartoons and family
Phim lẻ¦Films
{} cảnh.¦{} scenes.
Chưa có cảnh nào như vậy. Bạn thử tên phim bằng tiếng Anh, hoặc dán link YouTube ở mục Khám phá.¦No scene like that yet. Try the English movie title, or paste a YouTube link in Discover.
, đã xem {}¦, {} watched
{} kênh YouTube bạn hay xem, {} video đã chọn sẵn.{} Vào kênh nào cũng có video mới nhất ở trên đầu.¦{} YouTube channels you watch, {} videos picked for you.{} The newest video is always at the top of each channel.
Nói chậm, câu ngắn, hợp khi mới bắt đầu.¦Slow speech, short sentences, good for beginners.
{} Giọng {}.¦{} {} accent.
Kênh khác¦Other channels
Mới nhất trên kênh¦Newest on this channel
Mở kênh trên YouTube¦Open the channel on YouTube
{} video chọn sẵn cho bạn¦{} videos picked for you
Học kỹ video này¦Study this video closely
Video kế tiếp¦Next video
{}Mở kênh trên YouTube¦{}Open the channel on YouTube
{}Video trước¦{}Previous video
Đang hỏi YouTube xem kênh có gì mới…¦Asking YouTube what's new…
Video mới nhất của {}¦Newest from {}
{} câu¦{} lines
Đang luyện {} câu¦Practising {} lines
Nghe là đáp, máy bấm giờ¦Hear it, answer it, the app times you
{} câu tự bật ra¦{} lines come out by themselves
Bắt đầu buổi hôm nay¦Start today's round
Buổi hôm nay¦Today's round
{} câu, chừng 6 phút¦{} lines, about 6 minutes
{} câu trong phim người thật, bắt đầu từ chủ đề đang học.¦{} lines from real films, starting with your current topic.
Bật ra nè!¦Say it now!
Người trong phim nói thì bạn đáp ngay. Thấy câu tiếng Việt thì bật ra tiếng Anh, không kịp dịch trong đầu.¦When someone in the film speaks, answer at once. When you see Vietnamese, say it in English before you can translate.
{} câu tới lúc ôn, {} câu mới.¦{} lines to review, {} new.
Toàn câu ngắn, người ta nói hằng ngày.¦All short lines people say every day.
Tự bật ra¦By itself
Đang luyện¦Practising
Câu nào bạn nói đúng và nhanh trong ba ngày khác nhau thì tính là tự bật ra.¦A line counts as “by itself” when you say it right and fast on three different days.
Mở miệng sau¦Started after
Câu tự bật ra theo tháng¦Lines by month
Phản xạ: {}¦Quick replies: {}
{} câu trong phim người thật. Câu ngắn cũng được, miễn là nói ngay.¦{} lines from real films. Short answers are fine, just be quick.
Nhanh¦Fast
Gần đúng rồi¦Almost right
Đúng, còn hơi chậm¦Right, a little slow
Chưa đúng câu¦Not quite right
Bạn nói:¦You said:
Nói câu này bằng tiếng Anh¦Say this in English
Gợi ý: {}¦Hint: {}
Nghe họ nói…¦Listen to them…
Tới bạn, đáp lại đi¦Your turn, answer them
Bấm rồi nói ngay¦Tap and speak at once
Đang nghe bạn nói¦Listening to you
Bật ra ngay¦Say it now
{}Xem lại đoạn này¦{}Watch this part again
Máy nghe nhầm, tôi nói đúng¦It heard wrong, I was right
Chưa tải được đoạn phim. Xem lại mạng rồi bấm Nghe lại.¦The clip didn't load. Check your network, then tap Play again.
Chưa tải được đoạn phim. Xem lại mạng nhé.¦The clip didn't load. Check your network.
{}/{} câu bật ra nhanh¦{}/{} lines came out fast
Trung bình {} giây, nhanh nhất {} giây.¦{} seconds on average, fastest {} seconds.
Trong đó {} câu đã thành tự bật ra.¦{} of them now come out by themselves.
Câu nào chưa ra, mai thầy hỏi lại.¦Lines that didn't come will be back tomorrow.
Chọn chủ đề khác¦Choose another topic
chưa ra¦not yet
Nhờ thầy chữa {} câu bạn tự đáp¦Ask for corrections on {} answers of yours
phản xạ¦quick replies
Họ nói, phim dừng lại:¦They speak, the film stops:
bạn đáp ngay. Nói khác phim cũng được.¦answer at once. It can be different from the film.
Hiện câu tiếng Việt:¦A Vietnamese line shows up:
bạn bật ra tiếng Anh trước khi kịp dịch.¦say it in English before you can translate.
Bắt đầu {} câu¦Start {} lines
Bí thì nói câu chữa cháy:¦Stuck? Use a rescue line:
hoặc¦or
Ngày {}¦Day {}
Từ {} đến {} tháng {}¦{} to {}, month {}
Bài nói từng ngày¦Daily talks
Mỗi ngày năm câu hỏi: nói theo, rồi tự đáp¦Five questions a day: speak along, then answer
Nghe rồi chép¦Listen and write
Xem một cảnh ngắn, nghe từng câu, gõ lại¦Watch a short scene, hear each line, type it
Nói theo người trong phim, giống cả nhịp¦Speak along with the film, same rhythm
{} câu đã tự bật ra¦{} lines come out by themselves
Nghe là đáp, thấy là bật ra¦Hear it, answer it
câu¦lines
Nói ba lượt¦Three-round talk
Cùng một ý, nói 60 giây, 45 giây, 30 giây¦Same idea in 60, 45, then 30 seconds
lần¦times
Nói chuyện thật về chủ đề này với {}¦Really talk about this topic with {}
cuộc¦chats
Đã làm {} phần trăm¦{} percent done
Đang học¦Now learning
Đã làm {}%¦{}% done
{} cảnh, {} câu¦{} scenes, {} lines
Khởi động¦Warm-up
Chủ đề {} trong 36¦Topic {} of 36
Hôm nay: {}¦Today: {}
Mở chủ đề {}¦Open topic {}
Đang học, chủ đề {} trong 36¦Now learning, topic {} of 36
Lộ trình của bạn¦Your path
Đi thôi~¦Let's go~
36 chủ đề cho cả năm 2027, mỗi tháng ba chủ đề. Mỗi chủ đề đều nghe, nói theo, đáp lại, rồi tự nói.¦36 topics for all of 2027, three a month. In each one you listen, speak along, answer, then talk by yourself.
Hôm nay nói về:¦Talk about today:
Bạn đã xong {} chủ đề.¦You finished {} topics.
Học tiếp, đã làm {}%¦Continue, {}% done
Vào chủ đề¦Open topic
Tháng {}{}¦Month {}{}
, đang học¦, now learning
. Chủ đề {} trong 36, {}.¦. Topic {} of 36, {}.
Luyện nói bài này¦Practise this talk
Nói thêm trong tháng này¦Talk more this month
Cụm từ hay dùng¦Useful phrases
Chủ đề kế tiếp: {}¦Next topic: {}
Đã đủ sáu phần¦All six parts done
Sáu phần của chủ đề này¦Six parts of this topic
Mỗi ngày năm câu hỏi, câu trả lời mẫu và sáu từ mới. Bấm Luyện nói để nghe câu mẫu, nói theo, rồi tự đáp.¦Five questions a day, with model answers and six new words. Tap Practise to hear the model, speak along, then answer by yourself.
{} cảnh ngắn có chủ đề này.¦{} short scenes on this topic.
Video để nghe thêm¦More videos to hear
YouTube, chạy ngay trong app.¦YouTube, plays right in the app.
Cảnh phim hay¦Good movie scenes
ôn hôm nay¦review today
ôn ngày mai¦review tomorrow
ôn ngày {}¦review on {}
Hay đi cùng¦Often goes with
Mở sổ từ¦Open word book
Bỏ khỏi sổ¦Remove from my book
Đã có trong sổ từ¦Already in your word book
Đã lưu “{}”¦Saved “{}”
Thầy đang ghi nghĩa trong câu này và cụm hay đi cùng…¦Your teacher is adding the meaning here and words it goes with…
Từ này chưa có nghĩa sẵn. Bạn ghi vào đây:¦No ready meaning for this word. Write it here:
Nghĩa tiếng Việt¦Vietnamese meaning
Lưu {}vào sổ từ¦Save {}to word book
Chỉ lưu từ “{}”¦Save only “{}”
chỗ trống, bắt đầu bằng {}¦blank, starts with {}
ôn {} lần¦reviewed {} times
dùng {} lần khi trò chuyện¦used {} times in chats
Sửa¦Edit
{}Nghe cả câu¦{}Hear the whole sentence
Thầy đang ghi thêm…¦Your teacher is adding more…
Nhờ thầy ghi thêm cụm hay đi cùng¦Ask for words it goes with
Lấy từ: {}.¦From: {}.
Bấm lần nữa để bỏ hẳn¦Tap again to remove it
Trong sổ¦In my book
Đến hạn hôm nay¦To review today
Đã nhớ chắc¦Well remembered
Dùng khi trò chuyện¦Used in chats
Ôn 12 trong {} thẻ đến hạn¦Review 12 of {} cards
Ôn thử các từ mới¦Try your new words
Trò chuyện để dùng từ trong sổ¦Chat with words from your book
Tất cả: {}¦All: {}
Đến hạn: {}¦To review: {}
Tìm trong sổ¦Search my book
Tìm trong sổ, tiếng Anh hoặc tiếng Việt¦Search my book, English or Vietnamese
Thầy đang ghi…¦Your teacher is adding…
Nhờ thầy ghi thêm cho {} từ¦Ask for more on {} words
chưa có nghĩa¦no meaning yet
nhớ chắc¦well remembered
Xem thêm {} từ¦{} more words
Không có từ nào ở mục này.¦No words here.
Chưa tìm ra trong bảng nghĩa có sẵn.¦Not found in the meaning list.
Thử một chữ ngắn hơn.¦Try a shorter word.
Thầy đang tìm cách nói tự nhiên nhất…¦Finding the most natural way to say it…
Hỏi thầy cách nói “{}”¦Ask your teacher how to say “{}”
Thầy đang chọn cụm hợp với bạn…¦Your teacher is choosing phrases for you…
Lưu tất cả¦Save all
Thêm từ¦Add a word
Từ tiếng Anh hoặc tiếng Việt¦English or Vietnamese word
Gõ tiếng Anh hoặc tiếng Việt¦Type in English or Vietnamese
Nhanh nhất là lúc đang học: bấm vào từ trong câu, rồi bấm Lưu. Từ vào sổ kèm cả câu đó.¦The fastest way is during a lesson: tap a word in the sentence, then tap Save. It goes in with its whole sentence.
Cụm nên học tháng này¦Phrases for this month
{}. Học cả cụm thì nói ra được ngay, không phải ghép từng chữ.¦{}. Learn whole phrases and they come out ready, no building word by word.
Lưu cả {} cụm¦Save all {} phrases
Nhờ thầy chọn từ cho bạn¦Let your teacher choose words for you
Bạn sắp nói về chuyện gì? Thầy chọn 6 cụm cần nhất.¦What will you talk about soon? Your teacher picks the 6 phrases you need most.
Chuyện bạn muốn nói¦What you want to talk about
Ví dụ: đi khám răng¦For example: going to the dentist
Nhờ thầy chọn¦Ask your teacher
Phần này cần thầy AI.¦This part needs the AI teacher.
Bật Claude¦Turn on Claude
Nhớ nha~¦Remember~
Bấm vào một từ để xem cụm hay đi cùng, nghe lại hoặc sửa nghĩa.¦Tap a word to see what it goes with, hear it again or edit its meaning.
Gặp từ mới thì bấm vào từ đó rồi bấm Lưu. Thầy giữ cả câu, hỏi lại đúng lúc bạn sắp quên, và gợi để bạn dùng lại khi trò chuyện.¦When you meet a new word, tap it, then tap Save. Your teacher keeps the whole sentence, asks you again just before you forget, and helps you use it in chats.
Gõ chuyện bạn muốn nói, tiếng Việt cũng được.¦Type what you want to talk about. Vietnamese is fine.
Gõ một từ, tiếng Anh hoặc tiếng Việt.¦Type a word in English or Vietnamese.
Ngày nào cũng gặp¦You meet it every day
Tuần nào cũng gặp¦You meet it every week
Thỉnh thoảng gặp¦You meet it sometimes
Mẫu câu tháng {}: {}¦Month {} patterns: {}
Cấp {}: {}¦Level {}: {}
Đừng nói “{}”: {}.¦Don't say “{}”: {}.
đó là dịch từng chữ từ tiếng Việt¦that is word-for-word Vietnamese
Đã học {}/{} cụm, còn {} cụm mới¦{}/{} phrases learned, {} new ones left
{} cụm hay dùng, xem người thật nói rồi dùng luôn¦{} common phrases. Watch real people say them, then use them
Đã học {}/{} cụm¦{}/{} phrases learned
Xem phim rồi dùng được ngay¦Watch it, then use it
{} Trong sổ¦{} In my book
Luyện¦Practise
Xem¦Watch
Dùng luôn¦Use it now
Cụm từ hôm nay¦Today's phrases
Ôn lại những thẻ đến hạn hôm nay.¦Review the cards for today.
Kho đã học hết¦You finished the bank
Từ giờ chỉ cần ôn lại đúng hẹn.¦From now on, just review on time.
Bạn đã học hết cụm ở đây. Các cụm này tự quay lại trong phần ôn.¦You learned every phrase here. They will come back in your reviews.
Mở kho cụm từ¦Open the phrase bank
Ôn cũ, thẻ {} trong {}¦Review, card {} of {}
Nghe câu hỏi, bật ngay cụm vừa học. {}¦Hear a question, answer with a phrase you just learned. {}
Hỏi lại câu chưa ra.¦Asking again the ones you missed.
Câu {} trong {}.¦Question {} of {}.
Nghe cụm này¦Hear this phrase
Xem chậm¦Watch slowly
Xem lại¦Watch again
Xem cảnh¦Watch the scene
Nói bằng tiếng Anh¦Say it in English
Có dùng {}¦Used {}
Nói đúng rồi¦Right
, sau {} giây¦, after {} seconds
Chưa có {}¦No {} yet
Chưa giống câu mẫu¦Not like the model yet
Nói lại một lần, nhớ cho cụm này vào câu.¦Say it once more with this phrase in it.
Trả lời bằng chuyện của bạn{}.¦Answer with your own story{}.
, nhớ dùng {}¦, and use {}
Nói cả câu, đừng ghép từng từ.¦Say the whole sentence, don't build it word by word.
Câu trả lời của bạn¦Your answer
Nói to, rồi gõ câu bạn vừa nói¦Say it aloud, then type what you said
{}Nhờ thầy xem câu của tôi¦{}Ask your teacher about my sentence
Hiện chữ câu hỏi¦Show the question
Xem câu mẫu¦See the model
Nói thay vì gõ¦Speak, don't type
Gõ thay vì nói¦Type, don't speak
Cụm tiếp¦Next phrase
Sang đáp nhanh¦Go to fast answers
Mang một cụm ra đời thực¦Take one phrase into real life
Chọn một cụm cho hôm nay. Tới đúng lúc đó thì nói ra, nói với ai cũng được, nói một mình cũng được.¦Choose one phrase for today. When the moment comes, say it to anyone, or to yourself.
Để hôm khác¦Another day
Dùng được {}/{} cụm¦{}/{} phrases used
Xem xong {} cụm¦{} phrases watched
Ôn nhớ {}/{} thẻ cũ.¦{}/{} old cards remembered.
Đáp nhanh {}/{} câu, trung bình {} giây.¦{}/{} fast answers, {} seconds on average.
Mai thầy hỏi lại.¦Your teacher will ask again tomorrow.
Câu của bạn: {}¦Your sentence: {}
Nói chuyện với Bara bằng {}¦Talk with Bara using {}
mấy cụm này¦these phrases
cụm này¦this phrase
kho cụm từ¦phrase bank
Nói to rồi gõ lại câu đó nhé.¦Say it aloud, then type it.
Học tiếp từ chỗ đang dở.¦Go on from where you stopped.
Cụm mang theo hôm nay¦Today's phrase to take with you
Đã dùng ngoài đời, {} lần¦Used in real life {} times
Tôi vừa dùng rồi¦I just used it
Tuyệt! Dùng thật một lần nhớ hơn đọc mười lần.¦Great! One real use beats ten reads.
{} cụm. Bấm vào cảnh nào là luyện luôn cụm đó.¦{} phrases. Tap a scene to practise it.
{} câu. Bấm câu nào là luyện luôn câu đó.¦{} sentences. Tap one to practise it.
Học {} cụm tiếp theo¦Learn the next {} phrases
Đã học {}/{}¦{}/{} learned
Bạn đã học hết nhóm này. Bấm vào cụm nào để luyện lại.¦You finished this group. Tap a phrase to practise it again.
từ nối¦linking words
{} cụm¦{} phrases
{}/{} cụm¦{}/{} phrases
Đã học {}¦Learned {}
Kho chưa có cụm này. Gõ thử ở¦The bank doesn't have this phrase. Try it in
, ở đó tìm được nhiều từ hơn.¦, where you can find more words.
Tháng {},¦Month {},
đã học {}/{}¦{}/{} learned
Bắt đầu {} cụm hôm nay¦Start today's {} phrases
{} cụm hôm nay¦{} phrases for today
Xem rồi dùng luôn¦Watch it, then use it
Theo độ phổ biến¦By how common they are
Đếm từ lời nói thật trong phim và chuyện hằng ngày. Học cấp 1 trước thì ra đời gặp lại nhiều nhất.¦Counted from real speech in films and everyday life. Start with level 1, because you'll meet those the most.
Đi với từ nào¦By key word
Mở một từ là thấy mọi cụm đi với nó, cụm hay gặp đứng trước.¦Open a word to see every phrase it makes, the common ones first.
Câu nói liền một hơi¦Sentences in one breath
Thuộc cả câu, khỏi ghép từng từ. Mỗi câu nằm trong một cảnh người thật nói.¦Learn the whole sentence, no building. Each one is in a scene with real people.
Tìm trong kho¦Search the bank
Tìm cụm từ¦Search phrases
Tính tiền, bật đèn, take…¦Pay the bill, turn on the light, take…
Cất nè~¦Keep it~
Không học thuộc danh sách. Xem người thật nói, nói theo, rồi dùng ngay cho chuyện của bạn.¦No lists to memorise. Watch real people say it, speak along, then use it for your own story.
Đã học¦Learned
Dùng ngoài đời¦Used in real life
{} lần¦{} times
Ôn {} thẻ đến hạn¦Review {} cards
Theo việc trong ngày¦By daily activity
Mẫu câu theo tháng¦Patterns by month
Ngày {} tháng {}¦{}/{}
Bài khởi động¦Warm-up lesson
Mở bài {}¦Open lesson {}
Bài nói hôm nay¦Today's talk
Hôm nay đã học{}.¦Done today{}.
, mở miệng sau {} giây¦, you started after {} seconds
Nghe câu mẫu, nói theo, rồi tự đáp năm câu hỏi.¦Hear the model, speak along, then answer five questions.
Có {} câu cũ cần hỏi lại.¦{} old questions to ask again.
Bạn đã học {} bài.¦You finished {} talks.
Nói lại lần nữa¦Say it again
. {}, năm câu hỏi, chừng 7 phút.¦. {}, five questions, about 7 minutes.
Bài của hôm nay¦Today's lesson
Lộ trình¦Path
Sáu từ đã ở trong sổ¦All six words are in your book
Lưu sáu từ vào sổ¦Save six words to my book
Sáu từ mới¦Six new words
Lượt 1, nói theo:¦Round 1, speak along:
nghe câu hỏi và câu trả lời mẫu, rồi nói lại câu trả lời.¦hear the question and the model answer, then say the answer.
Lượt 2, tự đáp:¦Round 2, answer:
chỉ nghe câu hỏi, bạn trả lời ngay bằng chuyện của mình.¦hear only the question and answer at once with your own story.
Xem trước năm câu¦See the five questions
Nói lại bài này¦Do this talk again
Tự đáp¦Your answers
Máy chưa nghe thấy¦The app didn't hear you
Đáp ngay¦Answered at once
Đáp nhanh¦Fast answer
Nói dài thêm chút nữa¦Say a little more
Đáp được, còn phải nghĩ¦Answered, but you had to think
Chưa ra, lát nữa hỏi lại¦Not yet, asking again soon
{}Câu {} trong {}¦{}Question {} of {}
Hỏi lại.¦Asking again.
Câu cũ, bài {}.¦Old question, lesson {}.
Đang hỏi¦Asking
Tới bạn, trả lời đi¦Your turn, answer
Câu mẫu¦Model
Bắt đầu bằng¦Start with
0,0 giây¦0.0 seconds
{}/{} từ¦{}/{} words
Nói luôn¦Speak now
Nói theo câu trả lời¦Say the answer along
Bấm rồi trả lời¦Tap and answer
Nói theo đi, máy đang nghe¦Say it, the app is listening
Máy đang nghe bạn trả lời¦The app is listening to your answer
Tôi nói rồi¦I said it
Chưa ra¦Not yet
Phải nghĩ¦Had to think
Xong lượt 1¦Round 1 done
Xem kết quả¦See results
{}Nghe câu mẫu¦{}Hear the model
{}Nghe giọng tôi¦{}Hear my voice
{}Hiện chữ câu hỏi¦{}Show the question
Đúng thì tự sang câu tiếp¦Right answers move on by themselves
Hỏi lại {} câu chưa ra.¦Asking again {} you missed.
1. Nói theo¦1. Speak along
2. Tự đáp¦2. Answer
Giờ không nhìn chữ nữa. Nghe câu hỏi rồi trả lời bằng chuyện của chính bạn. Câu ngắn cũng được, miễn là nói ngay.¦No more reading. Hear the question and answer with your own story. Short is fine, just be quick.
Vào lượt tự đáp¦Start answering
Nói theo lần nữa¦Speak along again
Nói theo đúng {}%¦Spoke along {}% right
Xong lượt nói theo¦Round one done
{}/{} câu đáp ngay¦{}/{} answered at once
{}{}Câu nào chưa ra, mai hỏi lại.¦{}{}Missed ones come back tomorrow.
Nói theo đúng {}%.¦Spoke along {}% right.
Trung bình {} giây thì mở miệng.¦You started after {} seconds on average.
Trò chuyện về bài này¦Chat about this lesson
Bạn vừa trả lời¦Your answers
Nhờ thầy chữa {} câu này¦Ask for corrections on these {}
bài nói¦daily talk
Đã lưu {} từ vào sổ.¦{} words saved to your book.
Sáu từ này đã có trong sổ.¦These six words are already in your book.
{}, cảnh {}¦{}, scene {}
Phát hoặc dừng đoạn phim¦Play or stop the clip
Chữ hiện ở đây khi có người nói¦Words show up here when someone speaks
sót một từ¦one word missing
Chép chính tả với người thật. {}{} giây, {} câu.¦Dictation with real people. {}{} seconds, {} lines.
Cảnh {} trong {}:¦Scene {} of {}:
Chưa tải được đoạn phim. Xem lại mạng rồi bấm lần nữa.¦The clip didn't load. Check your network and tap again.
Bạn sót từ nhỏ. Người bản xứ lướt mấy từ này rất nhanh.¦You missed a small word. Native speakers say these very fast.
Từ đỏ là từ bạn chưa nghe ra. Bấm vào để xem nghĩa.¦Red words are the ones you didn't hear. Tap one to see its meaning.
Xem cả cảnh một lần cho hiểu chuyện, rồi chép từng câu. Phim không có chữ, để bạn nghe thật.¦Watch the whole scene once to get the story, then write each line. No words on screen, so you really listen.
Chép từng câu¦Write each line
Xem lại cảnh¦Watch the scene again
Xem cả cảnh¦Watch the whole scene
Các cảnh của tập này:¦Scenes in this episode:
Cảnh {}{}¦Scene {}{}
Nghe chậm¦Hear it slowly
Câu {}/{}¦Line {}/{}
Đúng hết ngay lần đầu.¦All right the first time.
Nghe đúng {}% số từ.¦You heard {}% of the words.
Gõ câu bạn nghe được ({} từ{})¦Type what you hear ({} words{})
Gợi ý một từ¦Give me one word
Hiện đáp án¦Show the answer
, hai người nói¦, two people speaking
Nghe đúng {}% số từ¦{}% of the words heard
Tai bạn bắt được gần hết.¦Your ear caught almost everything.
Đủ để hiểu chuyện. Phần sót chủ yếu là từ nhỏ.¦Enough to follow the story. You mostly missed small words.
Còn sót nhiều, bình thường với cảnh mới. Mai chép lại cảnh này là khác ngay.¦You missed quite a lot, which is normal for a new scene. Try it again tomorrow and you'll see the difference.
Xem lại cả cảnh, lần này có chữ¦Watch it all again, now with words
Chọn tập khác¦Another episode
Cảnh tiếp theo¦Next scene
Gõ những từ bạn nghe được, sót cũng không sao.¦Type the words you hear. Missing some is fine.
Còn chỗ chưa đúng. Nghe lại rồi sửa chỗ đỏ nhé.¦Some parts are not right yet. Listen again and fix the red ones.
Từ thứ {} bắt đầu bằng¦Word {} starts with
, có {} chữ cái.¦, and has {} letters.
Cấp {}¦Level {}
{} cảnh¦{} scenes
Xem một cảnh ngắn của người thật, rồi nghe từng câu và gõ lại. Đúng thì xanh, sai thì đỏ, ngay khi bạn gõ.¦Watch a short scene with real people, then hear each line and type it. Green is right, red is wrong, as you type.
Bắt đầu: {}¦Start: {}
{}/{} cảnh, đúng {}%¦{}/{} scenes, {}% right
Chưa chép¦Not started
Chưa tải được bộ chấm của Microsoft. Kiểm tra mạng rồi thử lại.¦Microsoft's checker didn't load. Check your network and try again.
Bộ chấm của Microsoft không chạy được trên trình duyệt này. Hãy dùng Chrome hoặc Safari mới.¦Microsoft's checker doesn't work in this browser. Use a newer Chrome or Safari.
Không đọc được bản ghi âm. Ghi lại lần nữa.¦Can't read the recording. Record it again.
Azure từ chối khoá này. Kiểm tra lại API Key và Region: hai thứ phải cùng một tài nguyên Speech.¦Azure refused this key. Check the API key and region: both must come from the same Speech resource.
Azure báo đã hết lượt miễn phí hoặc gọi quá nhanh. Đợi một lát, hoặc xem lại gói trong Azure.¦Azure says your free turns are used up or calls are too fast. Wait a little, or check your plan in Azure.
Không nối được tới Azure. Kiểm tra mạng và ô Region (ví dụ southeastasia).¦Can't reach Azure. Check your network and the Region box (for example southeastasia).
Azure chưa chấm được: {}¦Azure couldn't score this: {}
Azure trả lời quá lâu. Thử lại.¦Azure took too long. Try again.
bị ngắt¦cut off
Azure trả về kết quả lạ. Thử lại.¦Azure sent a strange result. Try again.
Azure chưa nghe thấy câu nào. Nói to và gần micro hơn.¦Azure didn't hear anything. Speak louder and closer to the microphone.
Phát âm¦Pronunciation
từng âm có đúng không¦is each sound right?
Trôi chảy¦Fluency
ngắt nghỉ có tự nhiên không¦are the pauses natural?
Đủ từ¦Completeness
có bỏ sót từ nào không¦did you skip any words?
Nhấn và ngữ điệu¦Stress and tone
trọng âm, lên xuống giọng, nhịp¦word stress, rise and fall, rhythm
Bạn dừng hơi lâu trước “{}”. Nói liền cụm từ đó.¦You paused a little long before “{}”. Say that phrase in one go.
Trước “{}” nên nghỉ một nhịp ngắn.¦Take a short pause before “{}”.
Giọng còn đều đều. Nhấn mạnh từ mang nghĩa, lướt từ nối.¦Your voice is a little flat. Stress the words that carry meaning and pass quickly over the small ones.
Nhấn rõ hơn ở âm tiết {}.¦Stress syllable {} more clearly.
thứ {}¦number {}
chưa đọc¦not said
Âm /{}/ còn yếu{}. {}¦Sound /{}/ is still weak{}. {}
, nghe gần /{}/¦, close to /{}/
không chấm¦not scored
Azure chỉ chấm nhấn và ngữ điệu khi chọn giọng Mỹ.¦Azure scores stress and tone only for American English.
Không có từ nào dưới 80 điểm.¦No word is under 80 points.
Xem điểm từng âm của {} từ còn lại¦See every sound in the other {} words
Nam, vui¦Male, cheerful
Nam, trầm¦Male, deep
Nữ, nhẹ¦Female, soft
Nữ, ấm¦Female, warm
Nữ, rõ¦Female, clear
Google báo hết lượt gọi miễn phí lúc này. Mình nói tiếp bằng giọng của máy, lát nữa gọi lại nhé.¦Google says the free calls are used up for now. Let's go on with the device voice and call again later.
Khoá này chưa gọi được bằng giọng thật. Mình nói tiếp bằng giọng của máy nhé.¦This key can't make real-voice calls yet. Let's go on with the device voice.
Cuộc gọi đã dừng vì bạn rời app. Bấm nút để gọi tiếp.¦The call stopped because you left the app. Tap the button to go on.
Im lặng hơi lâu nên máy tự cúp cho khỏi tốn lượt. Bấm nút để gọi tiếp.¦It was quiet for a while, so the app hung up to save your turns. Tap the button to go on.
Mất mạng. Có mạng lại thì bấm Gọi lại.¦No network. When you are back online, tap Call again.
Cuộc gọi bị ngắt. Bấm Gọi lại, hoặc nói tiếp bằng giọng của máy.¦The call was cut off. Tap Call again, or go on with the device voice.
Bara nghe thẳng giọng bạn và đáp ngay bằng giọng tự nhiên, như gọi cho một người bạn. Không mất tiền.¦Bara hears your real voice and answers at once in a natural voice, like calling a friend. Free.
Trong lúc gọi,¦During a call,
tiếng nói của bạn được gửi cho Google Gemini¦your speech is sent to Google Gemini
. Micro chỉ mở khi đang gọi, cúp máy là tắt.¦. The microphone is on only during calls and off when you hang up.
Bản miễn phí cho phép Google nghe và dùng lại nội dung đó, nên¦The free plan lets Google hear and reuse it, so
đừng kể chuyện riêng tư¦don't share private things
Đồng ý, gọi luôn¦Agree and call
Dùng giọng của máy¦Use the device voice
Đổi lại lúc nào cũng được trong Cài đặt.¦You can change this any time in Settings.
Google hết lượt nghe miễn phí rồi, {} lại có. Trong lúc chờ, bạn nói to rồi gõ lại câu của mình nhé.¦Google's free listening is used up. More {}. While you wait, say it aloud, then type it.
Google đang nhận nhiều yêu cầu quá. Đợi khoảng một phút rồi nói lại.¦Google has too many requests. Wait about a minute, then say it again.
Máy chủ của Google đang bận. Lát nữa nói lại nhé.¦Google's server is busy. Try again soon.
Google không nhận khoá Gemini nữa. Vào Cài đặt, mục Phụ đề, dán lại khoá.¦Google no longer accepts the Gemini key. Go to Settings, Subtitles, and paste it again.
Google chưa mở Gemini ở nơi bạn đang nối mạng. Nếu đang bật VPN thì tắt đi rồi nói lại.¦Google hasn't opened Gemini where you are. If you use a VPN, turn it off and say it again.
Google chưa nghe được câu này. Bấm micro nói lại lần nữa nhé.¦Google didn't catch that. Tap the microphone and say it again.
Cho Bara nghe giọng của bạn¦Let Bara hear your voice
{} Không mất tiền.¦{} Free.
Lúc bạn bấm micro để làm bài,¦When you tap the microphone in a lesson,
tiếng nói của bạn được gửi cho Google¦your speech is sent to Google
. Nói xong là micro tắt.¦. The microphone turns off when you finish.
Nhiều iPhone đời mới có lỗi: app nghe được bạn lần đầu, những lần sau thì không ra chữ nào. Nhờ Google Gemini nghe giúp thì lần nào cũng được, bạn nói tới đâu chữ hiện tới đó.¦Many newer iPhones have a bug: the app hears you the first time, then no words appear. With Google Gemini listening it works every time, and the words show up as you speak.
Trình duyệt này không tự nghe được giọng nói. Nhờ Google Gemini nghe giúp thì bạn nói tới đâu chữ hiện tới đó.¦This browser can't hear speech by itself. With Google Gemini listening, the words show up as you speak.
Không gửi, dùng cách cũ¦Don't send, use the old way
Đổi lại lúc nào cũng được trong Cài đặt, mục Micro.¦You can change this any time in Settings, Microphone.
Xong rồi. Mở lại rồi bấm micro nhé.¦Done. Open it again and tap the microphone.
Còn {} ngày học nữa là {} tới.¦{} more study days until {} comes.
Cả hội đã đông đủ.¦The whole gang is here.
Quả cam hôm nay đã ở trong suối.¦Today's orange is in the spring.
Học 10 phút là thả được quả cam hôm nay.¦Study 10 minutes to drop in today's orange.
Học 10 phút hôm nay là Bara có quả cam đầu tiên.¦Study 10 minutes today and Bara gets the first orange.
{} quả cam¦{} oranges
Suối cam của Bara¦Bara's orange spring
{} quả cam.¦{} oranges.
{} tới ngâm suối cùng Bara¦{} joined Bara in the hot spring
Quả cam đầu tiên cho Bara¦Bara's first orange
Quả cam thứ {} cho Bara¦Orange number {} for Bara
Bara vừa đóng xong một thùng 30 quả.¦Bara just packed a box of 30.
Quả cam¦Oranges
Thùng¦Boxes
Bạn tới¦Friends
Hội ngâm suối¦The hot spring gang
Kho cam¦Orange store
Đủ 30 quả là Bara đóng một thùng rồi thả tiếp mẻ mới. {}¦When there are 30, Bara packs a box and starts again. {}
{} thùng cam đã đóng¦{} boxes packed
Mỗi ngày học từ 10 phút, hoặc xong hết bài thầy giao, là được một quả. Nghỉ ngày nào thì suối vẫn giữ nguyên, không mất quả nào.¦Study 10 minutes a day, or finish all your lessons, and you get one orange. If you rest, the spring stays the same. You never lose any.
Học lấy quả cam hôm nay¦Study for today's orange
Học lấy quả cam đầu tiên¦Study for your first orange
đã tới¦here
ngày {}¦day {}
Mẻ này có {} quả, còn {} quả nữa.¦{} oranges this time, {} to go.
Mẻ này đã đủ 30 quả.¦All 30 are here.
Bạn ngắt sau chữ {}. Người ta nói liền một hơi.¦You paused after the word {}. They say it in one breath.
Bạn nói chậm hơn người ta {} lần. Nói theo vài lượt nữa cho miệng quen.¦You spoke {} times slower than them. Say it along a few more times.
Bạn nói nhanh hơn người ta. Chậm lại, giữ đủ từng chữ.¦You spoke faster than them. Slow down and say every word.
Giọng bạn còn đều đều.{}¦Your voice is still flat.{}
Người ta lên cao ở “{}”, xuống thấp ở “{}”.¦They go up on “{}” and down on “{}”.
Chữ “{}” người ta lên giọng cao hơn bạn.¦They go higher than you on “{}”.
Chữ “{}” người ta hạ giọng xuống, bạn đang lên.¦They go down on “{}”, you go up.
Cuối câu người ta lên giọng, bạn đang xuống.¦They go up at the end, you go down.
Cuối câu người ta xuống giọng, bạn đang lên.¦They go down at the end, you go up.
Lướt nhanh hơn ở {}. Mấy chữ này người ta đọc rất nhẹ.¦Go faster on {}. They say these words very lightly.
Kéo dài chữ “{}” hơn, người ta nhấn ở đó.¦Make “{}” longer. They stress it.
Thử nói lại mà không nhìn chữ.¦Try it again without looking at the words.
Nghe hai giọng liền nhau để thấy chỗ khác, rồi thu lại.¦Hear both voices to find the difference, then record again.
Nghe hai giọng đọc chữ {}¦Hear both voices say {}
Đường lên xuống giọng của người ta và của bạn¦The rise and fall of their voice and yours
phút học¦minutes
từ nói ra¦words said
việc xong¦steps done
quả cam¦orange
Ảnh để khoe¦Picture to share
Đang vẽ…¦Drawing…
Lưu hoặc gửi bạn bè¦Save or send to friends
Tải ảnh về máy¦Download the picture
Bảng chia sẻ hiện ra: bấm Lưu hình ảnh để cất vào Ảnh, hoặc chọn Messenger, Zalo để gửi.¦The share sheet opens: tap Save Image to keep it in Photos, or choose Messenger or Zalo to send it.
Nhấn giữ vào ảnh rồi chọn Lưu. Trên máy tính thì bấm chuột phải.¦Hold the picture, then choose Save. On a computer, right-click it.
Máy chưa vẽ được ảnh. Bạn chụp màn hình phiếu này để khoe cũng đẹp.¦This device can't draw the picture. A screenshot of this page looks good too.
Hồ Gươm, Hà Nội¦Hoan Kiem Lake, Hanoi
Chợ hoa miền Tây¦Flower market, Mekong Delta
Bến Bạch Đằng, Sài Gòn¦Bach Dang Pier, Saigon
London, nước Anh¦London, England
New York, nước Mỹ¦New York, USA
Sydney, nước Úc¦Sydney, Australia
Vịnh Hạ Long¦Ha Long Bay
Phố cổ Hội An¦Hoi An Old Town
Sài Gòn¦Saigon
Mù Cang Chải¦Mu Cang Chai
Giữa các vì sao¦Among the stars
Hồ của Bara¦Bara's lake
Còn¦Only
ngày nữa là Tết¦days to Tet
Năm mới an khang¦Happy New Year
Nghe câu: {}¦Hear: {}
Vào học thôi, {}¦Start learning, {}
Đặt tên, biệt danh của bạn¦Choose your name and nickname
Bản thân¦About me
Buổi sáng¦Mornings
Buổi tối và cuối tuần¦Evenings and weekends
Đi chơi với bạn¦Going out with friends
Thể thao¦Sports
Gia đình và con cái¦Family and children
Bạn bè¦Friends
Nhà ở và hàng xóm¦Home and neighbours
Món ăn hằng ngày¦Everyday food
Ở quán ăn¦At a restaurant
Nấu ăn và nông sản¦Cooking and farm food
Công việc¦Work
Học hành¦School
Công nghệ¦Technology
Mua sắm¦Shopping
Tiền bạc¦Money
Buôn bán và thế giới¦Trade and the world
Du lịch¦Travel
Đi lại¦Getting around
Thành phố¦The city
Sức khỏe¦Health
Cảm xúc¦Feelings
Nước và biển¦Water and the sea
Chuyện của tôi¦My story
Văn hóa và lễ hội¦Culture and festivals
Con người chuyển chỗ¦People on the move
Phim, nhạc và báo chí¦Films, music and news
Ngôn ngữ và giao tiếp¦Language and talking
Khoa học¦Science
Kế hoạch và ước mơ¦Plans and dreams
Môi trường¦The environment
Năng lượng¦Energy
Luật và an toàn¦Law and safety
Xã hội và chính sách¦Society and policy
Nhìn lại một năm¦Looking back on a year
Hạt vừa gieo¦Seed in the ground
Mới bắt đầu. Nghe gì cũng thấy nhanh, chuyện đó ai cũng vậy.¦Just starting. Everything sounds fast, and that's true for everyone.
Mầm hai lá¦First two leaves
Tai bớt sợ. Nghe ra câu chào, con số, tên người.¦Your ear is less afraid. You hear greetings, numbers and names.
Cây con¦Young plant
Từ quen nằm giữa câu dài vẫn nhận ra.¦You spot words you know inside long sentences.
Cây nhỏ có tán¦Small tree
Video nói chậm thì nắm được ý chính mà không cần chữ.¦With slow videos you get the main idea without words.
Cây đủ bóng mát¦Shady tree
Chuyện đời thường nói vừa phải thì theo kịp phần lớn.¦You follow most everyday talk at a normal speed.
Cây ra hoa¦Flowering tree
Nghe là hiện ra hình, không còn dịch từng chữ trong đầu.¦You hear it and see it. No more translating word by word.
Cây có chim về¦Tree with birds
Vlog, hoạt hình, phỏng vấn nghe thấy dễ chịu.¦Vlogs, cartoons and interviews feel comfortable.
Cây đậu quả¦Tree with fruit
Có câu tự bật ra trước khi bạn kịp nghĩ.¦Some sentences come out before you can think.
Cây có xích đu¦Tree with a swing
Nghe tiếng Anh như nghe radio ở nhà.¦English feels like the radio at home.
Hiểu ý là được¦Getting the idea is enough
Nhìn hình mà đoán. Sót vài chữ không sao, đừng dừng lại tra.¦Use the pictures to guess. Missing a few words is fine. Don't stop to look them up.
Đừng dịch trong đầu¦Don't translate in your head
Nghe apple thì thấy quả táo luôn, khỏi đi vòng qua tiếng Việt.¦Hear apple and see the apple. No detour through Vietnamese.
Hiểu tám, chín phần¦Understand 80 to 90 percent
Dưới một nửa là khó quá, đổi video khác. Nghe thứ không hiểu thì chỉ là tiếng ồn.¦Under half is too hard, so change the video. If you don't understand it, it's just noise.
Phải thấy thích¦You have to enjoy it
Chán thì bỏ ngang, không ai chấm điểm. Thích thì mới nghe được lâu.¦Bored? Drop it. No one is scoring you. You only listen for long when you like it.
Nghe lại cũng tốt¦Repeats are good
Video mình mê mà nghe lần hai thì lúc nào cũng hiểu thêm.¦Play a video you love again and you always understand more.
Chậm rãi¦Slow and easy
Tôi nghe được câu ngắn, người ta nói chậm.¦I understand short sentences when people speak slowly.
Vừa vừa¦In the middle
Tôi theo được chuyện thường ngày nếu người ta nói rõ.¦I can follow everyday talk when people speak clearly.
Như ngoài đời¦Like real life
Tôi muốn nghe người ta nói thật nhanh, thật tự nhiên.¦I want to hear people speak fast and naturally.
Nói to ba việc sẽ làm hôm nay¦Say three things you'll do today
Vừa đánh răng vừa nói cũng được. Bắt đầu bằng: Today I will…¦You can do it while brushing your teeth. Start with: Today I will…
Nghe một bài hát lúc thay đồ¦Play a song while you get dressed
Nghe hết bài, không nhìn chữ. Nghe ra chữ nào thì hát theo chữ đó.¦The whole song, no lyrics on screen. Sing the words you catch.
Xem thời tiết bằng tiếng Anh¦Check the weather in English
Mở ứng dụng thời tiết, đọc to nhiệt độ và trời ra sao.¦Open your weather app and read out the temperature and the sky.
Gọi tên mọi thứ trên bàn ăn sáng¦Name everything on the breakfast table
Nhìn vào cái gì, gọi tên cái đó.¦Look at a thing, say its name.
Nghe trên đường đi¦Listen on the way
Bật một video vừa tầm rồi cất điện thoại, chỉ nghe tiếng.¦Play a video at your level, put the phone away and just listen.
Chào mình trong gương¦Say hi to yourself in the mirror
Mỉm cười, nói một câu tử tế với chính mình.¦Smile and say something kind to yourself.
Gọi món trong đầu¦Order food in your head
Vẫn gọi tiếng Việt với cô bán hàng, nhưng nói thầm lại bằng tiếng Anh.¦Order in Vietnamese as usual, but whisper it again in English.
Kể lại buổi sáng trong ba câu¦Tell your morning in three sentences
Dùng First, Then, After that.¦Use First, Then, After that.
Nghe năm phút lúc nghỉ¦Listen for five minutes on your break
Một video ngắn là vừa.¦One short video is enough.
Đọc chữ Anh quanh mình¦Read the English around you
Biển hiệu, áo thun, vỏ hộp sữa. Thấy chữ nào đọc thành tiếng chữ đó.¦Signs, T-shirts, milk boxes. Read out every word you see.
Nhắn một tin bằng tiếng Anh¦Send one text in English
Nhắn cho bạn học cùng, hay kể cho AI nghe trưa nay ăn gì.¦Text a study friend, or tell the AI what you had for lunch.
Tả một người trên đường¦Describe someone on the street
Áo gì, đang làm gì, trông thế nào. Nói thầm thôi.¦What they wear, what they do, how they look. Whisper it.
Đếm bằng tiếng Anh¦Count in English
Bậc thang, xe màu đỏ, tiền lẻ trong ví.¦Stairs, red cars, the coins in your wallet.
Đáp nhanh năm câu¦Five fast answers
Nghe hỏi xong là đáp ngay, chưa kịp nghĩ mới đúng bài.¦Hear it, answer it. If you had no time to think, you did it right.
Tìm một thứ bằng tiếng Anh¦Search for something in English
Đang định tìm gì trên mạng thì gõ bằng tiếng Anh, xem hình là hiểu.¦Whatever you were going to look up, type it in English. The pictures help.
Nói theo một đoạn¦Speak along with one clip
Một đoạn ngắn thôi, bắt chước cả giọng lẫn nét mặt.¦A short one. Copy the voice and the face too.
Xem một cảnh phim với chữ Anh¦Watch a scene with English subtitles
Cảnh hai, ba phút là đủ. Cười được chỗ nào thì hay chỗ đó.¦Two or three minutes is enough. Every laugh counts.
Viết ba câu nhật ký¦Write a three-line diary
Một chuyện vui, một chuyện mệt, một điều biết ơn.¦One happy thing, one tiring thing, one thing you're thankful for.
Vừa dọn vừa nói¦Talk while you tidy up
Làm gì nói nấy, đừng dừng.¦Say what you're doing, and don't stop.
Nói chuyện năm phút¦Chat for five minutes
Kể ngày hôm nay cho AI nghe, để nó hỏi lại.¦Tell the AI about your day and let it ask you more.
Nghe một chuyện trước khi ngủ¦Hear a story before bed
Nhắm mắt lại, hiểu tới đâu hay tới đó.¦Close your eyes. Whatever you understand is good.
Nghĩ bằng tiếng Anh tới khi ngủ¦Think in English until you fall asleep
Câu ngắn thôi, sai cũng không ai nghe thấy.¦Short sentences. No one can hear your mistakes.
Đổi điện thoại sang tiếng Anh¦Change your phone to English
iPhone: Cài đặt, Cài đặt chung, Ngôn ngữ và Vùng, thêm English rồi kéo lên đầu. Bạn thuộc chỗ từng nút rồi nên không lạc đâu.¦iPhone: Settings, General, Language & Region, add English and drag it to the top. You know where every button is, so you won't get lost.
Phim nào xem rồi thì đổi sang chữ Anh¦Switch old favourites to English subtitles
Biết trước chuyện rồi nên nhìn chữ Anh vẫn theo kịp.¦You already know the story, so you can keep up with the words.
Theo dõi ba kênh nói về điều bạn mê¦Follow three channels about what you love
Bóng đá, nấu ăn, xe cộ, gì cũng được, miễn là họ nói tiếng Anh.¦Football, cooking, cars, anything, as long as they speak English.
Dán giấy nhớ lên đồ trong nhà¦Put sticky notes on things at home
Có sẵn 48 chữ ở ngay phía trên, chép ra rồi dán.¦There are 48 words just above. Copy them and stick them up.
Đặt tên báo thức bằng tiếng Anh¦Name your alarm in English
Mở mắt ra là gặp một câu.¦Open your eyes and meet a sentence.
Nói tiếng Anh với Siri¦Speak English to Siri
Cài đặt, Siri, Ngôn ngữ, chọn English. Siri nghe ra là bạn nói đủ rõ.¦Settings, Siri, Language, choose English. If Siri understands, you're clear enough.
Viết danh sách đi chợ bằng tiếng Anh¦Write your shopping list in English
Món nào không biết thì tra một lần, lần sau nhớ luôn.¦Look up what you don't know once, and it stays with you.
Làm một danh sách mười bài hát¦Make a ten-song playlist
Nghe đi nghe lại mười bài ấy tới khi hát theo được.¦Play those ten songs until you can sing along.
Rủ một người bạn¦Bring a friend
Mỗi tối nhắn nhau một câu tiếng Anh, sai cũng kệ.¦Text each other one English sentence every night. Mistakes are fine.
Chọn một giờ chỉ có tiếng Anh¦Choose an English-only hour
Cùng một giờ mỗi ngày: lúc rửa chén, lúc chạy bộ, lúc lên giường.¦The same time each day: washing up, running, going to bed.
Lúc thức dậy¦Waking up
Trên đường đi¦On the way
Lúc làm việc, học bài¦At my desk
Lúc nấu ăn¦In the kitchen
Lúc dọn nhà¦Cleaning up
Trước khi ngủ¦Before bed
Bếp¦Kitchen
Phòng khách¦Living room
Phòng ngủ¦Bedroom
Phòng tắm¦Bathroom
Bàn làm việc¦Desk
Ra cửa¦By the door
Đổi điện thoại sang tiếng Anh, giữ nguyên hết ngày hôm nay.¦Change your phone to English and keep it all day.
Nghe 10 phút video vừa tầm, không bật chữ Việt.¦Listen to an easy video for 10 minutes without Vietnamese.
Dán 8 tờ giấy nhớ trong bếp.¦Stick 8 notes in the kitchen.
Nói to 6 câu lúc thức dậy, vừa làm vừa nói.¦Say the 6 wake-up sentences while you do them.
Nghe một bài hát ba lần trong ngày.¦Play one song three times today.
Gọi món trong đầu bằng tiếng Anh ở cả ba bữa.¦Order food in your head in English at all three meals.
Xem 20 phút phim cũ với chữ Anh.¦Watch 20 minutes of an old movie with English words.
Kể cho AI nghe cuối tuần của bạn, 5 phút.¦Tell the AI about your weekend for 5 minutes.
Tả căn phòng bạn đang ngồi bằng 8 câu.¦Describe the room you're in with 8 sentences.
Nghe 20 phút trên đường, không nhìn màn hình.¦Listen for 20 minutes on the way without looking at the screen.
Hỏi Siri ba câu bằng tiếng Anh.¦Ask Siri three questions in English.
Đọc to một bài ngắn.¦Read a short text aloud.
Viết 5 câu nhật ký.¦Write a 5-line diary.
Một giờ chỉ có tiếng Anh: nghe, đọc, nghĩ.¦One English-only hour: listen, read, think.
Kể một chuyện về Việt Nam bằng tiếng Anh.¦Tell a story about Vietnam in English.
Nghe một giọng lạ: Úc, Ấn Độ hay Scotland.¦Hear a new accent: Australian, Indian or Scottish.
Viết danh sách đi chợ bằng tiếng Anh, rồi đi chợ thật.¦Write your shopping list in English, then really go shopping.
Nói theo một đoạn phim bạn thích.¦Speak along with a movie clip you love.
Nghe 30 phút, chia ba lần cũng được.¦Listen for 30 minutes. Three parts are fine.
Nhắn tin tiếng Anh với một người bạn cả buổi tối.¦Text a friend in English all evening.
Đáp liền 20 câu phản xạ.¦Do 20 quick replies in a row.
Xem trọn một buổi phỏng vấn người bạn mê.¦Watch a whole interview with someone you love.
Chọn một ý, nói vì sao bạn đồng ý, rồi nói ngược lại.¦Pick an idea. Say why you agree, then argue the other side.
Hát trọn một bài.¦Sing one whole song.
Nấu một món theo công thức tiếng Anh.¦Cook something from an English recipe.
Đi dạo 15 phút, thấy gì nói nấy.¦Walk for 15 minutes and say what you see.
Nghe 45 phút trong một ngày.¦Listen for 45 minutes in one day.
Trò chuyện 10 phút, không dùng một chữ Việt nào.¦Chat for 10 minutes without one Vietnamese word.
Dạy lại cho ai đó 5 câu bạn thích nhất.¦Teach someone your 5 favourite sentences.
Nửa ngày sống trong tiếng Anh, rồi viết 10 câu về nó.¦Live half a day in English, then write 10 sentences about it.
Ý của người đặt tên cho cách học này.¦From the person who named this method.
Vì sao nghe hiểu nhiều thì nói được.¦Why understanding a lot leads to speaking.
Cô giáo vừa vẽ vừa kể, nhìn là hiểu.¦The teacher draws while she talks, so you see what she means.
Vì sao nhiều cách học không đi tới đâu.¦Why many ways of learning go nowhere.
Học tiếng mới dễ hơn ta tưởng.¦Learning a language is easier than you think.
Người biết hai mươi thứ tiếng bắt đầu ra sao.¦How a man who speaks twenty languages begins.
Muốn nói hay hơn thì làm gì trước.¦What to do first if you want to speak better.
Cách học của một người Ý nói hơn mười thứ tiếng.¦How an Italian who speaks over ten languages learns.
Sống trong một thứ tiếng có thật giúp không.¦Does living in a language really help?
Biến ngày thường thành ngày có tiếng Anh.¦Turn a normal day into an English day.
Thôi dịch trong đầu, nghĩ thẳng bằng tiếng Anh.¦Stop translating and think in English.
Giỏi tiếng Anh nhờ xem YouTube.¦Good English from watching YouTube.
Giỏi tiếng Anh nhờ xem phim.¦Good English from watching movies.
Bảy cách tập nghĩ bằng tiếng Anh.¦Seven ways to practise thinking in English.
Xem tivi sao cho vào đầu.¦How to watch TV so it stays with you.
Một mẹo nhỏ để YouTube toàn tiếng Anh.¦A small trick to fill your YouTube with English.
Nghe chăm chú và nghe lướt, chia thế nào.¦Active and passive listening: how to share the time.
Nghe cả ngày thì nghe thế nào.¦How to listen all day.
Để tiếng Anh vào cả giấc mơ.¦Bring English into your dreams.
{} giờ{}¦{} h{}
Hai video liền bạn hiểu gần hết. Lên một tầm cho đỡ chán nhé?¦Two videos in a row were almost all clear. Go up a level?
Hai video vừa rồi hơi nhanh. Xuống một tầm cho dễ thở nhé?¦The last two were a little fast. Go down a level and breathe?
Video này hơi khó, đâu phải tại bạn. Lần sau chọn cái dễ hơn.¦This one was hard. It's not you. Pick an easier one next time.
Hiểu được ý chính là tai đang làm việc rồi đó.¦You got the main idea, so your ear is working.
Đúng tầm nhất để tiếng Anh ngấm vào.¦This is the best level for English to sink in.
Nghe dễ như không!¦Easy as anything!
Nghe xong rồi¦Finished
Hiểu {}. {} Bạn đã nghe {}{}.¦Understood {}. {} You have listened for {}{}.
, còn {} nữa là thành {}¦, {} more until {}
Người ta gọi là¦People call it
: nghe thật nhiều thứ mình hiểu được, tiếng Anh tự ngấm vào. Nghe càng nhiều, cây càng lớn.¦: listen to a lot of things you understand, and English sinks in by itself. The more you listen, the bigger your tree.
bạn đã nghe trong app¦listened in the app
Ghi giờ nghe ở ngoài¦Add listening from outside
Tầm nghe của bạn¦Your listening level
Tầm nghe¦Level
Hôm nay nghe gì?¦What will you hear today?
Thêm sở thích¦Add interests
Nghe thế nào cho thấm?¦How to make it sink in
Cây của bạn sẽ lớn thế này¦How your tree will grow
Số giờ chỉ để ước chừng, mỗi người một nhịp.¦The hours are only a guide. Everyone has their own pace.
Đắm mình trong tiếng Anh¦Live in English
Đổi việc quen mỗi ngày sang tiếng Anh, mỗi buổi một việc nhỏ¦Turn daily habits into English, one small thing at a time
Đã đi {} phần trăm tới {}¦{} percent of the way to {}
Đã tới chặng cuối¦You reached the last stage
Cây của bạn vừa lớn thêm:¦Your tree just grew:
{}Nghe thêm {} nữa là thành¦{}{} more until
Đang là¦Now:
, chặng cuối rồi. Giờ cứ nghe vì thích thôi.¦, the last stage. From here, listen just because you love it.
Nghe thử một video¦Try a video
Gì cũng được¦Anything
Dài ngắn đều được¦Any length
Ngắn¦Short
Dài¦Long
Điều này ít video đúng tầm {}, nên có thêm vài video tầm khác.¦There are few videos about this at the {} level, so some come from other levels.
Thêm video¦More videos
Chưa có video nào vừa cả hai điều này. Đổi độ dài hoặc sở thích xem.¦No video fits both yet. Try another length or interest.
{} giờ¦{} hours
Bạn ở đây¦You are here
Người học giỏi kể về cách này¦Good learners talk about this
Hôm nay bạn nghe ngoài app bao lâu?¦How long did you listen outside the app today?
Podcast trên đường, phim ở nhà, nói chuyện với người nước ngoài: đều là nước tưới cây cả.¦Podcasts on the way, movies at home, talking with foreigners: it all waters your tree.
Đã cộng {} phút cho cây.¦{} minutes added to your tree.
Hôm nay {}/4 việc{}¦Today {}/4 done{}
, thử thách ngày {}¦, challenge day {}
Mỗi buổi một việc nhỏ bằng tiếng Anh¦One small thing in English for each part of the day
Mở trong app¦Open in the app
Đã làm¦Done
Tôi làm rồi¦I did it
Việc khác¦Something else
Hôm nay sống bằng tiếng Anh¦Live in English today
Đủ bốn việc. Một ngày trọn vẹn!¦All four done. A full day!
Xong {} trong 4 việc.¦{} of 4 done.
Bốn buổi, bốn việc nhỏ. Làm được việc nào hay việc đó.¦Four parts of the day, four small things. Every one counts.
Hôm nay bạn đã ở với tiếng Anh {} phút trong app.¦You spent {} minutes with English in the app today.
Thử thách 30 ngày¦30-day challenge
Mỗi ngày một việc, lỡ một hôm thì hôm sau làm tiếp.¦One thing a day. Miss a day? Go on the next day.
Hôm nay bạn đã xong một ngày rồi. Muốn làm luôn ngày kế cũng được.¦You already finished one today. You can do the next one too.
Trọn 30 ngày!¦All 30 days!
Bạn đã sống cùng tiếng Anh cả tháng. Giờ nó là một phần của ngày rồi.¦You lived with English for a month. Now it's part of your day.
Làm lại từ ngày 1¦Start again from day 1
Ngày {}{}: {}¦Day {}{}: {}
, đã xong¦, done
Dán chữ khắp nhà¦Words all over your home
Chép ra giấy nhớ, dán lên đồ vật. Mỗi lần đi ngang là một lần gặp chữ. Chạm để nghe.¦Copy them onto sticky notes and put them on things. Every time you walk by, you meet the word. Tap to hear it.
Hiện nghĩa¦Show meanings
Che nghĩa, tự đoán¦Hide meanings and guess
Đổi một lần, lợi cả năm¦Change once, win all year
Đã đổi {} trong {} thứ.¦{} of {} changed.
Đổi mấy thứ này một lần, từ đó ngày nào cũng gặp tiếng Anh.¦Change these once, and you meet English every day after that.
: không cần ra nước ngoài, chỉ cần đổi việc quen trong ngày sang tiếng Anh. Sống cùng nó thì nó thành của mình.¦: you don't need to go abroad. Just turn daily habits into English. Live with it and it becomes yours.
Bạn đã nghe {}, cây đang là {}¦You have listened for {}. Your tree: {}
Hello nhà!¦Hello!
Nói một mình theo việc đang làm¦Talk to yourself about what you're doing
Làm gì nói nấy, không ai nghe nên khỏi ngại. Đây là cách nói được nhiều nhất trong ngày.¦Say what you do. No one hears you, so no need to be shy. This is how you speak the most each day.
Người đi trước kể lại¦People who did it
Đủ cả bốn việc hôm nay!¦All four done today!
Trọn 30 ngày rồi!¦All 30 days done!
Xong ngày {}.¦Day {} done.
Ngày {}: {}¦Day {}: {}
Nói đi~¦Say it~
Đang làm gì thì nói đúng câu đó, nói to càng tốt. Hôm sau tự thêm một câu của bạn.¦Say the line for what you're doing, the louder the better. Tomorrow, add one of your own.
Nghe cả sáu câu¦Hear all six
Che chữ Anh¦Hide the English
Kể với AI¦Tell the AI
Nói theo: {}¦Say it: {}
Nghe cho thấm{}¦Soak it in{}
Bạn đã nghe {}.{}¦You have listened for {}.{}
Còn {} nữa cây lớn thêm.¦{} more and it grows.
Nghe thật nhiều thứ mình hiểu được. Nghe càng nhiều, cây càng lớn.¦Listen to a lot of things you understand. The more you listen, the bigger your tree.
Nghe luôn¦Listen now
Hát được rồi¦I can sing it
Xong {} trong 3 bước¦{} of 3 steps done
Có sẵn chữ¦Words ready
Phòng âm nhạc¦Music room
Nghe hiểu, bắt từ, rồi hát theo như karaoke.¦Understand it, catch the words, then sing along like karaoke.
Màu chạy tới đâu, hát tới đó.¦Sing as the colour moves.
Đục lỗ¦Fill the gaps
Vài từ bị che. Hát qua rồi chữ mới hiện.¦A few words are hidden. They appear after you sing them.
Thuộc lòng¦By heart
Chỉ còn chữ cái đầu của mỗi từ.¦Only the first letter of each word.
Một bài hát nghe mười lần không chán, nên từ tự vào đầu. Mỗi bài ba bước: nghe hiểu, bắt từ, rồi hát theo.¦You can hear a song ten times and still like it, so the words stay. Three steps for each song: understand, catch the words, sing along.
Bài hôm nay¦Today's song
Mở bài này¦Open this song
{} bài trên YouTube¦{} songs on YouTube
Video chính chủ, chạy ngay trong app.¦Official videos, playing right in the app.
Không thấy bài bạn thích?¦Can't find your song?
Tìm theo tên bài, ca sĩ¦Search by song or singer
Dán link YouTube của bạn¦Paste your YouTube link
Câu hay nói về âm nhạc¦Useful lines about music
Lên nhạc!¦Music on!
Hát ngay với app¦Sing with the app now
Ba bài do app tự viết. Chữ chạy đúng từng nốt, không cần khoá, không cần YouTube.¦Three songs made for this app. The words run on every note. No key, no YouTube needed.
Ca sĩ trả lời phỏng vấn¦Singers in interviews
Nghe họ kể chuyện viết bài, đi hát, rồi mở lại bài hát: thấy khác hẳn.¦Hear how they write and sing, then play the song again. It feels different.
Chưa có bài nào như vậy.¦No song like that yet.
Nhạc và lời của app¦Music and words by the app
Nghe và hiểu¦Listen and understand
Nghe từng câu ở dưới, nói theo. {}/6 câu¦Hear each line below and say it. {}/6 lines
Ba lần: chữ Việt, chữ Anh, rồi tắt chữ¦Three times: Vietnamese, English, then no words
Bắt từ¦Catch the words
Bắt được nhiều nhất {} trong 8 từ¦Best: {} of 8 words
Nghe thấy từ nào thì chạm từ đó¦Tap a word when you hear it
Hát theo¦Sing along
Đã hát {} lần{}¦Sung {} times{}
, thuộc lòng rồi¦, by heart
, qua mức Đục lỗ¦, past Fill the gaps
Karaoke: chữ đổi màu theo tiếng hát¦Karaoke: words change colour with the singing
Tám từ để bắt¦Eight words to catch
Chạm vào từ để nghe và lưu vào sổ. Biết trước mấy từ này thì nghe ra ngay.¦Tap a word to hear it and save it. Know these first and you'll hear them right away.
Kể về bài này¦Talk about this song
Nghe xong thì nói ra. Ba câu này dùng được cho mọi bài hát.¦Say something after you listen. These three sentences work for any song.
Nói chuyện với {} về bài này¦Talk with {} about this song
Lời bài hát¦Lyrics
Nghe đọc từng câu, bấm micro nói theo. Trơn miệng rồi hãy hát.¦Hear each line read out, tap the microphone and say it. Sing when it feels smooth.
Để ý khi nghe¦Notice while you listen
Nghe {} nói chuyện¦Hear {} speak
Cùng một người, lúc hát và lúc nói khác nhau thế nào?¦The same person singing and speaking: what's the difference?
Bài khác của app¦More songs from the app
Nghe thấy từ nào thì chạm ngay từ đó. Coi chừng: có bốn từ không nằm trong bài.¦Tap a word the moment you hear it. Careful: four words are not in the song.
Mở bài này trên YouTube¦Open this song on YouTube
Các từ¦Words
Bắt được {} trong 8 từ¦{} of 8 words caught
Tai thính!¦Sharp ears!
Nghe thêm nhé¦Listen again
Có {} từ không nằm trong bài.¦{} words are not in the song.
Không bắt nhầm từ nào.¦No wrong words.
Giờ hát theo được rồi.¦You can sing along now.
Nghe lại một lần nữa, từ nào vừa sót sẽ rõ hơn hẳn.¦Listen once more and the ones you missed will be much clearer.
Sang Hát theo¦Go to Sing along
Chơi lại¦Play again
Nghe lại chỗ có từ {}¦Hear the part with {}
, ở {}¦, at {}
từ đã chạm¦words tapped
Chủ bài này chỉ cho xem trên YouTube.¦The owner allows this song only on YouTube.
Mở trên YouTube¦Open on YouTube
Mức hát¦Singing level
Chưa có chữ chạy màu cho bài này thì cứ hát theo chữ của YouTube nằm ngay trong hình.¦No running words for this song yet, so sing with YouTube's own words in the picture.
Câu nào nhanh quá thì bấm Chậm, hoặc Lặp câu để hát đi hát lại đúng câu đó. Đeo tai nghe thì nghe rõ giọng mình hơn.¦If a line is too fast, tap Slow, or Repeat line to sing it again and again. Headphones help you hear your own voice.
Hát hết bài rồi¦You sang the whole song
Chọn bài khác¦Choose another song
Hay quá!¦So good!
Bạn đã hát bài này {} lần.¦You sang this song {} times.
Lần tới thử mức {}: {}¦Next time try {}: {}
Không cần nhìn chữ nữa, bài này là của bạn.¦No words needed now. This song is yours.
Hát lại, {}¦Sing again, {}
Chơi Bắt từ¦Play Catch the words
Kể chuyện¦Tell stories
Lịch sử¦History
Việt Nam¦Vietnam
nước¦countries
VIỆT NAM¦VIETNAM
Câu¦Question
Làm lại¦Try again
Đã đóng dấu!¦Stamped!
Trúng {} trong {}¦{} of {} right
Trúng {} trong {} {}. Con dấu {} đã nằm trong hộ chiếu của bạn.¦{} of {} {} right. The {} stamp is in your passport.
Đọc lại phần trên một lượt rồi thử lại, dễ hơn nhiều.¦Read the part above once more and try again. It gets much easier.
Xem hộ chiếu¦See my passport
Trúng rồi.¦Right!
Chưa trúng.¦Not this one.
{} tiếp theo¦Next {}
Văn hoá: {}¦Culture: {}
Đừng vội nói¦Better not to say
Hộ chiếu văn hoá¦Culture passport
Ghi tên của bạn¦Write your name
Đã có {} trong {} con dấu¦{} of {} stamps
Chưa có con dấu nào¦No stamps yet
Hiểu người ta sống thế nào thì nói chuyện mới trúng. Đi từng nước, học cách người ta chào, khen, nhờ, từ chối, rồi nhận con dấu vào hộ chiếu.¦Know how people live, and you'll know what to say. Go country by country, learn how they greet, praise, ask and say no, then get a stamp in your passport.
Hiểu tiếng Anh từ gốc¦English from its roots
Biết nó từ đâu ra thì thấy có lý, dễ nhớ và dễ thương hơn.¦When you know where it comes from, it makes sense and is easier to love.
Từ này ở đâu ra?¦Where is this word from?
Mỗi ngày một từ. Đoán xem ai đã mang nó vào tiếng Anh.¦One word a day. Guess who brought it into English.
Bốn nước nói tiếng Anh¦Four English-speaking countries
Hôm nay biết thêm một điều¦One more thing today
Mỗi ngày một điều, hôm nay ở {}.¦One thing a day, today from {}.
Tới lượt bạn kể¦Your turn to tell
Bạn nước ngoài nào cũng tò mò về Việt Nam. Đây là 12 câu hay bị hỏi nhất.¦Every foreign friend is curious about Vietnam. These are the 12 questions they ask most.
Nước¦Countries
Nghe người ta kể về nước mình¦Hear people talk about their own country
Người thật, chạy ngay trong app, có phụ đề Anh và Việt.¦Real people, right in the app, with English and Vietnamese subtitles.
Hai Ba Tư Năm Sáu Bảy¦Two Three Four Five Six Seven
nước {}¦{}
Bạn sẽ làm gì?¦What would you do?
{} tình huống. Trúng từ 3 trở lên là được đóng dấu vào hộ chiếu.¦{} situations. Get 3 or more to stamp your passport.
12 câu hỏi¦12 questions
Thử tài¦Quiz
Hiểu nhanh¦In short
Một ngày¦One day
Cách nói¦How to talk
Ăn gì¦Food
Đi đâu¦Places
Ngày vui¦Holidays
12 câu bạn nước ngoài hay hỏi¦12 questions foreign friends ask
Nên và không nên¦Do and don't
Nên¦Do
Không nên¦Don't
Hiểu trong một phút¦Understand it in one minute
Cách người ta nói chuyện¦How people talk
Đọc xong thì nghe câu mẫu, rồi nói theo. Câu mẫu đọc giọng Anh, giọng Úc thật thì nghe trong video cuối trang.¦Read, hear the model, then say it. The models use a British voice. Real Australian voices are in the videos below.
Đọc xong thì nghe câu mẫu, rồi nói theo.¦Read, hear the model, then say it.
Câu mình hay nói, người ta nghe khác¦What we say, and how it sounds to them
Nói lại cho trúng¦Say it the right way
Từ nghe hoài ở {}¦Words you hear a lot in {}
Chạm vào từ để xem cách đọc và lưu vào sổ.¦Tap a word to see how to say it and save it.
Ngày vui trong năm¦Holidays of the year
Người nước ngoài nói về Việt Nam¦Foreigners talk about Vietnam
Nghe người thật nói về {}¦Real people talk about {}
Tới lượt bạn kể về Việt Nam¦Your turn to talk about Vietnam
Đi tiếp: {}¦Next: {}
Tình huống¦Situation
Đọc chuyện của tiếng Anh¦Read the story of English
Vì vậy hôm nay:¦So today:
Các chặng¦Stages
Từ này từ đâu tới?¦Where is this word from?
10 từ, đoán xem ai đã mang nó vào tiếng Anh. Trúng từ 7 trở lên là được đóng dấu.¦10 words. Guess who brought each into English. Get 7 or more for a stamp.
Xem cả câu chuyện¦See the whole story
Nghe giọng {}: {}¦Hear it {}: {}
Giọng bạn đang học theo¦The accent you're learning
Viết khác một chút¦Small spelling differences
Đố tai: Anh hay Mỹ?¦Ear quiz: British or American?
10 câu. Nghe xong đoán người nói là người Anh hay người Mỹ. Trúng từ 8 trở lên là được đóng dấu.¦10 sentences. Listen and guess if the speaker is British or American. Get 8 or more for a stamp.
Vậy mình học giọng nào?¦So which accent should I learn?
Chọn một giọng để nói cho đều miệng, còn tai thì nghe cả hai. Mê phim Mỹ thì theo giọng Mỹ, mê Harry Potter hay bóng đá Anh thì theo giọng Anh. Giọng nào người ta cũng hiểu bạn.¦Choose one accent to speak, and listen to both. Love American movies? Go American. Love Harry Potter or English football? Go British. People will understand you either way.
Nghe hai giọng cạnh nhau¦Hear both side by side
Cùng một câu, bấm nút trái nghe người Anh, nút phải nghe người Mỹ.¦The same sentence. Left button for British, right button for American.
Xem người thật so hai giọng¦Watch real people compare them
Cùng một thứ, hai cái tên¦Same thing, two names
40 cặp từ. Chạm vào chữ nào là nghe đúng giọng nước đó.¦40 word pairs. Tap a word to hear it in that accent.
Cùng một chữ, đọc khác hẳn¦Same word, different sound
Chữ in hoa là chỗ nhấn mạnh.¦Capital letters show the stress.
Nói khác một chút¦Small differences in grammar
Nói kiểu nào người ta cũng hiểu, chỉ là quen tai hay không.¦People understand both. It's only what the ear is used to.
Một chữ, hai nghĩa¦One word, two meanings
Mấy chữ này dễ gây cười nhất.¦These cause the most laughs.
Con số và thói quen¦Numbers and habits
Nói một đằng, nghĩ một nẻo¦They say one thing and mean another
Nghe như: {}¦Sounds like: {}
Ý thật¦What they mean
Người Anh nói¦British people say
Người Mỹ nói¦Americans say
Người nổi tiếng dạy tiếng lóng, đổi giọng¦Famous people teach slang and swap accents
Đồ ăn, trường học, lối sống¦Food, school, way of life
Người này nói giọng nước nào?¦Where is this person from?
Bản đồ tiếng Anh¦Map of English
nước Mỹ¦USA
Nghe sẽ thấy¦What you'll hear
Chữ riêng của nơi này¦Words from this place
Thử nói¦Say it
đọc: {}¦say: {}
Nên biết:¦Good to know:
Nghe giọng thật¦Hear the real accent
Chạm vào một nơi để ghé thăm¦Tap a place to visit
Kéo ngang để xem cả thế giới.¦Drag sideways to see the whole world.
Mười hai nơi, mười hai giọng¦Twelve places, twelve accents
Hôm nay ghé {}. Câu mẫu đọc giọng chuẩn cho dễ nghe, giọng thật của từng nơi nằm trong video.¦Today, visit {}. The models use a standard voice. The real accents are in the videos.
Chữ này nghe ở đâu?¦Where do you hear this word?
8 chữ. Trúng từ 6 trở lên là được đóng dấu.¦8 words. Get 6 or more for a stamp.
Nghe nhiều giọng trong một video¦Many accents in one video
nghĩa là {}.¦means {}.
Trò chuyện với {} về chuyện này¦Talk with {} about this
Từ giờ app đọc mẫu bằng giọng Anh.¦The app now reads models in a British voice.
Từ giờ app đọc mẫu bằng giọng Mỹ.¦The app now reads models in an American voice.
Các phần trong trang¦Parts of this page
Một ngày ở {}¦One day in {}
Chạm vào giờ để xem người ta đang làm gì, và nói gì.¦Tap a time to see what people do and say.
Chọn giờ¦Choose a time
{} qua {} chặng¦{} in {} stages
Biết chuyện cũ thì hiểu vì sao người ta sống và nói như bây giờ.¦Know the past and you'll see why people live and talk the way they do.
Ăn gì ở {}¦Food in {}
Bấm loa nghe tên món, bấm micro tập gọi cho trúng.¦Tap the speaker for the name, tap the microphone to practise ordering.
Gọi món thì nói¦To order, say
Đi đâu ở {}¦Places in {}
Hỏi câu này là người ta kể cả buổi¦Ask this and they'll talk for hours
Người ta đùa kiểu này¦How they joke
Hỏi xong thì ngồi nghe. Lâu lâu đáp một tiếng: Really? No way!¦After you ask, sit and listen. Now and then say: Really? No way!
Sáu chuyện để kể cho bạn nước ngoài¦Six stories to tell your foreign friends
Câu ngắn, chữ dễ. Nghe hết một lượt, che chữ Anh, rồi nhìn tiếng Việt mà tự kể lại.¦Short sentences, easy words. Hear it all once, hide the English, then retell it from the Vietnamese.
Nghe cả chuyện¦Hear the story
Người nghe hay hỏi thêm¦People often ask next
Người nước ngoài sống và làm quen ở Việt Nam¦Foreigners living in Vietnam
Ăn uống ở Việt Nam¦Food in Vietnam
Đi đây đi đó¦Getting around
Hiện chữ Anh¦Show the English
Đã bỏ theo dõi {}.¦You unfollowed {}.
Đang theo dõi {}. Video và câu mới sẽ hiện ở trang Hôm nay.¦Following {}. New videos and lines will show up on Today.
Theo dõi {}¦Follow {}
{} video, {} nhóm¦{} videos, {} groups
Nghe và xem¦Listen and watch
Thể thao, máy móc¦Sports and machines
Hiểu thế giới¦Understand the world
Công nghệ và tiền bạc¦Technology and money
Sống mỗi ngày¦Everyday life
Bạn mê gì?¦What do you love?
Chạm trái tim ở điều bạn thích, bài học sẽ đi theo điều đó.¦Tap the heart on what you like, and your lessons follow it.
Theo sở thích của bạn¦From your interests
Chọn điều bạn mê¦Choose what you love
Phỏng vấn người nổi tiếng¦Interviews with famous people
Ca sĩ K-pop, diễn viên, cầu thủ nói tiếng Anh ngoài đời.¦K-pop singers, actors and footballers speaking English in real life.
Thích gì học đó. Chạm trái tim ở điều bạn mê, app gom sẵn câu hay nói, từ hay gặp và video người thật về điều ấy.¦Learn from what you love. Tap the heart, and the app gathers useful lines, common words and real videos about it.
{} sở thích, hơn {} video người thật nói tiếng Anh.¦{} interests, over {} videos of real people speaking English.
Văn hoá{}¦Culture{}
Hiểu người ta sống thế nào rồi học nói, dễ vào hơn nhiều.¦Know how people live, then learn to talk. It goes in much more easily.
Mê quá!¦Love it!
Thêm điều bạn mê¦Add what you love
Kể đi~¦Tell me~
Đang theo dõi¦Following
Theo dõi¦Follow
Câu người ta hay nói¦What people often say
Nghe, rồi bấm micro nói theo.¦Listen, then tap the microphone and say it.
Có người hỏi bạn¦Someone asks you
Nghe câu hỏi, tự trả lời thành tiếng trước, rồi mới mở câu mẫu.¦Hear the question, answer aloud first, then open the model.
Trò chuyện với {} về {}¦Talk with {} about {}
Câu hay nói¦Useful lines
Từ hay gặp¦Common words
Hỏi đáp¦Questions
Chạy ngay trong app, có phụ đề Anh và Việt.¦Plays right in the app, with English and Vietnamese subtitles.
Chạm vào từ để nghe, xem khẩu hình và lưu vào sổ.¦Tap a word to hear it, see the mouth shape and save it.
Nghe câu hỏi {}¦Hear question {}
Suỵt~¦Shh~
Người nổi tiếng nói chuyện ngoài đời: có ngập ngừng, có nói lại, có đùa. Đó là tiếng Anh thật nhất để luyện tai.¦Famous people in real talk: they pause, repeat and joke. That's the most real English for your ear.
Nghe sao cho vào¦How to listen well
Lần 1:¦Time 1:
tắt chữ, nghe xem người ta đang vui hay buồn, kể chuyện gì.¦no words on screen. Are they happy or sad? What's the story?
Lần 2:¦Time 2:
bật phụ đề Anh và Việt. Câu nào hay thì bấm Giải thích.¦turn on English and Vietnamese. When you like a line, tap Explain.
Lần 3:¦Time 3:
chọn một câu bạn thích, bấm Lặp câu rồi nói theo tới khi giống.¦choose one line, tap Repeat line and say it until it sounds the same.
Máy này chưa có giọng đọc tiếng Anh.¦This device has no English voice.
Giọng Claude đang tắt cho trang này. Chọn giọng khác trong Cài đặt.¦Claude's voice is off for this page. Choose another voice in Settings.
Micro đang bị chặn. Bấm micro lần nữa rồi chọn Cho phép.{}¦The microphone is blocked. Tap it again and choose Allow.{}
Không thấy hỏi thì đóng hẳn app rồi mở lại.¦If nothing asks you, close the app completely and open it again.
Trong ứng dụng Claude, trang này không được dùng micro. Bạn vẫn nói được bằng micro của bàn phím, hoặc mở trang bằng trình duyệt.¦Inside the Claude app this page can't use the microphone. You can still speak with the keyboard's microphone, or open the page in a browser.
Bạn đang mở trang trong ứng dụng khác ({}). Bấm dấu ba chấm, chọn mở bằng {} để dùng micro.¦This page is open inside another app ({}). Tap the three dots and open it in {} to use the microphone.
Micro chưa dùng được. Nếu bạn vừa bấm Cho phép, bấm micro lần nữa. Vẫn không được thì iPhone này chưa cho app ghim nhận giọng nói: hãy cập nhật iOS, hoặc mở trang bằng Safari để chấm từng từ. Ghi âm rồi nghe lại vẫn dùng được ở đây.¦The microphone isn't ready. If you just tapped Allow, tap it again. If it still fails, this iPhone doesn't let pinned apps hear speech: update iOS, or open the page in Safari. Recording and playback still work here.
Micro chưa dùng được. Nếu bạn vừa bấm Cho phép, bấm micro lần nữa. Nếu vẫn không được: mở trang bằng Safari, rồi vào Cài đặt iPhone, Cài đặt chung, Bàn phím, bật Đọc chính tả.¦The microphone isn't ready. If you just tapped Allow, tap it again. If it still fails: open the page in Safari, then iPhone Settings, General, Keyboard, turn on Dictation.
Micro chưa dùng được. Nếu bạn vừa bấm Cho phép, bấm micro lần nữa. Nếu vẫn không được: mở trang bằng Chrome, bấm biểu tượng bên trái thanh địa chỉ và cho phép Micro.¦The microphone isn't ready. If you just tapped Allow, tap it again. If it still fails: open the page in Chrome, tap the icon left of the address bar and allow the Microphone.
Không tìm thấy micro. Cắm tai nghe có mic hoặc kiểm tra máy có đang gọi điện không.¦No microphone found. Plug in a headset with a mic, or check if you are on a call.
Nhận giọng nói cần mạng. Kiểm tra mạng rồi bấm lại.¦Speech needs a network. Check it and tap again.
Thầy chưa nghe thấy gì. Nếu bạn đã nói to rồi thì đây là lỗi của iPhone: đóng hẳn app rồi mở lại. Hoặc vào Cài đặt, mục Micro, nhờ Google nghe giúp.¦I didn't hear anything. If you spoke loudly, this is an iPhone bug: close the app completely and open it again. Or go to Settings, Microphone, and let Google listen.
Thầy chưa nghe thấy gì. Đưa máy gần miệng hơn, nói to hơn một chút.¦I didn't hear anything. Hold the phone closer and speak a little louder.
Trình duyệt này không nhận tiếng Anh. Hãy dùng Chrome hoặc Safari.¦This browser can't hear English. Use Chrome or Safari.
Bấm micro lần nữa khi bạn sẵn sàng.¦Tap the microphone again when you're ready.
Micro bị ngắt giữa chừng. Bấm lại lần nữa.¦The microphone stopped. Tap it again.
thiếu¦missing
sai chính tả¦spelling
tên riêng, không chấm¦a name, not scored
Rất rõ¦Very clear
Rõ, còn vài từ¦Clear, a few words left
Nghe được, cần chậm hơn¦Understandable, go slower
Chậm lại, nói từng cụm¦Slow down, phrase by phrase
Hiện câu mẫu¦Show the model
Giọng mẫu¦Model voice
Đang ghi, bấm để dừng¦Recording, tap to stop
Ghi lại¦Record again
Đọc to câu trên, rồi gõ lại đúng những gì bạn vừa nói. Trên điện thoại: chọn bàn phím tiếng Anh rồi bấm micro của bàn phím.¦Say the sentence above, then type exactly what you said. On a phone: choose the English keyboard and tap its microphone.
Chấm¦Check
{}/{} từ đúng.¦{}/{} words right.
Azure đang chấm từng âm…¦Azure is checking every sound…
Thò đầu lưỡi giữa hai hàm răng, thổi hơi.¦Tongue between your teeth, blow air.
Lưỡi như trên, cổ họng rung.¦Same tongue, throat hums.
Chu môi: shhh.¦Round lips: shhh.
Chu môi, bật ra: ch.¦Round lips, let it pop: ch.
Chu môi, bật ra, cổ rung.¦Round lips, let it pop, throat hums.
Chu môi, cổ rung.¦Round lips, throat hums.
Khoé miệng kéo ngang, giữ dài.¦Lips wide, keep it long.
Thả lỏng môi, đọc ngắn.¦Relax your lips, keep it short.
Như i nhưng ngắn.¦Like ee, but short.
Há rộng, khoé miệng kéo ngang.¦Open wide, lips pulled sideways.
Hé miệng vừa.¦Mouth half open.
Miệng thả lỏng, bật ngắn như ă.¦Relaxed mouth, short and quick.
Âm lướt, như ơ rất nhẹ.¦A weak sound, very light.
Há miệng to, dài.¦Open big, keep it long.
Miệng tròn, há sâu.¦Round mouth, open deep.
Môi hơi chu, ngắn.¦Lips a little round, short.
Chu môi tròn, dài.¦Lips very round, long.
Môi hơi chu, giữ dài như ơ.¦Lips a little round, hold it long.
Từ e trượt lên i.¦Slide from e to i.
Từ a trượt lên i.¦Slide from a to i.
Từ a trượt sang u.¦Slide from a to u.
Môi tròn dần lại.¦Lips slowly get rounder.
Từ o trượt lên i.¦Slide from o to i.
Đầu lưỡi chạm lợi trên và giữ.¦Tongue tip up behind your teeth, and hold.
Cong lưỡi, không chạm gì.¦Curl your tongue, touch nothing.
Đầu lưỡi chạm lợi trên, hơi ra mũi.¦Tongue tip up, air through your nose.
Cuống lưỡi nâng, hơi ra mũi.¦Back of the tongue up, air through your nose.
Mím môi, hơi ra mũi.¦Lips closed, air through your nose.
Mím môi rồi bật hơi.¦Close your lips, then puff.
Mím môi, cổ rung.¦Close your lips, throat hums.
Răng trên chạm môi dưới, thổi hơi.¦Top teeth on your lower lip, blow air.
Răng trên chạm môi dưới, cổ rung.¦Top teeth on your lower lip, throat hums.
Đầu lưỡi chạm lợi trên, bật hơi.¦Tongue tip up, puff of air.
Đầu lưỡi chạm lợi trên, cổ rung.¦Tongue tip up, throat hums.
Khép răng, xì hơi.¦Teeth together, hiss.
Khép răng, cổ rung như tiếng ong.¦Teeth together, buzz like a bee.
Cuống lưỡi chặn rồi bật hơi.¦Back of the tongue stops the air, then puff.
Cuống lưỡi chặn, cổ rung.¦Back of the tongue stops the air, throat hums.
Thở ra nhẹ.¦Breathe out softly.
Chu môi rồi mở ra.¦Round your lips, then open.
Như i rồi trượt nhanh sang âm sau.¦Start with ee and slide fast to the next sound.
Nghe người thật nói từ này (YouGlish) {}¦Hear real people say this word (YouGlish) {}
Từ điển Cambridge {}¦Cambridge Dictionary {}
Bấm từng âm để xem khẩu hình.¦Tap each sound to see the mouth shape.
Từ này chưa có phiên âm sẵn. Bấm nghe hoặc mở từ điển.¦No phonetics for this word yet. Tap listen or open a dictionary.
từ gốc:¦base word:
Nói thử¦Try it
Nói từ này¦Say this word
Nghe trong phim, {} câu¦Hear it in films, {} lines
Đúng rồi, máy nghe ra ngay.¦Yes, the app heard it right away.
Máy nghe thành “{}”. Nói lại lần nữa.¦The app heard “{}”. Say it again.
Cho thầy nghe giọng bạn trước¦Let your teacher hear you first
Đây là giọng của bạn¦This is your voice
Thử ghi âm để nghe lại giọng mình¦Test recording to hear yourself
Bấm nút, chọn¦Tap the button, choose
Cho phép¦Allow
, rồi nói:¦, then say:
Bài nói nào bạn cũng nghe lại được giọng mình, ngay cạnh giọng mẫu.¦In every speaking lesson you can hear your voice right next to the model.
Bấm nút, nói một câu bất kỳ rồi ngừng. Máy phát lại ngay giọng của bạn.¦Tap the button, say anything, then stop. Your voice plays back at once.
Vào bài¦Start the lesson
Nghe lại giọng tôi¦Hear my voice
Bật micro¦Turn on the microphone
Ghi âm¦Record
Không có micro, tôi gõ tay¦No microphone, I'll type
Vào bài luôn¦Start right away
Lần đầu cho phép, trang có thể tự tải lại một lần. Khi đó bấm nút này lần nữa.¦The first time you allow it, the page may reload once. If so, tap this button again.
Đêm pháo hoa¦Night of fireworks
Hồ Gươm hoa đào¦Peach blossoms by the lake
Bình minh Hạ Long¦Ha Long sunrise
Ruộng bậc thang¦Rice terraces
Đèn lồng Hội An¦Hoi An lanterns
Sài Gòn chiều tà¦Saigon at dusk
Cực quang¦Northern lights
Sân khấu¦On stage
Sân bóng đêm hội¦Big match night
Phòng chơi game¦Game room
Đĩa nhạc¦Records
Trường quay¦Film set
Dạo vũ trụ¦Spacewalk
Kho vàng¦Gold store
Bạn robot¦Robot friend
Vòng sao¦Circle of stars
Đường chạy¦Running track
Đường ven biển¦Coast road
Vòng đá cổ¦Old stone circle
Làng cổ dưới trăng¦Old village under the moon
Thuyền Viking¦Viking ship
Lâu đài trên đồi¦Castle on the hill
Xưởng in cũ¦Old print shop
Nhà hát Shakespeare¦Shakespeare's theatre
Tấm bản đồ cũ¦Old map
Cuốn từ điển lớn¦The big dictionary
Bến cảng buổi sớm¦Early harbour
Nhà dán đầy chữ¦A home full of words
Cả thế giới nói hello¦The whole world says hello
TẾT 2027¦TET 2027
XUÂN 2027¦SPRING 2027
Hàng xóm mới¦New neighbours
Âm s, z ở cuối từ¦Final s and z
Người Việt hay nuốt âm này. Khép răng, đọc hết từ rồi để hơi xì ra thêm một nhịp: cup, cups.¦Vietnamese speakers often drop this one. Close your teeth, finish the word, then let a little air hiss out: cup, cups.
Âm t, d ở cuối từ¦Final t and d
Đầu lưỡi chạm lợi trên rồi chặn hơi lại. Không cần bật mạnh, nhưng phải có điểm dừng.¦Put your tongue tip up behind your teeth and stop the air. No need to push, but there must be a stop.
Âm th trong think¦The th in think
Thò đầu lưỡi ra giữa hai hàm răng, thổi hơi nhẹ. Cổ họng không rung.¦Put your tongue between your teeth and blow gently. Your throat does not hum.
Âm th trong this¦The th in this
Lưỡi đặt như trên, nhưng cổ họng phải rung. Đặt tay lên cổ để kiểm tra.¦Same tongue, but your throat must hum. Put a hand on your neck to check.
ship và sheep¦ship and sheep
sheep: kéo hai khoé miệng sang ngang như cười, giữ dài. ship: thả lỏng môi, đọc nhanh, nằm giữa i và ê.¦sheep: pull your lips wide like a smile and hold it long. ship: relax your lips and keep it short.
she và see¦she and see
Chu môi ra trước như đang bảo ai đó im lặng: shhh. Với s thì môi lại bẹt ra.¦Push your lips out like you're telling someone to be quiet: shhh. For s, make them flat again.
cheap và jeep¦cheap and jeep
Chu môi, đầu lưỡi chạm lợi trên rồi bật ra. ch không rung cổ, j thì rung.¦Round lips, tongue tip up, then let it pop. No hum for ch, hum for j.
Âm l ở cuối từ¦Final l
Hết từ, đưa đầu lưỡi lên chạm lợi trên và giữ ở đó. Đừng đổi thành n.¦At the end of the word, lift your tongue tip behind your teeth and keep it there. Don't turn it into n.
pack và back¦pack and back
Mím môi rồi bật hơi thật mạnh với p. Để tay trước miệng phải thấy hơi thổi ra.¦Close your lips, then puff hard for p. Put a hand in front of your mouth and feel the air.
bad và bed¦bad and bed
bad: há miệng rộng, khoé miệng kéo ngang. bed: miệng chỉ hé vừa.¦bad: open wide, lips pulled sideways. bed: mouth only half open.
thirteen và thirty¦thirteen and thirty
-teen: nhấn ở cuối và kéo dài. -ty: nhấn ở đầu, đọc ngắn.¦-teen: stress the end and make it long. -ty: stress the start and keep it short.
Nối âm¦Linking
Âm cuối của từ trước dính vào nguyên âm của từ sau. Đọc an apple như a-napple.¦The end of one word joins the vowel of the next. Say an apple like a-napple.
Nhấn và lướt¦Strong and weak
Từ mang nghĩa thì đọc rõ và dài. Từ nối như to, of, and, can, was thì lướt nhanh, nguyên âm thành ơ.¦Say the words that carry meaning clearly and long. Pass quickly over to, of, and, can, was, with a weak vowel.
Bạn đang ngồi ở đâu?¦Where are you sitting?
Mười phút nữa¦Ten minutes from now
Bữa ăn gần nhất¦Your last meal
Đồ trong túi hoặc trên bàn¦Things in your bag or on your desk
Một người bạn vừa gặp¦A friend you just met
Nhìn ra ngoài cửa sổ¦Look out of the window
Ngày hôm qua¦Yesterday
Nếu được nghỉ một ngày¦If you had a day off
Trả lời¦Answer
Lý do¦Reason
Ví dụ¦Example
Hỏi lại¦Ask back
Đổi chiếc áo khoác¦Changing a jacket
Bạn hỏi chuyện cuối tuần¦A friend asks about your weekend
Tranh luận vui¦A friendly debate
Hẹn nhau đi chơi¦Making plans
Hôm qua bạn đã làm gì? Kể từ sáng đến tối.¦What did you do yesterday? Tell it from morning to night.
Cuối tuần trước của bạn thế nào?¦How was your last weekend?
Kể về một bữa ăn gần đây: ăn gì, ở đâu, với ai.¦Talk about a recent meal: what, where, with whom.
Kể về một chuyến đi bạn nhớ.¦Talk about a trip you remember.
Kể về một lần bạn bị muộn. Vì sao, và sau đó thế nào?¦Talk about a time you were late. Why, and what happened next?
Ngày vui nhất của bạn trong tháng này là ngày nào? Vì sao?¦What was your happiest day this month? Why?
Dùng từ trong sổ¦Use words from my book
Mình nói gì cũng được. Hôm nay bạn đang nghĩ tới chuyện gì?¦We can talk about anything. What's on your mind today?
Nói tự do¦Free talk
Nói gì cũng được¦Anything you like
Chủ đề hôm nay¦Today's topic
Bài bạn chọn¦Your lesson
Chủ đề bạn chọn¦Your topic
Lần đầu gặp nhau¦Meeting for the first time
Làm quen với {}¦Meet {}
Hôm nay là dịp đặc biệt¦Today is special
Nói tiếp chuyện lần trước¦Go on from last time
Ngày cuối năm 2026 rồi! Mai là ngày đầu của năm bạn nói tiếng Anh.¦Last day of 2026! Tomorrow is day one of your English-speaking year.
Ngày cuối năm¦Last day of the year
Happy New Year! Ngày đầu của 2027, mở miệng nói một câu nào!¦Happy New Year! First day of 2027, say one sentence out loud!
Năm mới 2027¦New Year 2027
Hôm nay tiễn ông Táo. Kể cho ông nghe bạn nói tiếng Anh tới đâu rồi!¦The Kitchen Gods leave today. Tell them how well you speak English now!
Ông Công ông Táo¦Kitchen Gods' Day
Đêm nay giao thừa! Học sớm một chút rồi đón năm mới cùng cả nhà.¦It's New Year's Eve! Study a little early, then welcome the year with your family.
Đêm giao thừa¦Tet Eve
Chúc mừng năm mới Đinh Mùi! Khai bút bằng một câu tiếng Anh nha.¦Happy Lunar New Year! Start it with one English sentence.
Mùng 1 Tết¦First day of Tet
Mùng 2 Tết, học 15 phút thôi cũng được. Giữ được chuỗi là giỏi!¦Second day of Tet. 15 minutes is enough to keep your streak!
Món ngon ngày Tết¦Tet food
Mùng 3 rồi. Thử kể Tết nhà mình bằng tiếng Anh xem vui cỡ nào!¦Third day of Tet. Tell your family's Tet in English and see how fun it is!
Tết nhà bạn¦Tet at your home
Happy Valentine! Thử nói một câu dễ thương bằng tiếng Anh với ai đó.¦Happy Valentine's! Say something sweet to someone in English.
Ngày Valentine¦Valentine's Day
Mùng 8 tháng 3! Chúc người phụ nữ bạn thương: Happy Women's Day!¦It's March 8! Tell a woman you love: Happy Women's Day!
Ngày 8/3¦Women's Day
Giỗ Tổ được nghỉ! Học xong sớm rồi đi chơi cho đã nhé.¦A day off for Hung Kings' Day! Finish early, then go have fun.
Ngày nghỉ lễ¦Public holiday
Nghỉ lễ vui nhé! Đi đâu cũng mang theo 15 phút tiếng Anh nha.¦Happy holidays! Wherever you go, take 15 minutes of English with you.
Đi chơi dịp lễ¦Holiday trip
Quốc khánh vui vẻ! Nói một câu tiếng Anh trước rồi mình nghỉ lễ.¦Happy National Day! One English sentence first, then enjoy the holiday.
Quốc khánh¦National Day
Trung thu rồi! Ăn bánh, ngắm trăng, tối kể lại bằng tiếng Anh nha.¦Mid-Autumn Festival! Eat mooncakes, watch the moon, then tell it in English tonight.
Hôm nay 20/10! Gửi mẹ hoặc chị em bạn một câu chúc tiếng Anh nhé.¦It's October 20! Send your mum or sister a wish in English.
Ngày 20/10¦Vietnamese Women's Day
Boo! Halloween vui vẻ! Nói sai không đáng sợ, im lặng mới đáng sợ.¦Boo! Happy Halloween! Mistakes aren't scary, silence is.
Ngày Nhà giáo! Quà thầy thích nhất là nghe bạn nói thật nhiều.¦Teachers' Day! The best gift is hearing you talk a lot.
Ngày Nhà giáo¦Teachers' Day
Đêm Giáng sinh! Học nhanh một chút rồi đi chơi Noel nhé.¦Christmas Eve! Study fast, then go enjoy it.
Đêm Giáng sinh¦Christmas Eve
Merry Christmas! Quà hôm nay là một cảnh phim hay. Mở ra xem đi!¦Merry Christmas! Today's gift is a great movie scene. Open it!
Quà Giáng sinh¦Christmas gift
Ngày cuối của 2027! Vào Tiến bộ nghe lại giọng bạn hồi tháng 1 đi.¦Last day of 2027! Open Progress and hear your voice from January.
Nhìn lại năm 2027¦Looking back on 2027
Mình nói về gì?¦What shall we talk about?
Chủ đề hôm nay: {}¦Today's topic: {}
Đóng vai: gọi món, hỏi đường, phỏng vấn…¦Role-play: ordering, asking the way, interviews…
Nói bằng micro của bàn phím¦Speak with the keyboard microphone
Bấm vào ô chữ để bàn phím hiện ra.¦Tap the text box to open the keyboard.
Bấm giữ hình quả địa cầu, chọn¦Hold the globe key, choose
Bấm hình micro ở góc bàn phím, nói tiếng Anh, rồi bấm nút gửi.¦Tap the microphone in the corner of the keyboard, speak English, then tap send.
Chưa có bàn phím English?¦No English keyboard yet?
Vào Cài đặt của iPhone, Cài đặt chung, Bàn phím, Bàn phím, Thêm bàn phím mới, chọn English.¦Go to iPhone Settings, General, Keyboard, Keyboards, Add New Keyboard, and choose English.
Không thấy hình micro?¦No microphone icon?
Cũng trong mục Bàn phím đó, bật Đọc chính tả.¦In the same Keyboard page, turn on Dictation.
Đổi bàn phím sang tiếng Anh.¦Switch the keyboard to English.
Bấm hình micro trên bàn phím, nói, rồi bấm nút gửi.¦Tap the microphone on the keyboard, speak, then tap send.
Bạn đã hỏi Claude khá nhiều trong lúc này. Nghỉ vài phút rồi bấm lại.¦You have asked Claude a lot just now. Take a few minutes, then tap again.
Thầy không trả lời được nội dung này. Thử viết lại cách khác.¦Your teacher can't answer this. Try writing it another way.
Câu trả lời bị lỗi giữa chừng. Bấm thử lại.¦The answer broke off. Tap Try again.
Claude từ chối khoá này. Vào Cài đặt, mục Nối với Claude, dán lại khoá.¦Claude refused this key. Go to Settings, Connect to Claude, and paste it again.
Tài khoản Claude API đã hết tiền hoặc chạm mức chi đã đặt. Nạp thêm ở platform.claude.com rồi thử lại.¦Your Claude API account is out of money or at its limit. Add more at platform.claude.com, then try again.
Khoá này chưa được phép dùng bản Claude đang chọn. Chọn bản khác trong Cài đặt.¦This key can't use the chosen Claude model. Choose another one in Settings.
Khoá này không dùng được bản Claude nào đang có.¦This key can't use any current Claude model.
Không nối được tới Claude. Kiểm tra mạng rồi bấm lại.¦Can't reach Claude. Check your network and tap again.
Trình duyệt này không chạy được phần nối với Claude. Hãy cập nhật trình duyệt.¦This browser can't run the Claude connection. Please update it.
Claude đang bận. Bấm thử lại sau ít phút.¦Claude is busy. Try again in a few minutes.
Phiên đăng nhập Claude đã hết. Tải lại trang rồi thử lại.¦Your Claude sign-in has ended. Reload the page and try again.
Trang này chưa được phép hỏi Claude, nên phần chữa bài tự động đang tắt.¦This page isn't allowed to ask Claude, so automatic corrections are off.
Claude báo lỗi: “{}”.¦Claude says: “{}”.
Chưa hỏi được thầy. Kiểm tra mạng rồi bấm lại.¦Couldn't reach your teacher. Check your network and tap again.
thì¦tense
động từ¦verb
số nhiều¦plural
mạo từ¦article
giới từ¦preposition
trật tự từ¦word order
chọn từ¦word choice
đại từ¦pronoun
thiếu từ¦missing word
chính tả¦spelling
Không có lỗi nào đáng kể.¦No real mistakes.
Mẫu câu nên giữ¦Sentences to keep
Lần tới:¦Next time:
Thầy đang mở sổ chữa bài…¦Your teacher is opening the correction book…
Thầy đang đọc bài của bạn…¦Your teacher is reading your text…
{} soát nhanh năm chỗ người Việt hay quên.¦{} check five things Vietnamese speakers often forget.
Chép lời nhờ chữa bài¦Copy the request
Mở Claude rồi dán vào¦Open Claude and paste it
Thầy AI đang tắt trên máy này nên chưa chữa được ngay. Bật miễn phí ở nút dưới, hoặc tự¦The AI teacher is off on this device, so it can't correct this now. Turn it on for free with the button below, or
Claude chưa được bật cho trang này. Tự¦Claude is not on for this page. You can
Việc đã qua: động từ đã ở thì quá khứ chưa? (go, went)¦Past events: is the verb in the past? (go, went)
He, she, it: động từ đã thêm s chưa? (she works)¦He, she, it: does the verb have s? (she works)
Từ hai cái trở lên: danh từ đã thêm s chưa? (two friends)¦Two or more: does the noun have s? (two friends)
Trước danh từ đếm được số ít: đã có a, an, the hoặc my chưa?¦Before one countable thing: is there a, an, the or my?
Câu nào cũng có chủ ngữ và động từ chưa? (I am tired, không phải I tired)¦Does every sentence have a subject and a verb? (I am tired, not I tired)
Bật thầy miễn phí¦Turn on the free teacher
Ngôn ngữ của app¦App language
Chọn English thì nút bấm, tựa và lời hướng dẫn đổi sang tiếng Anh, cũng là một cách để mắt quen chữ. Nghĩa của câu và phụ đề vẫn có tiếng Việt.¦With English, buttons, titles and tips are in English. Meanings and subtitles still have Vietnamese to help you.
Tới nội dung chính¦Skip to content
Mục chính trên điện thoại¦Main tabs
Chi tiết¦Details
Chào buổi sáng, {}¦Good morning, {}
Chào buổi trưa, {}¦Good afternoon, {}
Chào buổi chiều, {}¦Good afternoon, {}
Chào buổi tối, {}¦Good evening, {}
Chào buổi khuya, {}¦Hello, night owl {}
Còn {} ngày học nữa thì {} tới.¦{} more study days until {} comes.
Vịt¦Duck
Én¦Swallow
Mùi¦Goat
Thầy của bạn¦Your teacher
Tôi đã nghe xong¦I finished it
{} trên {} huy hiệu. Gần tới nhất: {}. Còn {} nữa.¦{} of {} badges. Next one: {}. {} to go.
. Còn {} nữa.¦. {} to go.
. Còn {} ngày học nữa.¦. {} more study days.
. Còn {} giờ nữa.¦. {} more hours.
. Còn {} bài nữa.¦. {} more lessons.
. Còn {} từ nữa.¦. {} more words.
. Còn {} cảnh nữa.¦. {} more scenes.
. Còn {} cụm nữa.¦. {} more phrases.
. Cần {} câu có đo phản xạ, đang có {}.¦. You need {} timed answers and have {}.
hơn {} phút¦{} min more
hơn {} từ¦{} more words
hơn {} giờ¦{} h more
Quý {}¦Quarter {}
Mở miệng¦Open your mouth
Nói sai cũng nói. Nghe chậm, hiểu gần hết, lặp nhiều.¦Speak even with mistakes. Listen slowly, understand most of it, repeat a lot.
Trả lời một câu hỏi trong {} giây¦Answer a question in {} seconds
Nối câu¦Join sentences
Từ một câu thành ba câu: trả lời, lý do, ví dụ.¦From one sentence to three: answer, reason, example.
Nói {} phút không dừng quá {} giây¦Talk for {} minutes with no stop over {} seconds
Kể việc đã qua, xoay xở khi đi xa, nghe người thật nói.¦Talk about the past, get by when you travel, hear real people.
Kể một câu chuyện {} giây¦Tell a {}-second story
Bàn phim, kế hoạch, ý kiến. Nghe tốc độ thật.¦Talk about films, plans and opinions. Listen at real speed.
Trò chuyện {} phút liền¦Chat for {} minutes without stopping
Tự giới thiệu và kể một ngày của mình trong {} phút, không nhìn giấy.¦Introduce yourself and tell your day in {} minutes, no notes.
Nói về {} sở thích, lý do thích, và hỏi ngược lại người đối diện.¦Talk about {} hobbies, say why, and ask the other person back.
Tả một người thân: ngoại hình, tính cách, một kỷ niệm nhỏ.¦Describe someone in your family: looks, character, one small memory.
Gọi món, hỏi về món ăn và giới thiệu một món Việt cho người nước ngoài.¦Order, ask about dishes and introduce a Vietnamese dish to a foreigner.
Nói mình làm gì, một ngày làm việc ra sao, thích và không thích điều gì.¦Say what you do, how your work day goes, what you like and don't like.
Hỏi giá, hỏi cỡ, đổi hàng và so sánh hai món đồ.¦Ask prices and sizes, exchange things and compare two items.
Tự xoay xở ở sân bay, khách sạn, hỏi đường; kể về một chuyến đi.¦Get by at airports and hotels, ask the way, tell about a trip.
Nói mình thấy thế nào, vì sao; đưa ra và nhận lời khuyên.¦Say how you feel and why. Give and take advice.
Kể một câu chuyện có mở đầu, chuyện xảy ra và kết thúc, trong {} giây.¦Tell a story with a beginning, a middle and an end, in {} seconds.
Kể nội dung một bộ phim và nói mình nghĩ gì về nó.¦Tell the story of a film and what you think of it.
Nói về kế hoạch năm tới, vì sao quan trọng và sẽ làm thế nào.¦Talk about next year's plans, why they matter and how you'll do them.
Nêu ý kiến, cho lý do và ví dụ, phản biện lịch sự trong {} phút.¦Give an opinion, reasons and examples, and disagree politely for {} minutes.
Giới thiệu bản thân¦Introducing myself
Buổi sáng của tôi¦My morning
Kể trọn một ngày¦One whole day
Tôi thích gì¦What I like
Vì sao tôi thích¦Why I like it
Rủ ai đó đi chơi¦Inviting someone out
Tán chuyện về sở thích¦Chatting about hobbies
Gia đình tôi¦My family
Tả tính cách¦Describing character
Người bạn thân¦A close friend
Kể một kỷ niệm¦Telling a memory
Món tôi thích¦Food I like
Gọi món ở quán¦Ordering food
Giới thiệu món Việt¦Introducing Vietnamese food
Nấu một món đơn giản¦Cooking something simple
Tôi làm nghề gì¦What I do
Đồng nghiệp và công việc¦Work and workmates
Nhờ giúp và trả lời¦Asking for help and answering
Phỏng vấn đơn giản¦A simple interview
Hỏi giá, hỏi cỡ¦Asking prices and sizes
So sánh hai món đồ¦Comparing two things
Mua online¦Shopping online
Đổi trả hàng¦Returns and exchanges
Hỏi đường¦Asking the way
Ở sân bay, khách sạn¦At the airport and hotel
Kể một chuyến đi¦Telling about a trip
Lên kế hoạch chuyến đi¦Planning a trip
Tôi thấy thế nào¦How I feel
Đi khám¦Seeing a doctor
Cho lời khuyên¦Giving advice
Thói quen lành mạnh¦Healthy habits
Hôm qua của tôi¦My yesterday
Hồi tôi còn nhỏ¦When I was little
Chuyện buồn cười¦A funny story
Kể chuyện có cảm xúc¦Telling it with feeling
Phim tôi thích¦Films I like
Kể nội dung phim¦Telling the story of a film
Nhạc và YouTube¦Music and YouTube
Khen, chê, giới thiệu¦Praise, criticise, recommend
Cuối tuần này¦This weekend
Năm tới¦Next year
Nếu… thì…¦If… then…
Ước mơ lớn¦Big dreams
Đồng ý, không đồng ý¦Agree and disagree
Cho lý do và ví dụ¦Reasons and examples
Nói chuyện {} phút liền¦Talking for {} minutes
Hiện tại đơn; always, usually, sometimes, never¦Present simple; always, usually, sometimes, never
Tính từ tả người; have/has; so sánh hơn¦Adjectives for people; have/has; comparatives
Hiện tại tiếp diễn; have to, need to, can¦Present continuous; have to, need to, can
So sánh hơn, so sánh nhất; too / enough¦Comparatives, superlatives; too / enough
Quá khứ đơn (went, saw, stayed); giới từ chỉ nơi chốn¦Past simple (went, saw, stayed); prepositions of place
should / shouldn’t; feel + tính từ¦should / shouldn’t; feel + adjective
Quá khứ đơn và quá khứ tiếp diễn; first, then, after that¦Past simple and past continuous; first, then, after that
It’s about…; I think / I found it + tính từ¦It’s about…; I think / I found it + adjective
be going to / will; want to, hope to; câu điều kiện loại 1¦be going to / will; want to, hope to; first conditional
I think… because…; However; hiện tại hoàn thành¦I think… because…; However; present perfect
Làm quen người mới¦Meeting someone new
Tán chuyện sở thích¦Chatting about hobbies
Gọi đồ ở quán cà phê¦Ordering at a café
Đồng nghiệp mới¦A new workmate
Phỏng vấn xin việc nhẹ¦An easy job interview
Nhận phòng khách sạn¦Checking in at a hotel
Đi khám bệnh¦At the doctor's
Bàn về một bộ phim¦Talking about a film
Bạn cùng sở thích¦A friend with the same hobby
Sorry để cho lịch sự¦Sorry, just to be polite
Không phải nhận lỗi, chỉ là nhường nhau một chút.¦You're not saying it's your fault. You're just being kind.
Buổi sáng, sinh hoạt¦Mornings and routines
Ở nhà¦At home
Ăn uống, quán xá¦Food and eating out
Mua sắm, tiền bạc¦Shopping and money
Đi lại, du lịch¦Getting around and travel
Sức khoẻ, cảm xúc¦Health and feelings
Bạn bè, gặp gỡ¦Friends and meeting up
Điện thoại, phim, mạng¦Phone, films, internet
Nêu ý kiến, đáp lời¦Opinions and replies
Đón khách, nhà hàng¦Guests and restaurants
Giấy tờ, văn phòng, luật¦Papers, office, law
YouTube. Họ đọc rồi chừa chỗ cho bạn nói theo. Bắt đầu ở đây cho dễ.¦YouTube. They read, then leave space for you. An easy place to start.
YouTube. Đi ăn, trả hàng, dọn nhà, đi chơi. Nói theo cả hai vai.¦YouTube. Eating out, returning things, cleaning, going out. Say both parts.
YouTube. Luyện cho câu liền một hơi, lên xuống như người bản xứ.¦YouTube. Say whole sentences in one breath, up and down like a native speaker.
YouTube. Giọng thật, tốc độ thật. Để dành khi miệng đã quen.¦YouTube. Real voices, real speed. Keep this for later.
{}: tập {} phút, chuyện gia đình, hội thoại đời thường¦{}: {}-minute episodes, family stories, everyday talk
({}): tập {} phút, chuyện gia đình, hội thoại đời thường¦({}): {}-minute episodes, family stories, everyday talk
({}): câu ngắn, hình nói hộ lời¦({}): short lines, the pictures tell the story
({}): thoại rõ, nhiều cảm xúc¦({}): clear lines, lots of feeling
({}): giọng Anh lịch sự, chậm rãi¦({}): polite British voices, nice and slow
({}): nói nhanh nhưng toàn câu dùng được hằng ngày¦({}): fast, but every line is useful daily
({}): gia đình, công việc, đùa cợt¦({}): family, work, jokes
({}): Phim sitcom làm riêng cho người học, nói chậm, có cốt truyện.¦({}): A sitcom made for learners, slow speech, a real story.
({}): Tập {} phút, câu ngắn, từ vựng gia đình lặp lại nhiều.¦({}): {}-minute episodes, short lines, family words again and again.
({}): Người dạy vừa nói vừa vẽ, chỉ hình; hiểu được mà không cần dịch.¦({}): The teacher talks and draws, so you understand without translating.
({}): Tin tức và truyện đọc chậm, câu rõ ràng.¦({}): News and stories read slowly in clear sentences.
({}): Quay đời thường, nói chậm và rõ, giải thích ngay trong cảnh.¦({}): Real life, slow and clear, explained in the scene.
Truyện kể theo cấp độ¦Stories by level
({}): Truyện ngắn đọc chậm có chữ chạy theo; hợp để nghe trước khi ngủ.¦({}): Short stories read slowly with words on screen. Good before bed.
({}): Hai người trò chuyện {} phút, có từ vựng và bản chữ.¦({}): Two people chat for {} minutes, with vocabulary and a transcript.
({}): Phỏng vấn đường phố có phụ đề; người thật nói tốc độ thật.¦({}): Street interviews with subtitles. Real people, real speed.
({}): Hội thoại và cụm từ đời thường, dễ bắt chước.¦({}): Everyday talk and phrases, easy to copy.
({}): Hoạt hình {} phút, nội dung hay; để dành cho nửa cuối năm.¦({}): {}-minute cartoons with great content. Keep them for later in the year.
Bài nghe ngắn vài phút, nói chậm và rõ, từ A1 đến B2.¦Short lessons, slow and clear, from A1 to B2.
Học ngay tại quán cà phê, siêu thị, sân bay ở Mỹ.¦Lessons in real American cafés, supermarkets and airports.
Tiếng Anh Mỹ đời thường: gọi món, đi chợ, chuyện trò.¦Everyday American English: ordering, shopping, small talk.
Vlog giọng Anh nói chậm, nghe rất dễ chịu.¦Slow British vlogs, very easy to listen to.
Vlog và những cuộc trò chuyện 20 phút giọng Anh, tốc độ thật.¦British vlogs and 20-minute chats at real speed.
Đi dạo các thành phố nước Anh, vừa đi vừa nói cho dễ hiểu.¦Walks around British cities, with talk that's easy to follow.
Lauren nói giọng Úc đời thường: quán cà phê, chợ, tàu xe.¦Lauren speaks everyday Australian: cafés, markets, trains.
Hỏi chuyện người thật ngoài đường ở Anh.¦Real people on the street in the UK.
Luyện nói theo từng câu, giọng Úc rõ ràng.¦Speak along line by line, with a clear Australian voice.
Cách nói tự nhiên và cách nghe người bản xứ nói nhanh.¦Natural English and how to hear fast native speech.
Học qua phim và chương trình nổi tiếng, có giảng từng câu.¦Learn from famous films and shows, explained line by line.
Giọng Mỹ: nối âm, nhấn nhá, mổ xẻ lời thoại phim.¦American accent: linking, stress, film lines taken apart.
Người nổi tiếng và chuyên gia trả lời câu hỏi, nói tốc độ thật.¦Famous people and experts answer questions at real speed.
Ca sĩ K-pop¦K-pop singers
Thần tượng nói tiếng Anh thật ngoài đời: có người lớn lên ở nước ngoài, có người tự học như bạn.¦Idols speaking real English: some grew up abroad, some taught themselves like you.
Diễn viên châu Á¦Asian actors
Người từ Việt Nam, Hồng Kông, Malaysia, Hàn Quốc nói tiếng Anh theo giọng của mình mà cả thế giới nghe.¦From Vietnam, Hong Kong, Malaysia and Korea: their own accents, and the whole world listens.
Diễn viên Mỹ, Anh, Úc, Canada¦American, British, Australian and Canadian actors
Nghe đủ giọng: Mỹ, Anh, Úc, Canada, rồi cả giọng Israel, Tây Ban Nha.¦Many accents: American, British, Australian, Canadian, and even Israeli and Spanish.
Ca sĩ hát tiếng Anh¦Singers in English
Biết người ta nghĩ gì khi viết bài hát, nghe lại bài đó thấy khác hẳn.¦Know what they felt when they wrote it, and the song sounds new.
Bài phát biểu đáng nghe¦Speeches worth hearing
Nói chậm, rõ, có ngừng nghỉ. Hợp để tập nói theo từng câu.¦Slow and clear, with pauses. Good for speaking along.
Cầu thủ¦Footballers
Trả lời ngắn, câu hay lặp lại sau mỗi trận.¦Short answers, the same phrases after every match.
Đúng mùa này¦Right for the season
Năm mới, Giáng sinh. Mở lên là thấy không khí ngay.¦New Year and Christmas. Press play and feel it.
Chậm và rõ¦Slow and clear
Hát chậm, rõ từng chữ. Mới bắt đầu thì chọn ở đây.¦Slow singing, every word clear. Start here.
Tình ca¦Love songs
Câu ngắn, lặp nhiều, dễ thuộc.¦Short lines, lots of repeats, easy to learn.
Bài hát kể chuyện¦Story songs
Nghe như đọc một truyện ngắn. Nghe xong thử kể lại.¦Like a short story. Listen, then try to retell it.
Tiếp sức¦Lift me up
Cho những hôm học mãi không vào.¦For days when nothing goes in.
Nhún nhảy¦Dance
Nhanh hơn một chút. Bắt được nhịp là bắt được chữ.¦A little faster. Catch the beat and you catch the words.
Gia đình, bạn bè¦Family and friends
Hát cho những người mình thương.¦Songs for the people you love.
Nhạc phim¦Film songs
Xem phim rồi thì nghe càng dễ hiểu.¦Easier when you know the film.
Ca sĩ Anh¦British singers
Quen tai với giọng Anh: Adele, Coldplay, Elton John.¦Get used to British voices: Adele, Coldplay, Elton John.
Gốc¦Roots
Khắp nơi¦Worldwide
Chuyện của tiếng Anh¦The story of English
Tiếng Anh khắp thế giới¦English around the world
Anh Anh và Anh Mỹ¦British and American English
Nước Mỹ¦The USA
Nước Anh¦The UK
Nước Úc¦Australia
Kể về Việt Nam¦Talk about Vietnam
Xứ Wales¦Wales
Miền Nam Mỹ¦The American South
Miền Nam nước Mỹ¦The American South
Hồng Kông¦Hong Kong
Ý¦Italy
Ả Rập¦Arabic
Nhật Bản¦Japan
Hàn Quốc¦Korea
Pháp¦France
Đức¦Germany
Hà Lan¦Netherlands
Khi chưa có tiếng Anh¦Before English
Những người từ bên kia biển¦People from across the sea
Người Viking lên bờ¦The Vikings land
Ba trăm năm vua nói tiếng Pháp¦300 years of French-speaking kings
Máy in và những chữ câm¦Printing and silent letters
Shakespeare và nhà hát tròn¦Shakespeare and the round theatre
Lên thuyền sang Mỹ¦On a ship to America
Hai người viết từ điển¦Two dictionary makers
Chữ của cả thế giới¦Words from everywhere
Tiếng Anh là của cả bạn¦English is yours too
Nhóm nam¦Boy groups
Nhóm nữ¦Girl groups
Siêu anh hùng¦Superheroes
Ngôi sao nước Anh, nước Úc¦British and Australian stars
Ngôi sao gốc Á¦Asian stars
Huyền thoại¦Legends
Sau máy quay¦Behind the camera
Hiểu và tập làm nhạc¦How music is made
World Cup {}, Việt Nam, luật chơi¦World Cup {}, Vietnam, the rules
Món Việt¦Vietnamese food
Tập làm bếp¦Learning to cook
Thử thách và cười¦Challenges and laughs
Pha ở nhà¦Coffee at home
Cà phê Việt Nam¦Vietnamese coffee
Vẽ hình trên sữa¦Latte art
Gọi món cho đúng¦Ordering it right
Nghề pha chế¦Being a barista
Cà phê với cơ thể¦Coffee and your body
Trước chuyến đi¦Before the trip
Nhật Bản, Singapore¦Japan, Singapore
Đi một mình¦Travelling alone
Điện thoại¦Phones
Internet và máy tính¦Internet and computers
Con chip và tương lai¦Chips and the future
{} câu hỏi, trong túi có gì¦{} questions, what's in the bag
Mặc cho đẹp¦Dressing well
Thảm đỏ¦The red carpet
Làm ra cái áo, đôi giày¦How clothes and shoes are made
Game đang hot¦Hot games
Người chơi, người làm¦Players and makers
Game từ đâu ra¦Where games come from
Dạy cún¦Training a puppy
Hiểu loài chó¦Understanding dogs
Mèo¦Cats
Chuyện ấm lòng¦Heart-warming stories
Đọc được nhiều hơn¦Read more
Nhà văn nói¦Writers talk
Sách nói về thói quen, tiền bạc¦Books on habits and money
Nên đọc cuốn nào¦What to read
Lên Mặt Trăng và xa hơn¦To the Moon and beyond
Sống trên trạm vũ trụ¦Life on the space station
Hố đen, Sao Hoả và vũ trụ rộng lớn¦Black holes, Mars and the big universe
Yoga, giãn cơ¦Yoga and stretching
Tập tại nhà¦Workouts at home
Chạy¦Running
Bơi¦Swimming
Tập cùng ngôi sao¦Work out with stars
Tập vẽ¦Learning to draw
Hiểu tranh¦Understanding paintings
Chụp ảnh¦Photography
Gọi vốn, thuyết phục¦Pitching
Người sáng lập¦Founders
Phỏng vấn xin việc¦Job interviews
Tiếp thị¦Marketing
Chuyện các hãng lớn¦Big company stories
Nghệ sĩ Việt nói tiếng Anh¦Vietnamese artists speaking English
Gốc Việt, hát ở Mỹ¦Vietnamese roots, singing in the US
Gốc Việt ở Hollywood¦Vietnamese roots in Hollywood
V-pop và bài hát tiếng Anh¦V-pop and songs in English
Thời xa xưa¦Long ago
Nước Anh, nước Mỹ¦Britain and America
Thế kỷ vừa qua¦The last century
Chuyện nhỏ mà hay¦Small but great stories
Bản đồ và các nước¦Maps and countries
Thiên nhiên dữ dội¦Wild nature
Cuba và Mỹ¦Cuba and the US
Donald Trump và nước Mỹ¦Donald Trump and America
Chiến sự¦War news
Hiểu chính trị từ đầu¦Politics from the start
Vàng¦Gold
Bắt đầu đầu tư¦Starting to invest
Người giàu nói gì¦What rich people say
Tiền chạy thế nào¦How money moves
Giá nhà¦House prices
Mua và thuê¦Buying and renting
Vào nhà người ta xem¦Home tours
Nhà nhỏ, sửa nhà¦Small homes, fixing up
Mới nhất¦The newest
Hiểu AI từ đầu¦AI from the start
AI ngoài đời¦AI in real life
Cung hoàng đạo¦Zodiac signs
Bát tự, tử vi¦Chinese astrology
Tuổi con giáp¦The twelve animals
Phong thuỷ, bài, chỉ tay¦Feng shui, cards, palms
Âm dương, giấc mơ, điều kiêng¦Yin and yang, dreams, taboos
Bóng rổ¦Basketball
Đua xe, võ, chạy¦Racing, fighting, running
Thế vận hội¦The Olympics
Thú trên cạn¦Land animals
Dưới biển¦Under the sea
Chim, ong và cây¦Birds, bees and trees
Cơ thể mình¦Your body
Bộ não và ngoại ngữ¦The brain and languages
Thử là biết¦Try it and see
Hỏi trời hỏi đất¦Big questions
Hài độc thoại¦Stand-up
Tiếng Anh cũng buồn cười¦English is funny too
Mr. Bean và phim hài¦Mr. Bean and comedy films
Chơi cùng ngôi sao¦Games with stars
Người nổi tiếng làm đẹp¦Celebrity beauty
Chăm da¦Skin care
Trang điểm và tóc¦Make-up and hair
Vẻ đẹp qua thời gian¦Beauty through time
Hiểu cái xe¦How cars work
Học lái¦Learning to drive
Lái thử xe mới¦Test drives
Top Gear và Việt Nam¦Top Gear and Vietnam
Nhà máy xe¦Car factories
Bài nói cả thế giới nghe¦Talks the world heard
Thói quen¦Habits
Tự tin¦Confidence
Nhẹ lòng¦Peace of mind
Lời của người nổi tiếng¦Words from famous people
Gặp gia đình Brown¦Meeting the Browns
Woody gặp Buzz¦Woody meets Buzz
Cứ bơi tiếp¦Just keep swimming
Lá thư¦The letter
Hộp sô-cô-la¦A box of chocolates
Tiệm bán ghế¦The chair shop
Ngập phòng tắm¦The flooded bathroom
Nhân viên chậm nhất¦The slowest clerk
Gấu nâu¦Brown bear
Xin việc trong sân bay¦A job at the airport
Bôi sáp, lau sáp¦Wax on, wax off
Moana gặp Maui¦Moana meets Maui
Rachel có việc làm¦Rachel gets a job
Mứt cam¦Marmalade
Đến Pizza Planet¦Off to Pizza Planet
Người bạn đầu tiên¦The first friend
Cả nhà đi đường xa¦A family road trip
Buddy gặp bố¦Buddy meets his dad
Món tráng miệng của Rachel¦Rachel's dessert
Rời sân bay¦Leaving the airport
Thuỷ triều mang gì đến?¦What will the tide bring?
Xin chữ ký¦Getting an autograph
Con ghét chỗ này¦I hate it here
Joey không chia đồ ăn¦Joey doesn't share food
Ngôi nhà đồ chơi¦The toy house
Hai điều về mình¦Two things about me
Ở nhà hàng¦At the restaurant
Hộp sô-cô-la, bản dài¦A box of chocolates, long cut
Rachel nghỉ việc¦Rachel quits
Nguyên liệu bí mật¦The secret ingredient
Gặp Mary¦Meeting Mary
Khiêng ghế lên cầu thang¦A sofa on the stairs
Một chiếc bánh kẹp¦One sandwich
Chiếc xe DeLorean¦The DeLorean
Bạn mới ở trường¦A new friend at school
Tháng lương đầu tiên¦The first pay cheque
Buổi phỏng vấn¦The interview
Ngày đầu vào cấp ba¦First day of high school
Công thức hạnh phúc¦The happiness equation
Ai ăn bánh kẹp của Ross?¦Who ate Ross's sandwich?
Cái gì cũng là kung fu¦Everything is kung fu
Cách đi tàu của Sheldon¦Sheldon takes the train
Đánh giá nhân viên¦The staff review
Lần đầu ngủ nhà bạn¦First sleepover
Chạy thử cỗ máy thời gian¦Testing the time machine
Chỉ là một cô gái¦Just a girl
Mẹo giữ lớp¦Keeping the class quiet
Quyết định sai¦The wrong choice
Bữa tối nhại giọng¦A dinner of funny voices
Cả nhà nói dối¦The whole family lies
Tôi đã tạo ra lửa¦I have made fire
Ăn ở nhà hàng sang¦A fancy restaurant
Cảnh mở đầu cả phim¦How the film begins
Làm quen với Penny¦Meeting Penny
Buổi sáng một mình¦A morning alone
Anna gặp Olaf¦Anna meets Olaf
George đi mẫu giáo¦George goes to preschool
Ngủ đông¦The winter sleep
Hoá ra mình là người¦I'm a human!
Chào mừng đến làng Xì Trum¦Welcome to the Smurf village
Gặp Xì Trum¦Meeting the Smurfs
Kẹt trong máy giặt¦Stuck in the washing machine
Cho các con đi ngủ¦Putting the kids to bed
Chào buổi sáng cả xóm¦Good morning, neighbours
Trước gương phòng tắm¦At the bathroom mirror
Lại là ngày hôm qua¦Yesterday again
Có hàng xóm mới¦New neighbours next door
Ngồi nhầm chỗ của Sheldon¦In Sheldon's seat
Sheldon nhường chỗ¦Sheldon gives up his seat
Căn hộ bừa bộn¦The messy flat
Monica cầu toàn¦Monica wants it perfect
Mẹo dọn nhà của Monica¦Monica's cleaning tips
Dọn nhà cho Joey¦Cleaning for Joey
Rachel bày bừa¦Rachel makes a mess
Căn hộ mới của Joey¦Joey's new flat
Đòi lại căn hộ¦Winning the flat back
Ross đi phun da nâu¦Ross gets a spray tan
Chiếc nón phân loại¦The Sorting Hat
Đọc cho đúng: Leviosa¦Say it right: Leviosa
Nhóm Plastics¦The Plastics
Ngày đầu ở trường luật¦First day of law school
Thử làm người lớn¦Trying to be a grown-up
Đi xem trường mới¦Visiting a new school
Va vào người nổi tiếng¦Bumping into a star
Bộ đồ của anh đâu?¦Where is my suit?
Công thức bánh quy bí mật¦The secret cookie recipe
Hộp bánh giao nhầm¦The wrong cheesecake
Ai cũng đến trễ¦Everyone is late
Lễ Tạ ơn đầu tiên¦The first Thanksgiving
Lễ Tạ ơn trong thùng gỗ¦Thanksgiving in a box
Kẹt đầu trong gà tây¦Head in the turkey
Bánh flan sinh nhật¦Birthday flan
Làm kem¦Making ice cream
Măng tây phép thuật¦Magic asparagus
Bữa tối của Buddy¦Buddy's dinner
Bữa sáng của Buddy¦Buddy's breakfast
Người bánh gừng¦The gingerbread man
Làm bánh¦Baking
Huy hiệu nấu ăn¦The cooking badge
Xe đạp bánh mì¦The bread bike
Mùa hái quả¦Fruit-picking time
Mưa bánh burger¦Raining burgers
Chiếc bánh khổng lồ¦The giant pancake
Ăn nhầm phần của bố¦Eating Dad's food
Bữa ăn nhà Addams¦Dinner with the Addams family
Lần đầu đến quán Việt¦First time at a Vietnamese place
Học nấu rất nhanh¦Learning to cook fast
Tôi thích ăn¦I love to eat
Pizza ở Napoli¦Pizza in Naples
Sô-cô-la ngon¦Good chocolate
Thử một viên¦Try one
Cây kem trả đũa¦Ice cream revenge
Mặt đầy kem bánh¦Cake on the face
Em không ăn cà chua¦I don't eat tomatoes
Tiệc này là của em¦This party is for you
Sinh nhật¦The birthday
Chiếc ghế kết bạn¦The buddy bench
Tình bạn là gì?¦What is friendship?
Ông bà của Holly¦Holly's grandparents
Về nhà mới¦A new home
Góc của Pooh và Piglet¦Pooh and Piglet's corner
Gặp lại cô Lucy¦Seeing Lucy again
Bà cố nhớ lại¦Great-grandma remembers
E.T. gọi về nhà¦E.T. phones home
Andy đi học xa¦Andy goes to college
Xin lỗi con gái¦Saying sorry to my daughter
Hàng xóm trong nhà đồ chơi¦Neighbours in the toy house
Sau trận động đất¦After the earthquake
Bữa tối cả nhà¦Family dinner
Tam gặp cả nhà¦Tam meets the family
Bỏ nhà đi¦Leaving home
Gặp mẹ của Sheldon¦Meeting Sheldon's mum
Quà Ngày của Cha¦A Father's Day gift
Ngày bố bỏ đi¦The day Dad left
Devi và bố¦Devi and her dad
Hai bữa tiệc sinh nhật¦Two birthday parties
Phụ trách ly và đá¦In charge of cups and ice
Nói nhầm tên¦The wrong name
Ếch trong bữa sáng¦A frog at breakfast
Bố mẹ bị trả về¦Parents sent back
Đi tìm bố¦Looking for Dad
Ngồi bàn ông bà¦At the grandparents' table
Dustin không biết nói dối¦Dustin can't lie
Remy và bố¦Remy and his dad
Em trai mới¦A new baby brother
Đám cưới¦The wedding
Belle ở lại thay bố¦Belle stays for her father
Nhóm bạn đồng hành¦The fellowship
Bố đúng, con sai¦Dad's right, I'm wrong
Một gia đình yêu thương¦A loving family
Lần đầu được gọi là bố¦Called Dad for the first time
Đọc lời cầu nguyện¦Saying grace
Ra mắt mẹ bạn trai¦Meeting his mother
Kể về bạn trai¦Talking about a boyfriend
Mia là công chúa¦Mia is a princess
Ông Khăn Giấy¦Mr. Napkin Head
Vậy thì cô ở lại¦Then you're staying
Làm lành với Auggie¦Making up with Auggie
Muffin mở hộp¦Muffin's unboxing
Gọi video¦A video call
Đồ Rê Mi¦Do Re Mi
Joey trả lời phỏng vấn¦Joey's interview
Buổi thử vai hỏng¦A bad audition
Quảng cáo son¦Lipstick commercial
Vai 19 tuổi¦Playing a 19-year-old
Bài hát Smelly Cat¦The Smelly Cat song
Tôi làm tin lớn mà¦I do big news
Hậu trường Robin Sparkles¦Behind Robin Sparkles
Nhắc chuyện phim cũ¦Talking about old films
Đóng quảng cáo¦Making a commercial
Học bằng bài hát¦Learning with a song
Bài hát không ai biết¦The song no one knows
Tony Stark đến nhà Peter¦Tony Stark visits Peter
Đây là Internet¦This is the internet
Phỏng vấn qua mạng¦An online interview
Nội quy ở Google¦Rules at Google
Rachel đi xin việc¦Rachel looks for work
Ngày đầu đi làm¦First day at work
Cháy!¦Fire!
Chandler nghỉ việc¦Chandler quits
Cho Joseph nghỉ việc¦Letting Joseph go
Joey ở Las Vegas¦Joey in Las Vegas
Cắt tóc kiếm tiền¦Haircuts for money
Lau cửa kính¦Washing windows
Bị cho nghỉ việc¦Losing the job
Nhà tù đổi khác¦A different prison
Làm tốt lắm, heo con¦That'll do, pig
Tôi biết giả giọng¦I can do voices
Cây bút màu xanh¦The blue pen
Có gì vui đâu?¦What's so funny?
Được nhận việc¦Getting the job
Vì sao cô vắng lâu thế?¦Why were you away so long?
Cái hộp Internet¦The internet box
Thầy dạy thay¦The substitute teacher
Chiếc ghế tụt¦The sinking chair
Becky bật khóc¦Becky cries
Ngày chụp ảnh¦Picture day
Buổi nói chuyện của Brent¦Brent's talk
Huy hiệu vũng nước¦The puddle badge
Trò đoán¦A guessing game
Chiếc chìa khoá¦The key
Huy hiệu người tuyết¦The snowman badge
Mưa không ra chơi được¦Too rainy to play
Ngày chuột chũi¦Groundhog Day
Xếp hình¦Building blocks
Cây đàn phép¦The magic xylophone
Chơi với George¦Playing with George
Mưa rơi¦Rain
Bố muốn con thắng¦Dad wants a win
Những thứ mình thích¦My favourite things
Mềm ơi là mềm¦So soft!
Joey học tiếng Pháp¦Joey learns French
Trò đố vui¦The quiz game
Kể tên 50 bang¦Name all 50 states
Joey và sách bách khoa¦Joey and the encyclopedia
Lớp văn học¦The literature class
Joey đóng tủ ti vi¦Joey builds a TV unit
Nhà bóng¦The ball pit
Bạn đá cho đội nào?¦Who do you play for?
Giảng về bóng bầu dục¦Football explained
Chọn nhân vật¦Choosing a character
Tập võ¦Karate class
Món quà khó xử¦An awkward gift
Tập nhảy¦Learning to dance
Vào trại hè¦Off to summer camp
Đi xem bóng đá¦At the football match
Huy hiệu mua sắm¦The shopping badge
Đi trung tâm thương mại¦To the mall
Mua vé số¦Lottery tickets
Không đủ tiền ăn tối¦No money for dinner
Đi Costco¦A trip to Costco
Xin tiền tiêu vặt¦Asking for pocket money
Hẻm Xéo¦Diagon Alley
Đi mua quần áo¦Clothes shopping
Gói quà¦Gift wrapping
Sao tiền đi chợ cao thế?¦Why is the food bill so high?
Đi Bắc Cực¦To the North Pole
Dỗ chú ngựa Maximus¦Calming Maximus
Toà tháp cao nhất¦The tallest tower
Chuyến đi biển hỏng¦The failed beach trip
Từ Hy Lạp về¦Back from Greece
Sheldon học lái xe¦Sheldon learns to drive
Giành chỗ đỗ xe¦The parking spot fight
Đi học trong bão tuyết¦To school in a snowstorm
Lạc trong sân bay¦Lost at the airport
Sân ga 9¾¦Platform 9¾
Ở nhà ga Grand Central¦At Grand Central Station
Trên bãi biển lạ¦On a strange beach
Bông hoa Vivisteria¦The Vivisteria flower
Đồ miễn phí ở khách sạn¦Free things at the hotel
Bữa tối khoang hạng nhất¦First-class dinner
Elmo ngủ trưa¦Elmo's nap
Bụng tròn¦A round tummy
Đáng để tan chảy¦Worth melting for
Tạm biệt E.T.¦Goodbye, E.T.
Những tấm bìa trước cửa¦Cards at the door
Nói thật với bạn ấy đi¦Tell her the truth
Bài hát khi ốm¦A song for sick days
Phòng cấp cứu¦The emergency room
Răng quá trắng¦Teeth too white
Điểm kém đầu tiên¦The first bad grade
Gloria cần đeo kính¦Gloria needs glasses
Monica không chịu nhận là ốm¦Monica says she isn't sick
Không ai tốt cả¦Nobody's perfect
Gặp lại người yêu cũ¦Seeing an ex again
Giá như¦If only
Mong đó là anh¦I hoped it was you
Nụ hôn đầu¦The first kiss
Lola bị ốm¦Lola is sick
Anh có đồng ý không?¦Will you marry me?
Ba chú heo con¦The three little pigs
Ông ma Nick¦Nearly Headless Nick
Bẫy trộm¦Traps for thieves
Lotso lộ mặt thật¦Lotso shows his true face
Ra toà¦In court
Cháu là phù thuỷ¦You're a wizard
Gặp Dobby¦Meeting Dobby
Dobby tự do¦Dobby is free
Tên em là Matilda¦My name is Matilda
Miếng phô mai bị nguyền¦The cursed cheese
Em bé từ đâu ra?¦Where do babies come from?
Gặp lại bạn cũ¦Meeting an old friend
Bố hồi còn trẻ¦When Dad was young
Chim cánh cụt cướp tàu¦Penguins take the ship
Những lá thư tình¦The love letters
Sophie gặp Barney¦Sophie meets Barney
Judy lên thành phố¦Judy moves to the city
Rachel tròn 30¦Rachel turns 30
Rachel sắp sang Paris¦Rachel is going to Paris
Xin mẹ cho đi đại học¦Asking Mum about college
Thi quốc tịch¦The citizenship test
Giấc mơ của Po¦Po's dream
Giữ lấy ước mơ¦Protect your dream
Tôi sẽ vào Harvard¦I'm going to Harvard
Đây không phải ước mơ của anh¦This isn't my dream
Ký hợp đồng hẹn hò¦The dating contract
Hãy là phép màu¦Be the miracle
Lựa chọn của Charlie¦Charlie's choice
Thế nào mới là thịt nướng?¦What is a real barbecue?
Bộ râu mới của Phil¦Phil's new moustache
Lời khuyên của Barney¦Barney's advice
Ý kiến của con bò¦A cow's opinion
Nick và Judy cãi nhau¦Nick and Judy fight
Máy phát hiện nói dối¦The lie detector
Tôi không nói dối được¦I can't lie
Bruce gặp Chúa¦Bruce meets God
Bài nói của Gloria¦Gloria's speech
Tôi có tiếng nói¦I have a voice
Cãi nhau vì chuyện gì?¦What are they fighting about?
, {} phút¦, {} min
Khẩu hình: {}, {} phút¦Mouth shapes: {}, {} min
Mở khẩu hình: {}, {} phút¦Open mouth shapes: {}, {} min
Bắt chuyện rất nhanh, khen rất nhiều, muốn gì thì nói thẳng.¦Quick to chat, quick to praise, and they say what they want.
Lịch sự, nói vòng, hay đùa tỉnh bơ. Nghe giọng điệu mới biết người ta nghĩ gì.¦Polite, indirect, with a dry sense of humour. Listen to the tone to know what they think.
Thoải mái, ghét khoe khoang, gì cũng rút ngắn.¦Relaxed, no showing off, and every word gets shorter.
Sáng đầu năm, tiệc đã tàn, vẫn chúc nhau còn hy vọng.¦New Year's morning, the party is over, and people still wish each other hope.
Hài¦Comedy
Vào học hôm nay¦Joined today
việc bạn thường làm¦something you often do
Mở file vừa tải bằng ứng dụng Lịch. Trên iPhone, bấm¦Open the file you just downloaded in your Calendar app. On iPhone, tap
Phút học mỗi tuần. mục tiêu {} phút¦Study minutes per week. Goal {} min
Phút học mỗi ngày. mục tiêu {} phút¦Study minutes per day. Goal {} min
VOA Learning English · Bài {}, cấp {} · giọng Mỹ · {} · {}¦VOA Learning English · Lesson {}, level {} · American accent · {} · {}
giọng Mỹ¦American accent
giọng Anh¦British accent
giọng Úc¦Australian accent
giọng Bắc Mỹ¦North American accent
giọng quốc tế¦international accents
giọng Ireland¦Irish accent
giọng Hàn¦Korean accent
Giọng Mỹ.¦American accent.
Giọng Anh.¦British accent.
Giọng Úc.¦Australian accent.
Giọng Bắc Mỹ.¦North American accent.
Cảnh phim · giọng {} · {} · {}¦Movie scene · {2}, {} accent · {3}
. Từ {} đến {} tháng {}.¦. {}–{}/{}.
giọng Mỹ.¦American accent.
giọng Anh.¦British accent.
giọng Úc.¦Australian accent.
giọng Bắc Mỹ.¦North American accent.
Đang có: {} ngày học, {} giờ, chuỗi {} ngày (dài nhất {}), {} lần đo trình độ, {} video đã lưu, {} cụm từ, {} lỗi đã ghi.¦You have {} study days, {} hours, a {}-day streak (best {}), {} level tests, {} saved videos, {} phrases and {} mistakes.
{} ngày học, {} giờ, chuỗi {} ngày (dài nhất {}), {} lần đo trình độ, {} video đã lưu, {} cụm từ, {} lỗi đã ghi.¦{} study days, {} hours, a {}-day streak (best {}), {} level tests, {} saved videos, {} phrases and {} mistakes.
Cỡ chữ {}%¦Text size {}%
trên {} huy hiệu. Gần tới nhất: {}. Còn {} nữa.¦of {} badges. Next one: {}. {} to go.
trên {} huy hiệu. Gần tới nhất: {}. {}¦of {} badges. Next one: {}. {}
T2¦Mon
T3¦Tue
T4¦Wed
T5¦Thu
T6¦Fri
T7¦Sat
CN¦Sun
Giọng Hàn¦Korean accent
Giọng quốc tế¦International accents
Giọng Ireland¦Irish accent
Giọng Bắc Mỹ¦North American accent
Giọng Úc¦Australian accent
Có giọng thu sẵn và câu mẫu. Hai người đầu hợp với chủ đề tháng này: {}.¦With recorded voices and model answers. The first two fit this month's topic: {}.
Hai người đầu hợp với chủ đề tháng này: {}.¦The first two fit this month's topic: {}.
Vì sao có chữ câm? Vì sao con bò là cow mà thịt bò là beef? Mười chặng, đọc xong thấy tiếng Anh có lý hẳn.¦Why are there silent letters? Why is the animal a cow but the meat is beef? Ten short stages, and English starts to make sense.
Cùng một thứ mà hai cái tên, cùng một chữ mà hai cách đọc. Nghe hai giọng cạnh nhau là thấy ngay.¦One thing with two names, one word with two sounds. Hear both accents side by side.
Scotland, Ireland, Singapore, Ấn Độ, Jamaica… Mỗi nơi một giọng, một câu chào, vài chữ không đâu có.¦Scotland, Ireland, Singapore, India, Jamaica… Each has its own accent, its own hello and its own words.
Thoải mái, ít câu nệ, rút ngắn mọi từ và gọi ai cũng là mate.¦Relaxed and informal. They shorten every word and call everyone mate.
Lịch sự có tiếng, hay nói sorry, tự hào vì có rất nhiều nền văn hoá.¦Famous for being polite, quick to say sorry, proud of their many cultures.
Bạn nước ngoài nào cũng hỏi về nước mình. Chuẩn bị sẵn vài câu là nói mãi không hết chuyện.¦Every foreign friend asks about your country. Prepare a few sentences and you'll never run out of things to say.
App có thêm giao diện tiếng Anh: vào Cài đặt, mục Ngôn ngữ của app, chọn English. Nghĩa và phụ đề vẫn có tiếng Việt¦The app now speaks English too: Settings, App language. Meanings and subtitles keep their Vietnamese
Cấp độ¦Levels
Lên nào!¦Let's go!
Mở ở cấp {}. Còn {} điểm nữa.¦Opens at level {}. {} more points to go.
Những tiếng đầu tiên¦Your very first words
Tai mở dần¦Your ears are waking up
Dám mở miệng¦Brave enough to speak
Bắt chuyện được rồi¦You can start a chat
Kể chuyện có duyên¦You tell a good story
Xem phim bằng tai¦You watch films with your ears
Bật ra không cần dịch¦No translating in your head
Nói trôi chảy, tự tin¦You speak with ease
Đi đâu cũng nói được¦You can talk anywhere
Huyền thoại Fluentia¦A Fluentia legend
Cấp {}, còn {} điểm¦Level {}, {} points to go
Cấp {}, cao nhất¦Level {}, the top
{} điểm.¦{} points.
Còn {} điểm nữa lên cấp {}.¦{} more to reach level {}.
Bạn đang ở cấp cao nhất.¦You are at the top level.
Thử thách hôm nay¦Today's challenges
Ba việc ngắn, chừng 5 phút. Mỗi việc 5 điểm, xong cả ba được {} điểm.¦Three short tasks, about 5 minutes. 5 points each, {} points for all three.
Mười cấp, mười lần mở quà¦Ten levels, ten gifts
Mỗi cấp mở thêm con vật và phụ kiện cho hình đại diện. Chạm vào hình đã mở để dùng.¦Each level opens new animals and accessories for your avatar. Tap an open one to wear it.
Bạn đang ở đây¦You are here
Đã mở¦Open
Từ {} điểm¦From {} points
Điểm từ đâu ra¦Where points come from
Mỗi phút học, 1 điểm¦Each minute of study, 1 point
Mỗi ngày học, 10 điểm¦Each study day, 10 points
Mỗi huy hiệu, 50 điểm¦Each badge, 50 points
Thử thách mỗi ngày¦Daily challenges
tới {} điểm một ngày¦up to {} points a day
{} huy hiệu¦{} badges
Đổi hình đại diện¦Change avatar
Xem huy hiệu¦See badges
Nghe 3 phút¦Listen for 3 minutes
Xem một cảnh phim¦Watch a film scene
Luyện tai một bài¦Do one ear drill
Chép một đoạn phim¦Write down a film clip
Nói theo 5 câu¦Shadow 5 sentences
Phản xạ 5 câu¦5 quick replies
Nói 40 từ ra miệng¦Say 40 words out loud
Trò chuyện 3 lượt¦Chat for 3 turns
Ôn 5 từ¦Review 5 words
Đọc một bài ngắn¦Read a short text
Viết một trang nhật ký¦Write a diary page
{} trên {} phút¦{} of {} minutes
{} trên {} cảnh¦{} of {} scene
{} trên {} bài¦{} of {} done
{} trên {} đoạn¦{} of {} clip
{} trên {} câu¦{} of {} sentences
{} trên {} từ¦{} of {} words
{} trên {} lượt¦{} of {} turns
{} trên {} trang¦{} of {} page
{} trên 3¦{} of 3
Đủ {} điểm¦All {} points
Xong cả ba thử thách hôm nay: thêm {} điểm.¦All three challenges done today: {} more points.
Xong {} trên 3 thử thách hôm nay: thêm {} điểm.¦{} of 3 challenges done today: {} more points.
Fluentia giờ có mười cấp độ. Tính cả những gì bạn đã học, bạn đứng ngay cấp {}. Quà của bạn đây, chạm vào hình nào là dùng luôn hình đó.¦Fluentia now has ten levels. Counting everything you have learned, you start at level {}. Here are your gifts: tap one to wear it.
Bạn vừa lên cấp. Bara mừng quá! Quà của bạn đây, chạm vào hình nào là dùng luôn hình đó.¦You just leveled up. Bara is so happy! Here are your gifts: tap one to wear it.
Hình đại diện mới¦New avatars
Phụ kiện mới¦New accessories
Phụ kiện¦Accessories
Học tiếp thôi¦Keep learning
Xem mười cấp¦See all ten levels
Đã đổi hình đại diện.¦Avatar changed.
Không đội gì¦Nothing on
Hình {}, mở ở cấp {}¦Avatar {}, opens at level {}
Dùng hình {}¦Use avatar {}
{}% đường lên cấp tiếp theo¦{}% of the way to the next level
Mười cấp độ và quà: học là có điểm, lên cấp thì mở thêm hình đại diện và phụ kiện, mỗi ngày ba thử thách nhỏ chừng 5 phút¦Ten levels and gifts: studying earns points, each level opens new avatars and accessories, and there are three 5-minute challenges a day
Nơ hồng¦Pink bow
Nơ hồng, mở ở cấp {}¦Pink bow, opens at level {}
Dùng hình Nơ hồng¦Use Pink bow
Kính tròn¦Round glasses
Kính tròn, mở ở cấp {}¦Round glasses, opens at level {}
Dùng hình Kính tròn¦Use Round glasses
Mũ len¦Woolly hat
Mũ len, mở ở cấp {}¦Woolly hat, opens at level {}
Dùng hình Mũ len¦Use Woolly hat
Nơ cổ¦Bow tie
Nơ cổ, mở ở cấp {}¦Bow tie, opens at level {}
Dùng hình Nơ cổ¦Use Bow tie
Tai nghe¦Headphones
Tai nghe, mở ở cấp {}¦Headphones, opens at level {}
Dùng hình Tai nghe¦Use Headphones
Hoa cài tai¦Flower
Hoa cài tai, mở ở cấp {}¦Flower, opens at level {}
Dùng hình Hoa cài tai¦Use Flower
Mũ lưỡi trai¦Baseball cap
Mũ lưỡi trai, mở ở cấp {}¦Baseball cap, opens at level {}
Dùng hình Mũ lưỡi trai¦Use Baseball cap
Khăn quàng¦Scarf
Khăn quàng, mở ở cấp {}¦Scarf, opens at level {}
Dùng hình Khăn quàng¦Use Scarf
Mũ tốt nghiệp¦Graduation cap
Mũ tốt nghiệp, mở ở cấp {}¦Graduation cap, opens at level {}
Dùng hình Mũ tốt nghiệp¦Use Graduation cap
Kính râm¦Sunglasses
Kính râm, mở ở cấp {}¦Sunglasses, opens at level {}
Dùng hình Kính râm¦Use Sunglasses
Nón lá¦Vietnamese nón lá
Nón lá, mở ở cấp {}¦Vietnamese nón lá, opens at level {}
Dùng hình Nón lá¦Use Vietnamese nón lá
Mũ đầu bếp¦Chef's hat
Mũ đầu bếp, mở ở cấp {}¦Chef's hat, opens at level {}
Dùng hình Mũ đầu bếp¦Use Chef's hat
Mũ cao bồi¦Cowboy hat
Mũ cao bồi, mở ở cấp {}¦Cowboy hat, opens at level {}
Dùng hình Mũ cao bồi¦Use Cowboy hat
Mặt nạ siêu nhân¦Superhero mask
Mặt nạ siêu nhân, mở ở cấp {}¦Superhero mask, opens at level {}
Dùng hình Mặt nạ siêu nhân¦Use Superhero mask
Mũ phù thuỷ¦Wizard hat
Mũ phù thuỷ, mở ở cấp {}¦Wizard hat, opens at level {}
Dùng hình Mũ phù thuỷ¦Use Wizard hat
Mũ phi hành gia¦Astronaut helmet
Mũ phi hành gia, mở ở cấp {}¦Astronaut helmet, opens at level {}
Dùng hình Mũ phi hành gia¦Use Astronaut helmet
Vòng nguyệt quế¦Laurel wreath
Vòng nguyệt quế, mở ở cấp {}¦Laurel wreath, opens at level {}
Dùng hình Vòng nguyệt quế¦Use Laurel wreath
Vòng thiên thần¦Halo
Vòng thiên thần, mở ở cấp {}¦Halo, opens at level {}
Dùng hình Vòng thiên thần¦Use Halo
Vương miện¦Crown
Vương miện, mở ở cấp {}¦Crown, opens at level {}
Dùng hình Vương miện¦Use Crown
Huy chương vàng¦Gold medal
Huy chương vàng, mở ở cấp {}¦Gold medal, opens at level {}
Dùng hình Huy chương vàng¦Use Gold medal
Phim, tiếng và hội thoại Let's Learn English và English in a Minute: VOA Learning English, learningenglish.voanews.com, thuộc phạm vi công cộng. App chỉ cắt phim thành từng cảnh và dịch nghĩa.¦Films, audio and dialogues of Let's Learn English and English in a Minute: VOA Learning English, learningenglish.voanews.com, public domain. The app only cuts them into scenes and adds translations.
Mở ở cấp {}¦Opens at level {}
Phim một phút¦One-minute films
Mỗi phim một thành ngữ, người thật nói. Lên một cấp thì mở thêm hai phim.¦One idiom per film, spoken by real people. Each new level opens two more.
1 phút thôi~¦Just a minute~
Mỗi phim một thành ngữ người Mỹ nói hằng ngày, chưa tới một phút, có phụ đề Anh và Việt. Xem xong thì nói một câu của chính bạn.¦Each film teaches an idiom Americans use every day, in under a minute, with English and Vietnamese subtitles. Afterwards, say a sentence of your own.
Phim của bạn¦Your films
Bạn đã học {} trên {} thành ngữ.¦You've learned {} of {} idioms.
Bạn đang ở cấp {}, mở được {} phim.¦You're at level {} with {} films open.
Sắp mở¦Opening soon
Còn {} điểm nữa lên cấp {}. Mỗi cấp mở thêm hai phim.¦{} more points to reach level {}. Each level opens two more films.
Mỗi phút học là 1 điểm, xong ba thử thách trong ngày thêm {} điểm.¦Every minute of study is 1 point. Finish all three daily challenges for {} more.
Xem cấp độ của bạn¦See your level
Phim đã mở¦Open films
Nói như người trong phim¦Say it like the film
Giờ tới chuyện của bạn¦Now make it yours
Trong câu nhớ có¦Be sure to use
Nói câu của bạn¦Say your sentence
Giấu câu mẫu¦Hide the example
Bí? Xem câu mẫu¦Stuck? See an example
Nói to câu của bạn, rồi gõ lại đây.¦Say your sentence out loud, then type it here.
Nghe câu mẫu¦Listen to the model
Hay lắm. Bạn vừa dùng thành ngữ này cho chuyện của mình.¦Great. You just used this idiom about your own life.
Máy chưa nghe thấy “{}”. Nói lại chậm hơn một chút nhé.¦The app didn't catch “{}”. Try again a little more slowly.
Shadowing phim này¦Shadow this film
Chép chính tả phim này¦Dictation with this film
Kể cho Bara nghe¦Tell Bara about it
Phim một phút khác¦Another one-minute film
Trang gốc của VOA¦Original page at VOA
Phim thưởng mới¦New bonus films
Xem cả {} phim¦See all {} films
Mỗi cấp mở thêm con vật, phụ kiện và hai phim một phút. Chạm vào hình đã mở để dùng.¦Each level opens new animals, accessories and two one-minute films. Tap an unlocked picture to use it.
Thành ngữ¦Idiom
Phim thưởng theo cấp độ: 20 phim một phút, mỗi phim một thành ngữ do người thật nói, lên một cấp mở thêm hai phim¦Bonus films by level: 20 one-minute films, one idiom each, spoken by real people. Every level opens two more
Bạn gặp một người bạn ngoài đường. Chào rồi hỏi thăm một câu.¦You meet a friend on the street. Say hi and ask how things are.
Kể một việc với bạn là dễ như ăn kẹo.¦Tell us about something that is really easy for you.
Bạn rủ đi ăn tối. Hãy để người kia chọn món.¦You're going out for dinner. Let the other person choose the food.
Bạn đang đói. Rủ một người bạn đi ăn nhanh cái gì đó.¦You're hungry. Ask a friend to go and eat something quick.
Nhắn sếp xin nghỉ một buổi vì bạn thấy không khoẻ.¦Tell your boss you need a day off because you don't feel well.
Bạn của bạn sắp lên sân khấu. Chúc bạn ấy một câu.¦Your friend is about to go on stage. Wish them luck.
Nói với bạn cùng nhà rằng bạn mệt và đi ngủ đây.¦Tell your housemate you're tired and going to bed.
Bạn vừa gặp lại một người bạn cũ. Nói rằng đã lâu lắm rồi hai người chưa gặp.¦You run into an old friend. Say it has been a very long time.
Bạn sắp chia tay một người bạn. Dặn bạn ấy giữ liên lạc.¦You're saying goodbye to a friend. Ask them to keep in contact.
Kể về một người hay nằm dài xem phim cả ngày.¦Tell us about someone who lies around watching films all day.
Bạn là cú đêm hay người dậy sớm? Nói một câu về mình.¦Do you stay up late or get up early? Say one sentence about yourself.
Bạn của bạn chọn món mãi không xong. Giục bạn ấy một câu.¦Your friend can't decide what to order. Hurry them up.
Bạn của bạn vừa có một ngày tệ. An ủi bạn ấy.¦Your friend has had a bad day. Cheer them up.
Kể một việc bạn phải chịu khổ mới làm được.¦Tell us about something you had to work hard for.
Kể bạn hay bắt chuyện với người lạ bằng cách nào.¦Tell us how you start talking to strangers.
Cả nhóm đã mệt. Bạn đề nghị hôm nay nghỉ ở đây.¦Your team is tired. Suggest stopping for today.
Bạn nhìn ra cửa sổ thấy mưa rất to. Nói với bạn mình.¦You look out of the window and it's raining hard. Tell your friend.
Kể một món đồ bạn thấy đắt cắt cổ.¦Tell us about something that was far too expensive.
Kể lần gần đây bạn chơi vui hết cỡ.¦Tell us about the last time you had great fun.
Nói rằng bạn và một người bạn nghĩ giống nhau về một chuyện.¦Say that you and a friend agree about something.
Đường đi học¦School road
Đường đi làm¦Work road
đường đi học¦the school road
đường đi làm¦the work road
trạm¦stops
12 chuyện bạn sẽ gặp thật ở trường. Mỗi trạm chừng 7 phút: nghe, nói theo, tự đáp, rồi nhập vai.¦12 real situations at school. Each stop takes about 7 minutes: listen, speak along, answer, then play the part.
12 chuyện bạn sẽ gặp thật ở chỗ làm. Mỗi trạm chừng 7 phút: nghe, nói theo, tự đáp, rồi nhập vai.¦12 real situations at work. Each stop takes about 7 minutes: listen, speak along, answer, then play the part.
Vào trạm {}¦Go to stop {}
Được {} trong {} sao¦{} of {} stars
Nói được ở trường mà không run¦Speak up at school without nerves
Nói được ở chỗ làm mà không run¦Speak up at work without nerves
Bạn đã tới đích!¦You made it!
Xong 12 trạm là tới đích.¦Finish 12 stops to get here.
Giờ quay lại trạm nào cũng được, lần này kể chuyện của chính mình.¦Go back to any stop, and this time tell your own story.
Bạn đi học hay đi làm?¦At school or at work?
Hai con đường riêng, mỗi đường 12 trạm¦Two separate roads, 12 stops each
Đường đi học, trạm {} trong 12¦School road, stop {} of 12
Đường đi làm, trạm {} trong 12¦Work road, stop {} of 12
Đường đi học, đủ 12 trạm¦School road, all 12 stops
Đường đi làm, đủ 12 trạm¦Work road, all 12 stops
. Đường đi học, trạm {} trong 12, năm câu hỏi, chừng 7 phút.¦. School road, stop {} of 12, five questions, about 7 minutes.
. Đường đi làm, trạm {} trong 12, năm câu hỏi, chừng 7 phút.¦. Work road, stop {} of 12, five questions, about 7 minutes.
Ghé lại trạm nào cũng được.¦Visit any stop again.
Trạm {}¦Stop {}
Trạm {}: {}¦Stop {}: {}
12 tình huống có thật. Bạn đi làm thì qua¦12 real situations. If you work, take
12 tình huống có thật. Bạn đi học thì qua¦12 real situations. If you study, take
Rồi nhập vai:¦Then play the part:
nói chuyện với thầy y như ngoài đời.¦talk with your teacher just like in real life.
nói chuyện với {} y như ngoài đời.¦talk with {} just like in real life.
Mang ra đời thật:¦Use it for real:
Mang ra đời thật¦Use it for real
Ba sao của trạm này¦Three stars at this stop
Luyện nói¦Speaking practice
Xong rồi.¦Done.
Nhập vai¦Play the part
Nhập vai lại¦Play it again
Trạm¦Stops
Bốn trạm đầu tiên¦First four stops
Bốn tình huống thật, bạn đã có câu để nói.¦Four real situations, and you know what to say.
Mười hai trạm¦Twelve stops
Bằng trọn một con đường.¦As long as one whole road.
Hai mươi bốn trạm¦Twenty-four stops
Ở trường hay ở chỗ làm, bạn đều mở miệng được.¦At school or at work, you can speak up.
Hai con đường riêng cho người đi học và người đi làm: mỗi đường 12 trạm, mỗi trạm là một tình huống có thật, nói xong thì nhập vai¦Two separate roads for students and for people at work: 12 stops each, every stop is a real situation, and you play the part at the end
Bạn bước vào lớp mới, chưa quen ai. Một bạn tên Emma tới bắt chuyện.¦You walk into a new class and know nobody. A girl called Emma starts talking to you.
Ghi âm 20 giây giới thiệu mình: tên, ngành học, một sở thích.¦Record 20 seconds about yourself: your name, your major and one hobby.
Thầy vừa giảng xong mà bạn chưa hiểu. Giơ tay hỏi đi.¦The teacher has finished, but you don't get it. Raise your hand and ask.
Viết ra một chỗ bạn đang thắc mắc trong bài học, rồi hỏi to bằng tiếng Anh.¦Write down one thing you don't understand in a lesson, then ask about it out loud in English.
Cả lớp chia nhóm làm dự án. Bạn phải nhận việc, góp ý và hẹn ngày gặp.¦The class splits into groups for a project. Take a task, give your opinion and set a day to meet.
Nhắn vào nhóm lớp một câu tiếng Anh hẹn giờ gặp.¦Send your class group one message in English to set a meeting time.
Bạn cần mượn sách và làm thẻ. Cô thủ thư chỉ nói tiếng Anh.¦You need to borrow a book and get a card. The librarian only speaks English.
Ra nhà sách hoặc thư viện, tìm một cuốn tiếng Anh mỏng và đọc to trang đầu.¦Go to a bookshop or library, find a thin English book and read the first page out loud.
Tới giờ ăn, mấy bạn nước ngoài rủ bạn ngồi chung bàn.¦It's lunchtime, and some foreign students ask you to sit with them.
Trưa nay gọi tên năm món trên bàn bằng tiếng Anh.¦At lunch today, name five things on the table in English.
Câu lạc bộ đang tuyển người. Bạn tới hỏi và xin vào.¦A club is looking for new members. Go and ask to join.
Nói 30 giây: vì sao bạn thích sở thích của mình.¦Talk for 30 seconds about why you like your hobby.
Bạn tới lớp trễ mười phút, bài tập lại để quên ở nhà.¦You are ten minutes late, and your homework is still at home.
Viết một tin nhắn ngắn bằng tiếng Anh xin thầy cô thêm hai ngày.¦Write a short message in English asking your teacher for two more days.
Tuần sau thi. Bạn rủ một người bạn học chung.¦The exam is next week. You ask a friend to study with you.
Giải thích một ý trong bài học bằng tiếng Anh, như đang giảng cho bạn cùng bàn.¦Explain one idea from a lesson in English, as if you were teaching the person next to you.
Tới lượt bạn đứng trước lớp. Nói xong thì có người hỏi.¦It's your turn in front of the class. When you finish, people have questions.
Đứng trước gương, nói một phút về một bức hình trong điện thoại.¦Stand in front of a mirror and talk for one minute about a photo on your phone.
Một bạn từ Canada vừa chuyển tới trường. Bạn là người dẫn đường.¦A student from Canada has just joined your school. You are the guide.
Kể cho Bara nghe ba món nhất định phải ăn ở quê bạn.¦Tell Bara about three dishes people must try in your hometown.
Quán cà phê gần trường đang tìm người làm. Chủ quán hỏi bạn mấy câu.¦A coffee shop near school needs help. The owner asks you a few questions.
Ra quán quen, nghĩ sẵn câu gọi món bằng tiếng Anh rồi nói thầm trước khi gọi.¦At your usual café, plan your order in English and whisper it before you order.
Ba thầy cô ngồi trước mặt bạn. Mười phút để họ nhớ tên bạn.¦Three teachers sit in front of you. You have ten minutes to make them remember your name.
Quay video một phút trả lời: bạn tự hào nhất về điều gì?¦Film a one-minute answer: what are you most proud of?
Công ty mới, bàn mới, chưa biết ai. Mark ở cùng nhóm tới chào bạn.¦New company, new desk, and you know nobody. Mark from your team comes over to say hi.
Ghi âm 20 giây giới thiệu mình: tên, công việc, làm được bao lâu.¦Record 20 seconds about yourself: your name, your job and how long you have done it.
Năm phút bên ly cà phê. Chuyện phiếm thôi, mà nhờ vậy mới thân.¦Five minutes over coffee. It's only small talk, but that's how people get close.
Hỏi một đồng nghiệp bằng tiếng Anh: cuối tuần của bạn thế nào? Hỏi cho vui cũng được.¦Ask a coworker in English: how was your weekend? Just for fun is fine.
Máy trục trặc, việc gấp. Bạn cần nhờ người bên cạnh.¦Your computer is acting up and the work is urgent. Ask the person next to you.
Viết một tin nhắn tiếng Anh nhờ đồng nghiệp xem giúp một việc.¦Write a message in English asking a coworker to look at something for you.
Điện thoại reo, đầu dây bên kia nói tiếng Anh. Sếp bạn không có ở đó.¦The phone rings, and the caller speaks English. Your boss is not there.
Tập ba lần câu nghe máy: tên công ty, tên bạn, rồi hỏi giúp gì được.¦Practice answering three times: company name, your name, then how you can help.
Cuộc họp bằng tiếng Anh, và người ta vừa hỏi ý kiến bạn.¦The meeting is in English, and they have just asked what you think.
Trước cuộc họp tới, viết sẵn một câu tiếng Anh góp ý và đọc to.¦Before your next meeting, write one comment in English and read it out loud.
Sếp ghé bàn hỏi việc tới đâu rồi. Bạn có một phút để báo.¦Your boss stops by and asks how the work is going. You have one minute.
Cuối ngày nói 30 giây: hôm nay làm xong gì, mai làm gì.¦At the end of the day, talk for 30 seconds: what you finished today and what's next.
Bạn bị sốt, hoặc nhà có việc. Phải xin nghỉ cho khéo.¦You have a fever, or something came up at home. Ask for time off politely.
Viết một email ba câu bằng tiếng Anh xin nghỉ một ngày.¦Write a three-sentence email in English asking for a day off.
Khách từ Singapore vừa xuống sân bay. Cả ngày hôm nay bạn đi cùng.¦A visitor from Singapore has just landed. You will be with them all day.
Nói một phút giới thiệu chỗ làm của bạn cho một vị khách tưởng tượng.¦Talk for one minute and show an imaginary guest around your workplace.
Đồng nghiệp đưa ra một ý mà bạn thấy không ổn. Nói sao cho không mất lòng?¦A coworker has an idea you don't like. How do you say it without hurting anyone?
Chọn một ý bạn không đồng ý trong tuần, nói lại bằng tiếng Anh thật lịch sự.¦Pick something you disagreed with this week and say it again politely in English.
Khách muốn mua nhiều, nhưng đòi giảm giá và giao sớm.¦The customer wants to buy a lot, but asks for a discount and early delivery.
Đọc to bằng tiếng Anh giá của năm món đồ quanh bạn.¦Say the prices of five things around you out loud in English.
Món hàng không chạy, khách đang bực. Bạn phải xin lỗi và gỡ rối.¦The product doesn't work and the customer is upset. Apologize and sort it out.
Tập xin lỗi bằng tiếng Anh ba lần, mỗi lần chậm hơn và nhẹ giọng hơn.¦Practice saying sorry in English three times, slower and softer each time.
Công việc bạn muốn, người phỏng vấn nói tiếng Anh. Hít sâu rồi vào thôi.¦The job you want, and the interviewer speaks English. Take a deep breath and go in.
Quay video một phút tự giới thiệu như đang phỏng vấn.¦Film a one-minute introduction as if you were in the interview.
36 chủ đề¦36 topics
. Còn {} trạm nữa.¦. {} more stops.
Mổ xẻ từng đoạn¦Take it apart
Mổ xẻ lại phim này¦Take this film apart again
Mổ xẻ tiếp, đoạn {}¦Carry on from part {}
Bara giải nghĩa từng cụm khó, rồi bạn nghe lại từng đoạn cho tới khi hiểu.¦Bara explains the tricky phrases, then you replay each part until it clicks.
Bài mổ xẻ đi theo lời phim, nên cần bật phụ đề Anh + Việt trước. Miễn phí, bật một lần cho mọi video.¦This lesson follows the spoken lines, so turn on English + Vietnamese subtitles first. It is free, and one time covers every video.
Video này chưa mổ xẻ được ở đây.¦This video can't be taken apart here yet.
Về trang phim¦Back to the film
Trang phim¦Film
Xem đoạn¦Watch
Giải nghĩa¦Phrases
Nghe 3 lần¦Listen 3 times
Đố tai¦Ear quiz
Chậm, có cả hai thứ chữ¦Slow, both subtitles
Nhìn chữ mà nghe, nhận ra các cụm vừa học.¦Read along and spot the phrases you just learned.
Tốc độ thật, chỉ chữ Anh¦Full speed, English only
Mắt theo chữ, tai theo tiếng.¦Eyes on the words, ears on the voices.
Tốc độ thật, không chữ¦Full speed, no subtitles
Chỉ nghe thôi. Cụm nào sáng lên là họ vừa nói cụm đó.¦Just listen. A phrase lights up when they say it.
Câu chuyện¦The story
Xem cả phim¦Watch the whole film
Đoạn {}¦Part {}
Lưu vào sổ từ¦Save to word book
Xem cho hiểu chuyện¦Watch for the story
Xem một lượt xem ai đang nói với ai, chuyện gì đang xảy ra.¦Watch it once. Who is talking to whom, and what is going on?
Xem đoạn này trước, có cả hai thứ chữ.¦Watch this part first, with both subtitles.
Nói nhanh nghe như¦Said fast, it sounds like
Lần {} trong {}¦Round {} of {}
Câu vừa nghe nghĩa là gì?¦What did that line mean?
Đúng rồi!¦That's right!
Chưa đúng, nghe lại câu này nhé¦Not quite. Hear it again
Xong đoạn {}¦Part {} done
Nghe ra cả {} câu. Tai bạn bắt được rồi đó.¦You caught all {} lines. Your ear has got it.
Nghe ra {} trong {} câu. Nghe thêm một lượt nữa là chắc.¦You caught {} of {} lines. One more listen and it will stick.
Đoạn này khó, nghe lại một lượt nữa nhé.¦This part is tough. Give it one more listen.
Đi tiếp nào.¦On we go.
Cả phim, không chữ¦Whole film, no subtitles
Cứ để phim chạy một mạch. So với lần xem đầu, lần này bạn nghe ra nhiều hơn hẳn. Bí quá thì bật Chữ Anh.¦Let it run straight through. You will catch far more than the first time. Stuck? Turn on English subtitles.
Bara đang viết đoạn tiếp theo…¦Bara is writing the next part…
Đang mở lại chỗ học dở…¦Taking you back to where you stopped…
Chủ video này chỉ cho xem trên YouTube, nên chưa mổ xẻ ở đây được. Bạn chọn phim khác nhé.¦The owner only allows this video on YouTube, so it can't be taken apart here. Please pick another film.
Bara đang bận nên app tự chia đoạn.¦Bara is busy, so the app split the film itself.
Nhờ Bara viết kỹ hơn¦Ask Bara for a fuller version
App gửi lời phụ đề của video này tới Google để viết lời giải nghĩa.¦The app sends this video's subtitles to Google to write the explanations.
Nhờ Bara giải nghĩa¦Ask Bara to explain
Bara đang giải nghĩa từng cụm khó…¦Bara is explaining the tricky phrases…
Video này không có lời nói nên không có gì để mổ xẻ.¦Nobody speaks in this video, so there is nothing to take apart.
Chưa có lời phim nên chưa mổ xẻ được. Bấm Thử lại ở ngay dưới khung phim.¦No subtitles yet, so it can't be taken apart. Tap Try again just below the picture.
Bấm Làm phụ đề ở trên trước, rồi Bara giải nghĩa từng đoạn cho bạn.¦Tap Make subtitles above first, then Bara explains it part by part.
Bara đang chép lời phim để giải nghĩa cho bạn…¦Bara is writing down the lines to explain them…
Bara đang chép lời phim để giải nghĩa cho bạn: {}%¦Bara is writing down the lines to explain them: {}%
Giải nghĩa {} cụm¦See {} phrases
Tiếp {}/{}¦Next {}/{}
Từ đầu¦Restart
Học lại¦Redo
Nghỉ¦Pause here
Tôi đã xem xong¦I have watched it
Mổ xẻ xong cả phim¦You took apart the whole film
Đố tai đúng {}%.¦Ear quiz: {}% right.
Hiểu dưới {}%.¦You understood less than {}%.
Hiểu {} đến {}%.¦You understood {} to {}%.
Hiểu gần hết.¦You understood almost all of it.
Phim này còn khó. Vài hôm nữa mở lại nghe thêm một lượt nhé.¦This one is still tough. Come back in a few days for another listen.
Đúng tầm rồi. Cuối tuần nghe lại một lần là chắc.¦Just the right level. One more listen this weekend and it will stick.
Tai bạn theo kịp phim thật rồi đó.¦Your ear keeps up with real films now.
{} cụm bạn đã học¦{} phrases you learned
Lưu cả {} cụm vào sổ từ¦Save all {} phrases to word book
Đã lưu, mai app hỏi lại¦Saved. The app will ask you tomorrow
Cụm này đã có trong sổ từ.¦This phrase is already in your word book.
Đã lưu vào sổ từ.¦Saved to your word book.
Xong {} đoạn¦{} parts done
Còn {} đoạn. Lần sau mở phim này là học tiếp ngay.¦{} parts left. Open this film again and you carry on right there.
Còn lượt xem cả phim không chữ. Lần sau mở lại là tới đó ngay.¦Only the whole film without subtitles is left. You will land there next time.
Khoá chỉ nằm trong máy này và chỉ gửi tới Google. App gửi cho Google đường dẫn video công khai, không gửi sổ học của bạn. Video trong máy thì chỉ gửi phần tiếng, khi bạn bấm làm phụ đề. Bấm Giải thích thì gửi câu đó và hai câu ngay trước. Mổ xẻ phim thì gửi tên video và lời phụ đề của video đó. Đừng gửi khoá cho ai.¦The key stays on this device and goes only to Google. The app sends Google the public video link, never your study records. For a video on your device it sends only the sound, when you tap to make subtitles. Explain sends that line and the two before it. Taking a film apart sends the video's title and its subtitles. Never share your key.
Phim khó thì mổ xẻ từng đoạn: Bara kể chuyện, giải nghĩa từng cụm, bạn nghe lại ba lần rồi đố tai. Mở một phim, bấm Mổ xẻ từng đoạn¦Tough film? Take it apart: Bara tells the story and explains the phrases, you listen three times, then take an ear quiz. Open a film and tap Take it apart
Xoay ngang¦Landscape
Nghe câu mẫu, dứt lời là máy tự thu giọng bạn. Từ 50% là qua.¦Listen to the model. When it ends, your recording starts by itself. 50% or more is a pass.
Dứt lời là tới bạn, máy tự thu.¦When it ends it's your turn. Recording starts by itself.
Nghe rồi nói theo¦Listen, then repeat
Nghe và nói lại¦Listen and repeat
Nghe hai giọng¦Hear both voices
Vừa đủ qua, nói rõ từng từ hơn¦Just a pass, say each word more clearly
Chưa tới 50%, nghe lại rồi nói lại nhé¦Not 50% yet, listen and say it again
{}/{} từ đúng. Máy nghe thành “{}”.¦{}/{} words right. We heard “{}”.
Tới bạn rồi: bấm Nói luôn rồi nói.¦Your turn: tap Speak now and talk.
Bộ chấm giọng chưa tải xong. Bản thu vẫn nghe lại được, lát nữa nói lại để chấm.¦The voice checker is still downloading. You can play your recording now and try again later to be checked.
Bộ chấm giọng chưa tải xong, lát nữa nói lại nhé.¦The voice checker is still downloading. Try again in a moment.
Bộ chấm giọng chưa tải xong, lát nữa đọc lại nhé.¦The voice checker is still downloading. Try again in a moment.
Câu này khó thật. Bấm Giọng mẫu nghe thêm vài lần cho quen tai, hoặc để sau quay lại.¦This one is hard. Tap Model voice a few more times to get used to it, or come back later.
Gần đúng rồi, đọc rõ hơn chút nữa.¦Almost right. Say it a little more clearly.
Chưa ra {}. {}¦Not quite: {}. {}
Dứt lời là bạn đọc.¦When it ends, you read.
Đọc luôn: {}¦Say it now: {}
Máy đang thu, đọc xong tự dừng.¦Recording. It stops by itself when you finish.
Đạt!¦Passed!
Gần đúng, qua¦Close enough, passed
Chưa đúng, nghe lại nhé¦Not right yet, listen again
Đạt {}/{} từ.¦{} of {} words passed.
Bấm một lần, máy dẫn từng từ: nghe mẫu, dứt lời là bạn đọc.¦One tap and the app leads you word by word: listen, then read.
Bắt đầu đọc¦Start reading
Đọc tiếp¦Keep reading
Đọc lại {} từ chưa đạt¦Retry {} words
Phần Nói: bấm một lần, nghe mẫu xong là máy tự thu, từ 50% mới qua. Từng từ đọc lẻ cũng được chấm chuẩn hơn hẳn.¦Speaking: tap once, and recording starts by itself when the model ends. 50% is a pass. Single words are checked much better too.
`;

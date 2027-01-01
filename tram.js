// Hai đường học giao tiếp: người đi học (h) và người đi làm (l), mỗi đường 12 trạm, mỗi trạm một tình huống sẽ gặp thật.
// Cách ghi bài giống hệt bai.js. Mỗi bài là một cuộc nói chuyện liền mạch: người kia hỏi, bạn đáp. Mã bài: h-1 … h-12, l-1 … l-12, phòng học vẫn là #bai-<mã>.
Object.assign(BAITX,{
h:`@Bạn bè|Friends|ban-be
#Ngày đầu vào lớp|First day in class
>Hi! Is this your first day here? I'm Emma. What's your name?|Chào bạn! Hôm nay là ngày đầu của bạn ở đây à? Mình là Emma. Bạn tên gì?|Hi, Emma! I'm Nam. Yes, it's my first day.|Chào Emma! Mình là Nam. Ừ, hôm nay là ngày đầu của mình.
Hi! Is this seat taken?|Chào bạn! Chỗ này có ai ngồi chưa?|No, it's free. Please sit down.|Chưa, chỗ trống đó. Bạn ngồi đi.
What's your name?|Bạn tên gì?|I'm Nam. It's nice to meet you.|Mình là Nam. Rất vui được gặp bạn.
What are you studying?|Bạn học ngành gì?|I'm studying business. How about you?|Mình học kinh doanh. Còn bạn?
Do you know anyone in this class?|Bạn có quen ai trong lớp này không?|Not yet. You're the first person I've talked to.|Chưa. Bạn là người đầu tiên mình nói chuyện đó.
Do you want to get a drink after class?|Tan học đi uống gì không?|Sure, that sounds great. Where should we meet?|Được chứ, hay quá. Mình gặp nhau ở đâu?
=seat:chỗ ngồi|classmate:bạn cùng lớp|major:ngành học|sit down:ngồi xuống|after class:sau giờ học|get a drink:đi uống gì đó
@Học hành|Learning|hoc-hanh
#Hỏi lại khi chưa hiểu|Asking the teacher
>That's the end of the lesson. Is there anything you don't understand?|Bài học tới đây là hết. Có chỗ nào em chưa hiểu không?|Yes. Could you explain the last part again?|Dạ có. Thầy giải thích lại phần cuối được không ạ?
Any questions so far?|Tới đây có ai hỏi gì không?|Yes, I have a question about number three.|Dạ có, em muốn hỏi về câu số ba.
Which part is confusing?|Phần nào làm em rối?|This word. What does it mean?|Từ này ạ. Nó nghĩa là gì ạ?
Would you like an example?|Em có muốn một ví dụ không?|Yes, please. An example would really help.|Dạ có. Có ví dụ thì dễ hiểu hơn nhiều ạ.
Does it make sense now?|Giờ em hiểu chưa?|Yes, it does. Thank you for explaining.|Dạ hiểu rồi. Cảm ơn thầy đã giải thích.
Do you want more practice?|Em có muốn luyện thêm không?|Yes. Is there anything I can do at home?|Dạ có. Có bài nào em làm ở nhà được không ạ?
=explain:giải thích|confusing:khó hiểu, gây rối|example:ví dụ|make sense:dễ hiểu, hợp lý|practice:luyện tập|so far:cho tới lúc này
#Chia nhóm làm bài|Group work
>We're in the same group for the project. What part do you want to do?|Mình cùng nhóm làm dự án nè. Bạn muốn làm phần nào?|I can make the slides.|Mình làm slide được.
Do you want to work with us?|Bạn vào nhóm tụi mình không?|I'd love to. How many people are in the group?|Mình thích lắm. Nhóm có mấy người?
What are you good at?|Bạn giỏi việc gì?|I'm good at finding information.|Mình tìm thông tin khá giỏi.
Can you write the first part?|Bạn viết phần đầu được không?|Sure. When do you need it?|Được. Khi nào bạn cần?
What do you think about this idea?|Bạn thấy ý này thế nào?|I like it, but I think it's too long.|Mình thích, nhưng mình thấy hơi dài.
When can we meet again?|Khi nào mình gặp lại được?|How about Friday after lunch?|Thứ Sáu sau giờ trưa được không?
=project:dự án|group:nhóm|information:thông tin|idea:ý tưởng|be good at:giỏi về|finish:làm xong
#Ở thư viện|At the library
>Hi, welcome to the library. What are you looking for?|Chào bạn, mời bạn vào thư viện. Bạn tìm gì?|I'm looking for a book about history.|Tôi tìm một cuốn sách về lịch sử.
Hi, can I help you?|Chào bạn, tôi giúp gì được không?|Yes, I'm looking for this book.|Vâng, tôi đang tìm cuốn này.
Do you have a library card?|Bạn có thẻ thư viện chưa?|Not yet. How can I get one?|Chưa. Làm thẻ thế nào ạ?
How long do you want to borrow it?|Bạn muốn mượn bao lâu?|Can I keep it for two weeks?|Tôi mượn hai tuần được không?
Would you like to use a computer?|Bạn có muốn dùng máy tính không?|Yes, please. I need to print something.|Vâng. Tôi cần in một thứ.
Could you speak a little more quietly?|Bạn nói nhỏ lại một chút được không?|Oh, I'm sorry. I'll be quiet.|Ôi, xin lỗi. Tôi sẽ giữ im lặng.
=borrow:mượn|library card:thẻ thư viện|print:in|quietly:khẽ, nhỏ tiếng|return a book:trả sách|upstairs:trên lầu
@Món ăn hằng ngày|Everyday food|mon-an
#Giờ ăn trưa|Lunch break
>It's lunchtime! What are you going to eat?|Tới giờ ăn trưa rồi! Bạn định ăn gì?|I'm going to have rice with chicken.|Mình định ăn cơm gà.
Where do you usually have lunch?|Bạn thường ăn trưa ở đâu?|I usually eat in the cafeteria.|Mình thường ăn ở căng tin.
What's good here?|Ở đây món gì ngon?|Try the chicken noodles. They're cheap and really good.|Ăn thử mì gà đi. Rẻ mà ngon lắm.
Did you bring your lunch today?|Hôm nay bạn có mang cơm theo không?|Yes, my mom made it. Do you want to try some?|Có, mẹ mình nấu đó. Bạn ăn thử không?
Can I sit with you?|Mình ngồi chung được không?|Of course. Come and join us.|Được chứ. Lại đây ngồi chung đi.
What are you doing this weekend?|Cuối tuần này bạn làm gì?|Nothing special. Do you want to hang out?|Cũng không có gì. Bạn muốn đi chơi không?
=cafeteria:căng tin|cheap:rẻ|bring:mang theo|join us:vào chung với tụi mình|hang out:đi chơi, tụ tập|nothing special:không có gì đặc biệt
@Sở thích|Hobbies|so-thich
#Vào câu lạc bộ|Joining a club
>Hi! This is the music club. Would you like to join us?|Chào bạn! Đây là câu lạc bộ âm nhạc. Bạn có muốn tham gia không?|Yes, I'd love to. When do you meet?|Có, mình thích lắm. Mọi người họp khi nào?
Are you interested in our club?|Bạn có quan tâm tới câu lạc bộ của tụi mình không?|Yes, I am. What do you usually do here?|Có. Ở đây mọi người thường làm gì?
Have you played music before?|Trước giờ bạn từng chơi nhạc chưa?|A little. I can play the guitar, but I'm not very good.|Chút chút. Mình biết đàn guitar nhưng chưa giỏi.
We meet on Tuesdays. Is that okay for you?|Tụi mình họp thứ Ba hằng tuần. Bạn đi được không?|Yes, Tuesday works for me. What time?|Được, thứ Ba mình rảnh. Mấy giờ vậy?
Why do you want to join?|Vì sao bạn muốn tham gia?|I want to make new friends and have fun.|Mình muốn có bạn mới và vui vẻ.
Can you help at the school festival?|Bạn phụ ngày hội trường được không?|Sure. Just tell me what to do.|Được chứ. Cứ nói mình cần làm gì.
=join:tham gia|club:câu lạc bộ|festival:ngày hội|interested in:quan tâm tới|works for me:hợp với lịch của tôi|make new friends:kết bạn mới
@Học hành|Learning|hoc-hanh
#Đi trễ, xin nộp muộn|Late for class
>Good morning. Class started ten minutes ago. What happened?|Chào em. Lớp bắt đầu mười phút rồi. Có chuyện gì vậy?|I'm so sorry. My bus was late.|Em xin lỗi ạ. Xe buýt của em tới trễ.
Why are you late today?|Sao hôm nay em đi trễ?|I'm sorry I'm late. The traffic was terrible.|Em xin lỗi vì đến trễ. Kẹt xe kinh khủng ạ.
Where's your homework?|Bài tập của em đâu?|I'm sorry, I left it at home. Can I bring it tomorrow?|Em xin lỗi, em để quên ở nhà. Mai em mang được không ạ?
Do you need more time?|Em cần thêm thời gian không?|Yes, please. Could I have two more days?|Dạ có. Cho em thêm hai ngày được không ạ?
You don't look well. Are you okay?|Trông em không khoẻ. Em ổn không?|Not really. I have a headache. May I go home early?|Dạ không ổn lắm. Em bị đau đầu. Em về sớm được không ạ?
Will you finish it by Monday?|Chậm nhất thứ Hai em làm xong không?|Yes, I will. I promise.|Dạ xong. Em hứa.
=late:trễ|homework:bài tập về nhà|headache:đau đầu|promise:hứa|by Monday:chậm nhất là thứ Hai|leave it at home:để quên ở nhà
#Ôn thi|Studying for an exam
>The exam is next week. How are you feeling about it?|Tuần sau thi rồi. Bạn thấy sao?|I'm a little nervous, but I'm studying every day.|Mình hơi lo, nhưng ngày nào mình cũng học.
Are you ready for the exam?|Bạn sẵn sàng thi chưa?|Almost. I still need to review two chapters.|Gần rồi. Mình còn phải ôn hai chương.
Which subject is the hardest for you?|Môn nào khó nhất với bạn?|Math is the hardest. I make silly mistakes.|Toán khó nhất. Mình hay sai mấy lỗi ngớ ngẩn.
How do you remember new words?|Bạn nhớ từ mới bằng cách nào?|I say them out loud and use them in a sentence.|Mình đọc to rồi đặt câu với chúng.
Do you want to study together?|Bạn muốn học chung không?|Yes, let's meet at the library at five.|Có, năm giờ mình gặp ở thư viện nhé.
How did the exam go?|Thi sao rồi?|It went well, I think. I finished on time.|Mình nghĩ là ổn. Mình làm kịp giờ.
=exam:kỳ thi|review:ôn lại|chapter:chương|nervous:lo, hồi hộp|out loud:thành tiếng|on time:đúng giờ
#Đứng lên thuyết trình|Giving a presentation
>It's your turn to present. What is your talk about?|Tới lượt bạn thuyết trình rồi. Bài nói của bạn về gì?|Today, I'd like to talk about clean water.|Hôm nay tôi muốn nói về nước sạch.
What's your presentation about?|Bài thuyết trình của bạn về gì?|Today, I'd like to talk about our city.|Hôm nay tôi muốn nói về thành phố của chúng ta.
Why did you choose this topic?|Vì sao bạn chọn đề tài này?|I chose it because it affects all of us.|Tôi chọn vì nó ảnh hưởng tới tất cả chúng ta.
How many parts does your talk have?|Bài nói của bạn có mấy phần?|It has three parts. First, let's look at this picture.|Có ba phần. Đầu tiên, mời mọi người xem bức hình này.
Could you say that number again?|Bạn nhắc lại con số đó được không?|Sure. It's forty percent, not fourteen.|Được. Là bốn mươi phần trăm, không phải mười bốn.
What's the main idea?|Ý chính là gì?|The main idea is simple. Small changes help a lot.|Ý chính rất đơn giản. Thay đổi nhỏ giúp được nhiều.
=presentation:bài thuyết trình|topic:đề tài|affect:ảnh hưởng tới|percent:phần trăm|main idea:ý chính|look at:nhìn vào
@Bạn bè|Friends|ban-be
#Bạn mới từ nước khác|A friend from abroad
>Hi! I just moved here from Canada. What should I see first?|Chào bạn! Mình mới từ Canada qua. Mình nên đi xem gì trước?|You should visit the old town. I can take you there.|Bạn nên đi phố cổ. Mình dẫn đi được.
Is it always this hot here?|Ở đây lúc nào cũng nóng vậy à?|Not always. It's cooler in December.|Không phải lúc nào cũng vậy. Tháng Mười hai mát hơn.
What food should I try first?|Mình nên ăn món gì trước?|You should try the noodle soup. I know a great place.|Bạn nên ăn thử món nước. Mình biết một quán ngon lắm.
How do I cross this street?|Sao mà qua đường này được?|Walk slowly and don't stop. Just follow me.|Đi chậm và đừng dừng lại. Cứ theo mình.
What do people do on weekends?|Cuối tuần mọi người làm gì?|We meet friends, drink coffee, or visit our families.|Tụi mình gặp bạn bè, uống cà phê, hoặc về thăm nhà.
Can you teach me some Vietnamese?|Bạn dạy mình chút tiếng Việt được không?|Of course. Let's start with hello and thank you.|Được chứ. Mình bắt đầu bằng xin chào và cảm ơn nhé.
=abroad:ở nước ngoài|try:ăn thử, làm thử|follow me:đi theo mình|cross the street:qua đường|take you there:dẫn bạn tới đó|on weekends:vào cuối tuần
@Công việc|Work|cong-viec
#Đi làm thêm|A part-time job
>Hi, thanks for coming. Have you worked in a coffee shop before?|Chào bạn, cảm ơn bạn đã tới. Bạn từng làm ở quán cà phê chưa?|No, I haven't, but I learn fast.|Chưa, nhưng tôi học nhanh lắm.
Have you worked in a shop before?|Bạn từng làm ở cửa hàng chưa?|No, but I'm a fast learner.|Chưa, nhưng tôi học việc nhanh.
When can you work?|Bạn làm được lúc nào?|I'm free in the evenings and on Sundays.|Tôi rảnh buổi tối và Chủ nhật.
Can you start this weekend?|Cuối tuần này bạn bắt đầu được không?|Yes, I can. What time should I come?|Được. Mấy giờ tôi nên tới?
What do you say when a customer walks in?|Khách bước vào thì bạn nói gì?|I say hi, and then I ask how I can help.|Tôi chào, rồi hỏi tôi giúp gì được.
Why do you want this job?|Vì sao bạn muốn làm việc này?|I want to practice my English and earn some money.|Tôi muốn luyện tiếng Anh và kiếm chút tiền.
=customer:khách hàng|part-time job:việc làm thêm|a fast learner:người học nhanh|earn money:kiếm tiền|in the evenings:vào buổi tối|walk in:bước vào
@Kế hoạch và ước mơ|Plans and dreams|uoc-mo
#Phỏng vấn học bổng|A scholarship interview
>Good morning. Could you tell us a little about yourself?|Chào em. Em giới thiệu đôi chút về mình được không?|Yes. I'm a second-year student, and I love science.|Dạ được. Em là sinh viên năm hai và em rất thích khoa học.
Could you tell us about yourself?|Em giới thiệu về mình được không?|Of course. I'm a second-year student, and I love science.|Dạ được. Em là sinh viên năm hai và em rất thích khoa học.
What are you most proud of?|Em tự hào nhất về điều gì?|I started an English club at my school.|Em đã lập một câu lạc bộ tiếng Anh ở trường.
Why did you choose this program?|Vì sao em chọn chương trình này?|Because it matches what I want to do in the future.|Vì nó đúng với điều em muốn làm sau này.
What will you do after you graduate?|Tốt nghiệp xong em sẽ làm gì?|I'd like to come back and teach in my hometown.|Em muốn quay về dạy học ở quê mình.
Do you have any questions for us?|Em có câu hỏi nào cho chúng tôi không?|Yes. When will I hear from you?|Dạ có. Khi nào em nhận được kết quả ạ?
=scholarship:học bổng|graduate:tốt nghiệp|program:chương trình|hometown:quê nhà|proud of:tự hào về|in the future:trong tương lai`,
l:`@Công việc|Work|cong-viec
#Ngày đầu đi làm|First day at work
>Hi, you must be new here! I'm Mark. What's your name?|Chào bạn, chắc bạn là người mới! Tôi là Mark. Bạn tên gì?|Hi, Mark. I'm Lan. Today is my first day.|Chào Mark. Tôi là Lan. Hôm nay là ngày đầu của tôi.
Hi, are you the new person on our team?|Chào bạn, bạn là người mới trong nhóm phải không?|Yes, I am. I'm Lan. It's nice to meet you.|Vâng. Tôi là Lan. Rất vui được gặp bạn.
What will you be doing here?|Bạn sẽ làm việc gì ở đây?|I'll be working in sales.|Tôi làm bên bán hàng.
Where did you work before?|Trước đây bạn làm ở đâu?|I worked at a small travel company.|Tôi làm ở một công ty du lịch nhỏ.
Has anyone shown you around yet?|Đã có ai dẫn bạn đi xem chỗ làm chưa?|Not yet. Could you show me around?|Chưa. Bạn dẫn tôi đi xem được không?
Is there anything you need?|Bạn có cần gì không?|Yes. Where can I put my things?|Có. Tôi để đồ ở đâu được?
=team:nhóm|sales:việc bán hàng|company:công ty|coworker:đồng nghiệp|show me around:dẫn tôi đi xem quanh|put my things:để đồ của tôi
@Ngôn ngữ và giao tiếp|Language and communication|giao-tiep
#Chuyện bên ly cà phê|Coffee break talk
>Hey! It's coffee time. How was your weekend?|Chào! Giờ cà phê nè. Cuối tuần của bạn thế nào?|It was great. I took my kids to the park.|Vui lắm. Tôi dẫn mấy đứa nhỏ đi công viên.
How was your weekend?|Cuối tuần của bạn thế nào?|It was relaxing. I stayed home and cooked.|Thư giãn lắm. Tôi ở nhà nấu ăn.
Did you get stuck in the rain?|Bạn có bị mắc mưa không?|Yes! My shoes are still wet.|Có! Giày tôi vẫn còn ướt.
How do you take your coffee?|Bạn uống cà phê kiểu gì?|With milk, please. No sugar.|Cho sữa nhé. Không đường.
Have you tried the new place downstairs?|Bạn ăn thử quán mới dưới nhà chưa?|Not yet. Do you want to go there for lunch?|Chưa. Trưa nay bạn muốn ra đó không?
I have to get back to work. See you at two?|Tôi phải vào làm lại rồi. Hai giờ gặp nhé?|Sure, see you then.|Ừ, lát gặp.
=weekend:cuối tuần|relaxing:thư giãn|downstairs:dưới nhà|sugar:đường|get stuck in the rain:mắc mưa|back to work:quay lại làm việc
@Công việc|Work|cong-viec
#Nhờ giúp và giúp người|Asking for help
>You look busy. Do you need a hand with anything?|Trông bạn bận quá. Có cần tôi phụ gì không?|Yes, please. Could you check this email for me?|Có. Bạn xem giúp tôi email này được không?
Is everything okay?|Mọi chuyện ổn không?|Not really. Do you have a minute?|Không ổn lắm. Bạn rảnh một phút không?
What's the problem?|Có chuyện gì vậy?|I can't open this file. Could you take a look?|Tôi không mở được file này. Bạn xem giúp được không?
Did you try restarting it?|Bạn thử khởi động lại chưa?|Yes, I did, but it still doesn't work.|Rồi, mà vẫn không được.
Can you help me move this table?|Bạn phụ tôi dời cái bàn này được không?|Sure. Where do you want to put it?|Được. Bạn muốn để ở đâu?
Thanks so much. How can I thank you?|Cảm ơn nhiều lắm. Tôi cảm ơn bạn sao đây?|No problem. You can buy me a coffee.|Không có gì. Mời tôi ly cà phê là được.
=restart:khởi động lại|have a minute:rảnh một phút|take a look:xem qua|still doesn't work:vẫn không được|need a hand:cần người phụ|no problem:không có gì
@Ngôn ngữ và giao tiếp|Language and communication|giao-tiep
#Nghe điện thoại|Answering the phone
>Hello, this is Sarah from Blue Star. May I speak to your manager?|Xin chào, tôi là Sarah bên Blue Star. Cho tôi gặp quản lý được không?|I'm sorry, she's in a meeting. Can I take a message?|Xin lỗi, chị ấy đang họp. Tôi ghi lại lời nhắn nhé?
Hello, may I speak to the manager?|A lô, cho tôi gặp quản lý được không?|I'm sorry, she's not here right now.|Xin lỗi, hiện giờ chị ấy không có ở đây.
When will she be back?|Khi nào chị ấy về?|She'll be back at three. Can I take a message?|Ba giờ chị ấy về. Tôi ghi lời nhắn giúp nhé?
Could you ask her to call me back?|Bạn nhờ chị ấy gọi lại cho tôi được không?|Of course. Could I have your name and number?|Được ạ. Cho tôi xin tên và số điện thoại?
It's Tom Baker. Did you get that?|Tôi là Tom Baker. Bạn nghe rõ không?|Sorry, could you spell your last name?|Xin lỗi, bạn đánh vần họ giúp tôi được không?
Can you hear me now?|Giờ bạn nghe tôi rõ chưa?|The line is bad. Could you speak up a little?|Đường dây kém quá. Bạn nói to hơn chút được không?
=spell:đánh vần|take a message:ghi lại lời nhắn|call back:gọi lại|speak up:nói to lên|hold on:giữ máy, chờ chút|last name:họ
@Công việc|Work|cong-viec
#Vào cuộc họp|In a meeting
>Good morning, everyone. Before we start, can you all hear me?|Chào mọi người. Trước khi bắt đầu, mọi người nghe tôi rõ không?|Yes, we can hear you clearly.|Vâng, nghe rõ ạ.
Shall we start?|Mình bắt đầu nhé?|Yes, I think everyone is here.|Vâng, tôi nghĩ đủ người rồi.
What's first today?|Hôm nay bàn gì trước?|First, let's talk about the new schedule.|Trước hết, mình bàn về lịch mới.
What do you think?|Bạn nghĩ sao?|I think it's a good plan, but we need more time.|Tôi thấy kế hoạch tốt, nhưng mình cần thêm thời gian.
Can I add something?|Tôi thêm một ý được không?|Sure, go ahead.|Được, bạn nói đi.
Who will send the notes?|Ai gửi biên bản?|I will. I'll send them this afternoon.|Tôi. Chiều nay tôi gửi.
=schedule:lịch|plan:kế hoạch|notes:biên bản, ghi chép|go ahead:cứ nói đi, cứ làm đi|add something:thêm một ý|this afternoon:chiều nay
#Báo cáo việc đang làm|Giving an update
>Hi! Can you give me a quick update on your work?|Chào bạn! Báo nhanh cho tôi tình hình công việc được không?|Sure. I finished the report, and I'm working on the slides.|Được. Tôi xong báo cáo rồi, đang làm slide.
How's the project going?|Dự án tới đâu rồi?|It's going well. We're halfway done.|Ổn ạ. Xong được một nửa rồi.
What did you finish this week?|Tuần này bạn xong việc gì?|I finished the report and sent it to the client.|Tôi xong báo cáo và gửi cho khách rồi.
What are you working on now?|Giờ bạn đang làm gì?|I'm working on the design for the new website.|Tôi đang làm thiết kế cho trang web mới.
Are there any problems?|Có vấn đề gì không?|Yes, one. We're still waiting for the photos.|Có một chuyện. Mình vẫn đang chờ hình.
Will it be ready by Friday?|Thứ Sáu xong không?|I think so. I'll let you know tomorrow.|Tôi nghĩ là xong. Mai tôi báo bạn.
=update:tin cập nhật|report:báo cáo|client:khách hàng|halfway done:xong một nửa|wait for:chờ|let you know:báo cho bạn biết
@Sức khỏe|Health|suc-khoe
#Xin nghỉ, xin về sớm|Asking for time off
>Hi, come in. You wanted to talk to me?|Chào bạn, vào đi. Bạn muốn nói chuyện với tôi à?|Yes. I'd like to take Friday off, please.|Vâng. Tôi muốn xin nghỉ thứ Sáu ạ.
Hi. What can I do for you?|Chào bạn. Có chuyện gì vậy?|I'd like to take a day off next week.|Tôi muốn xin nghỉ một ngày tuần sau.
Which day do you need?|Bạn cần nghỉ ngày nào?|Thursday. I have to take my mother to the doctor.|Thứ Năm. Tôi phải đưa mẹ đi khám.
Who will cover your work?|Ai làm thay việc của bạn?|Anna said she can help.|Anna nói cô ấy giúp được.
You don't look well. Are you okay?|Trông bạn không khoẻ. Bạn ổn không?|I have a fever. Could I go home early?|Tôi bị sốt. Tôi về sớm được không?
Can you finish this before you go?|Bạn làm xong cái này trước khi về được không?|Yes, I can finish it in ten minutes.|Được, mười phút nữa là xong.
=fever:sốt|doctor:bác sĩ|take a day off:nghỉ một ngày|cover my work:làm thay việc của tôi|go home early:về sớm|feel better:thấy khoẻ hơn
@Du lịch|Travel|du-lich
#Đón khách nước ngoài|Welcoming a visitor
>Hi, I'm David from Singapore. Are you here to pick me up?|Chào bạn, tôi là David từ Singapore. Bạn tới đón tôi phải không?|Yes, welcome to Vietnam! How was your flight?|Vâng, chào mừng anh tới Việt Nam! Chuyến bay thế nào ạ?
Hi, are you waiting for me?|Chào bạn, bạn đang chờ tôi à?|Yes, are you David? Welcome to Vietnam!|Vâng, anh là David phải không? Chào mừng anh tới Việt Nam!
Is the hotel far from here?|Khách sạn có xa đây không?|Not very far. It takes about thirty minutes.|Không xa lắm. Mất chừng ba mươi phút.
What's the plan for today?|Hôm nay có kế hoạch gì?|We'll have lunch first, and then visit the office.|Mình ăn trưa trước, rồi tới văn phòng.
Is this dish spicy?|Món này có cay không?|A little. Would you like something else?|Hơi cay. Anh muốn món khác không?
Thank you for everything. Can we take a photo?|Cảm ơn bạn về mọi thứ. Mình chụp một tấm hình nhé?|Of course! I hope you come back soon.|Được chứ! Mong anh sớm quay lại.
=flight:chuyến bay|hotel:khách sạn|spicy:cay|pick me up:đón tôi|would you like:anh chị có muốn|come back soon:sớm quay lại
@Ngôn ngữ và giao tiếp|Language and communication|giao-tiep
#Nói khi không đồng ý|Disagreeing politely
>I think we should stop this project. What do you think?|Tôi nghĩ mình nên dừng dự án này. Bạn thấy sao?|I see your point, but I don't agree. We're almost done.|Tôi hiểu ý bạn, nhưng tôi không đồng ý. Mình gần xong rồi.
I think we should raise the price. Do you agree?|Tôi nghĩ mình nên tăng giá. Bạn đồng ý không?|I'm not sure. We may lose some customers.|Tôi không chắc. Mình có thể mất khách.
Why don't you like this idea?|Sao bạn không thích ý này?|It's a good idea, but it costs too much.|Ý hay, nhưng tốn quá.
Do you have a better idea?|Bạn có ý nào hay hơn không?|How about we try it with one store first?|Hay mình thử ở một cửa hàng trước?
So you think I'm wrong?|Vậy là bạn nghĩ tôi sai à?|Not at all. I just see it differently.|Không hề. Tôi chỉ nhìn khác đi thôi.
Can we agree on Monday?|Mình chốt thứ Hai được không?|Yes, Monday is fine with me.|Được, thứ Hai tôi ổn.
=agree:đồng ý|I see your point:tôi hiểu ý bạn|raise the price:tăng giá|cost too much:tốn quá|not at all:không hề|see it differently:nhìn theo cách khác
@Buôn bán và thế giới|Business and trade|buon-ban
#Hẹn ngày, chốt giá|Prices and deadlines
>Your price is a little high. Can you give us a better one?|Giá bên bạn hơi cao. Bạn bớt cho chúng tôi được không?|If you order fifty, I can give you ten percent off.|Nếu anh đặt năm mươi cái, tôi giảm mười phần trăm.
How much is it for one hundred?|Một trăm cái thì bao nhiêu?|It's four dollars each, so four hundred dollars.|Mỗi cái bốn đô, vậy là bốn trăm đô.
Can you give us a discount?|Bên bạn giảm giá được không?|If you order today, I can give you five percent off.|Nếu anh đặt hôm nay, tôi giảm năm phần trăm.
When can you deliver?|Khi nào giao được?|We can deliver next Wednesday.|Thứ Tư tuần sau chúng tôi giao được.
Could we have it sooner?|Sớm hơn được không?|Let me check with my team and call you back.|Để tôi hỏi nhóm rồi gọi lại cho anh.
So, do we have a deal?|Vậy mình chốt nhé?|Yes, we have a deal. I'll send the contract today.|Vâng, chốt. Hôm nay tôi gửi hợp đồng.
=discount:giảm giá|order:đặt hàng|deliver:giao hàng|deadline:hạn chót|contract:hợp đồng|have a deal:chốt, thoả thuận xong
@Mua sắm|Shopping|mua-sam
#Khách không hài lòng|An unhappy customer
>Hi, I bought this yesterday, and it doesn't work. Can you help me?|Chào bạn, tôi mua cái này hôm qua mà nó không chạy. Bạn giúp tôi được không?|I'm so sorry about that. Let me take a look.|Tôi rất xin lỗi. Để tôi xem thử.
I've been waiting for an hour. Where's my order?|Tôi chờ cả tiếng rồi. Đồ của tôi đâu?|I'm so sorry. Let me check right now.|Tôi rất xin lỗi. Tôi kiểm tra ngay ạ.
This is the wrong size. What can you do?|Cái này sai cỡ rồi. Bạn giải quyết sao?|I can change it for you today.|Tôi đổi cho anh chị ngay hôm nay.
Can I get my money back?|Tôi lấy lại tiền được không?|Yes, you can. Do you have the receipt?|Dạ được. Anh chị có hoá đơn không?
How long will it take?|Mất bao lâu?|It'll take about five minutes. Please have a seat.|Chừng năm phút ạ. Mời anh chị ngồi.
Will this happen again?|Chuyện này có xảy ra nữa không?|No, it won't. Thank you for telling us.|Dạ không. Cảm ơn anh chị đã cho chúng tôi biết.
=receipt:hoá đơn|apologize:xin lỗi|wrong size:sai cỡ|money back:hoàn tiền|right now:ngay bây giờ|have a seat:mời ngồi
@Công việc|Work|cong-viec
#Phỏng vấn xin việc|A job interview
>Thanks for coming in today. Could you tell me about yourself?|Cảm ơn bạn đã tới hôm nay. Bạn giới thiệu về mình được không?|Sure. I've worked in marketing for three years.|Vâng. Tôi làm marketing được ba năm rồi.
Could you tell me about yourself?|Bạn giới thiệu về mình được không?|Sure. I've worked in customer service for three years.|Vâng. Tôi làm chăm sóc khách hàng được ba năm.
Why do you want to work here?|Vì sao bạn muốn làm ở đây?|I like your products, and I want to learn more.|Tôi thích sản phẩm của công ty và muốn học thêm.
What are your strengths?|Điểm mạnh của bạn là gì?|I'm careful, and I stay calm under pressure.|Tôi cẩn thận và giữ được bình tĩnh khi áp lực.
What was your hardest day at work?|Ngày làm việc khó nhất của bạn là ngày nào?|Two coworkers were sick, so I did everything myself.|Hai đồng nghiệp bị ốm nên tôi phải tự làm hết.
When can you start?|Khi nào bạn bắt đầu được?|I can start at the beginning of next month.|Đầu tháng sau tôi bắt đầu được.
=strength:điểm mạnh|experience:kinh nghiệm|salary:lương|customer service:chăm sóc khách hàng|stay calm:giữ bình tĩnh|under pressure:khi bị áp lực`});
// Mỗi trạm: [phim có người thật trong cảnh giống vậy, hoặc tên ảnh, rồi chỗ đặt mặt người khi cắt ảnh tròn; tình huống; vai của Bara khi nhập vai (tiếng Anh, gửi cho thầy); việc mang ra đời thật]
const TRAM = {
h:[
 ['v1-50 14%','Bạn bước vào lớp mới, chưa quen ai. Một bạn tên Emma tới bắt chuyện.','You are Emma, a friendly classmate on the first day of school. You do not know the learner yet.','Ghi âm 20 giây giới thiệu mình: tên, ngành học, một sở thích.'],
 ['v2-17 92%','Thầy vừa giảng xong mà bạn chưa hiểu. Giơ tay hỏi đi.','You are a patient teacher. The lesson has just ended and the learner has questions about it.','Viết ra một chỗ bạn đang thắc mắc trong bài học, rồi hỏi to bằng tiếng Anh.'],
 ['v2-14 6%','Cả lớp chia nhóm làm dự án. Bạn phải nhận việc, góp ý và hẹn ngày gặp.','You are a classmate in the same project group. Plan the work together and agree on a day to meet.','Nhắn vào nhóm lớp một câu tiếng Anh hẹn giờ gặp.'],
 ['library','Bạn cần mượn sách và làm thẻ. Cô thủ thư chỉ nói tiếng Anh.','You are a librarian at a school library. The learner wants to borrow a book and get a card.','Ra nhà sách hoặc thư viện, tìm một cuốn tiếng Anh mỏng và đọc to trang đầu.'],
 ['v1-21 20%','Tới giờ ăn, mấy bạn nước ngoài rủ bạn ngồi chung bàn.','You are a classmate having lunch at the same table. Chat about food and weekend plans.','Trưa nay gọi tên năm món trên bàn bằng tiếng Anh.'],
 ['v2-3','Câu lạc bộ đang tuyển người. Bạn tới hỏi và xin vào.','You are the leader of a school music club. The learner wants to join. Ask why and explain when you meet.','Nói 30 giây: vì sao bạn thích sở thích của mình.'],
 ['v1-5','Bạn tới lớp trễ mười phút, bài tập lại để quên ở nhà.','You are a strict but kind teacher. The learner is late and forgot the homework.','Viết một tin nhắn ngắn bằng tiếng Anh xin thầy cô thêm hai ngày.'],
 ['v1-28','Tuần sau thi. Bạn rủ một người bạn học chung.','You are a classmate. There is an exam next week and you want to study together.','Giải thích một ý trong bài học bằng tiếng Anh, như đang giảng cho bạn cùng bàn.'],
 ['v1-40','Tới lượt bạn đứng trước lớp. Nói xong thì có người hỏi.','You are in the audience. The learner is giving a short presentation. Ask simple questions about it.','Đứng trước gương, nói một phút về một bức hình trong điện thoại.'],
 ['v1-16','Một bạn từ Canada vừa chuyển tới trường. Bạn là người dẫn đường.','You are a student from Canada who just moved to Vietnam. You are curious about food, weather and weekends.','Kể cho Bara nghe ba món nhất định phải ăn ở quê bạn.'],
 ['v1-19','Quán cà phê gần trường đang tìm người làm. Chủ quán hỏi bạn mấy câu.','You are the owner of a coffee shop near a school. Interview the learner for a part-time job.','Ra quán quen, nghĩ sẵn câu gọi món bằng tiếng Anh rồi nói thầm trước khi gọi.'],
 ['v2-23','Ba thầy cô ngồi trước mặt bạn. Mười phút để họ nhớ tên bạn.','You are on a scholarship committee. Interview the learner kindly and ask for one real example.','Quay video một phút trả lời: bạn tự hào nhất về điều gì?']],
l:[
 ['v1-7','Công ty mới, bàn mới, chưa biết ai. Mark ở cùng nhóm tới chào bạn.','You are Mark, a friendly coworker on the same team. Today is the learner\'s first day.','Ghi âm 20 giây giới thiệu mình: tên, công việc, làm được bao lâu.'],
 ['v1-20','Năm phút bên ly cà phê. Chuyện phiếm thôi, mà nhờ vậy mới thân.','You are a coworker on a coffee break. Make small talk about the weekend, the weather and food.','Hỏi một đồng nghiệp bằng tiếng Anh: cuối tuần của bạn thế nào? Hỏi cho vui cũng được.'],
 ['v1-46','Máy trục trặc, việc gấp. Bạn cần nhờ người bên cạnh.','You are a helpful coworker. The learner has a computer problem and needs a hand.','Viết một tin nhắn tiếng Anh nhờ đồng nghiệp xem giúp một việc.'],
 ['v2-10 96%','Điện thoại reo, đầu dây bên kia nói tiếng Anh. Sếp bạn không có ở đó.','You are Sarah, calling the learner\'s office. You want to speak to the manager, who is not there. Leave a message.','Tập ba lần câu nghe máy: tên công ty, tên bạn, rồi hỏi giúp gì được.'],
 ['v1-41','Cuộc họp bằng tiếng Anh, và người ta vừa hỏi ý kiến bạn.','You are leading a short team meeting about a new schedule. Ask the learner for opinions.','Trước cuộc họp tới, viết sẵn một câu tiếng Anh góp ý và đọc to.'],
 ['v1-32','Sếp ghé bàn hỏi việc tới đâu rồi. Bạn có một phút để báo.','You are the learner\'s manager. Ask for a quick update: what is done, what is next, any problems.','Cuối ngày nói 30 giây: hôm nay làm xong gì, mai làm gì.'],
 ['v1-27','Bạn bị sốt, hoặc nhà có việc. Phải xin nghỉ cho khéo.','You are the learner\'s manager. The learner needs time off. Ask when, why and who will cover the work.','Viết một email ba câu bằng tiếng Anh xin nghỉ một ngày.'],
 ['v2-7','Khách từ Singapore vừa xuống sân bay. Cả ngày hôm nay bạn đi cùng.','You are David, a business visitor from Singapore who just landed in Vietnam. Ask about the hotel, food and plans.','Nói một phút giới thiệu chỗ làm của bạn cho một vị khách tưởng tượng.'],
 ['v1-37','Đồng nghiệp đưa ra một ý mà bạn thấy không ổn. Nói sao cho không mất lòng?','You are a coworker with an idea the learner may not like. Push back a little, but stay friendly.','Chọn một ý bạn không đồng ý trong tuần, nói lại bằng tiếng Anh thật lịch sự.'],
 ['v2-5','Khách muốn mua nhiều, nhưng đòi giảm giá và giao sớm.','You are a buyer who wants a discount and faster delivery. Negotiate with the learner.','Đọc to bằng tiếng Anh giá của năm món đồ quanh bạn.'],
 ['v1-39','Món hàng không chạy, khách đang bực. Bạn phải xin lỗi và gỡ rối.','You are an unhappy customer. The thing you bought does not work. Calm down when the learner helps you.','Tập xin lỗi bằng tiếng Anh ba lần, mỗi lần chậm hơn và nhẹ giọng hơn.'],
 ['v2-2','Công việc bạn muốn, người phỏng vấn nói tiếng Anh. Hít sâu rồi vào thôi.','You are interviewing the learner for a job. Ask about experience, strengths and one hard day at work.','Quay video một phút tự giới thiệu như đang phỏng vấn.']]
};

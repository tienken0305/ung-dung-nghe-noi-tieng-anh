// Gợi ý cho phần nói ba lượt theo chủ đề của tháng: mỗi chủ đề nhỏ có bốn câu hỏi đi từ đầu tới cuối câu chuyện, và ba bốn mẫu câu để mượn.
// Mỗi tháng bốn chủ đề nhỏ, đúng thứ tự weeks trong data.js, ngăn nhau bằng dấu #. Dòng bắt đầu bằng dấu + là mẫu câu, dấu … là chỗ để thay bằng chuyện của mình.
const GOIYTX = {
daily:`What's your name, and where are you from?|Bạn tên gì, từ đâu tới?
What do you do?|Bạn làm nghề gì?
Who do you live with?|Bạn sống với ai?
What do you like doing in your free time?|Lúc rảnh bạn thích làm gì?
+My name's … and I'm from …|Tôi tên là…, tôi từ… tới.
+I work as a …|Tôi làm nghề…
+In my free time, I like …|Lúc rảnh, tôi thích…
#
What time do you usually get up?|Bạn thường dậy lúc mấy giờ?
What is the first thing you do?|Việc đầu tiên bạn làm là gì?
What do you have for breakfast?|Bạn ăn sáng món gì?
How do you get to work or school?|Bạn đi làm, đi học bằng gì?
+I usually get up at …|Tôi thường dậy lúc…
+The first thing I do is …|Việc đầu tiên tôi làm là…
+After that, I …|Sau đó, tôi…
#
What time do you finish work or school?|Mấy giờ bạn xong việc, tan học?
What do you do after dinner?|Ăn tối xong bạn làm gì?
What is different on the weekend?|Cuối tuần có gì khác?
What time do you go to bed?|Bạn đi ngủ lúc mấy giờ?
+After dinner, I usually …|Ăn tối xong, tôi thường…
+On weekends, I …|Cuối tuần, tôi…
+I try to go to bed before …|Tôi cố đi ngủ trước…
#
How does your day start?|Một ngày của bạn bắt đầu thế nào?
What do you do before lunch?|Trước bữa trưa bạn làm những gì?
What is the busiest part of your day?|Lúc nào trong ngày bạn bận nhất?
How does your day end?|Một ngày của bạn kết thúc thế nào?
+My day starts at …|Một ngày của tôi bắt đầu lúc…
+The busiest part of my day is …|Lúc bận nhất trong ngày là…
+At the end of the day, I …|Cuối ngày, tôi…`,
hobby:`What do you like to do in your free time?|Lúc rảnh bạn thích làm gì?
How often do you do it?|Bạn làm việc đó bao lâu một lần?
Where do you do it, and who with?|Bạn làm ở đâu, với ai?
When did you start?|Bạn bắt đầu từ khi nào?
+I'm really into …|Tôi rất mê…
+I do it … times a week.|Tôi làm việc đó … lần một tuần.
+I started … years ago.|Tôi bắt đầu từ … năm trước.
#
What is your favorite hobby?|Bạn thích thú vui nào nhất?
Why do you like it?|Vì sao bạn thích?
How do you feel when you do it?|Lúc làm việc đó bạn thấy thế nào?
What is difficult about it?|Nó khó ở chỗ nào?
+I like it because …|Tôi thích vì…
+It helps me …|Nó giúp tôi…
+I'm not very good at it, but …|Tôi không giỏi lắm, nhưng…
#
Who do you want to invite?|Bạn muốn rủ ai?
Where do you want to go, and when?|Bạn muốn đi đâu, lúc nào?
What can you do there together?|Tới đó hai người làm gì được?
They are busy that day. What do you say?|Hôm đó họ bận. Bạn nói sao?
+Do you want to … with me?|Bạn có muốn … cùng tôi không?
+How about … at …?|… lúc … thì sao?
+No worries. Maybe next time.|Không sao. Để lần sau nhé.
#
What do you and your friends like doing together?|Bạn và bạn bè thích làm gì cùng nhau?
What do people your age do for fun?|Người tầm tuổi bạn hay chơi gì?
What new hobby do you want to try?|Bạn muốn thử thú vui mới nào?
What do you want to ask me about my hobbies?|Bạn muốn hỏi tôi điều gì về sở thích của tôi?
+My friends and I like …|Tôi và bạn bè thích…
+I'd love to try …|Tôi rất muốn thử…
+What about you? Do you like …?|Còn bạn? Bạn có thích … không?`,
family:`How many people are there in your family?|Nhà bạn có mấy người?
What do they do?|Họ làm gì?
Who are you closest to?|Bạn thân với ai nhất?
What do you do together?|Cả nhà hay làm gì cùng nhau?
+There are … people in my family.|Nhà tôi có … người.
+My mom is a …, and my dad is a …|Mẹ tôi làm…, còn bố tôi làm…
+I'm closest to …|Tôi thân nhất với…
#
Who do you want to talk about?|Bạn muốn kể về ai?
What does this person look like?|Người đó trông thế nào?
What is this person like?|Tính người đó ra sao?
What do they do that makes you think so?|Họ làm gì mà bạn thấy vậy?
+She's tall and has … hair.|Cô ấy cao, tóc…
+He's very …, but a little …|Anh ấy rất…, nhưng hơi…
+For example, he always …|Ví dụ, anh ấy luôn…
#
Who is your best friend?|Bạn thân nhất của bạn là ai?
How did you meet?|Hai người quen nhau thế nào?
What do you like about this friend?|Bạn thích điều gì ở người bạn này?
How do you keep in touch?|Hai người giữ liên lạc bằng cách nào?
+We met when …|Chúng tôi quen nhau khi…
+We've been friends for … years.|Chúng tôi chơi với nhau … năm rồi.
+We talk about …|Chúng tôi hay nói chuyện về…
#
Who were you with, and where?|Lúc đó bạn ở với ai, ở đâu?
What happened?|Chuyện gì đã xảy ra?
What did you say or do?|Bạn đã nói gì, làm gì?
Why do you still remember it?|Vì sao tới giờ bạn vẫn nhớ?
+I remember the day we …|Tôi nhớ cái ngày chúng tôi…
+We went to …, and then …|Chúng tôi đi…, rồi…
+I still remember it because …|Tôi vẫn nhớ vì…`,
food:`What is your favorite food?|Bạn thích món gì nhất?
What is in it?|Trong món đó có gì?
What does it taste like?|Vị của nó thế nào?
Where do you usually eat it?|Bạn thường ăn ở đâu?
+My favorite food is …|Món tôi thích nhất là…
+It's made with …|Món này làm từ…
+It's a little …, but I love it.|Nó hơi…, nhưng tôi rất thích.
#
You are in a café. What do you order?|Bạn đang ở quán. Bạn gọi gì?
What do you ask about the menu?|Bạn hỏi gì về thực đơn?
They bring the wrong dish. What do you say?|Họ mang nhầm món. Bạn nói sao?
You want to pay. What do you say?|Bạn muốn trả tiền. Bạn nói sao?
+Could I have …, please?|Cho tôi … được không?
+What do you recommend?|Bạn gợi ý món nào?
+Sorry, I ordered …|Xin lỗi, tôi gọi … cơ.
+Can I have the bill, please?|Cho tôi tính tiền nhé?
#
What Vietnamese food should a visitor try first?|Khách tới Việt Nam nên thử món gì đầu tiên?
What is it made with?|Món đó làm từ gì?
How do people eat it?|Người ta ăn món đó thế nào?
Where is a good place to try it?|Ăn ở đâu thì ngon?
+You have to try …|Bạn phải thử…
+It's a kind of …|Nó là một loại…
+You eat it with …|Món này ăn với…
#
What can you cook?|Bạn biết nấu món gì?
What do you need?|Cần những gì?
How do you make it, step by step?|Nấu thế nào, từng bước một?
Who do you cook it for?|Bạn nấu cho ai ăn?
+First, I cut …|Đầu tiên, tôi cắt…
+Then I add … and cook it for … minutes.|Rồi tôi cho … vào, nấu … phút.
+It only takes … minutes.|Chỉ mất … phút.`,
work:`What do you do for work?|Bạn làm nghề gì?
What do you do on a normal day?|Ngày thường bạn làm những gì?
What do you like most about your job?|Bạn thích nhất điều gì ở công việc này?
What is difficult about it?|Khó ở chỗ nào?
+I work in …|Tôi làm trong ngành…
+Every day, I have to …|Mỗi ngày tôi phải…
+What I like most is …|Điều tôi thích nhất là…
#
Who do you work with?|Bạn làm cùng ai?
What are you working on now?|Bạn đang làm việc gì?
What do you talk about at lunch?|Giờ ăn trưa mọi người nói chuyện gì?
Who helps you the most at work?|Ở chỗ làm, ai giúp bạn nhiều nhất?
+I work with … people.|Tôi làm cùng … người.
+Right now, I'm working on …|Hiện giờ tôi đang làm…
+… always helps me with …|… luôn giúp tôi việc…
#
What do you often need help with?|Bạn hay cần giúp việc gì?
How do you ask for help politely?|Bạn nhờ thế nào cho lịch sự?
Someone asks for help, but you are busy. What do you say?|Có người nhờ mà bạn đang bận. Bạn nói sao?
Someone helped you. What do you say?|Có người vừa giúp bạn. Bạn nói gì?
+Could you help me with …?|Bạn giúp tôi … được không?
+I'm a bit busy now. Can I do it …?|Giờ tôi hơi bận. Tôi làm … được không?
+Thank you so much for …|Cảm ơn bạn nhiều vì…
#
Can you tell me about yourself?|Bạn giới thiệu về mình đi?
What are you good at?|Bạn giỏi việc gì?
Why do you want this job?|Vì sao bạn muốn làm việc này?
Do you have any questions for us?|Bạn có câu hỏi nào cho chúng tôi không?
+I've worked as a … for … years.|Tôi làm nghề … được … năm rồi.
+I'm good at …|Tôi giỏi…
+I'd like this job because …|Tôi muốn việc này vì…`,
shop:`You are in a clothes shop. What are you looking for?|Bạn đang ở tiệm quần áo. Bạn tìm gì?
What do you ask about the price and the size?|Bạn hỏi giá, hỏi cỡ thế nào?
It doesn't fit. What do you say?|Mặc không vừa. Bạn nói sao?
How do you want to pay?|Bạn muốn trả bằng gì?
+Hi, I'm looking for …|Chào bạn, tôi đang tìm…
+Do you have this in …?|Cái này có … không?
+It's too … for me.|Nó … quá so với tôi.
+Can I pay by …?|Tôi trả bằng … được không?
#
What two things do you want to compare?|Bạn muốn so sánh hai món nào?
Which one is cheaper?|Món nào rẻ hơn?
Which one is better, and why?|Món nào tốt hơn, vì sao?
Which one do you want to buy?|Bạn muốn mua món nào?
+This one is … than that one.|Cái này … hơn cái kia.
+It's more expensive, but …|Nó đắt hơn, nhưng…
+I'll take … because …|Tôi lấy … vì…
#
What do you usually buy online?|Bạn hay mua gì trên mạng?
What was the last thing you ordered?|Món gần nhất bạn đặt là gì?
What do you check before you buy?|Trước khi mua bạn xem những gì?
Did you ever have a problem with an order?|Đã bao giờ bạn gặp trục trặc với đơn hàng chưa?
+I usually buy … online.|Tôi hay mua … trên mạng.
+It took … days to arrive.|Mất … ngày mới tới nơi.
+I always check … first.|Tôi luôn xem … trước.
#
What did you buy, and when?|Bạn đã mua gì, hôm nào?
What is wrong with it?|Nó bị sao?
Do you want a new one or your money back?|Bạn muốn đổi cái mới hay lấy lại tiền?
They ask for the receipt. What do you say?|Họ hỏi hóa đơn. Bạn nói sao?
+I bought this … ago, but …|Tôi mua cái này … trước, nhưng…
+I'd like to return it, please.|Tôi muốn trả lại món này.
+Can I get my money back?|Tôi lấy lại tiền được không?
+Here's the receipt.|Hóa đơn đây ạ.`,
travel:`Where do you want to go?|Bạn muốn tới đâu?
What do you ask a person on the street?|Bạn hỏi người đi đường thế nào?
They speak too fast. What do you say?|Họ nói nhanh quá. Bạn nói sao?
How do I get to your house from here?|Từ đây tới nhà bạn đi thế nào?
+Excuse me, how do I get to …?|Xin lỗi, tới … thì đi đường nào ạ?
+Go straight, then turn left at …|Đi thẳng, rồi rẽ trái ở…
+Sorry, could you say that again?|Xin lỗi, bạn nói lại được không?
#
Where are you flying to?|Bạn bay tới đâu?
You are at the front desk of a hotel. What do you say?|Bạn đang ở quầy lễ tân khách sạn. Bạn nói gì?
There is a problem with your room. What is it?|Phòng của bạn có trục trặc. Bị gì vậy?
What do you want to know about breakfast and check-out?|Bạn muốn hỏi gì về bữa sáng và giờ trả phòng?
+I have a reservation under …|Tôi có đặt phòng, tên…
+The … in my room isn't working.|… trong phòng tôi bị hỏng.
+What time is …?|… lúc mấy giờ ạ?
#
Where did you go, and who with?|Bạn đã đi đâu, với ai?
How did you get there?|Bạn tới đó bằng gì?
What did you do there?|Ở đó bạn làm những gì?
What was the best part?|Đoạn nào hay nhất?
+Last …, I went to … with …|… vừa rồi, tôi đi … với…
+We stayed there for … days.|Chúng tôi ở đó … ngày.
+The best part was …|Hay nhất là…
#
Where do you want to go next?|Chuyến tới bạn muốn đi đâu?
When are you going, and for how long?|Khi nào bạn đi, đi bao lâu?
What do you want to see and eat there?|Tới đó bạn muốn xem gì, ăn gì?
What do you need to do before the trip?|Trước chuyến đi bạn cần làm gì?
+I'd love to go to …|Tôi rất muốn đi…
+We're going to stay for … days.|Chúng tôi sẽ ở lại … ngày.
+I need to book …|Tôi cần đặt…`,
health:`How are you feeling today?|Hôm nay bạn thấy thế nào?
Why do you feel that way?|Vì sao bạn thấy vậy?
What do you do when you are stressed?|Lúc căng thẳng bạn làm gì?
What always makes you feel better?|Điều gì luôn làm bạn thấy khá hơn?
+I feel a little … today.|Hôm nay tôi thấy hơi…
+I think it's because …|Chắc là vì…
+… always makes me feel better.|… luôn làm tôi thấy khá hơn.
#
What's wrong?|Bạn bị sao?
When did it start?|Bị từ khi nào?
Are you taking any medicine?|Bạn có đang uống thuốc gì không?
What do you want to ask the doctor?|Bạn muốn hỏi bác sĩ điều gì?
+I have a …|Tôi bị…
+It started … ago.|Bị từ … trước.
+How often should I take this?|Thuốc này bao lâu uống một lần ạ?
#
Your friend can't sleep. What should they do?|Bạn của bạn mất ngủ. Họ nên làm gì?
Your friend is always tired. What do you say?|Bạn của bạn lúc nào cũng mệt. Bạn nói gì?
What shouldn't people do when they are sick?|Lúc ốm thì không nên làm gì?
What is the best advice someone gave you?|Lời khuyên hay nhất bạn từng nhận là gì?
+You should …|Bạn nên…
+Why don't you …?|Hay là bạn thử … xem?
+If I were you, I'd …|Nếu là bạn, tôi sẽ…
#
What healthy habit do you have?|Bạn có thói quen nào tốt cho sức khỏe?
How often do you exercise?|Bao lâu bạn tập thể dục một lần?
What bad habit do you want to stop?|Bạn muốn bỏ thói quen xấu nào?
What will you do differently this week?|Tuần này bạn sẽ làm gì khác đi?
+I try to … every day.|Tôi cố … mỗi ngày.
+I exercise … times a week.|Tôi tập … lần một tuần.
+This week, I'm going to …|Tuần này tôi sẽ…`,
story:`What did you do yesterday morning?|Sáng qua bạn làm gì?
Where did you go, and who did you see?|Bạn đi đâu, gặp ai?
What happened in the evening?|Buổi tối có chuyện gì?
What was the best part of the day?|Lúc nào trong ngày vui nhất?
+Yesterday I got up at …, and then I …|Hôm qua tôi dậy lúc…, rồi tôi…
+After that, I …|Sau đó, tôi…
+The best part was when …|Vui nhất là lúc…
#
Where did you live when you were a child?|Hồi nhỏ bạn sống ở đâu?
What were you like?|Hồi đó bạn là đứa trẻ thế nào?
What games did you play?|Bạn hay chơi trò gì?
What do you miss about that time?|Bạn nhớ điều gì ở hồi đó?
+When I was a child, I lived in …|Hồi nhỏ tôi sống ở…
+I used to …|Hồi đó tôi hay…
+What I miss most is …|Tôi nhớ nhất là…
#
When and where did it happen?|Chuyện xảy ra lúc nào, ở đâu?
What were you doing?|Lúc đó bạn đang làm gì?
Then what happened?|Rồi chuyện gì xảy ra?
What did the other people do?|Những người khác làm gì?
+Guess what happened to me …|Đoán xem … có chuyện gì xảy ra với tôi.
+I was … when suddenly …|Tôi đang … thì bỗng nhiên…
+Everyone started laughing.|Mọi người phá lên cười.
#
Think of a day you will never forget. What day was it?|Nghĩ tới một ngày bạn không bao giờ quên. Đó là ngày nào?
What happened first?|Đầu tiên có chuyện gì?
How did you feel?|Lúc đó bạn thấy thế nào?
What did you learn from it?|Bạn rút ra được điều gì?
+It was the day I …|Đó là ngày tôi…
+I was so … that I couldn't …|Tôi … tới mức không … nổi.
+In the end, …|Cuối cùng thì…`,
media:`What is your favorite movie?|Bạn thích phim nào nhất?
What kind of movie is it?|Phim đó thuộc loại gì?
Who is your favorite character?|Bạn thích nhân vật nào nhất?
How many times have you seen it?|Bạn xem mấy lần rồi?
+My favorite movie is …|Phim tôi thích nhất là…
+It's a … about …|Đó là một phim … về…
+I like … because …|Tôi thích … vì…
#
Who is the story about?|Phim kể về ai?
What problem do they have?|Họ gặp chuyện gì?
What do they do about it?|Họ xử lý thế nào?
What do you think of the ending?|Bạn thấy đoạn kết thế nào?
+It's about a … who …|Phim kể về một … …
+One day, he …|Một hôm, anh ấy…
+I thought the ending was …|Tôi thấy đoạn kết…
#
What kind of music do you like?|Bạn thích loại nhạc nào?
When do you listen to it?|Bạn nghe lúc nào?
What do you watch the most on YouTube?|Bạn xem gì nhiều nhất trên YouTube?
What did you learn from YouTube?|Bạn học được gì từ YouTube?
+I mostly listen to …|Tôi chủ yếu nghe…
+I listen to music when I'm …|Tôi nghe nhạc lúc đang…
+My favorite channel is …|Kênh tôi thích nhất là…
#
What movie, song or app do you want to recommend?|Bạn muốn giới thiệu phim, bài hát hay ứng dụng nào?
What is good about it?|Nó hay ở chỗ nào?
Is there anything you don't like?|Có gì bạn không thích không?
Who is it good for?|Nó hợp với ai?
+I highly recommend …|Tôi rất khuyên bạn thử…
+I found it really …|Tôi thấy nó rất…
+It's perfect for people who …|Nó rất hợp với những ai…`,
plans:`What are you going to do this weekend?|Cuối tuần này bạn định làm gì?
Who are you going with?|Bạn đi với ai?
What will you do if it rains?|Trời mưa thì bạn làm gì?
What are you looking forward to the most?|Bạn mong điều gì nhất?
+I'm going to …|Tôi định…
+If it rains, I'll …|Nếu trời mưa, tôi sẽ…
+I'm looking forward to …|Tôi đang mong…
#
What do you want to do next year?|Năm tới bạn muốn làm gì?
What is the first step?|Bước đầu tiên là gì?
What might be difficult?|Cái gì có thể sẽ khó?
Who can help you?|Ai có thể giúp bạn?
+Next year, I want to …|Năm tới, tôi muốn…
+My first step is to …|Bước đầu tiên của tôi là…
+It might be hard because …|Có thể sẽ khó vì…
#
If you have one free month, what will you do?|Nếu được nghỉ một tháng, bạn sẽ làm gì?
If a friend visits your city, where will you go?|Nếu có bạn tới thành phố của bạn chơi, hai người sẽ đi đâu?
If your English gets better, what will change?|Nếu tiếng Anh của bạn tốt lên, điều gì sẽ thay đổi?
If your plan doesn't work, what will you do?|Nếu kế hoạch không thành, bạn sẽ làm gì?
+If I have time, I'll …|Nếu có thời gian, tôi sẽ…
+If my English gets better, I can …|Nếu tiếng Anh tốt lên, tôi có thể…
+If it doesn't work, I'll …|Nếu không được, tôi sẽ…
#
What is your biggest dream?|Ước mơ lớn nhất của bạn là gì?
Why is it important to you?|Vì sao nó quan trọng với bạn?
What are you doing now to get there?|Bây giờ bạn đang làm gì để tới được đó?
What will your life be like in five years?|Năm năm nữa cuộc sống của bạn sẽ thế nào?
+My biggest dream is to …|Ước mơ lớn nhất của tôi là…
+It's important to me because …|Nó quan trọng với tôi vì…
+In five years, I hope to …|Năm năm nữa, tôi hy vọng…`,
opinion:`Is it better to live in a city or in the countryside?|Sống ở thành phố hay ở quê tốt hơn?
Why do you think so?|Vì sao bạn nghĩ vậy?
Some people don't agree. What do they say?|Có người không đồng ý. Họ nói gì?
What do you answer?|Bạn đáp lại thế nào?
+In my opinion, …|Theo tôi, …
+I see your point, but …|Tôi hiểu ý bạn, nhưng…
+You're right about … However, …|Bạn nói đúng về… Tuy nhiên, …
#
Should children learn English early?|Trẻ em có nên học tiếng Anh sớm không?
What is your main reason?|Lý do chính của bạn là gì?
Can you give an example from your life?|Bạn cho một ví dụ trong đời mình được không?
Is there anything bad about it?|Có mặt nào không tốt không?
+I think so because …|Tôi nghĩ vậy vì…
+For example, when I was …, I …|Ví dụ, hồi tôi…, tôi…
+That's why I think …|Vì thế tôi nghĩ…
#
What was the best part of your year?|Điều vui nhất trong năm của bạn là gì?
What was the hardest part?|Khó khăn nhất là gì?
What have you learned this year?|Năm nay bạn đã học được gì?
How has your English changed?|Tiếng Anh của bạn đã thay đổi thế nào?
+The best part of my year was …|Điều vui nhất trong năm của tôi là…
+I've learned how to …|Tôi đã học được cách…
+I'm proud that I …|Tôi tự hào vì mình…
#
What has changed in your life this year?|Năm nay cuộc sống của bạn có gì thay đổi?
What are you busy with these days?|Dạo này bạn bận việc gì?
What do you think about a lot these days?|Dạo này bạn hay nghĩ tới chuyện gì?
What will you do with your English next year?|Năm tới bạn sẽ dùng tiếng Anh vào việc gì?
+A lot has changed since …|Từ … tới giờ có nhiều thay đổi.
+These days, I'm busy with …|Dạo này tôi bận…
+By the way, …|À mà, …`};
// gợi ý của chủ đề nhỏ thứ k trong tháng: {q:[[câu hỏi, nghĩa]…], m:[[mẫu câu, nghĩa]…]}
const goiY = (id,k)=>{ const L=GOIYTX[id].split('\n#\n')[k].split('\n').map(x=>x.split('|')); return {q:L.filter(x=>x[0][0]!=='+'),m:L.filter(x=>x[0][0]==='+').map(([a,v])=>[a.slice(1),v])} };

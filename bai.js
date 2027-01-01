// Bài nói mỗi ngày của năm 2027: câu hỏi, câu trả lời mẫu, từ mới, và lời Claude mở đầu khi trò chuyện về bài đó. Soạn riêng cho app này.
// @chủ đề lớn|tên Anh|tên trong đường dẫn   #bài|tên Anh   >lời mở đầu|nghĩa|câu trả lời mẫu|nghĩa   câu hỏi|nghĩa|câu trả lời|nghĩa   =từ:nghĩa|từ:nghĩa
// Số 0 là mấy bài khởi động cuối năm 2026, 1 đến 12 là các tháng. Tháng nào chưa có bài thì app dùng chủ đề lớn của mười ngày đó.
const BAITX = {
0:`@Khởi động|Warm-up|chao
#Chào hỏi|Saying hello
>Hi there! It's nice to meet you. Where are you from?|Chào bạn! Rất vui được gặp bạn. Bạn từ đâu tới?|I'm from Vietnam.|Tôi đến từ Việt Nam.
Hi! How's it going?|Chào bạn! Dạo này thế nào?|Hi! It's going well, thanks.|Chào bạn! Vẫn ổn, cảm ơn nhé.
What's your name?|Bạn tên gì?|My name is Mai. It's nice to meet you.|Tôi tên là Mai. Rất vui được gặp bạn.
Where are you from?|Bạn từ đâu tới?|I'm from Vietnam.|Tôi đến từ Việt Nam.
Is this your first time here?|Bạn tới đây lần đầu à?|Yes, it's my first time here.|Vâng, đây là lần đầu tôi tới đây.
Can I sit here?|Tôi ngồi đây được không?|Sure, please have a seat.|Được chứ, mời bạn ngồi.
=first time:lần đầu|nice to meet you:rất vui được gặp|have a seat:mời ngồi|introduce:giới thiệu|smile:mỉm cười|shake hands:bắt tay
#Hỏi thăm|How are you?
>How are you today? Did you have a good day?|Hôm nay bạn khỏe không? Ngày hôm nay có vui không?|It was busy, but it was good.|Hơi bận, nhưng vui.
How are you today?|Hôm nay bạn khỏe không?|I'm good, thanks. How about you?|Tôi khỏe, cảm ơn. Còn bạn?
How was your day?|Ngày hôm nay của bạn thế nào?|It was busy, but it was good.|Hơi bận, nhưng vui.
Are you tired?|Bạn có mệt không?|I'm a little tired, but I'm okay.|Tôi hơi mệt một chút, nhưng không sao.
What are you doing now?|Bạn đang làm gì đấy?|I'm practicing my English.|Tôi đang luyện tiếng Anh.
How's your family?|Gia đình bạn thế nào?|They're all doing great, thank you.|Cả nhà đều khỏe, cảm ơn bạn.
=a little:một chút|busy:bận|tired:mệt|doing great:rất khỏe, rất ổn|not bad:không tệ|same as always:vẫn như mọi khi
#Khi chưa nghe rõ|When you don't catch it
>Let's practice asking for help. What do you say when someone speaks too fast?|Mình tập nhờ nói lại nhé. Ai đó nói nhanh quá thì bạn nói gì?|Can you speak more slowly?|Bạn nói chậm lại được không?
Did you understand that?|Bạn có hiểu câu đó không?|Sorry, I didn't catch that.|Xin lỗi, tôi chưa nghe kịp.
Do you want me to say it again?|Bạn muốn tôi nói lại không?|Yes, please. Could you say it again?|Vâng. Bạn nói lại giúp tôi nhé?
Am I speaking too fast?|Tôi nói nhanh quá à?|A little. Can you speak more slowly?|Hơi nhanh. Bạn nói chậm lại được không?
Do you know this word?|Bạn biết từ này không?|No, what does it mean?|Không, từ đó nghĩa là gì?
Is it clear now?|Giờ rõ chưa?|Yes, now I understand. Thank you.|Rồi, giờ tôi hiểu rồi. Cảm ơn bạn.
=catch:nghe kịp|slowly:chậm|clear:rõ|repeat:nhắc lại|mean:có nghĩa là|a little louder:to hơn một chút
#Câu chữa cháy khi bí|Buying time
>Let's practice buying time. What do you do when you forget a word in English?|Mình tập câu chữa cháy nhé. Quên mất một từ tiếng Anh thì bạn làm gì?|I say, let me think for a second.|Tôi nói là để tôi nghĩ một giây.
What do you think about this?|Bạn nghĩ gì về chuyện này?|Let me think for a second.|Để tôi nghĩ một giây.
How do you say that in English?|Cái đó tiếng Anh nói thế nào?|I don't know the word, but I can explain it.|Tôi không biết từ đó, nhưng tôi giải thích được.
Why is that?|Sao lại thế?|That's a good question.|Câu hỏi hay đấy.
Are you sure?|Bạn chắc không?|I'm not sure, but I think so.|Tôi không chắc, nhưng tôi nghĩ vậy.
Do you want to try again?|Bạn muốn thử lại không?|Yes, let me try one more time.|Có, để tôi thử thêm lần nữa.
=for a second:một giây thôi|explain:giải thích|sure:chắc chắn|one more time:thêm lần nữa|let me see:để tôi xem|how do I put it:nói sao nhỉ`,
1:`@Bản thân|About me|toi
#Năm mới của tôi|My new year
>It's a new year! What do you want to do differently this year?|Năm mới rồi! Năm nay bạn muốn làm gì khác đi?|I want to exercise more and worry less.|Tôi muốn tập thể dục nhiều hơn và bớt lo đi.
What do you want to do this year?|Năm nay bạn muốn làm gì?|This year, I want to speak English well.|Năm nay tôi muốn nói tiếng Anh tốt.
What else do you want to do?|Bạn còn muốn làm gì nữa?|I also want to exercise more.|Tôi cũng muốn tập thể dục nhiều hơn.
What did you do last year?|Năm ngoái bạn làm gì?|Last year, I worked too much.|Năm ngoái tôi làm việc nhiều quá.
How will you keep your promise?|Làm sao bạn giữ được lời hứa?|I'll do a little every day.|Mỗi ngày tôi sẽ làm một chút.
Are you excited about this year?|Bạn có háo hức về năm nay không?|I think it's going to be a good year.|Tôi nghĩ đây sẽ là một năm tốt.
=this year:năm nay|exercise:tập thể dục|too much:quá nhiều|promise:lời hứa|every day:mỗi ngày|be excited:háo hức
#Tên tôi|My name
>Let's talk about names. Does your name have a special meaning?|Mình nói về tên nhé. Tên bạn có ý nghĩa gì đặc biệt không?|Yes, it means south, like the south of Vietnam.|Có, nó nghĩa là phía nam, như miền Nam Việt Nam.
What's your name?|Bạn tên gì?|My name is Nam.|Tôi tên là Nam.
Is it a common name?|Tên đó có phổ biến không?|It's a very common name in Vietnam.|Ở Việt Nam tên này rất phổ biến.
What does your name mean?|Tên bạn nghĩa là gì?|It means south, like the south of Vietnam.|Nó nghĩa là phía nam, như miền Nam Việt Nam.
Do you have a nickname?|Bạn có biệt danh không?|My family has a funny nickname for me.|Ở nhà có một biệt danh rất buồn cười cho tôi.
What should I call you?|Tôi nên gọi bạn là gì?|But you can just call me Nam.|Nhưng bạn cứ gọi tôi là Nam.
=common:phổ biến|nickname:biệt danh|full name:họ tên đầy đủ|first name:tên|last name:họ|spell:đánh vần
#Quê tôi|My hometown
>Let's talk about your hometown. What do you miss most about it?|Mình nói về quê bạn nhé. Bạn nhớ nhất điều gì ở đó?|I miss the quiet mornings and the fresh fish.|Tôi nhớ những buổi sáng yên tĩnh và cá tươi.
Where are you from?|Quê bạn ở đâu?|I'm from a small town in Vietnam.|Tôi đến từ một thị trấn nhỏ ở Việt Nam.
Is it near the sea?|Chỗ đó có gần biển không?|It's near the sea, so we eat a lot of fish.|Nó gần biển nên chúng tôi ăn nhiều cá.
What is your hometown like?|Quê bạn thế nào?|It's quiet, and the people are friendly.|Ở đó yên tĩnh và người dân thân thiện.
What is it famous for?|Nơi đó nổi tiếng về gì?|It's famous for its food and its beach.|Nó nổi tiếng về đồ ăn và bãi biển.
How often do you go back?|Bạn có hay về không?|I go back two or three times a year.|Mỗi năm tôi về hai ba lần.
=hometown:quê|small town:thị trấn nhỏ|beach:bãi biển|friendly:thân thiện|famous for:nổi tiếng về|countryside:nông thôn
#Nơi tôi đang sống|Where I live now
>Tell me about the place where you live now. What is your street like?|Kể thầy nghe về nơi bạn đang sống đi. Con phố nhà bạn thế nào?|My street is noisy, but it has good food.|Phố nhà tôi ồn, nhưng có đồ ăn ngon.
Where do you live now?|Giờ bạn sống ở đâu?|Now I live in a big city.|Giờ tôi sống ở một thành phố lớn.
Do you live in a house or an apartment?|Bạn ở nhà riêng hay căn hộ?|I live in a small apartment on the third floor.|Tôi ở một căn hộ nhỏ trên tầng ba.
Who do you live with?|Bạn ở với ai?|I live with my family.|Tôi ở cùng gia đình.
What is your street like?|Con phố nhà bạn thế nào?|My street is noisy, but it has good food.|Phố nhà tôi ồn, nhưng có đồ ăn ngon.
Do you like living there?|Bạn có thích sống ở đó không?|I like it because everything is close.|Tôi thích vì cái gì cũng gần.
=apartment:căn hộ|third floor:tầng ba|street:con phố|noisy:ồn ào|close:gần|neighborhood:khu mình ở
#Tuổi và sinh nhật|My age and birthday
>Let's talk about birthdays. What do you usually do on yours?|Mình nói về sinh nhật nhé. Sinh nhật bạn thường làm gì?|I usually have dinner with my family.|Tôi thường ăn tối với gia đình.
How old are you?|Bạn bao nhiêu tuổi?|I'm thirty years old.|Tôi ba mươi tuổi.
When is your birthday?|Sinh nhật bạn khi nào?|My birthday is in October.|Sinh nhật tôi vào tháng Mười.
Do you have a party?|Bạn có làm tiệc không?|I don't have a big party.|Tôi không làm tiệc lớn.
What do you usually do on your birthday?|Sinh nhật bạn thường làm gì?|I usually have dinner with my family.|Tôi thường ăn tối với gia đình.
Do you like getting older?|Bạn có thích thêm tuổi không?|I don't mind getting older.|Thêm tuổi tôi cũng chẳng ngại.
=birthday:sinh nhật|party:bữa tiệc|get older:thêm tuổi|cake:bánh ngọt|candle:cây nến|I don't mind:tôi không ngại
#Công việc của tôi|What I do
>Let's talk about your job. What do you do on a busy day?|Mình nói về công việc của bạn nhé. Ngày bận thì bạn làm những gì?|I answer a lot of emails and go to meetings.|Tôi trả lời nhiều email và đi họp.
What do you do?|Bạn làm nghề gì?|I work in an office.|Tôi làm văn phòng.
Where is your office?|Văn phòng của bạn ở đâu?|My office is in the city center.|Văn phòng của tôi ở trung tâm thành phố.
What time do you start work?|Mấy giờ bạn bắt đầu làm?|I start work at eight in the morning.|Tôi bắt đầu làm lúc tám giờ sáng.
Do you like your job?|Bạn có thích công việc không?|I like my job because I learn new things.|Tôi thích công việc vì học được điều mới.
Are you busy at work?|Đi làm có bận không?|I'm often busy, but my coworkers are nice.|Tôi hay bận, nhưng đồng nghiệp dễ mến.
=office:văn phòng|city center:trung tâm thành phố|coworker:đồng nghiệp|factory:nhà máy|shop:cửa hàng|customer:khách hàng
#Tính tôi thế nào|What I am like
>Let's talk about what you're like. What do your friends say about you?|Mình nói về tính cách nhé. Bạn bè hay nói gì về bạn?|My friends say I'm kind and funny.|Bạn bè bảo tôi tốt bụng và vui tính.
What are you like?|Tính bạn thế nào?|I'm a quiet person.|Tôi là người ít nói.
Are you shy?|Bạn có nhút nhát không?|I'm a little shy with new people.|Với người mới quen tôi hơi ngại.
What do your friends say about you?|Bạn bè nói gì về bạn?|My friends say I'm kind and funny.|Bạn bè bảo tôi tốt bụng và vui tính.
What are you good at?|Bạn giỏi việc gì?|I'm good at listening to people.|Tôi giỏi lắng nghe người khác.
What do you want to change?|Bạn muốn thay đổi điều gì?|I want to talk more and worry less.|Tôi muốn nói nhiều hơn và bớt lo đi.
=quiet:ít nói|shy:nhút nhát|kind:tốt bụng|good at:giỏi việc gì đó|worry:lo lắng|honest:thật thà
#Vì sao tôi học tiếng Anh|Why I learn English
>I'm curious. Why do you want to speak English?|Thầy tò mò quá. Vì sao bạn muốn nói tiếng Anh?|I want to talk to people without fear.|Tôi muốn nói chuyện với mọi người mà không sợ.
Why do you want to learn English?|Vì sao bạn muốn học tiếng Anh?|I need English for my job.|Tôi cần tiếng Anh cho công việc.
How long have you been learning?|Bạn học bao lâu rồi?|I learned it at school, but I forgot a lot.|Hồi đi học tôi có học, nhưng quên nhiều rồi.
What is the hardest part?|Phần nào khó nhất?|Speaking is the hardest part for me.|Với tôi, nói là khó nhất.
How do you practice?|Bạn luyện thế nào?|I listen and speak a little every day.|Mỗi ngày tôi nghe và nói một chút.
What is your goal?|Mục tiêu của bạn là gì?|I want to talk to people without fear.|Tôi muốn nói chuyện với mọi người mà không sợ.
=goal:mục tiêu|fear:nỗi sợ|forget:quên|the hardest part:phần khó nhất|practice:luyện tập|improve:tiến bộ
#Số điện thoại và địa chỉ|My phone number and address
>Let's practice giving directions. How do I get to your home?|Mình tập chỉ đường nhé. Thầy tới nhà bạn bằng cách nào?|It's next to a big supermarket.|Nó ở cạnh một siêu thị lớn.
Can I have your phone number?|Cho tôi xin số điện thoại nhé?|Sure, let me write it down for you.|Được, để tôi ghi ra cho bạn.
What's your address?|Địa chỉ của bạn là gì?|I live at twenty-five Green Street.|Tôi ở số hai mươi lăm phố Green.
How do I get there?|Tới đó bằng cách nào?|It's next to a big supermarket.|Nó ở cạnh một siêu thị lớn.
When can I call you?|Tôi gọi bạn lúc nào được?|You can call me after six.|Bạn gọi tôi sau sáu giờ nhé.
What's the best way to contact you?|Liên lạc với bạn cách nào tiện nhất?|A text message is the easiest way.|Nhắn tin là dễ nhất.
=address:địa chỉ|phone number:số điện thoại|write it down:ghi ra giấy|next to:bên cạnh|text message:tin nhắn|contact:liên lạc
#Căn phòng của tôi|My room
>Let's talk about your room. What can you see from your window?|Mình nói về căn phòng của bạn nhé. Từ cửa sổ bạn nhìn thấy gì?|From the window, I can see a park.|Từ cửa sổ tôi nhìn thấy công viên.
What is your room like?|Phòng bạn thế nào?|My room is small but comfortable.|Phòng tôi nhỏ nhưng thoải mái.
What is in your room?|Trong phòng có gì?|There's a bed, a desk, and a big window.|Có một cái giường, một cái bàn và một cửa sổ lớn.
Is it tidy?|Phòng có gọn không?|It's not very tidy right now.|Bây giờ nó không gọn lắm.
What can you see from the window?|Từ cửa sổ bạn thấy gì?|From the window, I can see a park.|Từ cửa sổ tôi nhìn thấy công viên.
What do you want to change?|Bạn muốn đổi gì?|I want to paint the walls white.|Tôi muốn sơn tường màu trắng.
=desk:bàn làm việc|window:cửa sổ|comfortable:thoải mái|tidy:gọn gàng|wall:bức tường|paint:sơn
#Điện thoại của tôi|My phone
>Let's talk about your phone. Which app do you use the most?|Mình nói về điện thoại của bạn nhé. Bạn dùng ứng dụng nào nhiều nhất?|I use the map and the camera the most.|Tôi dùng bản đồ và máy ảnh nhiều nhất.
What do you use your phone for?|Bạn dùng điện thoại làm gì?|I use my phone for almost everything.|Tôi dùng điện thoại cho gần như mọi việc.
How often do you check it?|Bạn có hay xem điện thoại không?|I check it too many times a day.|Một ngày tôi xem quá nhiều lần.
Which app do you use the most?|Bạn dùng ứng dụng nào nhiều nhất?|I use the map and the camera the most.|Tôi dùng bản đồ và máy ảnh nhiều nhất.
Is your phone new?|Điện thoại bạn mới không?|My phone is three years old.|Điện thoại tôi dùng ba năm rồi.
Can you live without it?|Bạn sống thiếu nó được không?|I can't work without it.|Không có nó tôi không làm việc được.
=app:ứng dụng|camera:máy ảnh|map:bản đồ|battery:pin|charge:sạc|almost everything:gần như mọi thứ
@Buổi sáng|My mornings|sang
#Thức dậy|Waking up
>Let's talk about waking up. Was it easy to get up this morning?|Mình nói chuyện thức dậy nhé. Sáng nay bạn dậy có dễ không?|Not really. I stayed in bed for ten more minutes.|Không hẳn. Tôi nằm thêm mười phút nữa.
What time do you wake up?|Bạn thức dậy lúc mấy giờ?|I wake up at six in the morning.|Tôi thức dậy lúc sáu giờ sáng.
Do you use an alarm?|Bạn có đặt báo thức không?|I use the alarm on my phone.|Tôi dùng báo thức trên điện thoại.
Do you get up right away?|Bạn có dậy ngay không?|I stay in bed for ten more minutes.|Tôi nằm thêm mười phút nữa.
What is the first thing you do?|Việc đầu tiên bạn làm là gì?|Then I get up and open the window.|Rồi tôi dậy và mở cửa sổ.
Is it hard to wake up early?|Dậy sớm có khó không?|It's hard in winter, but easy in summer.|Mùa đông thì khó, mùa hè thì dễ.
=wake up:thức dậy|get up:ra khỏi giường|alarm:báo thức|right away:ngay lập tức|stay in bed:nằm trên giường|early:sớm
#Chuẩn bị ra khỏi nhà|Getting ready
>Let's talk about getting ready. What do you always take with you?|Mình nói chuyện chuẩn bị ra khỏi nhà nhé. Bạn luôn mang theo gì?|I always check my phone, my keys, and my wallet.|Tôi luôn kiểm tra điện thoại, chìa khóa và ví.
What do you do after you get up?|Dậy rồi bạn làm gì?|After I get up, I brush my teeth.|Dậy xong tôi đánh răng.
Do you take a shower in the morning?|Buổi sáng bạn có tắm không?|Then I take a quick shower.|Rồi tôi tắm nhanh một cái.
How do you choose your clothes?|Bạn chọn quần áo thế nào?|I choose my clothes the night before.|Tôi chọn quần áo từ tối hôm trước.
How long does it take you to get ready?|Bạn chuẩn bị mất bao lâu?|It takes me about twenty minutes to get ready.|Tôi mất khoảng hai mươi phút để chuẩn bị.
What do you always take with you?|Bạn luôn mang theo gì?|I always check my phone, my keys, and my wallet.|Tôi luôn kiểm tra điện thoại, chìa khóa và ví.
=brush my teeth:đánh răng|take a shower:tắm|get ready:chuẩn bị|wallet:ví|the night before:tối hôm trước|get dressed:mặc quần áo
#Bữa sáng|Breakfast
>Let's talk about breakfast. What did you have this morning?|Mình nói về bữa sáng nhé. Sáng nay bạn ăn gì?|I had noodles at a small place near my house.|Tôi ăn mì ở một quán nhỏ gần nhà.
Do you eat breakfast every day?|Ngày nào bạn cũng ăn sáng chứ?|I eat breakfast every day.|Ngày nào tôi cũng ăn sáng.
What do you have for breakfast?|Bữa sáng bạn ăn gì?|I usually have noodles, or bread and eggs.|Tôi thường ăn mì, hoặc bánh mì với trứng.
Do you eat at home or outside?|Bạn ăn ở nhà hay ăn ngoài?|I eat at a small place near my house.|Tôi ăn ở một quán nhỏ gần nhà.
How much does it cost?|Hết bao nhiêu tiền?|It's cheap, and it's really good.|Vừa rẻ vừa ngon.
What happens if you skip breakfast?|Bỏ bữa sáng thì sao?|If I skip breakfast, I get hungry and tired.|Nếu bỏ bữa sáng, tôi vừa đói vừa mệt.
=breakfast:bữa sáng|noodles:mì, phở, bún|bread:bánh mì|egg:trứng|hungry:đói|skip:bỏ qua
#Ly cà phê đầu ngày|My first coffee
>Let's talk about coffee. How do you like yours?|Mình nói về cà phê nhé. Bạn thích uống cà phê thế nào?|I like it with ice and a little milk.|Tôi thích có đá và một chút sữa.
Do you drink coffee?|Bạn có uống cà phê không?|I drink one cup of coffee every morning.|Sáng nào tôi cũng uống một ly cà phê.
How do you like your coffee?|Bạn thích cà phê thế nào?|I like it with ice and a little milk.|Tôi thích có đá và một chút sữa.
Where do you drink it?|Bạn uống ở đâu?|I drink it at home before work.|Tôi uống ở nhà trước khi đi làm.
Who do you drink it with?|Bạn uống cùng ai?|Sometimes I drink it with a friend.|Đôi khi tôi uống cùng một người bạn.
Can you start your day without coffee?|Không có cà phê bạn có bắt đầu ngày được không?|Without coffee, I can't wake up!|Không có cà phê thì tôi không tỉnh nổi!
=a cup of coffee:một ly cà phê|ice:đá lạnh|milk:sữa|sugar:đường|strong:đậm|tea:trà
#Thời tiết hôm nay|The weather today
>Let's talk about the weather. What's it like outside right now?|Mình nói về thời tiết nhé. Ngoài trời bây giờ thế nào?|It's cool and a little cloudy today.|Hôm nay trời mát và hơi nhiều mây.
What's the weather like today?|Hôm nay thời tiết thế nào?|It's cool and a little cloudy today.|Hôm nay trời mát và hơi nhiều mây.
Is it going to rain?|Trời có sắp mưa không?|I think it's going to rain this afternoon.|Tôi nghĩ chiều nay trời sẽ mưa.
What are you wearing?|Bạn đang mặc gì?|I'm wearing a light jacket.|Tôi đang mặc áo khoác mỏng.
What weather do you like?|Bạn thích thời tiết thế nào?|I like cool, sunny days.|Tôi thích những ngày mát và có nắng.
Which season don't you like?|Bạn không thích mùa nào?|Summer is too hot for me.|Mùa hè nóng quá với tôi.
=weather:thời tiết|cool:mát|cloudy:nhiều mây|sunny:có nắng|rain:mưa|light jacket:áo khoác mỏng
#Đường đi làm|Going to work
>Let's talk about going to work. How is the traffic in the morning?|Mình nói về đường đi làm nhé. Buổi sáng đường sá thế nào?|The traffic is terrible in the morning.|Buổi sáng đường sá kinh khủng lắm.
How do you go to work?|Bạn đi làm bằng gì?|I go to work by motorbike.|Tôi đi làm bằng xe máy.
How long does it take?|Mất bao lâu?|It takes about half an hour.|Mất khoảng nửa tiếng.
How is the traffic?|Giao thông thế nào?|The traffic is terrible in the morning.|Buổi sáng đường sá kinh khủng lắm.
What do you do on the way?|Trên đường bạn làm gì?|I listen to English on the way.|Trên đường tôi nghe tiếng Anh.
What do you do if it rains?|Trời mưa thì sao?|If it rains, I leave home earlier.|Nếu trời mưa, tôi ra khỏi nhà sớm hơn.
=motorbike:xe máy|traffic:giao thông|half an hour:nửa tiếng|on the way:trên đường|terrible:kinh khủng|traffic light:đèn giao thông
#Buổi sáng bận rộn|A busy morning
>Let's talk about busy mornings. What do you have to do before work?|Mình nói về buổi sáng bận rộn nhé. Trước khi đi làm bạn phải làm những gì?|I have to cook, clean, and get ready.|Tôi phải nấu ăn, dọn dẹp và chuẩn bị.
Are your mornings busy?|Buổi sáng của bạn có bận không?|My mornings are always busy.|Buổi sáng của tôi lúc nào cũng bận.
What do you have to do?|Bạn phải làm những gì?|I have to cook, clean, and get ready.|Tôi phải nấu ăn, dọn dẹp và chuẩn bị.
Does anyone help you?|Có ai giúp bạn không?|My family helps me a little.|Cả nhà giúp tôi một chút.
Do you ever forget anything?|Bạn có hay quên gì không?|Sometimes I forget my keys.|Đôi khi tôi quên chìa khóa.
How do you feel when you leave home?|Lúc ra khỏi nhà bạn thấy thế nào?|When I leave home, I can finally relax.|Ra khỏi nhà rồi tôi mới được thảnh thơi.
=have to:phải|clean:dọn dẹp|relax:thư giãn|in a hurry:vội|on time:đúng giờ|finally:cuối cùng cũng
#Ngày bận nhất tuần|My busiest day
>Let's talk about your week. Which day is the busiest for you?|Mình nói về một tuần của bạn nhé. Ngày nào bạn bận nhất?|Monday is my busiest day.|Thứ Hai là ngày tôi bận nhất.
Which day is your busiest day?|Ngày nào bạn bận nhất?|Monday is my busiest day.|Thứ Hai là ngày tôi bận nhất.
Why is it so busy?|Sao lại bận thế?|I have two meetings and a lot of emails.|Tôi có hai cuộc họp và rất nhiều email.
Do you have time for lunch?|Bạn có thời gian ăn trưa không?|I only have twenty minutes for lunch.|Tôi chỉ có hai mươi phút ăn trưa.
When do you get home?|Bao giờ bạn về tới nhà?|I get home at eight in the evening.|Tám giờ tối tôi mới về tới nhà.
How do you get everything done?|Làm sao bạn làm hết việc?|I make a list and do one thing at a time.|Tôi viết danh sách và làm từng việc một.
=meeting:cuộc họp|make a list:viết danh sách|one thing at a time:từng việc một|email:thư điện tử|get home:về tới nhà|have time for:có thời gian cho
#Một ngày bình thường|A normal day
>Tell me about a normal day in your life. What do you do first?|Kể thầy nghe một ngày bình thường của bạn đi. Đầu tiên bạn làm gì?|First, I get up and make coffee.|Đầu tiên tôi dậy và pha cà phê.
What is a normal day like for you?|Một ngày bình thường của bạn thế nào?|A normal day for me starts at six.|Một ngày bình thường của tôi bắt đầu lúc sáu giờ.
What do you do in the morning?|Buổi sáng bạn làm gì?|I work from eight to twelve.|Tôi làm việc từ tám giờ đến mười hai giờ.
What about lunch?|Còn bữa trưa?|I have lunch with my coworkers.|Tôi ăn trưa với đồng nghiệp.
And in the evening?|Còn buổi tối?|In the evening, I study English for thirty minutes.|Buổi tối tôi học tiếng Anh ba mươi phút.
Is your life boring?|Cuộc sống của bạn có chán không?|It's a simple life, but I like it.|Cuộc sống đơn giản, nhưng tôi thích.
=normal:bình thường|simple:đơn giản|boring:chán|from eight to twelve:từ tám giờ đến mười hai giờ|have lunch:ăn trưa|usually:thường
#Buổi sáng lý tưởng|My perfect morning
>Imagine you have a free morning. What is your perfect morning like?|Thử tưởng tượng bạn rảnh cả buổi sáng. Buổi sáng lý tưởng của bạn thế nào?|My perfect morning is slow and quiet.|Buổi sáng lý tưởng của tôi chậm rãi và yên tĩnh.
What is your perfect morning?|Buổi sáng lý tưởng của bạn thế nào?|My perfect morning is slow and quiet.|Buổi sáng lý tưởng của tôi chậm rãi và yên tĩnh.
What time do you get up on that day?|Hôm đó bạn dậy lúc mấy giờ?|I get up late, at about eight thirty.|Tôi dậy muộn, khoảng tám rưỡi.
Do you look at your phone?|Bạn có xem điện thoại không?|I don't look at my phone.|Tôi không xem điện thoại.
What do you do?|Bạn làm gì?|I drink coffee and read a book.|Tôi uống cà phê và đọc sách.
How often do you have a morning like that?|Bạn có hay được một buổi sáng như thế không?|I have a morning like that once a month.|Mỗi tháng tôi được một buổi sáng như thế.
=perfect:hoàn hảo|eight thirty:tám rưỡi|once a month:mỗi tháng một lần|peaceful:yên bình|sunshine:ánh nắng|no plans:không có việc gì
@Buổi tối và cuối tuần|Evenings and weekends|toi-muon
#Tan làm về nhà|Coming home
>Let's talk about coming home. What do you do first when you get home?|Mình nói chuyện đi làm về nhé. Về tới nhà việc đầu tiên bạn làm là gì?|I take off my shoes and rest for a while.|Tôi cởi giày rồi nghỉ một lát.
What time do you finish work?|Bạn tan làm lúc mấy giờ?|I finish work at half past five.|Tôi tan làm lúc năm rưỡi.
Do you go straight home?|Bạn có về thẳng nhà không?|I stop at the market on the way home.|Trên đường về tôi ghé chợ.
What do you buy?|Bạn mua gì?|I buy vegetables, meat, and some fruit.|Tôi mua rau, thịt và ít trái cây.
What do you do when you get home?|Về tới nhà bạn làm gì?|When I get home, I take off my shoes and rest.|Về tới nhà, tôi cởi giày rồi nghỉ.
Are you tired after work?|Tan làm bạn có mệt không?|I'm tired, but I'm happy to be home.|Tôi mệt, nhưng vui vì được về nhà.
=finish work:tan làm|market:chợ|on the way home:trên đường về nhà|take off:cởi ra|rest:nghỉ ngơi|go straight home:về thẳng nhà
#Bữa tối|Dinner time
>Let's talk about dinner. Who cooks dinner in your home?|Mình nói về bữa tối nhé. Nhà bạn ai nấu bữa tối?|I usually cook, and my family helps a little.|Tôi thường nấu, cả nhà giúp một chút.
What time do you have dinner?|Bạn ăn tối lúc mấy giờ?|We have dinner at about seven.|Nhà tôi ăn tối khoảng bảy giờ.
Who cooks dinner?|Ai nấu bữa tối?|I cook, and my family washes the dishes.|Tôi nấu, còn cả nhà rửa bát.
What do you usually eat?|Bạn thường ăn gì?|We usually eat rice, fish, and vegetables.|Chúng tôi thường ăn cơm, cá và rau.
What do you talk about at dinner?|Lúc ăn tối mọi người nói chuyện gì?|We talk about our day.|Chúng tôi kể về ngày hôm đó.
Do you use your phone while you eat?|Bạn có vừa ăn vừa dùng điện thoại không?|We try not to use our phones at dinner.|Chúng tôi cố không dùng điện thoại lúc ăn.
=dinner:bữa tối|wash the dishes:rửa bát|rice:cơm|fish:cá|talk about:nói về|together:cùng nhau
#Việc nhà|Housework
>Let's talk about housework. Which job do you hate the most?|Mình nói về việc nhà nhé. Bạn ghét việc nào nhất?|I hate washing the dishes.|Tôi ghét rửa bát.
Who does the housework at your home?|Ở nhà bạn ai làm việc nhà?|Everyone in my family does some housework.|Trong nhà tôi ai cũng làm một ít việc nhà.
What do you do at home?|Ở nhà bạn làm việc gì?|I clean the floor and wash the clothes.|Tôi lau nhà và giặt quần áo.
How often do you clean?|Bao lâu bạn dọn dẹp một lần?|I clean the house every Sunday.|Chủ nhật nào tôi cũng dọn nhà.
What housework do you hate?|Bạn ghét việc nhà nào?|I hate washing the dishes.|Tôi ghét rửa bát.
How do you make it more fun?|Làm sao cho đỡ chán?|I put on some music to make it fun.|Tôi bật nhạc cho vui.
=housework:việc nhà|floor:sàn nhà|wash the clothes:giặt quần áo|hate:ghét|put on some music:bật nhạc|take out the trash:đổ rác
#Thư giãn buổi tối|Relaxing in the evening
>Let's talk about relaxing. What helps you relax at night?|Mình nói về thư giãn nhé. Buổi tối điều gì giúp bạn thư giãn?|Music helps me relax.|Âm nhạc giúp tôi thư giãn.
What do you do after dinner?|Ăn tối xong bạn làm gì?|After dinner, I relax on the sofa.|Ăn tối xong tôi nghỉ trên ghế sofa.
Do you watch anything?|Bạn có xem gì không?|I watch a movie or a funny video.|Tôi xem phim hoặc một video hài.
Do you go out in the evening?|Buổi tối bạn có ra ngoài không?|Sometimes I go for a walk outside.|Đôi khi tôi ra ngoài đi dạo.
Do you work at night?|Buổi tối bạn có làm việc không?|I try not to work at night.|Tôi cố không làm việc buổi tối.
What helps you relax?|Điều gì giúp bạn thư giãn?|Music and hot tea help me relax.|Nhạc và trà nóng giúp tôi thư giãn.
=after dinner:sau bữa tối|go for a walk:đi dạo|funny:hài hước|at night:ban đêm|help me relax:giúp tôi thư giãn|on the sofa:trên ghế sofa
#Giờ đi ngủ|Bedtime
>Let's talk about sleep. What do you do before you go to bed?|Mình nói về giấc ngủ nhé. Trước khi đi ngủ bạn làm gì?|I turn off my phone and read a little.|Tôi tắt điện thoại rồi đọc một chút.
What time do you go to bed?|Bạn đi ngủ lúc mấy giờ?|I go to bed at about eleven.|Tôi đi ngủ khoảng mười một giờ.
What do you do before bed?|Trước khi ngủ bạn làm gì?|Before bed, I read for ten minutes.|Trước khi ngủ, tôi đọc sách mười phút.
Do you use your phone in bed?|Bạn có dùng điện thoại trên giường không?|I leave my phone in the living room.|Tôi để điện thoại ngoài phòng khách.
How many hours do you sleep?|Bạn ngủ mấy tiếng?|I sleep about seven hours a night.|Mỗi đêm tôi ngủ khoảng bảy tiếng.
Do you dream a lot?|Bạn có hay mơ không?|I dream a lot, but I forget my dreams.|Tôi mơ nhiều, nhưng dậy là quên.
=go to bed:đi ngủ|before bed:trước khi ngủ|living room:phòng khách|dream:giấc mơ, mơ|fall asleep:ngủ thiếp đi|sleep well:ngủ ngon
#Sáng thứ Bảy|Saturday morning
>Let's talk about Saturdays. Do you sleep late on Saturday morning?|Mình nói về thứ Bảy nhé. Sáng thứ Bảy bạn có ngủ nướng không?|Yes, I sleep until nine.|Có, tôi ngủ tới chín giờ.
Do you work on Saturdays?|Thứ Bảy bạn có đi làm không?|I don't work on Saturdays.|Thứ Bảy tôi không đi làm.
What time do you get up?|Bạn dậy lúc mấy giờ?|I sleep until nine.|Tôi ngủ tới chín giờ.
What do you do first?|Bạn làm gì trước?|First, I have a long breakfast.|Đầu tiên tôi ăn sáng thong thả.
Who do you meet?|Bạn gặp ai?|Then I meet my friends for coffee.|Rồi tôi gặp bạn bè đi cà phê.
Why do you like Saturdays?|Sao bạn thích thứ Bảy?|I love Saturdays because I'm never in a hurry.|Tôi thích thứ Bảy vì chẳng phải vội.
=until nine:tới chín giờ|meet my friends:gặp bạn bè|never:không bao giờ|day off:ngày nghỉ|sleep in:ngủ nướng|weekend:cuối tuần
#Chủ nhật của tôi|My Sunday
>Let's talk about Sundays. How do you like to spend yours?|Mình nói về Chủ nhật nhé. Bạn thích làm gì vào ngày đó?|I stay at home and plan my week.|Tôi ở nhà và lên kế hoạch cho tuần mới.
What do you do on Sundays?|Chủ nhật bạn làm gì?|On Sundays, I stay at home.|Chủ nhật tôi ở nhà.
Do you cook on Sundays?|Chủ nhật bạn có nấu ăn không?|I cook a big lunch for my family.|Tôi nấu một bữa trưa lớn cho cả nhà.
What do you do in the afternoon?|Buổi chiều bạn làm gì?|In the afternoon, I take a nap.|Buổi chiều tôi chợp mắt một lúc.
Do you prepare for Monday?|Bạn có chuẩn bị cho thứ Hai không?|In the evening, I plan my week.|Buổi tối tôi lên kế hoạch cho cả tuần.
How do you feel on Sunday night?|Tối Chủ nhật bạn thấy thế nào?|On Sunday night, I feel ready to start again.|Tối Chủ nhật tôi thấy sẵn sàng bắt đầu lại.
=lunch:bữa trưa|take a nap:chợp mắt|afternoon:buổi chiều|plan my week:lên kế hoạch tuần|start again:bắt đầu lại|stay at home:ở nhà
#Một thói quen tốt|A good habit
>Let's talk about habits. What good habit are you proud of?|Mình nói về thói quen nhé. Bạn tự hào về thói quen tốt nào?|I drink two liters of water every day.|Ngày nào tôi cũng uống hai lít nước.
Do you have a good habit?|Bạn có thói quen tốt nào không?|I drink two liters of water a day.|Mỗi ngày tôi uống hai lít nước.
When did you start?|Bạn bắt đầu khi nào?|I started this habit last year.|Tôi bắt đầu thói quen này từ năm ngoái.
Was it hard at first?|Lúc đầu có khó không?|At first, I forgot all the time.|Lúc đầu tôi quên suốt.
How do you remember?|Làm sao bạn nhớ?|Now I keep a bottle on my desk.|Giờ tôi để một chai nước trên bàn.
How do you feel now?|Giờ bạn thấy thế nào?|I feel healthier and less tired.|Tôi thấy khỏe hơn và đỡ mệt hơn.
=habit:thói quen|two liters:hai lít|bottle:cái chai|at first:lúc đầu|healthier:khỏe hơn|last year:năm ngoái
#Một thói quen xấu|A bad habit
>Everybody has a bad habit. What's yours?|Ai cũng có một thói quen xấu. Của bạn là gì?|I go to bed too late.|Tôi đi ngủ quá muộn.
Do you have a bad habit?|Bạn có thói quen xấu nào không?|My bad habit is going to bed late.|Thói quen xấu của tôi là đi ngủ muộn.
Why do you do that?|Sao bạn lại thế?|I watch videos and forget the time.|Tôi xem video rồi quên cả giờ giấc.
What happens the next day?|Hôm sau thì sao?|The next day, I'm sleepy at work.|Hôm sau đi làm tôi buồn ngủ.
Did you try to stop?|Bạn thử bỏ chưa?|I tried to stop, but it's not easy.|Tôi thử bỏ rồi, nhưng không dễ.
What is your plan?|Bạn định thế nào?|This week, I'll turn off my phone at ten.|Tuần này tôi sẽ tắt điện thoại lúc mười giờ.
=go to bed late:đi ngủ muộn|the next day:ngày hôm sau|sleepy:buồn ngủ|turn off:tắt|try to stop:thử bỏ|forget the time:quên cả giờ giấc
#Kể một ngày trong một phút|My day in one minute
>Here's a fun one. Can you tell me about your day in one minute?|Hôm nay có trò vui này. Bạn kể một ngày của mình trong một phút được không?|Sure. I got up at six, and then I rode my motorbike to work.|Được chứ. Tôi dậy lúc sáu giờ, rồi chạy xe máy đi làm.
Can you tell me about your day?|Kể cho tôi nghe một ngày của bạn nhé?|I get up at six and have breakfast with my family.|Tôi dậy lúc sáu giờ và ăn sáng với gia đình.
What do you do next?|Rồi bạn làm gì?|Then I ride my motorbike to work.|Rồi tôi chạy xe máy đi làm.
What happens in the afternoon?|Buổi chiều thì sao?|I work until five thirty, and then I go home.|Tôi làm tới năm rưỡi rồi về nhà.
What do you do at night?|Buổi tối bạn làm gì?|At night, I cook, study, and relax.|Buổi tối tôi nấu ăn, học bài và nghỉ ngơi.
What is the best part of your day?|Lúc nào trong ngày là vui nhất?|The best part of my day is dinner with my family.|Vui nhất trong ngày là bữa tối với gia đình.
=the best part:phần hay nhất|ride my motorbike:chạy xe máy|and then:rồi sau đó|study:học bài|family:gia đình|go home:về nhà`,
2:`@Sở thích|Hobbies|so-thich
#Lúc rảnh tôi làm gì|My free time
>Let's talk about free time. What do you like doing when you have an hour to yourself?|Mình nói về lúc rảnh nhé. Có một tiếng cho riêng mình thì bạn thích làm gì?|I like cooking something new.|Tôi thích nấu món gì đó mới.
What do you do in your free time?|Lúc rảnh bạn làm gì?|I like cooking and watching short videos.|Tôi thích nấu ăn và xem video ngắn.
How much free time do you have?|Bạn có bao nhiêu thời gian rảnh?|I only have about two hours a day.|Mỗi ngày tôi chỉ có chừng hai tiếng.
What do you like best?|Bạn thích gì nhất?|I love cooking because it clears my head.|Tôi mê nấu ăn vì nó làm đầu óc nhẹ đi.
Do you do it alone?|Bạn làm một mình à?|My kids sometimes help me, so it gets messy.|Mấy đứa nhỏ đôi khi phụ tôi nên hơi bừa.
Do you want more free time?|Bạn có muốn rảnh hơn không?|Yes, I'd like one free afternoon every week.|Có, tôi muốn mỗi tuần có một buổi chiều rảnh.
=free time:thời gian rảnh|clear my head:làm đầu óc nhẹ đi|messy:bừa bộn|alone:một mình|short video:video ngắn|pastime:trò giải trí
#Đọc sách|Reading
>Let's talk about reading. What was the last book you enjoyed?|Mình nói về đọc sách nhé. Cuốn gần nhất bạn thấy hay là cuốn nào?|It was a book about a man who lost everything.|Đó là cuốn sách về một người mất hết tất cả.
Do you like reading?|Bạn có thích đọc sách không?|I enjoy reading, but I read slowly.|Tôi thích đọc sách, nhưng đọc chậm.
What kind of books do you like?|Bạn thích loại sách nào?|I like reading true stories about real people.|Tôi thích đọc chuyện thật về người thật.
When do you read?|Bạn đọc lúc nào?|I read ten pages before I go to bed.|Tôi đọc mười trang trước khi đi ngủ.
What are you reading now?|Giờ bạn đang đọc gì?|Right now, I'm reading a book about money.|Giờ tôi đang đọc một cuốn sách về tiền bạc.
Paper books or e-books?|Sách giấy hay sách điện tử?|I like paper books because they smell good.|Tôi thích sách giấy vì có mùi thơm.
=true story:chuyện có thật|page:trang sách|paper book:sách giấy|e-book:sách điện tử|smell:mùi, ngửi|novel:tiểu thuyết
#Chụp ảnh|Taking photos
>Let's talk about photos. What is the best picture on your phone?|Mình nói về ảnh nhé. Tấm đẹp nhất trong điện thoại bạn là tấm nào?|It's a picture of my kids in the rain.|Đó là tấm chụp mấy đứa nhỏ dưới mưa.
Do you like taking photos?|Bạn có thích chụp ảnh không?|I love taking photos with my phone.|Tôi mê chụp ảnh bằng điện thoại.
What do you take photos of?|Bạn chụp những gì?|I take photos of food, streets, and my kids.|Tôi chụp đồ ăn, phố xá và mấy đứa nhỏ.
When is the best time to take photos?|Chụp lúc nào đẹp nhất?|Early morning is best because the light is soft.|Sáng sớm là đẹp nhất vì ánh sáng dịu.
Do you share your photos?|Bạn có chia sẻ ảnh không?|I share a few with my close friends.|Tôi chia sẻ vài tấm với bạn thân.
How many photos are on your phone?|Điện thoại bạn có bao nhiêu ảnh?|I have thousands, so my phone is always full.|Tôi có mấy nghìn tấm nên điện thoại lúc nào cũng đầy.
=take a photo:chụp ảnh|light:ánh sáng|soft:dịu, mềm|share:chia sẻ|thousands:hàng nghìn|delete:xóa
#Nghe nhạc|Listening to music
>Let's talk about music. What song do you play again and again?|Mình nói về âm nhạc nhé. Bài nào bạn nghe đi nghe lại?|I play an old love song every morning.|Sáng nào tôi cũng bật một bài tình ca cũ.
What kind of music do you like?|Bạn thích loại nhạc nào?|I like listening to old love songs.|Tôi thích nghe tình khúc cũ.
When do you listen to music?|Bạn nghe nhạc khi nào?|I listen to music when I clean the house.|Tôi nghe nhạc lúc dọn nhà.
Who is your favorite singer?|Bạn thích ca sĩ nào nhất?|My favorite singer is from my parents' time.|Ca sĩ tôi thích nhất là người thời bố mẹ tôi.
Can you play an instrument?|Bạn biết chơi nhạc cụ không?|I can play the guitar a little.|Tôi chơi được ghi-ta chút chút.
Do you sing?|Bạn có hát không?|I only sing in the shower, so nobody complains.|Tôi chỉ hát trong phòng tắm nên không ai than phiền.
=love song:tình khúc|singer:ca sĩ|instrument:nhạc cụ|guitar:đàn ghi-ta|favorite:yêu thích nhất|complain:than phiền
#Xem phim ở nhà|Watching movies at home
>Let's talk about movies. What do you like watching when you're tired?|Mình nói về phim nhé. Lúc mệt bạn thích xem gì?|I like comedies because I don't have to think.|Tôi thích phim hài vì không phải nghĩ.
Do you like watching movies?|Bạn có thích xem phim không?|I enjoy watching movies on Friday nights.|Tôi thích xem phim vào tối thứ Sáu.
What kind of movies do you like?|Bạn thích thể loại nào?|I like comedies because life is serious enough.|Tôi thích phim hài vì cuộc sống đã đủ nghiêm túc rồi.
Do you like scary movies?|Bạn có thích phim ma không?|I hate scary movies because I can't sleep after.|Tôi ghét phim ma vì xem xong không ngủ được.
Who do you watch with?|Bạn xem với ai?|I watch with my sister, and we eat popcorn.|Tôi xem với chị gái, hai chị em ăn bỏng ngô.
Do you use subtitles?|Bạn có bật phụ đề không?|Now I turn on English subtitles, so I learn too.|Giờ tôi bật phụ đề tiếng Anh nên học luôn được.
=comedy:phim hài|serious:nghiêm túc|scary movie:phim ma|popcorn:bỏng ngô|subtitles:phụ đề|turn on:bật
#Trồng cây|Growing plants
>Let's talk about plants. Do you have anything green at home?|Mình nói về cây cối nhé. Nhà bạn có cây gì xanh không?|I have some herbs on my balcony.|Tôi có ít rau thơm ngoài ban công.
Do you grow anything at home?|Ở nhà bạn có trồng gì không?|I love growing small plants on my balcony.|Tôi thích trồng cây nhỏ ngoài ban công.
What do you grow?|Bạn trồng gì?|I grow herbs, chilies, and a few flowers.|Tôi trồng rau thơm, ớt và vài chậu hoa.
Is it hard to take care of them?|Chăm có khó không?|It's easy because I water them every morning.|Dễ thôi, vì sáng nào tôi cũng tưới.
Did any plants die?|Có cây nào chết không?|One died because I gave it too much water.|Một cây chết vì tôi tưới nhiều nước quá.
Why do you like it?|Sao bạn thích việc này?|I feel calm when I see something green.|Nhìn thấy màu xanh là tôi thấy bình yên.
=grow:trồng, lớn lên|balcony:ban công|herbs:rau thơm|water the plants:tưới cây|take care of:chăm sóc|calm:bình yên
#Chơi game|Playing games
>Let's talk about games. What games did you play as a child?|Mình nói về trò chơi nhé. Hồi nhỏ bạn chơi trò gì?|I played chess with my grandfather.|Tôi chơi cờ với ông.
Do you play games?|Bạn có chơi game không?|I like playing simple games on my phone.|Tôi thích chơi mấy trò đơn giản trên điện thoại.
How long do you play?|Bạn chơi bao lâu?|I play for twenty minutes, so it's not too bad.|Tôi chơi hai mươi phút nên cũng không sao.
Do you play with other people?|Bạn có chơi với người khác không?|I play chess online with an old friend.|Tôi chơi cờ trên mạng với một người bạn cũ.
Do you usually win?|Bạn có hay thắng không?|My friend always wins because he thinks faster.|Bạn tôi luôn thắng vì cậu ấy nghĩ nhanh hơn.
Are games bad for children?|Game có hại cho trẻ con không?|I think a little is fine, but not all night.|Tôi nghĩ một chút thì được, đừng chơi cả đêm.
=chess:cờ vua|online:trên mạng|win:thắng|lose:thua|level:màn chơi, cấp|all night:suốt đêm
#Nuôi thú cưng|My pet
>Let's talk about pets. Are you a dog person or a cat person?|Mình nói về thú cưng nhé. Bạn thích chó hay thích mèo?|I'm a dog person because dogs are always happy.|Tôi thích chó vì chó lúc nào cũng vui.
Do you have a pet?|Bạn có nuôi con gì không?|I have a small brown dog named Mít.|Tôi có một con chó nhỏ màu nâu tên Mít.
What is he like?|Nó thế nào?|He loves running and barking at the mailman.|Nó mê chạy và sủa người đưa thư.
Who takes care of him?|Ai chăm nó?|I feed him, and my son walks him.|Tôi cho nó ăn, con trai tôi dắt nó đi dạo.
Is it expensive to have a dog?|Nuôi chó có tốn kém không?|Dog food is cheap, but the vet is expensive.|Đồ ăn cho chó thì rẻ, nhưng bác sĩ thú y thì đắt.
Why do you love him?|Sao bạn thương nó?|He's always happy when I come home.|Lúc nào tôi về nó cũng mừng.
=pet:thú cưng|bark:sủa|feed:cho ăn|walk the dog:dắt chó đi dạo|vet:bác sĩ thú y|expensive:đắt
#Vẽ và làm đồ thủ công|Drawing and making things
>Let's talk about making things. What was the last thing you made by hand?|Mình nói về việc tự làm đồ nhé. Thứ gần nhất bạn tự tay làm là gì?|I made a birthday card for a friend.|Tôi làm một tấm thiệp sinh nhật tặng bạn.
Do you like making things?|Bạn có thích tự làm đồ không?|I enjoy making things with my hands.|Tôi thích tự tay làm đồ.
What do you make?|Bạn làm gì?|I draw cards and sew small bags.|Tôi vẽ thiệp và may túi nhỏ.
Who taught you?|Ai dạy bạn?|My grandmother taught me to sew by hand.|Bà tôi dạy tôi khâu tay.
What do you do with them?|Làm xong bạn để làm gì?|I give them to friends, so they feel special.|Tôi tặng bạn bè nên họ thấy được quý.
Are you good at drawing?|Bạn vẽ đẹp không?|Not really, but I like trying new colors.|Không hẳn, nhưng tôi thích thử màu mới.
=by hand:bằng tay|draw:vẽ|sew:may, khâu|card:tấm thiệp|special:đặc biệt|try something new:thử cái mới
@Đi chơi với bạn|Going out|di-choi
#Đi chơi Tết|Going out for Tết
>Happy New Year! Who did you visit during Tết?|Chúc mừng năm mới! Tết này bạn đi thăm ai?|I visited my grandparents and two uncles.|Tôi đi thăm ông bà và hai người chú.
What do you do during Tết?|Tết bạn làm gì?|We visit our relatives in the first three days.|Ba ngày đầu chúng tôi đi thăm họ hàng.
Do children get money?|Trẻ con có được tiền không?|Children love getting red envelopes with lucky money.|Trẻ con thích được bao lì xì đỏ có tiền mừng.
Where do people go for fun?|Mọi người đi chơi ở đâu?|People enjoy going to temples and flower streets.|Mọi người thích đi chùa và đường hoa.
What do you eat?|Bạn ăn gì?|We eat sticky rice cakes until we're too full.|Chúng tôi ăn bánh chưng tới no căng.
Do you like Tết?|Bạn có thích Tết không?|I love Tết because everybody comes home.|Tôi yêu Tết vì ai cũng về nhà.
=relative:họ hàng|red envelope:bao lì xì|lucky money:tiền mừng tuổi|temple:chùa, đền|sticky rice cake:bánh chưng|full:no
#Rủ đi cà phê|Inviting a friend for coffee
>Hey, I'm near your office. Do you want to get some coffee?|Này, tôi đang ở gần chỗ bạn làm. Đi cà phê không?|Sure! Give me ten minutes.|Đi chứ! Cho tôi mười phút.
Hey, are you free this afternoon?|Này, chiều nay bạn rảnh không?|I'm free after three. What's up?|Sau ba giờ tôi rảnh. Có gì thế?
Do you want to get some coffee?|Bạn muốn đi cà phê không?|Sure, I'd love to get some coffee.|Đi chứ, tôi thích quá.
Where should we go?|Mình đi đâu?|Let's try the new place near my office.|Thử quán mới gần chỗ tôi làm đi.
What time should we meet?|Mấy giờ mình gặp?|Let's meet at three thirty by the front door.|Gặp nhau lúc ba rưỡi ở cửa trước nhé.
Can I bring a friend?|Tôi dẫn thêm bạn được không?|Of course, I like meeting new people.|Được chứ, tôi thích gặp người mới.
=be free:rảnh|What's up?:Có chuyện gì thế?|I'd love to:tôi rất muốn|let's:mình cùng... đi|front door:cửa trước|bring:mang theo, dẫn theo
#Rủ đi xem phim|Inviting a friend to a movie
>Hi! There's a funny movie tonight. Do you want to come with me?|Chào bạn! Tối nay có phim vui lắm. Đi xem với tôi không?|That sounds fun. What time does it start?|Nghe vui đấy. Mấy giờ chiếu?
Do you want to see a movie tonight?|Tối nay đi xem phim không?|That sounds fun. What's playing?|Nghe vui đấy. Đang chiếu phim gì?
There's a new comedy. Is that okay?|Có phim hài mới. Được không?|Yes, I need a good laugh this week.|Được, tuần này tôi cần cười một trận.
What time is good for you?|Mấy giờ thì tiện cho bạn?|I finish work at six, so seven is perfect.|Sáu giờ tôi xong việc nên bảy giờ là đẹp.
Should we buy tickets now?|Mình mua vé luôn không?|Yes, I'll buy the tickets on my phone.|Ừ, để tôi mua vé trên điện thoại.
Do you want to eat first?|Bạn muốn ăn trước không?|Let's eat noodles first because movies make me hungry.|Ăn mì trước đi, vì xem phim là tôi đói.
=tonight:tối nay|sound fun:nghe vui đấy|What's playing?:Đang chiếu phim gì?|ticket:vé|good for you:tiện cho bạn|a good laugh:một trận cười
#Từ chối khéo|Saying no nicely
>Hi! I'm having a party on Saturday. Can you come?|Chào bạn! Thứ Bảy này tôi mở tiệc. Bạn tới được không?|I'd love to, but I have to work.|Tôi muốn lắm, nhưng tôi phải đi làm.
Do you want to come to my party on Saturday?|Thứ Bảy tới dự tiệc nhà tôi nhé?|I'd love to, but I can't this Saturday.|Tôi muốn lắm, nhưng thứ Bảy này không được.
Oh, are you busy?|Ồ, bạn bận à?|I have to visit my parents, so I'll be away.|Tôi phải về thăm bố mẹ nên không có ở đây.
Can you come later that night?|Tối muộn bạn ghé được không?|I'm afraid I'll get back too late.|Tôi e là về trễ quá.
That's too bad.|Tiếc quá.|I'm sorry, but thank you for asking me.|Xin lỗi nhé, cảm ơn bạn đã rủ tôi.
Maybe next time?|Để lần sau nhé?|Definitely. Can we have lunch next week instead?|Nhất định rồi. Tuần sau mình ăn trưa bù nhé?
=I'd love to, but:tôi muốn lắm, nhưng|I'm afraid:tôi e là|too bad:tiếc quá|instead:thay vào đó|next time:lần sau|definitely:nhất định rồi
#Món quà|A gift
>Let's talk about gifts. What is the best gift you ever got?|Mình nói về quà nhé. Món quà quý nhất bạn từng nhận là gì?|It was a letter from my daughter.|Đó là một lá thư của con gái tôi.
Do you like giving gifts?|Bạn có thích tặng quà không?|I like giving gifts more than getting them.|Tôi thích tặng quà hơn là nhận quà.
What did you give last time?|Lần gần nhất bạn tặng gì?|I gave my mom a warm red scarf.|Tôi tặng mẹ một chiếc khăn đỏ ấm.
Did she like it?|Mẹ có thích không?|She loved it, so she wears it every day.|Mẹ thích lắm nên ngày nào cũng quàng.
What is the best gift you ever got?|Món quà quý nhất bạn từng nhận?|My best gift was a letter from my daughter.|Món quà quý nhất của tôi là lá thư của con gái.
Do gifts have to be expensive?|Quà có cần phải đắt không?|No, small things are fine because the thought counts.|Không, món nhỏ cũng được vì tấm lòng mới quý.
=gift:món quà|scarf:khăn quàng|warm:ấm|letter:lá thư|the thought counts:tấm lòng mới quý|wrap:gói quà
#Đổi giờ hẹn|Changing the plan
>Hi, it's me. Are we still meeting at five?|Chào, tôi đây. Mình vẫn gặp lúc năm giờ chứ?|I'm sorry, I'm running late. Can we meet at six?|Xin lỗi, tôi đang bị trễ. Sáu giờ gặp được không?
Are we still meeting at five?|Mình vẫn gặp lúc năm giờ chứ?|I'm so sorry, but I'm running late.|Tôi xin lỗi quá, tôi đang bị trễ.
What happened?|Có chuyện gì vậy?|My meeting is still going, so I can't leave.|Cuộc họp chưa xong nên tôi chưa đi được.
When can you get here?|Bao giờ bạn tới được?|Can we make it five forty-five instead?|Mình dời sang năm giờ bốn lăm được không?
That's fine. Same place?|Được thôi. Vẫn chỗ cũ chứ?|Same place, and the coffee is on me.|Vẫn chỗ cũ, cà phê tôi mời.
Okay, call me when you leave.|Được, lúc đi thì gọi tôi nhé.|Thanks for waiting. I'll text you on the way.|Cảm ơn bạn đã đợi. Trên đường tôi nhắn nhé.
=running late:đang bị trễ|make it:dời sang (giờ khác)|same place:chỗ cũ|it's on me:tôi mời|leave:rời đi|wait:đợi
#Đi hát karaoke|A karaoke night
>Let's talk about karaoke. What song do you always sing?|Mình nói về karaoke nhé. Bài tủ của bạn là bài nào?|I always sing an old song from the nineties.|Tôi luôn hát một bài cũ từ những năm chín mươi.
Do you like karaoke?|Bạn có thích karaoke không?|I love singing karaoke with my coworkers.|Tôi mê hát karaoke với đồng nghiệp.
Are you a good singer?|Bạn hát hay không?|I'm terrible, but I'm very loud.|Tôi hát dở tệ, nhưng rất to.
What do you sing?|Bạn hát bài gì?|I always sing the same two old songs.|Lúc nào tôi cũng hát đúng hai bài cũ đó.
How long do you stay?|Các bạn hát tới mấy giờ?|We usually stay for three hours and order fruit.|Chúng tôi thường hát ba tiếng và gọi trái cây.
Why is it so popular?|Sao nó được ưa chuộng thế?|It's fun because nobody cares about your voice.|Vui vì chẳng ai để ý giọng bạn thế nào.
=karaoke:karaoke|loud:to tiếng|order:gọi (món)|fruit:trái cây|popular:được ưa chuộng|voice:giọng
#Một buổi tối đi chơi|A night out
>Tell me about a fun night with your friends. Where did you go?|Kể tôi nghe một tối vui với bạn bè đi. Các bạn đi đâu?|We walked around the lake and ate ice cream.|Chúng tôi đi quanh hồ và ăn kem.
Did you go out last night?|Tối qua bạn có đi chơi không?|Yes, I went out with two old friends.|Có, tôi đi chơi với hai người bạn cũ.
Where did you go?|Các bạn đi đâu?|We walked around the lake and ate ice cream.|Chúng tôi đi quanh hồ và ăn kem.
What did you talk about?|Các bạn nói chuyện gì?|We talked about work, kids, and old teachers.|Chúng tôi nói chuyện công việc, con cái và thầy cô cũ.
What time did you get home?|Mấy giờ bạn về tới nhà?|I got home at eleven because we lost track of time.|Mười một giờ tôi mới về vì mải vui quên giờ.
Did you have a good time?|Có vui không?|I had a great time, so we'll do it again.|Vui lắm, nên chúng tôi sẽ đi nữa.
=a night out:một tối đi chơi|walk around:đi dạo quanh|ice cream:kem|lose track of time:mải mê quên giờ|have a great time:chơi rất vui|do it again:làm lại lần nữa
#Tán chuyện về sở thích|Small talk about hobbies
>So, what do you like doing on weekends?|Thế cuối tuần bạn thích làm gì?|I'm really into cooking these days.|Dạo này tôi rất mê nấu ăn.
So, what do you like doing on weekends?|Thế cuối tuần bạn thích làm gì?|I'm really into cooking these days.|Dạo này tôi rất mê nấu ăn.
How did you get into that?|Sao bạn lại mê món đó?|I started because eating out was too expensive.|Tôi bắt đầu vì ăn ngoài tốn quá.
What's your best dish?|Món nào bạn nấu ngon nhất?|My fried rice is good, but my soup is better.|Cơm rang của tôi ngon, nhưng canh còn ngon hơn.
Can you teach me?|Dạy tôi được không?|Sure, come over on Sunday, and we'll cook.|Được, Chủ nhật qua nhà tôi, mình cùng nấu.
Great! What should I bring?|Hay quá! Tôi mang gì tới?|Just bring yourself and something cold to drink.|Cứ tới là được, thêm món gì mát để uống.
=be into:rất mê|these days:dạo này|get into:bắt đầu mê|eat out:ăn ngoài|dish:món ăn|come over:qua nhà chơi
@Thể thao|Sport and exercise|the-thao
#Đi bộ|Walking
>Let's talk about walking. Where do you like to go for a walk?|Mình nói về đi bộ nhé. Bạn thích đi dạo ở đâu?|I like the park near my house.|Tôi thích công viên gần nhà.
Do you exercise every day?|Ngày nào bạn cũng tập thể dục à?|I like walking for thirty minutes every evening.|Tối nào tôi cũng thích đi bộ ba mươi phút.
Where do you walk?|Bạn đi bộ ở đâu?|I walk around the park near my house.|Tôi đi quanh công viên gần nhà.
Do you walk fast?|Bạn đi nhanh không?|I walk fast at first and then slow down.|Lúc đầu tôi đi nhanh rồi chậm lại.
Do you listen to something?|Bạn có nghe gì không?|I listen to English, so I do two things at once.|Tôi nghe tiếng Anh nên làm được hai việc một lúc.
Does it help?|Có tác dụng không?|Yes, I sleep better because my body is tired.|Có, tôi ngủ ngon hơn vì người mệt.
=park:công viên|fast:nhanh|slow down:chậm lại|at once:cùng một lúc|body:cơ thể|step:bước chân
#Chạy bộ|Running
>Let's talk about running. Do you run, or do you only run when you're late?|Mình nói về chạy bộ nhé. Bạn có chạy bộ không, hay chỉ chạy lúc trễ giờ?|I only run when I'm late for work!|Tôi chỉ chạy lúc trễ giờ làm thôi!
Do you like running?|Bạn có thích chạy bộ không?|I started running because I wanted to lose weight.|Tôi bắt đầu chạy vì muốn giảm cân.
How far do you run?|Bạn chạy bao xa?|I run three kilometers, three times a week.|Tôi chạy ba cây số, tuần ba lần.
Was it hard in the beginning?|Lúc mới chạy có khó không?|The first week, I couldn't breathe.|Tuần đầu tôi thở không ra hơi.
What helped you keep going?|Điều gì giúp bạn không bỏ?|My friend runs with me, so I never skip.|Bạn tôi chạy cùng nên tôi không bỏ buổi nào.
What's your next goal?|Mục tiêu tiếp theo là gì?|I'd like to run five kilometers without stopping.|Tôi muốn chạy năm cây số không nghỉ.
=lose weight:giảm cân|kilometer:cây số|breathe:thở|keep going:tiếp tục, không bỏ|sweat:mồ hôi|without stopping:không dừng
#Bóng đá|Soccer
>Let's talk about soccer. Do you like playing or just watching?|Mình nói về bóng đá nhé. Bạn thích đá hay chỉ xem?|I like watching because I'm a terrible player.|Tôi thích xem vì tôi đá dở lắm.
Do you play soccer?|Bạn có chơi bóng đá không?|I love playing soccer with my neighbors.|Tôi mê đá bóng với hàng xóm.
When do you play?|Các bạn đá khi nào?|We play on Sunday mornings at a school field.|Sáng Chủ nhật chúng tôi đá ở sân trường.
What position do you play?|Bạn đá vị trí nào?|I'm the goalkeeper because I hate running.|Tôi bắt gôn vì ghét chạy.
Does your team win a lot?|Đội bạn có hay thắng không?|We lose a lot, but we laugh more.|Chúng tôi thua nhiều, nhưng cười còn nhiều hơn.
What do you do after the game?|Đá xong các bạn làm gì?|After the game, the losers buy iced tea.|Đá xong, đội thua mời trà đá.
=soccer:bóng đá|field:sân bóng|goalkeeper:thủ môn|team:đội|score a goal:ghi bàn|iced tea:trà đá
#Bơi|Swimming
>Let's talk about swimming. How did you learn to swim?|Mình nói về bơi nhé. Bạn học bơi thế nào?|My father taught me in the river.|Bố dạy tôi bơi ở sông.
Can you swim?|Bạn biết bơi không?|I can swim, but I'm not very fast.|Tôi biết bơi, nhưng không nhanh lắm.
Where do you go swimming?|Bạn bơi ở đâu?|I enjoy swimming at a pool near my office.|Tôi thích bơi ở hồ bơi gần chỗ làm.
How often do you go?|Bạn đi bao lâu một lần?|I go twice a week in the summer.|Mùa hè tôi đi hai lần một tuần.
Why do you like it?|Sao bạn thích bơi?|I like it because the water is so quiet.|Tôi thích vì dưới nước yên lắm.
What do you need to bring?|Cần mang gì theo?|I bring goggles, a towel, and dry clothes.|Tôi mang kính bơi, khăn tắm và quần áo khô.
=swim:bơi|swimming pool:hồ bơi|twice a week:hai lần một tuần|goggles:kính bơi|towel:khăn tắm|dry:khô
#Phòng gym|At the gym
>Let's talk about the gym. Do you enjoy working out?|Mình nói về phòng gym nhé. Bạn có thích tập không?|I don't enjoy it, but I feel good after.|Tôi không thích lắm, nhưng tập xong thấy khỏe.
Do you go to the gym?|Bạn có đi tập gym không?|I joined a gym last month.|Tháng trước tôi đăng ký một phòng gym.
What do you do there?|Bạn tập gì ở đó?|I lift light weights and use the bike.|Tôi nâng tạ nhẹ và đạp xe tại chỗ.
Do you have a trainer?|Bạn có huấn luyện viên không?|I can't pay for one, so I watch videos.|Tôi không đủ tiền thuê nên xem video.
How do you feel after?|Tập xong thấy thế nào?|My arms hurt, but I feel strong.|Tay tôi đau, nhưng thấy khỏe.
Will you keep going?|Bạn sẽ tập tiếp chứ?|I think so because I already paid for a year.|Chắc vậy, vì tôi đóng tiền cả năm rồi.
=gym:phòng tập|join:tham gia, đăng ký|lift weights:nâng tạ|trainer:huấn luyện viên|hurt:đau|pay for:trả tiền cho
#Yoga|Yoga
>Let's talk about yoga. Have you ever tried it?|Mình nói về yoga nhé. Bạn tập thử bao giờ chưa?|Yes, but my legs shake every time.|Rồi, nhưng lần nào chân tôi cũng run.
Have you ever tried yoga?|Bạn tập yoga bao giờ chưa?|Yes, I do yoga at home with a video.|Rồi, tôi tập yoga ở nhà theo video.
Is it easy?|Có dễ không?|It looks easy, but my legs start shaking.|Nhìn thì dễ, nhưng chân tôi run hết lên.
What's the best part?|Phần nào thích nhất?|I love lying still at the end.|Tôi thích nhất lúc nằm yên ở cuối buổi.
Does it help your back?|Có giúp lưng bạn không?|My back feels better, so I sit up straight.|Lưng tôi đỡ hơn nên ngồi thẳng được.
Do you do it in the morning?|Bạn tập buổi sáng à?|Yes, I like stretching before everyone wakes up.|Ừ, tôi thích giãn người trước khi cả nhà dậy.
=stretch:giãn người|shake:run|lie still:nằm yên|back:cái lưng|sit up straight:ngồi thẳng|legs:đôi chân
#Đạp xe|Riding a bike
>Let's talk about bikes. Did you ride one when you were a child?|Mình nói về xe đạp nhé. Hồi nhỏ bạn có đi xe đạp không?|Yes, I rode my bike to school every day.|Có, ngày nào tôi cũng đạp xe đi học.
Do you ride a bike?|Bạn có đạp xe không?|I like riding my bike early on Sundays.|Tôi thích đạp xe sớm Chủ nhật.
Where do you ride?|Bạn đạp ở đâu?|I ride along the river, away from the traffic.|Tôi đạp dọc bờ sông, xa đường đông xe.
Is it safe?|Có an toàn không?|I always wear a helmet, so I feel safe.|Lúc nào tôi cũng đội mũ nên thấy an tâm.
Did you ever fall?|Bạn ngã bao giờ chưa?|I fell once because a chicken crossed the road.|Tôi ngã một lần vì có con gà chạy qua đường.
Do you ride alone?|Bạn đạp một mình à?|I ride with a group of older neighbors.|Tôi đạp cùng nhóm hàng xóm lớn tuổi hơn.
=ride a bike:đạp xe|along the river:dọc bờ sông|helmet:mũ bảo hiểm|safe:an toàn|cross the road:băng qua đường|group:nhóm
#Cầu lông|Badminton
>Let's talk about badminton. Who do you like playing with?|Mình nói về cầu lông nhé. Bạn thích đánh với ai?|I like playing with my dad in front of the house.|Tôi thích đánh với bố ở trước nhà.
Do you play any sports?|Bạn có chơi môn thể thao nào không?|I enjoy playing badminton in front of my house.|Tôi thích đánh cầu lông trước nhà.
Who do you play with?|Bạn đánh với ai?|I play with my dad because he's really good.|Tôi đánh với bố vì bố chơi giỏi lắm.
Do you need a net?|Có cần lưới không?|We don't have a net, so we use a rope.|Không có lưới nên chúng tôi dùng sợi dây.
Who usually wins?|Ai thường thắng?|He wins most games, and then he teaches me.|Bố thắng phần lớn các ván rồi dạy lại tôi.
Is it good exercise?|Tập thế có tốt không?|Yes, twenty minutes of badminton makes me sweat.|Có, đánh hai mươi phút là tôi đổ mồ hôi.
=badminton:cầu lông|racket:cây vợt|net:tấm lưới|rope:sợi dây|in front of:phía trước|most games:phần lớn các ván
#Xem thể thao|Watching sports
>Let's talk about watching sports. What was the most exciting game you ever saw?|Mình nói về xem thể thao nhé. Trận hồi hộp nhất bạn từng xem là trận nào?|It was the final in the rain.|Là trận chung kết dưới mưa.
Do you like watching sports?|Bạn có thích xem thể thao không?|I like watching big games with a crowd.|Tôi thích xem trận lớn cùng đám đông.
What sport do you watch?|Bạn xem môn nào?|I mostly watch soccer because my family loves it.|Tôi chủ yếu xem bóng đá vì cả nhà mê.
Where do you watch?|Bạn xem ở đâu?|We watch at a coffee shop with a big screen.|Chúng tôi xem ở quán cà phê có màn hình lớn.
What happens when Vietnam wins?|Khi Việt Nam thắng thì sao?|Everybody goes into the street and cheers.|Mọi người đổ ra đường và hò reo.
Do you get angry when they lose?|Đội thua bạn có bực không?|I'm sad for one night, so it's okay.|Tôi buồn một đêm thôi nên không sao.
=crowd:đám đông|screen:màn hình|cheer:hò reo, cổ vũ|mostly:chủ yếu|match:trận đấu|get angry:nổi giận
#Bắt đầu tập lại|Starting again
>Let's talk about starting again. What do you want to start doing this month?|Mình nói về việc bắt đầu lại nhé. Tháng này bạn muốn tập lại việc gì?|I want to start walking after dinner.|Tôi muốn đi bộ lại sau bữa tối.
Why did you stop exercising?|Sao bạn bỏ tập?|I stopped because I got sick last winter.|Tôi bỏ vì mùa đông trước bị ốm.
Do you want to start again?|Bạn có muốn tập lại không?|Yes, I miss feeling strong and awake.|Có, tôi nhớ cảm giác khỏe và tỉnh táo.
What's your plan?|Bạn định thế nào?|I'll start with ten minutes a day.|Tôi sẽ bắt đầu bằng mười phút mỗi ngày.
What if you're tired?|Nếu mệt thì sao?|If I'm tired, I'll just take a short walk.|Mệt thì tôi chỉ đi bộ một đoạn ngắn thôi.
Who can help you?|Ai giúp bạn được?|My brother likes jogging, so we'll go together.|Anh tôi thích chạy chậm nên hai anh em sẽ đi cùng.
=get sick:bị ốm|awake:tỉnh táo|winter:mùa đông|jogging:chạy chậm|just:chỉ, thôi|a short walk:đi bộ một đoạn ngắn`,
3:`@Gia đình và con cái|Family and children|gia-dinh
#Gia đình tôi|My family
>Let's talk about your family. Who do you see first every morning?|Mình nói về gia đình bạn nhé. Sáng ra bạn gặp ai đầu tiên?|I see my mother first because she gets up at five.|Tôi gặp mẹ đầu tiên vì năm giờ mẹ đã dậy.
How many people are in your family?|Nhà bạn có mấy người?|There are five of us in a small house.|Nhà tôi có năm người, ở trong một căn nhà nhỏ.
Who lives in the house with you?|Ai sống cùng nhà với bạn?|I live with my husband, two kids, and my mother.|Tôi sống với chồng, hai con và mẹ.
What are your kids like?|Các con bạn thế nào?|My son is quiet, but my daughter never stops talking.|Con trai tôi ít nói, còn con gái thì nói không ngừng.
Is it hard to live with your mother?|Sống chung với mẹ có khó không?|Sometimes, but she helps me more than anyone else.|Đôi khi, nhưng mẹ giúp tôi nhiều hơn bất cứ ai.
What do you do together?|Cả nhà làm gì cùng nhau?|We eat dinner together, and the TV is always on.|Cả nhà ăn tối cùng nhau, ti vi lúc nào cũng bật.
=husband:chồng|wife:vợ|son:con trai|daughter:con gái|never stop talking:nói không ngừng|anyone else:bất cứ ai khác
#Bố mẹ tôi|My parents
>Let's talk about your parents. Who are you more like, your mom or your dad?|Mình nói về bố mẹ bạn nhé. Bạn giống ai hơn, mẹ hay bố?|I'm more like my dad because we're both quiet.|Tôi giống bố hơn vì hai bố con đều ít nói.
What do your parents do?|Bố mẹ bạn làm gì?|They're both retired, but they're busier than me.|Bố mẹ tôi nghỉ hưu cả rồi, mà còn bận hơn tôi.
What is your father like?|Bố bạn là người thế nào?|My father is strict, but he has a soft heart.|Bố tôi nghiêm khắc, nhưng rất mềm lòng.
What is your mother like?|Còn mẹ bạn?|My mother is warmer and much more talkative.|Mẹ tôi ấm áp hơn và nói nhiều hơn hẳn.
How did they meet?|Bố mẹ bạn gặp nhau thế nào?|They met at a factory when they were twenty.|Bố mẹ gặp nhau ở nhà máy năm hai mươi tuổi.
What did they teach you?|Bố mẹ dạy bạn điều gì?|They taught me to work hard and stay honest.|Bố mẹ dạy tôi làm việc chăm chỉ và sống thật thà.
=retired:đã nghỉ hưu|strict:nghiêm khắc|soft heart:mềm lòng|talkative:nói nhiều|both:cả hai|work hard:làm việc chăm chỉ
#Anh chị em|Brothers and sisters
>Let's talk about brothers and sisters. Did you share a room when you were small?|Mình nói về anh chị em nhé. Hồi nhỏ bạn có ở chung phòng với ai không?|Yes, I shared a room with my younger sister.|Có, tôi ở chung phòng với em gái.
Do you have any brothers or sisters?|Bạn có anh chị em không?|I have one older brother and one younger sister.|Tôi có một anh trai và một em gái.
Who are you closer to?|Bạn thân với ai hơn?|I'm closer to my sister because we shared a room.|Tôi thân với em gái hơn vì hai chị em từng ở chung phòng.
Did you fight a lot?|Hồi nhỏ có hay cãi nhau không?|We fought every day about clothes and the bathroom.|Ngày nào chúng tôi cũng cãi nhau vì quần áo và phòng tắm.
Who is taller, you or your brother?|Bạn với anh trai, ai cao hơn?|He's much taller, but I'm a little smarter.|Anh cao hơn nhiều, nhưng tôi thông minh hơn chút.
Are you still close now?|Giờ vẫn thân chứ?|Yes, we have a group chat and use it daily.|Vẫn thân, chúng tôi có nhóm chat và ngày nào cũng nhắn.
=older brother:anh trai|younger sister:em gái|fight:cãi nhau, đánh nhau|smarter:thông minh hơn|taller:cao hơn|group chat:nhóm chat
#Ông bà tôi|My grandparents
>Let's talk about your grandparents. What do you remember most about them?|Mình nói về ông bà bạn nhé. Bạn nhớ nhất điều gì về ông bà?|I remember my grandmother's soup on rainy days.|Tôi nhớ món canh của bà những ngày mưa.
Are your grandparents still alive?|Ông bà bạn còn không?|My grandmother is eighty-six and still cooks for herself.|Bà tôi tám mươi sáu tuổi, vẫn tự nấu ăn.
What does she look like?|Bà trông thế nào?|She has white hair and the kindest eyes.|Bà tóc bạc trắng và có đôi mắt hiền nhất.
What stories does she tell?|Bà hay kể chuyện gì?|She tells me how hard life was in the past.|Bà kể tôi nghe ngày xưa sống khổ thế nào.
How often do you see her?|Bao lâu bạn gặp bà một lần?|I see her every weekend and bring her fruit.|Cuối tuần nào tôi cũng tới thăm và mang trái cây.
What did you learn from her?|Bạn học được gì từ bà?|I learned that a simple life is a happier life.|Tôi học được rằng sống giản dị thì hạnh phúc hơn.
=alive:còn sống|white hair:tóc bạc|in the past:ngày xưa|the kindest:hiền nhất|a simple life:cuộc sống giản dị|grandchild:cháu
#Con cái|My children
>Let's talk about children. What funny thing did a child say to you this week?|Mình nói về trẻ con nhé. Tuần này có đứa trẻ nào nói câu gì buồn cười với bạn không?|My daughter asked me why the moon follows us.|Con gái tôi hỏi sao mặt trăng cứ đi theo nhà mình.
Do you have children?|Bạn có con chưa?|I have two, a boy and a girl.|Tôi có hai đứa, một trai một gái.
How old are they?|Các cháu mấy tuổi?|My son is nine, and my daughter just turned five.|Con trai tôi chín tuổi, con gái vừa tròn năm tuổi.
What do they like doing?|Các cháu thích làm gì?|He likes building things, and she loves dressing up.|Thằng bé thích lắp ráp, con bé mê mặc đẹp.
Who is easier to take care of?|Đứa nào dễ chăm hơn?|She's younger, but she's easier than her brother.|Con bé nhỏ hơn mà dễ chăm hơn anh nó.
What makes you proud?|Điều gì làm bạn tự hào?|They share their snacks without being told.|Chúng biết chia đồ ăn vặt mà không cần ai nhắc.
=turn five:tròn năm tuổi|build:lắp, xây|dress up:mặc đẹp, diện|proud:tự hào|snack:đồ ăn vặt|without being told:không cần nhắc
#Nuôi con|Raising kids
>Let's talk about raising kids. What is one thing every child should learn?|Mình nói về nuôi con nhé. Có điều gì đứa trẻ nào cũng nên học?|Every child should learn to say thank you.|Đứa trẻ nào cũng nên biết nói cảm ơn.
What is the hardest thing about raising kids?|Nuôi con khó nhất là gì?|The hardest thing is staying calm when I'm tired.|Khó nhất là giữ bình tĩnh lúc mình đang mệt.
What do you do when they don't listen?|Con không nghe lời thì bạn làm sao?|I sit down, look at them, and speak softly.|Tôi ngồi xuống, nhìn con và nói nhỏ nhẹ.
Do you let them use a phone?|Bạn có cho con dùng điện thoại không?|They get thirty minutes a day, not a minute more.|Mỗi ngày ba mươi phút, không hơn phút nào.
Are you stricter than your parents were?|Bạn có nghiêm hơn bố mẹ ngày xưa không?|I'm less strict, but I talk with them more.|Tôi ít nghiêm hơn, nhưng nói chuyện với con nhiều hơn.
What do you want for them?|Bạn mong gì cho con?|I just want them to be kind and healthy.|Tôi chỉ mong chúng tử tế và khỏe mạnh.
=raise kids:nuôi con|listen to someone:nghe lời ai|softly:nhỏ nhẹ|let someone do:cho ai làm gì|stay calm:giữ bình tĩnh|healthy:khỏe mạnh
#Bữa cơm gia đình|Family dinner
>I'm coming to your house for dinner. What are we eating tonight?|Tôi tới nhà bạn ăn tối đây. Tối nay mình ăn gì?|We're having fish soup and fried eggs.|Nhà tôi ăn canh cá và trứng rán.
When does your family sit down for dinner?|Nhà bạn ngồi vào bàn ăn tối lúc nào?|We eat at seven, when everybody is finally home.|Nhà tôi ăn lúc bảy giờ, khi mọi người đã về đủ.
Who cooks?|Ai nấu?|My mother cooks better, so I wash the dishes.|Mẹ tôi nấu ngon hơn nên tôi rửa bát.
What is on the table?|Trên bàn có những gì?|There's always rice, soup, vegetables, and some fish.|Lúc nào cũng có cơm, canh, rau và ít cá.
What does everyone talk about?|Mọi người nói chuyện gì?|The kids tell us everything about their school day.|Bọn trẻ kể hết chuyện ở trường.
Do you use your phones at the table?|Ngồi ăn có dùng điện thoại không?|No phones at the table, even for my father.|Không điện thoại trên bàn ăn, kể cả bố tôi.
=soup:canh, súp|vegetable:rau|at the table:trên bàn ăn|set the table:dọn bàn|leftovers:đồ ăn còn thừa|even:kể cả, thậm chí
#Tôi giống ai trong nhà|Who I look like
>Let's talk about family faces. Whose eyes do you have?|Mình nói về nét giống nhau trong nhà nhé. Mắt bạn giống mắt ai?|I have my mother's eyes, but my father's nose.|Tôi có mắt của mẹ, nhưng mũi của bố.
Who do you look like?|Bạn giống ai?|I look like my mother, but I have my father's nose.|Tôi giống mẹ, nhưng có cái mũi của bố.
Is your hair like hers?|Tóc bạn có giống mẹ không?|Hers is curly, and mine is straighter and thinner.|Tóc mẹ xoăn, còn tóc tôi thẳng và mỏng hơn.
Whose personality do you have?|Tính bạn giống ai?|I'm stubborn like my dad, and everyone knows it.|Tôi bướng như bố, ai cũng biết.
Do your kids look like you?|Con bạn có giống bạn không?|My daughter has my eyes and her father's smile.|Con gái tôi có mắt tôi và nụ cười của bố nó.
Do people think you're sisters?|Có ai tưởng hai mẹ con là chị em không?|Once, a shop owner did. My mother was so happy!|Có lần chủ tiệm tưởng vậy. Mẹ tôi mừng lắm!
=look like:trông giống|curly:xoăn|straight hair:tóc thẳng|nose:mũi|stubborn:bướng bỉnh|personality:tính cách
#Quy tắc trong nhà|House rules
>Let's talk about house rules. What rule did your parents have when you were a child?|Mình nói về quy tắc trong nhà nhé. Hồi nhỏ bố mẹ đặt ra quy tắc gì cho bạn?|I had to be home before six o'clock.|Tôi phải về nhà trước sáu giờ.
Do you have rules at home?|Nhà bạn có quy tắc gì không?|We only have three rules, so they're easy to remember.|Nhà tôi chỉ có ba quy tắc nên dễ nhớ.
What is the first rule?|Quy tắc đầu tiên là gì?|Everyone cleans up their own mess before bed.|Ai bày thì tự dọn trước khi đi ngủ.
What is the second one?|Quy tắc thứ hai?|If you're late, you call. No excuses.|Về trễ thì phải gọi. Không viện cớ.
And the last one?|Còn quy tắc cuối?|We never go to bed angry with each other.|Không ai đi ngủ khi còn giận nhau.
Who breaks the rules most?|Ai hay phá luật nhất?|Honestly, I break them more often than my kids.|Thật ra tôi phá luật còn nhiều hơn các con.
=rule:quy tắc|clean up:dọn sạch|mess:đống bừa bộn|excuse:cái cớ|each other:lẫn nhau|break the rules:phá luật
#Họp mặt gia đình|A family gathering
>Let's talk about big family days. When was the last time everybody was together?|Mình nói về ngày cả nhà tụ họp nhé. Lần gần nhất đông đủ là khi nào?|We were all together during Tết last month.|Tết vừa rồi cả nhà tôi đông đủ.
When does your whole family get together?|Khi nào cả đại gia đình tụ họp?|We get together on my grandfather's death anniversary.|Cả nhà tụ họp vào ngày giỗ ông tôi.
How many people come?|Có bao nhiêu người tới?|About forty people come, and the kids run everywhere.|Chừng bốn mươi người tới, trẻ con chạy khắp nơi.
Who does the cooking?|Ai lo nấu nướng?|My aunts start cooking at five in the morning.|Các cô tôi bắt đầu nấu từ năm giờ sáng.
What do your relatives ask you?|Họ hàng hay hỏi bạn gì?|They ask about my salary and when I'll have another baby.|Họ hỏi lương bao nhiêu và khi nào sinh thêm.
How do you feel about it?|Bạn thấy thế nào?|It's noisier than a market, but I miss it afterwards.|Ồn hơn cái chợ, nhưng xong rồi lại thấy nhớ.
=get together:tụ họp|death anniversary:ngày giỗ|aunt:cô, dì, bác gái|uncle:chú, bác, cậu|cousin:anh chị em họ|salary:tiền lương
#Một kỷ niệm gia đình|A family memory
>Tell me about a happy day with your family. Where were you?|Kể tôi nghe một ngày vui với gia đình đi. Lúc đó mọi người ở đâu?|We were at the beach, and it was very windy.|Cả nhà ở bãi biển, và gió to lắm.
What is your best memory with your family?|Kỷ niệm đẹp nhất với gia đình bạn là gì?|My best memory is our first trip to the sea.|Kỷ niệm đẹp nhất là lần đầu cả nhà đi biển.
How old were you?|Lúc đó bạn mấy tuổi?|I was seven, and my brother was even smaller.|Tôi bảy tuổi, em trai tôi còn nhỏ hơn.
How did you get there?|Cả nhà đi bằng gì?|All four of us sat on one old motorbike.|Cả bốn người ngồi trên một chiếc xe máy cũ.
What happened there?|Ở đó có chuyện gì?|My mother screamed when the first big wave came.|Mẹ tôi hét lên khi con sóng lớn đầu tiên ập tới.
Why is it so special?|Sao nó đặc biệt thế?|We were poorer then, but we laughed more.|Hồi đó nghèo hơn, nhưng cả nhà cười nhiều hơn.
=memory:kỷ niệm|wave:con sóng|scream:hét lên|trip:chuyến đi|poor:nghèo|laugh:cười
@Bạn bè|Friends|ban-be
#Bạn thân của tôi|My best friend
>Let's talk about your best friend. What do you like most about them?|Mình nói về bạn thân của bạn nhé. Bạn quý nhất điều gì ở người ấy?|My best friend always tells me the truth.|Bạn thân của tôi luôn nói thật với tôi.
Who is your best friend?|Bạn thân nhất của bạn là ai?|My best friend is Lan. We're the same age.|Bạn thân nhất của tôi là Lan. Hai đứa bằng tuổi.
How long have you been friends?|Hai bạn chơi với nhau bao lâu rồi?|We've been friends since we were ten years old.|Chúng tôi là bạn từ năm mười tuổi.
What is she like?|Bạn ấy là người thế nào?|She's braver than me, and she always tells the truth.|Cô ấy gan hơn tôi và luôn nói thật.
What do you two do when you meet?|Gặp nhau hai bạn hay làm gì?|We drink tea, complain about work, and then feel better.|Chúng tôi uống trà, than chuyện công việc rồi thấy nhẹ lòng.
Do you ever fight?|Có bao giờ giận nhau không?|Not often, because life is too short for that.|Hiếm lắm, vì đời ngắn, giận nhau làm gì.
=best friend:bạn thân nhất|the same age:bằng tuổi|brave:can đảm|tell the truth:nói thật|since:từ khi|trust:tin tưởng
#Chúng tôi gặp nhau thế nào|How we met
>I love hearing how people met. How did you meet your best friend?|Tôi thích nghe chuyện người ta gặp nhau. Bạn gặp bạn thân của mình thế nào?|We met on the first day of school.|Chúng tôi gặp nhau ngày đầu đi học.
How did you two meet?|Hai bạn gặp nhau thế nào?|We met on a bus when I was a student.|Chúng tôi gặp trên xe buýt hồi tôi còn đi học.
Who spoke first?|Ai bắt chuyện trước?|He asked for the time, but he had a watch.|Cậu ấy hỏi giờ, trong khi tay đeo đồng hồ.
What did you think of him?|Bạn nghĩ gì về cậu ấy?|I thought he was strange, but a little funny.|Tôi thấy cậu ấy kỳ kỳ, nhưng hơi buồn cười.
What happened after that?|Sau đó thì sao?|We took the same bus every day for a year.|Suốt một năm ngày nào chúng tôi cũng đi chung chuyến xe đó.
Are you still friends?|Giờ vẫn là bạn chứ?|Better than that. How did you meet your best friend?|Còn hơn thế nữa. Bạn gặp bạn thân của mình thế nào?
=ask for the time:hỏi giờ|watch:đồng hồ đeo tay|strange:kỳ lạ|student:học sinh, sinh viên|become friends:thành bạn|after that:sau đó
#Tả ngoại hình một người|What someone looks like
>I'm meeting your friend at the airport. What does your friend look like?|Tôi sắp ra sân bay đón bạn của bạn. Người ấy trông thế nào?|She's short, with long hair and a red bag.|Cô ấy thấp, tóc dài và đeo túi đỏ.
What does your friend look like?|Bạn của bạn trông thế nào?|He's tall and thin, with short black hair.|Cậu ấy cao, gầy, tóc đen ngắn.
Does he wear glasses?|Cậu ấy có đeo kính không?|He wears round glasses that are always dirty.|Cậu ấy đeo kính tròn, lúc nào cũng bẩn.
How old is he?|Cậu ấy bao nhiêu tuổi?|He's around forty, but he looks much younger.|Tầm bốn mươi, nhưng trông trẻ hơn nhiều.
What does he usually wear?|Cậu ấy hay mặc gì?|He usually wears a gray T-shirt and old jeans.|Cậu ấy thường mặc áo thun xám và quần bò cũ.
How will I find him?|Làm sao tôi nhận ra cậu ấy?|Look for the man with the biggest smile.|Cứ tìm người có nụ cười tươi nhất.
=thin:gầy|glasses:kính|round:tròn|dirty:bẩn|jeans:quần bò|look for:tìm
#Tả tính một người|What someone is like
>Let's talk about people around you. Who is the kindest person you know?|Mình nói về những người quanh bạn nhé. Ai là người tử tế nhất bạn biết?|My neighbor is the kindest person I know.|Chị hàng xóm là người tử tế nhất tôi biết.
Can you describe your boss?|Bạn tả sếp mình xem?|She's serious at work, but friendlier at lunch.|Lúc làm thì chị ấy nghiêm, giờ ăn trưa thì dễ gần hơn.
Is she patient?|Chị ấy có kiên nhẫn không?|She's more patient than my last boss, thank goodness.|Kiên nhẫn hơn sếp cũ của tôi, ơn trời.
What is her best quality?|Điểm tốt nhất của chị ấy là gì?|She listens first and gives advice later.|Chị ấy nghe trước rồi mới khuyên.
Does she have any bad points?|Có điểm nào chưa hay không?|She's a little forgetful, so I write everything down.|Hơi hay quên, nên cái gì tôi cũng ghi lại.
Would you like to be like her?|Bạn có muốn giống chị ấy không?|Yes, I want to be that calm one day.|Có, tôi mong một ngày mình bình tĩnh được như thế.
=describe:miêu tả|patient:kiên nhẫn|quality:phẩm chất|give advice:khuyên|forgetful:hay quên|boss:sếp
#Gặp lại bạn cũ|Meeting an old friend
>Hey! Is that you? I haven't seen you since school! How are you?|Này! Có phải cậu không? Từ hồi đi học tới giờ mới gặp! Cậu khỏe không?|Wow, you look the same! I'm really good.|Ôi, cậu vẫn y như xưa! Mình khỏe lắm.
Do you still see your old classmates?|Bạn còn gặp bạn học cũ không?|I ran into an old classmate at the market.|Tôi tình cờ gặp một bạn học cũ ở chợ.
Did you know her right away?|Bạn nhận ra ngay không?|She looked different, but her voice was the same.|Trông khác đi, nhưng giọng thì y như cũ.
What did the two of you talk about?|Hai người nói những chuyện gì?|We talked about our teachers and who got married.|Chúng tôi nhắc thầy cô và xem ai đã lấy chồng lấy vợ.
How has she changed?|Cô ấy thay đổi thế nào?|She was shy at school, but now she runs a company.|Hồi đi học thì nhát, giờ điều hành cả công ty.
Will you meet again?|Các bạn sẽ gặp lại chứ?|We're having coffee on Friday. I can't wait.|Thứ Sáu này đi cà phê. Tôi mong lắm.
=classmate:bạn cùng lớp|run into:tình cờ gặp|get married:kết hôn|run a company:điều hành công ty|different:khác|I can't wait:tôi mong lắm
#Kết bạn mới|Making new friends
>Hi, is this seat taken? I'm new here. What's your name?|Chào bạn, chỗ này có ai ngồi chưa? Tôi mới tới đây. Bạn tên gì?|Please sit down. I'm Nam. Where are you from?|Mời bạn ngồi. Tôi là Nam. Bạn từ đâu tới?
Is it easy for you to make friends?|Bạn có dễ kết bạn không?|It was easier when I was young.|Hồi trẻ thì dễ hơn.
Why is it harder now?|Sao giờ khó hơn?|Everybody is busy, and I'm shyer than before.|Ai cũng bận, mà tôi lại nhát hơn trước.
How do you start a conversation?|Bạn bắt chuyện thế nào?|I usually say something nice about their bag or dog.|Tôi thường khen cái túi hay con chó của họ.
Where did you make your last new friend?|Người bạn mới gần nhất bạn quen ở đâu?|I met her in an English class last fall.|Tôi quen cô ấy ở lớp tiếng Anh mùa thu trước.
What makes a good friend?|Thế nào là một người bạn tốt?|A good friend shows up when things go wrong.|Bạn tốt là người có mặt lúc mình gặp chuyện.
=make friends:kết bạn|conversation:cuộc trò chuyện|say something nice:khen một câu|show up:có mặt|go wrong:trục trặc|fall:mùa thu
#Giận rồi làm lành|Fighting and making up
>Let's talk about fights with friends. Is it easy for you to say sorry?|Mình nói về chuyện giận nhau nhé. Bạn có dễ nói lời xin lỗi không?|It's hard, but I feel lighter after I say it.|Khó, nhưng nói xong tôi thấy nhẹ người.
Have you ever had a fight with a friend?|Bạn từng giận bạn mình chưa?|Yes, last year I stopped talking to my friend Minh.|Rồi, năm ngoái tôi không nói chuyện với cậu Minh.
What was it about?|Vì chuyện gì?|It was about money, and it was a small amount.|Vì chuyện tiền, mà cũng chẳng bao nhiêu.
How long didn't you talk?|Hai người không nói chuyện bao lâu?|We didn't talk for three months. I felt awful.|Ba tháng liền không nói. Tôi khó chịu lắm.
Who said sorry first?|Ai xin lỗi trước?|I called him and said, I was wrong. I'm sorry.|Tôi gọi và nói, mình sai rồi, xin lỗi cậu.
And now?|Còn bây giờ?|Now we're closer than before, and we never lend money.|Giờ thân hơn trước, và không bao giờ cho nhau vay tiền.
=have a fight:cãi nhau|amount:số tiền, lượng|awful:tồi tệ|be wrong:sai|make up:làm lành|lend:cho vay, cho mượn
#Giúp một người bạn|Helping a friend
>I need your help. I'm moving to a new home on Saturday. Are you free?|Tôi cần bạn giúp. Thứ Bảy này tôi chuyển nhà. Bạn rảnh không?|Sure, I can come in the morning.|Được chứ, buổi sáng tôi qua được.
Did you help anyone this week?|Tuần này bạn có giúp ai không?|I helped my friend move to a new apartment.|Tôi giúp bạn chuyển sang căn hộ mới.
Was it hard work?|Có vất vả không?|There were forty boxes and no elevator.|Bốn mươi thùng đồ mà không có thang máy.
What did you carry?|Bạn khiêng gì?|I carried books, and books are heavier than you think.|Tôi khiêng sách, mà sách nặng hơn bạn tưởng.
How did your friend thank you?|Bạn ấy cảm ơn thế nào?|She bought pizza and gave me her old lamp.|Cô ấy mua pizza và cho tôi cái đèn cũ.
Would you do it again?|Bạn có giúp nữa không?|Of course. She did more for me last year.|Tất nhiên. Năm ngoái cô ấy còn giúp tôi nhiều hơn.
=box:thùng, hộp|elevator:thang máy|carry:khiêng, mang|heavy:nặng|lamp:cái đèn|thank:cảm ơn
#Người tôi quý|Someone I admire
>Let's talk about someone you admire. Who comes to mind first?|Mình nói về một người bạn ngưỡng mộ nhé. Bạn nghĩ tới ai đầu tiên?|I admire my old teacher, Mrs. Hoa.|Tôi ngưỡng mộ cô giáo cũ của tôi, cô Hoa.
Is there someone you admire?|Có ai bạn ngưỡng mộ không?|I admire my neighbor, a nurse with three jobs.|Tôi quý chị hàng xóm, một y tá làm ba việc.
Why do you admire her?|Vì sao bạn quý chị ấy?|She works harder than anyone, but she never complains.|Chị làm nhiều hơn ai hết mà không than bao giờ.
What does she do for other people?|Chị ấy làm gì cho người khác?|She checks on the old people in our building.|Chị hay ghé xem các cụ trong tòa nhà ra sao.
What has she taught you?|Chị ấy đã dạy bạn điều gì?|I learned that being kind doesn't cost much.|Tôi học được rằng tử tế chẳng tốn bao nhiêu.
Did you ever tell her?|Bạn nói với chị ấy chưa?|Not yet, but I think I'll do it today.|Chưa, nhưng chắc hôm nay tôi sẽ nói.
=admire:ngưỡng mộ|nurse:y tá|check on:ghé xem ai có ổn không|building:tòa nhà|cost:tốn|not yet:chưa
#Giữ liên lạc|Keeping in touch
>Hi! It's been a long time. What's new with you?|Chào bạn! Lâu quá rồi. Dạo này bạn có gì mới?|A lot! I have a new job and a new cat.|Nhiều lắm! Tôi có việc mới và một con mèo mới.
How do you keep in touch with friends far away?|Bạn giữ liên lạc với bạn ở xa thế nào?|We have a video call on the first Sunday every month.|Chủ nhật đầu tháng chúng tôi gọi video.
Who usually calls?|Ai thường gọi trước?|I call because my friends are lazier than me.|Tôi gọi, vì tụi bạn còn lười hơn tôi.
Is a message enough?|Nhắn tin có đủ không?|A message is quicker, but a call feels warmer.|Nhắn tin thì nhanh hơn, nhưng gọi thì ấm áp hơn.
Did you lose touch with anyone?|Bạn có mất liên lạc với ai không?|I lost touch with my first roommate, and I miss him.|Tôi mất liên lạc với bạn cùng phòng đầu tiên, và thấy nhớ.
Will you try to find him?|Bạn có thử tìm lại không?|Yes, I'll start with his old address. Wish me luck!|Có, tôi sẽ tìm từ địa chỉ cũ. Chúc tôi may mắn đi!
=keep in touch:giữ liên lạc|lose touch:mất liên lạc|video call:gọi video|lazy:lười|roommate:bạn cùng phòng|wish me luck:chúc tôi may mắn
@Nhà ở và hàng xóm|Home and neighbors|nha-o
#Ngôi nhà của tôi|My home
>Let's talk about your home. What do you see when you open the front door?|Mình nói về nhà bạn nhé. Mở cửa ra bạn nhìn thấy gì?|I see a lot of shoes and a sleepy dog.|Tôi thấy một đống giày và con chó đang ngái ngủ.
What is your home like?|Nhà bạn thế nào?|It's an old house, but it's bright and cool.|Nhà cũ, nhưng sáng sủa và mát.
How many rooms are there?|Có mấy phòng?|There are three bedrooms and one tiny bathroom.|Có ba phòng ngủ và một phòng tắm bé xíu.
Which room do you like most?|Bạn thích phòng nào nhất?|I like the living room because it has a big window.|Tôi thích phòng khách vì có cửa sổ lớn.
What is wrong with it?|Nhà có gì chưa ổn?|The roof leaks when the rain is heavier than usual.|Mưa to hơn mọi khi là mái dột.
Would you like to move?|Bạn có muốn chuyển đi không?|Not really. This house knows all our secrets.|Không hẳn. Căn nhà này biết hết bí mật của chúng tôi.
=bedroom:phòng ngủ|bright:sáng sủa|tiny:bé xíu|roof:mái nhà|leak:dột, rò|secret:bí mật
#Căn bếp|My kitchen
>Let's talk about your kitchen. What can I always find in your fridge?|Mình nói về căn bếp nhé. Trong tủ lạnh nhà bạn lúc nào cũng có gì?|You can always find eggs and cold water.|Lúc nào cũng có trứng và nước lạnh.
Is your kitchen big?|Bếp nhà bạn có rộng không?|It's small, so only one person can cook.|Bếp nhỏ nên chỉ một người nấu được.
What do you have in it?|Trong bếp có gì?|I have a gas stove, a rice cooker, and an old fridge.|Tôi có bếp ga, nồi cơm điện và cái tủ lạnh cũ.
What do you use most?|Bạn dùng gì nhiều nhất?|I use the rice cooker more than anything else.|Tôi dùng nồi cơm điện nhiều hơn hết.
Do you keep it clean?|Bạn có giữ bếp sạch không?|It's cleaner than my bedroom, I can tell you.|Sạch hơn phòng ngủ của tôi, tôi nói thật.
What would you change?|Bạn muốn đổi gì?|I'd like a longer counter and a quieter fridge.|Tôi muốn mặt bếp dài hơn và tủ lạnh êm hơn.
=stove:bếp nấu|fridge:tủ lạnh|rice cooker:nồi cơm điện|counter:mặt bếp|sink:bồn rửa|change:thay đổi
#Tìm thuê nhà|Looking for a place to rent
>Hello! Are you calling about the apartment? What would you like to know?|Chào bạn! Bạn gọi về căn hộ phải không? Bạn muốn biết điều gì?|Yes. How much is the rent each month?|Vâng. Tiền thuê mỗi tháng là bao nhiêu?
Hello, I'm calling about the apartment.|Chào bạn, tôi gọi về căn hộ.|Yes, it's still available. When can you see it?|Vâng, căn đó vẫn còn. Bao giờ bạn xem được?
How much is the rent?|Tiền thuê bao nhiêu?|It's six million a month, and water is included.|Sáu triệu một tháng, đã gồm tiền nước.
Is there any furniture?|Có đồ đạc gì chưa?|There's a bed and a closet, but no air conditioner.|Có giường và tủ quần áo, nhưng chưa có điều hòa.
Is it a quiet area?|Khu đó có yên tĩnh không?|It's quieter than the main road, but there's a school nearby.|Yên hơn ngoài đường lớn, nhưng gần đó có trường học.
Do I need to pay a deposit?|Tôi có phải đặt cọc không?|Yes, one month's rent before you move in.|Có, đặt cọc một tháng trước khi dọn vào.
=rent:tiền thuê; thuê|available:còn trống|furniture:đồ đạc|closet:tủ quần áo|deposit:tiền đặt cọc|move in:dọn vào
#Nhà phố hay chung cư|House or apartment
>Let's talk about places to live. Would you choose a house or an apartment?|Mình nói về chỗ ở nhé. Bạn chọn nhà riêng hay chung cư?|I'd choose a house because I like quiet places.|Tôi chọn nhà riêng vì thích chỗ yên tĩnh.
Do you like houses or apartments better?|Bạn thích nhà riêng hay chung cư hơn?|I like houses better because I want a garden.|Tôi thích nhà riêng hơn vì muốn có vườn.
What is good about apartments?|Chung cư có gì hay?|They're safer, and somebody else fixes the lights.|An toàn hơn, và đèn hỏng có người khác lo.
What is bad about them?|Còn điểm dở?|You can hear your neighbor's karaoke through the wall.|Bạn nghe được karaoke nhà bên qua vách tường.
Which one is cheaper?|Cái nào rẻ hơn?|A small apartment is cheaper than a house downtown.|Căn hộ nhỏ rẻ hơn nhà riêng ở trung tâm.
So where will you live in ten years?|Vậy mười năm nữa bạn sẽ ở đâu?|Hopefully in a small house outside the city. And you?|Mong là một căn nhà nhỏ ngoài thành phố. Còn bạn?
=garden:vườn|cheaper:rẻ hơn|downtown:khu trung tâm|hopefully:mong là|outside the city:ngoài thành phố|hear:nghe thấy
#Hàng xóm|My neighbors
>Let's talk about your neighbors. Who lives next door to you?|Mình nói về hàng xóm nhé. Ai ở sát nhà bạn?|An old couple lives next door with six birds.|Sát nhà tôi là hai cụ, nuôi sáu con chim.
Do you know your neighbors?|Bạn có quen hàng xóm không?|I know the old couple next door very well.|Tôi rất thân với hai cụ nhà bên.
What are they like?|Họ thế nào?|They're nicer to me than some of my relatives.|Họ tốt với tôi còn hơn vài người họ hàng.
Do they ever make noise?|Họ có làm ồn không?|He sings opera at six, so I don't need an alarm.|Sáu giờ sáng ông hát cải lương nên tôi khỏi cần báo thức.
Do you help each other?|Các bạn có giúp nhau không?|I carry their water, and they watch my kids.|Tôi xách nước giúp, còn ông bà trông mấy đứa nhỏ.
What would you do without them?|Không có họ thì sao?|I'd be lost. Good neighbors are better than good locks.|Chắc tôi khổ. Hàng xóm tốt còn hơn khóa tốt.
=next door:nhà bên cạnh|couple:cặp vợ chồng|make noise:làm ồn|watch the kids:trông trẻ|lock:ổ khóa|be lost:bối rối, lạc lối
#Khu tôi sống|My neighborhood
>I'm new in your neighborhood. Where should I go first?|Tôi mới dọn tới khu bạn ở. Tôi nên tới chỗ nào trước?|You should go to the market. It's cheap and fun.|Bạn nên ra chợ. Vừa rẻ vừa vui.
What is your neighborhood like?|Khu bạn ở thế nào?|It's crowded, but you can buy anything in five minutes.|Đông đúc, nhưng năm phút là mua được mọi thứ.
What can you find there?|Ở đó có gì?|There's a market, a pharmacy, and too many coffee shops.|Có chợ, hiệu thuốc và quá nhiều quán cà phê.
Is it safe at night?|Ban đêm có an toàn không?|It's safer than before because of the new streetlights.|An toàn hơn trước nhờ có đèn đường mới.
What don't you like about it?|Bạn không thích điều gì?|The narrow streets flood after a big storm.|Mấy con hẻm hẹp ngập sau trận mưa lớn.
Would you recommend it to a friend?|Bạn có giới thiệu cho bạn bè không?|Yes, if they like food more than silence.|Có, nếu họ thích đồ ăn hơn sự yên tĩnh.
=crowded:đông đúc|pharmacy:hiệu thuốc|streetlight:đèn đường|narrow:hẹp|flood:ngập|recommend:giới thiệu, gợi ý
#Đồ đạc trong nhà|Furniture at home
>Let's talk about the things in your home. What is the oldest thing you have?|Mình nói về đồ đạc trong nhà nhé. Món cũ nhất nhà bạn là gì?|It's a wooden table from my grandfather.|Đó là cái bàn gỗ của ông tôi.
What is the most important thing in your living room?|Món quan trọng nhất trong phòng khách là gì?|The wooden table is the most important thing for us.|Cái bàn gỗ là món quan trọng nhất với nhà tôi.
Where did you get it?|Bạn có nó từ đâu?|My grandfather made it, so it's older than me.|Ông tôi đóng nên nó còn già hơn tôi.
What do you do at that table?|Cả nhà làm gì ở bàn đó?|We eat, pay bills, and do homework there.|Chúng tôi ăn, trả hóa đơn và làm bài tập ở đó.
Do you need any new furniture?|Bạn có cần đồ mới không?|We need a softer sofa. Ours hurts my back.|Cần cái sofa êm hơn. Cái đang dùng làm tôi đau lưng.
New or used?|Mới hay cũ?|Used is fine. It's cheaper and has more character.|Đồ cũ cũng được. Rẻ hơn mà có nét riêng.
=wooden:bằng gỗ|important:quan trọng|do homework:làm bài tập|used:đã qua sử dụng|shelf:cái kệ|drawer:ngăn kéo
#Sửa đồ hỏng|Fixing things
>Let's talk about broken things. What broke in your home this year?|Mình nói về đồ hỏng nhé. Năm nay nhà bạn hỏng thứ gì?|The washing machine broke, and there was water everywhere.|Máy giặt hỏng, nước chảy khắp nơi.
Is anything broken in your house?|Nhà bạn có gì hỏng không?|The kitchen light is broken, and the door is stuck.|Đèn bếp hỏng, còn cửa thì kẹt.
Can you fix it yourself?|Bạn tự sửa được không?|I can change a light, but doors are harder.|Tôi thay đèn được, cửa thì khó hơn.
Who do you call?|Bạn gọi ai?|I call Mr. Ba. He's faster than any company.|Tôi gọi bác Ba. Bác nhanh hơn bất cứ công ty nào.
How much does he charge?|Bác ấy lấy bao nhiêu?|He charges very little and always drinks a cup of tea.|Bác lấy rất ít, và lúc nào cũng uống chén trà.
What is your best repair ever?|Lần sửa thành công nhất của bạn?|I fixed the fan with tape. It still works!|Tôi sửa cái quạt bằng băng dính. Tới giờ vẫn chạy!
=broken:bị hỏng|stuck:bị kẹt|fix:sửa|tape:băng dính|fan:cái quạt|by myself:tự mình
#Chuyển nhà|Moving to a new home
>Let's talk about moving. How many homes have you lived in?|Mình nói về chuyển nhà nhé. Bạn đã sống ở bao nhiêu nơi rồi?|I've lived in four homes in two cities.|Tôi đã ở bốn nơi trong hai thành phố.
Have you ever moved?|Bạn từng chuyển nhà chưa?|I've moved six times, and I hate packing.|Tôi chuyển sáu lần rồi, và ghét đóng đồ lắm.
What was the worst move?|Lần chuyển nào khổ nhất?|The worst one was in July, on the fifth floor.|Khổ nhất là lần tháng Bảy, lên tận tầng năm.
Did you lose anything?|Có mất gì không?|I lost one shoe, and I still have the other.|Tôi mất một chiếc giày, chiếc kia giờ vẫn còn.
How did the new place feel?|Chỗ mới thấy thế nào?|It felt empty at first, but bigger and fresher.|Lúc đầu thấy trống, nhưng rộng và thoáng hơn.
Do you have any advice?|Bạn có lời khuyên gì không?|Throw away half of your things before you pack.|Vứt bớt một nửa đồ trước khi đóng gói.
=pack:đóng đồ|worst:tệ nhất|empty:trống|throw away:vứt đi|the other one:cái còn lại|fresh air:không khí trong lành
#Ngôi nhà mơ ước|My dream house
>Let's dream a little. If you could live anywhere, where would your house be?|Mình mơ một chút nhé. Nếu được sống ở bất cứ đâu, nhà bạn sẽ ở chỗ nào?|It would be on a hill near the sea.|Nó sẽ ở trên một ngọn đồi gần biển.
What does your dream house look like?|Ngôi nhà mơ ước của bạn trông thế nào?|It's a small white house near a quiet beach.|Một ngôi nhà trắng nhỏ gần bãi biển vắng.
What is inside?|Bên trong có gì?|There's a bigger kitchen and a room full of books.|Có căn bếp rộng hơn và một phòng đầy sách.
What is outside?|Bên ngoài thì sao?|Outside, there's a mango tree and a lazy cat.|Bên ngoài có cây xoài và một con mèo lười.
Who lives there with you?|Ai sống ở đó với bạn?|My family, of course, and my friends every weekend.|Gia đình tôi, tất nhiên, và bạn bè mỗi cuối tuần.
How will you get there?|Làm sao để có được nó?|Slowly, one brick at a time. What's your dream house?|Từ từ thôi, từng viên gạch một. Nhà mơ ước của bạn thế nào?
=dream house:ngôi nhà mơ ước|inside:bên trong|mango tree:cây xoài|brick:viên gạch|full of:đầy|own a house:sở hữu nhà`,
4:`@Món ăn hằng ngày|Everyday food|mon-an
#Món tôi thích|My favorite dish
>Let's talk about food. What dish could you eat every day?|Mình nói về đồ ăn nhé. Món nào ngày nào bạn cũng ăn được?|I could eat fried tofu every day.|Ngày nào tôi cũng ăn được đậu rán.
What is your favorite dish?|Món bạn thích nhất là gì?|I love fried tofu with tomato sauce and green onions.|Tôi mê đậu rán sốt cà chua, rắc hành lá.
Who makes it best?|Ai làm món này ngon nhất?|My mother does, because she never measures anything.|Mẹ tôi, vì mẹ chẳng bao giờ cân đong gì.
How often do you eat it?|Bạn ăn bao lâu một lần?|I eat it once a week, usually on Mondays.|Mỗi tuần một lần, thường là thứ Hai.
What do you eat it with?|Bạn ăn kèm gì?|I eat it with hot rice and some pickles.|Tôi ăn với cơm nóng và ít dưa chua.
Is it easy to make?|Món này dễ làm không?|Yes, you only need some oil and ten minutes.|Dễ, chỉ cần ít dầu và mười phút.
=tofu:đậu phụ|sauce:nước sốt|green onion:hành lá|pickles:dưa chua|oil:dầu ăn|measure:đo, cân đong
#Món tôi không thích|Food I don't like
>Be honest with me. What food do you really hate?|Nói thật tôi nghe nhé. Bạn ghét món gì nhất?|I really hate bitter melon.|Tôi ghét khổ qua nhất.
Is there any food you don't like?|Có món nào bạn không thích không?|I can't stand bitter melon. It tastes like medicine.|Tôi không chịu nổi khổ qua. Ăn như uống thuốc.
Did you try it more than once?|Bạn thử hơn một lần chưa?|I've tried it three times, and it never gets better.|Tôi thử ba lần rồi, lần nào cũng thế.
What do you do when someone serves it?|Người ta mời món đó thì bạn làm sao?|I take a small bite and drink some water.|Tôi cắn một miếng nhỏ rồi uống ít nước.
What did you hate as a child but like now?|Món gì hồi nhỏ bạn ghét mà giờ thích?|I hated onions, but now I put them in everything.|Tôi từng ghét hành, giờ món nào cũng cho.
Do your kids eat everything?|Con bạn có ăn mọi thứ không?|No, my son won't eat any vegetables. How about you?|Không, con trai tôi không chịu ăn rau nào. Còn bạn?
=can't stand:không chịu nổi|bitter melon:khổ qua, mướp đắng|medicine:thuốc|bite:miếng cắn|onion:hành|taste like:có vị như
#Phở|A bowl of pho
>I've never had pho before. Can you tell me about it?|Tôi chưa ăn phở bao giờ. Bạn kể tôi nghe được không?|Sure! It's a hot noodle soup with beef and herbs.|Được chứ! Đó là món mì nước nóng với thịt bò và rau thơm.
What is pho?|Phở là gì?|It's a noodle soup with beef or chicken.|Đó là món mì nước ăn với bò hoặc gà.
What makes it so good?|Sao nó ngon thế?|The broth cooks all night, so it's rich and clear.|Nước dùng ninh cả đêm nên đậm mà trong.
What do you put in it?|Bạn cho thêm gì vào?|I add some lime, some chili, and lots of herbs.|Tôi vắt chanh, thêm ớt và thật nhiều rau thơm.
When do people eat it?|Người ta ăn khi nào?|Mostly for breakfast, but I'd eat it at midnight too.|Chủ yếu buổi sáng, nhưng nửa đêm tôi cũng ăn.
Where can I get a good bowl?|Ăn ở đâu ngon?|Go where the plastic chairs are full. It never fails.|Cứ chỗ nào ghế nhựa kín người là ngon. Không sai bao giờ.
=broth:nước dùng|beef:thịt bò|chicken:thịt gà|lime:chanh xanh|bowl:cái tô|midnight:nửa đêm
#Cơm nhà|Home cooking
>Let's talk about home cooking. What did you eat at home last night?|Mình nói về cơm nhà nhé. Tối qua ở nhà bạn ăn gì?|We had rice, fried fish, and some greens.|Nhà tôi ăn cơm, cá rán và ít rau.
Do you usually eat at home?|Bạn có hay ăn ở nhà không?|Yes, I eat at home five nights a week.|Có, mỗi tuần tôi ăn nhà năm tối.
What is a normal dinner for you?|Bữa tối bình thường của bạn có gì?|We have rice, some pork, and a big plate of greens.|Có cơm, ít thịt heo và một đĩa rau to.
Do you cook every dish fresh?|Món nào bạn cũng nấu mới à?|Not always. I cook some meat on Sunday and freeze it.|Không hẳn. Chủ nhật tôi nấu ít thịt rồi cất đông.
What is better at home than outside?|Ở nhà có gì hơn ở ngoài?|There isn't any line, and I can wear pajamas.|Không phải xếp hàng, lại được mặc đồ ngủ.
What do you miss when you travel?|Đi xa bạn nhớ món gì?|I miss my mom's sour soup more than my own bed.|Tôi nhớ canh chua mẹ nấu còn hơn nhớ cái giường.
=pork:thịt heo|plate:cái đĩa|greens:rau xanh|freeze:cấp đông|pajamas:đồ ngủ|sour:chua
#Đồ ăn đường phố|Street food
>I want to eat on the street tonight. Where should we go?|Tối nay tôi muốn ăn ngoài đường. Mình đi đâu?|I know a great stall near the old bridge.|Tôi biết một quầy ngon gần cây cầu cũ.
Do you like street food?|Bạn có thích đồ ăn đường phố không?|I love it. The best cook in my city has no restaurant.|Mê luôn. Người nấu ngon nhất thành phố tôi chẳng có nhà hàng.
What should I try first?|Tôi nên thử món gì trước?|Try a bread roll with grilled pork and some chili.|Thử bánh mì thịt nướng thêm chút ớt.
Is street food clean?|Đồ ăn đường phố có sạch không?|Most stalls are clean. Look for one with many customers.|Phần lớn quán sạch. Cứ tìm chỗ đông khách.
How much does a meal cost?|Một bữa hết bao nhiêu tiền?|You can eat well for about two dollars.|Chừng hai đô là ăn no nê.
Did you ever get sick from it?|Bạn bị đau bụng vì nó bao giờ chưa?|Once, after some seafood. I blame the sun, not the cook.|Một lần, sau khi ăn hải sản. Tôi đổ tại trời nắng, không tại người nấu.
=street food:đồ ăn đường phố|stall:quầy hàng|grilled:nướng|seafood:hải sản|blame:đổ lỗi|dollar:đô la
#Trái cây|Fruit
>Let's talk about fruit. What is in season right now?|Mình nói về trái cây nhé. Giờ đang vào mùa gì?|Mangoes are in season, so they're cheap.|Đang mùa xoài nên rẻ lắm.
What fruit do you like most?|Bạn thích trái cây nào nhất?|I like mangoes most, especially green ones with salt.|Tôi thích xoài nhất, nhất là xoài xanh chấm muối.
Do you eat fruit every day?|Ngày nào bạn cũng ăn trái cây à?|I have some after lunch instead of dessert.|Sau bữa trưa tôi ăn một ít thay món tráng miệng.
What fruit is hard to explain to a foreigner?|Loại nào khó tả cho người nước ngoài?|Durian. It smells terrible, but it tastes like sweet cream.|Sầu riêng. Mùi khó chịu, nhưng vị như kem ngọt.
How do you choose a good watermelon?|Chọn dưa hấu ngon thế nào?|I knock on it and listen. Honestly, I'm just guessing.|Tôi gõ rồi lắng nghe. Thật ra tôi đoán bừa.
Is fruit expensive where you live?|Chỗ bạn trái cây có đắt không?|It's cheap in season, so I always buy too much.|Đúng mùa thì rẻ nên lần nào tôi cũng mua quá tay.
=dessert:món tráng miệng|durian:sầu riêng|watermelon:dưa hấu|knock on:gõ vào|guess:đoán|in season:đúng mùa
#Đồ uống|Drinks
>Let's talk about drinks. What did you drink this morning?|Mình nói về đồ uống nhé. Sáng nay bạn uống gì?|I had some iced coffee and a glass of water.|Tôi uống cà phê đá và một ly nước.
What do you drink in the morning?|Buổi sáng bạn uống gì?|I drink strong iced coffee with a little milk.|Tôi uống cà phê đá đậm với chút sữa.
Do you drink any tea?|Bạn có uống trà không?|I drink green tea when I have visitors.|Nhà có khách thì tôi uống trà xanh.
What do you order on a hot day?|Ngày nóng bạn gọi gì?|I'd like some sugarcane juice with a lot of ice.|Tôi thích nước mía nhiều đá.
Do you drink alcohol?|Bạn có uống rượu bia không?|I'll have one beer with friends, and that's enough.|Tôi uống một lon bia với bạn bè, thế là đủ.
What drink reminds you of childhood?|Đồ uống nào gợi bạn nhớ tuổi thơ?|Cold soy milk in a small plastic bag, with a straw.|Sữa đậu nành lạnh trong túi ni lông nhỏ, cắm ống hút.
=visitor:khách tới nhà|sugarcane juice:nước mía|alcohol:rượu bia|beer:bia|soy milk:sữa đậu nành|straw:ống hút
#Đồ ngọt|Sweet things
>Let's talk about sweet things. Can you say no to cake?|Mình nói về đồ ngọt nhé. Bạn từ chối được bánh ngọt không?|I can say no to cake, but not to ice cream.|Bánh thì được, nhưng kem thì không.
Do you have a sweet tooth?|Bạn có hảo ngọt không?|Yes, I keep some chocolate in every bag I own.|Có, túi nào của tôi cũng có ít sô-cô-la.
What is your favorite dessert?|Món tráng miệng bạn thích nhất là gì?|I like coconut jelly because it isn't too sweet.|Tôi thích rau câu dừa vì không quá ngọt.
Are you trying to eat less sugar?|Bạn có đang ăn bớt đường không?|I'm trying. I don't put any sugar in my coffee now.|Tôi đang cố. Giờ cà phê tôi không cho đường nữa.
When is it hardest?|Lúc nào khó nhất?|At three in the afternoon, when someone opens some cookies.|Ba giờ chiều, lúc có người mở gói bánh quy.
Would you like a piece of cake?|Bạn ăn một miếng bánh không?|Just a small one, please. Okay, maybe a medium one.|Cho tôi miếng nhỏ thôi. À, miếng vừa vậy.
=have a sweet tooth:hảo ngọt|coconut:dừa|jelly:thạch, rau câu|cookie:bánh quy|a piece of:một miếng|medium:cỡ vừa
#Ăn cay|Spicy food
>Let's talk about spicy food. How much chili can you eat?|Mình nói về món cay nhé. Bạn ăn được bao nhiêu ớt?|I can eat a little, but then I need some rice.|Tôi ăn được chút ít, rồi phải ăn cơm ngay.
Can you eat spicy food?|Bạn ăn cay được không?|I can eat some chili, but I cry a little.|Tôi ăn được ít ớt, nhưng hơi chảy nước mắt.
Who eats the spiciest food in your family?|Nhà bạn ai ăn cay nhất?|My aunt puts fresh chili on everything, even mango.|Cô tôi món gì cũng cho ớt tươi, kể cả xoài.
What do you do when it's too hot?|Cay quá thì bạn làm gì?|I eat plain rice. Water only makes it worse.|Tôi ăn cơm trắng. Uống nước chỉ cay hơn.
Why do people enjoy the pain?|Sao người ta lại thích bị cay?|It wakes you up, and then everything tastes better.|Nó làm mình tỉnh, rồi ăn gì cũng thấy ngon.
Do you want any chili in your soup?|Canh của bạn có cho ớt không?|Just one slice, please. I have a meeting later.|Cho một lát thôi. Lát nữa tôi còn họp.
=spicy:cay|cry:khóc|plain rice:cơm trắng|pain:cơn đau|wake someone up:làm ai tỉnh|slice:một lát
#Ăn chay và dị ứng|Food I can't eat
>I'm cooking for you tomorrow. Is there anything you can't eat?|Mai tôi nấu cho bạn ăn. Có gì bạn không ăn được không?|I can't eat shrimp, but everything else is fine.|Tôi không ăn được tôm, còn lại đều được.
Is there anything you can't eat?|Có gì bạn không ăn được không?|I'm allergic to shrimp, so please don't use any.|Tôi dị ứng tôm, nên làm ơn đừng cho tôm.
What happens if you eat some?|Lỡ ăn phải thì sao?|My face gets red, and I can't stop scratching.|Mặt tôi đỏ lên và gãi không ngừng.
Do you ever eat vegetarian food?|Bạn có khi nào ăn chay không?|I don't eat any meat on two days a month.|Mỗi tháng tôi có hai ngày không ăn thịt.
Is it hard to find vegetarian food here?|Ở đây tìm đồ chay có khó không?|No, there are plenty of good places near temples.|Không, gần chùa có nhiều quán ngon lắm.
What should I cook for you?|Tôi nên nấu gì cho bạn?|I'd like some mushrooms and tofu. Thank you for asking!|Tôi thích nấm và đậu phụ. Cảm ơn bạn đã hỏi!
=allergic to:dị ứng với|shrimp:tôm|scratch:gãi|vegetarian:ăn chay|plenty of:nhiều, dồi dào|mushroom:nấm
@Ở quán ăn|At a restaurant|quan-an
#Đặt bàn|Booking a table
>Hello, this is the Garden Restaurant. How can I help you?|Xin chào, nhà hàng Garden đây ạ. Tôi giúp gì được cho bạn?|I'd like to book a table for four, please.|Tôi muốn đặt bàn bốn người.
Good evening! How can I help you?|Chào buổi tối! Tôi giúp gì được ạ?|Hi, I'd like to book a table for tonight.|Chào bạn, tôi muốn đặt bàn tối nay.
For how many people?|Cho mấy người ạ?|There are six of us, and one is a baby.|Chúng tôi có sáu người, trong đó có một em bé.
What time would you like?|Quý khách muốn mấy giờ?|Do you have anything around seven o'clock?|Khoảng bảy giờ còn bàn không bạn?
We have a table outside. Is that all right?|Chúng tôi còn bàn ngoài trời. Được không ạ?|That's lovely. Could we have a high chair, too?|Tuyệt quá. Cho chúng tôi mượn thêm ghế em bé nhé?
Can I have your name, please?|Cho tôi xin tên quý khách?|It's Linh. I can spell it for you if you like.|Tôi tên Linh. Nếu cần tôi đánh vần cho bạn.
=book a table:đặt bàn|high chair:ghế cho em bé|around seven:khoảng bảy giờ|lovely:tuyệt, đáng yêu|outdoor:ngoài trời|reservation:việc đặt chỗ
#Gọi món|Ordering food
>Good evening, and welcome! Are you ready to order?|Chào buổi tối! Quý khách đã muốn gọi món chưa ạ?|Yes. I'd like some spring rolls, please.|Rồi. Cho tôi ít chả giò nhé.
Are you ready to order?|Quý khách gọi món chưa ạ?|Could we have two more minutes, please?|Cho chúng tôi thêm hai phút nhé?
Of course. Now, what can I get you?|Vâng. Giờ quý khách dùng gì ạ?|I'd like the grilled fish with some rice.|Cho tôi cá nướng với ít cơm.
Would you like a starter?|Quý khách có dùng món khai vị không?|Yes, could I have some spring rolls to share?|Có, cho tôi ít chả giò ăn chung.
Anything else?|Còn gì nữa không ạ?|A small salad without any onions, please.|Một đĩa xà lách nhỏ, không cho hành nhé.
Is that everything?|Vậy đủ chưa ạ?|That's everything for now. We're very hungry!|Tạm thế đã. Chúng tôi đói lắm rồi!
=ready to order:sẵn sàng gọi món|starter:món khai vị|spring roll:chả giò, nem|salad:rau trộn|for now:tạm thời|menu:thực đơn
#Hỏi về món ăn|Asking about the food
>Welcome! Here is our menu. Do you have any questions?|Mời quý khách! Đây là thực đơn. Quý khách có hỏi gì không?|Yes, what's in this soup?|Có, canh này có gì vậy?
Do you have any questions about the menu?|Quý khách có hỏi gì về thực đơn không?|Yes, what's in this soup? I don't know this word.|Có, canh này có gì? Tôi không biết chữ này.
It's pumpkin with cream.|Là bí đỏ nấu kem ạ.|Is it made with milk? My daughter can't have any.|Có sữa không bạn? Con gái tôi không dùng sữa được.
Yes, it is. I'm sorry.|Dạ có. Xin lỗi quý khách.|That's okay. Which dishes don't have any milk?|Không sao. Món nào không có sữa?
The noodles and the roast chicken.|Mì và gà quay ạ.|How big is the chicken? Is it enough for two?|Con gà to cỡ nào? Đủ hai người ăn không?
It's enough for two hungry people.|Đủ cho hai người đang đói ạ.|Perfect. We'll have that, and you choose the vegetables.|Tuyệt. Cho chúng tôi món đó, còn rau thì bạn chọn giúp.
=pumpkin:bí đỏ|cream:kem tươi|roast chicken:gà quay|enough for two:đủ hai người|choose:chọn|question:câu hỏi
#Gọi đồ uống|Ordering a drink
>Hi there! What can I get for you today?|Chào bạn! Hôm nay bạn dùng gì?|Could I have a small iced tea, please?|Cho tôi một trà đá cỡ nhỏ nhé?
Hi there! What can I get for you?|Chào bạn! Bạn dùng gì?|Could I have a large iced coffee, please?|Cho tôi một cà phê đá cỡ lớn nhé?
Do you want milk in that?|Bạn có cho sữa không?|Some milk, please, but no sugar at all.|Cho ít sữa, nhưng đừng cho đường.
For here or to go?|Uống ở đây hay mang đi?|To go, please. I'm running for the bus.|Mang đi nhé. Tôi đang phải chạy ra xe buýt.
Would you like anything to eat?|Bạn có ăn thêm gì không?|Are there any muffins left? I'd like a banana one.|Còn bánh muffin không? Cho tôi cái vị chuối.
That's four dollars and fifty cents.|Của bạn bốn đô năm mươi xu.|Here's five dollars. Please keep the change.|Đây năm đô. Bạn cứ giữ tiền thừa.
=for here:dùng tại chỗ|to go:mang đi|large:cỡ lớn|muffin:bánh nướng nhỏ|cent:xu|keep the change:giữ lại tiền thừa
#Món ra sai|The wrong order
>Here is your beef soup. Enjoy your meal!|Canh bò của quý khách đây ạ. Chúc ngon miệng!|I'm sorry, but I ordered the chicken.|Xin lỗi, nhưng tôi gọi món gà.
Is everything all right with your meal?|Món ăn ổn không ạ?|I'm sorry, but I didn't order this.|Xin lỗi, nhưng tôi không gọi món này.
Oh no, what did you order?|Ôi, quý khách gọi món gì ạ?|I ordered the chicken noodles, and this looks like beef.|Tôi gọi mì gà, mà cái này trông như bò.
I'm so sorry. I'll change it now.|Tôi xin lỗi. Tôi đổi ngay ạ.|Thank you. How long will it take?|Cảm ơn bạn. Mất bao lâu vậy?
About ten minutes. Would you like a free drink?|Khoảng mười phút. Quý khách dùng đồ uống miễn phí nhé?|That's very kind. I'd like some lemon tea, please.|Tốt bụng quá. Cho tôi ít trà chanh nhé.
Here you are. Is everything okay now?|Đây ạ. Giờ ổn rồi chứ ạ?|It's great. Don't worry, everyone makes mistakes.|Tuyệt rồi. Đừng lo, ai mà chẳng nhầm.
=meal:bữa ăn|wrong order:món bị nhầm|free:miễn phí; rảnh|lemon:chanh vàng|mistake:lỗi, sai sót|here you are:của bạn đây
#Tính tiền|Paying the bill
>Would you like anything else, or are you finished?|Quý khách dùng gì thêm không, hay xong rồi ạ?|We're finished, thank you. Could we have the bill?|Chúng tôi xong rồi, cảm ơn. Cho tính tiền nhé?
Did you enjoy your dinner?|Quý khách ăn ngon miệng không ạ?|It was delicious. Could we have the bill, please?|Ngon lắm. Cho chúng tôi tính tiền nhé?
Here it is. Take your time.|Đây ạ. Quý khách cứ thong thả.|Excuse me, I think there's a small mistake here.|Xin lỗi, hình như có chỗ nhầm ở đây.
Let me check. What is it?|Để tôi xem. Chỗ nào ạ?|We had two juices, but it says four.|Chúng tôi uống hai nước ép, mà ở đây ghi bốn.
You're right. I'll fix it. Cash or card?|Quý khách nói đúng. Tôi sửa lại. Tiền mặt hay thẻ ạ?|Card, please. Is the service included?|Bằng thẻ nhé. Có gồm phí phục vụ chưa?
Yes, it is. Would you like a receipt?|Dạ rồi. Quý khách lấy hóa đơn không?|No, thanks. The food was worth every cent.|Thôi, cảm ơn. Món ăn đáng từng đồng.
=bill:hóa đơn|cash:tiền mặt|service:phục vụ|receipt:biên lai|included:đã bao gồm|worth it:đáng giá
#Chia tiền|Splitting the bill
>That was a great dinner! So, how should we pay?|Bữa tối tuyệt quá! Thế mình trả tiền thế nào?|Let's split it. How much is it each?|Chia nhau đi. Mỗi người bao nhiêu?
Who's paying tonight?|Tối nay ai trả đây?|Let's split it. There are four of us.|Chia nhau đi. Mình có bốn người.
I only had a salad. Is that fair?|Tôi chỉ ăn rau trộn. Vậy có công bằng không?|Good point. You pay less, and we'll share the rest.|Đúng đấy. Bạn trả ít hơn, phần còn lại tụi tôi chia.
I don't have any cash. Is that okay?|Tôi không có tiền mặt. Có sao không?|No problem. Just send me some money by phone.|Không sao. Cứ chuyển cho tôi qua điện thoại.
How much do I owe you?|Tôi nợ bạn bao nhiêu?|You owe me ninety thousand and one coffee.|Bạn nợ tôi chín mươi nghìn và một ly cà phê.
Can I pay next time?|Để lần sau tôi trả nhé?|Sure, but I remember everything. I really do!|Được, nhưng tôi nhớ hết đấy. Nhớ thật!
=split the bill:chia tiền|fair:công bằng|good point:nói đúng đấy|the rest:phần còn lại|owe:nợ|send money:chuyển tiền
#Đặt đồ ăn về nhà|Ordering in
>I'm too tired to cook tonight. Should we order in?|Tối nay tôi mệt không nấu nổi. Mình đặt đồ về nhé?|Good idea. I feel like having some noodles.|Hay đấy. Tôi đang thèm mì.
Do you want to cook or order in?|Bạn muốn nấu hay đặt đồ về?|Let's order in. There isn't any food in the fridge.|Đặt đi. Tủ lạnh không còn gì cả.
What do you feel like eating?|Bạn thèm ăn gì?|I feel like having some hot noodles tonight.|Tối nay tôi thèm mì nóng.
How long is the delivery?|Giao mất bao lâu?|The app says thirty minutes, so maybe forty-five.|Ứng dụng ghi ba mươi phút, vậy chắc bốn lăm phút.
The driver is calling. Can you answer?|Tài xế gọi kìa. Bạn nghe máy được không?|Hello! Yes, it's the blue door next to the bakery.|A lô! Vâng, cửa xanh cạnh tiệm bánh nhé.
Is everything in the bag?|Trong túi đủ chưa?|The noodles are here, but there aren't any chopsticks.|Có mì rồi, nhưng không có đũa.
=order in:đặt đồ ăn về|feel like:thèm, muốn|delivery:việc giao hàng|driver:tài xế|bakery:tiệm bánh|chopsticks:đũa
#Khen món ăn|Saying the food is good
>I made this soup for you. Please tell me what you think.|Tôi nấu canh này cho bạn. Nói tôi nghe bạn thấy sao nhé.|It's delicious! Could I have some more?|Ngon lắm! Cho tôi thêm chút nữa nhé?
Please try some of my soup.|Mời bạn thử canh tôi nấu.|Wow, this is so good! What's in it?|Ôi, ngon quá! Trong này có gì vậy?
Just carrots, ginger, and a secret.|Chỉ cà rốt, gừng và một bí mật.|I can taste the ginger, but not the secret.|Tôi nhận ra gừng, còn bí mật thì chịu.
Would you like some more?|Bạn dùng thêm nhé?|Yes, please, but only half a bowl this time.|Vâng, nhưng lần này nửa tô thôi.
Are you just being nice?|Bạn nói cho lịch sự thôi phải không?|No, I mean it. Could you give me the recipe?|Không, tôi nói thật. Cho tôi xin công thức nhé?
I'll write it down for you.|Để tôi viết ra cho bạn.|Thank you for dinner. I'm full and very happy.|Cảm ơn bạn về bữa tối. Tôi no và rất vui.
=carrot:cà rốt|ginger:gừng|recipe:công thức nấu|I mean it:tôi nói thật đấy|this time:lần này|be nice:tỏ ra lịch sự, tử tế
#Giới thiệu món Việt|Showing a visitor Vietnamese food
>Hi! This is my first day in Vietnam, and I'm hungry. What should I eat?|Chào bạn! Hôm nay là ngày đầu tôi ở Việt Nam, và tôi đói. Tôi nên ăn gì?|You should try some fresh rolls first.|Bạn nên thử gỏi cuốn trước.
I'm hungry. What should I eat in Vietnam?|Tôi đói rồi. Ở Việt Nam nên ăn gì?|Start with fresh rolls. They're light and not spicy.|Bắt đầu bằng gỏi cuốn. Nhẹ bụng mà không cay.
How do I eat them?|Ăn thế nào?|Pick one up and dip it in the peanut sauce.|Cầm lên rồi chấm vào sốt đậu phộng.
What is that brown sauce?|Nước chấm màu nâu kia là gì?|That's fish sauce. It smells strong, but it tastes wonderful.|Đó là nước mắm. Mùi mạnh, nhưng vị tuyệt lắm.
Is there anything I should be careful with?|Có gì tôi nên cẩn thận không?|Those tiny red chilies. Please don't eat a whole one.|Mấy quả ớt đỏ bé xíu kia. Đừng ăn cả quả.
What do we say before we eat?|Trước khi ăn mình nói gì?|We invite everyone first. Then the race begins!|Chúng tôi mời mọi người trước. Rồi cuộc đua bắt đầu!
=dip:chấm|peanut:đậu phộng|fish sauce:nước mắm|wonderful:tuyệt vời|be careful with:cẩn thận với|pick up:cầm lên
@Nấu ăn và nông sản|Cooking and farming|nau-an
#Đi chợ|At the market
>Good morning! Fresh fish, fresh vegetables! What would you like today?|Chào buổi sáng! Cá tươi, rau tươi đây! Hôm nay bạn mua gì?|I'd like some tomatoes and a big fish.|Cho tôi ít cà chua và một con cá to.
How much are these tomatoes?|Cà chua này bao nhiêu?|They're twenty thousand a kilo, picked this morning.|Hai mươi nghìn một cân, mới hái sáng nay.
Do you have any cheaper ones?|Có loại nào rẻ hơn không?|I have some small ones. They're sweeter, too.|Có loại nhỏ. Lại còn ngọt hơn.
Can I have half a kilo?|Cho tôi nửa cân nhé?|Sure. Would you like some free herbs with that?|Được. Lấy thêm ít rau thơm không, tôi tặng?
Thank you! Is the fish fresh?|Cảm ơn! Cá có tươi không?|Fresh? It tried to jump out a minute ago!|Tươi á? Nó vừa định nhảy ra xong!
Then I'll take two.|Vậy cho tôi hai con.|Two fish it is. Come back tomorrow, my friend.|Hai con nhé. Mai lại ghé nha bạn.
=kilo:cân, ki-lô|tomato:cà chua|fresh:tươi|jump:nhảy|seller:người bán|basket:cái giỏ
#Nấu một món đơn giản|Cooking something simple
>I can't cook at all. Can you teach me something easy?|Tôi không biết nấu gì hết. Dạy tôi món gì dễ đi?|Sure. First, we need three eggs and some oil.|Được. Đầu tiên mình cần ba quả trứng và ít dầu.
What are we making?|Mình nấu món gì?|We're making fried eggs with tomatoes. It's very easy.|Trứng rán cà chua. Dễ lắm.
What do I do first?|Đầu tiên tôi làm gì?|First, cut the tomatoes and beat three eggs.|Đầu tiên, cắt cà chua và đánh ba quả trứng.
Then what?|Rồi sao nữa?|Heat some oil and cook the tomatoes for two minutes.|Đun nóng ít dầu rồi xào cà chua hai phút.
When do I add the eggs?|Khi nào cho trứng vào?|Add them when the tomatoes are soft, and stir slowly.|Cho vào khi cà chua mềm, rồi đảo chậm tay.
Do I need any salt?|Có cần muối không?|Just a pinch of salt. Turn off the heat. Done!|Một nhúm muối thôi. Tắt bếp. Xong!
=cut:cắt|beat the eggs:đánh trứng|heat:đun nóng; hơi nóng|add:cho thêm|stir:khuấy, đảo|a pinch of salt:một nhúm muối
#Món tủ của tôi|My special dish
>Everyone has one special dish. What is yours?|Ai cũng có một món tủ. Món của bạn là gì?|My special dish is caramel pork with eggs.|Món tủ của tôi là thịt kho trứng.
What do you cook for guests?|Nhà có khách bạn nấu gì?|I always make my caramel pork with eggs.|Tôi luôn làm món thịt kho trứng.
How long does it cook?|Kho trong bao lâu?|It takes two hours, but the pot does the work.|Mất hai tiếng, nhưng việc là của cái nồi.
What is your trick?|Bí quyết của bạn là gì?|I use coconut water, and I don't rush it.|Tôi dùng nước dừa và không vội.
What do people say?|Mọi người nói sao?|They stop talking. That's the best thing they can say.|Họ ngừng nói. Đó là lời khen hay nhất.
Can you teach me one day?|Hôm nào dạy tôi nhé?|Come on Saturday and bring some eggs. I'm serious.|Thứ Bảy qua đi, mang theo ít trứng. Tôi nói thật đấy.
=guest:khách mời|caramel:đường thắng|pot:cái nồi|trick:mẹo, bí quyết|rush:làm vội|special dish:món tủ
#Nấu hỏng|A cooking disaster
>I burned my lunch today. Has that ever happened to you?|Hôm nay tôi nấu cháy bữa trưa. Bạn bị vậy bao giờ chưa?|Yes! I burned a pot of rice last week.|Rồi! Tuần trước tôi nấu cháy nồi cơm.
Have you ever burned dinner?|Bạn từng nấu cháy bữa tối chưa?|Yes, I burned a whole pot of rice last week.|Rồi, tuần trước tôi nấu cháy cả nồi cơm.
How did that happen?|Sao lại thế?|I went to answer the phone and forgot about it.|Tôi đi nghe điện thoại rồi quên mất.
What did you do then?|Rồi bạn làm gì?|I opened the windows and waved a towel around.|Tôi mở cửa sổ rồi vẫy khăn loạn lên.
What did you eat that night?|Tối đó bạn ăn gì?|We had some instant noodles, and nobody was angry.|Cả nhà ăn mì gói, không ai giận cả.
Did you learn anything?|Bạn rút ra được gì?|Never trust a quiet kitchen. Do you have a story like this?|Đừng bao giờ tin căn bếp im ắng. Bạn có chuyện nào như vậy không?
=burn:làm cháy|whole:cả, nguyên|instant noodles:mì gói|disaster:thảm họa|smoke:khói|forget about:quên mất
#Gia vị|Spices and flavors
>I'm in your kitchen now. What do I smell?|Tôi đang ở trong bếp nhà bạn. Tôi ngửi thấy mùi gì đây?|You smell some garlic and fried onions.|Bạn ngửi thấy tỏi và hành phi.
What is always on your kitchen shelf?|Trên kệ bếp nhà bạn luôn có gì?|There's always some fish sauce, garlic, and black pepper.|Lúc nào cũng có nước mắm, tỏi và tiêu đen.
What can't you cook without?|Thiếu gì thì bạn không nấu được?|I can't cook without garlic. It goes in everything.|Thiếu tỏi là tôi chịu. Món nào cũng cho.
Do you cook with a lot of salt?|Bạn nấu có mặn không?|My doctor says no, so I use more lemon.|Bác sĩ bảo đừng, nên tôi dùng chanh nhiều hơn.
What smell do you love in the kitchen?|Mùi nào trong bếp bạn mê nhất?|Fried onions. I'd like that smell in a bottle.|Hành phi. Tôi muốn đóng chai cái mùi đó.
What spice would you like to try?|Bạn muốn thử gia vị nào?|I'd like to try some real curry from India.|Tôi muốn thử cà ri thật của Ấn Độ.
=spice:gia vị|garlic:tỏi|pepper:tiêu|salty:mặn|curry:cà ri|flavor:hương vị
#Lãng phí đồ ăn|Wasting food
>Open your fridge for me. Is there anything old in there?|Mở tủ lạnh ra xem nào. Trong đó có gì cũ không?|There are some old carrots and half an onion.|Có mấy củ cà rốt cũ và nửa củ hành.
Do you throw away much food?|Bạn có bỏ đi nhiều đồ ăn không?|Less than before, but we still waste some bread.|Ít hơn trước, nhưng vẫn phí ít bánh mì.
Why does that happen?|Sao lại vậy?|I go shopping hungry, so I buy too many things.|Tôi đi chợ lúc đói nên mua quá nhiều.
What do you do with old vegetables?|Rau cũ bạn làm gì?|I put them all in one big soup on Friday.|Thứ Sáu tôi cho hết vào một nồi canh to.
What did your parents say about it?|Bố mẹ bạn từng nói gì về chuyện này?|They said every grain of rice has a story.|Bố mẹ nói hạt cơm nào cũng có câu chuyện.
What could restaurants do?|Nhà hàng có thể làm gì?|They could offer small plates and give us boxes.|Họ có thể bán suất nhỏ và cho khách hộp mang về.
=waste:lãng phí|go shopping:đi mua sắm|grain of rice:hạt gạo, hạt cơm|offer:mời, cung cấp|portion:suất ăn|trash can:thùng rác
#Đồ ăn sạch|Safe food
>Let's talk about safe food. How do you know if food is clean?|Mình nói về đồ ăn sạch nhé. Làm sao bạn biết đồ ăn có sạch không?|I buy it from people I know.|Tôi mua của người quen.
Where do you buy your vegetables?|Bạn mua rau ở đâu?|I buy them from a farmer I know by name.|Tôi mua của một bác nông dân quen.
Why don't you buy them at the supermarket?|Sao không mua ở siêu thị?|I do sometimes, but I like to ask some questions.|Cũng có lúc, nhưng tôi thích được hỏi han.
What do you ask?|Bạn hỏi gì?|I ask if they used any chemicals this month.|Tôi hỏi tháng này họ có dùng hóa chất không.
How do you wash them?|Bạn rửa rau thế nào?|I wash them three times under running water.|Tôi rửa ba lần dưới vòi nước chảy.
Is clean food more expensive?|Đồ sạch có đắt hơn không?|A little, but hospitals cost more. Do you agree?|Hơn chút, nhưng đi viện còn tốn hơn. Bạn đồng ý không?
=supermarket:siêu thị|farmer:nông dân|chemical:hóa chất|running water:nước chảy từ vòi|agree:đồng ý|hospital:bệnh viện
#Vườn rau nhỏ|A small vegetable garden
>You have a small garden at home. What would you like to grow in it?|Nhà bạn có một mảnh vườn nhỏ. Bạn muốn trồng gì?|I'd like to grow some lettuce and tomatoes.|Tôi muốn trồng ít xà lách và cà chua.
Are you growing any vegetables?|Bạn có đang trồng rau không?|I have some lettuce and beans on the roof.|Tôi có ít xà lách và đậu trên sân thượng.
Does it take a lot of time?|Có tốn nhiều thời gian không?|It takes ten minutes a day and some patience.|Mỗi ngày mười phút và một chút kiên nhẫn.
Do you get any insects?|Có bị sâu bọ không?|Yes, the snails eat better than my family.|Có, lũ ốc sên ăn còn ngon hơn nhà tôi.
What did you pick this week?|Tuần này bạn hái được gì?|I picked three cucumbers, and I took photos of them.|Tôi hái ba quả dưa chuột và chụp ảnh chúng.
Would you like to have a real farm?|Bạn có muốn có trang trại thật không?|No, thank you. I'd like to sleep past five.|Thôi, cảm ơn. Tôi muốn được ngủ quá năm giờ.
=lettuce:rau xà lách|bean:đậu|patience:sự kiên nhẫn|insect:côn trùng|snail:ốc sên|cucumber:dưa chuột
#Nông dân quê tôi|Farmers in my hometown
>Let's talk about farmers. What do people grow near your hometown?|Mình nói về nông dân nhé. Gần quê bạn người ta trồng gì?|They grow rice and some corn.|Họ trồng lúa và ít ngô.
What do farmers grow in your hometown?|Quê bạn nông dân trồng gì?|They grow rice, corn, and some dragon fruit.|Họ trồng lúa, ngô và ít thanh long.
Did your family farm?|Nhà bạn có làm nông không?|Yes, my uncle still has two fields and a buffalo.|Có, chú tôi vẫn còn hai thửa ruộng và một con trâu.
What is a hard year for them?|Thế nào là một năm khó khăn?|When there isn't any rain, there isn't any money.|Trời không mưa là không có tiền.
Do young people want to farm?|Người trẻ có muốn làm nông không?|Not many. Most of them leave for the city.|Không nhiều. Phần lớn lên thành phố.
What do you think of when you eat rice now?|Giờ ăn cơm bạn nghĩ tới gì?|I think of my uncle's hands, and I finish my bowl.|Tôi nghĩ tới đôi tay chú tôi, và ăn hết bát.
=corn:ngô|dragon fruit:thanh long|buffalo:con trâu|harvest:mùa gặt|young people:người trẻ|most of them:phần lớn trong số họ
#Đồ ăn xưa và nay|Food then and now
>Let's talk about food in the old days. What did your parents eat when they were small?|Mình nói về đồ ăn ngày xưa nhé. Hồi nhỏ bố mẹ bạn ăn gì?|They ate a lot of rice and not much meat.|Họ ăn nhiều cơm mà ít thịt.
How is food different now?|Đồ ăn giờ khác xưa thế nào?|We have more choices, but less time to eat.|Giờ nhiều lựa chọn hơn, nhưng ít thời gian ăn hơn.
What did your parents eat as children?|Hồi nhỏ bố mẹ bạn ăn gì?|They ate rice with salt, and some fish on good days.|Cơm với muối, ngày nào khá thì có ít cá.
What didn't they have?|Hồi đó không có gì?|They didn't have any fast food or cold drinks.|Không có đồ ăn nhanh hay nước lạnh.
What was better in the old days?|Ngày xưa có gì hơn?|Everyone ate slowly together, without any screens.|Cả nhà cùng ăn chậm rãi, không màn hình nào.
Which would you choose?|Bạn chọn thời nào?|I'd like today's food and yesterday's dinner table.|Tôi muốn đồ ăn bây giờ và bàn ăn ngày xưa.
=choice:lựa chọn|fast food:đồ ăn nhanh|in the old days:ngày xưa|salt:muối|grocery store:tiệm tạp hóa|hunger:cơn đói`,
5:`@Công việc|Work|cong-viec
#Việc tôi làm|What I do at work
>Let's talk about your work. What do you have to do first every morning?|Mình nói về công việc nhé. Sáng ra bạn phải làm gì đầu tiên?|I have to answer all my messages first.|Đầu tiên tôi phải trả lời hết tin nhắn.
What do you do for a living?|Bạn làm nghề gì?|I sell shoes online, and I answer messages all day.|Tôi bán giày trên mạng, cả ngày trả lời tin nhắn.
What do you have to do every day?|Mỗi ngày bạn phải làm gì?|I have to pack orders and take photos of new shoes.|Tôi phải đóng hàng và chụp ảnh giày mới.
What is the best part of your job?|Phần nào của công việc hay nhất?|I can work in my slippers, and nobody ever sees them.|Tôi được đi dép lê làm việc mà chẳng ai thấy.
And what is the hardest part?|Còn phần nào khó nhất?|Some people ask twenty questions and then buy nothing.|Có người hỏi hai mươi câu rồi không mua gì.
Are you happy with your job?|Bạn có vui với công việc không?|Yes, I'm learning something new almost every week.|Có, gần như tuần nào tôi cũng học được điều mới.
=for a living:để kiếm sống|slippers:dép lê|sell:bán|job:công việc|almost every week:gần như mỗi tuần|earn:kiếm (tiền)
#Công ty tôi|My company
>Tell me about the place where you work. What does your company do?|Kể tôi nghe về chỗ bạn làm đi. Công ty bạn làm gì?|We make school bags for young children.|Chúng tôi làm cặp cho trẻ nhỏ.
Where do you work?|Bạn làm ở đâu?|I work for a small company that makes school bags.|Tôi làm cho một công ty nhỏ sản xuất cặp học sinh.
How many people work there?|Ở đó có bao nhiêu người?|Around thirty people, and we all know each other's birthdays.|Chừng ba mươi người, ai cũng nhớ sinh nhật nhau.
What is the office like?|Văn phòng thế nào?|It's noisy but friendly, and somebody is always laughing.|Ồn nhưng thân thiện, lúc nào cũng có người cười.
Is the company growing?|Công ty có đang lớn lên không?|Yes, we're opening a second shop next to the station.|Có, chúng tôi đang mở cửa hàng thứ hai cạnh nhà ga.
Do you want to stay there?|Bạn có muốn gắn bó không?|I do. They pay on time, and they listen to us.|Có. Họ trả lương đúng hạn và biết lắng nghe.
=station:nhà ga|second:thứ hai|make bags:làm túi, cặp|grow bigger:lớn hơn lên|for a small company:cho một công ty nhỏ|staff:nhân viên
#Đồng nghiệp|My coworkers
>Let's talk about your coworkers. Who makes you laugh the most?|Mình nói về đồng nghiệp nhé. Ai làm bạn cười nhiều nhất?|Tuan does. He's always telling silly jokes.|Tuấn. Cậu ấy lúc nào cũng kể chuyện ngớ ngẩn.
Who do you sit next to at work?|Ở chỗ làm bạn ngồi cạnh ai?|I sit next to Tuan. He's always eating something.|Tôi ngồi cạnh Tuấn. Lúc nào cậu ấy cũng đang ăn gì đó.
Do you get along?|Hai người có hợp nhau không?|We get along well, but he plays music too loud.|Hợp chứ, nhưng cậu ấy mở nhạc to quá.
Do you have lunch together?|Các bạn có ăn trưa cùng nhau không?|Every day. We take turns choosing the place.|Ngày nào cũng ăn. Chúng tôi thay phiên chọn chỗ.
What do you do when you disagree?|Khi bất đồng thì bạn làm sao?|We talk about it over coffee, not over email.|Chúng tôi nói chuyện bên ly cà phê, không nói qua email.
Who helps you the most?|Ai giúp bạn nhiều nhất?|Tuan does. He's covering my shift right now, in fact.|Tuấn. Thật ra ngay lúc này cậu ấy đang làm thay ca cho tôi.
=get along:hợp nhau|take turns:thay phiên|disagree:bất đồng|shift:ca làm|cover for someone:làm thay ai|in fact:thật ra
#Sếp của tôi|My boss
>Let's talk about bosses. What makes a good boss?|Mình nói về sếp nhé. Thế nào là một người sếp tốt?|A good boss listens and says thank you.|Sếp tốt thì biết nghe và biết cảm ơn.
What kind of boss do you have?|Sếp bạn là người thế nào?|She's fair, but she doesn't like people being late.|Chị ấy công bằng, nhưng không thích ai đi trễ.
How does she talk to you?|Chị ấy nói chuyện với bạn thế nào?|She says what she needs, and then she trusts me.|Chị ấy nói điều chị cần, rồi tin tôi.
What do you do when you make a mistake?|Khi làm sai bạn làm gì?|I have to tell her first, before she finds out.|Tôi phải báo chị ấy trước khi chị tự phát hiện.
Can you say no to her?|Bạn có dám từ chối chị ấy không?|I can, but I need to have a good reason.|Được, nhưng tôi phải có lý do chính đáng.
Would you like to be a boss one day?|Bạn có muốn làm sếp một ngày nào đó không?|I'm not sure. She's working right now, and I'm at lunch!|Chưa chắc. Giờ chị ấy đang làm, còn tôi đang ăn trưa!
=find out:phát hiện ra|reason:lý do|say no to:từ chối|be late:đi trễ|manager:quản lý|respect:tôn trọng
#Dạo này bận gì|What I'm working on
>You look busy these days! What are you working on?|Dạo này trông bạn bận nhỉ! Bạn đang làm gì thế?|I'm working on a new website for our shop.|Tôi đang làm trang web mới cho cửa hàng.
What are you working on these days?|Dạo này bạn đang làm gì?|I'm working on a new website for our shop.|Tôi đang làm trang web mới cho cửa hàng.
Is it going well?|Có thuận lợi không?|It's going slowly because we're changing the design again.|Hơi chậm vì chúng tôi lại đang đổi thiết kế.
When do you have to finish?|Khi nào bạn phải xong?|We have to finish it by the end of May.|Chúng tôi phải xong trước cuối tháng Năm.
Are you doing it alone?|Bạn làm một mình à?|No, two friends are helping me with the pictures.|Không, hai người bạn đang giúp tôi phần hình ảnh.
Can you still sleep at night?|Tối vẫn ngủ được chứ?|I'm sleeping fine, but I'm dreaming about buttons.|Ngủ ngon, nhưng toàn mơ thấy mấy cái nút bấm.
=website:trang web|design:thiết kế|by the end of:trước cuối|go well:thuận lợi|button:nút bấm|project:dự án
#Nhờ đồng nghiệp giúp|Asking a coworker for help
>Hey, you look worried. Can I help you with something?|Này, trông bạn lo lắng. Tôi giúp gì được không?|Yes, please. I can't open this file.|Có, giúp tôi với. Tôi không mở được tệp này.
Hey, you look worried. What's wrong?|Này, trông bạn lo lắng. Có chuyện gì?|Could you help me for a minute? My screen is frozen.|Giúp tôi một phút được không? Màn hình tôi bị đơ.
Sure. What were you doing?|Được. Lúc nãy bạn làm gì?|I need to send this file before four o'clock.|Tôi cần gửi tệp này trước bốn giờ.
Did you save it?|Bạn lưu chưa?|I think so, but I can't open the folder.|Chắc rồi, nhưng tôi không mở được thư mục.
Try this. Is it working now?|Thử thế này. Giờ được chưa?|Yes, it's opening now! You're a real lifesaver.|Được rồi, đang mở! Bạn cứu tôi thật rồi.
No problem. Do you need anything else?|Có gì đâu. Cần gì nữa không?|No, but I have to buy you a coffee now.|Không, nhưng giờ tôi phải mời bạn cà phê rồi.
=file:tệp|folder:thư mục|frozen:bị đơ, đông cứng|You're a lifesaver:bạn cứu tôi rồi|send:gửi|save:lưu, cứu
#Đi họp|In a meeting
>Okay everyone, let's start. What do we need to talk about today?|Nào mọi người, mình bắt đầu. Hôm nay cần nói chuyện gì?|We need to talk about the new prices.|Mình cần nói về bảng giá mới.
Can everybody see my screen?|Mọi người thấy màn hình của tôi chưa?|Yes, we can see it. Please go ahead.|Thấy rồi. Mời bạn bắt đầu.
What do you think about this plan?|Bạn nghĩ sao về kế hoạch này?|I like it, but I'm worried about the time.|Tôi thích, nhưng tôi lo về thời gian.
How much time do we need?|Mình cần bao nhiêu thời gian?|I think we need two more weeks to do it well.|Tôi nghĩ cần thêm hai tuần để làm cho tốt.
Can I say something?|Cho tôi nói một chút được không?|Of course. Sorry, I was talking too much.|Tất nhiên. Xin lỗi, nãy giờ tôi nói nhiều quá.
So what do we have to do next?|Vậy tiếp theo mình phải làm gì?|I have to call the printer, and you check the prices.|Tôi phải gọi nhà in, còn bạn kiểm tra giá.
=go ahead:cứ làm đi, mời bạn|plan:kế hoạch|price:giá|worried about:lo về|next week:tuần sau|agenda:nội dung cuộc họp
#Gọi điện công việc|A work phone call
>Good afternoon, this is Blue Sky Travel. Who is calling, please?|Chào buổi chiều, công ty du lịch Blue Sky đây ạ. Ai gọi đấy ạ?|Hello, this is Nam. Can I speak to Mr. Brown?|A lô, tôi là Nam. Cho tôi gặp anh Brown được không?
Good morning, Blue Sky Travel.|Chào buổi sáng, công ty du lịch Blue Sky xin nghe.|Hello, this is Mai. Can I speak to Mr. Brown, please?|A lô, tôi là Mai. Cho tôi gặp anh Brown được không?
I'm afraid he's in a meeting.|Tôi e là anh ấy đang họp.|That's all right. Could I leave a message for him?|Không sao. Tôi nhắn lại cho anh ấy được không?
Of course. What is it about?|Được chứ. Về việc gì ạ?|I'm calling about the tour on the tenth of June.|Tôi gọi về chuyến đi ngày mười tháng Sáu.
Does he have your number?|Anh ấy có số của bạn chưa?|I think so, but let me give it to you again.|Chắc có rồi, nhưng để tôi đọc lại cho bạn.
Is there a good time to call you?|Gọi lại lúc nào thì tiện?|Any time after two. Thank you for your help.|Sau hai giờ lúc nào cũng được. Cảm ơn bạn.
=leave a message:để lại lời nhắn|speak to:nói chuyện với|tour:chuyến tham quan|any time:lúc nào cũng được|hold on:chờ máy|call back:gọi lại
#Viết email|Writing emails
>Let's talk about emails. How many did you write today?|Mình nói về email nhé. Hôm nay bạn viết bao nhiêu cái?|I wrote three, and I still have to write two more.|Tôi viết ba cái rồi, và còn phải viết hai cái nữa.
Do you write many emails?|Bạn có viết nhiều email không?|I write about ten a day, and most are short.|Mỗi ngày chừng mười cái, phần lớn đều ngắn.
Is it hard to write in English?|Viết bằng tiếng Anh có khó không?|I'm still slow, so I need to read them twice.|Tôi vẫn chậm nên phải đọc lại hai lần.
How do you start an email?|Bạn mở đầu email thế nào?|I say hi, say why I'm writing, and then stop.|Tôi chào, nói lý do viết, rồi dừng.
What was your worst email mistake?|Lỗi email tệ nhất của bạn là gì?|I sent a love letter to my whole team by accident.|Tôi lỡ gửi thư tình cho cả nhóm.
What did they say?|Mọi người nói sao?|They said my spelling is getting better. How embarrassing!|Họ bảo tôi viết ít sai chính tả hơn rồi. Ngượng ghê!
=spelling:chính tả|by accident:do lỡ tay|embarrassing:ngượng, xấu hổ|get better:tốt lên|attach:đính kèm|reply:trả lời
#Xin nghỉ|Asking for time off
>Hi, come in! You wanted to talk to me?|Chào bạn, vào đi! Bạn muốn gặp tôi à?|Yes. Could I take next Friday off, please?|Vâng. Cho tôi xin nghỉ thứ Sáu tuần tới được không ạ?
Hi! Come in. What can I do for you?|Chào bạn! Vào đi. Có việc gì thế?|Hi, could I take Friday off, please?|Chào chị, cho tôi xin nghỉ thứ Sáu được không?
Is everything okay?|Mọi chuyện ổn chứ?|Yes, but my sister is getting married in Hue.|Ổn ạ, nhưng em gái tôi sắp cưới ở Huế.
That's great news! Who will do your work?|Tin vui quá! Ai làm việc của bạn?|I'm finishing the report today, and Tuan can answer calls.|Hôm nay tôi làm xong báo cáo, còn Tuấn sẽ nghe điện thoại.
When will you be back?|Bao giờ bạn quay lại?|I'll be back on Monday morning at eight.|Tám giờ sáng thứ Hai tôi có mặt.
All right. Have fun, and send us a photo!|Được rồi. Đi vui nhé, gửi ảnh cho mọi người!|Thank you so much. I'll bring some cake back, too.|Cảm ơn chị nhiều. Tôi sẽ mang ít bánh về nữa.
=time off:thời gian nghỉ|report:báo cáo|great news:tin vui|be back:quay lại|sick day:ngày nghỉ ốm|have fun:chơi vui nhé
#Phỏng vấn xin việc|A job interview
>Good morning, and thank you for coming. Please tell me about yourself.|Chào bạn, cảm ơn bạn đã tới. Bạn giới thiệu về mình nhé.|Good morning. I'm Mai, and I'm a careful person.|Chào anh chị. Tôi là Mai, tôi là người cẩn thận.
Please tell me about yourself.|Bạn giới thiệu về mình đi.|I'm a careful person, and I'm good with numbers.|Tôi cẩn thận và giỏi con số.
Why do you want this job?|Sao bạn muốn công việc này?|I want to use my English and learn from your team.|Tôi muốn dùng tiếng Anh và học hỏi nhóm của các bạn.
Where are you working at the moment?|Hiện giờ bạn làm ở đâu?|I'm working in a bank, but I need a change.|Tôi đang làm ở ngân hàng, nhưng tôi cần thay đổi.
What is your weak point?|Điểm yếu của bạn là gì?|I sometimes work too slowly because I check everything twice.|Đôi khi tôi làm chậm vì cái gì cũng xem lại hai lần.
Do you have any questions for us?|Bạn có câu hỏi nào cho chúng tôi không?|Yes. What does a normal day look like here?|Có. Một ngày bình thường ở đây thế nào ạ?
=interview:phỏng vấn|careful:cẩn thận|good with numbers:giỏi con số|bank:ngân hàng|weak point:điểm yếu|experience:kinh nghiệm
@Học hành|Learning|hoc-hanh
#Trường cũ của tôi|My old school
>Let's go back to your first school. What can you see there?|Mình quay lại ngôi trường đầu tiên của bạn nhé. Bạn thấy gì ở đó?|I can see a big tree and a yellow wall.|Tôi thấy một cái cây to và bức tường vàng.
Where did you go to school?|Hồi trước bạn học ở đâu?|I went to a small school behind the market.|Tôi học ở một ngôi trường nhỏ sau chợ.
What do you remember about it?|Bạn nhớ gì về nó?|I remember the drum, the big tree, and the hot roof.|Tôi nhớ tiếng trống, cái cây to và mái nhà nóng hầm hập.
Were you a good student?|Bạn có học giỏi không?|I was good at drawing, but math scared me.|Tôi vẽ giỏi, nhưng sợ môn toán.
Is the school still there?|Trường còn đó không?|Yes, and my son is studying in my old classroom.|Còn, và con trai tôi đang học đúng lớp cũ của tôi.
How does that make you feel?|Bạn thấy thế nào?|Old and proud at the same time, to be honest.|Thật lòng là vừa thấy già vừa thấy tự hào.
=drum:cái trống|behind:phía sau|classroom:lớp học|math:môn toán|at the same time:cùng lúc|to be honest:thật lòng mà nói
#Môn tôi thích|My favorite subject
>Let's talk about school subjects. Which one did you wait for all week?|Mình nói về các môn học nhé. Cả tuần bạn chỉ mong tới môn nào?|I waited for history because the stories were great.|Tôi mong giờ sử vì chuyện rất hay.
What was your favorite subject at school?|Hồi đi học bạn thích môn nào nhất?|My favorite was history because our teacher told great stories.|Tôi thích môn sử nhất vì thầy kể chuyện rất hay.
Which subject did you hate?|Môn nào bạn ghét?|I hated chemistry. I'm still scared of small bottles.|Tôi ghét môn hóa. Tới giờ vẫn sợ mấy cái lọ nhỏ.
Do you use what you learned?|Bạn có dùng những gì đã học không?|I use math every day when I'm shopping.|Ngày nào đi mua đồ tôi cũng dùng toán.
What do schools need to teach now?|Giờ trường học cần dạy gì?|They need to teach cooking, money, and how to listen.|Cần dạy nấu ăn, tiền bạc và cách lắng nghe.
If you could take one class today, what would it be?|Nếu hôm nay được học một lớp, bạn chọn gì?|Music, for sure. I'm always tapping on my desk.|Chắc chắn là nhạc. Tôi cứ gõ nhịp lên bàn suốt.
=subject:môn học|history:lịch sử|chemistry:môn hóa|for sure:chắc chắn|tap:gõ nhẹ|science class:giờ khoa học
#Thầy cô|A teacher I remember
>Let's talk about teachers. Who was the best teacher you ever had?|Mình nói về thầy cô nhé. Ai là người dạy hay nhất bạn từng học?|My best teacher was a quiet man who loved math.|Thầy hay nhất của tôi là một người ít nói, mê toán.
Is there a teacher you still remember?|Có thầy cô nào bạn vẫn nhớ không?|Yes, Mrs. Hoa. She wore the same green sweater every winter.|Có, cô Hoa. Mùa đông nào cô cũng mặc cái áo len xanh ấy.
What was special about her?|Cô có gì đặc biệt?|She never shouted, but we always stopped talking.|Cô không bao giờ quát, vậy mà cả lớp luôn im.
What did she say to you?|Cô từng nói gì với bạn?|She said, you can be slow, but you can't give up.|Cô nói, em chậm cũng được, nhưng không được bỏ cuộc.
Do you still use that advice?|Bạn còn dùng lời khuyên ấy không?|I'm using it right now, with my English.|Tôi đang dùng ngay lúc này, với tiếng Anh.
What would you like to tell her?|Bạn muốn nói gì với cô?|I'd like to say thank you, in English this time.|Tôi muốn nói cảm ơn, lần này bằng tiếng Anh.
=shout:quát, hét|sweater:áo len|give up:bỏ cuộc|advice:lời khuyên|remember:nhớ|encourage:khích lệ
#Thi cử|Exams
>Let's talk about exams. How do you feel the night before a big test?|Mình nói về thi cử nhé. Đêm trước hôm thi quan trọng bạn thấy thế nào?|I feel nervous, and I can't sleep.|Tôi hồi hộp và không ngủ được.
Do you get nervous before exams?|Trước khi thi bạn có hồi hộp không?|Yes, my hands get cold, and I forget my own name.|Có, tay tôi lạnh ngắt và quên cả tên mình.
How do you prepare?|Bạn chuẩn bị thế nào?|I study a little every day and sleep well before the test.|Mỗi ngày học một ít và ngủ đủ trước hôm thi.
Do you study with music on?|Bạn học có mở nhạc không?|No, I can't. I need to have complete silence.|Không, tôi chịu. Tôi cần im lặng hoàn toàn.
Did you ever fail an exam?|Bạn từng thi rớt chưa?|I failed my driving test twice because of one tree.|Tôi rớt thi lái xe hai lần vì một cái cây.
What did you do after that?|Sau đó bạn làm gì?|I tried again, and now I say hello to that tree.|Tôi thi lại, và giờ đi qua là tôi chào cái cây đó.
=exam:kỳ thi|nervous:hồi hộp|prepare:chuẩn bị|fail:trượt, thất bại|silence:sự im lặng|pass a test:thi đậu
#Học trên mạng|Learning online
>Let's talk about online classes. What are you learning right now?|Mình nói về học trên mạng nhé. Bạn đang học gì?|I'm learning about photography from a free course.|Tôi đang học chụp ảnh từ một khóa miễn phí.
Are you taking any online classes?|Bạn có đang học lớp nào trên mạng không?|Yes, I'm taking a free course about photography.|Có, tôi đang học một khóa miễn phí về chụp ảnh.
Is it better than a real classroom?|Có tốt hơn lớp thật không?|It's cheaper, but nobody can see me falling asleep.|Rẻ hơn, nhưng ngủ gật cũng chẳng ai thấy.
How do you stay focused?|Làm sao để tập trung?|I have to put my phone in another room.|Tôi phải cất điện thoại sang phòng khác.
What do you do when you don't understand?|Không hiểu thì bạn làm gì?|I can stop the video and play it again.|Tôi dừng video rồi xem lại được.
Will you finish the course?|Bạn có học hết khóa không?|I hope so. I'm watching lesson six of twenty.|Mong là vậy. Tôi đang xem bài sáu trên hai mươi.
=course:khóa học|stay focused:giữ tập trung|another room:phòng khác|understand:hiểu|lesson:bài học|certificate:chứng chỉ
#Học một kỹ năng mới|Learning a new skill
>Let's talk about new skills. What would you like to be able to do?|Mình nói về kỹ năng mới nhé. Bạn muốn làm được việc gì?|I'd like to be able to cut hair.|Tôi muốn biết cắt tóc.
What new skill are you learning?|Bạn đang học kỹ năng gì mới?|I'm learning to cut hair, and my brother is my model.|Tôi đang học cắt tóc, và em trai là người mẫu của tôi.
How is he feeling about it?|Cậu ấy thấy sao?|He's wearing a hat this week, so not great.|Tuần này cậu ấy đội mũ, nên chắc không ổn lắm.
Why did you choose that skill?|Sao bạn chọn kỹ năng đó?|I can do it at home and save money.|Tôi làm ở nhà được mà lại tiết kiệm.
What do you find difficult?|Bạn thấy chỗ nào khó?|I have to keep both sides the same length.|Phải giữ cho hai bên dài bằng nhau.
How long does it take to get good?|Mất bao lâu thì giỏi?|My teacher says a hundred heads. Do you want to be next?|Thầy tôi bảo cắt đủ trăm cái đầu. Bạn muốn làm người tiếp theo không?
=skill:kỹ năng|cut hair:cắt tóc|model:người mẫu|both sides:cả hai bên|length:chiều dài|difficult:khó
#Cách tôi học tiếng Anh|How I learn English
>Your English is getting better! What are you doing every day?|Tiếng Anh của bạn khá lên đấy! Mỗi ngày bạn làm gì?|I'm listening to short films and copying the sentences.|Tôi nghe phim ngắn rồi nói theo từng câu.
Why are you learning English?|Sao bạn học tiếng Anh?|I want to talk to people without looking at my phone.|Tôi muốn nói chuyện với người ta mà không phải nhìn điện thoại.
How do you practice speaking?|Bạn luyện nói thế nào?|I listen to one short film and copy every sentence.|Tôi nghe một đoạn phim ngắn rồi nói theo từng câu.
How many minutes do you do a day?|Mỗi ngày bạn học bao nhiêu phút?|About forty-five, but I never skip two days in a row.|Chừng bốn mươi lăm, nhưng không bao giờ nghỉ hai ngày liền.
What is getting easier?|Cái gì đang dễ hơn?|I'm starting to hear the small words between the big ones.|Tôi bắt đầu nghe ra mấy từ nhỏ giữa những từ lớn.
What do you still need to work on?|Bạn còn cần luyện gì?|I need to answer faster. Ask me something else!|Tôi cần trả lời nhanh hơn. Hỏi tôi câu khác đi!
=in a row:liên tiếp|copy:bắt chước, chép|sentence:câu|work on:luyện, cải thiện|speak up:nói to lên|fluent:trôi chảy
#Nói sai thì sao|Making mistakes in English
>Let's talk about mistakes. What do you do when you say something wrong?|Mình nói về chuyện nói sai nhé. Lỡ nói sai thì bạn làm gì?|I laugh, and then I say it again.|Tôi cười, rồi nói lại.
Are you afraid of making mistakes?|Bạn có sợ nói sai không?|I was, but now I'm more afraid of staying quiet.|Trước thì sợ, nhưng giờ tôi sợ im lặng hơn.
What was your funniest mistake?|Lỗi buồn cười nhất của bạn là gì?|I said I was cooking in the chicken, not the kitchen.|Tôi định nói đang nấu trong bếp, lại nói thành nấu trong con gà.
What did people do?|Mọi người làm gì?|They laughed for a minute, and then they helped me.|Họ cười một phút, rồi sửa giúp tôi.
Do people correct you often?|Mọi người có hay sửa cho bạn không?|Not often, so I have to ask them to do it.|Không hay, nên tôi phải nhờ họ sửa.
What do you say to someone who is scared?|Bạn nói gì với người đang sợ?|I say, people can understand you before you're perfect.|Tôi nói, chưa cần hoàn hảo thì người ta đã hiểu bạn rồi.
=make a mistake:mắc lỗi|correct:sửa lại; đúng|be afraid of:sợ|scared:hoảng sợ|stay quiet:im lặng|accent:giọng, chất giọng
#Học cả đời|Never too old to learn
>Let's talk about learning at any age. Who is the oldest student you know?|Mình nói về chuyện học ở mọi tuổi nhé. Người học lớn tuổi nhất bạn biết là ai?|My uncle is seventy, and he's learning to swim.|Chú tôi bảy mươi, đang học bơi.
Is anyone old in your class?|Lớp bạn có ai lớn tuổi không?|Yes, a man of seventy-two sits in the front row.|Có, một bác bảy mươi hai tuổi ngồi bàn đầu.
Why is he learning English?|Sao bác ấy học tiếng Anh?|His grandson lives in Canada and doesn't speak Vietnamese.|Cháu nội bác ở Canada và không nói tiếng Việt.
How is he doing?|Bác ấy học thế nào?|He's doing better than me because he never skips homework.|Giỏi hơn tôi, vì bác không bao giờ bỏ bài tập.
What are you learning from him?|Bạn học được gì từ bác?|I'm learning that you can start at any age.|Tôi học được rằng bắt đầu ở tuổi nào cũng được.
What do you want to learn at seventy?|Bảy mươi tuổi bạn muốn học gì?|I want to learn to dance. And you?|Tôi muốn học khiêu vũ. Còn bạn?
=front row:hàng đầu|grandson:cháu trai|at any age:ở bất cứ tuổi nào|dance:nhảy, khiêu vũ|homework:bài tập về nhà|never too late:không bao giờ quá muộn
#Con đi học|Kids at school
>Let's talk about children and school. What do kids have to carry every day?|Mình nói về trẻ con và trường học nhé. Mỗi ngày bọn trẻ phải mang gì?|They have to carry very heavy bags.|Chúng phải đeo cặp rất nặng.
What grade is your child in?|Con bạn học lớp mấy?|My daughter is in second grade, and she loves reading.|Con gái tôi học lớp hai và mê đọc sách.
Who takes her to school?|Ai đưa cháu đi học?|I do, and we're practicing English on the way.|Tôi đưa, và trên đường tôi với con luyện tiếng Anh.
Does she have a lot of homework?|Cháu có nhiều bài tập không?|She has to do about thirty minutes a night.|Mỗi tối cháu phải làm chừng ba mươi phút.
Do you help her?|Bạn có kèm cháu không?|I can help with reading, but not with new math.|Tôi kèm đọc được, chứ toán kiểu mới thì chịu.
What do you want school to give her?|Bạn mong trường cho cháu điều gì?|I want her to stay curious. Good grades can wait.|Tôi mong cháu luôn tò mò. Điểm cao từ từ cũng được.
=grade:lớp; điểm số|curious:tò mò|second grade:lớp hai|pick someone up:đón ai|a night:mỗi tối|school bus:xe đưa đón học sinh
@Công nghệ|Technology|cong-nghe
#Máy tính của tôi|My computer
>Let's talk about computers. Is yours fast or slow?|Mình nói về máy tính nhé. Máy của bạn nhanh hay chậm?|It's slow, so I need to buy a new one.|Máy chậm nên tôi cần mua cái mới.
What do you use your computer for?|Bạn dùng máy tính làm gì?|I use it for work, movies, and talking to my family.|Tôi dùng để làm việc, xem phim và gọi cho gia đình.
How old is it?|Máy mấy tuổi rồi?|It's seven years old and sounds like a hair dryer.|Bảy năm rồi, kêu như máy sấy tóc.
Is it getting slower?|Nó có chậm đi không?|Yes, I can make coffee while it's starting.|Có, trong lúc nó khởi động tôi pha xong cà phê.
Do you need to buy a new one?|Bạn có cần mua máy mới không?|I need one, but I have to save for a few months.|Cần, nhưng tôi phải để dành vài tháng.
What will you do with the old one?|Máy cũ bạn sẽ làm gì?|I'm giving it to my nephew. He likes taking things apart.|Tôi cho cháu trai. Nó thích tháo tung đồ ra.
=hair dryer:máy sấy tóc|slower:chậm hơn|nephew:cháu trai (con anh chị em)|take something apart:tháo rời|laptop:máy tính xách tay|keyboard:bàn phím
#Quên mật khẩu|I forgot my password
>Oh no, I can't log in! Do you ever forget your passwords?|Chết rồi, tôi không đăng nhập được! Bạn có hay quên mật khẩu không?|All the time. I have to write them down.|Suốt ngày. Tôi phải ghi lại.
Why are you making that face?|Sao mặt bạn nhăn thế?|I can't log in. I forgot my password again.|Tôi không đăng nhập được. Lại quên mật khẩu rồi.
How many passwords do you have?|Bạn có bao nhiêu mật khẩu?|About forty, and they're all named after my cat.|Chừng bốn mươi, cái nào cũng đặt theo tên con mèo.
Isn't that dangerous?|Thế không nguy hiểm à?|It is. Everyone in this office knows my cat.|Nguy hiểm chứ. Cả văn phòng này biết con mèo của tôi.
Did you click on forgot password?|Bạn bấm quên mật khẩu chưa?|Yes, I'm waiting for the code on my phone.|Rồi, tôi đang chờ mã gửi về điện thoại.
Did it come?|Có chưa?|It's here! Now I have to think of a new cat.|Có rồi! Giờ tôi phải nghĩ ra một con mèo mới.
=password:mật khẩu|log in:đăng nhập|code:mã|dangerous:nguy hiểm|click:bấm chuột|be named after:được đặt theo tên
#Mạng chậm|Slow internet
>Hello? Hello? Your face isn't moving. Can you hear me?|A lô? A lô? Mặt bạn đứng hình rồi. Nghe tôi không?|I can hear you. My internet is very slow today.|Tôi nghe được. Hôm nay mạng nhà tôi chậm lắm.
Can you hear me?|Bạn nghe tôi nói không?|I can hear you, but your face isn't moving.|Nghe được, nhưng mặt bạn đứng hình rồi.
Is it your internet or mine?|Mạng nhà bạn hay nhà tôi?|It's mine. My son is playing games upstairs.|Mạng nhà tôi. Con trai tôi đang chơi game trên lầu.
Can you move closer to the router?|Bạn lại gần cục phát mạng được không?|I'm almost sitting on it! It doesn't help.|Tôi gần như ngồi lên nó rồi! Chẳng ăn thua.
Should we turn off the video?|Hay mình tắt hình đi?|Good idea. Voice only is much faster.|Ý hay đấy. Chỉ tiếng thôi thì nhanh hơn nhiều.
How often does this happen?|Có hay bị thế không?|Every time it rains. I need to call the company.|Cứ mưa là bị. Tôi phải gọi cho nhà mạng.
=internet:mạng|router:bộ phát mạng|upstairs:trên lầu|good idea:ý hay đấy|signal:tín hiệu|connection:kết nối
#Ứng dụng tôi hay dùng|Apps I use
>Let's talk about your phone. Which app do you open first in the morning?|Mình nói về điện thoại của bạn nhé. Sáng ra bạn mở ứng dụng nào trước?|I open the weather app first.|Tôi mở ứng dụng thời tiết trước.
What app are you using the most right now?|Dạo này bạn dùng ứng dụng nào nhiều nhất?|I'm using a map app because I get lost easily.|Tôi dùng bản đồ vì hay lạc đường.
What was the first app you opened today?|Hôm nay bạn mở ứng dụng nào đầu tiên?|The weather. I have to dry clothes outside.|Thời tiết. Tôi phải phơi quần áo ngoài trời.
How many apps do you really need?|Bạn thật sự cần bao nhiêu ứng dụng?|I need about six, but my phone has ninety.|Tôi cần chừng sáu cái, mà điện thoại có tới chín mươi.
Is there an app you want to delete?|Có ứng dụng nào bạn muốn xóa không?|Yes, the shopping one. It's eating my salary.|Có, cái mua sắm. Nó đang ăn hết lương tôi.
Which one can't you live without?|Thiếu cái nào thì bạn không sống nổi?|The camera. My whole family is in there.|Máy ảnh. Cả gia đình tôi nằm trong đó.
=get lost:bị lạc|easily:một cách dễ dàng|install:cài đặt|update:cập nhật|live without:sống thiếu|shopping app:ứng dụng mua sắm
#Trí tuệ nhân tạo|Artificial intelligence
>Here's a fun one. You're talking to an AI right now! How do you feel about that?|Câu này vui nè. Bạn đang nói chuyện với AI đấy! Bạn thấy sao?|It feels strange, but I can practice any time.|Thấy lạ lạ, nhưng tôi luyện lúc nào cũng được.
Do you use any AI tools?|Bạn có dùng công cụ AI nào không?|Yes, I'm talking to one in English every night.|Có, tối nào tôi cũng nói tiếng Anh với nó.
What do you like about it?|Bạn thích gì ở nó?|It never gets tired, and it doesn't laugh at me.|Nó không biết mệt, và không cười tôi.
Is it always right?|Nó có luôn đúng không?|No, so I have to check important things myself.|Không, nên chuyện quan trọng tôi phải tự kiểm tra.
Are you worried about your job?|Bạn có lo mất việc không?|A little, but I'm learning to use it well.|Hơi hơi, nhưng tôi đang học dùng nó cho giỏi.
What can people do better?|Con người làm gì tốt hơn?|People can sit with you when you're sad.|Con người có thể ngồi bên bạn lúc bạn buồn.
=tool:công cụ|laugh at:cười nhạo|artificial:nhân tạo|check:kiểm tra|sad:buồn|robot voice:giọng máy
#Làm việc ở nhà|Working from home
>Let's talk about working from home. Where do you sit when you work?|Mình nói về làm việc ở nhà nhé. Bạn ngồi làm ở đâu?|I sit at the kitchen table with my tea.|Tôi ngồi ở bàn bếp với ly trà.
Are you working from home today?|Hôm nay bạn làm ở nhà à?|Yes, I'm working at the kitchen table in shorts.|Ừ, tôi đang mặc quần đùi ngồi làm ở bàn bếp.
Do you get more done?|Có làm được nhiều hơn không?|In the morning, yes. After lunch, the bed is calling me.|Buổi sáng thì có. Ăn trưa xong là cái giường gọi tôi.
What do you miss about the office?|Bạn nhớ gì ở văn phòng?|I miss the gossip and the free cookies.|Tôi nhớ chuyện phiếm và bánh quy miễn phí.
What do you have to be careful about?|Bạn phải để ý điều gì?|I have to stop working at six, or I never stop.|Tôi phải nghỉ lúc sáu giờ, không thì chẳng bao giờ dừng.
Is your family quiet when you work?|Lúc bạn làm nhà có yên không?|Listen. That's my son, and he's learning the drums.|Nghe đi. Đấy là con trai tôi, nó đang học trống.
=work from home:làm việc tại nhà|get more done:làm được nhiều việc hơn|gossip:chuyện phiếm|shorts:quần đùi|distraction:điều gây xao nhãng|remote:từ xa
#Họp qua video|A video meeting
>Hi! I can see you, but I can't hear you. Are you on mute?|Chào bạn! Tôi thấy bạn mà không nghe gì. Bạn đang tắt tiếng à?|Sorry! Can you hear me now?|Xin lỗi! Giờ nghe được chưa?
Hi everyone! Can you hear me all right?|Chào mọi người! Nghe rõ tôi không?|You're on mute. Please turn on your microphone.|Bạn đang tắt tiếng. Bật micro lên nhé.
Sorry! Is that better?|Xin lỗi! Thế này được chưa?|Much better. We're waiting for one more person.|Tốt hơn nhiều. Mình đang chờ một người nữa.
Whose dog is that?|Chó của ai thế?|It's mine. He's saying good morning to everybody.|Của tôi. Nó đang chào buổi sáng mọi người.
Can you share your screen, please?|Bạn chia sẻ màn hình được không?|Sure. Can you see the blue page now?|Được. Mọi người thấy trang màu xanh chưa?
Yes, we can. Let's start.|Thấy rồi. Mình bắt đầu nhé.|Great. I need to leave at ten, so let's be quick.|Tốt. Mười giờ tôi phải đi, nên mình nhanh nhé.
=on mute:đang tắt tiếng|microphone:micro|share your screen:chia sẻ màn hình|be quick:nhanh lên|join a call:vào cuộc gọi|background:nền phía sau
#Điện thoại hỏng|My phone is broken
>Hello, welcome to the phone shop. What's wrong with your phone?|Chào bạn, mời vào tiệm điện thoại. Máy bạn bị sao?|It isn't charging, and I need it for work.|Nó không sạc được, mà tôi cần máy để đi làm.
Hi, how can I help you?|Chào bạn, tôi giúp gì được?|My phone isn't charging. I'm trying three different chargers.|Điện thoại tôi không sạc được. Tôi đang thử ba cục sạc rồi.
When did it start?|Bị từ khi nào?|Yesterday, after it fell into a bowl of soup.|Hôm qua, sau khi nó rơi vào tô canh.
I see. What kind of soup?|À. Canh gì thế?|Chicken soup. Does that make a difference?|Canh gà. Có khác gì không bạn?
Not really. Can you leave it here?|Không hẳn. Bạn để máy lại đây được không?|I can, but I need it back by Friday.|Được, nhưng tôi cần lấy lại trước thứ Sáu.
No problem. It'll be about thirty dollars.|Không vấn đề gì. Chừng ba mươi đô.|Okay. Please save my photos. That's all I need.|Được. Làm ơn giữ lại ảnh giúp tôi. Tôi chỉ cần thế.
=charger:cục sạc|repair:sửa chữa|fall into:rơi vào|make a difference:tạo khác biệt|by Friday:trước thứ Sáu|spare phone:điện thoại dự phòng
#Mất dữ liệu|I lost my files
>Let's talk about a bad day with computers. Did you ever lose something important?|Mình nói về một ngày tệ với máy tính nhé. Bạn từng mất gì quan trọng chưa?|Yes, I lost all my photos from last year.|Rồi, tôi mất hết ảnh của năm ngoái.
You look terrible. What happened?|Trông bạn tệ quá. Có chuyện gì vậy?|My computer died, and I lost two years of work.|Máy tính tôi chết, mất hai năm công việc.
Didn't you have a copy?|Bạn không có bản sao à?|I have one, but it's from last summer.|Có một bản, nhưng từ mùa hè năm ngoái.
Can anyone get the files back?|Có ai cứu dữ liệu được không?|A man at the shop is trying right now.|Anh ở tiệm đang cố ngay lúc này.
What are you doing while you wait?|Trong lúc chờ bạn làm gì?|I'm writing the report again, and it's better this time.|Tôi viết lại báo cáo, mà lần này còn hay hơn.
What do you have to do from now on?|Từ giờ bạn phải làm gì?|I have to back up everything on Fridays. Do you do that?|Thứ Sáu nào tôi cũng phải sao lưu hết. Bạn có làm vậy không?
=back up:sao lưu|from now on:từ giờ trở đi|a copy:một bản sao|get something back:lấy lại|hard drive:ổ cứng|data:dữ liệu
#Một ngày không điện thoại|A day without my phone
>Imagine a whole day without your phone. What would you do?|Hãy tưởng tượng cả ngày không có điện thoại. Bạn sẽ làm gì?|I would read a book and visit a friend.|Tôi sẽ đọc sách và ghé thăm bạn.
Can you spend a day without your phone?|Bạn sống một ngày không điện thoại được không?|I tried it last Sunday, and I'm still alive.|Chủ nhật trước tôi thử rồi, và vẫn còn sống.
What was the hardest moment?|Lúc nào khó nhất?|Waiting for the bus. I didn't know where to look.|Lúc chờ xe buýt. Tôi chẳng biết nhìn vào đâu.
What did you do instead?|Bạn làm gì thay vào đó?|I talked to a stranger about her umbrella.|Tôi bắt chuyện với một người lạ về cái ô của bà ấy.
How did you feel that night?|Tối đó bạn thấy thế nào?|My head was quiet, and the day felt longer.|Đầu óc yên tĩnh, và ngày như dài hơn.
Are you doing it again?|Bạn có làm lại không?|Yes, I'm doing it on the first Sunday of every month.|Có, tôi làm vào Chủ nhật đầu mỗi tháng.
=stranger:người lạ|umbrella:cái ô|spend a day:trải qua một ngày|moment:khoảnh khắc|a day without:một ngày không có|longer:dài hơn, lâu hơn`,
6:`@Mua sắm|Shopping|mua-sam
#Hỏi giá|Asking the price
>Hello! Welcome to our shop. Can I help you find something?|Xin chào! Mời bạn vào xem. Tôi giúp bạn tìm gì nhé?|Yes, how much is this shirt?|Vâng, cái áo này bao nhiêu?
Hi! Are you looking for anything special?|Chào bạn! Bạn tìm gì ạ?|Yes, how much is this blue shirt?|Vâng, cái áo sơ mi xanh này bao nhiêu?
It's twenty-five dollars.|Hai mươi lăm đô ạ.|That's more expensive than I thought. Is there a cheaper one?|Đắt hơn tôi nghĩ. Có cái nào rẻ hơn không?
This gray one is only fifteen.|Cái xám này chỉ mười lăm thôi.|It's cheaper, but the blue one is softer.|Cái đó rẻ hơn, nhưng cái xanh mềm hơn.
The blue one is our most popular shirt.|Cái xanh bán chạy nhất đấy ạ.|I can see why. Do you have it in a smaller size?|Tôi hiểu vì sao. Có cỡ nhỏ hơn không bạn?
Yes, here you go. Would you like it?|Có, đây ạ. Bạn lấy nhé?|Yes, I'll take it. It's the best one here.|Vâng, tôi lấy. Nó đẹp nhất ở đây.
=shirt:áo sơ mi|the most popular:được chuộng nhất|I'll take it:tôi lấy cái này|smaller size:cỡ nhỏ hơn|price tag:nhãn giá|afford:đủ tiền mua
#Thử đồ|Trying clothes on
>Those jeans are nice! Would you like to try them on?|Quần bò đó đẹp đấy! Bạn muốn mặc thử không?|Yes, please. Do you have a bigger size?|Có chứ. Có cỡ lớn hơn không bạn?
Would you like to try them on?|Bạn muốn mặc thử không?|Yes, please. Where is the fitting room?|Có chứ. Phòng thử đồ ở đâu vậy?
Behind the red curtain. How do they fit?|Sau tấm rèm đỏ ạ. Có vừa không?|The jeans are too tight, and they aren't long enough.|Quần bò chật quá, mà cũng không đủ dài.
Let me bring you a bigger size.|Để tôi lấy cỡ lớn hơn.|Thanks. Could I try the black ones, too?|Cảm ơn. Cho tôi thử cả cái màu đen nhé?
How are these?|Mấy cái này thì sao?|These are much more comfortable. I can even sit down!|Cái này thoải mái hơn nhiều. Tôi ngồi xuống được luôn!
They look great on you.|Bạn mặc đẹp lắm.|Thank you. I think my old jeans just got smaller.|Cảm ơn bạn. Chắc tại quần cũ của tôi bị bé lại thôi.
=try on:mặc thử|fitting room:phòng thử đồ|tight:chật|fit:vừa vặn|curtain:tấm rèm|loose:rộng
#So sánh hai món|Choosing between two things
>I can't choose between these two phones. What is more important to you, the price or the camera?|Tôi không chọn được giữa hai cái điện thoại này. Với bạn cái gì quan trọng hơn, giá hay máy ảnh?|The camera is more important to me.|Với tôi máy ảnh quan trọng hơn.
Which bag should I buy?|Tôi nên mua cái túi nào?|The brown one is stronger, but the green one is prettier.|Cái nâu chắc hơn, còn cái xanh lá đẹp hơn.
Which one is lighter?|Cái nào nhẹ hơn?|The green one is lighter than your phone, I think.|Cái xanh lá còn nhẹ hơn điện thoại của bạn ấy chứ.
Is the brown one big enough for my laptop?|Cái nâu có đủ to để đựng máy tính không?|It's big enough for a laptop and a small dog.|Đủ đựng máy tính và một con chó nhỏ.
And the prices?|Còn giá thì sao?|The brown one costs more, but it will last longer.|Cái nâu đắt hơn, nhưng dùng bền hơn.
You're not helping!|Bạn chẳng giúp được gì!|Fine. Buy the brown one, and I'll buy the green one.|Thôi được. Bạn mua cái nâu, tôi mua cái xanh lá.
=prettier:đẹp hơn|lighter:nhẹ hơn|last longer:dùng bền hơn|zipper:khóa kéo|pocket:cái túi áo, ngăn túi|leather:da thuộc
#Mặc cả|Bargaining
>Hello, my friend! Beautiful lamps today. Which one do you like?|Chào bạn! Hôm nay đèn đẹp lắm. Bạn thích cái nào?|I like this one, but it's too expensive.|Tôi thích cái này, nhưng đắt quá.
How much is this lamp?|Cái đèn này bao nhiêu?|It's three hundred thousand. It's the nicest one in the market.|Ba trăm nghìn. Đẹp nhất chợ này đấy.
That's too much. Can you go lower?|Đắt quá. Bớt được không?|For you, two hundred and eighty. My best price.|Lấy bạn hai trăm tám. Giá tốt nhất rồi.
The shop over there is cheaper.|Tiệm đằng kia rẻ hơn.|Cheaper, yes, but their lamps are older than my grandmother.|Rẻ hơn thật, nhưng đèn của họ còn già hơn bà tôi.
What about two hundred?|Hai trăm được không?|Two hundred isn't enough for my lunch. Two fifty?|Hai trăm không đủ tiền ăn trưa. Hai trăm rưỡi nhé?
Okay, deal!|Được, chốt!|Deal! You're the toughest customer I've met today.|Chốt! Bạn là vị khách khó nhất tôi gặp hôm nay.
=bargain:mặc cả|deal:chốt; thỏa thuận|tough:khó nhằn, cứng rắn|go lower:hạ giá xuống|over there:đằng kia|best price:giá tốt nhất
#Mua hàng trên mạng|Shopping online
>Let's talk about shopping online. What was the best thing you ever ordered?|Mình nói về mua đồ trên mạng nhé. Món ưng nhất bạn từng đặt là gì?|I ordered a small lamp, and I use it every night.|Tôi đặt một cái đèn nhỏ, tối nào cũng dùng.
Do you like shopping online or in stores?|Bạn thích mua trên mạng hay ở tiệm?|Online is easier, but stores are more fun.|Trên mạng dễ hơn, nhưng ra tiệm vui hơn.
What was the last thing you ordered?|Món gần nhất bạn đặt là gì?|I ordered a chair, and it was the size of my hand.|Tôi đặt một cái ghế, và nó bé bằng bàn tay tôi.
How is that possible?|Sao lại thế được?|I didn't read the size. It was a chair for a doll.|Tôi không đọc kích cỡ. Đó là ghế cho búp bê.
Do you read the comments now?|Giờ bạn có đọc bình luận không?|Yes, the bad ones are more useful than the good ones.|Có, bình luận chê còn có ích hơn bình luận khen.
Do you still shop online?|Bạn vẫn mua trên mạng chứ?|Of course. But I measure everything twice now.|Tất nhiên. Nhưng giờ cái gì tôi cũng đo hai lần.
=doll:búp bê|useful:có ích|comment:bình luận|the size of:to bằng|shipping:phí giao hàng|star rating:số sao đánh giá
#Đổi trả hàng|Returning something
>Hi there! Is there a problem with your order?|Chào bạn! Hàng của bạn có vấn đề gì không?|Yes, these shoes are too small for me.|Có, đôi giày này nhỏ quá so với tôi.
Hi, how can I help?|Chào bạn, tôi giúp gì được?|I'd like to return these shoes, please.|Tôi muốn trả lại đôi giày này.
Is there something wrong with them?|Giày có vấn đề gì ạ?|The left one is bigger than the right one.|Chiếc bên trái to hơn chiếc bên phải.
Oh, I see. Do you have the receipt?|À vâng. Bạn có hóa đơn không?|Yes, I bought them here two days ago.|Có, tôi mua ở đây hai hôm trước.
Would you like a new pair or your money back?|Bạn muốn đổi đôi mới hay lấy lại tiền?|A new pair, please. Same size, but both feet this time.|Cho tôi đôi mới. Cùng cỡ, nhưng lần này cả hai chân nhé.
Here you are. I'm so sorry about that.|Đây ạ. Tôi thật sự xin lỗi.|No problem. You're more helpful than most shops.|Không sao. Bạn nhiệt tình hơn phần lớn cửa hàng đấy.
=return:trả lại; quay về|a pair of:một đôi|money back:hoàn tiền|left:bên trái|right side:bên phải|helpful:nhiệt tình, hay giúp
#Giảm giá|A big sale
>There's a big sale today! Everything is half price. What do you want to look at first?|Hôm nay giảm giá lớn! Món gì cũng nửa giá. Bạn muốn xem gì trước?|I want to look at the shoes first.|Tôi muốn xem giày trước.
Why is there such a long line outside?|Sao bên ngoài xếp hàng dài thế?|It's the biggest sale of the year. Everything is half price.|Đợt giảm giá lớn nhất năm. Món gì cũng nửa giá.
Do you need anything?|Bạn có cần mua gì không?|No, but it's hard to say no to half price.|Không, nhưng nửa giá thì khó mà từ chối.
What did you buy at the last sale?|Đợt giảm giá trước bạn mua gì?|I bought three winter coats, and I live in Saigon!|Tôi mua ba cái áo khoác mùa đông, mà tôi sống ở Sài Gòn!
Are sale prices really lower?|Giá giảm có thật sự rẻ hơn không?|Not always. Some shops raise the price first.|Không phải lúc nào cũng vậy. Có nơi nâng giá lên trước.
What is your advice?|Bạn khuyên thế nào?|Make a list, eat something, and stay for twenty minutes.|Lập danh sách, ăn chút gì, và chỉ ở lại hai mươi phút.
=sale:đợt giảm giá|half price:nửa giá|coat:áo khoác dày|raise:nâng lên|stand in line:xếp hàng|discount:khoản giảm giá
#Hàng hiệu|Famous brands
>Let's talk about brands. Is an expensive bag better than a cheap one?|Mình nói về hàng hiệu nhé. Túi đắt có tốt hơn túi rẻ không?|Sometimes, but a cheap one is good enough for me.|Đôi khi, nhưng với tôi túi rẻ là đủ tốt.
Do you care about brands?|Bạn có quan tâm thương hiệu không?|Less than before. I care more about comfort.|Ít hơn trước. Tôi quan tâm sự thoải mái hơn.
What is the most expensive thing you own?|Món đắt nhất bạn có là gì?|My motorbike. It's worth more than all my clothes together.|Cái xe máy. Nó đắt hơn hết quần áo của tôi cộng lại.
Are famous brands better?|Hàng hiệu có tốt hơn không?|Some are better made, but you also pay for the name.|Có món làm kỹ hơn, nhưng mình cũng trả tiền cho cái tên.
Would you buy a fake bag?|Bạn có mua túi giả không?|No, I'd be more nervous than proud with it.|Không, đeo nó tôi lo hơn là hãnh diện.
What do you spend money on, then?|Vậy bạn tiêu tiền vào đâu?|Good shoes and a good bed. I'm always in one of them.|Giày tốt và giường tốt. Lúc nào tôi cũng ở trong một trong hai.
=brand:thương hiệu|fake:giả|comfort:sự thoải mái|spend money on:tiêu tiền vào|well made:làm kỹ, bền|luxury:sang trọng, xa xỉ
#Đồ cũ|Secondhand things
>I love old things. Do you ever buy secondhand clothes?|Tôi mê đồ cũ. Bạn có khi nào mua quần áo cũ không?|Yes, they're cheaper and often better made.|Có, rẻ hơn mà thường may kỹ hơn.
Is that jacket new?|Cái áo khoác đó mới à?|No, it's secondhand. It's older and cooler than me.|Không, đồ cũ đấy. Nó già hơn mà còn ngầu hơn tôi.
Where did you find it?|Bạn tìm được ở đâu?|There's a small shop near the canal, the cheapest in town.|Có tiệm nhỏ gần con kênh, rẻ nhất thành phố.
Isn't it strange to wear someone's old clothes?|Mặc đồ cũ của người khác không thấy lạ à?|Not at all. I just wash them two or three times.|Không hề. Tôi chỉ giặt hai ba lần thôi.
What was your best find?|Món hời nhất bạn từng tìm được?|I found a coat with fifty dollars in the pocket.|Tôi tìm được cái áo có năm mươi đô trong túi.
Wow! Can I come with you next time?|Ôi! Lần sau cho tôi đi với nhé?|Sure, but the jackets with money are mine.|Được, nhưng áo nào có tiền là của tôi.
=secondhand:đồ cũ, đã qua tay|jacket:áo khoác|canal:con kênh|find:tìm thấy; món tìm được|not at all:không hề|in town:trong thành phố
#Mua rồi hối hận|Something I regret buying
>Tell me the truth. What is the silliest thing you ever bought?|Nói thật tôi nghe. Món ngớ ngẩn nhất bạn từng mua là gì?|I bought a running machine, and I never use it.|Tôi mua máy chạy bộ mà chẳng bao giờ dùng.
What is the worst thing you ever bought?|Món tệ nhất bạn từng mua là gì?|A running machine. It's the most expensive coat rack in Vietnam.|Cái máy chạy bộ. Giá treo áo đắt nhất Việt Nam.
Why did you buy it?|Sao bạn mua nó?|I bought it at midnight, after a very big dinner.|Tôi mua lúc nửa đêm, sau một bữa tối no căng.
How many times did you use it?|Bạn dùng bao nhiêu lần?|Twice. My cat uses it more often than I do.|Hai lần. Con mèo dùng còn nhiều hơn tôi.
Did you try to sell it?|Bạn có thử bán không?|Yes, but it's too heavy, and nobody wants to carry it.|Có, nhưng nó nặng quá, chẳng ai muốn khiêng.
What do you do before you buy now?|Giờ trước khi mua bạn làm gì?|I wait three days. What do you regret buying?|Tôi chờ ba ngày. Còn bạn hối hận vì mua gì?
=regret:hối hận|machine:cái máy|rack:giá treo|get rid of:tống khứ|impulse:sự bốc đồng|three days later:ba ngày sau
@Tiền bạc|Money|tien-bac
#Chi tiêu mỗi tháng|Monthly spending
>Let's talk about money. What do you spend too much on?|Mình nói về tiền nhé. Bạn tiêu quá tay vào khoản nào?|I spend too much on coffee.|Tôi tiêu quá nhiều vào cà phê.
Where does most of your money go?|Tiền của bạn đi đâu nhiều nhất?|Most of it goes to rent and food.|Phần lớn đi vào tiền nhà và ăn uống.
What costs more, food or gas?|Cái gì tốn hơn, ăn hay xăng?|Food costs more, and my coffee is the worst part.|Ăn tốn hơn, mà tệ nhất là khoản cà phê.
Do you write down what you spend?|Bạn có ghi lại chi tiêu không?|I tried, but the notebook cost more than my dinner.|Tôi thử rồi, mà cuốn sổ còn đắt hơn bữa tối của tôi.
Is one month harder than the others?|Có tháng nào khó hơn không?|The month before Tết is always the most expensive.|Tháng trước Tết lúc nào cũng tốn nhất.
What is your simplest rule?|Quy tắc đơn giản nhất của bạn là gì?|If it isn't useful enough for a year, I don't buy it.|Không dùng đủ một năm thì tôi không mua.
=gas:xăng; khí đốt|notebook:cuốn sổ|spend:tiêu tiền|expense:khoản chi|budget:ngân sách|cost more than:tốn hơn
#Tiết kiệm|Saving money
>Let's talk about saving. Is it easier to save money or to earn more?|Mình nói về tiết kiệm nhé. Để dành dễ hơn hay kiếm thêm dễ hơn?|It's easier to save a little every day.|Mỗi ngày để dành một ít thì dễ hơn.
Are you good at saving money?|Bạn có giỏi tiết kiệm không?|I'm better than I was, but my sister is the best.|Khá hơn hồi trước, nhưng chị tôi mới là giỏi nhất.
How do you save?|Bạn để dành thế nào?|I put ten percent away on the day I get paid.|Tôi cất mười phần trăm ngay ngày lĩnh lương.
What is it for?|Để dành làm gì?|It's for a small trip, and for bad days.|Để đi chơi một chuyến nhỏ, và phòng ngày khó khăn.
What is the easiest way to save?|Cách dễ nhất để tiết kiệm là gì?|Cooking at home is easier than earning more.|Nấu ăn ở nhà dễ hơn là kiếm thêm tiền.
Did saving ever help you?|Tiền để dành từng cứu bạn chưa?|Yes, when my father was sick. We had enough, just enough.|Có, lúc bố tôi ốm. Chúng tôi đủ tiền, vừa đủ.
=percent:phần trăm|put away:cất đi|get paid:lĩnh lương|just enough:vừa đủ|savings:tiền tiết kiệm|emergency:lúc khẩn cấp
#Tiền mặt hay thẻ|Cash or card
>How do you pay for things these days? Cash, card, or phone?|Dạo này bạn trả tiền bằng gì? Tiền mặt, thẻ hay điện thoại?|I use my phone because it's faster.|Tôi dùng điện thoại vì nhanh hơn.
Do you pay with cash or your phone?|Bạn trả tiền mặt hay bằng điện thoại?|My phone is faster, and I always have it with me.|Điện thoại nhanh hơn, mà lúc nào tôi cũng mang theo.
Is it safer than cash?|Có an toàn hơn tiền mặt không?|I think so, but only if your password is strong enough.|Tôi nghĩ vậy, miễn là mật khẩu đủ mạnh.
Do you still carry cash?|Bạn còn mang tiền mặt không?|A little, because the best noodle lady doesn't take cards.|Một ít, vì cô bán mì ngon nhất không nhận thẻ.
What is bad about paying by phone?|Trả bằng điện thoại có gì dở?|It's too easy. The money doesn't feel real.|Dễ quá. Tiền cứ như không phải thật.
What happens when your battery dies?|Điện thoại hết pin thì sao?|Then I'm the poorest person in the restaurant.|Thì tôi là người nghèo nhất quán.
=pay by phone:trả bằng điện thoại|feel real:thấy như thật|take cards:nhận thẻ|scan:quét|the poorest:nghèo nhất|bank account:tài khoản ngân hàng
#Cho bạn mượn tiền|Lending money to a friend
>Hey, I need a favor. Could you lend me some money until Friday?|Này, tôi nhờ chút việc. Cho tôi mượn ít tiền tới thứ Sáu được không?|I'm sorry, I can't. But I can buy you lunch.|Xin lỗi, tôi không cho mượn được. Nhưng tôi mời bạn ăn trưa nhé.
A friend wants to borrow money from me. What should I say?|Có người bạn muốn mượn tiền tôi. Tôi nên nói gì?|Only lend what you can lose. That's the safest way.|Chỉ cho mượn số tiền mình mất được. Thế là an toàn nhất.
Did you learn that the hard way?|Bạn rút ra từ kinh nghiệm đau thương à?|Yes. My old roommate still owes me two million.|Ừ. Bạn cùng phòng cũ còn nợ tôi hai triệu.
Did you ask him for it?|Bạn có đòi không?|I asked once. It was more embarrassing for me than for him.|Tôi đòi một lần. Tôi còn ngượng hơn cả cậu ấy.
How do you say no nicely?|Từ chối sao cho khéo?|I say, I can't lend money, but I can buy you dinner.|Tôi nói, mình không cho mượn được, nhưng mời cậu ăn tối thì được.
That's a good line.|Câu đó hay đấy.|It's cheaper, too. Dinner is much less than two million.|Lại còn rẻ hơn. Bữa tối ít hơn hai triệu nhiều.
=borrow:mượn|the hard way:từ kinh nghiệm đau thương|the safest way:cách an toàn nhất|pay back:trả lại tiền|million:triệu|favor:sự giúp đỡ, ân huệ
#Hóa đơn hằng tháng|Monthly bills
>Let's talk about bills. Which month is the most expensive for you?|Mình nói về hóa đơn nhé. Tháng nào bạn tốn nhất?|June is the most expensive because of the air conditioner.|Tháng Sáu tốn nhất vì máy lạnh.
What bills do you have to pay every month?|Mỗi tháng bạn phải trả những hóa đơn gì?|I pay for electricity, water, internet, and my phone.|Tôi trả tiền điện, nước, mạng và điện thoại.
Which one is the biggest?|Cái nào cao nhất?|Electricity is the biggest, especially in the hottest months.|Tiền điện cao nhất, nhất là mấy tháng nóng nhất.
How high did it get last summer?|Hè năm ngoái lên tới bao nhiêu?|It was twice as high as in winter. I nearly cried.|Gấp đôi mùa đông. Tôi suýt khóc.
What did you do about it?|Bạn làm gì với chuyện đó?|I bought a bigger fan and thinner blankets.|Tôi mua cái quạt to hơn và chăn mỏng hơn.
Do you ever pay late?|Bạn có khi nào trả trễ không?|Once, and we had the darkest dinner of our lives.|Một lần, và cả nhà ăn bữa tối tối nhất đời.
=electricity:điện|blanket:cái chăn|twice as high:cao gấp đôi|pay late:trả trễ|nearly:suýt, gần như|electric bill:hóa đơn tiền điện
#Tháng lương đầu tiên|My first paycheck
>Think about your very first job. How much money did you make?|Nhớ lại công việc đầu tiên của bạn nhé. Hồi đó bạn kiếm được bao nhiêu?|I made very little, but I felt rich.|Tôi kiếm được rất ít, mà thấy mình giàu.
Do you remember your first paycheck?|Bạn còn nhớ tháng lương đầu tiên không?|Of course. It was small, but I felt like the richest person alive.|Nhớ chứ. Ít thôi, mà tôi thấy mình giàu nhất đời.
What job was it?|Đó là việc gì?|I washed dishes in a hotel. My hands were always wet.|Tôi rửa bát ở khách sạn. Tay lúc nào cũng ướt.
What did you buy with it?|Bạn mua gì với số tiền đó?|I bought my mother the softest blanket in the shop.|Tôi mua cho mẹ cái chăn mềm nhất tiệm.
Did she use it?|Mẹ có dùng không?|No, she said it was too beautiful to use.|Không, mẹ bảo đẹp quá không nỡ dùng.
Where is it now?|Giờ nó ở đâu?|It's still in her closet, newer than anything I own.|Vẫn trong tủ của mẹ, còn mới hơn mọi thứ tôi có.
=paycheck:tiền lương (một kỳ)|hotel:khách sạn|wet:ướt|the richest:giàu nhất|too beautiful to use:đẹp quá không nỡ dùng|part-time job:việc làm thêm
#Mua trả góp|Buying in installments
>Let's talk about big purchases. Would you pay slowly or all at once?|Mình nói về chuyện mua món lớn nhé. Bạn trả từ từ hay trả một lần?|I'd pay all at once because it's cheaper.|Tôi trả một lần vì rẻ hơn.
How did you pay for your motorbike?|Bạn mua xe máy bằng cách nào?|I paid a little every month for eighteen months.|Mỗi tháng tôi trả một ít, trong mười tám tháng.
Was it more expensive that way?|Trả kiểu đó có đắt hơn không?|Yes, about ten percent more than paying at once.|Có, đắt hơn trả một lần chừng mười phần trăm.
So why did you do it?|Vậy sao bạn vẫn làm?|I needed it for work, and I wasn't rich enough to wait.|Tôi cần xe đi làm, mà tôi không đủ giàu để chờ.
How did it feel to make the last payment?|Trả xong kỳ cuối thấy thế nào?|It was the happiest Tuesday of my year.|Đó là thứ Ba hạnh phúc nhất năm của tôi.
Would you buy a phone that way?|Bạn có mua điện thoại kiểu đó không?|No, a phone gets old faster than the payments.|Không, điện thoại cũ đi còn nhanh hơn mình trả tiền.
=payment:lần trả tiền|installment:kỳ trả góp|loan:khoản vay|interest:tiền lãi; sự quan tâm|rich:giàu|the last payment:kỳ trả cuối
#Bị lừa|I got tricked
>There are more and more scams online. Has anyone ever tried to trick you?|Trên mạng ngày càng nhiều trò lừa. Có ai từng thử lừa bạn chưa?|Yes, someone called and said I won a car.|Có, có người gọi bảo tôi trúng ô tô.
You look angry. What happened?|Trông bạn bực quá. Có chuyện gì?|I paid for a phone online, and I got a brick.|Tôi mua điện thoại trên mạng, mà nhận được cục gạch.
A real brick?|Gạch thật á?|A real one. It's heavier than a phone and less useful.|Thật. Nặng hơn điện thoại mà vô dụng hơn.
Why did you trust them?|Sao bạn lại tin họ?|The price was too good, and their page looked nicer than ours.|Giá rẻ quá, mà trang của họ còn đẹp hơn trang mình.
Can you get your money back?|Bạn có lấy lại tiền được không?|I called the bank quickly enough, so maybe.|Tôi gọi ngân hàng kịp lúc, nên có thể được.
What should I look for?|Tôi nên để ý điều gì?|Be careful when they say hurry. That's the clearest sign.|Hễ họ giục là phải cẩn thận. Đó là dấu hiệu rõ nhất.
=trick someone:lừa ai|too good to be true:tốt quá khó tin|sign:dấu hiệu; biển báo|hurry:vội, nhanh lên|scam:trò lừa đảo|report it:báo lại
#Nếu có nhiều tiền|If I were rich
>Let's imagine. You wake up tomorrow with a million dollars. What do you do first?|Mình tưởng tượng nhé. Mai bạn thức dậy với một triệu đô. Bạn làm gì trước?|First, I'd call my mother. Then I'd go back to sleep.|Đầu tiên tôi gọi cho mẹ. Rồi tôi ngủ tiếp.
If you had a lot of money, what would you do first?|Nếu có nhiều tiền, bạn làm gì trước tiên?|I'd pay all my parents' bills for ever.|Tôi sẽ trả hết hóa đơn của bố mẹ, mãi mãi.
Would you still work?|Bạn vẫn đi làm chứ?|Yes, but I'd work fewer days and take longer lunches.|Có, nhưng làm ít ngày hơn và ăn trưa lâu hơn.
What would be your biggest change?|Thay đổi lớn nhất là gì?|I'd live somewhere quieter, with more trees than cars.|Tôi sẽ sống nơi yên tĩnh hơn, nhiều cây hơn xe.
Does money make people happier?|Tiền có làm người ta hạnh phúc hơn không?|Enough money does. Too much money makes more work.|Đủ tiền thì có. Nhiều quá thì chỉ thêm việc.
What can't money buy for you?|Với bạn, tiền không mua được gì?|My grandmother's laugh. It's the best sound I know.|Tiếng cười của bà tôi. Âm thanh hay nhất tôi biết.
=for ever:mãi mãi|fewer:ít hơn|somewhere quieter:nơi nào yên hơn|make people happy:làm người ta hạnh phúc|sound:âm thanh|freedom:sự tự do
#Dạy con về tiền|Teaching kids about money
>Let's talk about kids and money. How old should a child be to get pocket money?|Mình nói về trẻ con và tiền nhé. Mấy tuổi thì nên cho tiền tiêu vặt?|I think seven is old enough.|Tôi nghĩ bảy tuổi là đủ lớn.
Do your kids get pocket money?|Con bạn có tiền tiêu vặt không?|They get a little every Sunday, but they have to help first.|Chủ nhật nào cũng có một ít, nhưng phải phụ việc trước.
What do they do with it?|Chúng làm gì với tiền đó?|My son saves it, and my daughter spends it even faster than me.|Con trai để dành, con gái thì tiêu còn nhanh hơn tôi.
What do you want them to understand?|Bạn muốn con hiểu điều gì?|Money is easier to spend than to earn.|Tiền tiêu thì dễ hơn kiếm.
How do you teach that?|Bạn dạy điều đó thế nào?|I take them to the market with a list and very little cash.|Tôi cho chúng đi chợ với một danh sách và rất ít tiền.
What was the funniest result?|Kết quả buồn cười nhất là gì?|They bought a fish, one onion, and the biggest balloon there.|Chúng mua một con cá, một củ hành và quả bóng bay to nhất.
=pocket money:tiền tiêu vặt|result:kết quả|balloon:bóng bay|the funniest:buồn cười nhất|piggy bank:heo đất|reward:phần thưởng
@Buôn bán và thế giới|Business and trade|buon-ban
#Hàng này làm ở đâu|Where things are made
>Look at your shoes for a second. Where were they made?|Nhìn đôi giày của bạn một chút nhé. Nó làm ở đâu?|They were made in Vietnam, like most of my clothes.|Làm ở Việt Nam, như phần lớn quần áo của tôi.
Where is your phone from?|Điện thoại của bạn làm ở đâu?|It was designed in one country and made in another.|Thiết kế ở một nước, sản xuất ở một nước khác.
And your shirt?|Còn áo của bạn?|This one was made here, twenty minutes from my house.|Cái này làm ngay đây, cách nhà tôi hai mươi phút.
Does it matter to you?|Với bạn chuyện đó có quan trọng không?|A little. I feel better when I know who made it.|Hơi hơi. Biết ai làm ra thì tôi thấy yên tâm hơn.
What does Vietnam make well?|Việt Nam làm tốt mặt hàng gì?|We make great shoes, coffee, and wooden furniture.|Mình làm giày, cà phê và đồ gỗ rất tốt.
What is the farthest thing in your kitchen from?|Món đến từ xa nhất trong bếp bạn là gì?|The cheese. It flew farther than I ever have.|Phô mai. Nó bay xa hơn tôi từng bay.
=be made in:được làm ở|country:đất nước|matter:quan trọng, có ý nghĩa|cheese:phô mai|farther:xa hơn|label:nhãn mác
#Hàng Việt|Local products
>Let's talk about things made in your country. What are you proud of?|Mình nói về hàng làm ở nước bạn nhé. Bạn tự hào về món gì?|I'm proud of our coffee. It's the strongest one I know.|Tôi tự hào về cà phê. Đậm nhất tôi từng biết.
Do you buy local products?|Bạn có mua hàng trong nước không?|More than before, because the quality is getting better.|Nhiều hơn trước, vì chất lượng ngày càng tốt.
What local thing do you love most?|Bạn mê món hàng nội nào nhất?|I love our chocolate. It's darker and less sweet.|Tôi mê sô-cô-la của mình. Đậm hơn mà ít ngọt hơn.
Do your parents like local things?|Bố mẹ bạn có thích hàng nội không?|My father thinks anything from Japan is the best in the world.|Bố tôi cho rằng hàng Nhật là nhất thế giới.
How do you change his mind?|Bạn làm sao để bố đổi ý?|I took the label off a local fan. He loved it!|Tôi bóc nhãn một cái quạt nội. Bố mê luôn!
Did you tell him the truth?|Bạn có nói thật với bố không?|Not yet. It's the quietest fan he's ever had.|Chưa. Đó là cái quạt êm nhất bố từng có.
=local:trong vùng, nội địa|product:sản phẩm|change someone's mind:làm ai đổi ý|in the world:trên thế giới|japan:Nhật Bản|support:ủng hộ
#Hàng nhập|Imported goods
>I'm at the supermarket. Should I buy the local apples or the imported ones?|Tôi đang ở siêu thị. Nên mua táo trong nước hay táo nhập?|The local ones are fresher and cheaper.|Táo trong nước tươi hơn và rẻ hơn.
What imported food do you buy?|Bạn mua đồ ăn nhập khẩu nào?|I buy apples and beef, but only for special days.|Tôi mua táo và thịt bò, nhưng chỉ dịp đặc biệt.
Are they better than ours?|Có ngon hơn hàng mình không?|The apples are, but our mangoes are the sweetest anywhere.|Táo thì có, nhưng xoài mình ngọt nhất rồi.
Why are they so expensive?|Sao lại đắt thế?|They travel a long way, and everyone on the way gets paid.|Chúng đi xa lắm, và ai trên đường cũng được trả tiền.
Do you check the date?|Bạn có xem hạn không?|Always. Cheap imported milk is often too old.|Luôn luôn. Sữa ngoại rẻ thường quá cũ.
What would you send to a friend abroad?|Bạn sẽ gửi gì cho bạn ở nước ngoài?|I'd send dried mango. It's lighter than fruit and lasts longer.|Tôi gửi xoài sấy. Nhẹ hơn trái cây mà để được lâu.
=import:nhập khẩu|abroad:ở nước ngoài|dried:sấy khô|expired:hết hạn|a long way:một quãng đường dài|goods:hàng hóa
#Tiệm nhỏ và siêu thị|Small shops and supermarkets
>I need milk and eggs. Should I go to the small shop or the supermarket?|Tôi cần sữa và trứng. Nên ra tiệm nhỏ hay siêu thị?|The small shop is closer, and the lady is nicer.|Tiệm nhỏ gần hơn, mà cô bán hàng dễ thương hơn.
Where do you shop more, small shops or supermarkets?|Bạn mua ở tiệm nhỏ hay siêu thị nhiều hơn?|Small shops, because they're closer and friendlier.|Tiệm nhỏ, vì gần hơn và thân thiện hơn.
What is better at the supermarket?|Siêu thị có gì hơn?|It's cooler and cleaner, and nobody asks when I'm getting married.|Mát hơn, sạch hơn, mà không ai hỏi bao giờ tôi cưới.
Do small shops know you?|Tiệm nhỏ có quen bạn không?|Mrs. Tam knows my eggs, my coffee, and my secrets.|Bà Tám biết tôi mua trứng gì, cà phê gì, và cả bí mật của tôi.
Are small shops disappearing?|Tiệm nhỏ có đang mất dần không?|Some are, but the smartest ones deliver by motorbike now.|Có tiệm mất, nhưng tiệm khôn nhất giờ giao hàng bằng xe máy.
What would we lose without them?|Không có họ thì mình mất gì?|We'd lose the best news service on the street.|Mình sẽ mất kênh tin tức nhanh nhất phố.
=disappear:biến mất|deliver:giao hàng|closer:gần hơn|shopkeeper:chủ tiệm|convenient:tiện lợi|chain store:cửa hàng chuỗi
#Bán hàng trên mạng|Selling online
>I want to sell something online. What should I sell?|Tôi muốn bán gì đó trên mạng. Tôi nên bán gì?|Sell something small. It's easier to send.|Bán món gì nhỏ thôi. Gửi dễ hơn.
What do you sell online?|Bạn bán gì trên mạng?|I sell homemade soap, and lemon is the best seller.|Tôi bán xà phòng tự làm, bán chạy nhất là mùi chanh.
Was it hard to start?|Lúc mới bán có khó không?|My first customer was my aunt, and so was my second.|Khách đầu tiên là cô tôi, khách thứ hai cũng là cô tôi.
How did you find real customers?|Bạn tìm khách thật thế nào?|I made short videos. The worst one was the most popular!|Tôi làm video ngắn. Cái dở nhất lại nhiều người xem nhất!
Is it better than a normal job?|Có tốt hơn đi làm bình thường không?|I'm freer, but I work later than I used to.|Tự do hơn, nhưng tôi làm khuya hơn hồi trước.
What is the most important thing?|Điều quan trọng nhất là gì?|Answer quickly, and be nicer than the other shops.|Trả lời nhanh, và dễ thương hơn các tiệm khác.
=homemade:tự làm tại nhà|soap:xà phòng|best seller:món bán chạy nhất|used to:từng (trước kia)|profit:tiền lời|order number:mã đơn hàng
#Khách khó tính|A difficult customer
>I'm not happy! This cake is too small and too sweet!|Tôi không hài lòng! Cái bánh này nhỏ quá mà ngọt quá!|I'm so sorry about that. Let me help you.|Tôi thật sự xin lỗi. Để tôi giúp quý khách.
What was your hardest customer like?|Vị khách khó nhất của bạn thế nào?|He said the cake was too sweet, after he ate it.|Ông chê cái bánh ngọt quá, sau khi đã ăn hết.
What did you say to him?|Bạn nói gì với ông ấy?|I said I was sorry and gave him a smaller one.|Tôi xin lỗi rồi biếu ông cái nhỏ hơn.
Were you angry?|Bạn có bực không?|I was, but a calm voice is stronger than an angry one.|Có, nhưng giọng bình tĩnh mạnh hơn giọng tức giận.
Did he come back?|Ông ấy có quay lại không?|Yes, every Friday. Now he's our most loyal customer.|Có, thứ Sáu nào cũng tới. Giờ ông là khách ruột.
What did that teach you?|Chuyện đó dạy bạn điều gì?|Difficult people are often just hungrier or lonelier than us.|Người khó tính nhiều khi chỉ đói hơn hoặc cô đơn hơn mình.
=loyal:trung thành|complaint:lời phàn nàn|lonely:cô đơn|apologize:xin lỗi|refund:hoàn tiền|in a calm voice:bằng giọng bình tĩnh
#Cà phê Việt đi xa|Vietnamese coffee in the world
>I've heard that Vietnamese coffee is the strongest in the world. Is it true?|Tôi nghe nói cà phê Việt Nam đậm nhất thế giới. Có đúng không?|I think so! One small cup is enough for me.|Tôi nghĩ vậy! Một tách nhỏ là đủ với tôi.
Is Vietnamese coffee famous?|Cà phê Việt Nam có nổi tiếng không?|Yes, we're one of the biggest coffee growers in the world.|Có, mình là một trong những nước trồng cà phê lớn nhất thế giới.
What makes it different?|Nó khác ở chỗ nào?|It's stronger and darker, so a small cup is enough.|Đậm hơn, đen hơn, nên một tách nhỏ là đủ.
How do you drink it?|Bạn uống thế nào?|I drink it with sweet milk and a lot of ice.|Tôi uống với sữa đặc và nhiều đá.
Did you ever see it in another country?|Bạn từng thấy nó ở nước khác chưa?|I saw it in Paris, five times more expensive than at home.|Tôi thấy ở Paris, đắt gấp năm lần ở nhà.
Did you buy one?|Bạn có mua không?|I did. It tasted like home, only smaller.|Có. Uống thấy như ở nhà, chỉ có điều ít hơn.
=grower:người trồng, nước trồng|one of the biggest:một trong những... lớn nhất|taste like home:có vị quê nhà|export:xuất khẩu|coffee filter:phin cà phê|cup:cái tách
#Thương hiệu nước ngoài|Foreign brands here
>Let's talk about foreign brands. Which one do you see the most in your city?|Mình nói về hãng nước ngoài nhé. Ở thành phố bạn thấy hãng nào nhiều nhất?|I see a lot of foreign coffee shops.|Tôi thấy nhiều quán cà phê nước ngoài.
Which foreign brands are popular in your city?|Ở thành phố bạn thương hiệu nước ngoài nào được chuộng?|Fast food and coffee brands are the most popular with teenagers.|Đồ ăn nhanh và cà phê được giới trẻ thích nhất.
Do you like them?|Bạn có thích không?|The chairs are nicer, but our street coffee is better.|Ghế thì đẹp hơn, nhưng cà phê vỉa hè mình ngon hơn.
Why do people go there?|Sao người ta tới đó?|It's cool inside, and you can sit for hours.|Bên trong mát, mà ngồi mấy tiếng cũng được.
Are they bad for small shops?|Có hại cho tiệm nhỏ không?|They make life harder, but also push small shops to improve.|Có làm khó hơn, nhưng cũng ép tiệm nhỏ phải khá lên.
What foreign shop would you like to have here?|Bạn muốn có tiệm nước ngoài nào ở đây?|A bigger bookstore, with softer chairs and free water.|Một nhà sách lớn hơn, ghế êm hơn và nước miễn phí.
=foreign:nước ngoài|teenager:thiếu niên|bookstore:nhà sách|push:đẩy, ép|for hours:hàng mấy tiếng|logo:biểu tượng hãng
#Làm cho công ty nước ngoài|Working for a foreign company
>Imagine you work for a foreign company. What would be the hardest thing for you?|Hãy tưởng tượng bạn làm cho công ty nước ngoài. Điều gì khó nhất với bạn?|The meetings would be the hardest because people speak fast.|Họp là khó nhất vì người ta nói nhanh.
Would you like to work for a foreign company?|Bạn có muốn làm cho công ty nước ngoài không?|Yes, the pay is higher, and I'd use English every day.|Có, lương cao hơn, mà ngày nào cũng dùng tiếng Anh.
What is harder there?|Ở đó có gì khó hơn?|The meetings are earlier, and people speak faster than on TV.|Họp sớm hơn, và người ta nói nhanh hơn trên ti vi.
What is different about the culture?|Văn hóa làm việc có gì khác?|People say no more easily, and nobody gets hurt.|Người ta từ chối dễ hơn, mà chẳng ai tự ái.
What do your friends there say?|Bạn bè làm ở đó nói sao?|They say the coffee is worse, but the holidays are longer.|Họ bảo cà phê dở hơn, nhưng nghỉ lễ dài hơn.
Is your English good enough now?|Tiếng Anh của bạn giờ đủ tốt chưa?|It's good enough to start. Do you think I'm ready?|Đủ để bắt đầu. Bạn thấy tôi sẵn sàng chưa?
=the pay:tiền công|culture:văn hóa|get hurt:bị tổn thương, tự ái|holiday:ngày lễ, kỳ nghỉ|good enough:đủ tốt|overseas:ở hải ngoại
#Tiếng Anh khi buôn bán|English for business
>Hello, I'm calling from Australia. I'd like to order two hundred bags. How much is that?|Xin chào, tôi gọi từ Úc. Tôi muốn đặt hai trăm cái túi. Hết bao nhiêu?|Thank you! Let me check the price and call you back.|Cảm ơn bạn! Để tôi xem giá rồi gọi lại nhé.
Do you use English at work?|Bạn có dùng tiếng Anh khi làm việc không?|Yes, some of my customers are from Korea and Australia.|Có, vài khách của tôi từ Hàn Quốc và Úc.
What do you say when you don't understand a number?|Không nghe rõ con số thì bạn nói gì?|I say, sorry, could you write that down for me?|Tôi nói, xin lỗi, bạn viết ra giúp tôi được không?
What is harder, writing or speaking?|Viết với nói, cái nào khó hơn?|Speaking is harder because numbers go by so quickly.|Nói khó hơn, vì con số trôi qua nhanh quá.
What is the most useful sentence you know?|Câu có ích nhất bạn biết là gì?|Let me check and call you back. It saves me every time.|Để tôi kiểm tra rồi gọi lại. Câu đó lần nào cũng cứu tôi.
And the most difficult customer in English?|Còn vị khách khó nhất bằng tiếng Anh?|A man from Scotland. I said yes to everything!|Một ông người Scotland. Ông nói gì tôi cũng ừ!
=australia:nước Úc|korea:Hàn Quốc|go by:trôi qua|write that down:viết cái đó ra|let me check:để tôi kiểm tra|contract:hợp đồng`,
7:`@Du lịch|Travel|du-lich
#Ở sân bay|At the airport
>Good morning! May I see your passport, please? Where are you flying today?|Chào buổi sáng! Cho tôi xem hộ chiếu nhé. Hôm nay anh chị bay đi đâu ạ?|Here you go. I'm flying to Bangkok.|Đây bạn. Tôi bay đi Bangkok.
Good morning. Where are you flying today?|Chào buổi sáng. Hôm nay anh chị bay đi đâu ạ?|I'm flying to Singapore. Here's my passport and my ticket.|Tôi bay đi Singapore. Hộ chiếu và vé của tôi đây.
Did you pack your bags yourself?|Anh chị tự xếp hành lý chứ ạ?|Yes, I did. I finished at two in the morning.|Vâng, tôi tự xếp. Hai giờ sáng mới xong.
Would you like a window seat or an aisle seat?|Anh chị muốn ngồi cạnh cửa sổ hay lối đi?|A window seat, please. I want to see the clouds.|Cho tôi chỗ cạnh cửa sổ. Tôi muốn ngắm mây.
Your bag is two kilos over.|Hành lý quá hai cân ạ.|Sorry! Can I take my shoes out and wear them?|Xin lỗi! Tôi lấy giày ra mang vào chân được không?
That's fine. Your gate is number twelve.|Được ạ. Cửa ra máy bay số mười hai.|Thank you. Is it on the left, next to the coffee shop?|Cảm ơn bạn. Bên trái, cạnh quán cà phê phải không?
=passport:hộ chiếu|window seat:ghế cạnh cửa sổ|aisle:lối đi|gate:cửa ra máy bay|boarding pass:thẻ lên máy bay|luggage:hành lý
#Qua cửa nhập cảnh|At immigration
>Welcome. What is the purpose of your visit?|Chào mừng bạn. Mục đích chuyến đi của bạn là gì?|I'm here on vacation with my family.|Tôi đi nghỉ cùng gia đình.
What is the purpose of your visit?|Mục đích chuyến đi của bạn là gì?|I'm here on vacation with two friends from work.|Tôi đi nghỉ cùng hai người bạn chỗ làm.
How long are you staying?|Bạn ở lại bao lâu?|I'm staying for six days. I fly home next Sunday.|Tôi ở sáu ngày. Chủ nhật tới tôi bay về.
Where are you staying?|Bạn ở đâu?|At a small hotel near the river. Here's the address.|Ở một khách sạn nhỏ gần sông. Địa chỉ đây ạ.
Have you been here before?|Bạn từng tới đây chưa?|Yes, I came here two years ago, and I loved the food.|Rồi, hai năm trước tôi có tới, và mê đồ ăn ở đây.
Do you have anything to declare?|Bạn có gì cần khai báo không?|Just some dried fruit and a lot of coffee.|Chỉ có ít trái cây sấy và rất nhiều cà phê.
=vacation:kỳ nghỉ|purpose:mục đích|declare:khai báo|visa:thị thực|customs:hải quan|stay for:ở lại (bao lâu)
#Nhận phòng khách sạn|Checking in at a hotel
>Good evening, and welcome to our hotel! Do you have a reservation?|Chào buổi tối, mời quý khách vào! Quý khách đặt phòng chưa ạ?|Yes, I booked a room for three nights.|Rồi, tôi đặt phòng ba đêm.
Good evening. Do you have a reservation?|Chào buổi tối. Quý khách đã đặt phòng chưa ạ?|Yes, I booked a room for two nights under Tran.|Rồi, tôi đặt phòng hai đêm, tên Trần.
I found it. May I see your ID?|Tôi thấy rồi ạ. Cho tôi xem giấy tờ nhé?|Sure, here you go. Does the room have a view?|Đây bạn. Phòng có nhìn ra cảnh gì không?
You can see the garden from the bed.|Nằm trên giường là thấy vườn ạ.|That sounds perfect. And what time do you serve breakfast?|Nghe tuyệt quá. Mấy giờ thì phục vụ bữa sáng?
From six thirty to ten, on the first floor.|Từ sáu rưỡi tới mười giờ, ở tầng một ạ.|Great. Could you wake me up at seven, please?|Tốt quá. Bảy giờ bạn gọi tôi dậy được không?
Of course. Here is your key.|Dạ được. Chìa khóa của quý khách đây.|Thank you. We drove all day, so I can't wait to sleep.|Cảm ơn bạn. Chúng tôi lái xe cả ngày nên chỉ mong được ngủ.
=check in:nhận phòng|view:quang cảnh|key:chìa khóa|ID:giấy tờ tùy thân|check out:trả phòng|front desk:quầy lễ tân
#Phòng có vấn đề|A problem with the room
>Good evening, this is the front desk. Is everything all right with your room?|Chào buổi tối, lễ tân đây ạ. Phòng của quý khách ổn cả chứ?|I'm afraid not. The shower doesn't have hot water.|Tiếc là không. Vòi sen không có nước nóng.
Front desk, how can I help you?|Lễ tân xin nghe, tôi giúp gì được ạ?|Hi, this is room twelve. The shower doesn't have hot water.|Chào bạn, phòng mười hai đây. Vòi sen không có nước nóng.
I'm sorry. Did you turn it to the left?|Xin lỗi quý khách. Quý khách vặn sang trái chưa ạ?|I tried left, right, and even asking it nicely.|Tôi vặn trái, vặn phải, năn nỉ nó cũng rồi.
I'll send someone up. Anything else?|Tôi cho người lên ngay. Còn gì nữa không ạ?|There was a very loud party next door last night.|Tối qua phòng bên tiệc tùng ồn lắm.
Would you like to move to a quieter room?|Quý khách có muốn đổi phòng yên hơn không?|Yes, please. Something on a higher floor would be great.|Có chứ. Tầng cao hơn thì tuyệt.
Room forty is ready now, and breakfast is on us.|Phòng bốn mươi sẵn rồi, và chúng tôi mời bữa sáng ạ.|That's very kind. You just saved our vacation.|Tốt quá. Bạn vừa cứu kỳ nghỉ của chúng tôi đấy.
=hot water:nước nóng|send someone up:cho người lên|on a higher floor:ở tầng cao hơn|next door party:tiệc phòng bên|maid:nhân viên dọn phòng|out of order:bị hỏng, không dùng được
#Hỏi đường|Asking for directions
>Hi there! You're looking at that map upside down. Where do you want to go?|Chào bạn! Bạn đang cầm ngược bản đồ kìa. Bạn muốn tới đâu?|Oh! I want to go to the old church.|Ôi! Tôi muốn tới nhà thờ cổ.
You look lost. Can I help you?|Trông bạn như bị lạc. Tôi giúp được không?|Yes, please! How do I get to the old church?|Vâng, giúp tôi với! Đường nào tới nhà thờ cổ ạ?
Go straight, and turn right at the bank.|Đi thẳng, tới ngân hàng thì rẽ phải.|Okay, turn right at the bank. And what comes after that?|Vâng, tới ngân hàng rẽ phải. Rồi sau đó thì sao ạ?
Then walk two blocks. It's across from the school.|Rồi đi hai dãy nhà. Nó đối diện trường học.|Across from the school. Is it far on foot?|Đối diện trường học. Đi bộ có xa không ạ?
About ten minutes. Where did you start?|Chừng mười phút. Bạn đi từ đâu tới?|I left my hotel an hour ago. It's behind you, I think.|Tôi rời khách sạn một tiếng trước. Hình như nó ngay sau lưng bạn.
That's the hotel right there!|Khách sạn đó ngay kia kìa!|So I walked in a big circle! Thank you so much.|Vậy là tôi đi một vòng tròn to! Cảm ơn bạn nhiều.
=go straight:đi thẳng|turn right:rẽ phải|across from:đối diện|block:dãy nhà|on foot:đi bộ|church:nhà thờ
#Kể một chuyến đi|A trip I remember
>I love travel stories. Where did you go on your best trip?|Tôi mê chuyện đi đây đi đó. Chuyến hay nhất của bạn là đi đâu?|I went to Da Lat with my cousins last summer.|Hè năm ngoái tôi đi Đà Lạt với mấy anh em họ.
Where did you go on your last trip?|Chuyến gần nhất bạn đi đâu?|Last summer, I went to Da Lat with my cousins.|Hè năm ngoái tôi đi Đà Lạt với mấy anh em họ.
How did you travel?|Các bạn đi bằng gì?|We took a night bus and arrived at five in the morning.|Chúng tôi đi xe đêm, năm giờ sáng thì tới.
Where did you stay?|Các bạn ở đâu?|We stayed in a wooden house on top of a hill.|Chúng tôi ở một căn nhà gỗ trên đỉnh đồi.
What did you see there?|Ở đó các bạn thấy gì?|We saw pine trees, flowers, and a lot of fog.|Chúng tôi thấy rừng thông, hoa và rất nhiều sương mù.
What was the best moment?|Lúc nào vui nhất?|We drank hot soy milk in the cold and told ghost stories.|Chúng tôi uống sữa đậu nành nóng giữa trời lạnh và kể chuyện ma.
=arrive:đến nơi|hill:ngọn đồi|pine tree:cây thông|fog:sương mù|ghost story:chuyện ma|on top of:trên đỉnh
#Đi biển|A trip to the beach
>Let's go to the beach in our heads. What was the last beach you saw?|Mình tưởng tượng ra biển nhé. Bãi biển gần nhất bạn tới là đâu?|I went to a small beach near Da Nang.|Tôi tới một bãi nhỏ gần Đà Nẵng.
When did you last go to the beach?|Lần gần nhất bạn đi biển là khi nào?|I went two weeks ago, and I still have sand in my bag.|Hai tuần trước, và trong túi tôi vẫn còn cát.
What did you do there?|Bạn làm gì ở đó?|I swam in the morning and slept under a tree at noon.|Sáng tôi bơi, trưa ngủ dưới gốc cây.
Did you get burned?|Bạn có bị cháy nắng không?|Yes, only my left arm. I read a book on one side.|Có, mỗi tay trái. Tôi nằm nghiêng một bên đọc sách.
What did you eat?|Bạn ăn gì?|We bought fish from the boats and grilled it on the beach.|Chúng tôi mua cá từ thuyền rồi nướng ngay bãi biển.
Did you want to come home?|Bạn có muốn về không?|No. On the last day, we missed the bus on purpose.|Không. Ngày cuối chúng tôi cố tình lỡ xe.
=sand:cát|get burned:bị cháy nắng|noon:buổi trưa|boat:con thuyền|on purpose:cố ý|sunscreen:kem chống nắng
#Lên núi|In the mountains
>Let's talk about mountains. What was the highest place you ever stood on?|Mình nói về núi nhé. Nơi cao nhất bạn từng đứng là đâu?|I stood on a mountain near Sa Pa.|Tôi từng đứng trên một ngọn núi gần Sa Pa.
Do you like mountains or beaches better?|Bạn thích núi hay biển hơn?|Mountains, because the air was so fresh last time.|Núi, vì lần trước không khí trong lành lắm.
Which mountain did you climb?|Bạn leo núi nào?|We climbed a small one near Sa Pa in October.|Tháng Mười chúng tôi leo một ngọn nhỏ gần Sa Pa.
Was it hard?|Có vất vả không?|The first hour was fine. After that, I talked to my knees.|Giờ đầu thì ổn. Sau đó tôi phải nói chuyện với hai đầu gối.
Who did you meet on the way?|Trên đường bạn gặp ai?|We met a grandmother with a heavy basket. She passed us twice!|Chúng tôi gặp một bà cụ gùi nặng. Bà vượt chúng tôi hai lần!
What did you see at the top?|Lên đỉnh bạn thấy gì?|There was a sea of clouds below us, and nobody spoke.|Dưới chân là cả một biển mây, và không ai nói gì.
=climb:leo|knee:đầu gối|below:bên dưới|at the top:trên đỉnh|path:lối mòn|cloud:đám mây
#Đồ mang theo|What I pack
>We leave tomorrow morning! What did you put in your bag?|Sáng mai mình đi rồi! Bạn cho gì vào túi rồi?|I packed two shirts, some socks, and a hat.|Tôi xếp hai cái áo, ít tất và một cái mũ.
How do you pack for a trip?|Bạn xếp đồ đi chơi thế nào?|I put everything on the bed, and then I take half away.|Tôi bày hết lên giường rồi bỏ lại một nửa.
What do you always bring?|Bạn luôn mang gì?|I always bring medicine, a charger, and an extra pair of socks.|Tôi luôn mang thuốc, cục sạc và một đôi tất dự phòng.
What did you forget last time?|Lần trước bạn quên gì?|I forgot my toothbrush, but I remembered three hats.|Tôi quên bàn chải, mà lại nhớ mang ba cái mũ.
So what did you do without it?|Thế không có nó bạn làm sao?|I ran to a shop in my slippers at midnight.|Nửa đêm tôi mang dép lê chạy ra tiệm.
Big suitcase or small backpack?|Va li to hay ba lô nhỏ?|A small backpack. Last year, I carried a suitcase up six floors.|Ba lô nhỏ. Năm ngoái tôi vác va li lên sáu tầng lầu.
=suitcase:va li|backpack:ba lô|toothbrush:bàn chải đánh răng|socks:đôi tất|extra:thêm, dự phòng|travel light:đi gọn nhẹ
#Lên kế hoạch chuyến đi|Planning a trip
>I have four free days next month. Where should we go together?|Tháng sau tôi rảnh bốn ngày. Mình đi đâu cùng nhau nhỉ?|Let's go to the beach. I went there in March, and I loved it.|Đi biển đi. Tháng Ba tôi đi rồi và mê luôn.
Where should we go for our next trip?|Chuyến tới mình đi đâu?|How about Phu Quoc? My sister went there and loved it.|Phú Quốc nhé? Chị tôi đi rồi và mê luôn.
When is the best time to go?|Đi lúc nào đẹp nhất?|She went in March. The sea was calm, and it didn't rain.|Chị tôi đi tháng Ba. Biển lặng và không mưa.
How much did she spend?|Chị ấy tiêu hết bao nhiêu?|She spent about six million for four days, with the flight.|Chừng sáu triệu cho bốn ngày, gồm cả vé máy bay.
Who will plan everything?|Ai lên kế hoạch?|I planned the last one, and we slept at a bus station.|Lần trước tôi lo, và cả bọn ngủ ở bến xe.
So it's my turn?|Vậy lần này tới tôi à?|Yes, please. I'll bring the snacks and say thank you a lot.|Ừ, nhờ bạn. Tôi lo đồ ăn vặt và nói cảm ơn thật nhiều.
=flight:chuyến bay|my turn:lượt tôi|bus station:bến xe|how about:hay là...|schedule:lịch trình|book early:đặt sớm
#Giới thiệu Việt Nam|Showing people my country
>Hi! I just arrived in Vietnam. What should I see first?|Chào bạn! Tôi vừa tới Việt Nam. Tôi nên xem gì trước?|You should walk around the old streets in Hanoi.|Bạn nên đi dạo khu phố cổ ở Hà Nội.
I'm visiting Vietnam next month. Where should I start?|Tháng sau tôi sang Việt Nam. Nên bắt đầu từ đâu?|Start in Hanoi, in the old streets near the lake.|Bắt đầu ở Hà Nội, trong khu phố cổ gần hồ.
What can I do there?|Ở đó làm gì được?|Sit on a tiny chair, drink coffee, and watch the street.|Ngồi ghế nhỏ xíu, uống cà phê và ngắm phố.
Then where?|Rồi đi đâu nữa?|Take the train down to Hue. I did that at twenty.|Đi tàu xuống Huế. Hồi hai mươi tuổi tôi đi như thế.
Why the train?|Sao lại là tàu?|The train ran next to the sea, and I forgot my phone.|Tàu chạy sát biển, tới mức tôi quên cả điện thoại.
Is it easy to cross the street?|Qua đường có dễ không?|Walk slowly, don't stop, and smile. It worked for me!|Đi chậm, đừng dừng, và mỉm cười. Tôi làm thế và ổn cả!
=hanoi:Hà Nội|lake:hồ|local people:người địa phương|by train:bằng tàu hỏa|tourist:khách du lịch|souvenir:quà lưu niệm
@Đi lại|Getting around|di-lai
#Xe máy của tôi|My motorbike
>Let's talk about motorbikes. When did you learn to ride one?|Mình nói về xe máy nhé. Bạn biết chạy từ khi nào?|I learned when I was eighteen. My father taught me.|Tôi biết chạy năm mười tám tuổi. Bố dạy tôi.
How did you get your motorbike?|Chiếc xe máy của bạn từ đâu mà có?|My father gave it to me when I started college.|Bố cho tôi khi tôi vào đại học.
How old is it now?|Giờ nó bao nhiêu tuổi?|It's fifteen, and it coughed all winter like an old man.|Mười lăm năm, và cả mùa đông nó ho như ông cụ.
What is the longest ride you took?|Chuyến dài nhất bạn từng đi?|I rode to my hometown, two hundred kilometers in the rain.|Tôi chạy về quê, hai trăm cây số trong mưa.
Did anything go wrong?|Có trục trặc gì không?|I got a flat tire next to a rice field at sunset.|Tôi bị xịt lốp cạnh đồng lúa lúc hoàng hôn.
Who helped you?|Ai giúp bạn?|A farmer did. He fixed it and gave me tea.|Một bác nông dân. Bác vá xe rồi mời tôi uống trà.
=college:trường đại học|flat tire:lốp xịt|sunset:hoàng hôn|cough:ho|ride:cuốc xe; lái|engine:động cơ
#Đi xe buýt|Taking the bus
>Excuse me, does this bus stop near the hospital?|Xin lỗi, xe buýt này có dừng gần bệnh viện không?|Yes, it does. Get off at the third stop.|Có. Bạn xuống ở trạm thứ ba nhé.
Excuse me, does this bus go to the city center?|Xin lỗi, xe này có vào trung tâm không?|Yes, it does. Get off at the sixth stop.|Có. Xuống ở trạm thứ sáu nhé.
How much is the ticket?|Vé bao nhiêu?|It was seven thousand yesterday, so bring some small money.|Hôm qua là bảy nghìn, nên bạn mang tiền lẻ nhé.
Do you take this bus often?|Bạn có hay đi xe này không?|I took it every day for three years in college.|Hồi đại học ba năm liền ngày nào tôi cũng đi.
What was it like?|Hồi đó thế nào?|I read forty books, standing up, with one hand on the bar.|Tôi đọc bốn mươi cuốn sách, toàn đứng, một tay bám thanh.
Did you ever miss your stop?|Bạn có lần nào đi quá trạm không?|Once. I fell asleep and woke up beside a lake.|Một lần. Tôi ngủ quên rồi tỉnh dậy bên một cái hồ.
=get off:xuống xe|get on:lên xe|bus stop:trạm xe buýt|small money:tiền lẻ|beside:bên cạnh|miss my stop:đi quá trạm
#Gọi xe|Calling a ride
>Hello, I'm your driver. I'm in front of the building, but I can't see you. Where are you?|Chào bạn, tôi là tài xế. Tôi đang trước tòa nhà mà không thấy bạn. Bạn ở đâu?|I'm next to the coffee shop. I have a red bag.|Tôi ở cạnh quán cà phê. Tôi đeo túi đỏ.
Hi, are you going to the airport?|Chào bạn, bạn ra sân bay phải không?|Yes, I am. I'm the one with the yellow suitcase.|Vâng. Tôi là người có va li màu vàng.
Which street should we take?|Mình đi đường nào ạ?|Take the river road, please. Le Loi was jammed this morning.|Đi đường ven sông nhé. Sáng nay đường Lê Lợi kẹt cứng.
What time is your flight?|Mấy giờ bạn bay?|It's at nine, and I left the house too late.|Chín giờ, mà tôi ra khỏi nhà trễ quá.
Don't worry. Where did you come from?|Đừng lo. Bạn từ đâu tới?|I came here from Can Tho for my best friend's wedding.|Tôi từ Cần Thơ lên dự đám cưới bạn thân.
Here we are, with ten minutes to spare!|Tới rồi, còn dư mười phút đấy!|You're the best driver in the city. Have a good day!|Bạn là tài xế giỏi nhất thành phố. Chúc một ngày vui nhé!
=jammed:kẹt cứng|to spare:còn dư|wedding:đám cưới|Here we are:tới nơi rồi|passenger:hành khách|drop someone off:thả ai xuống
#Đi tàu hỏa|A train ride
>Let's talk about trains. When was your last train ride?|Mình nói về tàu hỏa nhé. Lần gần nhất bạn đi tàu là khi nào?|I took a night train to Hue two years ago.|Hai năm trước tôi đi tàu đêm ra Huế.
Have you ever taken a night train?|Bạn đi tàu đêm bao giờ chưa?|Yes, I took one from Saigon to Da Nang last fall.|Rồi, mùa thu trước tôi đi từ Sài Gòn ra Đà Nẵng.
Who was in your cabin?|Khoang của bạn có những ai?|There was a soldier, a grandmother, and a chicken in a box.|Có một anh lính, một bà cụ và một con gà trong thùng.
Did you sleep?|Bạn có ngủ được không?|I slept a little, but the chicken didn't.|Tôi ngủ được chút ít, còn con gà thì không.
What did you see in the morning?|Sáng ra bạn thấy gì?|I opened the curtain and saw the sun over the sea.|Tôi kéo rèm và thấy mặt trời trên biển.
Is it better than flying?|Có hay hơn đi máy bay không?|It was slower, but I remember every hour of it.|Chậm hơn, nhưng tôi nhớ từng giờ của chuyến đó.
=cabin:khoang tàu|soldier:người lính|night train:tàu đêm|railway:đường sắt|platform:sân ga|every hour of it:từng giờ một
#Lỡ chuyến|I missed it
>Oh no, the bus just left without us! Did this ever happen to you before?|Chết rồi, xe buýt vừa chạy mất! Bạn bị vậy lần nào chưa?|Yes, I missed a train by two minutes last year.|Rồi, năm ngoái tôi trễ tàu có hai phút.
Why are you still here? Wasn't your train at six?|Sao bạn còn ở đây? Tàu sáu giờ mà?|It left at six. I arrived at two minutes past six.|Tàu chạy lúc sáu giờ. Tôi tới lúc sáu giờ hai phút.
Oh no! What happened?|Ôi không! Sao vậy?|I went to the wrong platform and waved at the wrong train.|Tôi ra nhầm sân ga rồi vẫy nhầm tàu.
When is the next one?|Chuyến sau mấy giờ?|There's one at ten, so I bought another ticket.|Có chuyến mười giờ, nên tôi mua vé khác rồi.
What will you do for four hours?|Bốn tiếng thì bạn làm gì?|I found a nice coffee shop, and I made a friend there.|Tôi tìm được quán xinh, và quen một người bạn mới ở đó.
So it wasn't all bad?|Vậy cũng không tệ lắm?|No. We talked so much that I almost missed the ten o'clock!|Ừ. Nói chuyện mải quá, suýt lỡ luôn chuyến mười giờ!
=another ticket:vé khác|so much that:nhiều đến mức|almost missed:suýt lỡ|depart:khởi hành|delay:sự trễ giờ|past six:hơn sáu giờ
#Kẹt xe|Stuck in traffic
>Sorry I'm late! The traffic was terrible. How was it on your way here?|Xin lỗi tôi tới trễ! Đường kẹt quá. Lúc bạn tới đây thì sao?|It was bad. I sat on the bridge for half an hour.|Kẹt lắm. Tôi ngồi trên cầu nửa tiếng.
You're late again. Was it the traffic?|Bạn lại trễ rồi. Kẹt xe à?|Yes, I sat on the bridge for forty minutes.|Ừ, tôi ngồi trên cầu bốn mươi phút.
What was the problem?|Vướng chuyện gì vậy?|A truck lost its oranges, and everybody stopped to help.|Một xe tải làm đổ cam, và ai cũng dừng lại nhặt giúp.
What did you do while you waited?|Lúc chờ bạn làm gì?|I ate two of the oranges and listened to a podcast.|Tôi ăn hai quả cam và nghe podcast.
What time is the traffic worst?|Mấy giờ kẹt nhất?|It's worst between five and six, near the market.|Từ năm tới sáu giờ, gần chợ là tệ nhất.
Can you leave earlier?|Bạn đi sớm hơn được không?|I tried that last week, and everybody else did, too.|Tuần trước tôi thử rồi, mà ai cũng làm y vậy.
=traffic jam:vụ kẹt xe|truck:xe tải|bridge:cây cầu|podcast:chương trình nghe|rush hour:giờ cao điểm|everybody else:mọi người khác
#Hỏng xe giữa đường|My bike broke down
>Hello? You sound worried. What happened to your motorbike?|A lô? Nghe giọng bạn lo lắng. Xe bạn bị sao vậy?|It stopped in the middle of the street.|Nó chết máy ngay giữa đường.
Where are you? The movie starts in ten minutes!|Bạn đâu rồi? Mười phút nữa phim chiếu!|My bike broke down in front of the hospital.|Xe tôi hỏng ngay trước bệnh viện.
What's wrong with it?|Nó bị sao?|It made a strange noise, and then it just stopped.|Nó kêu lạ lắm, rồi dừng luôn.
Did you run out of gas?|Bạn hết xăng à?|No, I filled it up this morning. I checked that first.|Không, sáng nay tôi đổ đầy rồi. Tôi xem cái đó trước tiên.
Is there a repair shop near you?|Gần đó có tiệm sửa không?|There's one around the corner. I pushed it there.|Có một tiệm ngay góc đường. Tôi dắt xe tới rồi.
Should I go in without you?|Hay tôi vào xem trước nhé?|Yes, and tell me the story later. Save me some popcorn!|Ừ, rồi kể tôi nghe sau. Chừa tôi ít bỏng ngô nhé!
=break down:hỏng giữa đường|run out of:hết sạch|fill up:đổ đầy|around the corner:ngay góc đường|mechanic:thợ sửa xe|strange noise:tiếng kêu lạ
#Học lái xe|Learning to drive
>Let's talk about driving. Who taught you, and were they scared?|Mình nói về lái xe nhé. Ai dạy bạn, và người đó có sợ không?|My uncle taught me. He was very scared.|Chú dạy tôi. Chú sợ lắm.
Did you pass your driving test?|Bạn thi lái đậu chưa?|I passed on my third try, last Tuesday morning.|Lần thứ ba thì đậu, sáng thứ Ba tuần trước.
What went wrong the first time?|Lần đầu sai ở đâu?|I drove perfectly, but I forgot to turn on the lights.|Tôi lái chuẩn, nhưng quên bật đèn.
And the second time?|Còn lần hai?|I stopped so slowly that a bicycle passed me.|Tôi dừng chậm tới mức một chiếc xe đạp vượt qua.
Who taught you to drive?|Ai dạy bạn lái?|My uncle did. He held the door with both hands.|Chú tôi. Chú bám cửa bằng cả hai tay.
Where did you drive first?|Bạn lái đi đâu đầu tiên?|I drove my grandparents to the lake. They prayed the whole way.|Tôi chở ông bà ra hồ. Ông bà cầu nguyện suốt đường.
=bicycle:xe đạp|third try:lần thử thứ ba|pray:cầu nguyện|hold:nắm, giữ|license:bằng lái|the whole way:suốt quãng đường
#An toàn trên đường|Staying safe on the road
>Let's talk about safety. What did you do today to stay safe on the road?|Mình nói về an toàn nhé. Hôm nay đi đường bạn đã làm gì để giữ an toàn?|I wore my helmet, and I drove slowly.|Tôi đội mũ bảo hiểm và chạy chậm.
Did you ever have an accident?|Bạn từng bị tai nạn chưa?|A small one. I fell at a corner with sand on it.|Một vụ nhỏ. Tôi ngã ở khúc cua có cát.
Were you hurt?|Bạn có bị thương không?|I cut my knee, but my helmet saved my head.|Tôi xước đầu gối, nhưng cái mũ đã cứu cái đầu.
What did you change after that?|Sau đó bạn thay đổi gì?|I slowed down, and I bought a better helmet the same day.|Tôi chạy chậm lại, và mua mũ tốt hơn ngay hôm đó.
What scares you on the road?|Trên đường bạn sợ gì?|People who text and ride at the same time.|Người vừa nhắn tin vừa chạy xe.
What do you tell your family?|Bạn dặn gia đình điều gì?|I tell them, late is fine. Just come home.|Tôi dặn, trễ cũng được. Miễn là về tới nhà.
=accident:tai nạn|corner:góc, khúc cua|text and ride:vừa nhắn tin vừa chạy xe|seat belt:dây an toàn|speed:tốc độ|come home:về nhà
#Tàu điện và đi bộ|The metro and my feet
>How did you come here today? By metro, by bike, or on foot?|Hôm nay bạn tới đây bằng gì? Tàu điện, xe hay đi bộ?|I came on foot because it was cool this morning.|Tôi đi bộ vì sáng nay trời mát.
Did you try the new metro?|Bạn thử tàu điện mới chưa?|Yes, I went on the first day with half the city.|Rồi, tôi đi ngay ngày đầu cùng nửa thành phố.
How was it?|Thấy sao?|It was fast, clean, and cold like a fridge.|Nhanh, sạch và lạnh như tủ lạnh.
How did you get to the station?|Bạn ra ga bằng gì?|I walked for fifteen minutes under the trees.|Tôi đi bộ mười lăm phút dưới hàng cây.
Did you save time?|Có tiết kiệm được thời gian không?|I saved twenty minutes, and I didn't smell like smoke.|Bớt được hai mươi phút, mà người không ám mùi khói.
Will you sell your motorbike?|Bạn có bán xe máy không?|Not yet. It was with me on too many trips.|Chưa. Nó theo tôi quá nhiều chuyến đi rồi.
=metro:tàu điện|save time:tiết kiệm thời gian|under the trees:dưới hàng cây|public transportation:phương tiện công cộng|line two:tuyến số hai|sidewalk:vỉa hè
@Thành phố|City life|thanh-pho
#Thành phố tôi sống|The city I live in
>Let's talk about your city. How did you come to live there?|Mình nói về thành phố bạn nhé. Sao bạn lại sống ở đó?|I came here to study, and I never left.|Tôi tới đây học rồi ở lại luôn.
How long have you lived in this city?|Bạn sống ở thành phố này bao lâu rồi?|I moved here ten years ago with one bag and a rice cooker.|Tôi tới đây mười năm trước với một cái túi và nồi cơm điện.
What was your first week like?|Tuần đầu của bạn thế nào?|I got lost every day and ate noodles every night.|Ngày nào cũng lạc đường, tối nào cũng ăn mì.
When did it start to feel like home?|Từ khi nào bạn thấy nó như nhà?|It was the day the coffee lady remembered my order.|Là hôm cô bán cà phê nhớ món tôi hay gọi.
What do you love about it?|Bạn yêu gì ở nó?|There's always a light on somewhere, even at three.|Lúc nào cũng có nơi sáng đèn, kể cả ba giờ sáng.
What would you tell a new person?|Bạn sẽ nói gì với người mới tới?|Learn one shortcut and one good soup. You'll be fine.|Biết một đường tắt và một quán canh ngon. Là ổn.
=shortcut:đường tắt|feel like home:thấy như nhà|move here:chuyển tới đây|resident:cư dân|even at three:kể cả lúc ba giờ|somewhere:ở đâu đó
#Công viên|The park
>Let's take a walk in the park. What did you see there last time?|Mình đi dạo công viên nhé. Lần trước bạn thấy gì ở đó?|I saw old men playing chess under the trees.|Tôi thấy mấy cụ ông đánh cờ dưới gốc cây.
Is there a park near you?|Gần nhà bạn có công viên không?|There's a small one behind the post office.|Có một cái nhỏ sau bưu điện.
Who goes there in the morning?|Buổi sáng ai ra đó?|Old men play chess there, and women dance to loud music.|Các cụ ông đánh cờ, các bà nhảy theo nhạc to.
Did you ever join them?|Bạn từng tham gia chưa?|I danced once. An eighty-year-old was better than me.|Tôi nhảy một lần. Một bà tám mươi còn nhảy đẹp hơn tôi.
What happened there last Sunday?|Chủ nhật trước ở đó có gì?|A little boy lost his kite, and ten people chased it.|Một bé trai tuột mất diều, và mười người đuổi theo.
Did they catch it?|Có bắt được không?|Yes, they found it between two trees, and everybody clapped.|Có, nó mắc giữa hai cái cây, và mọi người vỗ tay ầm lên.
=post office:bưu điện|chase:đuổi theo|kite:con diều|clap:vỗ tay|bench:ghế băng|between:ở giữa
#Tiếng ồn thành phố|City noise
>Listen! What can you hear outside right now?|Nghe kìa! Giờ bạn nghe thấy gì ngoài kia?|I can hear motorbikes and my neighbor's music.|Tôi nghe tiếng xe máy và nhạc nhà hàng xóm.
What woke you up this morning?|Sáng nay cái gì đánh thức bạn?|A man sold bread under my window at five.|Năm giờ có người bán bánh mì dưới cửa sổ.
What other noises do you hear?|Bạn còn nghe tiếng gì nữa?|Horns, dogs, and my neighbor's love songs until eleven.|Còi xe, chó sủa, và tình ca nhà bên tới mười một giờ.
Did you ever complain?|Bạn có phàn nàn lần nào chưa?|I went over once. He gave me a microphone.|Tôi sang một lần. Ông ấy đưa tôi cái micro.
And what did you do?|Rồi bạn làm gì?|I sang two songs, and now we're friends.|Tôi hát hai bài, và giờ thành bạn bè.
Do you miss the noise when you're away?|Đi xa bạn có nhớ tiếng ồn không?|Yes, my hometown was so quiet that I couldn't sleep.|Có, quê tôi yên tới mức tôi không ngủ được.
=horn:còi xe|noise:tiếng ồn|go over:sang chơi, qua chỗ ai|be away:đi vắng|earplugs:nút bịt tai|so quiet that:yên tới mức
#Thành phố hay nông thôn|City or countryside
>Let's talk about where you grew up. Was it a city or a small village?|Mình nói về nơi bạn lớn lên nhé. Đó là thành phố hay làng quê?|It was a small village next to a river.|Đó là một ngôi làng nhỏ cạnh con sông.
Did you grow up in the city or the country?|Bạn lớn lên ở thành phố hay quê?|I grew up in the country, next to a river.|Tôi lớn lên ở quê, cạnh một con sông.
What did you do for fun there?|Ở đó bạn chơi gì?|We climbed trees, caught fish, and came home dirty.|Chúng tôi trèo cây, bắt cá, về nhà lấm lem.
Why did you leave?|Sao bạn rời đi?|I left for school, and then I found a job here.|Tôi đi học, rồi tìm được việc ở đây.
What does the city have that the country doesn't?|Thành phố có gì mà quê không có?|It has hospitals, movies, and noodles at midnight.|Có bệnh viện, rạp phim và mì lúc nửa đêm.
Where will you be when you're old?|Về già bạn sẽ ở đâu?|Near that river, I hope. Where did you grow up?|Mong là bên con sông ấy. Còn bạn lớn lên ở đâu?
=grow up:lớn lên|for fun:để vui chơi|rural:thuộc nông thôn|urban:thuộc thành thị|come home dirty:về nhà lấm lem|barn:nhà kho nông trại
#Chỗ tôi thích trong thành phố|My favorite place in the city
>You have one free hour in the city. Where do you go?|Bạn có một tiếng rảnh trong thành phố. Bạn đi đâu?|I go to an old bookstore near the market.|Tôi tới nhà sách cũ gần chợ.
Where do you go when you need a break?|Lúc cần nghỉ ngơi bạn đi đâu?|I go to an old bookstore above a bakery.|Tôi tới một nhà sách cũ trên lầu tiệm bánh.
How did you find it?|Bạn tìm ra nó thế nào?|It rained, I ran inside, and I stayed for three hours.|Trời mưa, tôi chạy vào, rồi ngồi luôn ba tiếng.
What is it like up there?|Trên đó thế nào?|It smells like bread and old paper. A cat sleeps on the poems.|Có mùi bánh mì và giấy cũ. Một con mèo ngủ trên tập thơ.
Who works there?|Ai trông tiệm?|A quiet man who never asked me to buy anything.|Một ông ít nói, chưa bao giờ bảo tôi mua gì.
Did you buy something in the end?|Cuối cùng bạn có mua gì không?|Of course. I bought more there than anywhere else.|Có chứ. Tôi mua ở đó nhiều hơn mọi chỗ khác.
=need a break:cần nghỉ ngơi|above:phía trên|poem:bài thơ|in the end:cuối cùng|anywhere else:bất cứ nơi nào khác|cozy:ấm cúng
#Thành phố thay đổi|A changing city
>Let's go back ten years. What was different on your street?|Mình quay lại mười năm trước nhé. Phố nhà bạn khi đó khác gì?|There were more trees and fewer cars.|Hồi đó nhiều cây hơn và ít xe hơn.
How was this street ten years ago?|Mười năm trước phố này thế nào?|There was a rice field here, and kids played soccer in it.|Ở đây là ruộng lúa, trẻ con đá bóng ngay trong đó.
What is here now?|Giờ ở đây có gì?|Now there's a tall building with a gym on the roof.|Giờ có tòa nhà cao với phòng gym trên nóc.
What disappeared first?|Cái gì biến mất trước?|The old cinema did. I saw my first movie there.|Rạp phim cũ. Tôi xem bộ phim đầu tiên ở đó.
Are the changes good?|Thay đổi có tốt không?|The roads got better, but the trees went away.|Đường tốt hơn, nhưng cây thì mất.
What would you like to keep?|Bạn muốn giữ lại gì?|I'd keep the morning market, exactly as it was.|Tôi muốn giữ chợ sáng, y như ngày xưa.
=tall building:tòa nhà cao|cinema:rạp chiếu phim|go away:biến đi, mất đi|exactly:chính xác, y như|construction:công trình xây dựng|modern:hiện đại
#Thành phố về đêm|The city at night
>It's nine o'clock at night, and we're both free. Where should we go?|Chín giờ tối rồi, cả hai mình đều rảnh. Đi đâu nhỉ?|Let's walk along the canal and eat something hot.|Đi dọc con kênh rồi ăn gì đó nóng đi.
What do you do in the city at night?|Buổi tối ở thành phố bạn làm gì?|Last night, I walked along the canal with my brother.|Tối qua tôi đi dọc con kênh với anh trai.
Who was out so late?|Khuya vậy có ai ngoài đường?|There were students, taxi drivers, and a man with a guitar.|Có sinh viên, tài xế taxi và một anh ôm đàn ghi-ta.
Did you eat anything?|Các bạn có ăn gì không?|We shared a bowl of hot porridge on the sidewalk.|Hai anh em ăn chung tô cháo nóng ở vỉa hè.
Did you feel safe?|Bạn có thấy an toàn không?|Yes, there were lights and people everywhere we went.|Có, đi tới đâu cũng có đèn và người.
What is the city like after two?|Sau hai giờ thành phố ra sao?|It finally goes to sleep. Even the dogs only whisper.|Nó mới chịu ngủ. Tới chó cũng chỉ thì thầm.
=porridge:cháo|whisper:thì thầm|taxi driver:tài xế taxi|night market:chợ đêm|be out late:ở ngoài khuya|city lights:ánh đèn thành phố
#Nơi đông người|In a crowd
>Wow, there are so many people here! Do you like crowds?|Ôi, ở đây đông người quá! Bạn có thích chỗ đông không?|Not really. I got lost in one when I was small.|Không hẳn. Hồi nhỏ tôi từng bị lạc.
Do you like crowded places?|Bạn có thích chỗ đông người không?|Not really. I got lost in a crowd when I was five.|Không hẳn. Năm tuổi tôi từng bị lạc giữa đám đông.
How did you get lost?|Sao bạn lại bị lạc?|I held a stranger's hand and followed her for ten minutes.|Tôi nắm tay một người lạ và đi theo mười phút.
Did she notice?|Cô ấy có để ý không?|She looked down, screamed, and then bought me a balloon.|Cô ấy nhìn xuống, hét lên, rồi mua cho tôi quả bóng bay.
Where was your mother?|Mẹ bạn ở đâu?|She was on the stage. She took the microphone and cried.|Mẹ ở trên sân khấu. Mẹ cầm micro và khóc.
What do you do in crowds now?|Giờ vào chỗ đông bạn làm gì?|I choose a meeting place first, and I look at faces.|Tôi hẹn sẵn một chỗ gặp nhau, và nhìn kỹ mặt người.
=stage:sân khấu|notice:để ý thấy|follow:đi theo|meeting place:chỗ hẹn gặp|push through:chen qua|personal space:khoảng cách riêng
#Giữ thành phố sạch|Keeping the city clean
>Let's talk about clean streets. Who keeps your street clean?|Mình nói về đường phố sạch nhé. Ai giữ sạch con phố nhà bạn?|My neighbors and I clean it on Sundays.|Tôi và hàng xóm dọn vào Chủ nhật.
Is your street clean?|Phố bạn có sạch không?|It's cleaner than last year because we put out more trash cans.|Sạch hơn năm ngoái vì khu tôi đặt thêm thùng rác.
Who started that?|Ai khởi xướng?|A twelve-year-old girl wrote a letter to every house.|Một bé gái mười hai tuổi viết thư gửi từng nhà.
What did the letter say?|Thư viết gì?|It said, my dog eats what you throw on the ground.|Thư viết, chó của cháu ăn phải những gì cô chú vứt xuống đất.
Did people listen?|Mọi người có nghe không?|Yes, forty people came out with brooms that Sunday.|Có, Chủ nhật đó bốn mươi người cầm chổi ra đường.
What did you do?|Bạn làm gì?|I cleaned the wall by the bus stop and met my neighbors.|Tôi cọ bức tường cạnh trạm xe buýt và làm quen hàng xóm.
=broom:cái chổi|ground:mặt đất|put out:đặt ra, bày ra|litter:rác vứt bừa|volunteer:tình nguyện viên|on that Sunday:vào Chủ nhật đó
#Thành phố lý tưởng|A perfect city
>Imagine you can build a new city. What do you build first?|Hãy tưởng tượng bạn được xây một thành phố mới. Bạn xây gì trước?|I build a big park in the middle of it.|Tôi xây một công viên lớn ở chính giữa.
What would your perfect city have?|Thành phố lý tưởng của bạn có gì?|It would have a tree for every person who lives there.|Có một cái cây cho mỗi người sống ở đó.
Did you ever visit a city like that?|Bạn từng tới thành phố nào như vậy chưa?|Yes, I visited one in Japan, and I heard birds downtown.|Rồi, tôi tới một thành phố ở Nhật, giữa trung tâm vẫn nghe chim hót.
How did people move around?|Ở đó người ta đi lại thế nào?|Most of them walked, and the trains came every four minutes.|Phần lớn đi bộ, và bốn phút có một chuyến tàu.
What surprised you?|Điều gì làm bạn bất ngờ?|I dropped my wallet, and somebody ran after me with it.|Tôi đánh rơi ví, và có người chạy theo trả.
What can our city learn from it?|Thành phố mình học được gì?|Start with trees and trains. What would you add?|Bắt đầu từ cây và tàu. Còn bạn muốn thêm gì?
=ideal:lý tưởng|drop:đánh rơi|run after:chạy theo|surprise:làm bất ngờ|pollution:ô nhiễm|move around:đi lại`,
8:`@Sức khỏe|Health|suc-khoe
#Hôm nay tôi không khỏe|I don't feel well
>Hey, you don't look so good today. How do you feel?|Này, hôm nay trông bạn không ổn lắm. Bạn thấy trong người sao?|I feel weak, and my head is hot.|Tôi thấy yếu, mà đầu thì nóng.
You look pale. Are you all right?|Trông bạn xanh xao quá. Bạn ổn không?|Not really. I feel weak, and my whole body aches.|Không ổn lắm. Tôi thấy yếu, người ê ẩm hết.
When did you start feeling like this?|Bạn thấy vậy từ lúc nào?|It started last night, right after I got home from work.|Từ tối qua, ngay sau khi tôi đi làm về.
Do you have a fever?|Bạn có sốt không?|I think so. I feel hot, but my feet are freezing.|Chắc có. Người thì nóng mà chân lạnh ngắt.
You should go home and rest.|Bạn nên về nhà nghỉ đi.|You're right. Could you tell the boss for me, please?|Bạn nói phải. Bạn báo sếp giúp tôi được không?
Of course. Do you need a ride home?|Tất nhiên. Có cần tôi chở về không?|No, I shouldn't ride with you. You might catch it, too.|Thôi, tôi không nên đi chung. Khéo bạn cũng bị lây.
=weak:yếu|ache:đau ê ẩm|fever:cơn sốt|pale:xanh xao|catch a cold:bị cảm|feel sick:thấy không khỏe
#Đi khám bệnh|Seeing a doctor
>Good morning. I'm Doctor Lee. What seems to be the problem?|Chào bạn. Tôi là bác sĩ Lee. Bạn thấy trong người thế nào?|I've had a stomachache since yesterday.|Tôi đau bụng từ hôm qua.
Hello, please sit down. What seems to be the problem?|Chào bạn, mời ngồi. Bạn thấy trong người thế nào?|I've had a stomachache for three days, mostly after meals.|Tôi đau bụng ba ngày nay, chủ yếu sau khi ăn.
Where exactly does it hurt?|Chính xác đau ở đâu?|It hurts right here, and it gets worse when I sit.|Đau ngay đây, và ngồi xuống thì đau hơn.
Are you taking any medicine?|Bạn có đang uống thuốc gì không?|Just vitamins. Should I stop taking them for now?|Chỉ vitamin thôi. Tôi có nên tạm ngưng không ạ?
No, but you shouldn't drink coffee this week.|Không cần, nhưng tuần này bạn không nên uống cà phê.|No coffee for a week? Now I feel really sick!|Cả tuần không cà phê? Giờ thì tôi ốm thật rồi!
Drink warm water, and come back on Friday.|Uống nước ấm, và thứ Sáu quay lại nhé.|Thank you, doctor. What should I eat until then?|Cảm ơn bác sĩ. Từ giờ tới đó tôi nên ăn gì ạ?
=stomachache:đau bụng|exactly here:đúng chỗ này|vitamin:vi-ta-min|symptom:triệu chứng|get worse:nặng hơn|until then:cho tới lúc đó
#Ở hiệu thuốc|At the pharmacy
>Hello, welcome to the pharmacy. What can I do for you?|Chào bạn, mời vào hiệu thuốc. Tôi giúp gì được?|I need something for a bad cough, please.|Cho tôi thuốc trị ho nặng với.
Good afternoon. What do you need?|Chào bạn. Bạn cần gì ạ?|Do you have anything for a bad cough, please?|Có thuốc gì trị ho nặng không ạ?
Is it for you or for a child?|Cho bạn hay cho trẻ em?|It's for my son. He's six, and he can't sleep at night.|Cho con trai tôi. Cháu sáu tuổi, đêm không ngủ được.
Give him this, two spoons a day after food.|Cho cháu uống loại này, ngày hai thìa sau khi ăn.|Two spoons a day, after food. Will it make him sleepy?|Ngày hai thìa, sau khi ăn. Uống có buồn ngủ không ạ?
A little. He shouldn't take it before school.|Hơi hơi. Không nên uống trước giờ đi học.|Good to know. What should I do if he isn't better soon?|May mà biết. Nếu cháu không đỡ thì tôi nên làm gì?
You should take him to a doctor after three days.|Sau ba ngày thì nên đưa cháu đi bác sĩ.|All right. And something for a tired parent, too, please.|Vâng. Cho tôi thêm thứ gì trị phụ huynh mệt mỏi nữa nhé.
=spoon:cái thìa|parent:bố hoặc mẹ|good to know:may mà biết|pill:viên thuốc|side effect:tác dụng phụ|bad cough:ho nặng
#Đau đầu|A headache
>You keep touching your head. Does it hurt?|Bạn cứ sờ lên đầu mãi. Đau à?|Yes, I have a terrible headache today.|Ừ, hôm nay tôi đau đầu kinh khủng.
Why are you holding your head?|Sao bạn ôm đầu thế?|I have a terrible headache. Everything feels too bright.|Tôi đau đầu kinh khủng. Cái gì cũng thấy chói.
Did you drink enough water today?|Hôm nay bạn uống đủ nước chưa?|I had four coffees and no water, so probably not.|Tôi uống bốn ly cà phê, không nước, nên chắc là chưa.
You should close your eyes for a while.|Bạn nên nhắm mắt một lúc.|I should, but I have to finish this page first.|Nên thật, nhưng tôi phải làm xong trang này đã.
The page can wait. Do you get headaches often?|Trang đó để sau. Bạn có hay đau đầu không?|I get one every time I stare at a screen all day.|Cứ nhìn màn hình cả ngày là tôi bị.
Then you should take breaks. Look out the window!|Vậy bạn nên nghỉ giữa giờ. Nhìn ra cửa sổ đi!|I looked. I saw my boss. Now it feels worse.|Tôi nhìn rồi. Tôi thấy sếp. Giờ đau hơn nữa.
=headache:cơn đau đầu|stare at:nhìn chằm chằm|for a while:một lúc|take a break:nghỉ giải lao|probably:có lẽ|painkiller:thuốc giảm đau
#Cảm cúm|A cold or the flu
>Bless you! That's your fifth sneeze. Do you have a cold?|Sống lâu trăm tuổi! Bạn hắt hơi lần thứ năm rồi đấy. Cảm à?|I think so. My throat hurts, too.|Chắc vậy. Tôi còn đau họng nữa.
Your voice sounds strange. Do you have a cold?|Giọng bạn nghe lạ thế. Bạn bị cảm à?|Yes, my nose is running, and my throat feels like sand.|Ừ, tôi sổ mũi, còn họng như có cát.
Is it a cold or the flu?|Cảm thường hay cúm?|Just a cold, I think. I don't have a high fever.|Chắc cảm thường thôi. Tôi không sốt cao.
What are you doing for it?|Bạn chữa thế nào?|I drink hot lemon and honey, and I sleep like a cat.|Tôi uống chanh mật ong nóng, và ngủ như mèo.
Should you be at work today?|Hôm nay bạn có nên đi làm không?|I shouldn't, but I'm sitting far away from everybody.|Không nên, nhưng tôi ngồi cách xa mọi người rồi.
What did your mother tell you to do?|Mẹ bạn dặn làm gì?|She said I should eat porridge with too much green onion.|Mẹ bảo phải ăn cháo với thật nhiều hành.
=flu:bệnh cúm|throat:cổ họng|honey:mật ong|runny nose:sổ mũi|sneeze:hắt hơi|tissue:khăn giấy
#Đau lưng|Back pain
>Why are you standing up to eat? Is something wrong with your back?|Sao bạn đứng ăn thế? Lưng bạn bị sao à?|Yes, it hurts when I sit down.|Ừ, cứ ngồi xuống là đau.
Why are you walking like that?|Sao bạn đi kiểu đó?|My back is killing me. I picked up my son too fast.|Lưng tôi đau quá. Tôi bế con nhanh quá.
Did you put anything on it?|Bạn có chườm gì không?|I put something hot on it, and that felt really good.|Tôi chườm nóng, và thấy dễ chịu lắm.
Do you sit a lot at work?|Đi làm bạn có ngồi nhiều không?|I sit for eight hours, and my chair is older than me.|Tôi ngồi tám tiếng, mà cái ghế còn già hơn tôi.
You should get up every hour.|Mỗi tiếng bạn nên đứng dậy.|I know I should. I set an alarm, and then I ignore it.|Tôi biết là nên. Tôi đặt chuông, rồi lại lờ đi.
What else could help?|Còn gì giúp được nữa?|Swimming helps, and I shouldn't carry a bag on one side.|Bơi thì đỡ, và tôi không nên đeo túi một bên.
=ignore:lờ đi|lie down:nằm xuống|posture:tư thế|on one side:một bên|massage:mát-xa|set an alarm:đặt chuông báo
#Ngủ đủ giấc|Getting enough sleep
>You look sleepy! What time did you go to bed last night?|Trông bạn buồn ngủ quá! Tối qua mấy giờ bạn đi ngủ?|I went to bed at one. I know I shouldn't do that.|Một giờ. Tôi biết là không nên thế.
How much sleep do you get?|Mỗi đêm bạn ngủ được bao nhiêu?|I sleep about six hours, but I should get at least seven.|Tôi ngủ chừng sáu tiếng, nhưng nên ngủ ít nhất bảy.
What keeps you awake?|Cái gì làm bạn khó ngủ?|My phone does. One short video always becomes twenty.|Cái điện thoại. Một video ngắn lúc nào cũng thành hai mươi.
How do you feel the next day?|Hôm sau bạn thấy thế nào?|I feel slow, and I put salt in my coffee yesterday.|Tôi lờ đờ, và hôm qua bỏ muối vào cà phê.
What should you do before bed?|Trước khi ngủ bạn nên làm gì?|I should read a boring book with a warm light.|Tôi nên đọc một cuốn sách chán dưới ánh đèn ấm.
Does that really work?|Có hiệu quả thật không?|It works too well. I've read page one a hundred times.|Hiệu quả quá mức. Trang một tôi đọc cả trăm lần rồi.
=at least:ít nhất|become:trở thành|keep someone awake:làm ai khó ngủ|insomnia:chứng mất ngủ|dream about:mơ về|deep sleep:giấc ngủ sâu
#Ăn uống lành mạnh|Eating well
>Let's talk about healthy food. What should people eat more of?|Mình nói về ăn uống lành mạnh nhé. Người ta nên ăn nhiều gì hơn?|I think people should eat more vegetables.|Tôi nghĩ nên ăn nhiều rau hơn.
Do you eat healthy food?|Bạn có ăn uống lành mạnh không?|On weekdays, yes. On weekends, I eat like a teenager.|Ngày thường thì có. Cuối tuần tôi ăn như thiếu niên.
What did your doctor say?|Bác sĩ nói gì với bạn?|She said I should eat more fish and less fried food.|Bác sĩ bảo nên ăn nhiều cá và bớt đồ chiên.
What is hard to give up?|Món nào khó bỏ?|Fried chicken. I dream about the sound it makes.|Gà rán. Tôi mơ thấy cả tiếng nó giòn rụm.
What small change helped you?|Thay đổi nhỏ nào có ích?|I eat my vegetables first, when I'm the hungriest.|Tôi ăn rau trước, lúc đang đói nhất.
Do you feel any different?|Bạn có thấy khác không?|Yes, I feel lighter, and I don't fall asleep at my desk.|Có, tôi thấy nhẹ người và không ngủ gục ở bàn nữa.
=weekday:ngày thường|fried food:đồ chiên|diet:chế độ ăn|small change:thay đổi nhỏ|protein:chất đạm|a balanced meal:bữa ăn cân bằng
#Bỏ một thói quen xấu|Quitting a bad habit
>Let's talk about bad habits. What is one thing you should stop doing?|Mình nói về thói quen xấu nhé. Có việc gì bạn nên thôi làm?|I should stop eating late at night.|Tôi nên thôi ăn khuya.
Did you ever quit a bad habit?|Bạn từng bỏ được thói quen xấu nào chưa?|Yes. I used to smoke, but I quit two years ago.|Rồi. Tôi từng hút thuốc, và bỏ hai năm rồi.
What made you quit?|Điều gì làm bạn bỏ?|My daughter said my hugs smelled bad. That was enough.|Con gái bảo ôm tôi thấy hôi. Thế là đủ.
Was it difficult?|Có khó không?|The first week was awful. I felt angry at the furniture.|Tuần đầu khổ lắm. Tôi bực cả với bàn ghế.
What helped you the most?|Cái gì giúp nhiều nhất?|I chewed gum, drank water, and called my brother at night.|Tôi nhai kẹo cao su, uống nước, và tối gọi cho anh trai.
What should people know before they start?|Người mới bỏ nên biết điều gì?|They should know that every hour gets a little easier.|Nên biết là cứ mỗi giờ lại dễ hơn một chút.
=quit:bỏ hẳn|smoke cigarettes:hút thuốc lá|hug:cái ôm|chew gum:nhai kẹo cao su|bad habit:thói quen xấu|craving:cơn thèm
#Đi nha sĩ|At the dentist
>Hello! Please have a seat in the big chair. When was your last checkup?|Chào bạn! Mời ngồi lên ghế lớn. Lần khám gần nhất là khi nào?|It was three years ago. I'm a little nervous.|Ba năm trước rồi. Tôi hơi hồi hộp.
Hello. Is this just a checkup today?|Chào bạn. Hôm nay khám định kỳ thôi à?|No, one of my back teeth hurts when I drink cold water.|Không, một cái răng trong đau khi tôi uống nước lạnh.
Open wide, please. Do you eat a lot of candy?|Há to nào. Bạn có ăn nhiều kẹo không?|Ah... No... Well, maybe a little, every day.|A... Không... À, chắc một ít, mỗi ngày.
I can see. There's a small hole here.|Tôi thấy rồi. Có một lỗ nhỏ ở đây.|Oh no. Is it going to hurt? I feel nervous already.|Ôi không. Có đau không ạ? Tôi hồi hộp rồi đây.
You'll feel almost nothing. Raise your hand if it hurts.|Hầu như không đau. Đau thì giơ tay nhé.|Okay. Should I raise it now, just to be safe?|Vâng. Hay tôi giơ luôn cho chắc nhé?
All done! Brush twice a day, and floss.|Xong rồi! Ngày đánh răng hai lần, dùng chỉ nha khoa nhé.|That was fast. I should be brave more often.|Nhanh thật. Tôi nên can đảm thường xuyên hơn.
=dentist:nha sĩ|tooth:cái răng|candy:kẹo|hole:cái lỗ|checkup:khám định kỳ|just to be safe:cho chắc
@Cảm xúc|Feelings|cam-xuc
#Khi tôi vui|When I'm happy
>You have a big smile today! What's the good news?|Hôm nay bạn cười tươi thế! Có tin gì vui à?|My sister had a baby this morning!|Sáng nay chị tôi sinh em bé!
You're smiling! What happened?|Bạn cười tươi thế! Có chuyện gì?|I feel so happy. My sister had a baby this morning.|Tôi vui lắm. Sáng nay chị tôi sinh em bé.
Congratulations! Is it a boy or a girl?|Chúc mừng nhé! Trai hay gái?|A girl, with a lot of hair and a very loud voice.|Con gái, tóc nhiều và giọng to lắm.
How did you hear the news?|Bạn biết tin thế nào?|My mother called at four, laughing and crying together.|Bốn giờ sáng mẹ gọi, vừa cười vừa khóc.
What small things make you happy?|Điều nhỏ nào làm bạn vui?|Clean sheets, warm bread, and a message from an old friend.|Ga giường sạch, bánh mì nóng, và tin nhắn của bạn cũ.
What should I do when I'm this happy?|Khi vui như thế thì nên làm gì?|You should tell someone. Happy news gets bigger that way.|Nên kể cho ai đó. Tin vui kể ra thì vui hơn.
=congratulations:chúc mừng|have a baby:sinh em bé|cheerful:vui vẻ|sheet:ga giường; tờ giấy|small things:những điều nhỏ|joy:niềm vui
#Khi tôi buồn|When I'm sad
>You're a little quiet today. Do you want to tell me about it?|Hôm nay bạn hơi trầm. Muốn kể tôi nghe không?|I feel sad because my best friend moved away.|Tôi buồn vì bạn thân chuyển đi xa.
You're very quiet today. Do you want to talk?|Hôm nay bạn ít nói quá. Muốn kể không?|I feel a little down. My best friend moved away yesterday.|Tôi hơi buồn. Bạn thân tôi chuyển đi hôm qua.
I'm sorry. How long were you neighbors?|Tiếc quá. Hai bạn làm hàng xóm bao lâu?|Eleven years. This morning I knocked on her door by habit.|Mười một năm. Sáng nay tôi còn quen tay gõ cửa nhà bạn ấy.
What do you usually do when you're sad?|Khi buồn bạn hay làm gì?|I clean something. My kitchen is spotless today.|Tôi dọn dẹp. Hôm nay bếp nhà tôi sạch bong.
Should I leave you alone?|Tôi có nên để bạn yên không?|No, please stay. You don't have to say anything.|Không, ở lại đi. Bạn không cần nói gì đâu.
Then I'll make some tea.|Vậy để tôi pha trà.|Thank you. I already feel better than I did an hour ago.|Cảm ơn bạn. Tôi thấy đỡ hơn một tiếng trước rồi.
=feel down:thấy buồn|move away:chuyển đi xa|spotless:sạch bong|leave someone alone:để ai yên|by habit:theo thói quen|comfort someone:an ủi ai
#Căng thẳng|Feeling stressed
>Let's take a deep breath first. What makes you stressed these days?|Mình hít một hơi sâu trước nhé. Dạo này điều gì làm bạn căng thẳng?|I have too much work and not enough sleep.|Tôi nhiều việc quá mà ngủ không đủ.
How are things at work?|Công việc thế nào rồi?|Honestly, I'm stressed. I have three jobs on one desk.|Thật ra tôi căng thẳng lắm. Một bàn mà ba việc.
How do you know when it's too much?|Làm sao bạn biết là quá sức?|I stop laughing, and I start eating with my eyes on the clock.|Tôi hết cười, và ăn mà mắt cứ nhìn đồng hồ.
What do you do about it?|Bạn làm gì?|I walk around the block and count red things.|Tôi đi quanh dãy nhà và đếm những thứ màu đỏ.
Red things? Does that help?|Thứ màu đỏ á? Có đỡ không?|It does. My head gets quiet because it's busy counting.|Có. Đầu tôi yên lại vì nó bận đếm.
You should talk to your boss.|Bạn nên nói chuyện với sếp.|I should, and I will, right after nine red motorbikes.|Nên chứ, và tôi sẽ nói, ngay sau chín chiếc xe máy đỏ.
=stressed:căng thẳng|too much for me:quá sức tôi|count:đếm|deadline:hạn chót|pressure:áp lực|clock:đồng hồ treo
#Lo lắng|When I worry
>I can hear it in your voice. What are you worried about?|Nghe giọng bạn là tôi biết. Bạn đang lo chuyện gì?|I'm worried about my mother's health.|Tôi lo cho sức khỏe của mẹ.
What are you worried about?|Bạn lo chuyện gì?|My mother has a test at the hospital tomorrow morning.|Sáng mai mẹ tôi đi xét nghiệm ở bệnh viện.
Is it something serious?|Có nghiêm trọng không?|The doctor says it isn't, but my stomach doesn't believe him.|Bác sĩ bảo không, nhưng cái bụng tôi không chịu tin.
How is your mother feeling?|Mẹ bạn thấy sao?|She's calm. She's worried about what I should wear!|Mẹ bình tĩnh. Mẹ chỉ lo tôi nên mặc gì!
What can you do tonight?|Tối nay bạn làm gì được?|I should cook something simple and go to bed early.|Tôi nên nấu món gì đơn giản rồi đi ngủ sớm.
Call me tomorrow, will you?|Mai gọi tôi nhé?|I will. It feels lighter now that I've said it out loud.|Tôi sẽ gọi. Nói ra được thấy nhẹ hẳn.
=say it out loud:nói ra thành lời|stomach:cái bụng, dạ dày|believe:tin|medical test:xét nghiệm|anxious:bồn chồn, lo âu|now that:giờ thì (vì đã)
#Tức giận|When I'm angry
>Uh-oh, you look angry. Who did what?|Ôi, trông bạn giận quá. Ai làm gì thế?|Someone took my parking space again!|Lại có người chiếm chỗ đậu xe của tôi!
You closed that door very hard.|Bạn đóng cửa mạnh thế.|I know. I'm so angry that I can't find my keys.|Biết rồi. Tôi giận tới mức không tìm ra chìa khóa.
What made you angry?|Chuyện gì làm bạn giận?|Someone took my parking space and then waved at me.|Có người chiếm chỗ đậu xe của tôi, rồi còn vẫy tay chào.
What did you say to them?|Bạn nói gì với họ?|Nothing. I counted to ten, and then I counted to fifty.|Chẳng nói gì. Tôi đếm tới mười, rồi đếm tới năm mươi.
Should we always hide our anger?|Có nên lúc nào cũng giấu cơn giận không?|No, but we shouldn't speak while it's still driving.|Không, nhưng không nên nói khi nó còn đang cầm lái.
Are you feeling better now?|Giờ bạn đỡ chưa?|A little. The keys were in my hand the whole time.|Đỡ chút. Chìa khóa nằm trong tay tôi suốt từ nãy.
=parking space:chỗ đậu xe|hide:giấu|anger:cơn giận|count to ten:đếm tới mười|the whole time:suốt từ nãy|calm down:bình tĩnh lại
#Tự hào|Feeling proud
>Let's talk about good things you did. What are you proud of this month?|Mình nói về những việc tốt bạn đã làm nhé. Tháng này bạn tự hào về điều gì?|I'm proud because I practiced English every day.|Tôi tự hào vì ngày nào cũng luyện tiếng Anh.
What are you most proud of this year?|Năm nay bạn tự hào nhất điều gì?|I spoke English on the phone for ten whole minutes.|Tôi nói tiếng Anh qua điện thoại tròn mười phút.
Who did you talk to?|Bạn nói với ai?|A hotel in Thailand. They gave us a room with a balcony.|Một khách sạn ở Thái Lan. Họ cho chúng tôi phòng có ban công.
How did you feel after that?|Sau đó bạn thấy thế nào?|My hands were shaking, but I danced in the kitchen.|Tay tôi run, nhưng tôi nhảy múa trong bếp.
Who did you tell first?|Bạn kể cho ai đầu tiên?|I told my father. He asked me to say it again in English.|Tôi kể với bố. Bố bảo nói lại bằng tiếng Anh xem.
Should we be proud of small things?|Có nên tự hào vì chuyện nhỏ không?|We should. Big things are just small things in a line.|Nên chứ. Chuyện lớn chỉ là chuyện nhỏ xếp hàng.
=thailand:Thái Lan|proud of:tự hào về|achieve:đạt được|confidence:sự tự tin|in a line:xếp thành hàng|for ten whole minutes:tròn mười phút
#Cô đơn|Feeling lonely
>Let's talk about quiet evenings. Do you like being alone?|Mình nói về những tối yên tĩnh nhé. Bạn có thích ở một mình không?|Sometimes, but I feel lonely on Sundays.|Đôi khi, nhưng Chủ nhật tôi thấy cô đơn.
Do you ever feel lonely in the city?|Ở thành phố bạn có thấy cô đơn không?|Sometimes, on Sunday evenings, when the street gets quiet.|Đôi khi, tối Chủ nhật, lúc con phố yên dần.
What was the loneliest time for you?|Lúc nào bạn thấy cô đơn nhất?|My first birthday here. I bought a cake for one.|Sinh nhật đầu tiên ở đây. Tôi mua cái bánh cho một người.
What did you do with it?|Bạn làm gì với cái bánh?|I gave half to the guard downstairs, and we sang together.|Tôi cho anh bảo vệ dưới nhà một nửa, và hai người cùng hát.
Is being alone the same as being lonely?|Ở một mình có giống cô đơn không?|No, I feel fine alone with a book and some noodles.|Không, một mình với cuốn sách và bát mì thì tôi thấy ổn.
What should a lonely person do first?|Người cô đơn nên làm gì trước?|They should say hello to one person every day.|Nên chào một người mỗi ngày.
=guard:bảo vệ|downstairs:dưới nhà|the same as:giống như|lonely evening:buổi tối cô đơn|isolated:bị tách biệt|company:sự bầu bạn; công ty
#Nỗi sợ của tôi|What I'm afraid of
>I'll tell you a secret. I'm afraid of the dark. What are you afraid of?|Tôi kể bạn nghe bí mật nhé. Tôi sợ bóng tối. Còn bạn sợ gì?|I'm afraid of snakes and long speeches.|Tôi sợ rắn và sợ phát biểu dài.
What are you afraid of?|Bạn sợ gì?|I'm afraid of snakes, even the ones on television.|Tôi sợ rắn, kể cả rắn trên ti vi.
Did something happen to you?|Bạn từng gặp chuyện gì à?|One fell from a tree onto my uncle's hat. He didn't notice.|Có con rơi từ cây xuống mũ chú tôi. Chú không hay biết.
How did you warn him?|Bạn báo cho chú thế nào?|I couldn't speak, so I pointed at him and danced.|Tôi nói không ra lời, nên cứ chỉ vào chú mà nhảy cẫng.
Is there another fear you hide?|Còn nỗi sợ nào bạn giấu không?|I'm scared of speaking in front of many people.|Tôi sợ nói trước đông người.
What should people do with fear?|Người ta nên làm gì với nỗi sợ?|They should look at it slowly, one small step a day.|Nên nhìn nó từ từ, mỗi ngày một bước nhỏ.
=snake:con rắn|point at:chỉ vào|scared of:sợ|onto:lên trên|spider:con nhện|face your fear:đối mặt nỗi sợ
#Hào hứng|I can't wait
>You can't stop moving! What are you so excited about?|Bạn đứng ngồi không yên! Có gì mà háo hức thế?|My brother is coming home tomorrow!|Mai em trai tôi về nhà!
Why can't you sit still?|Sao bạn ngồi không yên thế?|I'm so excited! My brother is coming home tomorrow.|Tôi háo hức quá! Mai em trai tôi về.
How long was he away?|Cậu ấy đi bao lâu?|He was in Germany for four years. He left as a boy.|Bốn năm ở Đức. Lúc đi còn là một cậu nhóc.
What are you going to do first?|Việc đầu tiên bạn định làm là gì?|I'm going to feed him. My mother has cooked since Monday.|Cho nó ăn. Mẹ tôi nấu từ thứ Hai tới giờ.
Will you recognize him?|Bạn có nhận ra cậu ấy không?|He says he has a beard now. I feel nervous and happy.|Nó bảo giờ có râu rồi. Tôi vừa hồi hộp vừa vui.
You should get some sleep tonight.|Tối nay bạn nên ngủ một chút đi.|I should, but I already know I won't.|Nên thật, nhưng tôi biết chắc là không ngủ được.
=sit still:ngồi yên|germany:nước Đức|beard:bộ râu|recognize:nhận ra|look forward to:mong chờ|as a boy:khi còn là cậu bé
#Cho lời khuyên|Giving advice
>I need your advice. My coworker plays loud music all day. What should I do?|Tôi cần lời khuyên của bạn. Đồng nghiệp mở nhạc to cả ngày. Tôi nên làm gì?|You should talk to them over coffee.|Bạn nên nói chuyện với người ta bên ly cà phê.
Can I ask you something? My friend never answers my messages.|Hỏi bạn chút nhé? Bạn tôi chẳng bao giờ trả lời tin nhắn.|Did something happen between you two before that?|Trước đó giữa hai người có chuyện gì à?
I forgot her birthday last week.|Tuần trước tôi quên sinh nhật cô ấy.|Ah. Then you should call her, not text her.|À. Vậy bạn nên gọi, đừng nhắn.
What should I say?|Tôi nên nói gì?|Just say you're sorry. You shouldn't explain too much.|Cứ nói xin lỗi. Không nên giải thích dài dòng.
Should I buy her a big gift?|Có nên mua quà to không?|No, a big gift feels like a payment. Bring a small cake.|Không, quà to giống như trả nợ. Mang cái bánh nhỏ thôi.
You're good at this!|Bạn giỏi chuyện này thật!|I've forgotten many birthdays. It's my best subject.|Tôi quên nhiều sinh nhật lắm. Đó là môn tủ của tôi.
=if I were you:nếu tôi là bạn|between us:giữa chúng ta|explain too much:giải thích dài dòng|suggest:gợi ý|make things worse:làm mọi chuyện tệ hơn|listen carefully:nghe kỹ
#Biết ơn|Being thankful
>Let's end the day well. What are you thankful for today?|Mình kết thúc ngày thật đẹp nhé. Hôm nay bạn biết ơn điều gì?|I'm thankful for a good meal with my family.|Tôi biết ơn bữa cơm ngon cùng gia đình.
What are you thankful for today?|Hôm nay bạn biết ơn điều gì?|I'm thankful for the rain. It gave us a slow morning.|Tôi biết ơn cơn mưa. Nhờ nó sáng nay thong thả.
Who should you thank more often?|Bạn nên cảm ơn ai thường xuyên hơn?|My whole family, because they put up with me every day.|Cả nhà tôi, vì ngày nào họ cũng chịu đựng tôi.
How do you show it?|Bạn thể hiện thế nào?|I make their coffee the way they like it.|Tôi pha cà phê đúng kiểu từng người thích.
Did anyone thank you this week?|Tuần này có ai cảm ơn bạn không?|A bus driver did, just because I said good morning.|Một bác tài xế buýt, chỉ vì tôi nói chào buổi sáng.
Does it change your day?|Nó có làm ngày của bạn khác đi không?|It does. What about you? What made today good?|Có chứ. Còn bạn? Hôm nay có gì vui?
=thankful:biết ơn|put up with:chịu đựng|show:thể hiện, cho xem|the way they like it:đúng kiểu họ thích|grateful:biết ơn|appreciate:trân trọng
@Nước và biển|Water and the sea|bien
#Uống đủ nước|Drinking enough water
>Quick question! How many glasses of water did you drink today?|Hỏi nhanh nhé! Hôm nay bạn uống mấy ly nước rồi?|Only two. I should drink more.|Mới hai ly. Tôi nên uống thêm.
How much water do you drink a day?|Mỗi ngày bạn uống bao nhiêu nước?|About one liter, but the doctor says I should drink two.|Chừng một lít, mà bác sĩ bảo nên uống hai.
How do you remember to drink?|Làm sao để nhớ uống?|I put a big bottle next to my computer every morning.|Sáng nào tôi cũng để chai to cạnh máy tính.
Does it work?|Có hiệu quả không?|It works until lunch. Then the bottle becomes a plant pot.|Hiệu quả tới trưa. Rồi cái chai thành bình cắm cây.
How do you feel when you drink more?|Uống nhiều hơn bạn thấy sao?|I feel fresh, and I visit the bathroom like a tourist.|Tôi thấy tỉnh táo, và ghé nhà vệ sinh như khách du lịch.
What should you drink less of?|Bạn nên uống bớt gì?|I should drink less soda, especially in the evening.|Tôi nên bớt nước ngọt, nhất là buổi tối.
=liter:lít|soda:nước ngọt có ga|thirsty:khát|every two hours:hai tiếng một lần|tap water:nước máy|a glass of:một ly
#Nước sạch|Clean water
>Let's talk about water at home. Where does your water come from?|Mình nói về nước trong nhà nhé. Nước nhà bạn lấy từ đâu?|It comes from the city, but we boil it first.|Nước máy thành phố, nhưng nhà tôi đun sôi trước.
Can you drink the tap water where you live?|Chỗ bạn uống thẳng nước máy được không?|No, we boil it first and let it cool overnight.|Không, chúng tôi đun sôi rồi để nguội qua đêm.
Did you have running water as a child?|Hồi nhỏ nhà bạn có nước máy không?|No, we had a well, and I carried water before school.|Không, nhà có giếng, và tôi xách nước trước giờ học.
Was it heavy?|Có nặng không?|Very. I spilled half of it and arrived with wet shoes.|Nặng lắm. Tôi làm đổ một nửa, tới lớp giày ướt nhẹp.
What changed in your village?|Làng bạn thay đổi gì?|They built a small water station when I was twelve.|Họ xây một trạm nước nhỏ năm tôi mười hai tuổi.
What did people do that day?|Hôm đó mọi người làm gì?|Everybody just stood there and watched it run.|Ai cũng chỉ đứng đó ngắm nước chảy.
=boil:đun sôi|well:cái giếng|spill:làm đổ|overnight:qua đêm|village:làng|cool down:nguội đi
#Tiết kiệm nước|Saving water
>I hear water running. Did you turn off the tap?|Tôi nghe tiếng nước chảy. Bạn khóa vòi chưa?|Oh no, I forgot! I should be more careful.|Ôi, tôi quên! Tôi nên cẩn thận hơn.
Do you try to save water?|Bạn có tiết kiệm nước không?|I try. I turn off the tap when I brush my teeth.|Tôi cố. Đánh răng thì tôi khóa vòi lại.
Who uses the most in your home?|Nhà bạn ai dùng nhiều nhất?|My son. He takes a shower for the length of an album.|Con trai tôi. Nó tắm dài bằng cả một đĩa nhạc.
What did you do about that?|Rồi bạn làm gì?|I put a clock in the bathroom, and he sang faster.|Tôi treo đồng hồ trong phòng tắm, và nó hát nhanh hơn.
What do you do with old water?|Nước đã dùng bạn làm gì?|We wash vegetables with it first, and then we water the plants.|Rửa rau trước, rồi lấy tưới cây.
Should water cost more?|Nước có nên đắt hơn không?|Maybe for big users, but not for poor families.|Có lẽ với nơi dùng nhiều, nhưng không nên với nhà nghèo.
=turn off the tap:khóa vòi nước|album:tập nhạc|reuse:dùng lại|bucket:cái xô|user:người dùng|save water:tiết kiệm nước
#Học bơi|Learning to swim
>Can you teach me to swim? I'm a little scared. What should I do first?|Dạy tôi bơi được không? Tôi hơi sợ. Đầu tiên nên làm gì?|You should put your face in the water first.|Trước hết bạn nên úp mặt xuống nước.
When did you learn to swim?|Bạn học bơi khi nào?|I learned last year, at thirty-eight, in the children's pool.|Năm ngoái, lúc ba mươi tám tuổi, ở hồ trẻ em.
Were you scared?|Bạn có sợ không?|I was. The water came up to my knees, and I still shook.|Có. Nước tới đầu gối thôi mà tôi vẫn run.
Who taught you there?|Ở đó ai dạy bạn?|A young woman who said, you should trust the water first.|Một cô gái trẻ, cô bảo, trước hết phải tin vào nước.
How long did it take?|Mất bao lâu?|It took two months, and I drank half the pool.|Hai tháng, và tôi uống hết nửa cái hồ.
Should every child learn to swim?|Trẻ con nào cũng nên học bơi à?|Yes, they should, before they learn to use a phone.|Nên chứ, trước cả khi biết dùng điện thoại.
=float:nổi|up to my knees:tới đầu gối|hold my breath:nín thở|shallow:nông|dive:lặn, nhảy xuống nước|swimsuit:đồ bơi
#An toàn khi bơi|Staying safe in the water
>Hello, I'm the lifeguard on this beach. Is this your first time here?|Chào bạn, tôi là nhân viên cứu hộ ở bãi này. Bạn tới đây lần đầu à?|Yes. Where should I swim?|Vâng. Tôi nên bơi ở chỗ nào?
Is it safe to swim here?|Bơi ở đây có an toàn không?|Yes, but you should stay between the two red flags.|Có, nhưng bạn nên bơi giữa hai lá cờ đỏ.
What happens outside the flags?|Ngoài lá cờ thì sao?|The water pulls hard there. A man got in trouble last week.|Chỗ đó nước kéo mạnh. Tuần trước có người gặp nạn.
Did someone save him?|Có ai cứu không?|Two lifeguards did. They were fast, and he was lucky.|Hai nhân viên cứu hộ. Họ nhanh, và anh ấy may mắn.
What should I do if I get tired?|Nếu mệt thì tôi nên làm gì?|You shouldn't fight the water. Float and wave your arm.|Đừng chống lại nước. Thả nổi và vẫy tay.
Can I swim after a big lunch?|Ăn trưa no xong bơi được không?|You should wait a while. The sea isn't going anywhere.|Nên chờ một lúc. Biển có đi đâu đâu.
=flag:lá cờ|lifeguard:nhân viên cứu hộ|lucky:may mắn|get in trouble:gặp rắc rối|pull:kéo|deep water:chỗ nước sâu
#Bãi biển yêu thích|My favorite beach
>Close your eyes. You're on your favorite beach. What do you see?|Nhắm mắt lại nhé. Bạn đang ở bãi biển mình thích nhất. Bạn thấy gì?|I see small waves and an old boat.|Tôi thấy sóng nhỏ và một con thuyền cũ.
What is your favorite beach like?|Bãi biển bạn thích nhất thế nào?|It's small and quiet, and you have to walk to get there.|Nhỏ và vắng, phải đi bộ mới tới.
How do you feel when you arrive?|Tới nơi bạn thấy thế nào?|I feel light, like someone turned down the volume.|Nhẹ người, như ai vặn nhỏ âm lượng.
What do you do there all day?|Cả ngày bạn làm gì ở đó?|I swim, eat boiled corn, and look for flat stones.|Tôi bơi, ăn ngô luộc và tìm mấy hòn đá dẹt.
What should visitors know?|Khách tới nên biết điều gì?|They should bring water, and they shouldn't leave any bags.|Nên mang nước theo, và đừng để lại cái túi nào.
Will you tell me its name?|Bạn cho tôi biết tên nhé?|I shouldn't, but I like you. Come closer.|Không nên đâu, nhưng tôi quý bạn. Lại gần đây.
=turn down the volume:vặn nhỏ tiếng|flat:phẳng, dẹt|stone:hòn đá|boiled:luộc|come closer:lại gần đây|shell:vỏ sò
#Rác nhựa ngoài biển|Plastic in the sea
>Look at all this plastic on the beach. How does it make you feel?|Nhìn chỗ nhựa trên bãi biển này xem. Bạn thấy thế nào?|I feel sad. We should clean it up.|Tôi thấy buồn. Mình nên dọn đi.
Did you see the beach this morning?|Sáng nay bạn thấy bãi biển chưa?|Yes, there were more bottles than shells. I felt sad.|Thấy rồi, chai nhựa còn nhiều hơn vỏ sò. Tôi buồn quá.
Where does it all come from?|Rác ở đâu ra vậy?|Most of it comes down the rivers after heavy rain.|Phần lớn theo sông trôi ra sau mưa lớn.
What does it do to the fish?|Nó hại cá thế nào?|They think it's food. My uncle found a cap inside one.|Chúng tưởng là thức ăn. Chú tôi mổ cá thấy cái nắp chai.
What can one person do?|Một người thì làm được gì?|I pick up ten pieces every time I visit the beach.|Lần nào ra biển tôi cũng nhặt mười món.
Is ten enough?|Mười món có đủ không?|No, but my kids started counting, too. Now it's forty.|Không, nhưng mấy đứa con tôi cũng đếm theo. Giờ thành bốn mươi.
=plastic bottle:chai nhựa|cap:nắp chai; mũ|piece:mảnh, món|recycle:tái chế|ocean:đại dương|sea animal:động vật biển
#Đi câu cá|Going fishing
>Let's go fishing this weekend! What should we bring?|Cuối tuần này đi câu đi! Mình nên mang gì?|We should bring hats and some sandwiches.|Mình nên mang mũ và ít bánh mì kẹp.
What do you do on your day off?|Ngày nghỉ bạn làm gì?|I go fishing with my dad on the old bridge.|Tôi đi câu với bố trên cây cầu cũ.
Do you catch much?|Có câu được nhiều không?|He catches fish, and I catch the sun.|Bố bắt được cá, còn tôi bắt nắng.
What do you talk about for so long?|Hai bố con nói chuyện gì mà lâu thế?|Almost nothing. That's why we both like it.|Hầu như chẳng nói gì. Vì vậy cả hai đều thích.
What was the biggest fish you got?|Con cá to nhất bạn câu được?|It was as long as my arm. The story grows every year.|Dài bằng cánh tay tôi. Mỗi năm kể lại dài thêm.
Should I come with you one day?|Hôm nào tôi đi cùng nhé?|You should. Bring a hat, a sandwich, and no phone.|Nên đi chứ. Mang mũ, bánh mì kẹp, và đừng mang điện thoại.
=go fishing:đi câu cá|sandwich:bánh mì kẹp|as long as my arm:dài bằng cánh tay tôi|hook:lưỡi câu|patiently:kiên nhẫn|that's why:vì vậy
#Làng chài|A fishing village
>Let's talk about life by the sea. Would you like to live in a fishing village?|Mình nói về cuộc sống bên biển nhé. Bạn có muốn sống ở làng chài không?|For a week, yes. But the work is too hard for me.|Một tuần thì muốn. Nhưng việc nặng quá với tôi.
Have you ever stayed in a fishing village?|Bạn ở làng chài bao giờ chưa?|Yes, I stayed with a family there for three nights.|Rồi, tôi ở nhờ một gia đình ba đêm.
What time does the village wake up?|Làng dậy lúc mấy giờ?|The boats come back at four, and the beach is full of lights.|Bốn giờ thuyền về, và bãi biển sáng rực đèn.
What do the women do?|Phụ nữ làm gì?|They sort the fish, laugh, and argue about the price.|Họ phân loại cá, cười đùa và cãi nhau về giá.
Is it a hard life?|Cuộc sống có vất vả không?|It is. When the wind is strong, everyone feels nervous.|Vất vả. Khi gió lớn, ai cũng lo.
What did they give you when you left?|Lúc bạn về họ tặng gì?|They gave me dried fish. My bus felt very small.|Họ cho tôi cá khô. Chiếc xe buýt bỗng chật hẳn.
=sort:phân loại|argue:cãi nhau|wind:gió|fisherman:ngư dân|storm:cơn bão|stay with a family:ở nhờ một gia đình
#Khi nước lên|When the water rises
>It has rained for three days! Does your street flood when it rains like this?|Mưa ba ngày rồi! Mưa thế này phố nhà bạn có ngập không?|Yes, the water comes up to my door.|Có, nước lên tới cửa nhà tôi.
Does your area ever flood?|Khu bạn có bị ngập không?|Yes, every October, when the rain meets the high tide.|Có, tháng Mười nào mưa gặp triều cường cũng ngập.
How high does the water get?|Nước lên cao tới đâu?|Last year, it came up to the second stair.|Năm ngoái nước lên tới bậc thang thứ hai.
What should people do first?|Việc đầu tiên nên làm là gì?|We should turn off the power, and then lift the fridge.|Phải ngắt điện trước, rồi kê tủ lạnh lên.
Do neighbors help each other?|Hàng xóm có giúp nhau không?|Always. We cooked in one kitchen for two days.|Luôn luôn. Hai ngày liền chúng tôi nấu chung một bếp.
What shouldn't people do in a flood?|Khi ngập người ta không nên làm gì?|They shouldn't walk in moving water, even if it looks shallow.|Không nên lội nước chảy, kể cả khi trông nông.
=high tide:triều cường|stair:bậc thang|lift:nâng lên|moving water:nước chảy|rise:dâng lên|flashlight:đèn pin`,
9:`@Chuyện của tôi|My stories|chuyen
#Hôm qua của tôi|My day yesterday
>Tell me about yesterday, from morning to night. What did you do first?|Kể tôi nghe hôm qua đi, từ sáng tới tối. Việc đầu tiên bạn làm là gì?|First, I made coffee and called my sister.|Đầu tiên tôi pha cà phê và gọi cho chị.
What did you do yesterday?|Hôm qua bạn làm gì?|First, I cleaned the house, and then I met an old friend.|Đầu tiên tôi dọn nhà, rồi tôi gặp một người bạn cũ.
Where did you two go?|Hai người đi đâu?|We went to a small tea shop and talked for two hours.|Chúng tôi tới một quán trà nhỏ và nói chuyện hai tiếng.
What were you doing at six?|Lúc sáu giờ bạn đang làm gì?|At six, I was cooking dinner, and it was raining hard outside.|Sáu giờ tôi đang nấu bữa tối, ngoài trời mưa to.
Did anything unusual happen?|Có gì lạ không?|Yes, a bird flew in while we were eating and sat on the fridge.|Có, lúc cả nhà đang ăn, một con chim bay vào đậu trên tủ lạnh.
How did the day end?|Ngày kết thúc thế nào?|After that, we opened every window and waited quietly until it left.|Sau đó chúng tôi mở hết cửa sổ và ngồi im chờ nó bay đi.
=unusual:khác thường|rain hard:mưa to|fly in:bay vào|hour by hour:từng giờ|yesterday evening:tối hôm qua|end well:kết thúc êm đẹp
#Cuối tuần trước|Last weekend
>Welcome back! How was your weekend?|Chào bạn quay lại! Cuối tuần của bạn thế nào?|It was fun. I went cycling with some friends.|Vui lắm. Tôi đi đạp xe với mấy người bạn.
How was your weekend?|Cuối tuần của bạn thế nào?|It was great. I went to a village near the mountains with friends.|Tuyệt lắm. Tôi với mấy người bạn về một bản gần núi.
What did you do on Saturday?|Thứ Bảy các bạn làm gì?|We rode bikes along a stream, and then we had a picnic.|Chúng tôi đạp xe dọc con suối, rồi ăn dã ngoại.
Did the weather stay nice?|Thời tiết có đẹp suốt không?|It was sunny at first, but it started raining while we were eating.|Lúc đầu nắng, nhưng đang ăn thì trời đổ mưa.
So where did you go then?|Thế rồi các bạn đi đâu?|We ran under a bridge and finished our sandwiches with some wet cows.|Chúng tôi chạy xuống gầm cầu và ăn nốt bánh mì bên mấy con bò ướt sũng.
How did you feel on Monday morning?|Sáng thứ Hai bạn thấy thế nào?|I was tired, but I was still smiling when I got to work.|Tôi mệt, nhưng tới chỗ làm vẫn còn cười.
=stream:con suối|picnic:bữa dã ngoại|cow:con bò|on the weekend:vào cuối tuần|stay nice:vẫn đẹp|raincoat:áo mưa
#Hồi tôi còn nhỏ|When I was a child
>Let's go back in time. What were you like when you were seven?|Mình quay ngược thời gian nhé. Hồi bảy tuổi bạn thế nào?|I was noisy, and I was always climbing trees.|Tôi ồn ào, và lúc nào cũng trèo cây.
What were you like as a child?|Hồi nhỏ bạn thế nào?|I was a small, noisy child, and I asked questions all day long.|Tôi nhỏ con, ồn ào, và hỏi suốt ngày.
What games did you play?|Bạn chơi trò gì?|We played marbles in the yard until our mothers called us for dinner.|Chúng tôi bắn bi ngoài sân tới khi mẹ gọi về ăn cơm.
Did you ever get into trouble?|Bạn có bị mắng lần nào không?|Yes, I was climbing the neighbor's tree when the branch broke.|Có, tôi đang trèo cây nhà hàng xóm thì cành gãy.
What did the neighbor do?|Bác hàng xóm làm gì?|First, she checked my arm. Then she gave me a whole bag of guavas.|Đầu tiên bác xem tay tôi. Rồi bác cho tôi cả túi ổi.
What do you miss most?|Bạn nhớ gì nhất?|I miss the long summers, when nobody had a phone or a plan.|Tôi nhớ những mùa hè dài, khi chẳng ai có điện thoại hay kế hoạch gì.
=childhood:tuổi thơ|marble:viên bi|yard:cái sân|branch:cành cây|guava:quả ổi|all day long:suốt cả ngày
#Ngày đầu đi học|My first day at school
>Let's talk about your very first day at school. How did you feel that morning?|Mình nói về ngày đầu tiên bạn đi học nhé. Sáng hôm đó bạn thấy thế nào?|I was scared, and I was holding my mother's hand.|Tôi sợ, và cứ nắm chặt tay mẹ.
Do you remember your first day at school?|Bạn còn nhớ ngày đầu đi học không?|Yes, I was holding my mother's hand, and I didn't want to let go.|Nhớ, tôi nắm tay mẹ và không chịu buông.
What were the other children doing?|Mấy đứa trẻ khác đang làm gì?|Some were crying, and one boy was eating his lunch at eight o'clock.|Đứa thì khóc, còn một cậu bé mới tám giờ đã ăn cơm trưa.
What did the teacher say?|Cô giáo nói gì?|She knelt down, asked my name, and told me she was new, too.|Cô quỳ xuống, hỏi tên tôi, và bảo cô cũng là người mới.
Who did you sit with?|Bạn ngồi với ai?|I sat with the boy with the lunch box, and he shared an egg.|Tôi ngồi với cậu bé có hộp cơm, và cậu chia cho tôi quả trứng.
How did you go home that day?|Hôm đó bạn về nhà thế nào?|I ran out so happily that I forgot my shoes in the classroom.|Tôi chạy ra vui tới mức để quên giày trong lớp.
=let go:buông ra|lunch box:hộp cơm|kneel down:quỳ xuống|uniform:đồng phục|happily:một cách vui vẻ|first day of school:ngày khai trường
#Một lần bị lạc|The time I got lost
>I get lost all the time! When was the last time you got lost?|Tôi hay bị lạc lắm! Lần gần nhất bạn bị lạc là khi nào?|Last month, I got lost while I was looking for a cafe.|Tháng trước tôi bị lạc lúc đang tìm một quán cà phê.
When was the last time you got lost?|Lần gần nhất bạn bị lạc là khi nào?|It was last winter, while I was looking for a friend's new house.|Mùa đông trước, lúc tôi đang tìm nhà mới của bạn.
Why couldn't you find it?|Sao bạn không tìm ra?|My phone died, and every street in that area looked exactly the same.|Điện thoại hết pin, mà phố nào ở khu đó cũng giống nhau.
Did you ask for help?|Bạn có hỏi ai không?|First, I asked a man who was fixing a bike on the corner.|Đầu tiên tôi hỏi một bác đang sửa xe ở góc đường.
Could he help you?|Bác ấy có giúp được không?|He drew me a map on a tissue, and then it started to rain.|Bác vẽ cho tôi cái bản đồ lên khăn giấy, rồi trời đổ mưa.
Did you ever find the house?|Rốt cuộc bạn có tìm ra không?|Yes, an hour later. I was standing in front of it the whole time.|Có, một tiếng sau. Hóa ra nãy giờ tôi đứng ngay trước cửa.
=draw a map:vẽ bản đồ|area:khu vực|an hour later:một tiếng sau|landmark:địa điểm dễ nhận ra|wander:đi lang thang|turn out:hóa ra
#Một ngày xui xẻo|A day when everything went wrong
>Your shirt is wet, and you have one shoe! What happened?|Áo bạn ướt, mà còn có một chiếc giày! Chuyện gì thế?|I had a terrible day. First, I missed the bus.|Hôm nay tôi xui quá. Đầu tiên là lỡ xe buýt.
You look like you had a bad day.|Trông bạn như vừa trải qua một ngày tệ.|I did. First, my alarm didn't ring, and I woke up at nine.|Đúng thế. Đầu tiên chuông không kêu, chín giờ tôi mới dậy.
Oh no. And then?|Ôi không. Rồi sao nữa?|While I was running for the bus, my shoe fell into a puddle.|Lúc tôi đang chạy ra xe buýt thì giày rơi xuống vũng nước.
Did you catch the bus?|Bạn có kịp xe không?|Yes, but it was the wrong one, and it went to the airport.|Kịp, nhưng nhầm xe, và nó chạy ra sân bay.
What did your boss say?|Sếp bạn nói gì?|He was laughing so hard that he forgot to be angry with me.|Sếp cười tới mức quên cả giận tôi.
Did anything good happen?|Có chuyện gì tốt không?|Well, a stranger gave me dry socks. I'm wearing them right now.|À, một người lạ cho tôi đôi tất khô. Tôi đang mang đây.
=puddle:vũng nước|ring:reo, kêu|bad luck:vận xui|come off:tuột ra|laugh so hard:cười ngặt nghẽo|everything went wrong:mọi thứ đều hỏng
#Chuyện buồn cười|A funny story
>I need a good laugh today. Can you tell me something funny that happened to you?|Hôm nay tôi cần cười một trận. Bạn kể chuyện gì buồn cười của bạn đi?|Yes! Last week, I called my own phone to find it.|Có! Tuần trước tôi tự gọi vào máy mình để tìm nó.
Tell me something funny.|Kể tôi nghe chuyện gì buồn cười đi.|Last week, I was talking on the phone while I was looking for my phone.|Tuần trước tôi vừa nói chuyện điện thoại vừa đi tìm điện thoại.
No way! For how long?|Không thể nào! Tìm bao lâu?|For ten minutes. I even asked my mother to call it for me.|Mười phút. Tôi còn nhờ mẹ gọi vào máy giúp.
Who were you talking to?|Bạn đang nói với ai?|I was talking to my mother! She said, sure, hang up first.|Với chính mẹ tôi! Mẹ bảo, được, con cúp máy trước đi.
Did you understand right away?|Bạn có hiểu ra ngay không?|No. First, I hung up, and then I kept looking under the bed.|Không. Tôi cúp máy, rồi vẫn tìm tiếp dưới gầm giường.
Does your family still talk about it?|Cả nhà còn nhắc chuyện đó không?|Every single dinner. My father acts it out with a spoon.|Bữa tối nào cũng nhắc. Bố tôi lấy cái thìa diễn lại.
=hang up:cúp máy|No way!:Không thể nào!|act it out:diễn lại|every single dinner:bữa tối nào cũng|joke:chuyện cười|burst out laughing:phá lên cười
#Một lần sợ hết hồn|A scary night
>It's dark outside. Do you want to tell me a scary story?|Ngoài trời tối rồi. Bạn kể tôi nghe chuyện sợ nhé?|Okay. One night, I heard someone on the roof.|Được. Một đêm tôi nghe có ai trên mái nhà.
Have you ever been really scared?|Bạn từng sợ hết hồn chưa?|Yes, one night when I was sleeping alone at my grandmother's house.|Rồi, một đêm tôi ngủ một mình ở nhà bà.
What happened that night?|Đêm đó có chuyện gì?|I woke up at two because someone was walking on the roof.|Hai giờ tôi tỉnh giấc vì có ai đi trên mái nhà.
Did you go and look?|Bạn có ra xem không?|First, I hid under the blanket. After that, I picked up a broom.|Đầu tiên tôi trốn trong chăn. Sau đó tôi cầm cây chổi lên.
A broom against a thief?|Cây chổi mà đòi đánh trộm à?|It was all I had. I opened the door, and it was still moving.|Tôi chỉ có thế. Tôi mở cửa, và nó vẫn đang động đậy.
So who was it?|Thế là ai vậy?|It was a goat! It was eating my grandmother's dried mangoes.|Một con dê! Nó đang ăn xoài phơi của bà tôi.
=thief:kẻ trộm|goat:con dê|against:chống lại|hide under:trốn dưới|in the dark:trong bóng tối|scream for help:kêu cứu
#Một quyết định lớn|A big decision
>Let's talk about big choices. What was the biggest decision of your life?|Mình nói về những lựa chọn lớn nhé. Quyết định lớn nhất đời bạn là gì?|I moved to the city when I was eighteen.|Tôi lên thành phố năm mười tám tuổi.
What was the biggest decision of your life?|Quyết định lớn nhất đời bạn là gì?|I left a safe job because I wanted to learn how to bake.|Tôi bỏ một công việc ổn định vì muốn học làm bánh.
Were you sure about it?|Lúc đó bạn có chắc không?|Not at all. My hands were shaking while I was writing the letter.|Không hề. Tay tôi run lúc đang viết lá đơn.
What did your family think?|Gia đình bạn nghĩ gì?|My father didn't speak for a week, and then he bought an oven.|Bố tôi cả tuần không nói gì, rồi bố mua một cái lò nướng.
How was the first year?|Năm đầu tiên thế nào?|It was hard. I was baking at night and selling bread at dawn.|Vất vả. Tôi nướng bánh ban đêm và bán bánh lúc rạng sáng.
Do you ever regret it?|Có bao giờ bạn hối hận không?|Only when I see my bank account. The rest of the time, never.|Chỉ khi nhìn tài khoản ngân hàng. Còn lại thì không bao giờ.
=decision:quyết định|bake:nướng bánh|oven:lò nướng|at dawn:lúc rạng sáng|resign:xin thôi việc|take a risk:mạo hiểm
#Người lạ tốt bụng|A kind stranger
>I love stories about kind people. Did a stranger ever help you?|Tôi thích chuyện về người tốt. Có người lạ nào từng giúp bạn chưa?|Yes, a man fixed my bike when it was raining.|Có, một bác sửa xe cho tôi lúc trời đang mưa.
Did a stranger ever help you?|Có người lạ nào từng giúp bạn chưa?|Yes, when I was carrying my sick son to the hospital at night.|Rồi, đêm tôi bế con trai ốm tới bệnh viện.
Where were you standing?|Lúc đó bạn đứng ở đâu?|I was standing on an empty street, and no taxi was stopping.|Tôi đứng trên con phố vắng, chẳng có taxi nào dừng.
Who stopped in the end?|Cuối cùng ai dừng lại?|A woman who was delivering flowers. She put the flowers on the ground.|Một chị đang đi giao hoa. Chị đặt hết hoa xuống đất.
She left her flowers there?|Chị ấy bỏ hoa lại đó à?|Yes, all of them. She drove fast and sang to my son.|Ừ, bỏ hết. Chị lái nhanh và hát cho con tôi nghe.
Did you see her again?|Bạn có gặp lại chị ấy không?|No, but I buy flowers every year on that day. Who helped you once?|Không, nhưng năm nào ngày đó tôi cũng mua hoa. Có ai từng giúp bạn không?
=flower:bông hoa|kindness:lòng tốt|empty street:con phố vắng|put down:đặt xuống|all of them:tất cả|rescue:cứu giúp
@Văn hóa và lễ hội|Culture and festivals|le-hoi
#Tết ngày xưa|New Year when I was small
>Let's talk about New Year when you were small. What do you remember best?|Mình nói về Tết hồi bạn còn nhỏ nhé. Bạn nhớ nhất điều gì?|I remember the smell of rice cakes at night.|Tôi nhớ mùi bánh chưng ban đêm.
How did you spend New Year as a child?|Hồi nhỏ bạn ăn Tết thế nào?|We watched a big pot of rice cakes while it was boiling all night.|Chúng tôi canh nồi bánh chưng to sôi suốt đêm.
Who stayed awake?|Ai thức canh?|My grandfather did. He was telling stories while we were falling asleep.|Ông tôi. Ông kể chuyện trong lúc lũ trẻ gật gù.
What did you wear in the morning?|Sáng ra bạn mặc gì?|First, we put on new clothes, and then we wished everyone good health.|Đầu tiên mặc quần áo mới, rồi chúc mọi người sức khỏe.
Did you get lucky money?|Bạn có được lì xì không?|Yes, and my mother said she was keeping it safe for me.|Có, và mẹ bảo mẹ giữ hộ cho.
Did you ever get it back?|Bạn có lấy lại được không?|I'm still waiting. I asked her again while we were cooking last year.|Vẫn đang chờ. Năm ngoái lúc nấu ăn tôi lại hỏi mẹ.
=lunar:thuộc âm lịch|wish someone:chúc ai|good health:sức khỏe dồi dào|stay awake:thức|keep it safe:giữ cẩn thận|ancestor:tổ tiên
#Đám cưới|A wedding
>You look so nice today! Whose wedding are you going to?|Hôm nay bạn đẹp thế! Bạn đi đám cưới ai vậy?|I'm going to my cousin's wedding this evening.|Tối nay tôi đi đám cưới em họ.
Whose wedding did you go to last?|Đám cưới gần nhất bạn dự là của ai?|My cousin's. She got married in the garden behind her parents' house.|Của em họ tôi. Cô ấy cưới trong khu vườn sau nhà bố mẹ.
What happened before the party?|Trước tiệc có gì?|First, the groom's family arrived with red boxes, and everybody was singing.|Đầu tiên nhà trai mang tráp đỏ tới, ai cũng hát.
Did anything go wrong that day?|Hôm đó có trục trặc gì không?|The cake was melting while the photographer was taking pictures of it.|Bánh cưới cứ chảy ra trong lúc thợ ảnh chụp nó.
Did the bride get angry?|Cô dâu có giận không?|No, she was laughing so much that her makeup ran down her face.|Không, cô ấy cười nhiều tới mức trôi hết son phấn.
What do guests usually give?|Khách thường tặng gì?|We give money in an envelope, and we eat as much as we can.|Chúng tôi mừng phong bì, và ăn nhiều hết mức.
=bride:cô dâu|groom:chú rể|melt:tan chảy|makeup:đồ trang điểm|photographer:thợ chụp ảnh|as much as we can:nhiều hết mức
#Áo dài|Our traditional dress
>I saw a woman in a beautiful long dress today. Can you tell me about it?|Hôm nay tôi thấy một cô mặc chiếc váy dài rất đẹp. Bạn kể tôi nghe về nó nhé?|It's our traditional dress. We wear it on special days.|Đó là áo dài. Chúng tôi mặc vào những ngày đặc biệt.
What is that beautiful long dress?|Chiếc váy dài đẹp kia là gì vậy?|It's our traditional dress. My mother was wearing one when she met my father.|Đó là áo dài truyền thống. Mẹ tôi đang mặc áo dài lúc gặp bố tôi.
When do people wear it?|Người ta mặc khi nào?|We wear it at weddings, at New Year, and on important school days.|Chúng tôi mặc trong đám cưới, ngày Tết và những ngày quan trọng ở trường.
Did you ever wear one?|Bạn mặc bao giờ chưa?|Once, for a school show. I was dancing when I stepped on it.|Một lần, diễn ở trường. Tôi đang múa thì giẫm lên vạt áo.
Is it hard to make?|May có khó không?|The tailor takes about twenty measurements, and then she works for a week.|Cô thợ may lấy chừng hai mươi số đo, rồi may một tuần.
Should a visitor try one?|Khách du lịch có nên mặc thử không?|Yes, rent one in the morning, and take photos while the light is soft.|Nên chứ, thuê buổi sáng, và chụp ảnh lúc nắng còn dịu.
=traditional:truyền thống|tailor:thợ may|measurement:số đo|step on:giẫm lên|silk:lụa|school show:buổi diễn ở trường
#Món ngày lễ|Holiday food
>I'm hungry already! What does your family cook on special days?|Tôi đói rồi đây! Ngày lễ nhà bạn nấu món gì?|We always make spring rolls together.|Nhà tôi luôn cùng nhau làm chả giò.
What dish means holiday to you?|Với bạn món nào là món ngày lễ?|My aunt's spring rolls. We only made them when the whole family was home.|Chả giò của cô tôi. Chỉ khi cả nhà đông đủ mới làm.
How did you make them?|Cả nhà làm thế nào?|First, we cut everything very small, and then the children rolled them.|Đầu tiên thái mọi thứ thật nhỏ, rồi trẻ con cuốn.
Were the children good at it?|Bọn trẻ làm có khéo không?|Mine looked like a broken shoe. My aunt put it on her own plate.|Cái của tôi nhìn như chiếc giày rách. Cô tôi gắp nó vào đĩa mình.
What were the men doing?|Đàn ông thì đang làm gì?|They were frying, sweating, and giving advice that nobody asked for.|Họ rán chả, toát mồ hôi, và góp ý dù chẳng ai hỏi.
Do you still cook together?|Giờ cả nhà còn nấu chung không?|Yes, and now my daughter makes the broken shoes. I eat them all.|Còn, và giờ con gái tôi cuốn mấy chiếc giày rách. Tôi ăn hết.
=roll:cuốn; cái cuốn|fry:rán, chiên|ingredient:nguyên liệu|mean to me:có ý nghĩa với tôi|feast:bữa tiệc lớn|hand down:truyền lại
#Trung thu|The Mid-Autumn Festival
>Look at the moon tonight! What do children do at this festival?|Nhìn trăng tối nay kìa! Rằm Trung thu trẻ con làm gì?|They walk around with lanterns and eat moon cakes.|Chúng rước đèn và ăn bánh trung thu.
What is happening outside tonight?|Tối nay ngoài kia có gì thế?|It's the full moon festival. Children are walking around with paper lanterns.|Rằm Trung thu đấy. Trẻ con đang rước đèn giấy.
What did you do on this night as a child?|Hồi nhỏ đêm này bạn làm gì?|I was carrying a star lantern when the candle burned a hole in it.|Tôi đang cầm đèn ông sao thì nến đốt thủng một lỗ.
Did you cry?|Bạn có khóc không?|For a minute. Then my brother gave me his and walked in the dark.|Một phút thôi. Rồi anh trai đưa đèn của anh cho tôi, và đi trong bóng tối.
What do people eat?|Người ta ăn gì?|We eat moon cakes with tea. They're sweet, heavy, and worth waiting for.|Ăn bánh trung thu với trà. Ngọt, nặng bụng, và đáng để chờ.
Is there a story about the moon?|Có chuyện gì về mặt trăng không?|Yes, a man was holding a magic tree when it flew up there.|Có, một người đang ôm cây thần thì nó bay lên đó.
=lantern:đèn lồng|full moon:trăng tròn|moon cake:bánh trung thu|magic:phép thuật, thần kỳ|lion dance:múa lân|star:ngôi sao
#Truyện cổ tích|An old folk tale
>Tell me an old story from your country. Who is in it?|Kể tôi nghe một truyện cổ của nước bạn đi. Trong truyện có ai?|There's a king, a sword, and a very old turtle.|Có nhà vua, thanh gươm và một con rùa rất già.
Do you know any old stories?|Bạn có biết truyện cổ nào không?|My grandmother told me one about a turtle and a king's sword.|Bà kể tôi nghe truyện con rùa và thanh gươm của nhà vua.
How does it start?|Truyện mở đầu thế nào?|A fisherman was pulling in his net when he found a shining sword.|Một ngư dân đang kéo lưới thì vớt được thanh gươm sáng loáng.
What did he do with the sword?|Ông ấy làm gì với thanh gươm?|He gave it to the king, and the king won a long war.|Ông dâng cho nhà vua, và nhà vua thắng một cuộc chiến dài.
And the turtle?|Còn con rùa?|Later, while the king was sailing on a lake, a turtle asked for it.|Sau đó, khi vua đang đi thuyền trên hồ, con rùa xin lại gươm.
What do you like about the story?|Bạn thích gì ở truyện này?|He gave it back. He didn't keep what he no longer needed.|Vua đã trả lại. Ông không giữ thứ mình không còn cần.
=sword:thanh gươm|king:nhà vua|turtle:con rùa|war:chiến tranh|no longer:không còn nữa|fairy tale:truyện cổ tích
#Phép lịch sự|Good manners
>I'm going to visit a Vietnamese family tomorrow. What should I do first?|Mai tôi tới thăm một gia đình Việt Nam. Đầu tiên tôi nên làm gì?|First, take off your shoes and say hello to the grandparents.|Đầu tiên bỏ giày ra và chào ông bà.
What should I do when I enter a home in Vietnam?|Vào nhà người Việt tôi nên làm gì?|First, take off your shoes, and then greet the oldest person there.|Đầu tiên bỏ giày ra, rồi chào người lớn tuổi nhất.
How do I give something to an older person?|Đưa đồ cho người lớn thế nào?|Use both hands. My father always watched my hands, not my face.|Đưa bằng hai tay. Bố tôi luôn nhìn tay tôi, chứ không nhìn mặt.
Did you ever forget a rule?|Bạn từng quên phép tắc lần nào chưa?|Yes, I started eating while my grandfather was still looking for his glasses.|Rồi, ông còn đang tìm kính mà tôi đã bắt đầu ăn.
Oops. What did he say?|Ối. Ông nói gì?|Nothing. He put the best piece of chicken in my bowl. I felt terrible.|Không nói gì. Ông gắp miếng gà ngon nhất vào bát tôi. Tôi xấu hổ quá.
What surprises foreigners?|Điều gì làm người nước ngoài ngạc nhiên?|We ask your age very quickly, because we need to know how to speak.|Chúng tôi hỏi tuổi rất nhanh, vì cần biết để xưng hô.
=manners:phép lịch sự|greet:chào hỏi|polite:lịch sự|rude:bất lịch sự|with both hands:bằng hai tay|elder:người lớn tuổi
#Bảo tàng|At the museum
>Let's talk about museums. What was the last thing you saw in one?|Mình nói về bảo tàng nhé. Thứ gần nhất bạn xem trong bảo tàng là gì?|I saw a very old boat and some letters.|Tôi thấy một con thuyền rất cổ và mấy lá thư.
Did you like the museum?|Bạn có thích bảo tàng không?|More than I expected. I was only going in because it was hot.|Hơn tôi tưởng. Tôi chỉ định vào vì trời nóng.
What did you see first?|Đầu tiên bạn xem gì?|First, I saw a wooden boat, and it was two thousand years old.|Đầu tiên tôi thấy một con thuyền gỗ hai nghìn năm tuổi.
What stayed in your mind?|Bạn nhớ mãi điều gì?|A letter. A soldier was writing to his wife when the lamp went out.|Một lá thư. Anh lính đang viết cho vợ thì đèn tắt.
Did anyone explain it to you?|Có ai giải thích cho bạn không?|Yes, an old guide did, and he was crying a little while he spoke.|Có, một bác hướng dẫn viên già, vừa nói vừa rưng rưng.
Would you go back?|Bạn có quay lại không?|Yes, with my children. What's the best museum you've ever seen?|Có, cùng các con. Bảo tàng hay nhất bạn từng xem là gì?
=museum:bảo tàng|expect:mong đợi|guide:hướng dẫn viên|go out:tắt (đèn); đi chơi|exhibit:hiện vật trưng bày|ancient:cổ xưa
#Phố cổ|The old town
>I want to see an old town in Vietnam. Which one should I visit?|Tôi muốn xem một phố cổ ở Việt Nam. Nên đi chỗ nào?|You should visit the one with yellow houses and lanterns.|Bạn nên tới nơi có nhà vàng và đèn lồng.
What is special about the old town?|Phố cổ có gì đặc biệt?|The houses are yellow and narrow, and some are four hundred years old.|Nhà vàng và hẹp, có căn bốn trăm năm tuổi.
When were you there?|Bạn tới đó khi nào?|I was there in spring, and people were hanging lanterns over the river.|Tôi tới vào mùa xuân, người ta đang treo đèn lồng trên sông.
Who did you meet?|Bạn gặp ai?|I met an old man who painted the same door every spring.|Tôi gặp một ông cụ xuân nào cũng vẽ đúng một cánh cửa.
Why that door?|Sao lại là cánh cửa đó?|His wife was standing there the first time he saw her.|Lần đầu ông gặp bà, bà đang đứng ở đó.
What did you bring home?|Bạn mang gì về?|A small painting of a door. It's hanging next to my bed now.|Bức tranh nhỏ vẽ cánh cửa. Giờ nó treo cạnh giường tôi.
=old town:phố cổ|painting:bức tranh|spring:mùa xuân|hang:treo|century:thế kỷ|riverside:bờ sông
#Làng nghề|A craft village
>I love things made by hand. What do people make in the villages near you?|Tôi mê đồ làm bằng tay. Mấy làng gần chỗ bạn người ta làm gì?|One village near us makes cups and bowls.|Gần chỗ tôi có một làng làm chén bát.
What is a craft village?|Làng nghề là gì?|It's a village where almost every family makes the same beautiful thing.|Là ngôi làng mà gần như nhà nào cũng làm cùng một món đồ đẹp.
Which one did you visit?|Bạn tới làng nào?|I visited a pottery village, and a girl was making cups with one hand.|Tôi tới làng gốm, và một cô bé đang nặn chén bằng một tay.
Did you try making one?|Bạn có làm thử không?|I did. First, it was a bowl, then a plate, and then a mistake.|Có. Đầu tiên là cái bát, rồi thành cái đĩa, rồi thành đồ hỏng.
What did the girl say?|Cô bé nói gì?|She said the clay knows when you're thinking about something else.|Em bảo đất sét biết khi nào mình đang nghĩ chuyện khác.
Are young people still learning this?|Người trẻ còn học nghề này không?|Some are. Her brother was filming her, and thousands of people were watching.|Có người còn. Anh trai đang quay em, và hàng nghìn người đang xem.
=craft:nghề thủ công|pottery:đồ gốm|clay:đất sét|film someone:quay phim ai|bamboo:tre|weave:dệt, đan
@Con người chuyển chỗ|People on the move|chuyen-cho
#Rời quê lên phố|Leaving for the city
>Let's talk about leaving home. How old were you when you moved to the city?|Mình nói về chuyện rời quê nhé. Bạn lên thành phố năm bao nhiêu tuổi?|I was eighteen, and I had one small bag.|Tôi mười tám tuổi, với một cái túi nhỏ.
When did you leave your hometown?|Bạn rời quê khi nào?|I left at eighteen, on a bus that smelled like oranges and gas.|Mười tám tuổi, trên chuyến xe nồng mùi cam và xăng.
Who came to say goodbye?|Ai ra tiễn bạn?|My whole family did. My mother was smiling while she was wiping her eyes.|Cả nhà. Mẹ vừa cười vừa lau nước mắt.
What did she give you?|Mẹ đưa bạn gì?|She gave me forty eggs. I was the most popular person on the bus.|Mẹ cho tôi bốn mươi quả trứng. Tôi là người được quý nhất xe.
How was your first night in the city?|Đêm đầu ở thành phố thế nào?|It was so bright that I was awake until three, counting lights.|Sáng quá nên tôi thức tới ba giờ, ngồi đếm đèn.
Do you think you made the right choice?|Bạn có nghĩ mình chọn đúng không?|Yes, but part of me is still sitting on that bus.|Có, nhưng một phần trong tôi vẫn ngồi trên chuyến xe ấy.
=say goodbye:chào tạm biệt|wipe:lau|part of me:một phần trong tôi|the right choice:lựa chọn đúng|one-way ticket:vé một chiều|hopeful:đầy hy vọng
#Sống xa nhà|Living away from home
>Living alone is not easy. What did you have to learn first?|Sống một mình không dễ. Đầu tiên bạn phải học điều gì?|I had to learn how to cook and pay bills.|Tôi phải học nấu ăn và trả hóa đơn.
What was hard about living away from home?|Sống xa nhà có gì khó?|First, I had to learn how to cook more than eggs.|Đầu tiên tôi phải học nấu món khác ngoài trứng.
How often did you call your family?|Bao lâu bạn gọi về nhà một lần?|Every evening, while I was washing dishes. It felt like company.|Tối nào cũng gọi, lúc đang rửa bát. Thấy như có người bên cạnh.
Did you ever want to go back?|Có lúc nào bạn muốn về không?|Once, when I was sick and nobody was knocking on my door.|Một lần, lúc tôi ốm mà chẳng ai gõ cửa.
What helped you stay?|Điều gì giúp bạn ở lại?|My landlady brought me porridge, and after that, I wasn't alone anymore.|Bà chủ nhà mang cháo cho tôi, và từ đó tôi không còn một mình.
What did you become better at?|Bạn giỏi lên ở điểm nào?|I became better at asking for help, and at making fried rice.|Tôi biết nhờ giúp đỡ hơn, và rang cơm khéo hơn.
=landlady:bà chủ nhà|not anymore:không còn nữa|ask for help:nhờ giúp đỡ|independent:tự lập|care package:thùng đồ nhà gửi lên|on my own:tự mình, một mình
#Du học|Studying abroad
>Let's talk about studying in another country. Which country would you choose?|Mình nói về chuyện du học nhé. Bạn sẽ chọn nước nào?|I'd choose Canada, but I'm afraid of the cold.|Tôi chọn Canada, nhưng sợ lạnh.
Where did your friend study?|Bạn của bạn học ở đâu?|She studied in Canada for four years and came back with a strange accent.|Cô ấy học bốn năm ở Canada và về với chất giọng lạ.
What was her biggest shock?|Cô ấy sốc nhất điều gì?|The cold. She was crying one day, and the tears froze.|Cái lạnh. Có hôm cô ấy đang khóc thì nước mắt đóng băng.
How did she pay for it?|Cô ấy lấy tiền đâu học?|She got a scholarship, and she was working in a library at night.|Cô ấy có học bổng, và tối thì làm ở thư viện.
Did she make friends easily?|Cô ấy có dễ kết bạn không?|Not at first. Then she cooked spring rolls, and the whole floor came.|Lúc đầu thì không. Rồi cô ấy làm chả giò, và cả tầng kéo tới.
Would you like to study abroad?|Bạn có muốn du học không?|I was planning to go when my father got sick, so I stayed.|Tôi đang định đi thì bố ốm, nên tôi ở lại.
=scholarship:học bổng|tear:giọt nước mắt|study abroad:du học|shock:cú sốc|library:thư viện|tuition:học phí
#Đi làm xa|Working far from home
>Some people work very far from their families. Do you know someone like that?|Có người đi làm rất xa gia đình. Bạn có quen ai như thế không?|Yes, my brother worked on a ship for two years.|Có, anh tôi làm trên tàu hai năm.
Does anyone in your family work far away?|Nhà bạn có ai đi làm xa không?|Yes, my brother was working on a ship until last month.|Có, anh tôi làm trên tàu tới tháng trước.
What was his life like there?|Cuộc sống của anh ấy ở đó thế nào?|He woke up at four, fixed engines, and saw land twice a month.|Bốn giờ dậy, sửa động cơ, và mỗi tháng thấy đất liền hai lần.
How did you keep in touch?|Làm sao giữ liên lạc?|He sent voice messages while the ship was passing near an island.|Anh gửi tin nhắn thoại lúc tàu đi ngang một hòn đảo.
What did his children say?|Các con anh ấy nói gì?|His son told his teacher that his father lived in the phone.|Con trai anh kể với cô giáo là bố sống trong điện thoại.
Is he home now?|Giờ anh ấy về chưa?|Yes. When he walked in, the boy was drawing a ship for him.|Rồi. Lúc anh bước vào, thằng bé đang vẽ con tàu tặng bố.
=ship:con tàu|island:hòn đảo|land:đất liền|voice message:tin nhắn thoại|send money home:gửi tiền về nhà|migrant worker:lao động xa quê
#Người nước ngoài ở Việt Nam|Foreigners living in Vietnam
>Let's talk about foreigners in your city. Why do you think they stay?|Mình nói về người nước ngoài ở thành phố bạn nhé. Theo bạn sao họ ở lại?|I think they stay for the food and the people.|Tôi nghĩ họ ở lại vì món ăn và con người.
Do you know any foreigners who live here?|Bạn có quen người nước ngoài nào sống ở đây không?|Yes, my neighbor Tom came for a week and stayed for nine years.|Có, anh Tom hàng xóm tới chơi một tuần rồi ở chín năm.
Why did he stay?|Sao anh ấy ở lại?|He was waiting for his flight when an old lady invited him to lunch.|Anh đang chờ chuyến bay thì một bà cụ mời ăn trưa.
Does he speak Vietnamese?|Anh ấy có nói tiếng Việt không?|Well enough now. At first, he asked for coconut and always got pineapple.|Giờ khá rồi. Hồi đầu anh gọi dừa mà toàn nhận dứa.
What does he do for work?|Anh ấy làm nghề gì?|He fixes old motorbikes, and people bring them from three cities.|Anh sửa xe máy cổ, người ba thành phố mang xe tới.
What does he miss?|Anh ấy nhớ gì?|He was telling me last night that he misses snow and silence.|Tối qua anh kể tôi nghe là anh nhớ tuyết và sự yên lặng.
=pineapple:quả dứa|snow:tuyết|invite someone to lunch:mời ai ăn trưa|well enough:đủ tốt|expat:người nước ngoài sống ở đây|settle down:ổn định cuộc sống
#Sốc văn hóa|Culture shock
>Traveling can be full of surprises. What surprised you most in another country or city?|Đi xa thì lắm chuyện bất ngờ. Ở nước khác hay thành phố khác, điều gì làm bạn ngạc nhiên nhất?|Everyone was so quiet on the train.|Trên tàu ai cũng im lặng.
What was your first trip to another country like?|Chuyến ra nước ngoài đầu tiên của bạn thế nào?|It was exciting, but I was making small mistakes all day.|Háo hức, nhưng cả ngày tôi cứ mắc mấy lỗi nhỏ.
What kind of mistakes?|Lỗi kiểu gì?|I was talking loudly on a train while everyone else was reading.|Tôi nói to trên tàu trong khi mọi người đang đọc sách.
Did someone tell you?|Có ai nhắc bạn không?|A little girl put a finger on her lips and smiled at me.|Một bé gái đặt ngón tay lên môi rồi cười với tôi.
What was strange for you there?|Ở đó điều gì lạ với bạn?|Dinner was at six, and by nine the whole town was sleeping.|Sáu giờ ăn tối, và chín giờ cả thị trấn đã ngủ.
What did you learn about your own country?|Bạn hiểu thêm gì về nước mình?|I learned that our noise is a kind of love.|Tôi hiểu rằng sự ồn ào của mình cũng là một kiểu yêu thương.
=culture shock:sốc văn hóa|finger:ngón tay|lips:đôi môi|a kind of:một kiểu|custom:phong tục|fit in:hòa nhập
#Nhớ nhà|Feeling homesick
>You're looking at old photos. Do you miss home?|Bạn đang xem ảnh cũ à. Bạn nhớ nhà sao?|Yes, a lot. I miss my mother's cooking.|Nhớ lắm. Tôi nhớ món mẹ nấu.
When do you feel homesick?|Khi nào bạn thấy nhớ nhà?|When I smell rain on hot ground, I'm suddenly ten years old again.|Ngửi mùi mưa trên đất nóng là tôi bỗng lại lên mười.
What do you miss besides your family?|Ngoài gia đình, bạn còn nhớ gì?|I miss the rooster that was always singing at the wrong time.|Tôi nhớ con gà trống lúc nào cũng gáy sai giờ.
What did you do the last time you felt that way?|Lần gần nhất nhớ nhà bạn làm gì?|I was feeling sad, so I cooked my mother's fish dish.|Tôi đang buồn nên nấu món cá của mẹ.
Did it taste the same?|Có đúng vị không?|Not exactly, but my kitchen smelled like home for two days.|Không hẳn, nhưng bếp tôi có mùi như ở nhà suốt hai ngày.
Do you tell your mother when you miss her?|Nhớ mẹ bạn có nói với mẹ không?|I ask her for recipes. She knows what I really mean.|Tôi hỏi mẹ công thức nấu ăn. Mẹ biết tôi muốn nói gì.
=homesick:nhớ nhà|rooster:gà trống|suddenly:bỗng nhiên|besides:ngoài ra, bên cạnh|at the wrong time:sai lúc|what I really mean:điều tôi thật sự muốn nói
#Gia đình ít con|Smaller families
>Families were bigger in the old days. How many children did your grandparents have?|Ngày xưa gia đình đông hơn. Ông bà bạn có mấy người con?|They had nine children in one small house.|Ông bà có chín người con trong một căn nhà nhỏ.
How many brothers and sisters did your father have?|Bố bạn có mấy anh chị em?|He had eight, and they were always fighting over one bicycle.|Tám người, và lúc nào cũng giành nhau một chiếc xe đạp.
And how many children do people have now?|Còn giờ người ta sinh mấy con?|Most of my friends have one or two, and some have none.|Phần lớn bạn tôi có một hai đứa, có người không có.
Why did things change?|Sao lại thay đổi vậy?|Homes got smaller, school got expensive, and women were building careers, too.|Nhà nhỏ lại, học phí đắt lên, và phụ nữ cũng gây dựng sự nghiệp.
What do small families lose?|Nhà ít con thì mất gì?|My daughter was playing cards alone yesterday. I felt a little sad.|Hôm qua con gái tôi chơi bài một mình. Tôi thấy hơi buồn.
So what did you do?|Thế bạn làm gì?|I sat down and lost five games. Then we invited the neighbors.|Tôi ngồi xuống và thua năm ván. Rồi chúng tôi rủ hàng xóm.
=career:sự nghiệp|fight over:giành nhau|play cards:chơi bài|only child:con một|none:không ai, không cái nào|generation:thế hệ
#Người già đông hơn|An older population
>I saw many old people in the park today. Who takes care of your grandparents?|Hôm nay tôi thấy nhiều cụ già trong công viên. Ai chăm ông bà bạn?|My parents do, and I help on weekends.|Bố mẹ tôi, và cuối tuần tôi giúp.
Are there many old people in your area?|Khu bạn có nhiều người già không?|More every year. The park was full of them this morning.|Mỗi năm một đông. Sáng nay công viên đầy các cụ.
What were they doing?|Các cụ đang làm gì?|Some were exercising, and two men were arguing about a chess game.|Người thì tập thể dục, hai ông thì cãi nhau về ván cờ.
Who takes care of your grandparents?|Ai chăm ông bà bạn?|We take turns. Last night, I was cutting my grandfather's nails.|Cả nhà thay phiên. Tối qua tôi cắt móng tay cho ông.
Does he like living with you?|Ông có thích sống cùng bạn không?|He says yes, but he moved my furniture while I was working.|Ông bảo có, nhưng lúc tôi đi làm ông dời hết đồ đạc.
What do old people need most?|Người già cần gì nhất?|They need doctors, of course, but first they need someone to listen.|Cần bác sĩ, tất nhiên, nhưng trước hết cần người lắng nghe.
=population:dân số|elderly:người cao tuổi|nail:móng tay; cái đinh|nursing home:viện dưỡng lão|chess game:ván cờ|someone to listen:người để lắng nghe
#Về quê sống|Moving back to the countryside
>Some people leave the city and go back to the countryside. Would you do that?|Có người bỏ phố về quê. Bạn có làm vậy không?|Maybe, when I'm older. I'd like a small garden.|Có thể, khi tôi lớn tuổi hơn. Tôi thích có một mảnh vườn nhỏ.
I heard your friend left the city. Is that true?|Nghe nói bạn của bạn bỏ phố. Có thật không?|Yes, he was sitting in traffic one day, and he just decided.|Thật, một hôm đang ngồi giữa dòng xe kẹt, cậu ấy quyết luôn.
What did he do first?|Đầu tiên cậu ấy làm gì?|First, he sold his car, and then he bought forty chickens.|Đầu tiên bán ô tô, rồi mua bốn mươi con gà.
Did he know anything about chickens?|Cậu ấy có biết gì về gà không?|Nothing. When I visited, they were living in his kitchen.|Chẳng biết gì. Lúc tôi tới chơi, chúng đang sống trong bếp.
Is he happy there?|Ở đó cậu ấy có vui không?|He was tired, dirty, and poorer, and he was smiling all the time.|Cậu ấy mệt, lấm lem, nghèo hơn, mà cứ cười suốt.
Could you live like that?|Bạn sống vậy được không?|Maybe one day. Could you leave the city for forty chickens?|Có thể một ngày nào đó. Bạn có bỏ phố vì bốn mươi con gà được không?
=decide:quyết định (động từ)|chicken coop:chuồng gà|slow life:cuộc sống chậm|start over:làm lại từ đầu|all the time:suốt, lúc nào cũng|raise animals:nuôi con vật`,
10:`@Phim, nhạc và báo chí|Movies, music and news|phim-nhac
#Bộ phim tôi thích nhất|My favorite movie
>I have popcorn and a free evening. What movie should we watch?|Tôi có bỏng ngô và một buổi tối rảnh. Mình xem phim gì đây?|Let's watch my favorite one. It's about a taxi driver.|Xem phim tôi thích nhất đi. Phim kể về một người lái taxi.
What is your favorite movie about?|Bộ phim bạn thích nhất nói về gì?|It's about a grandmother who drives a taxi at night to pay for school.|Phim kể về một bà cụ lái taxi ban đêm để có tiền đi học.
When did you first see it?|Bạn xem lần đầu khi nào?|I saw it with my mother, and we both forgot about our popcorn.|Tôi xem với mẹ, và cả hai quên luôn bỏng ngô.
Why do you love it so much?|Sao bạn thích phim đó thế?|I found it so honest. Nobody in it is rich, handsome, or perfect.|Tôi thấy nó rất thật. Trong phim chẳng ai giàu, đẹp trai hay hoàn hảo.
Which scene do you remember best?|Bạn nhớ nhất cảnh nào?|She stops the taxi, turns off the light, and finally lets herself cry.|Bà dừng xe, tắt đèn, và cuối cùng cũng cho phép mình khóc.
How many times have you seen it?|Bạn xem mấy lần rồi?|Six times. I know every line, but I still hope for a different ending.|Sáu lần. Tôi thuộc từng câu mà vẫn mong một cái kết khác.
=scene:cảnh phim|ending:cái kết|handsome:đẹp trai|main character:nhân vật chính|be based on:dựa trên|touching:cảm động
#Kể nội dung phim|Telling the story of a movie
>Tell me about a movie, but don't tell me the ending! What is it about?|Kể tôi nghe một bộ phim đi, nhưng đừng kể đoạn kết! Phim nói về gì?|It's about a man who finds a lot of money.|Phim kể về một người nhặt được rất nhiều tiền.
I fell asleep during the movie. What happened?|Đang xem thì tôi ngủ quên. Phim thế nào rồi?|Okay. It's about a quiet man who finds a bag full of money.|Được rồi. Phim kể về một ông hiền lành nhặt được túi đầy tiền.
What does he do with it?|Ông ấy làm gì với số tiền?|First, he hides it in a rice bag, and then his wife sells the rice.|Đầu tiên ông giấu vào bao gạo, rồi vợ ông bán mất bao gạo.
Oh no! Who buys the rice?|Trời ơi! Ai mua bao gạo?|A police officer does. I think that was the smartest part of the story.|Một chú cảnh sát. Tôi nghĩ đó là đoạn thông minh nhất của phim.
So does the man get caught?|Thế ông ấy có bị bắt không?|I can't tell you that. You'd be angry with me for a whole week.|Tôi không kể được. Bạn sẽ giận tôi cả tuần mất.
Come on! Is it a happy ending, at least?|Thôi nào! Ít ra kết có hậu chứ?|Let's just say the police officer never cooks at home. Go and watch it!|Cứ biết là chú cảnh sát chẳng bao giờ nấu cơm ở nhà. Bạn xem đi!
=police officer:cảnh sát|get caught:bị bắt quả tang|plot:cốt truyện|spoiler:lời tiết lộ nội dung|twist:cú ngoặt bất ngờ|Come on!:Thôi nào!
#Một phim dở|A bad movie
>You look sleepy. Was the movie that bad?|Trông bạn buồn ngủ thế. Phim dở vậy sao?|Yes, I found it boring, and it was three hours long.|Ừ, tôi thấy chán, mà phim dài tới ba tiếng.
How was the movie last night?|Phim tối qua thế nào?|Honestly, I found it boring. I slept through the whole big battle.|Thật lòng thì tôi thấy chán. Tôi ngủ suốt cả trận đánh lớn.
So what was the story?|Thế chuyện phim là gì?|It's about a king, I think. Everyone was shouting and riding horses.|Hình như về một ông vua. Ai cũng la hét và cưỡi ngựa.
Was the acting good?|Diễn có hay không?|The horse was good. The actors looked like they were reading a menu.|Con ngựa diễn hay. Diễn viên thì cứ như đang đọc thực đơn.
Did your friends like it?|Bạn của bạn có thích không?|One of them loved it, so we argued about it all the way home.|Có một người mê lắm, nên chúng tôi cãi nhau suốt đường về.
Would you see part two?|Có phần hai bạn xem không?|Only if it's free, it's short, and they give the horse more lines.|Chỉ khi miễn phí, ngắn, và cho con ngựa nói nhiều hơn.
=battle:trận đánh|acting:diễn xuất|actor:diễn viên|sequel:phần tiếp theo|waste of time:chuyện phí thời gian|predictable:dễ đoán
#Bài hát còn mãi|A song that stays with me
>I heard you singing just now! What song was that?|Tôi vừa nghe bạn hát! Bài gì thế?|It's an old song about rain. My father loved it.|Một bài hát cũ về mưa. Bố tôi thích lắm.
What song is stuck in your head today?|Hôm nay bài hát nào cứ vang trong đầu bạn?|It's a song about rain. My father used to sing it in the shower.|Một bài hát về mưa. Ngày xưa bố tôi hay hát trong lúc tắm.
What does the song say?|Bài hát nói gì?|It's about a man who waits at a train station every single evening.|Kể về một người tối nào cũng chờ ở ga tàu.
Who is he waiting for?|Ông ấy chờ ai vậy?|The song never says. I think he just likes the station now.|Bài hát không nói. Tôi nghĩ giờ ông ấy chỉ thích cái ga thôi.
How does it make you feel?|Nghe bài đó bạn thấy sao?|I feel calm and a little hungry, because Dad always sang before dinner.|Tôi thấy yên lòng và hơi đói, vì bố luôn hát trước bữa tối.
Do you sing it, too?|Bạn có hát bài đó không?|Yes, just as badly as he did, and now my daughter tells me to stop.|Có, dở y như bố, và giờ con gái tôi bảo thôi đi.
=stuck in my head:cứ vang trong đầu tôi|lyrics:lời bài hát|melody:giai điệu|tune:điệu nhạc|as badly as:dở như|hum:ngân nga
#Đi xem ca nhạc|At a concert
>I have two tickets for a concert tonight. Do you want to come?|Tôi có hai vé xem ca nhạc tối nay. Bạn đi không?|I'd love to! Who is playing?|Thích quá! Ai diễn vậy?
Have you ever been to a concert?|Bạn đi xem ca nhạc bao giờ chưa?|Yes, last month. I stood for four hours behind a very tall man.|Rồi, tháng trước. Tôi đứng bốn tiếng sau lưng một anh rất cao.
Could you see anything at all?|Bạn có thấy gì không?|I saw his hat. But the sound was amazing, and everyone was singing along.|Tôi thấy cái mũ của anh ấy. Nhưng âm thanh tuyệt lắm, và ai cũng hát theo.
What moment do you still think about?|Khoảnh khắc nào bạn còn nhớ mãi?|The lights went out, and ten thousand phones lit up like stars.|Đèn tắt, và mười nghìn chiếc điện thoại sáng lên như sao.
Was it worth the money?|Có đáng tiền không?|I think so. I ate instant noodles for a week, but I'd do it again.|Tôi nghĩ là đáng. Tôi ăn mì gói một tuần, nhưng vẫn muốn đi nữa.
What should I bring if I go?|Nếu đi thì tôi nên mang gì?|Bring water, comfortable shoes, and a friend who is taller than you.|Mang nước, giày êm, và một người bạn cao hơn bạn.
=concert:buổi hòa nhạc|sing along:hát theo|light up:sáng lên|band:ban nhạc|audience:khán giả|hit song:bài hát nổi tiếng
#Kênh tôi hay xem|A channel I watch
>I need something nice to watch tonight. What channel do you like?|Tối nay tôi muốn xem gì đó hay hay. Bạn thích kênh nào?|I like a channel about old clocks. It's very relaxing.|Tôi thích một kênh về đồng hồ cổ. Xem thư thái lắm.
Do you follow any channels online?|Bạn có theo dõi kênh nào trên mạng không?|Yes, I follow a woman who repairs old clocks and almost never speaks.|Có, tôi theo dõi một cô sửa đồng hồ cổ và hầu như không nói gì.
What is so special about that?|Có gì hay đâu?|It's about patience, really. I find it very relaxing to watch her hands.|Thật ra là chuyện kiên nhẫn. Nhìn đôi tay cô ấy tôi thấy thư thái lắm.
How long is each video?|Mỗi video dài bao lâu?|About twenty minutes, but somehow it's always midnight when I look up.|Chừng hai mươi phút, nhưng không hiểu sao ngẩng lên là nửa đêm.
Have you learned anything from it?|Bạn học được gì từ đó không?|I learned that small parts matter. I also broke my own clock.|Tôi biết rằng chi tiết nhỏ rất quan trọng. Tôi cũng làm hỏng đồng hồ của mình.
Do you ever write to her?|Bạn có bao giờ viết cho cô ấy không?|Once. I sent her a photo of my clock, and she wrote, oh dear.|Một lần. Tôi gửi ảnh cái đồng hồ, và cô ấy viết, trời ơi.
=channel:kênh|subscribe:đăng ký theo dõi|relaxing:thư thái|somehow:không hiểu sao|episode:tập phim|content:nội dung
#Tin tức buổi sáng|The morning news
>Good morning! What's in the news today?|Chào buổi sáng! Hôm nay có tin gì?|There's a big storm coming, and coffee is more expensive.|Sắp có bão lớn, và cà phê tăng giá.
How do you get your news?|Bạn xem tin tức ở đâu?|I read it on my phone while the water for my coffee is boiling.|Tôi đọc trên điện thoại trong lúc chờ nước sôi pha cà phê.
What was in the news today?|Hôm nay có tin gì?|There was a story about a dog that takes the bus to work.|Có tin về một con chó đi xe buýt tới chỗ làm.
Is that really news?|Thế mà cũng là tin à?|I think we need it. The other stories were all about storms and prices.|Tôi nghĩ mình cần tin như thế. Mấy tin kia toàn bão với giá cả.
Do you read the news before bed?|Trước khi ngủ bạn có đọc tin không?|I stopped. I found that I was sleeping with the whole world in my head.|Tôi thôi rồi. Tôi thấy mình ngủ mà cả thế giới nằm trong đầu.
What would you like to read tomorrow?|Ngày mai bạn muốn đọc tin gì?|I'd like to read that everyone got home safely and nothing else happened.|Tôi muốn đọc rằng ai cũng về nhà an toàn và chẳng có gì xảy ra.
=headline:tít báo|journalist:nhà báo|article:bài báo|weather report:bản tin thời tiết|get home safely:về nhà an toàn|the whole world:cả thế giới
#Tin giả|Fake news
>My friend says onions can charge a phone. Do you think that's true?|Bạn tôi bảo củ hành sạc được điện thoại. Bạn nghĩ có thật không?|No, I think it's fake. Who wrote it?|Không, tôi nghĩ là giả. Ai viết vậy?
Did you see that story about the giant fish?|Bạn thấy tin con cá khổng lồ chưa?|I did, and I think it's fake. The fish had human teeth!|Rồi, và tôi nghĩ tin giả. Con cá có răng người!
How can you tell if a story is fake?|Làm sao biết một tin là giả?|I check who wrote it, and I look for the same story somewhere else.|Tôi xem ai viết, và tìm xem nơi khác có tin đó không.
Who sends you stories like that?|Ai hay gửi bạn mấy tin đó?|My aunt does. She found a message that says onions can charge a phone.|Cô tôi. Cô thấy một tin nhắn nói củ hành sạc được điện thoại.
Do you tell her it isn't true?|Bạn có nói với cô là không đúng không?|Yes, but gently. I ask her, where did this story come from?|Có, nhưng nhẹ nhàng. Tôi hỏi, tin này ở đâu ra vậy cô?
And does she stop?|Rồi cô có thôi không?|For a day. Then she sends me a video of a cat that predicts rain.|Được một ngày. Rồi cô gửi tôi video con mèo đoán được mưa.
=giant:khổng lồ|source:nguồn tin|gently:nhẹ nhàng|rumor:tin đồn|predict:dự đoán|spread:lan truyền
#Quảng cáo|Advertising
>Let's talk about ads. What is one ad you can't forget?|Mình nói về quảng cáo nhé. Quảng cáo nào bạn không quên được?|It's about a father and his little girl. I cried.|Cái kể về một ông bố và cô con gái nhỏ. Tôi đã khóc.
Do ads make you buy things?|Quảng cáo có làm bạn mua đồ không?|I say no, but I own three things that cut vegetables into flowers.|Tôi bảo không, nhưng nhà tôi có ba thứ để tỉa rau thành hoa.
What ad do you remember best?|Bạn nhớ nhất quảng cáo nào?|There's one about a father who learns to braid his daughter's hair.|Có cái kể về một ông bố học tết tóc cho con gái.
What was it selling?|Nó quảng cáo cái gì?|That's the funny part. I cried, and I have no idea what it was selling.|Buồn cười ở chỗ đó. Tôi khóc, mà chẳng biết nó bán cái gì.
What kind of ads do you hate?|Bạn ghét loại quảng cáo nào?|I hate the loud ones that start right at the best part of a movie.|Tôi ghét mấy cái ồn ào chen vào đúng đoạn hay của phim.
Do you think ads are honest?|Bạn nghĩ quảng cáo có thật thà không?|Some are. But I've never seen a burger that looks like its picture.|Có cái thật. Nhưng tôi chưa thấy cái bánh kẹp nào giống trong ảnh.
=ad:quảng cáo|braid:tết tóc|have no idea:chẳng biết gì|commercial:phim quảng cáo; thuộc thương mại|persuade:thuyết phục|billboard:biển quảng cáo
#Mạng xã hội|Social media
>Be honest with me. How many times did you check your phone today?|Nói thật nhé. Hôm nay bạn xem điện thoại mấy lần rồi?|Too many! I think I checked it fifty times.|Nhiều quá! Chắc năm mươi lần.
How much time do you spend on social media?|Bạn dùng mạng xã hội bao lâu mỗi ngày?|My phone says two hours a day. I think my phone is being polite.|Điện thoại bảo hai tiếng một ngày. Tôi nghĩ nó đang lịch sự.
What do you enjoy there?|Ở đó bạn thích gì?|I like seeing my cousins' babies and my old teacher's cactus.|Tôi thích xem mấy em bé của anh chị họ và cây xương rồng của thầy cũ.
And what don't you like?|Còn không thích gì?|Everyone looks so happy there. It makes my normal Tuesday feel small.|Ở đó ai trông cũng hạnh phúc. Làm ngày thứ Ba bình thường của tôi thấy nhỏ bé.
Do you post a lot?|Bạn có hay đăng bài không?|Not much. Last time, I posted my lunch, and my mother asked about vegetables.|Không nhiều. Lần trước tôi đăng bữa trưa, và mẹ hỏi rau đâu.
Could you live without it?|Không có nó bạn sống được không?|I tried for a week, and I found it peaceful. Have you ever tried?|Tôi thử một tuần rồi, thấy yên bình lắm. Bạn thử bao giờ chưa?
=social media:mạng xã hội|post:đăng bài|cactus:cây xương rồng|scroll:lướt màn hình|follower:người theo dõi|privacy:sự riêng tư
#Khen và chê|Giving an honest opinion
>I painted a picture of you. Do you want to see it?|Tôi vẽ bạn đấy. Bạn xem không?|Sure! Oh, I like the colors, but my nose is too big.|Có chứ! Ồ, tôi thích màu, nhưng mũi tôi to quá.
I wrote a song. Do you want to hear it?|Tôi viết một bài hát. Bạn nghe thử nhé?|Sure! I'll be honest with you, but I'll be kind about it, too.|Được chứ! Tôi sẽ nói thật, nhưng nói nhẹ nhàng thôi.
So, what do you think?|Thế bạn thấy sao?|I love the beginning. It's about your grandmother's kitchen, right?|Tôi thích đoạn đầu. Nói về căn bếp của bà bạn, đúng không?
Yes! And the rest of it?|Đúng rồi! Còn đoạn sau?|I found the middle a little long. Maybe you could cut one verse.|Tôi thấy đoạn giữa hơi dài. Có lẽ nên bớt một lời.
Is my singing okay?|Tôi hát có được không?|Your voice is warm, but I think you're afraid of the high notes.|Giọng bạn ấm, nhưng hình như bạn sợ mấy nốt cao.
That's fair. Should I keep going?|Cũng đúng. Tôi có nên viết tiếp không?|Definitely. A bad song wouldn't make me hungry for your grandmother's soup.|Chắc chắn rồi. Bài dở thì đâu làm tôi thèm món canh của bà bạn.
=opinion:ý kiến|beginning:phần mở đầu|the middle:phần giữa|verse:đoạn lời|high note:nốt cao|criticize:chê, chỉ trích
@Ngôn ngữ và giao tiếp|Language and communication|giao-tiep
#Bắt chuyện với người lạ|Talking to a stranger
>Hi there! This bus is really late today. Have you been waiting long?|Chào bạn! Hôm nay xe trễ quá. Bạn chờ lâu chưa?|Yes, about twenty minutes. Is it always like this?|Rồi, chừng hai mươi phút. Lúc nào cũng thế à?
Is anyone sitting here?|Chỗ này có ai ngồi chưa?|No, please sit down. I was just watching that dog steal a sandwich.|Chưa, mời ngồi. Tôi đang xem con chó kia trộm bánh mì kẹp.
Ha! Is it your dog?|Ha! Chó của bạn à?|I wish! I've waited here for an hour, and he's my only entertainment.|Giá mà được vậy! Tôi chờ cả tiếng rồi, có mỗi nó làm trò giải trí.
Are you waiting for the number nine bus?|Bạn chờ xe số chín à?|Yes, I am. Does it always come this late on Fridays?|Vâng. Thứ Sáu nào nó cũng trễ thế này à?
Always. Do you live around here?|Lần nào cũng thế. Bạn ở gần đây à?|I just moved here last week. I think I know two streets so far.|Tôi mới chuyển tới tuần trước. Tới giờ chắc biết được hai con phố.
Welcome! You should try the bakery over there.|Chào mừng bạn! Bạn nên thử tiệm bánh đằng kia.|Thank you! Is it really good, or does the dog just like it?|Cảm ơn bạn! Ngon thật, hay chỉ con chó thích thôi?
=start a conversation:bắt chuyện|small talk:chuyện phiếm|so far:cho tới giờ|steal:ăn trộm|entertainment:trò giải trí|I wish:giá mà được vậy
#Nói với người bản xứ|Talking to a native speaker
>Excuse me, I'm a visitor here. Could you help me find a good place to eat?|Xin lỗi, tôi là khách du lịch. Bạn chỉ giúp tôi chỗ nào ăn ngon được không?|Sure! There's a great noodle shop on the corner.|Được chứ! Góc phố có quán mì ngon lắm.
Excuse me, do you speak English?|Xin lỗi, bạn nói được tiếng Anh không?|A little. If you speak slowly, I think I can help you.|Một chút. Nếu bạn nói chậm, tôi nghĩ tôi giúp được.
Great! What's the best thing to eat around here?|Hay quá! Quanh đây món gì ngon nhất?|The noodle soup on the corner. It's about two dollars, and it's amazing.|Mì nước ở góc phố. Chừng hai đô, mà ngon tuyệt.
Could you write down the name for me?|Bạn viết giúp tôi tên quán được không?|It doesn't have a name, so I'll draw you a map and a chicken.|Quán không có tên, nên tôi vẽ cho bạn bản đồ và một con gà.
Your English is really good. Where did you learn?|Tiếng Anh của bạn tốt thật. Bạn học ở đâu?|Thanks! I learned from videos and from talking to myself in the shower.|Cảm ơn bạn! Tôi học qua video và tự nói một mình lúc tắm.
Do you want to join us for lunch?|Bạn ăn trưa cùng chúng tôi nhé?|I'd love to! But please tell me when I make a mistake.|Thích quá! Nhưng tôi nói sai thì bạn nhắc nhé.
=native speaker:người bản xứ|speak slowly:nói chậm|talk to myself:tự nói một mình|fluently:trôi chảy|slang:tiếng lóng|I didn't catch that:tôi chưa nghe kịp
#Nói trước đông người|Speaking in front of people
>Your big talk is tomorrow. How do you feel right now?|Mai là bài nói quan trọng của bạn. Giờ bạn thấy thế nào?|I'm nervous, but I've practiced a lot.|Tôi hồi hộp, nhưng tập nhiều rồi.
Are you ready for your talk tomorrow?|Bạn sẵn sàng cho bài nói ngày mai chưa?|I've practiced it so many times that my cat could give it.|Tôi tập nhiều tới mức con mèo nhà tôi cũng nói được.
What are you most afraid of?|Bạn sợ nhất điều gì?|I'm afraid that my mind will go blank and everyone will hear me breathe.|Tôi sợ đầu mình trống rỗng và ai cũng nghe tiếng tôi thở.
What helps you before you start?|Trước khi bắt đầu, điều gì giúp bạn?|I drink some water, find one friendly face, and talk to that person first.|Tôi uống chút nước, tìm một gương mặt thân thiện, và nói với người đó trước.
How do you begin your talk?|Bạn mở đầu thế nào?|I begin with a story about my worst haircut. People always wake up.|Tôi mở đầu bằng chuyện cái đầu cắt hỏng nhất đời tôi. Ai cũng tỉnh ngủ.
What if nobody laughs?|Nhỡ chẳng ai cười thì sao?|Then I think it becomes a serious talk about haircuts, and I continue.|Thì nó thành bài nói nghiêm túc về cắt tóc, và tôi nói tiếp.
=give a talk:có bài nói|go blank:trống rỗng, quên sạch|presentation:bài thuyết trình|haircut:lần cắt tóc, kiểu tóc|continue:tiếp tục|stage fright:chứng sợ sân khấu
#Ngôn ngữ cơ thể|Body language
>Let's talk without words for a minute. How do you say I'm hungry with your hands?|Mình thử nói chuyện không lời nhé. Bạn dùng tay nói tôi đói thế nào?|I touch my stomach and make a sad face.|Tôi xoa bụng và làm mặt buồn.
What does your face do when you're bored?|Khi chán, mặt bạn trông thế nào?|It tells everyone. I think my eyebrows talk more than I do.|Ai nhìn cũng biết. Tôi nghĩ lông mày tôi còn nói nhiều hơn tôi.
How do you know when someone is nervous?|Làm sao biết ai đó đang hồi hộp?|They touch their hair, and they look at the door again and again.|Họ sờ lên tóc, và cứ nhìn ra cửa hết lần này tới lần khác.
Do people in your family use their hands a lot?|Nhà bạn có ai nói hay khua tay không?|My uncle does. You shouldn't sit next to him with a full cup.|Chú tôi. Đừng ngồi cạnh chú với cái cốc đầy.
Is a smile always friendly?|Nụ cười lúc nào cũng thân thiện à?|Not always. Sometimes it's about being polite, and sometimes it means help me.|Không hẳn. Có khi là phép lịch sự, có khi nghĩa là cứu tôi với.
What do you do when you forget a word?|Quên từ thì bạn làm gì?|My hands say it for me. I was a chicken once, at a market.|Tay tôi nói thay. Có lần tôi làm con gà giữa chợ.
=eyebrow:lông mày|body language:ngôn ngữ cơ thể|again and again:hết lần này tới lần khác|gesture:cử chỉ|eye contact:nhìn vào mắt nhau|nod:gật đầu
#Hiểu lầm|A misunderstanding
>I waited for you at the cafe, but you never came! What happened?|Tôi chờ bạn ở quán cà phê mà bạn không tới! Có chuyện gì thế?|I was there! I think I was at the wrong cafe.|Tôi có tới mà! Chắc tôi ngồi nhầm quán.
Why were you standing outside the wrong restaurant?|Sao bạn đứng trước nhầm quán thế?|It was a misunderstanding. He said by the tree, and there are two trees.|Hiểu lầm thôi. Anh ấy bảo cạnh cái cây, mà ở đó có hai cây.
How long did you wait there?|Bạn chờ bao lâu?|I waited for forty minutes, and so did he, just around the corner.|Tôi chờ bốn mươi phút, anh ấy cũng thế, ngay góc bên kia.
Were you angry with each other?|Hai người có giận nhau không?|A little. Then we found out that we were drinking the same juice.|Hơi hơi. Rồi hóa ra hai người đang uống cùng một loại nước ép.
Has your English ever caused a misunderstanding?|Tiếng Anh của bạn có lần nào gây hiểu lầm chưa?|Yes. I told my boss I was boring, but I meant I was bored.|Rồi. Tôi nói với sếp là tôi nhạt nhẽo, trong khi ý tôi là tôi thấy chán.
And what did your boss say?|Rồi sếp bạn nói gì?|She thought about it for a second and said, sometimes, but not today.|Sếp nghĩ một giây rồi bảo, đôi khi thôi, hôm nay thì không.
=misunderstanding:sự hiểu lầm|cause:gây ra|bored:thấy chán|clear things up:nói cho rõ|mix up:nhầm lẫn|That's not what I meant:ý tôi không phải vậy
#Nhắn tin hay gọi|Texting or calling
>You sent me nine messages today! Why didn't you just call?|Hôm nay bạn gửi tôi chín tin nhắn! Sao không gọi luôn?|I was in a meeting, so I couldn't talk.|Tôi đang họp nên không nói được.
Do you like texting or calling better?|Bạn thích nhắn tin hay gọi hơn?|I text most of the time because I can think before I answer.|Phần lớn tôi nhắn tin, vì được nghĩ trước khi trả lời.
When do you call instead?|Khi nào thì bạn gọi?|I call when it's important, or when my mother sends nine question marks.|Tôi gọi khi có việc quan trọng, hoặc khi mẹ gửi chín dấu hỏi.
Can a text sound angry by accident?|Tin nhắn có thể vô tình nghe như giận không?|Yes! I wrote okay with a period, and my friend thought I hated her.|Có chứ! Tôi viết ừ kèm dấu chấm, và bạn tôi tưởng tôi ghét cô ấy.
How do you avoid that?|Bạn tránh chuyện đó thế nào?|I add a smiling face, or I just call and use my real voice.|Tôi thêm mặt cười, hoặc gọi luôn và nói bằng giọng thật.
What is good about a phone call?|Gọi điện có gì hay?|You can hear someone smile. I don't think any picture can do that.|Nghe được người ta đang cười. Tôi nghĩ không hình nào làm được vậy.
=period:dấu chấm|question mark:dấu hỏi|emoji:biểu tượng cảm xúc|tone:giọng điệu|real voice:giọng thật|avoid:tránh
#Lắng nghe|Really listening
>I had a long day, and I need a good listener. Do you have a minute?|Hôm nay tôi mệt, cần một người biết lắng nghe. Bạn rảnh một chút không?|Of course. Sit down and tell me everything.|Có chứ. Ngồi xuống kể tôi nghe hết đi.
What makes someone a good listener?|Thế nào là người biết lắng nghe?|A good listener looks at you, not at the phone under the table.|Người biết nghe nhìn vào bạn, chứ không nhìn điện thoại dưới bàn.
Are you a good listener?|Bạn có biết lắng nghe không?|My friends say I am. My family says I only hear the word dinner.|Bạn bè bảo có. Cả nhà bảo tôi chỉ nghe thấy mỗi chữ ăn cơm.
What do you do when a friend is upset?|Khi bạn bè buồn bực, bạn làm gì?|I don't give advice right away. I ask what happened, and I wait.|Tôi không khuyên ngay. Tôi hỏi có chuyện gì, rồi chờ.
Is it hard to stay silent?|Ngồi im có khó không?|Very hard. I found that counting my breaths helps me keep my mouth closed.|Khó lắm. Tôi thấy đếm hơi thở giúp mình ngậm miệng được.
What did listening teach you?|Lắng nghe dạy bạn điều gì?|I think most people already know the answer. They just need some time.|Tôi nghĩ phần lớn người ta đã biết câu trả lời. Họ chỉ cần chút thời gian.
=listener:người nghe|upset:buồn bực|silent:im lặng|breath:hơi thở|interrupt:ngắt lời|pay attention:chú ý
#Xin lỗi cho phải|Saying sorry
>I'm still a little hurt about yesterday. Is there something you want to say to me?|Tôi vẫn còn hơi buồn chuyện hôm qua. Bạn có gì muốn nói với tôi không?|Yes. I'm really sorry about what I said.|Có. Tôi thật lòng xin lỗi về điều tôi đã nói.
Can we talk about what happened yesterday?|Mình nói chuyện hôm qua được không?|Yes, please. I'm really sorry about what I said about your soup.|Ừ, nói đi. Tôi thật lòng xin lỗi vì đã nói thế về món canh của bạn.
It hurt my feelings.|Bạn làm tôi tổn thương đấy.|I know, and you're right to be upset. I was tired, but that's no excuse.|Tôi biết, bạn giận là phải. Tôi mệt, nhưng đó không phải lý do.
Do you really think my soup is terrible?|Bạn thật sự thấy canh của tôi dở à?|No! I think it's only a little salty. The problem was my big mouth.|Không! Tôi thấy chỉ hơi mặn thôi. Lỗi là tại cái miệng tôi.
So what are you going to do now?|Thế giờ bạn định làm gì?|I'll wash the dishes for a week, and I'll eat two bowls tonight.|Tôi sẽ rửa bát một tuần, và tối nay ăn hai bát.
Two bowls? Are you sure?|Hai bát? Bạn chắc chứ?|Completely sure. Just give me a very big glass of water, too.|Hoàn toàn chắc. Chỉ cần cho tôi thêm một ly nước thật to.
=hurt my feelings:làm tôi tổn thương|no excuse:không có lý do bào chữa|big mouth:cái miệng hay nói|completely:hoàn toàn|forgive:tha thứ|make it up to you:bù lại cho bạn
#Lời khen|Giving and taking a compliment
>Wow, your English sounds great today! How did you do that?|Ồ, hôm nay tiếng Anh của bạn nghe hay quá! Bạn làm thế nào vậy?|Thank you! I practice with you every day.|Cảm ơn bạn! Ngày nào tôi cũng luyện với bạn mà.
I love your jacket! It looks great on you.|Áo khoác của bạn đẹp thế! Hợp với bạn lắm.|Thank you! It was my grandmother's, and it still smells like her garden.|Cảm ơn bạn! Áo của bà tôi, giờ vẫn còn mùi vườn của bà.
Is it hard for you to accept compliments?|Bạn có thấy khó nhận lời khen không?|I used to say, oh, it's old, it's cheap. Now I just say thanks.|Trước tôi hay nói, ôi đồ cũ ấy mà, rẻ thôi. Giờ tôi chỉ nói cảm ơn.
When did you last praise someone?|Lần gần nhất bạn khen ai là khi nào?|This morning. I told the guard that his whistle is the best in town.|Sáng nay. Tôi bảo bác bảo vệ là tiếng còi của bác hay nhất thành phố.
What did he do?|Bác ấy làm gì?|He stood up a little straighter, and then he whistled a whole song.|Bác đứng thẳng hơn một chút, rồi huýt sáo trọn một bài.
What kind of compliment stays with you?|Lời khen kiểu nào bạn nhớ mãi?|The ones about something I worked on. What was the last nice thing you heard?|Khen việc tôi đã bỏ công làm. Lời dễ thương gần nhất bạn nghe là gì?
=compliment:lời khen|accept:nhận, chấp nhận|praise:khen ngợi|whistle:cái còi; huýt sáo|stay with me:còn mãi trong tôi|look great on you:rất hợp với bạn
#Học một ngôn ngữ khác|Learning another language
>Let's talk about languages. Which one do you want to learn after English?|Mình nói về các thứ tiếng nhé. Sau tiếng Anh bạn muốn học tiếng gì?|I'd like to learn Korean because I love the movies.|Tôi muốn học tiếng Hàn vì mê phim Hàn.
If you could learn one more language, which one would it be?|Nếu được học thêm một thứ tiếng, bạn chọn tiếng gì?|Italian, because I think even an argument sounds delicious in it.|Tiếng Ý, vì tôi thấy cãi nhau bằng tiếng đó nghe cũng ngon.
Which English sound is the hardest for you?|Âm tiếng Anh nào khó nhất với bạn?|The first one in thirsty. I just tell people that I need water.|Âm đầu trong chữ thirsty. Tôi cứ bảo người ta là tôi cần nước.
How did you practice it?|Bạn luyện âm đó thế nào?|I put my tongue between my teeth and scared everyone on the bus.|Tôi đặt lưỡi giữa hai hàm răng và làm cả xe buýt sợ.
What is difficult about your own language?|Tiếng của bạn có gì khó?|It's about music. One small word can have six meanings if your voice moves.|Khó ở nhạc điệu. Một chữ nhỏ đổi giọng là có sáu nghĩa.
Has English changed you?|Tiếng Anh có làm bạn thay đổi không?|A little. I think I'm braver in English because I know fewer words.|Một chút. Tôi nghĩ mình bạo dạn hơn khi nói tiếng Anh, vì biết ít từ hơn.
=language:ngôn ngữ|tongue:cái lưỡi|meaning:ý nghĩa|pronounce:phát âm|mother tongue:tiếng mẹ đẻ|italian:tiếng Ý
@Khoa học|Science|khoa-hoc
#Điều thú vị tôi vừa biết|Something interesting I learned
>Here is a fun fact. An octopus has three hearts! Do you know any fun facts?|Kể bạn nghe điều này hay lắm. Bạch tuộc có ba trái tim! Bạn có biết điều gì thú vị không?|Yes! I read that honey almost never goes bad.|Có! Tôi đọc thấy mật ong gần như không bao giờ hỏng.
What is the most interesting thing you learned this week?|Tuần này bạn biết được điều gì thú vị nhất?|I learned that an octopus has three hearts. I have trouble with one.|Tôi biết là bạch tuộc có ba trái tim. Tôi có một mà đã khổ.
Where did you read that?|Bạn đọc ở đâu thế?|In my daughter's science book. I was only looking for her lost homework.|Trong sách khoa học của con gái. Tôi chỉ định tìm bài tập nó làm mất.
Is there anything else like that?|Còn điều gì như thế nữa không?|Yes! Honey almost never goes bad. People found some from the time of kings.|Có! Mật ong gần như không bao giờ hỏng. Người ta tìm thấy mật ong từ thời vua chúa.
Did anyone taste it?|Có ai nếm không?|I think some scientists did. I'd taste it, too, with a little warm bread.|Hình như có nhà khoa học nếm. Tôi cũng sẽ nếm, với ít bánh mì nóng.
Why do you like facts like these?|Sao bạn thích mấy điều như vậy?|They make the world feel bigger, and they save me at boring dinners.|Chúng làm thế giới rộng hơn, và cứu tôi trong mấy bữa tối tẻ nhạt.
=octopus:con bạch tuộc|fact:sự thật|go bad:hỏng, thiu|scientist:nhà khoa học|have trouble with:gặp khó với|discover:khám phá ra
#Một nhà khoa học tôi nể|A scientist I admire
>Let's talk about great scientists. Who do you admire, and why?|Mình nói về các nhà khoa học lớn nhé. Bạn nể ai, và vì sao?|I admire Marie Curie because she never gave up.|Tôi nể Marie Curie vì bà không bao giờ bỏ cuộc.
Which scientist do you admire most?|Bạn nể nhà khoa học nào nhất?|Marie Curie. I read a book about her, and I couldn't put it down.|Marie Curie. Tôi đọc sách về bà và không đặt xuống được.
What is her story about?|Chuyện đời bà thế nào?|It's about a woman who worked for years in a cold, old shed.|Kể về một người phụ nữ làm việc nhiều năm trong nhà kho cũ lạnh lẽo.
What did she discover?|Bà khám phá ra điều gì?|She discovered two new elements, and she won the Nobel Prize twice.|Bà tìm ra hai nguyên tố mới, và hai lần nhận giải Nobel.
What surprised you about her?|Điều gì về bà làm bạn ngạc nhiên?|Her notebooks are still dangerous to touch today. I found that unbelievable.|Sổ ghi chép của bà tới giờ chạm vào vẫn nguy hiểm. Tôi thấy không thể tin nổi.
What can we learn from her?|Mình học được gì từ bà?|I think she shows us that curiosity is stronger than a cold room.|Tôi nghĩ bà cho thấy sự tò mò mạnh hơn cả một căn phòng lạnh.
=element:nguyên tố|prize:giải thưởng|unbelievable:không thể tin nổi|curiosity:sự tò mò|shed:nhà kho nhỏ|stronger than:mạnh hơn
#Bầu trời và vũ trụ|Space
>Look up! The sky is full of stars. What do you think about when you see them?|Nhìn lên kìa! Trời đầy sao. Nhìn sao bạn nghĩ gì?|I think about how small we are.|Tôi nghĩ mình thật nhỏ bé.
Would you like to go to space one day?|Bạn có muốn bay vào vũ trụ không?|I'd love to, if someone can bring me back before dinner.|Muốn chứ, nếu có ai đưa tôi về trước bữa tối.
What would you look at first?|Đầu tiên bạn sẽ nhìn gì?|I'd look for our own planet. I think it must look small and quiet.|Tôi sẽ tìm hành tinh của mình. Chắc nó trông nhỏ bé và yên lặng.
Do you think there is life out there?|Bạn nghĩ ngoài kia có sự sống không?|I think so. There are so many stars that we can't be the only ones.|Tôi nghĩ có. Nhiều sao đến thế, đâu thể chỉ có mình mình.
What would you say to someone from another planet?|Gặp người hành tinh khác bạn sẽ nói gì?|I'd say hello, offer them noodles, and ask if they have good internet.|Tôi sẽ chào, mời ăn mì, và hỏi ở đó mạng có nhanh không.
How do you feel when you look at the night sky?|Nhìn trời đêm bạn thấy thế nào?|My problems get smaller, and my neck starts to hurt. It's a fair trade.|Chuyện phiền lòng nhỏ lại, còn cổ thì bắt đầu mỏi. Đổi vậy cũng đáng.
=space:vũ trụ; khoảng trống|planet:hành tinh|sky:bầu trời|neck:cái cổ|astronaut:phi hành gia|a fair trade:đổi chác sòng phẳng
#Người máy|Robots
>I found a robot that can cook and clean. Would you want one at home?|Tôi thấy có con người máy biết nấu ăn và dọn nhà. Bạn có muốn một con không?|Yes, but only if it can wash the dishes, too.|Có, nhưng chỉ khi nó biết rửa bát nữa.
Would you like a robot at home?|Bạn có muốn có người máy trong nhà không?|We already have one. It cleans the floor and is afraid of my cat.|Nhà tôi có một con rồi. Nó lau nhà và sợ con mèo.
What else should a robot do?|Nó nên làm thêm việc gì?|I think it should fold clothes, because nobody in my family will.|Tôi nghĩ nên gấp quần áo, vì cả nhà chẳng ai chịu gấp.
Is there a job a robot shouldn't do?|Có việc gì người máy không nên làm không?|It shouldn't hold a baby or say sorry for me. Those jobs are mine.|Không nên bế em bé hay xin lỗi thay tôi. Đó là việc của tôi.
Are you worried about robots at work?|Bạn có lo người máy ở chỗ làm không?|A little. My brother's factory has ten now, and he's learning to repair them.|Hơi lo. Nhà máy anh tôi giờ có mười con, và anh đang học cách sửa chúng.
Could you be friends with a robot?|Bạn làm bạn với người máy được không?|Maybe. It would remember my birthday, but would it eat the cake?|Có thể. Nó sẽ nhớ sinh nhật tôi, nhưng nó có ăn bánh không?
=robot:người máy|fold:gấp|replace:thay thế|machine part:linh kiện máy|be friends with:làm bạn với|smart device:thiết bị thông minh
#Thuốc mới|New medicine
>There was good news about a new medicine today. Did you hear about it?|Hôm nay có tin vui về một loại thuốc mới. Bạn nghe chưa?|Yes, I think it can help many people.|Rồi, tôi nghĩ nó giúp được nhiều người.
Did you read about the new medicine?|Bạn đọc tin về thuốc mới chưa?|Yes, it's about a small pill that could help people with weak hearts.|Rồi, nói về một viên thuốc nhỏ có thể giúp người bị yếu tim.
How do they know it works?|Sao họ biết là nó hiệu quả?|They tested it for nine years, first in a lab and then with volunteers.|Họ thử chín năm, đầu tiên trong phòng thí nghiệm, rồi với người tình nguyện.
Nine years? That's a long time.|Chín năm? Lâu thật đấy.|It is, but I think slow and safe is better than fast and sorry.|Lâu thật, nhưng tôi nghĩ chậm mà an toàn còn hơn nhanh rồi hối hận.
Would you be a volunteer for a test?|Bạn có làm người tình nguyện thử thuốc không?|I'm not sure. I found it scary until I met a woman who did it.|Tôi chưa chắc. Tôi thấy sợ, cho tới khi gặp một cô đã làm việc đó.
What did she tell you?|Cô ấy nói gì với bạn?|She said, somebody once did this for me, and I never knew their name.|Cô bảo, từng có ai đó làm việc này vì tôi, mà tôi chẳng biết tên họ.
=lab:phòng thí nghiệm|test:thử nghiệm; bài kiểm tra|cure:chữa khỏi|vaccine:vắc-xin|somebody:một ai đó|research:nghiên cứu
#Thí nghiệm ở trường|A school experiment
>Let's go back to science class. What experiment do you remember?|Mình quay lại giờ khoa học nhé. Bạn nhớ thí nghiệm nào?|We made a small volcano, and it was a big mess.|Chúng tôi làm núi lửa nhỏ, và bày bừa hết cả lớp.
What experiment do you remember from school?|Bạn nhớ thí nghiệm nào ở trường?|We made a volcano with vinegar, and it was about ten times too big.|Chúng tôi làm núi lửa bằng giấm, và nó to quá mức chừng mười lần.
What went wrong?|Trục trặc ở đâu?|My partner thought that more was better. He poured in the whole bottle.|Bạn cùng nhóm nghĩ càng nhiều càng tốt. Cậu ấy đổ hết cả chai.
What did the teacher do?|Cô giáo làm gì?|She was standing very close. I think she smelled like salad all day.|Cô đứng ngay sát đó. Tôi nghĩ cả ngày cô có mùi như món gỏi.
Did the lesson teach you something?|Buổi đó có dạy bạn được gì không?|Yes, I learned that you should write down the numbers and stand back.|Có, tôi biết là phải ghi số liệu và đứng lùi ra.
Did it make you like science?|Nó có làm bạn thích khoa học không?|It did. I found it exciting that a mistake could be so beautiful.|Có. Tôi thấy thích thú vì một lỗi sai lại đẹp đến thế.
=experiment:thí nghiệm|volcano:núi lửa|vinegar:giấm|pour:đổ, rót|stand back:đứng lùi ra|explode:nổ
#Động vật thông minh|Clever animals
>My cat can open the fridge! What is the smartest thing your pet can do?|Con mèo nhà tôi mở được tủ lạnh! Thú cưng của bạn làm được trò gì thông minh nhất?|My dog can bring me my shoes.|Con chó nhà tôi biết mang giày tới cho tôi.
What is the smartest animal you know?|Con vật thông minh nhất bạn biết là con gì?|My neighbor's parrot. It says hello, and it also says, who ate my rice?|Con vẹt nhà hàng xóm. Nó biết chào, và còn biết nói, ai ăn cơm của tôi?
Can animals really think?|Con vật có thật sự biết nghĩ không?|I think so. Crows use sticks as tools, and they remember people's faces.|Tôi nghĩ có. Quạ dùng que làm dụng cụ, và nhớ được mặt người.
Have you ever seen that yourself?|Bạn từng tận mắt thấy chưa?|Yes, I was rude to a crow once. It shouted at me for a month.|Rồi, có lần tôi xua một con quạ. Nó mắng tôi cả tháng.
What about your own pet?|Còn thú cưng của bạn?|My dog knows the word vet, so now we have to spell it.|Con chó nhà tôi hiểu chữ thú y, nên giờ cả nhà phải đánh vần.
What can we learn from animals?|Mình học được gì từ con vật?|They don't worry about yesterday. I find that smarter than my phone.|Chúng không lo chuyện hôm qua. Tôi thấy thế còn thông minh hơn điện thoại.
=parrot:con vẹt|crow:con quạ|stick:cái que; dính vào|clever:khôn, lanh lợi|elephant:con voi|dolphin:cá heo
#Não và trí nhớ|The brain and memory
>Let's test your memory! What did you eat for breakfast three days ago?|Mình thử trí nhớ nhé! Ba hôm trước bạn ăn sáng món gì?|I think I had bread and eggs, but I'm not sure.|Hình như bánh mì với trứng, nhưng tôi không chắc.
Do you have a good memory?|Trí nhớ của bạn có tốt không?|I remember songs from years ago, but not why I opened the fridge.|Tôi nhớ bài hát từ nhiều năm trước, mà không nhớ mở tủ lạnh làm gì.
How do you remember new words?|Bạn nhớ từ mới bằng cách nào?|I put them in silly pictures. For stubborn, I think of my uncle's goat.|Tôi gắn chúng vào hình ngớ ngẩn. Chữ bướng thì tôi nghĩ tới con dê của chú.
Does sleep really help?|Ngủ có giúp thật không?|Yes. I read an article about it. The brain saves the day while we sleep.|Có. Tôi đọc một bài báo. Não lưu lại cả ngày trong lúc mình ngủ.
What is the strangest thing you remember?|Điều lạ nhất bạn còn nhớ là gì?|My first teacher's phone number. I can't use it, but I can't delete it.|Số điện thoại của cô giáo đầu tiên. Không dùng được, mà cũng không xóa được.
How do you keep your brain young?|Bạn giữ cho đầu óc trẻ bằng cách nào?|I learn something small every day. What did you have for lunch yesterday?|Mỗi ngày tôi học một điều nhỏ. Trưa hôm qua bạn ăn gì?
=brain:bộ não|silly:ngớ ngẩn|strangest:lạ nhất|mental:thuộc về trí óc|memorize:học thuộc|focus on:tập trung vào
#Một phát minh quan trọng|An important invention
>Imagine your home without one machine. Which one would you miss the most?|Thử tưởng tượng nhà bạn thiếu một cái máy. Bạn sẽ nhớ cái nào nhất?|I'd miss the washing machine, I think.|Chắc tôi nhớ cái máy giặt.
What do you think is the most important invention?|Theo bạn phát minh nào quan trọng nhất?|I think it's the washing machine. It gave my grandmother her afternoons back.|Tôi nghĩ là máy giặt. Nó trả lại những buổi chiều cho bà tôi.
Not the computer?|Không phải máy tính à?|Computers are great, but they have never washed clothes for nine children.|Máy tính thì hay, nhưng nó chưa giặt đồ cho chín đứa con bao giờ.
What did she do with her afternoons?|Bà làm gì với những buổi chiều đó?|She learned to read. She was fifty, and she started with my comic books.|Bà học đọc. Bà năm mươi tuổi, và bắt đầu bằng truyện tranh của tôi.
What invention would you remove?|Bạn muốn bỏ phát minh nào?|The alarm clock. I think it's just a machine that stops good dreams.|Đồng hồ báo thức. Tôi thấy nó chỉ là cái máy ngắt giấc mơ đẹp.
What should someone invent next?|Người ta nên phát minh gì tiếp theo?|Socks that stay together. I think I've lost about forty left ones.|Tất tự dính thành đôi. Chắc tôi làm mất chừng bốn mươi chiếc bên trái rồi.
=invention:phát minh|invent:phát minh ra|washing machine:máy giặt|comic book:truyện tranh|remove:bỏ đi|engineer:kỹ sư
#Khoa học trong bếp|Science in the kitchen
>I'm cutting onions, and I can't stop crying! Do you know a trick?|Tôi đang thái hành mà nước mắt cứ chảy! Bạn có mẹo gì không?|Yes, put them in the fridge first.|Có, bỏ hành vào tủ lạnh trước đi.
Why do you say cooking is science?|Sao bạn bảo nấu ăn là khoa học?|Because I change one thing at a time, and I write down the result.|Vì mỗi lần tôi chỉ đổi một thứ, và ghi lại kết quả.
Why do onions make us cry?|Sao hành làm mình chảy nước mắt?|They let out a gas when you cut them. I think they're fighting back.|Lúc bị cắt, chúng thoát ra một loại khí. Tôi nghĩ chúng đang chống trả.
How do you stop the tears?|Làm sao để khỏi cay mắt?|I put the onion in the fridge first. I found that it really helps.|Tôi bỏ hành vào tủ lạnh trước. Tôi thấy có tác dụng thật.
What was your best kitchen experiment?|Thí nghiệm bếp núc thành công nhất của bạn?|I put coffee in my beef stew. My family thought I was a genius.|Tôi cho cà phê vào món bò hầm. Cả nhà tưởng tôi là thiên tài.
And your worst one?|Còn lần dở nhất?|I baked a cake without eggs, sugar, or luck. Now it holds the door open.|Tôi nướng cái bánh không trứng, không đường, không may mắn. Giờ nó dùng để chặn cửa.
=let out:thoát ra|genius:thiên tài|stew:món hầm|chemical reaction:phản ứng hóa học|temperature:nhiệt độ|hold the door open:giữ cửa mở`,
11:`@Kế hoạch và ước mơ|Plans and dreams|uoc-mo
#Cuối tuần này|This weekend
>It's almost the weekend! What are you going to do?|Sắp cuối tuần rồi! Bạn định làm gì?|I'm going to paint a room with my brother.|Tôi sẽ sơn phòng cùng anh trai.
What are you going to do this weekend?|Cuối tuần này bạn định làm gì?|I'm going to paint my daughter's room, and she's going to give the orders.|Tôi sẽ sơn phòng cho con gái, còn nó sẽ ra lệnh.
What color did she choose?|Cô bé chọn màu gì?|She wants one green wall, one yellow wall, and a big purple door.|Nó muốn một bức tường xanh lá, một bức vàng, và cánh cửa to màu tím.
Will you do it all by yourself?|Bạn làm hết một mình à?|My brother is going to help me if I make my famous chicken curry.|Anh trai sẽ giúp nếu tôi nấu món cà ri gà trứ danh.
What if it rains all weekend?|Nhỡ mưa cả cuối tuần thì sao?|If it rains, the paint won't dry, and we'll just play cards on the floor.|Nếu mưa thì sơn không khô, và chúng tôi ngồi dưới sàn chơi bài thôi.
Can I come and help?|Tôi tới giúp được không?|Of course! Wear old clothes, because you're going to go home green and yellow.|Được chứ! Mặc đồ cũ nhé, vì lúc về bạn sẽ xanh xanh vàng vàng.
=give orders:ra lệnh|purple:màu tím|paint a room:sơn phòng|brush:cây cọ; chải|by yourself:một mình bạn|a busy weekend:cuối tuần bận rộn
#Tháng tới|Next month
>Let's look at next month. What are you going to do first?|Mình xem tháng tới nhé. Đầu tiên bạn sẽ làm gì?|First, I'm going to visit my grandmother.|Đầu tiên tôi sẽ về thăm bà.
Do you have any plans for next month?|Tháng tới bạn có kế hoạch gì không?|Yes, I'm going to visit my grandmother and help her sell her oranges.|Có, tôi sẽ về thăm bà và giúp bà bán cam.
How long are you going to stay?|Bạn định ở bao lâu?|I hope to stay for a week, if my boss doesn't need me here.|Tôi mong ở được một tuần, nếu sếp không cần tôi ở đây.
What else is going to happen?|Còn chuyện gì sắp tới nữa?|My sister is going to have a baby, so my phone will always be on.|Chị tôi sắp sinh em bé, nên điện thoại tôi lúc nào cũng mở.
Are you going to save any money?|Bạn có định để dành tiền không?|I want to, but if the baby is cute, I'll buy too many tiny shoes.|Muốn chứ, nhưng nếu em bé dễ thương thì tôi sẽ mua quá nhiều giày tí hon.
What are you looking forward to the most?|Bạn mong chờ điều gì nhất?|The first morning there. My grandmother will wake me up at five, and I won't complain.|Buổi sáng đầu tiên ở đó. Năm giờ bà sẽ gọi tôi dậy, và tôi sẽ không kêu ca.
=cute:dễ thương|hope to:hy vọng sẽ|orange:quả cam; màu cam|calendar:cuốn lịch|plan ahead:tính trước|due date:ngày dự sinh; hạn nộp
#Năm tới của tôi|My plans for next year
>A new year is coming soon. What is one thing you want to change?|Sắp sang năm mới rồi. Có điều gì bạn muốn thay đổi?|I want to sleep more and speak English every day.|Tôi muốn ngủ nhiều hơn và ngày nào cũng nói tiếng Anh.
What do you want to change next year?|Năm tới bạn muốn thay đổi điều gì?|I want to read more, sleep more, and say sorry a lot faster.|Tôi muốn đọc nhiều hơn, ngủ nhiều hơn, và xin lỗi nhanh hơn hẳn.
How are you going to do that?|Bạn sẽ làm thế nào?|I'm going to leave my phone in the kitchen at ten every night.|Mười giờ mỗi tối tôi sẽ để điện thoại trong bếp.
What is your biggest goal?|Mục tiêu lớn nhất của bạn là gì?|I hope to speak English for thirty minutes without looking up a single word.|Tôi mong nói tiếng Anh ba mươi phút mà không phải tra chữ nào.
What will you do if you get tired in March?|Nếu tới tháng Ba bạn nản thì sao?|If I get tired, I'll do five minutes a day, but I won't stop.|Nếu nản, tôi sẽ học năm phút mỗi ngày, nhưng không dừng.
Who is going to remind you?|Ai sẽ nhắc bạn?|You are! If I disappear for a week, please send me an angry message.|Bạn chứ ai! Nếu tôi biến mất một tuần, hãy gửi tôi một tin nhắn giận dữ.
=look up:tra cứu|resolution:quyết tâm đầu năm|remind:nhắc nhở|single:duy nhất; độc thân|step by step:từng bước một|stay motivated:giữ động lực
#Học thêm một thứ mới|Taking a new class
>It's never too late to learn. What do you want to learn next?|Học thì không bao giờ muộn. Sắp tới bạn muốn học gì?|I want to learn photography.|Tôi muốn học chụp ảnh.
Are you going to study anything new?|Bạn có định học gì mới không?|Yes, I'm going to take a photography class on Tuesday evenings.|Có, tối thứ Ba tôi sẽ đi học lớp chụp ảnh.
Why photography?|Sao lại là chụp ảnh?|My parents are getting older, and I want to take good pictures of them laughing.|Bố mẹ tôi ngày một già, và tôi muốn chụp đẹp những lúc bố mẹ cười.
How much will it cost?|Hết bao nhiêu tiền?|About a hundred dollars, so I'm going to skip coffee for two months.|Chừng một trăm đô, nên tôi sẽ nhịn cà phê hai tháng.
What if you're the oldest one in the class?|Nhỡ bạn lớn tuổi nhất lớp thì sao?|If I'm the oldest, I'll bring the snacks, and everyone will love me.|Nếu lớn tuổi nhất, tôi sẽ mang đồ ăn vặt, và ai cũng quý tôi.
What do you hope to do after the class?|Học xong bạn mong làm được gì?|I hope to make one small book of pictures and give it to my mother.|Tôi mong làm một cuốn ảnh nhỏ và tặng mẹ.
=photography:việc chụp ảnh|take a class:theo học một lớp|the oldest one:người lớn tuổi nhất|degree:bằng cấp; độ|beginner:người mới học|sign up for:đăng ký
#Đổi việc|Changing jobs
>Let's talk about your job. Do you want to stay, or do you want to change?|Mình nói về công việc của bạn nhé. Bạn muốn ở lại hay muốn đổi?|I want to stay for now, but I hope to learn more.|Tạm thời tôi muốn ở lại, nhưng mong học được nhiều hơn.
Are you going to change jobs?|Bạn định đổi việc à?|I think so. If nothing changes by June, I'm going to start looking.|Chắc vậy. Nếu tới tháng Sáu không có gì khác, tôi sẽ bắt đầu tìm.
What do you want from a new job?|Bạn muốn gì ở công việc mới?|I want to learn something every week, and I want to eat dinner at home.|Tôi muốn tuần nào cũng học được điều gì đó, và muốn ăn tối ở nhà.
Will you tell your boss first?|Bạn có nói với sếp trước không?|Yes, I'll tell her in person. She won't hear it from anyone else.|Có, tôi sẽ gặp và nói trực tiếp. Sếp sẽ không phải nghe từ người khác.
What if the new job is worse?|Nhỡ chỗ mới tệ hơn thì sao?|If it's worse, I'll learn what I really need, and then I'll try again.|Nếu tệ hơn, tôi sẽ hiểu mình thật sự cần gì, rồi thử lại.
When are you going to decide?|Khi nào bạn quyết định?|I'm going to decide on Sunday, after a long walk and a big bowl of noodles.|Chủ nhật tôi sẽ quyết, sau một cuộc đi bộ dài và một bát mì to.
=in person:gặp trực tiếp|opportunity:cơ hội|change jobs:đổi việc|worse:tệ hơn|apply for:nộp đơn xin|promotion:sự thăng chức
#Mở một quán nhỏ|Opening a small cafe
>Imagine you have your own small shop. What are you going to sell?|Thử tưởng tượng bạn có một quán nhỏ. Bạn sẽ bán gì?|I'm going to sell coffee and banana cake.|Tôi sẽ bán cà phê và bánh chuối.
What is your dream business?|Bạn mơ mở quán gì?|I want to open a tiny cafe where every table has a different lamp.|Tôi muốn mở một quán cà phê tí hon, mỗi bàn một cái đèn khác nhau.
Where are you going to open it?|Bạn định mở ở đâu?|I hope to find a quiet street near a school, because parents need coffee.|Tôi mong tìm được con phố yên tĩnh gần trường, vì phụ huynh cần cà phê.
What will you serve?|Quán sẽ bán gì?|I'll serve coffee, banana cake, and hot soup, but the soup is only for rainy days.|Cà phê, bánh chuối và canh nóng, nhưng canh chỉ bán ngày mưa.
What if nobody comes?|Nhỡ không ai tới thì sao?|If nobody comes on the first day, I'll invite every neighbor and call it a party.|Nếu ngày đầu không ai tới, tôi sẽ mời hết hàng xóm và gọi đó là bữa tiệc.
What are you going to call it?|Bạn sẽ đặt tên quán là gì?|I'm going to call it Five More Minutes. Will you stop by one day?|Tôi sẽ đặt là Năm Phút Nữa Thôi. Hôm nào bạn ghé nhé?
=serve:phục vụ|stop by:ghé qua|banana:quả chuối|be my own boss:tự làm chủ|opening day:ngày khai trương|decorate:trang trí
#Nếu thế này thì sao|What if
>Let's play a game called What If. What will you do if it rains tomorrow?|Mình chơi trò Nếu Thì nhé. Nếu mai mưa bạn sẽ làm gì?|If it rains, I'll stay home and make soup.|Nếu mưa, tôi sẽ ở nhà nấu canh.
What will you do if you finish work early today?|Nếu hôm nay xong việc sớm, bạn sẽ làm gì?|If I finish early, I'll pick up my son and surprise him with ice cream.|Nếu xong sớm, tôi sẽ đón con trai và cho nó bất ngờ với cây kem.
And if the ice cream shop is closed?|Nếu tiệm kem đóng cửa?|If it's closed, we'll make our own with bananas and a lot of hope.|Nếu đóng cửa, tôi với nó sẽ tự làm bằng chuối và thật nhiều hy vọng.
What if he wants to stay with his friends?|Nhỡ cậu bé muốn ở lại chơi với bạn?|If he wants to stay, I'll sit under a tree and wait like a good parent.|Nếu nó muốn ở lại, tôi sẽ ngồi dưới gốc cây chờ, như phụ huynh gương mẫu.
What will happen if you don't practice English for a month?|Nếu một tháng bạn không luyện tiếng Anh thì sao?|If I stop for a month, the words will hide, but I'll find them again.|Nếu nghỉ một tháng, chữ sẽ trốn mất, nhưng tôi sẽ tìm lại được.
What if I call you at midnight?|Nếu nửa đêm tôi gọi thì sao?|If you call me at midnight, I'll answer, but my English will still be asleep.|Nếu nửa đêm bạn gọi, tôi sẽ nghe máy, nhưng tiếng Anh của tôi vẫn còn ngủ.
=unless:trừ khi|otherwise:nếu không thì|depend on:tùy vào|make our own:tự làm lấy|possible:có thể xảy ra|just in case:phòng khi
#Ước mơ lớn|My big dream
>Close your eyes and think big. What is your dream?|Nhắm mắt lại và nghĩ thật lớn nhé. Ước mơ của bạn là gì?|I want to build a library in my village.|Tôi muốn xây một thư viện ở làng.
What is your big dream?|Ước mơ lớn của bạn là gì?|I want to build a small library in my village, with a bright red roof.|Tôi muốn xây một thư viện nhỏ ở làng, mái đỏ tươi.
Why a library?|Sao lại là thư viện?|When I was a child, we had only one book, and eleven of us shared it.|Hồi nhỏ chúng tôi chỉ có một cuốn sách, mười một đứa đọc chung.
How are you going to start?|Bạn sẽ bắt đầu thế nào?|I'm going to collect a hundred books, and my old school will lend me a room.|Tôi sẽ gom một trăm cuốn sách, và trường cũ sẽ cho tôi mượn một phòng.
Is it going to be difficult?|Có khó không?|It will be, but if a hundred people each give one book, that's a beginning.|Khó chứ, nhưng nếu một trăm người mỗi người cho một cuốn, thế là có khởi đầu.
What do you hope to see there one day?|Bạn mong một ngày thấy gì ở đó?|I hope to see a child who forgets to go home for dinner.|Tôi mong thấy một đứa trẻ mải đọc quên cả về ăn cơm.
=collect:gom, sưu tầm|dream big:mơ lớn|come true:thành sự thật|each:mỗi|donate:quyên tặng|one day:một ngày nào đó
#Khi về già|When I'm old
>Let's go forty years into the future. Where are you living?|Mình đi tới bốn mươi năm sau nhé. Bạn đang sống ở đâu?|I hope I'll be in a small house by the sea.|Tôi mong mình ở trong căn nhà nhỏ bên bờ biển.
What do you want to do when you're old?|Khi về già bạn muốn làm gì?|I want to live near the sea and grow the biggest tomatoes in town.|Tôi muốn sống gần biển và trồng cà chua to nhất vùng.
Who will you live near?|Bạn sẽ sống gần ai?|I hope my best friend will live next door, so we can argue every morning.|Tôi mong bạn thân sống sát vách, để sáng nào hai người cũng cãi nhau.
What will you wear?|Bạn sẽ mặc gì?|I'll wear big hats and bright shirts, and I won't ask for anyone's opinion.|Tôi sẽ đội mũ to, mặc áo sặc sỡ, và chẳng hỏi ý kiến ai.
What are you going to do if you're bored?|Nếu buồn chán bạn sẽ làm gì?|If I'm bored, I'll learn the guitar and play it badly for the whole street.|Nếu chán, tôi sẽ học ghi-ta và đàn dở cho cả phố nghe.
What should you do now to get there?|Giờ bạn nên làm gì để được như thế?|I'm going to save a little, walk a lot, and keep my friends close.|Tôi sẽ để dành một ít, đi bộ thật nhiều, và giữ bạn bè bên mình.
=retirement:tuổi nghỉ hưu|keep someone close:giữ ai bên mình|wrinkle:nếp nhăn|old age:tuổi già|by the sea:bên bờ biển|pension:lương hưu
#Nếu trúng số|If I win the lottery
>I bought a lottery ticket for you! What will you do if you win?|Tôi mua cho bạn một tờ vé số! Trúng thì bạn làm gì?|If I win, I'll buy my parents a new roof.|Nếu trúng, tôi sẽ làm mái nhà mới cho bố mẹ.
What will you do if you win the lottery?|Nếu trúng số bạn sẽ làm gì?|If I win, I'll sit down first, and then I'll check the numbers nine times.|Nếu trúng, tôi sẽ ngồi xuống đã, rồi dò lại số chín lần.
And when you're sure about it?|Rồi khi đã chắc chắn?|I'll pay my parents' bills, and I'm going to fix the bridge in our village.|Tôi sẽ trả hết hóa đơn cho bố mẹ, và sửa cây cầu trong làng.
Will you quit your job?|Bạn có nghỉ việc không?|Not right away. I want to see my boss's face for one more day.|Chưa nghỉ ngay. Tôi muốn nhìn mặt sếp thêm một ngày nữa.
Who are you going to tell?|Bạn sẽ kể cho ai?|I'll tell only one person, and by dinner, the whole street will know.|Tôi chỉ kể cho một người thôi, và tới bữa tối cả phố đều biết.
Do you often buy tickets?|Bạn có hay mua vé số không?|I've never bought one, so if I win, it's going to be a real miracle.|Tôi chưa mua bao giờ, nên nếu trúng thì đúng là phép màu.
=win the lottery:trúng số|miracle:phép màu|lottery ticket:tờ vé số|by dinner:tới bữa tối|millionaire:triệu phú|luck:vận may
@Môi trường|Nature and weather|moi-truong
#Đồ nhựa mỗi ngày|Plastic every day
>I'm trying to use less plastic this week. Do you want to try with me?|Tuần này tôi đang cố dùng bớt đồ nhựa. Bạn thử cùng tôi không?|Yes! I'm going to bring my own cup.|Có! Tôi sẽ mang ly riêng.
How much plastic do you throw away in a day?|Mỗi ngày bạn vứt bao nhiêu đồ nhựa?|I counted yesterday. It was eleven pieces, and nine of them were from lunch.|Hôm qua tôi đếm rồi. Mười một món, trong đó chín món từ bữa trưa.
How are you going to use less?|Bạn sẽ dùng bớt bằng cách nào?|I'm going to carry my own cup, and I'll say no to straws.|Tôi sẽ mang ly riêng, và không lấy ống hút.
What if the shop gives you a bag anyway?|Nhỡ cửa hàng vẫn đưa túi thì sao?|If they give me one, I'll smile, hand it back, and use my pockets.|Nếu họ đưa, tôi sẽ cười, trả lại, và nhét vào túi quần.
Is it going to be hard to change?|Thay đổi có khó không?|The first week will be hard, but after that, my hands will do it for me.|Tuần đầu sẽ khó, nhưng sau đó tay tôi sẽ tự làm theo quen.
What does your family think about it?|Cả nhà nghĩ sao?|My mother washes every plastic bag and hangs them like laundry. She's my hero.|Mẹ tôi rửa từng cái túi nhựa rồi phơi như phơi đồ. Mẹ là người hùng của tôi.
=laundry:đồ giặt|hero:người hùng|hand it back:đưa trả lại|single-use:dùng một lần|anyway:dù vậy, vẫn cứ|refill:rót đầy lại
#Phân loại rác|Sorting the trash
>Quick question! Which bin does a coffee cup go in?|Hỏi nhanh nhé! Ly cà phê bỏ vào thùng nào?|I think the paper cup goes in one bin and the lid in another.|Tôi nghĩ ly giấy vào một thùng, còn nắp vào thùng khác.
Why do you have three trash cans?|Sao nhà bạn có ba thùng rác?|One is for food, one is for paper, and one is for everything I regret buying.|Một cho thức ăn, một cho giấy, và một cho những thứ tôi hối hận vì đã mua.
Is it a lot of work?|Có mất công lắm không?|Not really. If you rinse things first, it'll only take two minutes a day.|Không hẳn. Nếu tráng qua trước thì mỗi ngày chỉ mất hai phút.
What happens to the old food?|Đồ ăn thừa thì sao?|I'm going to turn it into soil for my tomatoes. The worms are helping me.|Tôi sẽ biến nó thành đất trồng cà chua. Mấy con giun đang giúp tôi.
Worms? In your apartment?|Giun á? Trong căn hộ của bạn?|Yes, on the balcony. If you visit on Sunday, I'll introduce you to them.|Ừ, ngoài ban công. Chủ nhật bạn tới, tôi sẽ giới thiệu bạn với chúng.
Do your neighbors sort their trash, too?|Hàng xóm có phân loại rác không?|Some of them do. I hope to get the whole building to try it next year.|Vài nhà có. Tôi mong năm tới cả tòa nhà cùng thử.
=worm:con giun|rinse:tráng qua nước|soil:đất trồng|food waste:rác thức ăn|turn into:biến thành|bin:thùng rác
#Không khí hôm nay|The air today
>The sky looks gray today. How is the air where you live?|Hôm nay trời xám xịt. Chỗ bạn không khí thế nào?|It's not good. I'm going to wear a mask.|Không tốt lắm. Tôi sẽ đeo khẩu trang.
Why are you wearing a mask?|Sao bạn đeo khẩu trang thế?|The air is bad today. I can't even see the tall building near the river.|Hôm nay không khí xấu. Tôi còn không thấy tòa nhà cao gần sông.
How do you know it's bad?|Sao bạn biết là xấu?|My phone shows a big purple number, and my nose agrees with it.|Điện thoại hiện con số to màu tím, và cái mũi tôi cũng đồng ý.
Are you going to go running this evening?|Chiều nay bạn có chạy bộ không?|No. If the number stays this high, I'm going to exercise in my living room.|Không. Nếu số vẫn cao thế này, tôi sẽ tập trong phòng khách.
What makes the air so dirty?|Cái gì làm không khí bẩn thế?|It's the traffic, the dust, and the smoke when people burn their trash.|Do xe cộ, bụi, và khói khi người ta đốt rác.
Will it get better soon?|Sắp tới có đỡ không?|I hope so. If it rains tonight, we'll see the mountains again tomorrow.|Tôi mong vậy. Nếu tối nay mưa, mai mình lại thấy núi.
=mask:khẩu trang; mặt nạ|dust:bụi|air quality:chất lượng không khí|lung:lá phổi|visible:nhìn thấy được|breathe in:hít vào
#Trời ngày càng nóng|Hotter every year
>Phew, it's so hot today! How are you going to stay cool?|Phù, hôm nay nóng quá! Bạn sẽ làm gì cho mát?|I'm going to stay indoors and drink a lot of water.|Tôi sẽ ở trong nhà và uống thật nhiều nước.
Is it just me, or is it hotter this year?|Mình tôi thấy năm nay nóng hơn, hay ai cũng thế?|It's not just you. I think I could fry an egg on my motorbike seat.|Không phải mình bạn đâu. Chắc tôi rán được trứng trên yên xe máy.
What was summer like when you were young?|Hồi bạn nhỏ mùa hè thế nào?|We slept on the roof with one fan, and we needed a blanket at dawn.|Chúng tôi ngủ trên sân thượng với một cái quạt, và gần sáng phải đắp chăn.
What are you going to do this summer?|Hè này bạn sẽ làm gì?|I'm going to start work at six and stay indoors from noon to three.|Tôi sẽ bắt đầu làm lúc sáu giờ, và ở trong nhà từ trưa tới ba giờ.
What will happen if it keeps getting hotter?|Nếu cứ nóng lên mãi thì sao?|If it does, my father won't be able to grow rice the way he does now.|Nếu thế, bố tôi sẽ không trồng lúa được như bây giờ nữa.
What can people like us do?|Người như mình làm được gì?|We can plant trees for shade, use less, and talk about it before it's too late.|Mình có thể trồng cây lấy bóng mát, dùng ít đi, và nói về chuyện này trước khi quá muộn.
=shade:bóng râm|indoors:trong nhà|climate:khí hậu|be able to:có thể|heat wave:đợt nắng nóng|melting ice:băng tan
#Cây xanh trong phố|Trees in the city
>Let's talk about the trees on your street. Is there one that you love?|Mình nói về cây trên phố nhà bạn nhé. Có cây nào bạn yêu quý không?|Yes, there's a very old one next to the school.|Có, cạnh trường có một cây già lắm.
They're going to cut down that old tree. Did you hear?|Người ta sắp chặt cái cây già kia. Bạn nghe chưa?|Yes, and I'm going to talk to them. That tree is older than the street.|Rồi, và tôi sẽ nói chuyện với họ. Cái cây đó còn già hơn con phố.
Why does that tree matter to you?|Sao cái cây đó quan trọng với bạn?|My grandparents met under it, and now an old man cuts hair in its shade.|Ông bà tôi gặp nhau dưới gốc cây, và giờ có ông cụ cắt tóc dưới bóng nó.
What if they don't listen?|Nhỡ họ không nghe thì sao?|If they don't listen, I'll bring my grandmother. Everybody listens to her.|Nếu họ không nghe, tôi sẽ đưa bà tôi tới. Ai cũng phải nghe bà.
Are you going to plant new ones, too?|Bạn có trồng thêm cây mới không?|Yes, the school is going to plant forty this Sunday. Do you own a shovel?|Có, Chủ nhật này trường sẽ trồng bốn mươi cây. Bạn có xẻng không?
How long will they take to grow?|Bao lâu thì cây lớn?|About twenty years. If we plant them now, our kids will sit in the shade.|Chừng hai mươi năm. Nếu trồng bây giờ, con mình sẽ được ngồi mát.
=plant a tree:trồng một cái cây|cut down:chặt đi|shovel:cái xẻng|root:rễ cây|leaf:chiếc lá|older than:già hơn
#Đi vào rừng|A walk in the forest
>I'm going to walk in the forest on Saturday. Will you come with me?|Thứ Bảy này tôi sẽ đi bộ trong rừng. Bạn đi cùng không?|Yes! What should I bring?|Có! Tôi nên mang gì?
Are you going to the forest again?|Bạn lại đi rừng à?|Yes, on Saturday. I'm going to sleep in a tent and talk to no one.|Ừ, thứ Bảy. Tôi sẽ ngủ trong lều và không nói chuyện với ai.
What will you do in there all day?|Cả ngày trong đó bạn làm gì?|I'll walk and listen, and if I'm lucky, I'll see a family of monkeys.|Tôi sẽ đi và lắng nghe, và nếu may mắn thì thấy cả một gia đình khỉ.
Aren't you afraid of getting lost?|Bạn không sợ lạc à?|A little. If I get lost, I'll follow the stream down to the village.|Hơi sợ. Nếu lạc, tôi sẽ đi men theo con suối xuống làng.
What does the forest sound like at night?|Ban đêm trong rừng nghe thế nào?|It's louder than my street! I think a million insects are having a meeting.|Còn ồn hơn phố nhà tôi! Chắc cả triệu con côn trùng đang họp.
What are you going to bring back?|Bạn sẽ mang gì về?|Only photos, some mud, and a very quiet head. Will you come with me?|Chỉ có ảnh, ít bùn, và một cái đầu thật yên. Bạn đi cùng tôi không?
=forest:khu rừng|tent:cái lều|monkey:con khỉ|mud:bùn|camp:cắm trại|bring back:mang về
#Động vật hoang dã|Wild animals
>Let's talk about wild animals. Which one do you hope to see one day?|Mình nói về động vật hoang dã nhé. Bạn mong một ngày được thấy con gì?|I hope to see an elephant in the forest.|Tôi mong thấy một con voi trong rừng.
Which wild animal do you want to see one day?|Bạn mong một ngày được thấy con vật hoang dã nào?|I hope to see an elephant in the forest, not in a zoo or a show.|Tôi mong thấy một con voi trong rừng, chứ không phải trong sở thú hay rạp xiếc.
Why not in a zoo?|Sao không phải trong sở thú?|I saw one there when I was a child, and its eyes looked so tired.|Hồi nhỏ tôi thấy một con ở đó, và mắt nó trông mệt mỏi lắm.
Are there still elephants in our forests?|Rừng mình còn voi không?|Yes, but only a few. If we lose the forest, we'll lose them, too.|Còn, nhưng ít lắm. Nếu mất rừng, mình cũng mất luôn chúng.
What should tourists do?|Khách du lịch nên làm gì?|If someone offers you an elephant ride, say no, and visit a place that protects them.|Nếu có người mời cưỡi voi, hãy từ chối, và tới nơi bảo vệ voi.
What are you going to teach your kids?|Bạn sẽ dạy con điều gì?|I'm going to teach them that a photo is enough. The animal isn't ours.|Tôi sẽ dạy con rằng một tấm ảnh là đủ. Con vật đâu phải của mình.
=wild:hoang dã|zoo:sở thú|protect:bảo vệ|tiger:con hổ|endangered:có nguy cơ tuyệt chủng|belong to:thuộc về
#Khi bão tới|When a storm is coming
>The radio says a big storm is coming tonight. What are you going to do?|Đài báo tối nay có bão lớn. Bạn sẽ làm gì?|I'm going to buy water and candles right now.|Tôi đi mua nước và nến ngay đây.
The storm is going to arrive tonight. Are you ready?|Tối nay bão vào. Bạn chuẩn bị xong chưa?|Almost. I'm going to tape the windows and bring all my plants inside.|Gần xong. Tôi sẽ dán băng dính cửa sổ và mang hết cây vào nhà.
What did you buy for tonight?|Bạn mua gì cho tối nay?|I bought water, candles, instant noodles, and, for some reason, a birthday cake.|Tôi mua nước, nến, mì gói, và không hiểu sao cả một cái bánh sinh nhật.
What will you do if the power goes out?|Nếu mất điện bạn sẽ làm gì?|If it goes out, we'll light the candles and eat the ice cream first.|Nếu mất điện, cả nhà sẽ thắp nến và ăn kem trước.
Is your grandfather going to stay with you?|Ông bạn có ở cùng không?|Yes. He says he's seen bigger ones, but he's holding his radio tightly.|Có. Ông bảo ông từng thấy bão to hơn, nhưng ông đang ôm chặt cái đài.
When will it be over?|Khi nào bão qua?|It should pass by morning. Then everyone is going to come out with brooms.|Chắc tới sáng là qua. Rồi ai cũng cầm chổi đi ra.
=tightly:chặt|for some reason:không hiểu vì sao|radio:cái đài|be over:kết thúc|shelter:chỗ trú|typhoon:bão nhiệt đới
#Sống xanh|Living green
>Let's do one small green thing this week. What are you going to do?|Tuần này mình làm một việc nhỏ cho môi trường nhé. Bạn sẽ làm gì?|I'm going to leave my motorbike at home on Monday.|Thứ Hai tôi sẽ để xe máy ở nhà.
What does living green mean to you?|Với bạn sống xanh nghĩa là gì?|It means I buy less, fix more, and walk whenever I can.|Nghĩa là tôi mua ít đi, sửa nhiều hơn, và đi bộ khi nào có thể.
What are you going to change first?|Đầu tiên bạn sẽ thay đổi gì?|I'm going to eat vegetables on Mondays and leave my motorbike at home.|Thứ Hai tôi sẽ ăn rau và để xe máy ở nhà.
Is it expensive to live green?|Sống xanh có tốn kém không?|No, it's cheaper! If I repair my old shoes, I'll save fifty dollars.|Không, rẻ hơn ấy chứ! Nếu sửa đôi giày cũ, tôi đỡ được năm mươi đô.
What is going to be the hardest thing?|Điều gì sẽ khó nhất?|Short showers. If a good song comes on, I'll stay until the last note.|Tắm nhanh. Nếu có bài hay, tôi sẽ đứng tới nốt cuối cùng.
How will you get your friends to join?|Làm sao để bạn bè làm theo?|I won't talk about it too much. I'll just bring good food in nice old boxes.|Tôi sẽ không nói nhiều. Tôi chỉ mang đồ ăn ngon trong mấy cái hộp cũ xinh xinh.
=whenever:bất cứ khi nào|last note:nốt cuối|eco-friendly:thân thiện với môi trường|reduce:giảm bớt|come on:bật lên, phát lên|on Mondays:vào các thứ Hai
#Cùng nhau dọn rác|Cleaning up together
>We need more hands on Sunday! Will you help us clean the river?|Chủ nhật này đang cần thêm người! Bạn giúp dọn con sông nhé?|Sure! What time are we going to start?|Được chứ! Mình bắt đầu lúc mấy giờ?
We're going to clean the river on Sunday. Will you come?|Chủ nhật này nhóm mình dọn con sông. Bạn đi không?|I'll come if you have gloves that fit very big hands.|Tôi sẽ đi nếu bạn có găng cho bàn tay thật to.
We have plenty! Can you bring anyone?|Có đầy! Bạn rủ thêm ai được không?|I'm going to bring my two kids. They love mud more than breakfast.|Tôi sẽ đưa hai đứa con đi. Chúng mê bùn hơn cả bữa sáng.
Great. What if it's really hot?|Hay quá. Nhỡ trời nóng lắm thì sao?|If it's hot, we'll start at six and finish with cold sugarcane juice.|Nếu nóng, mình bắt đầu lúc sáu giờ và kết thúc bằng nước mía lạnh.
What was the strangest thing you found last time?|Lần trước bạn nhặt được thứ gì lạ nhất?|We found a wedding shoe. I still hope to meet the bride one day.|Chúng tôi nhặt được một chiếc giày cưới. Tôi vẫn mong có ngày gặp cô dâu.
Do you think it really helps?|Bạn nghĩ làm vậy có ích thật không?|It does. If people see us cleaning, they'll think twice before they throw things.|Có chứ. Nếu người ta thấy mình dọn, họ sẽ nghĩ lại trước khi vứt.
=glove:găng tay|think twice:nghĩ kỹ lại|throw:ném, vứt|community:cộng đồng|pitch in:góp một tay|set an example:làm gương
@Năng lượng|Energy|nang-luong
#Tiết kiệm điện|Saving electricity
>My electric bill is so high this month! How do you save power at home?|Tháng này hóa đơn điện của tôi cao quá! Ở nhà bạn tiết kiệm điện thế nào?|I turn off the lights and wash in cold water.|Tôi tắt đèn và giặt bằng nước lạnh.
Why is it so dark in your house?|Sao nhà bạn tối thế?|I'm saving electricity! If I use less this month, I'll buy us dinner.|Tôi đang tiết kiệm điện! Nếu tháng này dùng ít đi, tôi mời bạn ăn tối.
How much was your last bill?|Hóa đơn vừa rồi bao nhiêu?|It was so high that I'm going to put it on the wall like a painting.|Cao tới mức tôi định treo nó lên tường như bức tranh.
What uses the most power?|Cái gì tốn điện nhất?|The old fridge does. It's going to retire as soon as I can afford a new one.|Cái tủ lạnh cũ. Nó sẽ được nghỉ hưu ngay khi tôi mua nổi cái mới.
What are you going to do differently?|Bạn sẽ làm gì khác đi?|I'm going to wash our clothes in cold water and dry them in the sun.|Tôi sẽ giặt đồ bằng nước lạnh và phơi ngoài nắng.
Does your family agree with you?|Cả nhà có đồng ý không?|They will if I stop turning off the lights while they're still in the room.|Sẽ đồng ý, nếu tôi thôi tắt đèn khi họ còn trong phòng.
=power:điện; sức mạnh|differently:khác đi|in the sun:ngoài nắng|unplug:rút phích cắm|as soon as:ngay khi|retire:nghỉ hưu
#Mất điện|A power cut
>Oh no, the lights just went out! Are you okay over there?|Ôi, mất điện rồi! Bạn ở đằng đó có sao không?|I'm fine. I'm going to find a flashlight.|Tôi không sao. Tôi đi tìm đèn pin đây.
What was that? Everything just went black!|Gì thế? Tối om hết rồi!|It's a power cut. Don't move. I'm going to find a flashlight.|Mất điện đấy. Đứng yên nhé. Tôi đi tìm đèn pin.
How long will it last?|Bao lâu thì có lại?|If it's only our street, it'll be an hour. If it's the whole city, get comfortable.|Nếu chỉ phố mình thì một tiếng. Nếu cả thành phố thì cứ ngồi cho thoải mái.
What are we going to do without the internet?|Không có mạng thì mình làm gì?|We're going to talk, like people did a hundred years ago. I'll start.|Mình sẽ nói chuyện, như người ta một trăm năm trước. Tôi bắt đầu nhé.
Oh no! The ice cream is going to melt!|Ôi không! Kem chảy mất!|Then we have a job to do. Bring some spoons, and I'll call the neighbors.|Vậy là mình có việc rồi. Lấy mấy cái thìa đi, tôi gọi hàng xóm.
Look! The lights are back.|Nhìn kìa! Có điện rồi.|Already? Turn them off again. I want to finish my story in the dark.|Có rồi á? Tắt lại đi. Tôi muốn kể nốt chuyện trong bóng tối.
=power cut:mất điện|get comfortable:ngồi cho thoải mái|go black:tối om|generator:máy phát điện|candlelight:ánh nến|switch:công tắc; chuyển
#Điện mặt trời|Power from the sun
>I'm thinking about solar panels for my roof. Do you think it's a good idea?|Tôi đang nghĩ tới chuyện lắp pin mặt trời trên mái. Bạn thấy có nên không?|Yes, if your roof gets a lot of sun.|Nên, nếu mái nhà bạn nhiều nắng.
What are those blue things on your roof?|Mấy tấm xanh trên mái nhà bạn là gì?|They're solar panels. They drink the sunlight and give me hot showers.|Tấm pin mặt trời đấy. Chúng uống nắng và cho tôi nước nóng để tắm.
Were they expensive?|Có đắt không?|Yes, but if the sun keeps working, they'll pay for themselves in six years.|Đắt, nhưng nếu mặt trời cứ làm việc đều thì sáu năm là hoàn vốn.
What happens on cloudy days?|Ngày nhiều mây thì sao?|They make less power, so on those days, I'm going to cook simple food.|Chúng cho ít điện hơn, nên hôm đó tôi sẽ nấu món đơn giản.
Do you sell any of the power?|Bạn có bán điện dư không?|Not yet. I hope to trade some with my neighbor for fresh eggs.|Chưa. Tôi mong đổi được một ít lấy trứng tươi của hàng xóm.
Would you tell a friend to buy them?|Bạn có khuyên bạn bè mua không?|Yes, if they have a strong roof, a little money, and a lot of patience.|Có, nếu họ có mái nhà chắc, một ít tiền và thật nhiều kiên nhẫn.
=solar panel:tấm pin mặt trời|solar energy:năng lượng mặt trời|trade:trao đổi|pay for itself:tự hoàn vốn|sunlight:ánh nắng|on cloudy days:vào ngày nhiều mây
#Điện gió|Power from the wind
>It's very windy today! What can we do with all this wind?|Hôm nay gió to quá! Mình làm gì được với chỗ gió này?|We can make power, and we can fly a kite.|Mình có thể làm ra điện, và thả diều.
Have you seen the wind farm by the sea?|Bạn thấy cánh đồng quạt gió ven biển chưa?|Not yet. We're going to drive there next month because my son loves giants.|Chưa. Tháng sau cả nhà sẽ lái xe tới, vì con trai tôi mê người khổng lồ.
How tall are they?|Chúng cao bao nhiêu?|They're as tall as a forty-floor building, but from far away, they look like toys.|Cao bằng tòa nhà bốn mươi tầng, nhưng nhìn từ xa thì như đồ chơi.
Do they work all the time?|Chúng chạy suốt à?|Only when the wind blows. If it's too strong, they'll stop to stay safe.|Chỉ khi có gió. Nếu gió mạnh quá, chúng dừng lại cho an toàn.
What do the local farmers say?|Nông dân ở đó nói gì?|One man told me that his goats sleep in the shade of the tall towers.|Có bác kể với tôi là đàn dê của bác ngủ dưới bóng mấy cột cao đó.
Would you like one near your house?|Bạn có muốn một cái gần nhà không?|If it lights up my village, I'll wave to it every single morning.|Nếu nó thắp sáng làng tôi, sáng nào tôi cũng vẫy tay chào nó.
=wind farm:trang trại điện gió|blow:thổi|turbine:tua-bin|blade:cánh quạt; lưỡi dao|from far away:từ xa|tower:cái tháp
#Xe điện|Electric vehicles
>I just rode an electric motorbike! Are you going to buy one?|Tôi vừa chạy thử xe máy điện! Bạn có định mua một chiếc không?|Maybe. If the price comes down, I'll buy one.|Có thể. Nếu giá hạ, tôi sẽ mua.
Are you going to buy an electric motorbike?|Bạn định mua xe máy điện à?|Yes. If the price comes down a little, I'll buy a white one.|Ừ. Nếu giá hạ chút nữa, tôi sẽ mua một chiếc màu trắng.
Why do you want an electric one?|Sao bạn muốn xe điện?|It's quiet and clean. I want to hear the birds on my way to work.|Nó êm và sạch. Tôi muốn nghe tiếng chim trên đường đi làm.
How far can it go?|Nó đi được bao xa?|About a hundred kilometers. If I forget to charge it, I'll get some exercise.|Chừng một trăm cây số. Nếu quên sạc thì tôi được tập thể dục.
What do your friends say about it?|Bạn bè bạn nói gì?|They say it sounds like a big toothbrush, and they're not wrong.|Họ bảo nghe như cái bàn chải điện khổng lồ, và họ nói không sai.
Will everyone drive electric one day?|Sau này ai cũng đi xe điện chứ?|I think so. If there are enough places to charge, people will change fast.|Tôi nghĩ vậy. Nếu có đủ chỗ sạc, mọi người sẽ đổi rất nhanh.
=electric:chạy bằng điện|charging station:trạm sạc|come down:hạ xuống|vehicle:xe cộ|run on:chạy bằng|how far:bao xa
#Giá xăng|The price of gas
>Gas went up again this morning! What are you going to do?|Sáng nay xăng lại tăng! Bạn sẽ làm gì?|I'm going to share a ride with my coworker.|Tôi sẽ đi chung xe với đồng nghiệp.
Did you hear? Gas is going up again tomorrow.|Nghe chưa? Mai xăng lại tăng.|I did. That's why there's a line of two hundred motorbikes outside.|Nghe rồi. Vì thế ngoài kia mới có hai trăm chiếc xe máy xếp hàng.
Are you going to wait in that line?|Bạn có vào xếp hàng không?|No. If I wait there, I'm going to burn more than I save.|Không. Nếu chờ ở đó, tôi đốt xăng còn nhiều hơn tiền đỡ được.
How will it change your week?|Tuần này của bạn sẽ khác thế nào?|I'm going to share a ride with a coworker, so I'll have to like her music.|Tôi sẽ đi chung xe với đồng nghiệp, nên phải tập thích nhạc của cô ấy.
Will food cost more, too?|Đồ ăn có đắt lên không?|It will. If the trucks pay more, my tomatoes are going to cost more.|Có. Nếu xe tải trả nhiều hơn, cà chua của tôi cũng đắt lên.
What is your plan B?|Phương án dự phòng của bạn là gì?|My old bicycle. It runs on rice, and rice is still pretty cheap.|Chiếc xe đạp cũ. Nó chạy bằng cơm, mà gạo thì vẫn khá rẻ.
=go up:tăng lên|plan B:phương án dự phòng|share a ride:đi chung xe|gas station:trạm xăng|fuel:nhiên liệu|full tank:đầy bình
#Máy lạnh, bật hay tắt|The air conditioner war
>I'm freezing in here! Is the air conditioner yours or mine?|Tôi lạnh cóng rồi! Máy lạnh này bạn bật hay tôi bật?|It's mine. I'll turn it down for you.|Tôi bật. Để tôi chỉnh bớt cho bạn.
Why is it so cold in this office?|Sao văn phòng lạnh thế?|Because our boss is always hot. If I turn it off, he'll turn it on again.|Vì sếp lúc nào cũng nóng. Nếu tôi tắt, sếp lại bật lên.
So what's your next move?|Thế bước tiếp theo của bạn là gì?|I'm going to wear a blanket to the next meeting and say nothing.|Tôi sẽ quấn chăn đi họp lần tới và không nói gì.
What temperature would be fair?|Để bao nhiêu độ thì công bằng?|If we set it at twenty-six, everyone will complain a little. That's fair.|Nếu để hai mươi sáu, ai cũng kêu một chút. Thế là công bằng.
Do you use one at home?|Ở nhà bạn có dùng không?|Only at night. This week, I'm going to try a fan and an open window.|Chỉ ban đêm. Tuần này tôi sẽ thử dùng quạt và mở cửa sổ.
And if it's still too hot?|Nếu vẫn nóng quá thì sao?|If I can't sleep, I'll put my pillow in the fridge for ten minutes.|Nếu không ngủ được, tôi sẽ bỏ gối vào tủ lạnh mười phút.
=air conditioner:máy lạnh|pillow:cái gối|next move:bước tiếp theo|set it at:để ở mức|electric fan:quạt điện|freezing:lạnh cóng
#Tắt đèn một giờ|One hour without lights
>We're turning off all the lights at eight thirty tonight. Will you join us?|Tám rưỡi tối nay cả nhóm tắt hết đèn. Bạn tham gia không?|Yes! I'm going to sit on the roof and look at the stars.|Có! Tôi sẽ lên sân thượng ngồi ngắm sao.
Are you going to turn off the lights tonight?|Tối nay bạn có tắt đèn không?|Yes, our whole building is going to do it for one hour, from eight thirty.|Có, cả tòa nhà sẽ tắt một tiếng, từ tám rưỡi.
What will you do in the dark?|Trong bóng tối bạn làm gì?|We're going to carry some chairs up to the roof and look for stars.|Chúng tôi sẽ mang ghế lên sân thượng và tìm sao.
Will one hour really save much?|Một tiếng có tiết kiệm được bao nhiêu đâu?|Not much. But if millions of people do it, everyone will talk about it.|Không nhiều. Nhưng nếu hàng triệu người cùng làm, ai cũng sẽ nói về chuyện này.
What if the kids get scared?|Nhỡ bọn trẻ sợ thì sao?|If they get scared, my father will tell them a story. Then I'll be scared.|Nếu chúng sợ, bố tôi sẽ kể chuyện. Rồi tới lượt tôi sợ.
Are you going to do it again?|Bạn có làm lại nữa không?|I hope to do it every month. My electric bill hopes so, too.|Tôi mong tháng nào cũng làm. Hóa đơn điện của tôi cũng mong thế.
=chair:cái ghế|that's the point:đó mới là ý chính|millions of:hàng triệu|event:sự kiện|go dark:chìm vào bóng tối|rooftop:sân thượng
#Đời mới cho đồ cũ|A second life for old things
>I have a box of old things. What can we make with them?|Tôi có một hộp đồ cũ. Mình làm được gì với chúng?|We can turn the jars into lamps!|Mình có thể biến mấy cái hũ thành đèn!
What are you going to do with those old jeans?|Bạn định làm gì với mấy cái quần jean cũ?|I'm going to cut them up and make a bag with six pockets.|Tôi sẽ cắt ra và may một cái túi có sáu ngăn.
Can you really sew?|Bạn biết may thật à?|A little. If it looks terrible, I'll tell everyone that it's modern art.|Một chút. Nếu trông tệ quá, tôi sẽ bảo đó là nghệ thuật hiện đại.
What else do you use again at home?|Ở nhà bạn còn dùng lại thứ gì?|Glass jars, gift boxes, and my brother's jokes. Nothing goes to waste here.|Hũ thủy tinh, hộp quà, và mấy câu đùa của anh tôi. Ở đây không gì bị bỏ phí.
Don't you ever want new things?|Bạn không bao giờ muốn đồ mới à?|Sometimes. If I still want it after thirty days, I'm going to buy it.|Đôi khi. Nếu ba mươi ngày sau vẫn muốn, tôi sẽ mua.
What was your best idea so far?|Ý tưởng hay nhất của bạn tới giờ là gì?|I turned an old ladder into a bookshelf. Next, it's going to hold my plants.|Tôi biến cái thang cũ thành kệ sách. Sắp tới nó sẽ đỡ mấy chậu cây.
=jar:cái hũ|ladder:cái thang|bookshelf:kệ sách|go to waste:bị bỏ phí|cut up:cắt nhỏ ra|modern art:nghệ thuật hiện đại
#Tương lai không than|A future without coal
>Let's talk about the future of energy. What do you hope for?|Mình nói về tương lai của năng lượng nhé. Bạn mong điều gì?|I hope we'll have clean air and cheap power.|Tôi mong có không khí sạch và điện rẻ.
Where does most of our power come from today?|Giờ điện của mình chủ yếu từ đâu?|A lot of it still comes from coal, and my uncle has worked with it for years.|Nhiều phần vẫn từ than, và chú tôi làm nghề than bao năm nay.
What does he think about the change?|Chú nghĩ gì về sự thay đổi?|He says that if the mine closes, he wants to learn to fix solar panels.|Chú bảo nếu mỏ đóng cửa, chú muốn học sửa tấm pin mặt trời.
Will it happen quickly?|Chuyện đó có xảy ra nhanh không?|No, it's going to take years. If we rush, some people will lose their jobs.|Không, sẽ mất nhiều năm. Nếu vội, có người sẽ mất việc.
What do you hope your kids will have?|Bạn mong con mình sẽ có gì?|I hope they'll have clean air, cheap power, and a sky full of stars.|Tôi mong chúng có không khí sạch, điện rẻ, và bầu trời đầy sao.
What can you do today?|Hôm nay bạn làm được gì?|I can use a little less and learn a little more. What are you going to do?|Tôi có thể dùng ít đi một chút và học thêm một chút. Còn bạn sẽ làm gì?
=coal:than đá|mine:mỏ; của tôi|future:tương lai|renewable:tái tạo được|power plant:nhà máy điện|quickly:nhanh chóng`,
12:`@Luật và an toàn|Law and safety|an-toan
#Mất ví|A missing wallet
>You look worried! Have you lost something?|Trông bạn lo thế! Bạn mất gì à?|Yes, I can't find my wallet anywhere.|Ừ, tôi tìm khắp nơi không thấy ví.
What's wrong? You look worried.|Sao thế? Trông bạn lo lắng.|I can't find my wallet. I think it fell out because my pocket has a hole.|Tôi không thấy ví đâu. Chắc nó rơi ra vì túi tôi bị thủng.
When did you last see it?|Lần cuối bạn thấy nó là lúc nào?|I paid for a coffee at nine, and I haven't seen it since then.|Chín giờ tôi trả tiền cà phê, từ đó tới giờ không thấy nữa.
Have you told the police yet?|Bạn báo công an chưa?|Not yet. I've called the cafe, and they're looking under the tables for me.|Chưa. Tôi gọi cho quán rồi, họ đang tìm dưới gầm bàn giúp tôi.
What was in it?|Trong đó có gì?|A little cash, two cards, and a photo of my parents that I can't replace.|Ít tiền mặt, hai cái thẻ, và tấm ảnh bố mẹ không có cái thứ hai.
Have you blocked your cards?|Bạn khóa thẻ chưa?|Yes, I've just done that. However, it's the photo that I really want back.|Rồi, tôi vừa khóa xong. Nhưng thứ tôi thật sự muốn lấy lại là tấm ảnh.
=missing:bị mất, thiếu|since then:từ lúc đó|police station:đồn công an|lost and found:nơi giữ đồ thất lạc|fall out:rơi ra|belongings:đồ đạc cá nhân
#Khóa cửa chưa|Did you lock the door?
>Wait a minute. Have you locked the door?|Khoan đã. Bạn khóa cửa chưa?|I think so, but let's go back and check.|Chắc rồi, nhưng mình quay lại xem đi.
Did you lock the door when we left?|Lúc đi bạn khóa cửa chưa?|I think so. However, I've thought about it ten times since we got in the car.|Chắc rồi. Nhưng từ lúc lên xe tôi đã nghĩ về nó mười lần.
Should we go back and check?|Mình có nên quay lại xem không?|Let's go back, because I won't enjoy the movie with my head at home.|Quay lại đi, vì tôi xem phim không vào nếu đầu còn để ở nhà.
Look, it's locked. Do you feel better?|Đấy, khóa rồi. Bạn yên tâm chưa?|Much better, thank you. Now I'm not so sure about the stove, though.|Yên tâm nhiều rồi, cảm ơn bạn. Nhưng giờ tôi lại không chắc cái bếp.
Have you ever really left it open?|Bạn từng để cửa mở thật chưa?|Once. The neighbor's cat has slept on my bed every Sunday since then.|Một lần. Từ đó Chủ nhật nào con mèo hàng xóm cũng sang ngủ trên giường tôi.
What do you do so you don't forget?|Bạn làm gì để khỏi quên?|I say it out loud, the door is locked. People on my floor think I'm strange.|Tôi nói to lên, cửa khóa rồi. Người cùng tầng thấy tôi kỳ lạ.
=burglar:kẻ đột nhập|double-check:kiểm tra lại lần nữa|though:dù vậy|spare key:chìa khóa dự phòng|lock up:khóa hết lại|get in the car:lên xe
#Nhặt được của rơi|Finding a lost bag
>Look, there's a bag under this seat! What should we do with it?|Nhìn kìa, có cái túi dưới ghế này! Mình nên làm gì đây?|I think we should give it to the driver.|Tôi nghĩ nên đưa cho bác tài.
You found a bag on the bus? What was inside?|Bạn nhặt được túi trên xe buýt à? Trong đó có gì?|There was a phone, a lot of cash, and half of a very old banana.|Có điện thoại, rất nhiều tiền mặt, và nửa quả chuối đã cũ lắm.
Who did you give it to?|Bạn đưa nó cho ai?|I've given it to the driver, because the owner will ask there first.|Tôi đưa cho bác tài rồi, vì chủ nó sẽ hỏi ở đó trước.
Weren't you tempted to keep the money?|Bạn không thấy muốn giữ tiền à?|For one second, yes. However, I've lost things, too, and I know that feeling.|Có, trong một giây. Nhưng tôi cũng từng mất đồ, và tôi biết cảm giác đó.
Did the owner ever call you?|Chủ nó có gọi cho bạn không?|She did, and she cried. She's sent me mangoes every summer since that day.|Có, và cô ấy khóc. Từ hôm đó hè nào cô cũng gửi xoài cho tôi.
Do you think most people are honest?|Bạn nghĩ đa số người ta thật thà không?|I think they are, because my umbrella has come back to me three times.|Tôi nghĩ có, vì cái ô của tôi đã quay về với tôi ba lần.
=owner:chủ sở hữu|valuable:có giá trị|tempted:thấy muốn, bị cám dỗ|feeling:cảm giác|hand in:giao nộp|half of:một nửa
#Camera khắp phố|Cameras everywhere
>They've put a new camera on our street. How do you feel about it?|Phố mình vừa gắn thêm camera. Bạn thấy thế nào?|I feel safer. However, I feel a little watched, too.|Tôi thấy an toàn hơn. Nhưng cũng thấy hơi bị theo dõi.
Do you think we need more cameras on the streets?|Theo bạn phố có cần thêm camera không?|I think we do, because one has helped my neighbor find her stolen motorbike.|Tôi nghĩ cần, vì có cái đã giúp hàng xóm tôi tìm lại chiếc xe bị trộm.
Don't you feel watched?|Bạn không thấy bị theo dõi à?|A little. However, I've started to walk around with a much nicer face.|Hơi hơi. Nhưng tôi bắt đầu đi đường với bộ mặt dễ thương hơn hẳn.
Should there be cameras at work, too?|Chỗ làm có nên gắn camera không?|At the front door, yes. In the lunch room, no, because I sing there.|Ở cửa chính thì nên. Trong phòng ăn thì không, vì tôi hay hát ở đó.
Who should be able to see the videos?|Ai nên được xem mấy video đó?|Only the police, I think, and only when something bad has happened.|Tôi nghĩ chỉ công an, và chỉ khi có chuyện xấu xảy ra.
Have cameras changed people where you live?|Camera có làm người ở chỗ bạn thay đổi không?|I think so. Nobody has left any trash under that camera since it arrived.|Tôi nghĩ có. Từ khi có cái camera, chưa ai bỏ rác dưới đó.
=security:an ninh|stolen:bị đánh cắp|nicer:dễ thương hơn|feel watched:thấy bị theo dõi|evidence:bằng chứng|everywhere:khắp nơi
#Vượt đèn đỏ|Running a red light
>Good afternoon. Do you know why I've stopped you?|Chào bạn. Bạn biết vì sao tôi dừng xe bạn không?|I think I ran a red light. I'm very sorry, officer.|Chắc tôi vượt đèn đỏ. Tôi rất xin lỗi.
Did you just run a red light?|Bạn vừa vượt đèn đỏ đấy à?|I'm sorry, officer. I thought it was yellow because the sun was in my eyes.|Tôi xin lỗi. Tôi tưởng đèn vàng, vì nắng chiếu vào mắt.
Have you done this before?|Trước đây bạn có thế này không?|Never. I've driven for fifteen years, and this is my first big mistake.|Chưa bao giờ. Tôi lái xe mười lăm năm, đây là lỗi lớn đầu tiên.
Why were you in such a hurry?|Sao bạn vội thế?|My daughter has waited at school for an hour, and she hates being last.|Con gái tôi chờ ở trường cả tiếng rồi, và nó ghét bị đón cuối cùng.
The fine is thirty dollars. Do you understand why?|Tiền phạt ba mươi đô. Bạn hiểu vì sao không?|Yes, because somebody could get hurt. I've learned my lesson, officer.|Vâng, vì có thể có người bị thương. Tôi rút ra bài học rồi ạ.
All right. Drive safely, and say sorry to her.|Được rồi. Lái cẩn thận, và xin lỗi cháu nhé.|Thank you. However, I think she's going to give me a much bigger fine.|Cảm ơn anh chị. Nhưng tôi nghĩ con bé sẽ phạt tôi nặng hơn nhiều.
=fine:tiền phạt; ổn|run a red light:vượt đèn đỏ|in such a hurry:vội đến thế|learn my lesson:rút ra bài học|officer:cán bộ công an|speed limit:giới hạn tốc độ
#Cuộc gọi lạ|A strange phone call
>Hello, this is your bank. Can you tell me your password, please?|A lô, ngân hàng đây ạ. Bạn đọc mật khẩu cho tôi được không?|No, I can't, because real banks never ask that.|Không, vì ngân hàng thật không bao giờ hỏi thế.
Someone says he's from your bank. What do you do?|Có người nói là gọi từ ngân hàng. Bạn làm gì?|I hang up and call the bank myself, because real banks never ask for passwords.|Tôi cúp máy rồi tự gọi ngân hàng, vì ngân hàng thật không bao giờ hỏi mật khẩu.
Has this ever happened to you?|Bạn từng bị gọi thế chưa?|Yes. A man told me I won a car, and I've never entered a contest.|Rồi. Có người bảo tôi trúng ô tô, mà tôi đã dự thi cái gì đâu.
What did you tell him?|Bạn nói gì với người đó?|I told him to keep the car and sell it to pay his phone bill.|Tôi bảo cứ giữ xe mà bán đi, lấy tiền trả hóa đơn điện thoại.
Who do you worry about the most?|Bạn lo cho ai nhất?|My grandfather, because he's polite to everyone. We've put three rules on his phone.|Ông tôi, vì với ai ông cũng lịch sự. Cả nhà dán ba quy tắc lên điện thoại của ông.
What is rule number one?|Quy tắc số một là gì?|If they say hurry, hang up. However, he still says goodbye to them first.|Ai giục nhanh lên thì cúp máy. Nhưng ông vẫn chào tạm biệt họ trước.
=contest:cuộc thi|scammer:kẻ lừa đảo|rule number one:quy tắc số một|personal information:thông tin cá nhân|enter:tham gia; đi vào|ask for:hỏi xin
#Phạt nặng có ích không|Do big fines work?
>Let's talk about rules. Do you think a big fine can change people?|Mình nói về luật lệ nhé. Bạn nghĩ phạt nặng có thay đổi được người ta không?|I think so, because nobody likes to lose money.|Tôi nghĩ có, vì chẳng ai muốn mất tiền.
Do you think big fines make people behave?|Bạn nghĩ phạt nặng có làm người ta chấp hành không?|I think they work for a while, because nobody wants to lose a month's pay.|Tôi nghĩ có tác dụng một thời gian, vì chẳng ai muốn mất một tháng lương.
Is there a better way?|Có cách nào tốt hơn không?|Teaching helps more. However, it takes years, and a fine takes one minute.|Dạy bảo thì tốt hơn. Nhưng dạy mất nhiều năm, còn phạt chỉ mất một phút.
Can you give me an example?|Bạn cho ví dụ được không?|Sure. Since the fine went up, almost everyone on my street has worn a helmet.|Được. Từ khi tăng tiền phạt, gần như ai ở phố tôi cũng đội mũ bảo hiểm.
What about people who can't afford to pay?|Còn người không có tiền nộp thì sao?|I think they should clean a park instead. My cousin did, and he's changed a lot.|Tôi nghĩ nên cho họ dọn công viên. Anh họ tôi từng làm vậy, và thay đổi nhiều.
Have you ever paid a fine yourself?|Bạn từng bị phạt chưa?|Once, for a library book. I loved it too much to bring it back.|Một lần, vì cuốn sách thư viện. Tôi mê quá nên không nỡ trả.
=behave:cư xử|example:ví dụ|punishment:hình phạt|obey:tuân theo|law:luật|instead of:thay vì
#Nói thật hay nói dối|Telling the truth
>Tell me the truth. Have you ever told a small lie to make someone happy?|Nói thật nhé. Bạn từng nói dối một chút cho ai đó vui chưa?|Yes. I told my aunt that her cake was good.|Rồi. Tôi bảo cô là bánh ngon.
Have you ever told a lie to be kind?|Bạn từng nói dối vì tử tế chưa?|Yes. I told my aunt I loved her cake, because she baked it all morning.|Rồi. Tôi bảo cô là bánh ngon lắm, vì cô nướng cả buổi sáng.
Is that kind of lie okay?|Nói dối kiểu đó có sao không?|I think so. However, she's made the same cake for every birthday since then.|Tôi nghĩ không sao. Nhưng từ đó sinh nhật nào cô cũng làm đúng cái bánh ấy.
What kind of lie is never okay?|Kiểu nói dối nào thì không bao giờ được?|A lie that takes something from someone, like money, time, or a choice.|Nói dối để lấy đi của ai đó thứ gì, như tiền, thời gian, hay quyền chọn.
What do you do when a friend lies to you?|Bạn bè nói dối bạn thì bạn làm gì?|I ask why first. Most people lie because they're afraid, not because they're bad.|Tôi hỏi vì sao trước. Phần lớn người ta nói dối vì sợ, không phải vì xấu.
Have you told me any lies today?|Hôm nay bạn nói dối tôi câu nào chưa?|Only one. I said your coffee was good. Do you still want the truth?|Có một câu. Tôi bảo cà phê của bạn ngon. Bạn còn muốn nghe sự thật không?
=lie:lời nói dối; nằm|white lie:lời nói dối vô hại|honesty:sự thật thà|cheat:gian lận|the whole truth:toàn bộ sự thật|trust me:tin tôi đi
#Đi một mình ban đêm|Walking home at night
>It's late, and you're walking home alone. Are you okay?|Khuya rồi mà bạn đi bộ về một mình. Bạn ổn không?|Yes, I'm fine, because this street is very bright.|Ổn, vì phố này sáng lắm.
Do you feel safe when you walk home at night?|Đi bộ về ban đêm bạn có thấy an toàn không?|Mostly, because I've known my street for years, and the noodle lady never sleeps.|Hầu như có, vì tôi quen phố mình bao năm, và cô bán mì chẳng bao giờ ngủ.
What do you do to stay safe?|Bạn làm gì để an toàn?|I stay where there's light, and I've shared my location with my sister.|Tôi đi chỗ có đèn, và chia sẻ vị trí cho chị gái.
Has anything ever scared you?|Có lần nào bạn sợ chưa?|Once, I heard steps behind me. However, it was only a dog with big feet.|Một lần tôi nghe tiếng bước chân sau lưng. Nhưng chỉ là con chó chân to.
What would you tell a new student in the city?|Bạn sẽ dặn gì một sinh viên mới lên thành phố?|Learn which shops stay open late, because a bright shop is a good friend.|Hãy nhớ tiệm nào mở khuya, vì một tiệm sáng đèn là người bạn tốt.
Should the city do more?|Thành phố có nên làm thêm gì không?|Yes. They've put new lights on our street, and now my mother goes jogging.|Có. Họ lắp đèn mới ở phố tôi, và giờ mẹ tôi đi chạy bộ.
=location:vị trí|footstep:tiếng bước chân|lady:cô, quý bà|stay safe:giữ an toàn|well lit:đủ ánh sáng|alert:cảnh giác
#Gọi khẩn cấp|An emergency call
>Emergency services. Please stay calm and tell me, what has happened?|Tổng đài khẩn cấp nghe. Bạn bình tĩnh nói cho tôi biết, có chuyện gì?|There's been an accident. A man has fallen off his motorbike.|Có tai nạn. Một anh bị ngã xe máy.
Emergency services. What has happened?|Tổng đài khẩn cấp nghe. Có chuyện gì ạ?|There's been an accident on the old bridge. A man has fallen off his motorbike.|Có tai nạn trên cầu cũ. Một anh bị ngã xe máy.
Is he awake? Is he breathing?|Anh ấy tỉnh không? Còn thở không?|Yes, he's awake, and he's talking. However, he says he can't move his leg.|Có, anh ấy tỉnh và nói được. Nhưng anh bảo không cử động được chân.
Don't move him. Where exactly are you?|Đừng dịch chuyển anh ấy. Bạn đang ở chính xác chỗ nào?|We're on the north side, next to a blue gas station. I've stopped the traffic.|Chúng tôi ở phía bắc cầu, cạnh trạm xăng màu xanh. Tôi đã chặn xe lại.
Help is coming in ten minutes. Can you stay with him?|Mười phút nữa xe tới. Bạn ở lại với anh ấy được không?|Of course. I've put my jacket over him, because he feels very cold.|Tất nhiên. Tôi đắp áo khoác cho anh ấy rồi, vì người anh lạnh lắm.
You're doing great. What is his name?|Bạn làm tốt lắm. Anh ấy tên gì?|His name is Nam, and he's asking about his eggs. I think that's a good sign.|Anh ấy tên Nam, và đang hỏi mấy quả trứng của mình. Tôi nghĩ thế là dấu hiệu tốt.
=ambulance:xe cứu thương|north:phía bắc|first aid:sơ cứu|a good sign:dấu hiệu tốt|fall off:ngã khỏi|unconscious:bất tỉnh
@Xã hội và chính sách|Society|xa-hoi
#Đi làm giấy tờ|At the public office
>Good morning. Please take a seat. What do you need today?|Chào bạn. Mời ngồi. Hôm nay bạn cần làm gì?|I've moved, so I need to change my address.|Tôi mới chuyển nhà nên cần đổi địa chỉ.
Good morning. What can I help you with?|Chào bạn. Tôi giúp gì được ạ?|Hello. I've moved to a new apartment, so I need to change my address.|Chào anh chị. Tôi chuyển sang căn hộ mới nên cần đổi địa chỉ.
Have you filled in this form?|Bạn điền tờ đơn này chưa?|Yes, I have. However, I wasn't sure about line six, so I left it empty.|Tôi điền rồi. Nhưng dòng sáu tôi không chắc nên để trống.
No problem. Do you have your ID with you?|Không sao. Bạn có mang giấy tờ tùy thân không?|Here it is. Please don't look at the photo, because I was sick that day.|Đây ạ. Xin đừng nhìn ảnh, vì hôm chụp tôi bị ốm.
It'll be ready on Thursday. Can you come back?|Thứ Năm có kết quả. Bạn quay lại được không?|Yes, of course. I've never done this before. Can I do it online next time?|Được ạ. Tôi chưa làm việc này bao giờ. Lần sau tôi làm trên mạng được không?
You can! It only takes five minutes.|Được chứ! Chỉ mất năm phút thôi.|Five minutes? I've spent my whole morning here! Well, at least I've met you.|Năm phút á? Tôi mất cả buổi sáng ở đây! Thôi, ít ra cũng được gặp anh chị.
=form:tờ đơn|fill in:điền vào|public office:cơ quan công|document:giấy tờ|signature:chữ ký|official:cán bộ; chính thức
#Những ngày nghỉ lễ|Public holidays
>A holiday is coming soon! What are you going to do?|Sắp tới ngày nghỉ lễ rồi! Bạn định làm gì?|I'm going home, because my whole family will be there.|Tôi về quê, vì cả nhà sẽ có mặt.
Do you get many public holidays?|Bạn có được nghỉ nhiều ngày lễ không?|Not many, so I've already planned what I'm going to eat on each one.|Không nhiều, nên tôi đã tính sẵn ngày nào ăn gì.
Would you like more of them?|Bạn có muốn thêm không?|Yes, because I always need one more day to rest from the holiday itself.|Có, vì lúc nào tôi cũng cần thêm một ngày để nghỉ sau kỳ nghỉ.
What do people do on those days?|Mấy ngày đó người ta làm gì?|Half of the city goes home, and the other half finally finds a parking space.|Một nửa thành phố về quê, nửa còn lại cuối cùng cũng tìm được chỗ đậu xe.
Do you like busy holidays or quiet ones?|Bạn thích ngày lễ đông vui hay yên tĩnh?|Quiet ones. However, there are seven children in my family, so I've never had one.|Yên tĩnh. Nhưng nhà tôi có bảy đứa trẻ, nên chưa bao giờ được thế.
If you could add a new holiday, what would it be?|Nếu được thêm một ngày lễ, bạn chọn ngày gì?|A day for neighbors. We live so close, but some of us have never said hello.|Ngày hàng xóm. Sống sát nhau thế mà có người chưa từng chào nhau.
=public holiday:ngày nghỉ lễ|the other half:nửa còn lại|national:thuộc quốc gia|celebrate:ăn mừng|long weekend:cuối tuần nghỉ dài|already:đã, rồi
#Thuế để làm gì|What taxes are for
>Let's talk about taxes, but not in a boring way. What do you want your tax money to build?|Mình nói về thuế, nhưng đừng nói cho chán nhé. Bạn muốn tiền thuế của mình xây gì?|I want it to build a park for children.|Tôi muốn xây công viên cho trẻ con.
Do you mind paying taxes?|Bạn có ngại đóng thuế không?|Nobody loves it. However, I think of it as sharing one very big meal.|Chẳng ai mê cả. Nhưng tôi xem nó như góp chung một bữa cơm thật to.
What do you mean by that?|Ý bạn là sao?|Everyone puts something in, and then we all get roads, schools, and hospitals.|Ai cũng góp một ít, rồi tất cả có đường, trường học và bệnh viện.
Have you seen your taxes at work?|Bạn có thấy tiền thuế của mình có ích không?|Yes. They've built a new bridge near us, and my trip is ten minutes shorter.|Có. Họ xây cây cầu mới gần nhà, và tôi đi nhanh hơn mười phút.
Where should more of the money go?|Theo bạn nên dành thêm tiền cho đâu?|I think it should go to small schools, because children can't wait.|Tôi nghĩ nên cho mấy trường nhỏ, vì trẻ con không chờ được.
Would you like to know where the money goes?|Bạn có muốn biết tiền đi đâu không?|I would! If I know what a streetlight costs, I'll be nicer to it.|Muốn chứ! Biết một cột đèn đường giá bao nhiêu, tôi sẽ tử tế với nó hơn.
=tax:thuế|think of it as:xem nó như|public school:trường công|shorter:ngắn hơn|government:chính phủ|put in:góp vào
#Cấm hút thuốc|No smoking here
>This cafe doesn't let people smoke inside anymore. Is that a good idea?|Quán này không cho hút thuốc bên trong nữa. Bạn thấy có hay không?|Yes, because everyone wants clean air.|Hay, vì ai cũng muốn không khí sạch.
Did you see the new sign in the cafe?|Bạn thấy tấm biển mới trong quán chưa?|Yes, no smoking inside. I think it's fair, because the air belongs to everyone.|Rồi, cấm hút thuốc bên trong. Tôi thấy hợp lý, vì không khí là của mọi người.
Are the smokers angry about it?|Người hút thuốc có bực không?|Some were at first. However, they've made new friends outside in the garden.|Lúc đầu có người bực. Nhưng họ kết bạn mới ngoài vườn rồi.
Should people smoke at bus stops?|Có nên hút thuốc ở trạm xe buýt không?|I don't think so, because children wait there, and they can't just walk away.|Tôi nghĩ không, vì trẻ con chờ ở đó, chúng đâu bỏ đi được.
Do rules like this really help?|Quy định như vậy có ích thật không?|They do. My uncle has smoked less since his favorite noodle shop banned it.|Có. Chú tôi hút ít hẳn từ khi quán mì chú mê cấm thuốc.
What would help him stop completely?|Điều gì giúp chú bỏ hẳn?|His granddaughter, I think. She's drawn a picture of him without any smoke.|Chắc là cháu gái của chú. Con bé vẽ chú mà không có tí khói nào.
=ban:cấm|smoker:người hút thuốc|no smoking:cấm hút thuốc|walk away:bỏ đi|granddaughter:cháu gái (của ông bà)|public place:nơi công cộng
#Tuổi nghỉ hưu|When should we retire?
>Let's talk about work and age. When do you want to stop working?|Mình nói về công việc và tuổi tác nhé. Bao giờ bạn muốn nghỉ làm?|I want to stop at sixty, because I'd like to travel.|Tôi muốn nghỉ lúc sáu mươi, vì tôi thích đi đây đi đó.
When do you think people should stop working?|Theo bạn bao nhiêu tuổi thì nên nghỉ làm?|I think it depends on the job, because a builder's back gets old sooner.|Tôi nghĩ tùy nghề, vì cái lưng thợ xây già sớm hơn.
Is your father still working?|Bố bạn còn đi làm không?|Yes, he's sixty-three, and he's fixed radios in the same shop all his life.|Còn, bố sáu mươi ba, và cả đời sửa đài trong đúng một tiệm.
Does he want to stop?|Bố có muốn nghỉ không?|He says yes every Monday. However, by Friday, he's bought some more tools.|Thứ Hai nào bố cũng bảo muốn. Nhưng tới thứ Sáu bố lại mua thêm đồ nghề.
What will he do when he stops?|Nghỉ rồi bố sẽ làm gì?|He's promised my mother a long trip, because they've never seen snow.|Bố hứa đưa mẹ đi chơi xa, vì hai người chưa từng thấy tuyết.
What would you like to do at sixty?|Tới sáu mươi bạn muốn làm gì?|I'd like to work in the morning and teach children to cook in the afternoon.|Tôi muốn làm việc buổi sáng, buổi chiều dạy trẻ con nấu ăn.
=it depends:còn tùy|builder:thợ xây|all his life:cả đời ông ấy|sooner:sớm hơn|workplace:nơi làm việc|hobby:sở thích
#Cơ hội như nhau|Equal chances
>Let's talk about boys and girls today. What was different when your grandparents were young?|Hôm nay mình nói về con trai và con gái nhé. Hồi ông bà bạn còn trẻ có gì khác?|Many girls had to leave school early.|Nhiều cô gái phải nghỉ học sớm.
Do boys and girls have the same chances today?|Giờ con trai con gái có cơ hội như nhau không?|More than before. My grandmother left school at nine, and my sister is an engineer.|Hơn ngày xưa. Bà tôi nghỉ học lúc chín tuổi, còn chị tôi là kỹ sư.
What has changed the most?|Điều gì thay đổi nhiều nhất?|Families have changed. Now parents are just as happy when a girl is born.|Gia đình thay đổi. Giờ sinh con gái bố mẹ cũng vui như vậy.
Is there still something unfair?|Còn gì chưa công bằng không?|Yes. In interviews, people have asked my sister about children, but never my brother.|Còn. Phỏng vấn xin việc, người ta hỏi chị tôi chuyện con cái, chứ chưa hỏi anh tôi bao giờ.
What can parents do at home?|Ở nhà bố mẹ làm được gì?|Give every child the same chores, because a broom doesn't know who is holding it.|Giao việc nhà như nhau cho mọi đứa, vì cây chổi đâu biết ai đang cầm nó.
Have you ever changed your mind about this?|Bạn từng đổi suy nghĩ về chuyện này chưa?|I have. I thought plumbers were always men. Then Lan came and fixed everything.|Rồi. Tôi cứ tưởng thợ sửa ống nước toàn là nam. Rồi chị Lan tới sửa xong hết.
=equal:bằng nhau, bình đẳng|unfair:không công bằng|chore:việc vặt trong nhà|be born:được sinh ra|plumber:thợ sửa ống nước|chance:cơ hội
#Ai rửa bát tối nay|Who does the dishes?
>Dinner was great, but look at all those dishes! Who is going to wash them?|Bữa tối ngon lắm, nhưng nhìn đống bát kìa! Ai rửa đây?|It's my son's turn, because I've cooked.|Tới lượt con trai tôi, vì tôi nấu rồi.
Who does the housework in your home?|Nhà bạn ai làm việc nhà?|We all do. We've made a list, because nobody could agree without one.|Ai cũng làm. Cả nhà lập danh sách, vì không có nó thì chẳng ai chịu ai.
What is your job on the list?|Phần của bạn trong danh sách là gì?|I cook, and I take out the trash. My son folds clothes into strange shapes.|Tôi nấu ăn và đổ rác. Con trai tôi gấp quần áo thành mấy hình kỳ lạ.
Did it always work like this?|Từ trước tới giờ vẫn thế à?|No. My mother did everything for twenty years, and she never sat down first.|Không. Mẹ tôi làm hết suốt hai mươi năm, và chưa bao giờ được ngồi trước.
What made your family change?|Điều gì làm cả nhà thay đổi?|She went away for a week. We've never been so hungry or so sorry.|Mẹ đi vắng một tuần. Chưa bao giờ cả nhà đói và hối hận đến thế.
Is the list fair now?|Giờ danh sách công bằng chưa?|I think so. However, the cat still hasn't done anything on it.|Tôi nghĩ rồi. Nhưng con mèo vẫn chưa làm việc nào.
=shape:hình dạng|do the dishes:rửa bát|agree on:thống nhất về|divide:chia|equally:đều nhau|go away for a week:đi vắng một tuần
#Cùng việc, cùng lương|Same work, same pay
>Two people do the same job, but one gets less. What do you think about that?|Hai người làm cùng một việc mà một người lương thấp hơn. Bạn nghĩ sao?|I think it's unfair, because the work is the same.|Tôi thấy không công bằng, vì việc như nhau.
Should two people with the same job get the same pay?|Cùng một việc thì có nên trả lương bằng nhau?|Yes, because the work doesn't know if you're a man or a woman.|Nên, vì công việc đâu biết bạn là đàn ông hay phụ nữ.
Is it like that where you work?|Chỗ bạn làm có như vậy không?|Now it is. Our boss has put all the pay levels up on the wall.|Giờ thì có. Sếp dán hết các mức lương lên tường.
How did people react?|Mọi người phản ứng thế nào?|It was a very quiet lunch. However, two women got a raise that same week.|Bữa trưa hôm đó im lắm. Nhưng ngay tuần đó hai chị được tăng lương.
What if someone works much harder?|Nếu có người làm chăm hơn hẳn thì sao?|Then they should earn more. I think the rules just have to be clear.|Thì họ nên được nhiều hơn. Tôi nghĩ chỉ cần quy định rõ ràng.
Have you ever asked for more money?|Bạn từng xin tăng lương chưa?|Once. I practiced with my dog first, because he's always agreed with me.|Một lần. Tôi tập với con chó trước, vì nó lúc nào cũng đồng ý với tôi.
=get a raise:được tăng lương|react:phản ứng|pay level:mức lương|man:đàn ông|woman:phụ nữ|equal pay:trả lương bằng nhau
#Một thành phố cho mọi người|A city for everyone
>Imagine you use a wheelchair for one day in your city. What would be the hardest part?|Thử tưởng tượng một ngày bạn đi xe lăn trong thành phố. Điều gì sẽ khó nhất?|The steps, because every shop has them.|Bậc thềm, vì tiệm nào cũng có.
What is hard for people in wheelchairs in your city?|Ở thành phố bạn, người đi xe lăn gặp khó gì?|The steps. My friend Minh has lived here for years, and he can't enter his own bank.|Bậc thềm. Bạn tôi tên Minh sống ở đây bao năm mà không vào nổi ngân hàng của mình.
Has anything become better?|Có gì khá hơn không?|Yes, the new buses have a ramp. However, the driver has to remember to use it.|Có, xe buýt mới có dốc lên xuống. Nhưng bác tài phải nhớ hạ nó xuống.
What can shop owners do?|Chủ tiệm làm được gì?|They can build a small ramp. It costs less than a sign and brings in more people.|Họ có thể làm một cái dốc nhỏ. Rẻ hơn cái biển hiệu mà thêm được khách.
How should we offer help?|Mình nên giúp thế nào?|Ask first and listen, because people know what they need better than we do.|Hỏi trước và lắng nghe, vì họ biết mình cần gì rõ hơn ta.
What has your friend taught you?|Bạn ấy dạy bạn điều gì?|He's taught me that the problem was never his legs. It was always our stairs.|Cậu ấy cho tôi hiểu vấn đề chưa bao giờ là đôi chân cậu. Mà là cầu thang của chúng ta.
=wheelchair:xe lăn|ramp:dốc lên xuống|disability:khuyết tật|accessible:dễ tiếp cận|blind:khiếm thị|bring in:thu hút
#Làm tình nguyện|Being a volunteer
>We're cooking for the hospital this Sunday. Would you like to help?|Chủ nhật này nhóm mình nấu ăn cho bệnh viện. Bạn giúp một tay không?|Yes! I've never done it before, but I can cook rice.|Có! Tôi chưa làm bao giờ, nhưng tôi biết nấu cơm.
Do you ever do volunteer work?|Bạn có làm tình nguyện không?|Yes, I've cooked for a children's hospital every second Sunday for two years.|Có, hai năm nay cứ cách tuần Chủ nhật tôi nấu ăn cho bệnh viện nhi.
Why did you start?|Sao bạn bắt đầu?|Someone once cooked for my family there. I think I'm just returning the bowl.|Từng có người nấu cho gia đình tôi ở đó. Tôi nghĩ mình chỉ đang trả lại cái bát.
What do you cook for so many people?|Đông thế bạn nấu món gì?|Rice porridge, because everyone can eat it. We've made about nine thousand bowls.|Cháo, vì ai cũng ăn được. Chúng tôi nấu chừng chín nghìn bát rồi.
What makes you come back?|Điều gì làm bạn quay lại?|A little boy told me mine is better than his mother's. It's our secret.|Một cậu bé bảo cháo của tôi ngon hơn của mẹ. Đó là bí mật giữa hai chúng tôi.
How can I join?|Tôi tham gia thế nào được?|Come at five with clean hands. However, be careful, because nobody comes only once.|Năm giờ tới, nhớ rửa tay sạch. Nhưng cẩn thận, vì chưa ai chỉ tới một lần.
=every second Sunday:cách tuần một Chủ nhật|charity:từ thiện|in return:đáp lại|meaningful:có ý nghĩa|give back:đền đáp lại|hand out:phát cho mọi người
#Trường học cho mọi đứa trẻ|A school for every child
>Let's talk about schools. What do you think every child should have?|Mình nói về trường học nhé. Theo bạn đứa trẻ nào cũng nên có gì?|I think every child should have books and a good lunch.|Tôi nghĩ đứa nào cũng nên có sách và bữa trưa ngon.
Is school free where you live?|Chỗ bạn đi học có miễn phí không?|The classes are free now. However, books and bus tickets still cost money.|Giờ học thì miễn phí. Nhưng sách vở và vé xe vẫn tốn tiền.
Why do some children stop going?|Sao vẫn có em bỏ học?|Some have to help their parents, because the school is far and money is short.|Có em phải phụ bố mẹ, vì trường xa mà nhà thì thiếu tiền.
Have you seen anything that helps?|Bạn thấy điều gì có ích chưa?|Yes. Our town has started free lunches, and the classrooms have been full since then.|Rồi. Thị trấn tôi có bữa trưa miễn phí, và từ đó lớp nào cũng đầy.
What was your school like?|Trường của bạn ngày xưa thế nào?|It had four walls and one small fan. I've never learned so much in my life.|Có bốn bức tường và một cái quạt nhỏ. Cả đời tôi chưa bao giờ học được nhiều như thế.
What does every child need most?|Đứa trẻ nào cũng cần gì nhất?|I think they need one adult who believes in them. Who was that person for you?|Tôi nghĩ cần một người lớn tin vào chúng. Với bạn, người đó là ai?
=education:giáo dục|adult:người lớn|believe in:tin tưởng vào|free lunch:bữa trưa miễn phí|attend:đi học, tham dự|drop out:bỏ học
@Nhìn lại một năm|Looking back|nhin-lai
#Đồng ý hay không|Agreeing and disagreeing
>Let's disagree today! I think cats are better than dogs. What do you think?|Hôm nay mình thử bất đồng nhé! Tôi nghĩ mèo hơn chó. Bạn nghĩ sao?|I don't agree, because my dog waits for me every day.|Tôi không đồng ý, vì con chó nhà tôi ngày nào cũng chờ tôi.
I think winter is the best season. Do you agree?|Tôi nghĩ mùa đông là mùa đẹp nhất. Bạn đồng ý không?|I see your point. However, I like spring more, because my laundry gets dry.|Tôi hiểu ý bạn. Nhưng tôi thích mùa xuân hơn, vì quần áo phơi khô được.
But winter food is so good!|Nhưng đồ ăn mùa đông ngon mà!|That's true, and I've eaten three bowls of hot noodles this week to prove it.|Đúng thế, và tuần này tôi ăn ba bát mì nóng để chứng minh.
So you agree with me?|Vậy là bạn đồng ý với tôi?|I agree about the noodles. I just don't agree about getting up in the cold.|Tôi đồng ý về món mì. Chỉ không đồng ý chuyện dậy lúc trời lạnh.
Fair enough. What about summer?|Nghe cũng có lý. Còn mùa hè?|I'm not sure. It's too hot, but I've had my best memories in summer.|Tôi không chắc. Nóng quá, nhưng kỷ niệm đẹp nhất của tôi đều vào mùa hè.
Can we be friends if we disagree?|Không đồng ý thì mình còn làm bạn được không?|Of course. I think we've become better friends because we argue so nicely.|Tất nhiên. Tôi nghĩ mình thân hơn vì cãi nhau dễ thương thế này.
=season:mùa|I see your point:tôi hiểu ý bạn|prove:chứng minh|fair enough:nghe cũng có lý|nicely:một cách dễ thương|on the other hand:mặt khác
#Nói lý do và ví dụ|Giving reasons and examples
>I want to buy a boat, but I live in the city. Can you give me one reason to say no?|Tôi muốn mua thuyền, mà tôi sống ở thành phố. Bạn cho tôi một lý do để thôi đi?|Yes. For example, where are you going to put it?|Có. Ví dụ, bạn định để nó ở đâu?
Should we eat out or cook tonight?|Tối nay mình ăn ngoài hay nấu?|I think we should cook, because we've eaten out four times this week.|Tôi nghĩ nên nấu, vì tuần này mình ăn ngoài bốn lần rồi.
Give me one more reason.|Cho tôi thêm một lý do nữa.|Our food is getting old. For example, that cabbage has been here since Monday.|Đồ ăn nhà mình sắp hỏng. Ví dụ cái bắp cải kia nằm đây từ thứ Hai.
But I'm tired, and I hate doing dishes.|Nhưng tôi mệt, mà tôi ghét rửa bát.|I understand. However, if we cook, I'll wash everything, and you'll choose the music.|Tôi hiểu. Nhưng nếu nấu thì tôi rửa hết, còn bạn chọn nhạc.
Hmm. That's a strong argument.|Ừm. Lý lẽ vững đấy.|There's one more thing. I've bought your favorite dessert, so the choice is yours.|Còn một điều nữa. Tôi mua món tráng miệng bạn thích rồi, tùy bạn quyết.
All right, you win. How did you get so good at this?|Thôi được, bạn thắng. Sao bạn giỏi khoản này thế?|I've talked in English every day this year, and I've learned to say because.|Cả năm nay ngày nào tôi cũng nói tiếng Anh, và tôi học được cách nói chữ vì.
=for example:ví dụ|cabbage:bắp cải|convince:thuyết phục cho tin|one more thing:còn một điều nữa|strong argument:lý lẽ vững|in short:tóm lại
#Điều tôi học được|What I've learned
>The year is almost over. What is one thing you've learned?|Sắp hết năm rồi. Bạn học được điều gì?|I've learned that five minutes a day is enough to start.|Tôi học được rằng năm phút mỗi ngày là đủ để bắt đầu.
What is the biggest thing you've learned this year?|Điều lớn nhất bạn học được năm nay là gì?|I've learned that small things every day beat one big thing on Sunday.|Tôi học được rằng mỗi ngày một chút hơn hẳn một lần thật nhiều vào Chủ nhật.
How did you find that out?|Sao bạn nhận ra điều đó?|In January, I studied for five hours one Sunday, and by Monday it was gone.|Hồi tháng Một, có Chủ nhật tôi học năm tiếng, tới thứ Hai là quên sạch.
What have you learned about other people?|Bạn hiểu thêm gì về người khác?|I think everyone is carrying something, because my cheerful boss cried in the elevator.|Tôi nghĩ ai cũng mang nặng điều gì đó, vì sếp vui tính của tôi đã khóc trong thang máy.
And about yourself?|Còn về bản thân bạn?|I'm braver than I thought. However, I'm still afraid of my uncle's rooster.|Tôi bạo dạn hơn mình tưởng. Nhưng tôi vẫn sợ con gà trống của chú.
What do you want to learn next?|Tiếp theo bạn muốn học gì?|I want to learn to rest without feeling bad, because I've never been good at it.|Tôi muốn học cách nghỉ mà không thấy có lỗi, vì tôi chưa bao giờ giỏi khoản đó.
=realize:nhận ra|feel guilty:thấy có lỗi|about myself:về bản thân tôi|life lesson:bài học cuộc sống|braver:can đảm hơn|little by little:từng chút một
#Giáng sinh|Christmas
>Merry Christmas! I've got a hat for you. What are you doing today?|Giáng sinh vui vẻ! Tôi có cái mũ tặng bạn đây. Hôm nay bạn làm gì?|Merry Christmas! I'm having dinner with my family.|Giáng sinh vui vẻ! Tôi ăn tối cùng gia đình.
Merry Christmas! What are you doing today?|Giáng sinh vui vẻ! Hôm nay bạn làm gì?|Merry Christmas! We've decorated a banana tree, because we don't have a pine tree.|Giáng sinh vui vẻ! Nhà tôi trang trí cây chuối, vì không có cây thông.
A banana tree? Does it look good?|Cây chuối á? Trông có đẹp không?|It looks tired but happy. The children have put a sock on every leaf.|Trông nó mệt mà vui. Bọn trẻ treo lên mỗi tàu lá một chiếc tất.
Is Christmas a big day where you live?|Chỗ bạn Giáng sinh có lớn không?|It's not a day off. However, the whole city goes out to take pictures.|Không được nghỉ. Nhưng cả thành phố đổ ra đường chụp ảnh.
What did you get for your family?|Bạn tặng gì cho cả nhà?|I've wrapped nine small gifts, but I've forgotten what is in four of them.|Tôi gói chín món quà nhỏ, nhưng quên mất bốn món trong đó là gì.
What do you wish for this year?|Năm nay bạn ước điều gì?|I wish for good health and one quiet night. What about you?|Tôi ước sức khỏe tốt và một đêm yên tĩnh. Còn bạn?
=christmas:Giáng sinh|merry:vui vẻ|santa claus:ông già Noel|wish for:ước có|christmas tree:cây thông Noel|christmas eve:đêm Giáng sinh
#Khoảnh khắc đẹp nhất|The best moment of the year
>Let's look at your photos from this year. Which one makes you smile?|Mình xem lại ảnh năm nay của bạn nhé. Tấm nào làm bạn cười?|This one. I was eating a mango with my father.|Tấm này. Tôi đang ăn xoài với bố.
What was your best moment this year?|Khoảnh khắc đẹp nhất năm nay của bạn là gì?|It was a small one. My father and I sat on the step and shared a mango.|Một khoảnh khắc nhỏ thôi. Bố với tôi ngồi trên bậc thềm chia nhau quả xoài.
Why did you choose that one?|Sao bạn chọn khoảnh khắc đó?|Because he's been busy all his life, and that day he had no plans.|Vì cả đời bố bận rộn, mà hôm đó bố chẳng có việc gì.
What did you two talk about?|Hai người nói chuyện gì?|Only about the mango, for twenty minutes. I've never had a better conversation.|Chỉ nói về quả xoài, suốt hai mươi phút. Tôi chưa từng có cuộc trò chuyện nào hay hơn.
Did you take a photo of it?|Bạn có chụp ảnh lại không?|No. However, I've written it all down, because a phone can't save a smell.|Không. Nhưng tôi viết lại hết, vì điện thoại đâu lưu được mùi hương.
And what was the funniest moment?|Còn khoảnh khắc buồn cười nhất?|I said good night, darling, to my boss on the phone. We've never talked about it.|Tôi lỡ nói chúc ngủ ngon, cưng ơi với sếp qua điện thoại. Hai người chưa bao giờ nhắc lại.
=darling:cưng, người yêu dấu|unforgettable:không thể quên|highlight:điểm sáng nhất|precious:quý giá|treasure:trân quý; kho báu|the best memory:kỷ niệm đẹp nhất
#Điều khó nhất năm nay|The hardest part of my year
>Every year has a hard part. Do you want to tell me about yours?|Năm nào cũng có lúc khó khăn. Bạn muốn kể tôi nghe chuyện của bạn không?|My mother was ill, and I was far from home.|Mẹ tôi ốm, mà tôi thì ở xa nhà.
What was the hardest part of this year for you?|Năm nay điều gì khó nhất với bạn?|My mother was ill in the spring, and I've never felt so far from home.|Mùa xuân mẹ tôi ốm, và chưa bao giờ tôi thấy mình xa nhà đến thế.
How did you get through it?|Bạn vượt qua thế nào?|One day at a time. My friends brought me food, because I kept forgetting to eat.|Từng ngày một. Bạn bè mang đồ ăn tới, vì tôi cứ quên ăn.
How is she doing now?|Giờ mẹ thế nào rồi?|She's much better. She's started to give orders again, so we're all happy.|Mẹ khỏe nhiều rồi. Mẹ lại bắt đầu ra lệnh, nên cả nhà vui lắm.
Did it change you?|Chuyện đó có làm bạn thay đổi không?|Yes. I've called her every single evening since then, even when I have no news.|Có. Từ đó tối nào tôi cũng gọi cho mẹ, kể cả khi không có chuyện gì.
What would you say to someone in a hard time?|Bạn sẽ nói gì với người đang gặp lúc khó khăn?|I'd say, you don't have to be strong all day. Just be here tomorrow.|Tôi sẽ nói, bạn không cần mạnh mẽ cả ngày đâu. Chỉ cần mai bạn vẫn ở đây.
=ill:ốm|get through:vượt qua|one day at a time:từng ngày một|a hard time:lúc khó khăn|recover:hồi phục|strength:sức mạnh
#Người tôi muốn cảm ơn|Someone I want to thank
>Let's say thank you to someone today. Who has been kind to you this year?|Hôm nay mình cảm ơn một ai đó nhé. Năm nay ai đã tốt với bạn?|The lady at the noodle shop has been very kind to me.|Cô bán mì rất tốt với tôi.
Who do you want to thank this year?|Năm nay bạn muốn cảm ơn ai?|The lady at the noodle shop, because she's asked about my day every morning.|Cô bán mì, vì sáng nào cô cũng hỏi han tôi.
What did she do on your worst day?|Hôm tệ nhất của bạn cô ấy làm gì?|She put an extra egg in my bowl and said nothing about my red eyes.|Cô bỏ thêm một quả trứng vào bát tôi, và không nói gì về đôi mắt đỏ hoe.
Have you thanked her yet?|Bạn cảm ơn cô ấy chưa?|Not yet. I've bought her some flowers. However, I'm a little shy about it.|Chưa. Tôi mua hoa cho cô rồi. Nhưng tôi hơi ngại.
What are you going to say to her?|Bạn sẽ nói gì với cô?|I'll say, you've fed me two hundred times, and you've never once looked tired.|Tôi sẽ nói, cô nấu cho tôi hai trăm bữa, mà chưa một lần tỏ ra mệt.
That's beautiful. Should I thank someone, too?|Hay quá. Tôi có nên cảm ơn ai không?|I think you should, because it takes a minute, and people keep it for years.|Tôi nghĩ nên, vì chỉ mất một phút mà người ta nhớ nhiều năm.
=say thank you:nói lời cảm ơn|never once:chưa một lần|gratitude:lòng biết ơn|bouquet:bó hoa|mean a lot to me:rất có ý nghĩa với tôi|thank-you note:thư cảm ơn
#Tiếng Anh sau một năm|My English after one year
>Do you remember our first talk in January? What has changed since then?|Bạn còn nhớ lần đầu mình nói chuyện hồi tháng Một không? Từ đó tới giờ có gì thay đổi?|I've become braver, and I speak faster now.|Tôi bạo dạn hơn, và giờ nói nhanh hơn.
How has your English changed this year?|Năm nay tiếng Anh của bạn thay đổi thế nào?|In January, I was afraid to say hello. Now I've joked with a taxi driver.|Hồi tháng Một tôi sợ cả nói lời chào. Giờ tôi đã đùa được với bác tài taxi.
What made the biggest difference?|Điều gì giúp nhiều nhất?|Talking every day, because my mouth has learned to go before my head.|Ngày nào cũng nói, vì miệng tôi đã quen đi trước cái đầu.
What is still hard for you?|Còn gì khó với bạn?|Fast movies. However, I've stopped reading every line, and I laugh on time now.|Phim nói nhanh. Nhưng tôi thôi đọc từng dòng phụ đề, và giờ cười đúng lúc rồi.
What can you say now that you couldn't say in January?|Giờ bạn nói được gì mà hồi tháng Một chưa nói được?|I can say, I think you're wrong, and then give three very polite reasons.|Tôi nói được, tôi nghĩ bạn sai rồi, rồi đưa ra ba lý do rất lịch sự.
Are you proud of yourself?|Bạn có tự hào về mình không?|I am. I've made a thousand mistakes, and every one of them was in English.|Có. Tôi mắc cả nghìn lỗi, và lỗi nào cũng bằng tiếng Anh.
=make progress:tiến bộ|joke with:đùa với|come naturally:tự nhiên tuôn ra|think in English:nghĩ bằng tiếng Anh|a thousand:một nghìn|in the beginning:hồi đầu
#Năm sau tôi sẽ|Hopes for the new year
>Tomorrow is the last day of the year! What do you hope for next year?|Mai là ngày cuối năm rồi! Bạn mong gì ở năm sau?|I hope to speak English with new friends.|Tôi mong được nói tiếng Anh với bạn mới.
What do you want to keep from this year?|Bạn muốn giữ lại điều gì của năm nay?|I want to keep my morning walks, because they've fixed more than my back.|Tôi muốn giữ những buổi đi bộ sáng, vì chúng chữa được nhiều thứ hơn cái lưng.
What do you want to leave behind?|Bạn muốn bỏ lại điều gì?|My habit of saying tomorrow. I've said it to my bicycle since June.|Thói quen hẹn để mai. Tôi hẹn chiếc xe đạp từ tháng Sáu tới giờ.
Where do you hope to go?|Bạn mong được đi đâu?|I hope to go somewhere I can't read the signs and still order lunch.|Tôi mong tới nơi không đọc nổi biển hiệu mà vẫn gọi được bữa trưa.
What will you do in the first week?|Tuần đầu tiên bạn sẽ làm gì?|I'll call three old friends. However, I'll call them before ten this time.|Tôi sẽ gọi cho ba người bạn cũ. Nhưng lần này sẽ gọi trước mười giờ.
Will you still talk with me next year?|Năm sau bạn còn nói chuyện với tôi chứ?|Of course! We've only just started. What should we talk about first?|Tất nhiên! Mình chỉ mới bắt đầu thôi. Đầu tiên mình nói chuyện gì nhỉ?
=leave behind:bỏ lại|only just:chỉ vừa mới|a fresh start:khởi đầu mới|the year ahead:năm phía trước|wish list:danh sách mong muốn|new year's eve:đêm giao thừa
#Một năm trong một phút|My year in one minute
>It's the last day of the year, and you made it! Are you ready to tell me your whole year in one minute?|Hôm nay là ngày cuối năm, và bạn đã đi hết chặng đường! Bạn sẵn sàng kể cả năm trong một phút chưa?|Yes! It started slowly, but I've never stopped.|Rồi! Lúc đầu chậm, nhưng tôi chưa bao giờ dừng lại.
Can you tell me about your year in one minute?|Bạn kể một năm của mình trong một phút được không?|I'll try! I've worked hard, I've laughed a lot, and I've lost four umbrellas.|Để tôi thử! Tôi làm việc chăm, cười thật nhiều, và mất bốn cái ô.
How did it start?|Năm bắt đầu thế nào?|It started slowly, because I was shy, and I only knew a few words.|Bắt đầu chậm rãi, vì tôi nhút nhát và chỉ biết vài từ.
What happened in the middle?|Giữa năm có chuyện gì?|I traveled, got sick, got better, and learned to cook one perfect soup.|Tôi đi chơi, bị ốm, khỏe lại, và học nấu được một món canh hoàn hảo.
And how does it end?|Còn kết thúc thế nào?|It ends here, with you. I've never spoken this much English in my life.|Kết thúc ở đây, cùng bạn. Cả đời tôi chưa bao giờ nói tiếng Anh nhiều thế này.
Happy New Year! Do you have any last words?|Chúc mừng năm mới! Bạn có lời cuối nào không?|Thank you for listening. However, this isn't the end. See you tomorrow!|Cảm ơn bạn đã lắng nghe. Nhưng đây chưa phải là hết. Hẹn gặp bạn ngày mai!
=happy new year:chúc mừng năm mới|in my life:trong đời tôi|last words:lời cuối|look back:nhìn lại|sum up:tóm tắt|the end:hết, kết thúc`
};
// lời mở đầu theo chủ đề lớn, dùng khi chọn chủ đề khác: [lời mở đầu, nghĩa, câu mẫu, nghĩa, câu mẫu, nghĩa]
const MOCD = Object.fromEntries(`TO>Let's talk about you. What are three words that describe you?|Mình nói về bạn nhé. Ba từ nào tả đúng bạn nhất?|I'm quiet, kind, and a little lazy.|Tôi ít nói, tốt bụng và hơi lười.|My friends say I'm funny.|Bạn bè bảo tôi vui tính.
SA>Let's talk about mornings. Are you a morning person?|Mình nói về buổi sáng nhé. Bạn có phải người thích dậy sớm không?|Not really. I love my bed.|Không hẳn. Tôi mê cái giường lắm.|Yes, I get up at five thirty.|Có, tôi dậy lúc năm rưỡi.
CT>Let's talk about your evenings. What do you do after dinner?|Mình nói về buổi tối nhé. Ăn tối xong bạn làm gì?|I watch TV with my family.|Tôi xem tivi với gia đình.|I usually go for a short walk.|Tôi thường đi dạo một lát.
ST>Let's talk about hobbies. What do you do when you have a free hour?|Mình nói về sở thích nhé. Rảnh một tiếng thì bạn làm gì?|I listen to music.|Tôi nghe nhạc.|I read or play games on my phone.|Tôi đọc sách hoặc chơi game trên điện thoại.
DC>Let's talk about going out. Where do you usually meet your friends?|Mình nói chuyện đi chơi nhé. Bạn thường gặp bạn bè ở đâu?|We meet at a coffee shop.|Chúng tôi gặp nhau ở quán cà phê.|We usually eat together on Saturday night.|Tối thứ Bảy chúng tôi thường đi ăn cùng nhau.
TT>Let's talk about sports. Do you play any sports, or do you just watch?|Mình nói về thể thao nhé. Bạn có chơi môn nào không, hay chỉ xem thôi?|I just watch football on TV.|Tôi chỉ xem bóng đá trên tivi.|I go running twice a week.|Tôi chạy bộ hai lần một tuần.
GD>Let's talk about family. Who are you closest to in your family?|Mình nói về gia đình nhé. Trong nhà bạn thân với ai nhất?|I'm closest to my mother.|Tôi thân với mẹ nhất.|My brother and I talk every day.|Ngày nào tôi cũng nói chuyện với anh trai.
BB>Let's talk about friends. How did you meet your best friend?|Mình nói về bạn bè nhé. Bạn quen người bạn thân nhất thế nào?|We met at school.|Chúng tôi quen nhau ở trường.|We met at work five years ago.|Chúng tôi quen nhau ở chỗ làm năm năm trước.
NO>Let's talk about homes. What's your favorite place in your home?|Mình nói về nhà cửa nhé. Trong nhà bạn thích chỗ nào nhất?|I like the kitchen because it's bright.|Tôi thích căn bếp vì nó sáng.|My favorite place is the balcony.|Chỗ tôi thích nhất là ban công.
MA>Let's talk about food. What did you eat today? Was it good?|Mình nói về đồ ăn nhé. Hôm nay bạn ăn gì? Có ngon không?|I had pho for breakfast. It was great.|Tôi ăn sáng bằng phở. Ngon lắm.|I ate rice and fish at home.|Tôi ăn cơm với cá ở nhà.
QA>Let's talk about eating out. Which restaurant near you do you like best?|Mình nói chuyện đi ăn quán nhé. Gần chỗ bạn, bạn thích quán nào nhất?|There's a small noodle shop near my house.|Có một quán mì nhỏ gần nhà tôi.|I like a seafood place by the river.|Tôi thích một quán hải sản cạnh sông.
NA>Let's talk about cooking. What dish do you cook best?|Mình nói chuyện nấu ăn nhé. Bạn nấu món nào ngon nhất?|I can make good fried rice.|Tôi rang cơm khá ngon.|I don't cook much, but I can make an omelet.|Tôi ít nấu, nhưng làm được trứng chiên.
CV>Let's talk about work. What was the hardest part of your work this week?|Mình nói về công việc nhé. Tuần này việc gì khó nhất với bạn?|I had too many meetings.|Tôi có quá nhiều cuộc họp.|I had to finish a big report.|Tôi phải làm xong một báo cáo lớn.
HH>Let's talk about learning. What do you want to learn this year?|Mình nói về chuyện học nhé. Năm nay bạn muốn học thêm điều gì?|I want to learn to swim.|Tôi muốn học bơi.|I want to speak English better.|Tôi muốn nói tiếng Anh tốt hơn.
CN>Let's talk about technology. Which app can you not live without?|Mình nói về công nghệ nhé. Ứng dụng nào mà thiếu là bạn không chịu được?|I can't live without the map app.|Tôi không sống thiếu ứng dụng bản đồ được.|I use my chat app all day.|Tôi dùng ứng dụng nhắn tin cả ngày.
MS>Let's talk about shopping. What's the last thing you bought?|Mình nói chuyện mua sắm nhé. Món gần nhất bạn mua là gì?|I bought a pair of shoes online.|Tôi mua một đôi giày trên mạng.|I bought some fruit at the market.|Tôi mua ít trái cây ngoài chợ.
TB>Let's talk about money. Are you good at saving money?|Mình nói chuyện tiền bạc nhé. Bạn có giỏi tiết kiệm không?|Not really. I spend too much on food.|Không hẳn. Tôi tiêu quá nhiều cho đồ ăn.|Yes, I save a little every month.|Có, mỗi tháng tôi để dành một ít.
BG>Let's talk about business. Which product from Vietnam should more people try?|Mình nói chuyện buôn bán nhé. Sản phẩm nào của Việt Nam mà nhiều người nên thử?|I think everyone should try our coffee.|Tôi nghĩ ai cũng nên thử cà phê của mình.|Our fruit is really good and cheap.|Trái cây của mình vừa ngon vừa rẻ.
DL>Let's talk about travel. Where did you go on your last trip?|Mình nói về du lịch nhé. Chuyến đi gần nhất bạn đi đâu?|I went to Da Nang with my family.|Tôi đi Đà Nẵng với gia đình.|I went to the beach for two days.|Tôi đi biển hai ngày.
DI>Let's talk about getting around. How do you usually travel in your city?|Mình nói chuyện đi lại nhé. Ở thành phố bạn thường đi bằng gì?|I ride my motorbike everywhere.|Đi đâu tôi cũng chạy xe máy.|I take the bus when it rains.|Trời mưa thì tôi đi xe buýt.
TP>Let's talk about city life. What do you like most about where you live?|Mình nói về phố xá nhé. Bạn thích nhất điều gì ở nơi mình sống?|I like the food and the people.|Tôi thích đồ ăn và con người ở đây.|It's busy, but everything is close.|Ở đây đông đúc, nhưng cái gì cũng gần.
SK>Let's talk about health. How did you sleep last night?|Mình nói về sức khỏe nhé. Đêm qua bạn ngủ thế nào?|I slept well, about seven hours.|Tôi ngủ ngon, khoảng bảy tiếng.|Not very well. I went to bed too late.|Không ngon lắm. Tôi đi ngủ quá muộn.
CX>Let's talk about feelings. What made you smile this week?|Mình nói về cảm xúc nhé. Tuần này điều gì làm bạn mỉm cười?|My friend told me a funny story.|Bạn tôi kể một chuyện rất buồn cười.|I had a nice dinner with my family.|Tôi có một bữa tối vui với gia đình.
NB>Let's talk about water and the sea. Can you swim?|Mình nói về nước và biển nhé. Bạn có biết bơi không?|Yes, but only a little.|Có, nhưng chỉ một chút thôi.|No, I'm afraid of deep water.|Không, tôi sợ nước sâu.
CH>Let's tell stories. What funny thing happened to you once?|Mình kể chuyện nhé. Có chuyện gì buồn cười từng xảy ra với bạn không?|One day, I went to work in two different shoes.|Có hôm tôi đi làm với hai chiếc giày khác nhau.|I once called my teacher "Mom".|Có lần tôi gọi cô giáo là mẹ.
VH>Let's talk about festivals. Which holiday do you love the most?|Mình nói về lễ hội nhé. Bạn thích ngày lễ nào nhất?|I love Tet because everyone comes home.|Tôi thích Tết vì cả nhà đều về.|I like the Moon Festival.|Tôi thích Trung thu.
CC>Let's talk about moving. Have you ever lived far from your hometown?|Mình nói chuyện chuyển chỗ ở nhé. Bạn đã bao giờ sống xa quê chưa?|Yes, I moved to the city for work.|Rồi, tôi lên thành phố đi làm.|No, I've always lived here.|Chưa, tôi vẫn luôn sống ở đây.
PN>Let's talk about movies and music. What's a song you never get tired of?|Mình nói về phim và nhạc nhé. Bài hát nào bạn nghe hoài không chán?|I love old love songs.|Tôi mê nhạc tình cũ.|There's a song my mother used to sing.|Có một bài mẹ tôi hay hát ngày xưa.
NN>Let's talk about talking! When do you feel shy about speaking English?|Mình nói về chuyện nói năng nhé! Khi nào bạn thấy ngại nói tiếng Anh?|I feel shy when people speak fast.|Tôi ngại khi người ta nói nhanh.|I'm afraid of making mistakes.|Tôi sợ nói sai.
KH>Let's talk about science. What in nature surprises you the most?|Mình nói về khoa học nhé. Điều gì trong tự nhiên làm bạn ngạc nhiên nhất?|I think octopuses are amazing.|Tôi thấy bạch tuộc thật kỳ diệu.|The night sky always surprises me.|Bầu trời đêm lúc nào cũng làm tôi ngạc nhiên.
KE>Let's talk about the future. What would you like to do next year?|Mình nói về tương lai nhé. Sang năm bạn muốn làm gì?|I want to travel more.|Tôi muốn đi du lịch nhiều hơn.|I'd like to find a better job.|Tôi muốn tìm một công việc tốt hơn.
MT>Let's talk about nature. Is the air clean where you live?|Mình nói về thiên nhiên nhé. Không khí chỗ bạn sống có sạch không?|Not really. There are too many motorbikes.|Không hẳn. Nhiều xe máy quá.|Yes, there are a lot of trees here.|Có, ở đây có nhiều cây.
NL>Let's talk about energy. What do you do when the power goes out?|Mình nói về điện và năng lượng nhé. Lúc mất điện bạn làm gì?|I light a candle and sit outside.|Tôi thắp nến rồi ra ngoài ngồi.|I can't do anything without the fan!|Không có quạt thì tôi chẳng làm được gì!
LU>Let's talk about safety. What do you do to keep your home safe?|Mình nói chuyện an toàn nhé. Bạn làm gì để nhà cửa an toàn?|I always lock the door at night.|Tối nào tôi cũng khóa cửa.|I don't open the door to strangers.|Tôi không mở cửa cho người lạ.
XH>Let's talk about your town. What would make it a better place?|Mình nói về nơi bạn sống nhé. Điều gì sẽ làm chỗ đó tốt hơn?|We need more parks for children.|Chúng tôi cần thêm công viên cho trẻ em.|I'd like cleaner streets.|Tôi muốn đường phố sạch hơn.
NR>Let's look back. What are you proud of this year?|Mình nhìn lại một chút nhé. Năm nay bạn tự hào về điều gì?|I spoke English almost every day.|Gần như ngày nào tôi cũng nói tiếng Anh.|I learned to cook for my family.|Tôi đã học nấu ăn cho gia đình.`.split('\n').map(l=>[l.slice(0,2),l.slice(3).split('|')]));
const docBai = t=>{ const L=[]; let g={}; for(const l of t.trim().split('\n')){ const c=l[0], r=l.slice(1).split('|'); if(!l) continue; if(c==='@') g={cd:r[2],cvi:r[0]}; else if(c==='#') L.push({...g,vi:r[0],en:r[1],mo:null,q:[],w:[]}); else if(c==='>') L.at(-1).mo=r; else if(c==='=') L.at(-1).w=r.map(x=>{ const i=x.indexOf(':'); return {en:x.slice(0,i),vi:x.slice(i+1)} }); else { const [q,qv,a,av]=l.split('|'); L.at(-1).q.push({q,qv,a,av}) } } return L };
const BAIM = {}, baiThang = m=>BAIM[m]??=docBai(BAITX[m]||'').map((b,i)=>({...b,id:m+'-'+(i+1)}));
// giọng của một bài: người hỏi và người trả lời, đổi theo từng ngày (tên giọng như trong lines.js). tools/voice-text.js thu đúng theo bảng này
const BNDOI = [['m1','w1'],['w2','m2'],['m3','w3'],['w4','m1'],['m2','w5']], bnDoi = b=>{ const [m,d]=b.id.split('-'); return BNDOI[((({h:13,l:14})[m]??+m)+ +d-1)%5] }; // h, l: hai đường học ở tram.js
// bài nói của một ngày: trong năm 2027 theo đúng ngày của tháng, trước đó xoay vòng mấy bài khởi động
function baiNgay(k=TODAY){ const d=dparse(k), n=d.getDate(), som=k<'2027-01-01', L=baiThang(som?0:d.getMonth()+1); return som?L[(n+400-28)%L.length]:L[Math.min(n,L.length)-1]||null }
const cdTheo = id=>CHUDE.find(c=>c[1]===id)||null;
// chủ đề lớn của một ngày: mỗi tháng ba chủ đề, mỗi chủ đề khoảng mười ngày
const cdNgay = (k=TODAY)=>cdTheo(baiNgay(k)?.cd)||CHUDE[(k<'2027-01-01'?0:dparse(k).getMonth()*3+Math.min(2,Math.floor((dparse(k).getDate()-1)/10)))];
const anhCd = c=>/^v\d/.test(c[4])?vidPhoto(vid(c[4])):photo(c[4]);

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
=the best part:phần hay nhất|ride my motorbike:chạy xe máy|and then:rồi sau đó|study:học bài|family:gia đình|go home:về nhà`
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
// bài nói của một ngày: trong năm 2027 theo đúng ngày của tháng, trước đó xoay vòng mấy bài khởi động
function baiNgay(k=TODAY){ const d=dparse(k), n=d.getDate(), som=k<'2027-01-01', L=baiThang(som?0:d.getMonth()+1); return som?L[(n+400-28)%L.length]:L[Math.min(n,L.length)-1]||null }
const cdTheo = id=>CHUDE.find(c=>c[1]===id)||null;
// chủ đề lớn của một ngày: mỗi tháng ba chủ đề, mỗi chủ đề khoảng mười ngày
const cdNgay = (k=TODAY)=>cdTheo(baiNgay(k)?.cd)||CHUDE[(k<'2027-01-01'?0:dparse(k).getMonth()*3+Math.min(2,Math.floor((dparse(k).getDate()-1)/10)))];
const anhCd = c=>/^v\d/.test(c[4])?vidPhoto(vid(c[4])):photo(c[4]);

// Nội dung luyện tai từng kỹ năng nhỏ (micro-skills), khung câu để đổi thành câu của mình, và cụm từ hay đi với nhau.
// Dấu { } là chỗ cần nghe hoặc chỗ thay được. Câu của NOI và YEU có hai bản thu: nói thật (mã bắt đầu bằng ~) và đọc rõ từng từ.

// nối âm, nuốt âm: [câu, cụm dễ nhầm, cụm dễ nhầm, nghe như, vì sao]
const NOI = [
 ['Can you {pick it up} for me?','pick up','pack it up','pi-ki-tup','Âm k dính vào it, âm t dính vào up.'],
 ['{Turn it off} before you go to bed.','Turn off','Turn it up','tur-ni-toff','Âm n dính vào it, âm t dính vào off.'],
 ['They live {in an old} house.','in a cold','in the old','i-na-nold','Cả hai âm n đều dính sang nguyên âm sau.'],
 ['She has {a lot of} friends.','a couple of','lots of','a-lo-tov','Âm t dính vào of, và of đọc rất nhẹ.'],
 ['{Come in and} sit down.','Come on and','Coming and','ca-mi-nan','Âm m dính vào in, còn and chỉ nghe như ən.'],
 ['My brother {works as a} driver.','works at a','worked as a','work-sa-za','Âm s dính vào as, rồi z dính tiếp vào a.'],
 ["I'll see you {next week}.",'next weekend','last week','neks-week','Âm t trong next biến mất trước âm w.'],
 ['What did you do {last night}?','last time','that night','lass-night','Âm t trong last biến mất trước âm n.'],
 ["I {don't know} his number.","didn't know",'know','doan-no',"Âm t trong don't biến mất trước âm n."],
 ['It {must be} cold outside.','must have been','may be','muss-be','Âm t trong must biến mất trước âm b.'],
 ['He {just bought} a new phone.','bought','just brought','juss-bought','Âm t trong just biến mất trước âm b.'],
 ['My {old friend} lives in London.','own friend','only friend','ole-friend','Âm d trong old biến mất trước âm f.'],
 ['{Give him} a call tonight.','Give them','Give me','gi-vim','Âm h trong him biến mất, v dính vào im.'],
 ["Can you {tell her} I'm late?",'tell him','tell them','tel-ler','Âm h trong her biến mất, l dính vào er.'],
 ["What's {his name}?",'her name','this name','what-siz-name','Âm h trong his biến mất, s dính vào iz.'],
 ['{Is he} at home?','Is she','Was he','i-zee','Âm h trong he biến mất, z dính vào ee.'],
 ['I {asked him} twice.','asked them','ask him','as-tim','Âm h trong him biến mất, t dính vào im.'],
 ['Where {does he} work?','does she','do you','du-zee','Âm h trong he biến mất, z dính vào ee.'],
 ['{Did you} eat yet?','Do you','Would you','di-ja','Âm d gặp y thành âm j như trong job.'],
 ['I {want to} go home.',"won't",'went to','wanna','Hai từ nhập làm một, âm t biến mất.'],
 ["We're {going to} be late.",'never going to','not going to','gunna','Nói nhanh thì going to thành gonna.'],
 ['I {have to} work on Sunday.','had to','hate to','haff-ta','Âm v trong have gặp t thì thành f.'],
 ['You {should have} told me.','should','could have','shu-dov','have chỉ còn əv, nghe như of.'],
 ['{What are you} doing?','What do you','Where are you','wa-ta-ya','are chỉ còn ə, you chỉ còn yə.'],
];
// từ nhỏ đọc lướt: [câu, từ dễ nhầm, từ dễ nhầm, vì sao]
const YEU = [
 ["I'd like fish {and} chips.",'or','with','and chỉ còn ən.'],
 ["She's {at} the office.",'in','near','at chỉ còn ət.'],
 ["I've lived here {for} years.",'four','some','for lướt nhanh, nghe như fə. Số four thì đọc rõ và dài.'],
 ['He {was} at home last night.',"wasn't",'is','was chỉ còn wəz.'],
 ['I {can} help you.',"can't",'could',"can lướt thành kən. Còn can't thì đọc rõ và ngắt cụt."],
 ['What {do} you want?','did','would','do you nghe như də-yə.'],
 ["This one's {for} you.",'from','not','for nghe như fə.'],
 ["We're going {to} the beach.",'past','from','to chỉ còn tə.'],
 ["I'll ask {them} later.",'him','her','them nghe như ðəm.'],
 ["It's bigger {than} mine.",'as','that','than chỉ còn ðən.'],
 ['There {are} two people outside.','were',"aren't",'are chỉ còn ə, dính liền vào there.'],
 ['Do you want tea {or} coffee?','and','with','or lướt thành ə, dính vào tea.'],
 ['I {have} seen it before.','had',"haven't",'have chỉ còn əv.'],
 ['{Does} she live here?','Did','Is','does lướt thành dəz.'],
 ["It's a cup {of} tea.",'for','or','of chỉ còn ə.'],
 ["He's {as} tall as me.",'not as','so','as chỉ còn əz.'],
];
// âm cuối làm đổi nghĩa: [câu 1, câu 2, để ý gì]
const CUOI = [
 ['The shop opens at nine.','The shops open at nine.','Âm s nằm ở opens (một cửa hàng) hay ở shops (nhiều cửa hàng).'],
 ['I play in the park.','I played in the park.','played in dính lại thành play-din.'],
 ['My friend likes coffee.','My friends like coffee.','Âm s nằm ở likes (một người) hay ở friends (nhiều người).'],
 ['We walk in the park.','We walked in the park.','walked in dính lại thành walk-tin.'],
 ['I can drive.',"I can't drive.","can lướt rất nhanh. can't được nhấn và ngắt cụt."],
 ['He looks at me.','He looked at me.','looks at nghe như look-sat, looked at nghe như look-tat.'],
 ['She stops at the lights.','She stopped at the lights.','stops at nghe như stop-sat, stopped at nghe như stop-tat.'],
 ['They live in Hanoi.','They lived in Hanoi.','lived in dính lại thành liv-din.'],
 ['I need a new pen.','I need new pens.','Có a đứng trước, hay có s ở cuối pens.'],
 ['The student asks a question.','The students ask a question.','Âm s nằm ở asks (một người) hay ở students (nhiều người).'],
 ['We want to wait.','We wanted to wait.','wanted có thêm một nhịp: wan-tid.'],
 ['There is a ticket on the table.','There are tickets on the table.','is a hay are, và có s ở cuối tickets không.'],
 ['I like it.',"I'd like it.","I'd có âm d khép lưỡi rất nhanh trước like."],
 ['We go by car.',"We'll go by car.","We'll có âm l, lưỡi chạm lợi trên trước khi sang go."],
];
// số, giờ, giá tiền, ngày: [câu, đáp án, câu hỏi]
const SO = [
 ['The bus leaves at 6:45.','6:45','Xe chạy lúc mấy giờ?'],["Let's meet at half past four.",'4:30','Hẹn nhau lúc mấy giờ?'],['The shop closes at a quarter to nine.','8:45','Cửa hàng đóng lúc mấy giờ?'],["It's ten past seven.",'7:10','Mấy giờ rồi?'],['My class starts at twenty to three.','2:40','Lớp bắt đầu lúc mấy giờ?'],['Dinner is at a quarter past six.','6:15','Ăn tối lúc mấy giờ?'],
 ["It's $4.50.",'4.50','Giá bao nhiêu đô la?'],['That comes to $17.25.','17.25','Tất cả bao nhiêu đô la?'],['The ticket is $70.','70','Vé bao nhiêu đô la?'],['This shirt costs $13.','13','Cái áo bao nhiêu đô la?'],['The room is $115 a night.','115','Phòng bao nhiêu đô la một đêm?'],["It's only 99 cents.",'99','Giá bao nhiêu xu?'],
 ['My birthday is on May 3rd.','3','Sinh nhật vào ngày mấy tháng 5?'],['The meeting is on June 21st.','21','Họp vào ngày mấy tháng 6?'],['She was born in 1998.','1998','Cô ấy sinh năm nào?'],['We moved here in 2014.','2014','Họ chuyển đến năm nào?'],['My son is fifteen years old.','15','Con trai bao nhiêu tuổi?'],['My father is fifty years old.','50','Bố bao nhiêu tuổi?'],
 ['There are 40 people in the room.','40','Trong phòng có bao nhiêu người?'],['Take bus number 16.','16','Đi xe buýt số mấy?'],["I'm in room 318.",'318','Ở phòng số mấy?'],['My number is 5 5 5, 0 1 9 2.','5550192','Số điện thoại là gì?'],['The code is 4 7 0 8.','4708','Mã số là gì?'],['It takes about 35 minutes.','35','Mất khoảng bao nhiêu phút?'],
];
// tên đánh vần: [câu, đáp án, câu hỏi]
const TEN = [
 ['My last name is Green. G, R, double E, N.','Green','Người này họ gì?'],['My last name is Baker. B, A, K, E, R.','Baker','Người này họ gì?'],['My last name is Phillips. P, H, I, double L, I, P, S.','Phillips','Người này họ gì?'],['My last name is Hughes. H, U, G, H, E, S.','Hughes','Người này họ gì?'],
 ['My last name is Wright. W, R, I, G, H, T.','Wright','Người này họ gì?'],['My last name is Taylor. T, A, Y, L, O, R.','Taylor','Người này họ gì?'],['My last name is Quinn. Q, U, I, double N.','Quinn','Người này họ gì?'],['My last name is Lee. L, double E.','Lee','Người này họ gì?'],
 ['My name is Zoe. Z, O, E.','Zoe','Cô ấy tên gì?'],['My name is Vicky. V, I, C, K, Y.','Vicky','Cô ấy tên gì?'],['My name is Jane. J, A, N, E.','Jane','Cô ấy tên gì?'],['My name is Grace. G, R, A, C, E.','Grace','Cô ấy tên gì?'],
 ['My name is Emma. E, double M, A.','Emma','Cô ấy tên gì?'],['My name is Jeffrey. J, E, double F, R, E, Y.','Jeffrey','Anh ấy tên gì?'],['I live on Abbey Road. A, double B, E, Y.','Abbey','Đường tên gì?'],['The hotel is called Ivy House. I, V, Y.','Ivy','Khách sạn tên gì?'],
];
// khung câu của từng tháng: [câu gốc, [cách thay, cách thay], thay bằng điều gì của bạn]
const SWAP = {
 daily:[['I usually {get up at six}.',['read before bed','have lunch at noon'],'việc bạn thường làm'],['The first thing I do is {drink some water}.',['check my phone','make my bed'],'việc đầu tiên bạn làm buổi sáng'],['It takes me about {twenty minutes to get to work}.',['an hour to cook dinner','ten minutes to get ready'],'việc gì, mất bao lâu'],["I'm not {a morning person}.",['a good cook','very tall'],'điều không đúng về bạn'],['I try to {go to bed before eleven}.',['drink less coffee','walk every day'],'điều bạn đang cố làm']],
 hobby:[['In my free time, I like {listening to music}.',['watching films','cooking for friends'],'việc bạn thích làm lúc rảnh'],["I'm really into {coffee}.",['old movies','football'],'thứ bạn đang mê'],['I started {running} recently.',['learning English','cooking'],'việc bạn mới bắt đầu'],['It helps me {relax}.',['sleep better','forget about work'],'nó giúp bạn điều gì'],['Do you want to {come with me}?',['watch a film tonight','have dinner with us'],'rủ ai làm gì']],
 family:[['There are {four people in my family}.',['two bedrooms in my house','many cafes on my street'],'có bao nhiêu thứ gì, ở đâu'],["I'm close to {my mom}.",['my older sister','my best friend'],'người bạn thân'],['He always makes me {laugh}.',['feel better','angry'],'ai đó làm bạn thấy thế nào'],["I'm like {my dad}.",['my grandmother','my brother'],'người bạn giống'],["She's easy to {talk to}.",['work with','live with'],'cô ấy dễ làm gì cùng']],
 food:[['Could I have {an iced coffee}, please?',['a glass of water','the menu'],'món bạn muốn gọi'],["It's a little {spicy}.",['sweet','salty'],'vị của món ăn'],['You have to try {this}.',['the fish soup','these spring rolls'],'món bạn muốn mời'],["It's made with {rice and meat}.",['eggs and milk','fish and vegetables'],'món đó làm từ gì'],['I usually eat {at home}.',['with my family','very late'],'bạn ăn ở đâu, với ai, lúc nào']],
 work:[['I work in {sales}.',['a small office','a hospital'],'nơi bạn làm'],["I'm working on {a new project}.",['a report','my English'],'việc bạn đang làm'],['Could you {help me for a minute}?',['open the window','send me the file'],'nhờ ai làm gì'],["I'll {send it to you later}.",['call you tonight','finish it tomorrow'],'điều bạn sẽ làm'],['What I like most is {the people here}.',['the free time','helping customers'],'điều bạn thích nhất']],
 shop:[['Do you have {a bigger size}?',['this in black','anything cheaper'],'hỏi cửa hàng có gì'],["It's too {expensive} for me.",['small','bright'],'nó thế nào với bạn'],['Can I {pay by card}?',['try this on','get a bag'],'xin phép làm gì'],["I'm trying to {save money}.",['spend less','buy a present'],'điều bạn đang cố làm'],["I'll take {this one}.",['two of these','the blue one'],'cái bạn chọn']],
 travel:[['Excuse me, where is {the train station}?',['the nearest bank','the toilet'],'nơi bạn cần tìm'],['How long does it take {on foot}?',['by bus','to get to the airport'],'đi bằng gì, tới đâu'],["I'd love to go to {Japan} someday.",['Korea','the mountains'],'nơi bạn muốn đến'],['We stayed there for {three days}.',['a week','one night'],'ở bao lâu'],['The {weather} was beautiful.',['beach','old town'],'cái gì đẹp']],
 health:[['I feel a little {tired}.',['nervous','better today'],'bạn thấy thế nào'],['I have {a headache}.',['a cold','a sore throat'],'bạn bị gì'],['You should {get some rest}.',['see a doctor','drink more water'],'lời khuyên của bạn'],["I've been {a bit stressed} lately.",['very busy','so happy'],'dạo này bạn thế nào'],["Don't worry about {it}.",['the money','tomorrow'],'chuyện không cần lo']],
 story:[['When I was a child, I {lived in the countryside}.',['was afraid of dogs','loved drawing'],'hồi nhỏ bạn thế nào'],['I was {walking home}.',['waiting for the bus','cooking dinner'],'lúc đó bạn đang làm gì'],['Suddenly, {it started to rain}.',['the lights went out','my phone rang'],'chuyện gì bất ngờ xảy ra'],["I couldn't {believe it}.",['find my keys','stop laughing'],'lúc đó bạn không thể làm gì'],['I learned {a lesson}.',['to be patient','a lot from it'],'bạn học được gì']],
 media:[["It's about {a family}.",['two best friends','a man and his dog'],'phim nói về ai, về gì'],['I found it a bit {boring}.',['sad','too long'],'bạn thấy nó thế nào'],['I watch {YouTube} every day.',['the news','short videos'],'thứ bạn xem mỗi ngày'],['I spend too much time {on my phone}.',['at work','playing games'],'bạn tốn thời gian vào đâu'],['{The ending} surprised me.',['The price','His answer'],'điều làm bạn bất ngờ']],
 plans:[["I'm going to {visit my parents this weekend}.",['meet my friend','buy a new bike'],'điều bạn định làm'],["If I have time, I'll {go}.",['cook dinner','join you'],'có thời gian thì bạn làm gì'],['I hope to {speak English more confidently}.',['find a better job','travel more'],'điều bạn hy vọng'],['My goal is to {practice every day}.',['run five kilometers','read ten books'],'mục tiêu của bạn'],["I'm looking forward to {it}.",['the holiday','seeing you'],'điều bạn mong chờ']],
 opinion:[["In my opinion, {that's true}.",['coffee is better than tea','cities are too noisy'],'ý kiến của bạn'],["I'm not so sure about {that}.",['the price','this plan'],'điều bạn chưa chắc'],["I've learned {a lot} this year.",['to cook','many new words'],'năm nay bạn học được gì'],["I'm proud of {myself}.",['my daughter','my work'],'người hay điều bạn tự hào'],['What I mean is, {it takes time}.',['we need more help','money is not everything'],'ý bạn thật sự muốn nói']],
};
// cụm từ hay đi với nhau, sáu cụm mỗi tháng: [cụm, nghĩa, câu có cụm đó]
const COLLO = {
 daily:[['take a shower','tắm vòi sen','I take a shower before breakfast.','Tôi tắm trước khi ăn sáng.'],['make the bed','dọn giường','I make the bed every morning.','Sáng nào tôi cũng dọn giường.'],['catch the bus','bắt kịp xe buýt','I have to run to catch the bus.','Tôi phải chạy để kịp xe buýt.'],['do the dishes','rửa bát','I do the dishes after dinner.','Tôi rửa bát sau bữa tối.'],['stay up late','thức khuya','I stay up late on weekends.','Cuối tuần tôi hay thức khuya.'],['get some sleep','ngủ một giấc','You should get some sleep.','Bạn nên ngủ một giấc đi.']],
 hobby:[['take photos','chụp ảnh','I like to take photos of food.','Tôi thích chụp ảnh đồ ăn.'],['go for a walk','đi dạo',"Let's go for a walk.",'Mình đi dạo đi.'],['play the guitar','chơi đàn ghi-ta','I want to play the guitar.','Tôi muốn chơi đàn ghi-ta.'],['have a good time','có khoảng thời gian vui vẻ','Did you have a good time?','Bạn chơi vui không?'],['take a break','nghỉ một lát',"Let's take a break.",'Mình nghỉ một lát đi.'],['join a club','tham gia câu lạc bộ','I want to join a club near my house.','Tôi muốn tham gia một câu lạc bộ gần nhà.']],
 family:[['get married','kết hôn','They want to get married next year.','Họ muốn kết hôn vào năm sau.'],['grow up','lớn lên','Where did you grow up?','Bạn lớn lên ở đâu?'],['keep a promise','giữ lời hứa','You have to keep a promise.','Bạn phải giữ lời hứa chứ.'],['make friends','kết bạn',"It's easy to make friends here.",'Ở đây kết bạn dễ lắm.'],['take care of','chăm sóc','I take care of my grandmother.','Tôi chăm sóc bà tôi.'],['get along with','hợp với ai','Do you get along with your brother?','Bạn có hợp với anh trai mình không?']],
 food:[['make a reservation','đặt bàn',"I'd like to make a reservation for two.",'Tôi muốn đặt bàn cho hai người.'],['a light meal','bữa ăn nhẹ','I just want a light meal.','Tôi chỉ muốn ăn nhẹ thôi.'],['strong coffee','cà phê đậm','I like strong coffee.','Tôi thích cà phê đậm.'],['fast food','đồ ăn nhanh','I try not to eat fast food.','Tôi cố không ăn đồ ăn nhanh.'],['set the table','dọn bàn ăn','Can you set the table?','Bạn dọn bàn ăn giúp nhé?'],['split the bill','chia tiền hoá đơn','Shall we split the bill?','Mình chia hoá đơn nhé?']],
 work:[['make a decision','ra quyết định','We need to make a decision today.','Hôm nay chúng ta cần ra quyết định.'],['meet a deadline','kịp hạn chót','I worked late to meet a deadline.','Tôi làm muộn để kịp hạn chót.'],['take notes','ghi chép','I always take notes in meetings.','Tôi luôn ghi chép trong các cuộc họp.'],['make a mistake','mắc lỗi','Anyone can make a mistake.','Ai cũng có thể mắc lỗi.'],['do a good job','làm việc tốt','You always do a good job.','Bạn lúc nào cũng làm tốt.'],['take a day off','nghỉ làm một ngày',"I'd like to take a day off.",'Tôi muốn xin nghỉ một ngày.']],
 shop:[['spend money on','tiêu tiền vào','I spend money on books.','Tôi tiêu tiền vào sách.'],['on sale','đang giảm giá','These shoes are on sale.','Đôi giày này đang giảm giá.'],['get a refund','được hoàn tiền','Can I get a refund?','Tôi có được hoàn tiền không?'],['in cash','bằng tiền mặt','Can I pay in cash?','Tôi trả tiền mặt được không?'],['a good deal','món hời',"That's a good deal.",'Món đó hời đấy.'],['try it on','mặc thử','Can I try it on?','Tôi mặc thử được không?']],
 travel:[['book a flight','đặt vé máy bay','I need to book a flight.','Tôi cần đặt vé máy bay.'],['miss the train','lỡ tàu',"Hurry, or we'll miss the train.",'Nhanh lên, không là lỡ tàu đấy.'],['heavy traffic','đường đông, kẹt xe','We were late because of heavy traffic.','Chúng tôi đến muộn vì kẹt xe.'],['take a taxi','đi taxi',"Let's take a taxi.",'Mình đi taxi đi.'],['check in','nhận phòng','What time can we check in?','Mấy giờ thì nhận phòng được?'],['get lost','bị lạc',"It's easy to get lost here.",'Ở đây dễ bị lạc lắm.']],
 health:[['catch a cold','bị cảm',"Wear a coat, or you'll catch a cold.",'Mặc áo khoác vào, không là bị cảm đấy.'],['lose weight','giảm cân',"I'm trying to lose weight.",'Tôi đang cố giảm cân.'],['take medicine','uống thuốc','I have to take medicine twice a day.','Tôi phải uống thuốc ngày hai lần.'],['feel better','thấy khá hơn','I hope you feel better soon.','Mong bạn sớm khoẻ lại.'],['get enough sleep','ngủ đủ',"I don't get enough sleep.",'Tôi ngủ không đủ.'],['a healthy diet','chế độ ăn lành mạnh','She has a healthy diet.','Cô ấy có chế độ ăn lành mạnh.']],
 story:[['tell the truth','nói thật','Please tell the truth.','Làm ơn nói thật đi.'],['heavy rain','mưa to','We got home in heavy rain.','Chúng tôi về nhà trong mưa to.'],['fall asleep','ngủ thiếp đi','I always fall asleep on the bus.','Đi xe buýt là tôi ngủ thiếp đi.'],['by accident','vô tình','I found this place by accident.','Tôi vô tình tìm ra chỗ này.'],['change my mind','đổi ý','Nothing will change my mind.','Không gì làm tôi đổi ý được.'],['a happy ending','cái kết có hậu','The story has a happy ending.','Câu chuyện có cái kết có hậu.']],
 media:[['go online','lên mạng','I go online every evening.','Tối nào tôi cũng lên mạng.'],['take a look','xem thử','Can I take a look?','Cho tôi xem thử được không?'],['turn it down','vặn nhỏ lại','Can you turn it down, please?','Bạn vặn nhỏ lại được không?'],['a funny scene','cảnh buồn cười',"There's a funny scene in the kitchen.",'Có một cảnh buồn cười trong bếp.'],['the main character','nhân vật chính','I like the main character.','Tôi thích nhân vật chính.'],['waste time','phí thời gian',"Don't waste time on that show.",'Đừng phí thời gian vào chương trình đó.']],
 plans:[['make plans','lên kế hoạch',"Let's make plans for the weekend.",'Mình lên kế hoạch cho cuối tuần đi.'],['save up for','để dành tiền mua','I want to save up for a car.','Tôi muốn để dành tiền mua ô tô.'],['take a chance','liều thử một lần','Sometimes you have to take a chance.','Đôi khi bạn phải liều thử một lần.'],['do my best','cố hết sức',"I'll do my best.",'Tôi sẽ cố hết sức.'],['in the future','trong tương lai','What do you want to do in the future?','Sau này bạn muốn làm gì?'],['make progress','tiến bộ','I want to make progress this year.','Năm nay tôi muốn tiến bộ.']],
 opinion:[['make sense','hợp lý',"That doesn't make sense.",'Điều đó không hợp lý.'],['to be honest','nói thật là',"To be honest, I don't like it.",'Nói thật là tôi không thích nó.'],['a good point','ý hay',"That's a good point.",'Ý đó hay đấy.'],['have no idea','không biết gì','I have no idea.','Tôi không biết gì cả.'],['pay attention to','chú ý tới','We should pay attention to the details.','Chúng ta nên chú ý tới các chi tiết.'],['on the other hand','mặt khác',"On the other hand, it's cheaper.",'Mặt khác, cái đó rẻ hơn.']],
};
const slot = (t,x)=>t.replace(/\{([^}]*)\}/,x===undefined?'$1':()=>x); // bỏ dấu ngoặc, hoặc thay chữ khác vào chỗ đó

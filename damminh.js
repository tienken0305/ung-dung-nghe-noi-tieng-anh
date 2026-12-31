// Nghe cho thấm (Comprehensible Input) và Đắm mình (Immersion), phần chữ. Trang vẽ ở damxem.js, xem video theo kiểu này thì dùng phòng nghe chung ở rooms1.js với mode 'tham'.
// Ý của cách học: nghe thật nhiều thứ mình hiểu được tám, chín phần thì tai và đầu tự quen dần, không phải học thuộc; và đổi những việc quen trong ngày sang tiếng Anh để ngày nào cũng gặp nó.

// mốc giờ nghe: [giờ, tên cây lúc đó, thường thấy gì]. Con số ước chừng để có cái mà ngóng, mỗi người một khác.
const THAMMOC = [
 [0,'Hạt vừa gieo','Mới bắt đầu. Nghe gì cũng thấy nhanh, chuyện đó ai cũng vậy.'],
 [5,'Mầm hai lá','Tai bớt sợ. Nghe ra câu chào, con số, tên người.'],
 [20,'Cây con','Từ quen nằm giữa câu dài vẫn nhận ra.'],
 [50,'Cây nhỏ có tán','Video nói chậm thì nắm được ý chính mà không cần chữ.'],
 [100,'Cây đủ bóng mát','Chuyện đời thường nói vừa phải thì theo kịp phần lớn.'],
 [200,'Cây ra hoa','Nghe là hiện ra hình, không còn dịch từng chữ trong đầu.'],
 [400,'Cây có chim về','Vlog, hoạt hình, phỏng vấn nghe thấy dễ chịu.'],
 [700,'Cây đậu quả','Có câu tự bật ra trước khi bạn kịp nghĩ.'],
 [1000,'Cây có xích đu','Nghe tiếng Anh như nghe radio ở nhà.']];
const THAMLUAT = [
 ['Hiểu ý là được','Nhìn hình mà đoán. Sót vài chữ không sao, đừng dừng lại tra.'],
 ['Đừng dịch trong đầu','Nghe apple thì thấy quả táo luôn, khỏi đi vòng qua tiếng Việt.'],
 ['Hiểu tám, chín phần','Dưới một nửa là khó quá, đổi video khác. Nghe thứ không hiểu thì chỉ là tiếng ồn.'],
 ['Phải thấy thích','Chán thì bỏ ngang, không ai chấm điểm. Thích thì mới nghe được lâu.'],
 ['Nghe lại cũng tốt','Video mình mê mà nghe lần hai thì lúc nào cũng hiểu thêm.']];
// ba tầm nghe để chọn: [bậc, tên, tự thấy mình thế nào]
const THAMTAM = [[1,'Chậm rãi','Tôi nghe được câu ngắn, người ta nói chậm.'],[2,'Vừa vừa','Tôi theo được chuyện thường ngày nếu người ta nói rõ.'],[3,'Như ngoài đời','Tôi muốn nghe người ta nói thật nhanh, thật tự nhiên.']];

// việc đắm mình mỗi ngày: mỗi buổi rút một việc theo ngày. [việc, cách làm, câu mẫu, nghĩa, đường dẫn trong app]
const DMVIEC = [
 ['Sáng',[
  ['Nói to ba việc sẽ làm hôm nay','Vừa đánh răng vừa nói cũng được. Bắt đầu bằng: Today I will…','Today I will finish my report, call my mom and go for a run.','Hôm nay tôi sẽ làm xong báo cáo, gọi cho mẹ và đi chạy bộ.',''],
  ['Nghe một bài hát lúc thay đồ','Nghe hết bài, không nhìn chữ. Nghe ra chữ nào thì hát theo chữ đó.','','','#am-nhac'],
  ['Xem thời tiết bằng tiếng Anh','Mở ứng dụng thời tiết, đọc to nhiệt độ và trời ra sao.',"It's twenty-eight degrees and sunny.",'Trời 28 độ và nắng.',''],
  ['Gọi tên mọi thứ trên bàn ăn sáng','Nhìn vào cái gì, gọi tên cái đó.','Bread, two eggs, a glass of milk and a spoon.','Bánh mì, hai quả trứng, một ly sữa và một cái thìa.',''],
  ['Nghe trên đường đi','Bật một video vừa tầm rồi cất điện thoại, chỉ nghe tiếng.','','','#tham'],
  ['Chào mình trong gương','Mỉm cười, nói một câu tử tế với chính mình.',"Good morning! It's going to be a good day.",'Chào buổi sáng! Hôm nay sẽ là một ngày tốt lành.','']]],
 ['Trưa',[
  ['Gọi món trong đầu','Vẫn gọi tiếng Việt với cô bán hàng, nhưng nói thầm lại bằng tiếng Anh.','Could I get the chicken rice and an iced tea, please?','Cho tôi cơm gà và một ly trà đá nhé.',''],
  ['Kể lại buổi sáng trong ba câu','Dùng First, Then, After that.','First I had a meeting. Then I answered some emails. After that I had lunch.','Đầu tiên tôi họp. Rồi tôi trả lời mấy lá thư. Sau đó tôi ăn trưa.',''],
  ['Nghe năm phút lúc nghỉ','Một video ngắn là vừa.','','','#tham'],
  ['Đọc chữ Anh quanh mình','Biển hiệu, áo thun, vỏ hộp sữa. Thấy chữ nào đọc thành tiếng chữ đó.','','',''],
  ['Nhắn một tin bằng tiếng Anh','Nhắn cho bạn học cùng, hay kể cho AI nghe trưa nay ăn gì.','I had noodles for lunch and they were so good.','Trưa nay tôi ăn mì, ngon lắm.','#tro-chuyen']]],
 ['Chiều',[
  ['Tả một người trên đường','Áo gì, đang làm gì, trông thế nào. Nói thầm thôi.',"She's wearing a yellow raincoat and carrying a big bag.",'Cô ấy mặc áo mưa vàng và xách một cái túi to.',''],
  ['Đếm bằng tiếng Anh','Bậc thang, xe màu đỏ, tiền lẻ trong ví.','Twenty-one, twenty-two, twenty-three.','Hai mốt, hai hai, hai ba.',''],
  ['Đáp nhanh năm câu','Nghe hỏi xong là đáp ngay, chưa kịp nghĩ mới đúng bài.','','','#phan-xa-nay'],
  ['Tìm một thứ bằng tiếng Anh','Đang định tìm gì trên mạng thì gõ bằng tiếng Anh, xem hình là hiểu.','How to fold a shirt in two seconds.','Cách gấp áo trong hai giây.',''],
  ['Nói theo một đoạn','Một đoạn ngắn thôi, bắt chước cả giọng lẫn nét mặt.','','','#shadowing']]],
 ['Tối',[
  ['Xem một cảnh phim với chữ Anh','Cảnh hai, ba phút là đủ. Cười được chỗ nào thì hay chỗ đó.','','','#phim-anh'],
  ['Viết ba câu nhật ký','Một chuyện vui, một chuyện mệt, một điều biết ơn.','I was tired today, but I laughed a lot with my team.','Hôm nay tôi mệt, nhưng tôi đã cười rất nhiều với cả nhóm.',''],
  ['Vừa dọn vừa nói','Làm gì nói nấy, đừng dừng.',"I'm washing the dishes. Now I'm drying them.",'Tôi đang rửa chén. Giờ tôi lau khô chúng.',''],
  ['Nói chuyện năm phút','Kể ngày hôm nay cho AI nghe, để nó hỏi lại.','','','#tro-chuyen'],
  ['Nghe một chuyện trước khi ngủ','Nhắm mắt lại, hiểu tới đâu hay tới đó.','','','#tham'],
  ['Nghĩ bằng tiếng Anh tới khi ngủ','Câu ngắn thôi, sai cũng không ai nghe thấy.','It was a long day. I did my best. Tomorrow is a new day.','Một ngày dài. Tôi đã cố hết sức. Mai là ngày mới.','']]]];

// đổi một lần, lợi cả năm: [việc, cách làm, câu mẫu, nghĩa]
const DMNHA = [
 ['Đổi điện thoại sang tiếng Anh','iPhone: Cài đặt, Cài đặt chung, Ngôn ngữ và Vùng, thêm English rồi kéo lên đầu. Bạn thuộc chỗ từng nút rồi nên không lạc đâu.'],
 ['Phim nào xem rồi thì đổi sang chữ Anh','Biết trước chuyện rồi nên nhìn chữ Anh vẫn theo kịp.'],
 ['Theo dõi ba kênh nói về điều bạn mê','Bóng đá, nấu ăn, xe cộ, gì cũng được, miễn là họ nói tiếng Anh.'],
 ['Dán giấy nhớ lên đồ trong nhà','Có sẵn 48 chữ ở ngay phía trên, chép ra rồi dán.'],
 ['Đặt tên báo thức bằng tiếng Anh','Mở mắt ra là gặp một câu.',"Wake up! It's a brand new day.",'Dậy thôi! Một ngày mới tinh.'],
 ['Nói tiếng Anh với Siri','Cài đặt, Siri, Ngôn ngữ, chọn English. Siri nghe ra là bạn nói đủ rõ.',"What's the weather like tomorrow?",'Ngày mai thời tiết thế nào?'],
 ['Viết danh sách đi chợ bằng tiếng Anh','Món nào không biết thì tra một lần, lần sau nhớ luôn.','Eggs, rice, fish sauce, two lemons and some garlic.','Trứng, gạo, nước mắm, hai quả chanh và ít tỏi.'],
 ['Làm một danh sách mười bài hát','Nghe đi nghe lại mười bài ấy tới khi hát theo được.'],
 ['Rủ một người bạn','Mỗi tối nhắn nhau một câu tiếng Anh, sai cũng kệ.',"Hey, how was your day? Tell me one good thing.",'Này, hôm nay thế nào? Kể tôi nghe một chuyện vui đi.'],
 ['Chọn một giờ chỉ có tiếng Anh','Cùng một giờ mỗi ngày: lúc rửa chén, lúc chạy bộ, lúc lên giường.']];

// nói một mình theo việc đang làm: [mã, tên, tên tiếng Anh, ảnh, các câu]
const DMNOI = [
 {id:'day',n:'Lúc thức dậy',en:'Waking up',anh:'bed',cau:[["I don't want to get up yet.",'Tôi chưa muốn dậy.'],['Okay, five more minutes.','Thôi, năm phút nữa.'],["I'm brushing my teeth.",'Tôi đang đánh răng.'],['What should I wear today?','Hôm nay mặc gì đây?'],["I'm running a bit late.",'Tôi hơi trễ rồi.'],['Where did I put my keys?','Mình để chìa khoá đâu rồi nhỉ?']]},
 {id:'duong',n:'Trên đường đi',en:'On the way',anh:'bus',cau:[['The traffic is terrible today.','Hôm nay kẹt xe kinh khủng.'],['That guy is driving too fast.','Anh kia chạy nhanh quá.'],["It looks like it's going to rain.",'Trông như sắp mưa.'],['I should have left earlier.','Đáng lẽ tôi phải đi sớm hơn.'],["There's nowhere to park.",'Chẳng có chỗ nào đậu xe.'],["I'm almost there.",'Tôi gần tới rồi.']]},
 {id:'lam',n:'Lúc làm việc, học bài',en:'At my desk',anh:'desk',cau:[['Let me check my messages first.','Để xem tin nhắn trước đã.'],['I have so much to do today.','Hôm nay nhiều việc quá.'],['One thing at a time.','Từng việc một thôi.'],['How do I say this in English?','Câu này nói tiếng Anh thế nào nhỉ?'],['I need a short break.','Tôi cần nghỉ một chút.'],["I'm almost done with this.",'Tôi sắp xong việc này rồi.']]},
 {id:'bep',n:'Lúc nấu ăn',en:'In the kitchen',anh:'kitchen',cau:[["What's in the fridge?",'Tủ lạnh có gì nhỉ?'],["I'm chopping the onions, and my eyes are burning.",'Tôi đang thái hành, cay mắt quá.'],['It needs a little more salt.','Cần thêm chút muối.'],["Careful, it's hot.",'Cẩn thận, nóng đấy.'],['It smells so good.','Thơm quá.'],['Dinner is ready!','Cơm xong rồi!']]},
 {id:'don',n:'Lúc dọn nhà',en:'Cleaning up',anh:'clothes',cau:[['This room is a mess.','Phòng bừa quá.'],["I'll do the dishes first.",'Rửa chén trước đã.'],['Where does this go?','Cái này để ở đâu nhỉ?'],["I don't need this anymore.",'Tôi không cần cái này nữa.'],["I'm folding the clothes.",'Tôi đang gấp quần áo.'],['That looks much better.','Trông đỡ hơn nhiều rồi.']]},
 {id:'ngu',n:'Trước khi ngủ',en:'Before bed',anh:'ve:halong',cau:[["It's been a long day.",'Một ngày dài.'],['What went well today?','Hôm nay chuyện gì suôn sẻ?'],["I'm glad I finished that.",'May mà xong được việc đó.'],['I could have been more patient.','Đáng lẽ tôi nên kiên nhẫn hơn.'],["Tomorrow I'll wake up earlier.",'Mai tôi sẽ dậy sớm hơn.'],['Time to put my phone away.','Tới giờ cất điện thoại rồi.']]}];

// giấy nhớ theo từng phòng: [tên phòng, [[từ, nghĩa]×8]]
const DMDO = [
 ['Bếp',[['fridge','tủ lạnh'],['stove','bếp nấu'],['sink','bồn rửa'],['kettle','ấm đun nước'],['chopping board','cái thớt'],['cupboard','tủ chén'],['chopsticks','đôi đũa'],['oven','lò nướng']]],
 ['Phòng khách',[['couch','ghế dài'],['cushion','gối tựa'],['curtain','rèm cửa'],['remote','cái điều khiển'],['shelf','cái kệ'],['lamp','đèn bàn'],['ceiling fan','quạt trần'],['doormat','thảm chùi chân']]],
 ['Phòng ngủ',[['pillow','cái gối'],['blanket','cái chăn'],['mattress','tấm nệm'],['wardrobe','tủ quần áo'],['drawer','ngăn kéo'],['hanger','móc áo'],['alarm clock','đồng hồ báo thức'],['charger','dây sạc']]],
 ['Phòng tắm',[['mirror','cái gương'],['toothbrush','bàn chải'],['toothpaste','kem đánh răng'],['towel','khăn tắm'],['tap','vòi nước'],['shower','vòi sen'],['soap','xà phòng'],['laundry basket','giỏ đồ giặt']]],
 ['Bàn làm việc',[['keyboard','bàn phím'],['screen','màn hình'],['notebook','cuốn sổ'],['calendar','tờ lịch'],['scissors','cái kéo'],['stapler','cái dập ghim'],['headphones','tai nghe'],['socket','ổ cắm điện']]],
 ['Ra cửa',[['keys','chùm chìa khoá'],['helmet','mũ bảo hiểm'],['umbrella','cái ô'],['raincoat','áo mưa'],['wallet','cái ví'],['doorbell','chuông cửa'],['light switch','công tắc đèn'],['sneakers','giày thể thao']]]];

// thử thách 30 ngày: mỗi ngày một việc nhỏ, lỡ một ngày thì hôm sau làm tiếp. [việc, đường dẫn trong app]
const DM30 = [
 ['Đổi điện thoại sang tiếng Anh, giữ nguyên hết ngày hôm nay.',''],['Nghe 10 phút video vừa tầm, không bật chữ Việt.','#tham'],['Dán 8 tờ giấy nhớ trong bếp.',''],['Nói to 6 câu lúc thức dậy, vừa làm vừa nói.',''],['Nghe một bài hát ba lần trong ngày.','#am-nhac'],['Gọi món trong đầu bằng tiếng Anh ở cả ba bữa.',''],
 ['Xem 20 phút phim cũ với chữ Anh.','#phim-anh'],['Kể cho AI nghe cuối tuần của bạn, 5 phút.','#tro-chuyen'],['Tả căn phòng bạn đang ngồi bằng 8 câu.',''],['Nghe 20 phút trên đường, không nhìn màn hình.','#tham'],['Hỏi Siri ba câu bằng tiếng Anh.',''],['Đọc to một bài ngắn.','#doc-viet'],
 ['Viết 5 câu nhật ký.',''],['Một giờ chỉ có tiếng Anh: nghe, đọc, nghĩ.',''],['Kể một chuyện về Việt Nam bằng tiếng Anh.','#van-hoa-viet'],['Nghe một giọng lạ: Úc, Ấn Độ hay Scotland.','#van-hoa-cac-nuoc'],['Viết danh sách đi chợ bằng tiếng Anh, rồi đi chợ thật.',''],['Nói theo một đoạn phim bạn thích.','#shadowing'],
 ['Nghe 30 phút, chia ba lần cũng được.','#tham'],['Nhắn tin tiếng Anh với một người bạn cả buổi tối.',''],['Đáp liền 20 câu phản xạ.','#phan-xa'],['Xem trọn một buổi phỏng vấn người bạn mê.','#phong-van'],['Chọn một ý, nói vì sao bạn đồng ý, rồi nói ngược lại.',''],['Hát trọn một bài.','#am-nhac'],
 ['Nấu một món theo công thức tiếng Anh.',''],['Đi dạo 15 phút, thấy gì nói nấy.',''],['Nghe 45 phút trong một ngày.','#tham'],['Trò chuyện 10 phút, không dùng một chữ Việt nào.','#tro-chuyen'],['Dạy lại cho ai đó 5 câu bạn thích nhất.',''],['Nửa ngày sống trong tiếng Anh, rồi viết 10 câu về nó.','']];

// mọi câu và từ có nút nghe: gói giọng dam
const dmCau = ()=>[...DMVIEC.flatMap(b=>b[1]),...DMNHA].filter(x=>x[2]).map(x=>[x[2]]).concat(DMNOI.flatMap(k=>k.cau.map(x=>[x[0]])),DMDO.flatMap(p=>p[1].map(([w])=>[w,/[\s-]/.test(w)?'':'word'])));

// video nói về chính hai cách học này. Mỗi dòng cùng khuôn với XVD ở thich.js
const XVDAM = {
 tham:[
  ['0AvgL1xPboI','Stephen Krashen and Language Acquisition','Steve Kaufmann','ca','B1','9:23','Ý của người đặt tên cho cách học này.'],
  ['kmZM9z80r6c','Comprehensible Input: How We Really Learn Languages','Steve Kaufmann','ca','B1','15:39','Vì sao nghe hiểu nhiều thì nói được.'],
  ['31AtaK035JQ','Very Easy English Story for Total Beginners','English Comprehensible Input','us','A1','6:42','Cô giáo vừa vẽ vừa kể, nhìn là hiểu.'],
  ['J_EQDtpYSNM','How to Learn a Language: INPUT','Joseph Everett','us','B2','13:58','Vì sao nhiều cách học không đi tới đâu.'],
  ['E6588DlZW-c','Learning a New Language Is Easy, Actually','easy, actually','qt','B2','8:03','Học tiếng mới dễ hơn ta tưởng.'],
  ['mXqFD2bWHxU','My Method for Learning Languages from Scratch','Steve Kaufmann','ca','B1','10:05','Người biết hai mươi thứ tiếng bắt đầu ra sao.'],
  ['xQH1YWmDe3Q','Want to Speak Better in a New Language?','Steve Kaufmann','ca','B1','10:08','Muốn nói hay hơn thì làm gì trước.'],
  ['SDLlhUv519k','The Absolute Best Way to Learn a Language','Luca Lampariello','qt','B2','14:35','Cách học của một người Ý nói hơn mười thứ tiếng.']],
 dam:[
  ['S3qvRXlL31U','Does Language Immersion Work?','Steve Kaufmann','ca','B1','7:30','Sống trong một thứ tiếng có thật giúp không.'],
  ['l1-z5jJ1uuc','Become Fluent Using the Immersion Method','English by Jay','qt','B1','17:43','Biến ngày thường thành ngày có tiếng Anh.'],
  ['SJOnhWiJArM','How to Think in English',"Rachel's English",'us','B1','10:39','Thôi dịch trong đầu, nghĩ thẳng bằng tiếng Anh.'],
  ['fNmaKxUvvi8','How I Learned English by Watching YouTube',"Veronika's Language Diaries",'qt','B1','12:55','Giỏi tiếng Anh nhờ xem YouTube.'],
  ['QSPLtZhL040','How I Learned English with Movies and TV Shows','Rodica','qt','B1','12:31','Giỏi tiếng Anh nhờ xem phim.'],
  ['l2Z1_wNTmJc','7 Smart Ways to Think in English','English Speaking Success','uk','B1','18:53','Bảy cách tập nghĩ bằng tiếng Anh.'],
  ['ZFu31OzK87Y','How to Actually Use TV to Learn Any Language','Lindie Botes','qt','B2','11:47','Xem tivi sao cho vào đầu.'],
  ['MadpZEBFHIc','Language Learning with YouTube: A Simple Tip','Matt vs Japan','us','B2','5:46','Một mẹo nhỏ để YouTube toàn tiếng Anh.'],
  ['o7w34qAxnGk','Active vs. Passive Immersion','Matt vs Japan','us','B2','4:42','Nghe chăm chú và nghe lướt, chia thế nào.'],
  ['SSWabajK1Sc','How to Immerse: Listening','Matt vs Japan','us','B2','13:50','Nghe cả ngày thì nghe thế nào.'],
  ['ofp_EMDu2GU','If You Want to Be Fluent, Dream in English','English by Jay','qt','B1','11:40','Để tiếng Anh vào cả giấc mơ.']]};
const dmCua = yt=>Object.keys(XVDAM).find(k=>XVDAM[k].some(x=>x[0]===yt)); // video này thuộc trang nào: tham hay dam

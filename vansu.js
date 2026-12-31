// Văn hoá đi sâu, phần chữ: chuyện của tiếng Anh từ đầu tới giờ, Anh Anh khác Anh Mỹ chỗ nào, tiếng Anh ở mười hai nơi khác. Trang vẽ ở vsxem.js, cảnh vẽ ở canhve.js, video ở XVSU cuối file.
// Ba trang này cũng có con dấu trong hộ chiếu như năm nước. ai: lời mở đầu khi trò chuyện, giống vanhoa.js.
const VHSAU = [
{id:'goc',n:'Gốc',ten:'Chuyện của tiếng Anh',en:'the history of the English language',ve:'viking',mau:'#1d5878',mot:'Vì sao có chữ câm? Vì sao con bò là cow mà thịt bò là beef? Mười chặng, đọc xong thấy tiếng Anh có lý hẳn.',
 ai:['Did you know the word window comes from the Vikings? What English word do you like the most?','Bạn có biết từ window là của người Viking không? Bạn thích từ tiếng Anh nào nhất?','I like the word window. It means the eye of the wind.','Tôi thích từ window. Nó nghĩa là con mắt của gió.','Why is English spelling so strange?','Sao chính tả tiếng Anh kỳ vậy?']},
{id:'anh-my',n:'Anh, Mỹ',ten:'Anh Anh và Anh Mỹ',en:'the differences between British and American English',ve:'',mau:'#8a2347',mot:'Cùng một thứ mà hai cái tên, cùng một chữ mà hai cách đọc. Nghe hai giọng cạnh nhau là thấy ngay.',
 ai:['Do you prefer British or American English? Tell me why!','Bạn thích tiếng Anh kiểu Anh hay kiểu Mỹ? Vì sao?','I like the American accent because I watch a lot of movies.','Tôi thích giọng Mỹ vì tôi xem nhiều phim.','I think the British accent sounds polite.','Tôi thấy giọng Anh nghe lịch sự.']},
{id:'cac-nuoc',n:'Khắp nơi',ten:'Tiếng Anh khắp thế giới',en:'the many kinds of English spoken around the world',ve:'diacau',mau:'#1b4fa0',mot:'Scotland, Ireland, Singapore, Ấn Độ, Jamaica… Mỗi nơi một giọng, một câu chào, vài chữ không đâu có.',
 ai:['English sounds different in every country. Which accent is the hardest for you?','Mỗi nước nói tiếng Anh một kiểu. Giọng nào khó nghe nhất với bạn?','The Scottish accent is hard for me, but I like it.','Giọng Scotland khó với tôi, nhưng tôi thích.','I want to visit Singapore and order food in English.','Tôi muốn đi Singapore và gọi món bằng tiếng Anh.']}];

// ---- 1. Chuyện của tiếng Anh. ke lời kể, tu từ để lại [từ, nghĩa, chuyện ngắn nếu có], nay vì vậy hôm nay, cau câu để nói [câu, nghĩa] ----
const SUANH = [
{id:'celt',mau:'#4a3a80',nam:'Trước 449',n:'Khi chưa có tiếng Anh',canh:'dada',
 ke:['Hai nghìn năm trước, người trên đảo Anh nói tiếng Celt, họ hàng của tiếng xứ Wales bây giờ. Rồi quân La Mã tới, ở lại gần bốn trăm năm, làm đường, xây thành.','Người Celt để lại tên sông, tên núi. Avon nghĩa là dòng sông, nên River Avon thật ra là sông Sông. Người La Mã để lại đường lát đá, tường thành, rượu vang, và cả tên gọi của chúng.'],
 tu:[['street','đường phố','gốc là strata, đường lát đá của lính La Mã'],['wall','bức tường','từ chữ vallum, luỹ đất quanh trại lính'],['wine','rượu vang','từ chữ vinum'],['mile','dặm','từ mille, một nghìn bước chân'],['cheese','phô mai','từ chữ caseus']],
 nay:'Thấy tên thành phố có đuôi chester như Manchester, Winchester thì biết chỗ đó từng có trại lính La Mã.',
 cau:[['This street is almost two thousand years old.','Con đường này đã gần hai nghìn năm tuổi.']]},
{id:'saxon',mau:'#1c4f6e',nam:'449',n:'Những người từ bên kia biển',canh:'nhago',
 ke:['Quân La Mã rút đi, người Angle, người Saxon và người Jute từ Đức và Đan Mạch bây giờ chèo thuyền sang. Đất của người Angle thành England, tiếng của họ thành English.','Lời ăn tiếng nói trong nhà ngày nay gần như còn nguyên từ họ. Những chữ ngắn nhất, thân nhất, dùng nhiều nhất trong tiếng Anh hầu hết là chữ của những người chèo thuyền ấy.'],
 tu:[['mother','mẹ'],['water','nước'],['house','nhà'],['bread','bánh mì'],['sleep','ngủ'],['love','yêu'],['friend','bạn'],['Wednesday','thứ Tư','ngày của thần Woden, nên mới có chữ d không ai đọc']],
 nay:'Muốn nói tự nhiên thì dùng chữ ngắn. Get up nghe thân hơn arise, need nghe thân hơn require.',
 cau:[['My mother makes bread at home.','Mẹ tôi tự làm bánh mì ở nhà.'],['Thursday is the day of Thor, the god of thunder.','Thứ Năm là ngày của Thor, thần sấm.']]},
{id:'viking',mau:'#1d5878',nam:'793',n:'Người Viking lên bờ',canh:'viking',
 ke:['Đầu tiên họ tới để cướp, sau đó họ ở lại, lấy vợ, làm ruộng, thành hàng xóm. Tiếng của hai bên na ná nhau nên người ta trộn vào mà nói.','Chữ Viking len vào tới tận gốc: cả they, them, their cũng là của họ. Muốn hiểu nhau cho nhanh, người ta bỏ bớt đuôi chữ rắc rối. Nhiều nhà nghiên cứu cho rằng nhờ vậy mà ngữ pháp tiếng Anh nhẹ đi.'],
 tu:[['window','cửa sổ','ghép từ gió và mắt: con mắt của gió'],['sky','bầu trời'],['egg','quả trứng'],['knife','con dao'],['husband','chồng','nghĩa đầu tiên là người giữ nhà'],['happy','vui'],['ugly','xấu xí'],['they','họ']],
 nay:'Chữ mở đầu bằng sk thường là của Viking: sky, skin, skill, skirt. Skirt và shirt vốn là một chữ, mỗi bên đọc một kiểu.',
 cau:[['Open the window and look at the sky.','Mở cửa sổ ra mà nhìn trời.'],['They gave me an egg and a knife.','Họ đưa tôi một quả trứng và một con dao.']]},
{id:'norman',mau:'#2a6496',nam:'1066',n:'Ba trăm năm vua nói tiếng Pháp',canh:'laudai',
 ke:['Năm 1066, William xứ Normandy vượt biển, thắng trận Hastings và lên ngôi. Suốt khoảng ba trăm năm sau, vua quan nói tiếng Pháp, dân làng nói tiếng Anh.','Người nuôi con vật gọi nó bằng tiếng Anh, người ngồi ăn gọi món thịt bằng tiếng Pháp. Vậy nên ngoài đồng là cow, lên bàn thành beef. Khoảng mười nghìn chữ Pháp ở lại với tiếng Anh từ đó.'],
 tu:[['beef','thịt bò','con vật là cow'],['pork','thịt heo','con vật là pig'],['mutton','thịt cừu','con vật là sheep'],['dinner','bữa tối'],['colour','màu sắc'],['beauty','vẻ đẹp'],['justice','công lý'],['government','chính phủ']],
 nay:'Nhiều ý có tới hai chữ: chữ ngắn để nói với bạn, chữ dài để viết cho sếp. Buy và purchase, start và commence, help và assist.',
 cau:[['The cow is in the field, and the beef is on the table.','Con bò ở ngoài đồng, còn thịt bò ở trên bàn.'],['Can you help me? is friendlier than Could you assist me?','Can you help me nghe thân hơn Could you assist me.']]},
{id:'in',mau:'#7a4524',nam:'1476',n:'Máy in và những chữ câm',canh:'mayin',
 ke:['Năm 1476, William Caxton mang chiếc máy in đầu tiên về nước Anh. Ông kể có người đi mua egges, bà chủ nhà lắc đầu nói tôi không biết tiếng Pháp. Bà ấy chỉ quen gọi trứng là eyren.','In sách thì phải chọn một cách viết, và cách viết đứng yên từ đó. Nhưng miệng người ta thì không đứng yên: suốt mấy trăm năm sau, nguyên âm đổi gần hết. Ngày xưa knight đọc đủ cả k lẫn gh, name đọc gần như na-mơ.'],
 tu:[['knight','hiệp sĩ','k và gh đều từng được đọc lên'],['knee','đầu gối'],['write','viết'],['climb','leo trèo','ngày xưa đọc cả chữ b'],['debt','món nợ','chữ b do mấy học giả thêm vào cho giống tiếng Latin'],['island','hòn đảo','chữ s thêm nhầm, chưa bao giờ được đọc']],
 nay:'Chữ câm không phải để làm khó bạn. Đó là ảnh chụp tiếng Anh cách đây hơn năm trăm năm. Cứ tin tai mình, đừng đọc theo chữ.',
 cau:[['The knight hurt his knee on the island.','Chàng hiệp sĩ bị đau đầu gối trên đảo.']]},
{id:'kich',mau:'#8a1a38',nam:'1599',n:'Shakespeare và nhà hát tròn',canh:'nhahat',
 ke:['Năm 1599 nhà hát Globe mở cửa bên sông Thames. Người bán cá đứng xem chung với nhà quý tộc, nên lời kịch phải ai nghe cũng thấm. Nhiều cách nói được ghi lại sớm nhất là trong kịch của Shakespeare, và tới nay người ta vẫn dùng.','Hồi đó tiếng Anh cũng có hai chữ để gọi người nghe: thou cho người thân, you cho người trên. Rồi ai cũng muốn lịch sự, thou mất dần, từ vua tới bạn đều là you.'],
 tu:[['break the ice','phá sự ngại ngùng lúc mới gặp'],['a heart of gold','tấm lòng vàng'],['a wild goose chase','đi tìm thứ không thể tìm được'],['good riddance','đi cho khuất mắt, may quá'],["it's Greek to me",'tôi chịu, không hiểu gì hết'],['lonely','cô đơn']],
 nay:'Bạn khỏi phải lo chọn anh, chị, em, cô, chú. Một chữ you là đủ cho mọi người. Phần lịch sự nằm ở please, could và giọng nói.',
 cau:[['He told a joke to break the ice.','Anh ấy kể một chuyện cười cho đỡ ngại.'],["My grandmother has a heart of gold.",'Bà tôi có tấm lòng vàng.']]},
{id:'my',mau:'#8a5a16',nam:'1607',n:'Lên thuyền sang Mỹ',canh:'thuyenbuom',
 ke:['Năm 1607 người Anh dựng làng Jamestown, năm 1620 thuyền Mayflower cập bờ. Trước mắt họ là con vật lạ, cây lạ, món ăn lạ, nên họ mượn luôn tên của người bản địa.','Người Hà Lan ở New York góp thêm boss và cookie. Còn chữ r cuối từ thì người Mỹ giữ cách đọc cũ của nước Anh, người London bỏ nó đi về sau. Giọng Mỹ có chỗ còn cổ hơn giọng Anh.'],
 tu:[['skunk','con chồn hôi','tên của người bản địa'],['raccoon','con gấu mèo','tên của người bản địa'],['tomato','cà chua','từ Mexico, qua tiếng Tây Ban Nha'],['chocolate','sô cô la','từ Mexico, qua tiếng Tây Ban Nha'],['cookie','bánh quy','gốc Hà Lan'],['boss','sếp','gốc Hà Lan']],
 nay:'Nghe người Mỹ đọc rõ r trong car, water, bird là bạn đang nghe cách nói của người Anh bốn trăm năm trước.',
 cau:[['My boss brought chocolate cookies to work.','Sếp tôi mang bánh quy sô cô la tới chỗ làm.']]},
{id:'tudien',mau:'#1d4578',nam:'1755',n:'Hai người viết từ điển',canh:'tudien',
 ke:['Ở London, Samuel Johnson mất khoảng chín năm để giải nghĩa hơn bốn mươi nghìn từ, có chỗ vừa giải nghĩa vừa đùa. Yến mạch, ông viết, ở Anh cho ngựa ăn, còn ở Scotland thì nuôi cả người.','Bên Mỹ, Noah Webster muốn nước mới có chữ viết riêng, gọn hơn. Quyển từ điển của ông ra năm 1828, khi ông gần bảy mươi tuổi. Colour thành color, centre thành center. Ông còn muốn viết women là wimmen, nhưng không ai theo.'],
 tu:[['dictionary','từ điển'],['spelling','chính tả'],['meaning','nghĩa'],['color','màu sắc','cách viết của Webster'],['center','trung tâm','cách viết của Webster'],['theater','nhà hát','cách viết của Webster']],
 nay:'Viết kiểu Anh hay kiểu Mỹ đều đúng. Chỉ cần một bài viết giữ một kiểu.',
 cau:[['I always check the spelling in a dictionary.','Tôi luôn tra chính tả trong từ điển.']]},
{id:'dikhap',mau:'#a8481f',nam:'Thế kỷ 18 và 19',n:'Chữ của cả thế giới',canh:'bencang',
 ke:['Tàu buôn và quân lính Anh đi khắp nơi, và tiếng Anh nhặt chữ ở mỗi bến cảng: trà từ Phúc Kiến, cà phê từ Ả Rập, dầu gội và áo ngủ từ Ấn Độ. Ở nhiều nước, tiếng Anh tới cùng với chiếm đất và bóc lột, nên với họ đó là một câu chuyện vừa được vừa mất.','Tiếng Việt cũng góp phần: phở và bánh mì đã nằm trong từ điển Oxford.'],
 tu:[['shampoo','dầu gội','tiếng Hindi, nghĩa đầu tiên là xoa bóp'],['pyjamas','đồ ngủ','từ Ấn Độ và Ba Tư, nghĩa là áo cho cái chân'],['jungle','rừng rậm','tiếng Hindi'],['tea','trà','từ chữ tê của người Phúc Kiến'],['coffee','cà phê','từ chữ qahwa của người Ả Rập'],['ketchup','tương cà','nhiều người cho là từ tên một loại nước mắm ở Phúc Kiến'],['pho','phở'],['banh mi','bánh mì']],
 nay:'Bạn đã biết sẵn nhiều chữ hơn bạn nghĩ. Karaoke, tofu, yoga, phở đều là tiếng Anh cả rồi.',
 cau:[['I drink tea in my pyjamas every morning.','Sáng nào tôi cũng mặc đồ ngủ ngồi uống trà.'],['You can find pho in an English dictionary.','Bạn tìm được chữ phở trong từ điển tiếng Anh.']]},
{id:'nay',mau:'#1b4fa0',nam:'Hôm nay',n:'Tiếng Anh là của cả bạn',canh:'diacau',
 ke:['Phim, nhạc, trò chơi, mạng xã hội chở tiếng Anh vào từng chiếc điện thoại. Chữ mới sinh ra mỗi ngày: selfie từ một diễn đàn ở Úc, emoji từ Nhật, google từ tên một công ty.','Khoảng một tỉ rưỡi người nói tiếng Anh. Cứ bốn người thì ba người học nó như bạn: không phải tiếng mẹ đẻ, vẫn nói, vẫn làm việc, vẫn kể chuyện cười.'],
 tu:[['OK','được','từ một trò viết sai cho vui trên báo Boston năm 1839'],['selfie','ảnh tự chụp'],['emoji','hình cảm xúc','tiếng Nhật: hình và chữ'],['google','tìm trên mạng'],['robot','người máy','tiếng Séc, nghĩa là việc nặng nhọc'],['vlog','nhật ký bằng video']],
 nay:'Không ai sở hữu tiếng Anh. Nói rõ, nghe được, hiểu nhau là đủ. Giọng Việt của bạn cũng là một giọng tiếng Anh.',
 cau:[['English belongs to everyone who speaks it.','Tiếng Anh thuộc về tất cả những ai nói nó.'],['I have an accent, and that is fine.','Tôi có giọng riêng, và vậy là ổn.']]}];
// Từ này ở đâu ra: [từ, nghĩa, nơi đúng, hai nơi khác, chuyện]. Đố vui cuối trang và mỗi ngày một từ ở trang Văn hoá
const SUDO = [
['window','cửa sổ','Người Viking','Người Pháp','Người La Mã','Vindauga: con mắt của gió. Nhà ngày xưa chưa có kính, cửa sổ là chỗ gió nhìn vào.'],
['beef','thịt bò','Người Pháp','Người Viking','Người Hà Lan','Từ boeuf. Vua quan nói tiếng Pháp gọi món ăn, người chăn bò vẫn gọi con vật là cow.'],
['shampoo','dầu gội','Ấn Độ','Nhật Bản','Người Pháp','Tiếng Hindi, nghĩa đầu tiên là xoa bóp.'],
['coffee','cà phê','Ả Rập','Ý','Mexico','Qahwa đi qua Thổ Nhĩ Kỳ, qua châu Âu rồi thành coffee.'],
['tea','trà','Phúc Kiến, Trung Quốc','Ấn Độ','Ả Rập','Người Phúc Kiến gọi là tê. Nơi nào mua trà theo đường biển từ họ thì gọi giống vậy.'],
['boss','sếp','Người Hà Lan','Người Đức','Người La Mã','Từ baas, nghĩa là ông chủ. Người Hà Lan ở New York mang sang.'],
['skunk','con chồn hôi','Người bản địa Mỹ','Úc','Người Viking','Người châu Âu chưa thấy con này bao giờ, nên mượn luôn tên.'],
['emoji','hình cảm xúc','Nhật Bản','Mỹ','Hàn Quốc','E là hình, moji là chữ. Giống emotion chỉ là tình cờ.'],
['robot','người máy','Tiếng Séc','Nhật Bản','Tiếng Đức','Từ một vở kịch năm 1920. Robota là việc nặng nhọc.'],
['street','đường phố','Người La Mã','Người Viking','Người Celt','Strata: đường lát đá.'],
['egg','quả trứng','Người Viking','Người Saxon','Người Pháp','Chữ cũ của người Saxon là ey. Chữ của người Viking thắng.'],
['pyjamas','đồ ngủ','Ấn Độ và Ba Tư','Người Pháp','Ý','Pay là chân, jama là áo: áo cho cái chân.'],
['jungle','rừng rậm','Ấn Độ','Châu Phi','Brazil','Tiếng Hindi, ban đầu chỉ vùng đất hoang.'],
['chocolate','sô cô la','Mexico','Thuỵ Sĩ','Pháp','Người Aztec uống nó từ rất lâu, và uống đắng.'],
['husband','chồng','Người Viking','Người Pháp','Người La Mã','Hus là nhà, bondi là người ở: người giữ nhà.'],
['ketchup','tương cà','Phúc Kiến, Trung Quốc','Mỹ','Ý','Nhiều người cho là từ tên một loại nước mắm. Cà chua mãi sau mới vào chai.'],
['kangaroo','con chuột túi','Thổ dân Úc','New Zealand','Indonesia','Người của tàu Cook nghe tên này ở bờ đông nước Úc năm 1770.'],
['karaoke','karaoke','Nhật Bản','Hàn Quốc','Philippines','Kara là trống không, oke là dàn nhạc: dàn nhạc không có người hát.'],
['ski','trượt tuyết','Na Uy','Thuỵ Sĩ','Canada','Nghĩa đầu tiên là thanh gỗ chẻ.'],
['piano','đàn piano','Ý','Đức','Pháp','Rút từ pianoforte: nhỏ và to, vì đàn này đánh nhẹ thì nhỏ, đánh mạnh thì to.'],
['sauna','phòng xông hơi','Phần Lan','Thuỵ Điển','Nga','Một trong rất ít chữ Phần Lan mà cả thế giới dùng.'],
['water','nước','Người Saxon','Người Viking','Người La Mã','Hơn một nghìn năm trước viết là waeter, đọc cũng gần như bây giờ.'],
['alphabet','bảng chữ cái','Hy Lạp','Người La Mã','Ai Cập','Alpha và beta: hai chữ cái đầu của người Hy Lạp.'],
['orange','quả cam','Ấn Độ, qua Ba Tư và Pháp','Hà Lan','Tây Ban Nha','Tên quả có trước, tên màu có sau.'],
['banh mi','bánh mì','Việt Nam','Pháp','Lào','Vào từ điển Oxford năm 2011. Bánh từ Pháp, còn cách ăn và cái tên là của mình.']];

// ---- 2. Anh Anh và Anh Mỹ ----
// AMTU: [nhóm, [[Anh, Mỹ, nghĩa]]]. Bấm vào chữ nào thì nghe đúng giọng nước đó.
const AMTU = [
['Ăn uống',[['chips','French fries','khoai tây chiên'],['crisps','potato chips','khoai tây lát giòn'],['biscuit','cookie','bánh quy'],['sweets','candy','kẹo'],['aubergine','eggplant','cà tím'],['takeaway','takeout','đồ mang về'],['fizzy drink','soda','nước ngọt có ga'],['the bill','the check','hoá đơn ở quán']]],
['Nhà cửa',[['flat','apartment','căn hộ'],['lift','elevator','thang máy'],['tap','faucet','vòi nước'],['rubbish','garbage','rác'],['garden','yard','sân, vườn nhà'],['wardrobe','closet','tủ quần áo'],['torch','flashlight','đèn pin'],['plaster','Band-Aid','băng cá nhân']]],
['Đi lại',[['lorry','truck','xe tải'],['petrol','gas','xăng'],['pavement','sidewalk','vỉa hè'],['the underground','the subway','tàu điện ngầm'],['motorway','freeway','đường cao tốc'],['car park','parking lot','bãi đỗ xe'],['boot','trunk','cốp xe'],['return ticket','round-trip ticket','vé khứ hồi']]],
['Quần áo',[['trousers','pants','quần dài'],['trainers','sneakers','giày thể thao'],['jumper','sweater','áo len'],['handbag','purse','túi xách nữ'],['waistcoat','vest','áo gi lê'],['dressing gown','bathrobe','áo choàng tắm'],['nappy','diaper','tã em bé'],['wellies','rain boots','ủng đi mưa']]],
['Học, làm, chơi',[['holiday','vacation','kỳ nghỉ'],['football','soccer','bóng đá'],['film','movie','phim'],['mobile','cell phone','điện thoại di động'],['queue','line','hàng người đang xếp'],['maths','math','môn toán'],['CV','résumé','hồ sơ xin việc'],['autumn','fall','mùa thu']]]];
// AMAM: năm chỗ khác nhau của hai giọng [ý, Anh, Mỹ, câu nghe thử, nghĩa]
const AMAM = [
['Chữ r cuối từ','Car nghe như ca, r tan mất.','Car nghe rõ r, lưỡi cong lại.','My car is over there by the park.','Xe tôi ở đằng kia, cạnh công viên.'],
['Chữ t ở giữa từ','Water đọc rõ t, có khi nuốt hẳn.','Water nghe như wa-đơ, t thành d nhẹ.','Could I get a bottle of water?','Cho tôi một chai nước được không?'],
['Chữ a trong can’t, dance','A dài và sâu: kaan.','A bẹt, miệng kéo ngang: ke-an.',"I can't dance after class.",'Học xong tôi không nhảy được.'],
['Chữ o trong hot, not','Môi tròn, tiếng ngắn.','Miệng mở to, gần như a.',"It's not a lot of hot coffee.",'Có nhiều cà phê nóng đâu.'],
['Chữ u trong new, Tuesday','Có i lướt nhanh: niu, tiu.','Đọc thẳng: nu, tu.','I bought a new tube on Tuesday.','Thứ Ba tôi mua một cái ống mới.']];
// AMDOC: cùng một chữ mà đọc khác hẳn [chữ, nghĩa, Anh, Mỹ]
const AMDOC = [['tomato','cà chua','tə-MAA-tâu','tə-MÊI-tôu'],['schedule','lịch, thời khoá biểu','SHE-điu-l','SKE-gjul'],['privacy','sự riêng tư','PRI-və-si','PRAI-və-si'],['vase','bình hoa','vaaz','vêis'],['vitamin','vitamin','VI-tə-min','VAI-tə-min'],['mobile','di động','MÂU-bail','MÔU-bəl'],['garage','nhà để xe','GA-raazh','gə-RAAZH'],['advertisement','quảng cáo','əd-VƠ-tis-mənt','ad-vər-TAIZ-mənt'],['zebra','ngựa vằn','ZE-brə','ZII-brə'],['herb','rau thơm','hơơb','ơơrb'],['leisure','lúc rảnh','LE-zhə','LII-zhər'],['ballet','múa ba lê','BA-lêi','ba-LÊI']];
// AMVIET: viết khác [quy tắc, Anh, Mỹ, ghi thêm]
const AMVIET = [['our thành or','colour, favourite, neighbour','color, favorite, neighbor','Webster bỏ chữ u cho gọn.'],['re thành er','centre, theatre, metre','center, theater, meter','Mỹ viết theo cách đọc.'],['ise thành ize','organise, realise','organize, realize','Ở Anh viết ize cũng được, báo chí hay dùng ise.'],['Hai chữ l thành một','travelling, jewellery','traveling, jewelry',''],['ence thành ense','defence, licence','defense, license',''],['Vài chữ phải nhớ','grey, tyre, cheque, mum','gray, tire, check, mom','']];
// AMNP: nói khác [Anh, Mỹ, nghĩa, ghi thêm]
const AMNP = [['Have you got a pen?','Do you have a pen?','Bạn có bút không?','Người Mỹ hiểu have got, nhưng ít hỏi kiểu đó.'],["I've just had lunch.",'I just had lunch.','Tôi vừa ăn trưa xong.','Chuyện vừa xong, người Mỹ dùng quá khứ cho nhanh.'],['See you at the weekend.','See you on the weekend.','Cuối tuần gặp nhé.','Anh nói at, Mỹ nói on.'],["It's half seven.","It's seven thirty.",'Bảy giờ rưỡi rồi.','Half seven là bảy rưỡi, không phải sáu rưỡi.'],['My team are playing well.','My team is playing well.','Đội tôi đang đá hay.','Người Anh coi đội là nhiều người.'],["He's in hospital.","He's in the hospital.",'Anh ấy đang nằm viện.','Mỹ thêm the.'],["I'll ring you tomorrow.","I'll call you tomorrow.",'Mai tôi gọi cho bạn.',''],['Monday to Friday','Monday through Friday','từ thứ Hai tới hết thứ Sáu','Through nói rõ là tính cả thứ Sáu.']];
// AMSO: con số và thói quen [ý, Anh, Mỹ, nhớ]
const AMSO = [['Ngày 4/5','Ngày 4 tháng 5. Ngày đứng trước.','Ngày 5 tháng 4. Tháng đứng trước.','Hẹn quan trọng thì viết chữ: 4 May, May 4.'],['Tầng một','First floor là tầng ngay trên tầng trệt, giống cách gọi lầu một ở miền Nam.','First floor là tầng sát đất, giống cách gọi tầng một ở miền Bắc.','Tầng sát đất ở Anh là ground floor.'],['Nhiệt độ 30','30 độ C, nóng toát mồ hôi.','30 độ F, dưới 0 độ C, có tuyết.','70 độ F là 21 độ C, trời đẹp.'],['Giờ giấc','Vé tàu, lịch chiếu hay ghi 17:30.','Gần như luôn ghi 5:30 pm.','Khi nói thì cả hai đều nói half past five hoặc five thirty.'],['Bên nào của đường','Đi bên trái. Nhìn bên phải trước khi bước xuống đường.','Đi bên phải, giống Việt Nam.','Úc, New Zealand, Singapore, Ấn Độ cũng đi bên trái.'],['Tiền','Pound, nói thân mật là quid.','Dollar, nói thân mật là buck.','Ten quid, ten bucks: không thêm s sau quid.']];
// AMLAM: một chữ, hai nghĩa [chữ, ở Anh, ở Mỹ, để ý]
const AMLAM = [['pants','quần lót','quần dài','Ở London khen I like your pants là cả phòng cười.'],['chips','khoai tây chiên nóng','khoai lát giòn trong túi','Fish and chips là cá với khoai chiên.'],['football','bóng đá','bóng bầu dục','Ở Mỹ bóng đá là soccer.'],['biscuit','bánh quy giòn','bánh mì nhỏ, mềm, ăn với bơ hoặc nước xốt',''],['public school','trường tư lâu đời, học phí rất cao','trường công','Hỏi thăm trường của con người ta thì dễ nhầm chỗ này.'],['subway','đường hầm cho người đi bộ','tàu điện ngầm','Ở London tàu điện ngầm là the Tube.'],['quite good','cũng được, khá thôi','rất tốt','Người Anh nói quite good là khen vừa phải.'],['purse','ví tiền','túi xách tay','']];
// AMY: nói một đằng, nghĩ một nẻo [nước, câu, nghĩa đen, ý thật]
const AMY = [['anh','Not bad.','Không tệ.','Khen đấy. Có khi là khen nhiều.'],['anh','That is a brave idea.','Ý đó can đảm đấy.','Tôi thấy ý đó liều quá.'],['anh','I might join you later.','Lát nữa có thể tôi ra.','Nhiều phần là không ra đâu.'],['anh','You must come round for dinner.','Bạn phải tới nhà ăn tối đấy.','Lời xã giao. Chưa có ngày giờ thì chưa phải lời mời.'],['my',"How's it going?",'Mọi việc sao rồi?','Chào thôi. Đáp Good, you? là đủ.'],['my','We should hang out sometime!','Hôm nào mình đi chơi nhé!','Tôi quý bạn. Muốn đi thật thì bạn hẹn ngày luôn.'],['my',"That's awesome!",'Tuyệt vời!','Được đấy. Người Mỹ khen to hơn điều họ nghĩ.'],['my',"I'll let you know.",'Tôi sẽ báo bạn.','Có thể là một lời từ chối nhẹ.']];
// AMTAI: đố tai, câu nào cũng có cả hai giọng [câu, nghĩa, dấu hiệu]
const AMTAI = [['Could I get some water, please?','Cho tôi xin chút nước được không?','Nghe chữ water: Anh rõ t, Mỹ thành d và có r ở cuối.'],["I can't find my glasses.",'Tôi không tìm thấy kính.','Nghe can’t và glasses: Anh a dài, Mỹ a bẹt.'],['My car is over there.','Xe tôi ở đằng kia.','Nghe r ở cuối car và there: Mỹ có, Anh không.'],["It's a little bit hot today.",'Hôm nay hơi nóng.','Nghe hot: Anh tròn môi, Mỹ mở miệng. Little của Mỹ nghe như li-đồ.'],['I have a new computer.','Tôi có máy tính mới.','Nghe new: Anh là niu, Mỹ là nu.'],["Let's meet after class.",'Tan học gặp nhau nhé.','Nghe after và class: a dài hay a bẹt.'],['What a beautiful party!','Bữa tiệc đẹp quá!','Chữ t trong beautiful và party của người Mỹ thành d nhẹ.'],['My brother is a doctor.','Anh tôi là bác sĩ.','Nghe đuôi brother và doctor: có r là giọng Mỹ.'],['I bought tomatoes on Saturday.','Thứ Bảy tôi mua cà chua.','Nghe tomatoes: MAA là Anh, MÊI là Mỹ.'],['Ask your mother about dinner.','Hỏi mẹ bạn về bữa tối đi.','Nghe ask: Anh a dài, Mỹ a bẹt.'],["That's a lot of butter.",'Nhiều bơ quá.','Nghe butter: Mỹ là bơ-đơ.'],["We're going home at four.",'Bốn giờ chúng tôi về nhà.','Nghe home và four: Anh âu và không r, Mỹ ôu và có r.'],['She works in a big hospital.','Cô ấy làm ở một bệnh viện lớn.','Nghe works: Mỹ cong lưỡi. Hospital: Anh tròn môi.'],['Do you want to dance?','Bạn muốn nhảy không?','Nghe dance: Anh a dài, Mỹ a bẹt.']];

// ---- 3. Tiếng Anh ở mười hai nơi. xy kinh độ, vĩ độ; do ghim lệch cho khỏi chồng; acc giọng đọc câu mẫu; nghe chỗ nghe khác; tu [chữ, nghĩa, cách đọc nếu dễ nhầm]; biet nên biết ----
const NOIANH = [
{id:'scotland',n:'Scotland',xy:[-4,57],do:[-14,-46],acc:'uk',mau:'#1f4fa8',chao:['Hiya! How are you getting on?','Chào! Dạo này thế nào?'],mot:'Rung r, nói nhanh, ấm và rất hay đùa.',
 nghe:['Chữ r rung lưỡi, girl nghe như gơ-rồ.','Loch đọc với âm kh như tiếng Việt.','Cannae là can’t, dinnae là don’t.'],
 tu:[['wee','nhỏ, bé xinh','uy'],['aye','ừ, vâng','ai'],['bonnie','đẹp, dễ thương'],['loch','cái hồ','lókh'],['lad, lass','chàng trai, cô gái'],['bairn','đứa bé','be-ơn'],['ken','biết'],['dreich','trời xám, mưa lất phất','drikh']],
 cau:[["It's a wee bit cold today, isn't it?",'Hôm nay hơi lạnh nhỉ?'],['What a bonnie wee dog!','Con chó nhỏ xinh quá!']],
 biet:'Auld Lang Syne, bài cả thế giới hát lúc giao thừa, là của nhà thơ Scotland Robert Burns. Đừng gọi người Scotland là English.'},
{id:'ireland',n:'Ireland',xy:[-8,53],do:[-66,-8],acc:'uk',mau:'#12875a',chao:["What's the craic?",'Có gì vui không?'],mot:'Lên xuống như hát, kể chuyện nào cũng thành vui.',
 nghe:['Th hay thành t hoặc d: three nghe như tree.','R đọc rõ, khác giọng London.','Hỏi mà không cần dấu hỏi: You’re well, so you are.'],
 tu:[['craic','cuộc vui, chuyện vui','crác'],['grand','ổn, tốt'],['lads','các bạn, cả nam lẫn nữ'],['press','tủ bếp'],['runners','giày thể thao'],['giving out','cằn nhằn, mắng'],['yer man','cái anh kia'],['sláinte','chúc sức khoẻ, nâng ly','slon-chờ']],
 cau:[["That's grand, thanks a million.",'Vậy là ổn rồi, cảm ơn nhiều lắm.'],["I'm after having my dinner.",'Tôi vừa ăn tối xong.']],
 biet:'Mời gì người ta cũng từ chối một, hai lần cho lịch sự. Cứ mời tiếp. Chuyện này người Việt mình hiểu ngay.'},
{id:'wales',n:'Xứ Wales',xy:[-3.7,52.2],do:[-52,38],acc:'uk',mau:'#c22f3c',chao:['Shwmae! All right?','Chào! Khoẻ không?'],mot:'Đất của rồng đỏ, của dàn hợp xướng, và của một thứ tiếng riêng.',
 nghe:['Giọng nhấp nhô, kéo dài phụ âm giữa từ.','Biển đường viết hai thứ tiếng: tiếng Wales và tiếng Anh.','Gần một phần năm người ở đây nói tiếng Wales.'],
 tu:[['cwtch','cái ôm thật ấm','cút-chơ'],['bore da','chào buổi sáng','bó-rê đa'],['diolch','cảm ơn','đí-olkh'],['Cymru','xứ Wales','cầm-ri'],['tidy','hay, tốt'],['mam','mẹ'],['lush','tuyệt, ngon'],['now in a minute','lát nữa']],
 cau:[["I'll do it now, in a minute.",'Lát nữa tôi làm.'],['Come here and give me a hug.','Lại đây ôm một cái nào.']],
 biet:'Một ngôi làng ở đây có tên dài 58 chữ cái. Người dân gọi tắt là Llanfairpwll cho đỡ mỏi.'},
{id:'miennam',n:'Miền Nam nước Mỹ',xy:[-88,33],do:[26,18],acc:'us',mau:'#b5622a',chao:["Howdy, y'all!",'Chào cả nhà!'],mot:'Nói chậm, kéo dài, lễ phép. Người lạ cũng được mời trà ngọt.',
 nghe:['I nghe gần như a dài: my time thành ma tam.','Pin và pen đọc như nhau.','Kéo dài nguyên âm, một âm nghe như hai.'],
 tu:[["y'all",'các bạn, cả nhà'],["fixin' to",'sắp sửa'],['reckon','nghĩ là, đoán là'],['yonder','đằng kia'],['supper','bữa tối'],['sweet tea','trà đá ngọt'],["ma'am, sir",'thưa bà, thưa ông'],['bless your heart','thương ghê, có khi là mỉa nhẹ']],
 cau:[["Do y'all want some sweet tea?",'Cả nhà uống trà ngọt không?'],["I'm fixin' to go to the store.",'Tôi sắp đi ra tiệm.']],
 biet:'Trả lời người lớn thì thêm sir, ma’am. Trẻ con ở đây được dạy vậy từ bé, giống mình dạ, thưa.'},
{id:'jamaica',n:'Jamaica',xy:[-77.3,18.1],do:[12,24],acc:'us',mau:'#1f8a4c',chao:['Wah gwaan?','Có gì mới không?'],mot:'Đảo của reggae và Bob Marley. Tiếng Patois ở đây là một thứ tiếng riêng, có họ với tiếng Anh.',
 nghe:['Th thành t hoặc d: thing là ting, them là dem.','Nhịp như nhạc, nhấn đều từng tiếng.','Ngữ pháp có gốc Tây Phi, nên câu nghe rất lạ.'],
 tu:[['irie','ổn, vui, yên lòng','ai-ri'],['likkle','nhỏ, một chút','lích-cồ'],['pickney','trẻ con'],['yaad','nhà, quê nhà','iát'],['soon come','lát nữa tới, chưa biết bao giờ'],['jerk chicken','gà nướng cay'],['reggae','nhạc reggae','ré-gây'],['likkle more','gặp lại sau']],
 cau:[['No problem, everything is good.','Không sao, mọi thứ đều ổn.'],['Play some reggae, please!','Bật chút reggae đi!']],
 biet:'Trong trường và trên báo người ta dùng tiếng Anh chuẩn, về nhà nói Patois. Câu của đất nước: Out of many, one people.'},
{id:'nigeria',n:'Nigeria',xy:[8,9.5],do:[0,0],acc:'uk',mau:'#0f7a4a',chao:['How far?','Sao rồi?'],mot:'Hơn hai trăm triệu người, hơn năm trăm thứ tiếng, và tiếng Anh nối tất cả lại.',
 nghe:['Tiếng mẹ đẻ có dấu giọng như tiếng Việt, nên tiếng Anh nghe lên xuống rõ.','Từng tiếng nặng đều nhau.','Pidgin là tiếng Anh pha, ai cũng hiểu, có cả kênh BBC riêng.'],
 tu:[['well done','chào người đang làm việc'],['no wahala','không sao đâu','nô oa-ha-la'],['abeg','làm ơn đi','a-bếch'],['oga','sếp, ông chủ','ô-ga'],['chop','ăn'],['jollof','cơm đỏ nấu cà chua','giô-lóp'],['go-slow','kẹt xe'],['Nollywood','ngành phim Nigeria']],
 cau:[["I'm coming, give me two minutes.",'Tôi quay lại ngay, chờ hai phút.'],['You cooked this yourself? Well done!','Bạn tự nấu món này à? Giỏi quá!']],
 biet:'I’m coming ở đây có khi được nói lúc đang bước đi: nghĩa là tôi đi chút rồi quay lại.'},
{id:'namphi',n:'Nam Phi',xy:[24,-30],do:[0,0],acc:'uk',mau:'#c9862b',chao:['Howzit?','Chào, sao rồi?'],mot:'Mười hai ngôn ngữ chính thức, một bữa tiệc nướng chung.',
 nghe:['Âm e và i ngắn, dẹt: yes nghe như yis.','R gõ nhẹ đầu lưỡi.','Pha nhiều chữ Afrikaans, Zulu, Xhosa.'],
 tu:[['braai','tiệc nướng ngoài trời','brai'],['robot','đèn giao thông'],['lekker','ngon, hay, đã','lé-cơ'],['bakkie','xe bán tải','bắc-ki'],['biltong','thịt khô'],['just now','lát nữa, không rõ lúc nào'],['eish','ôi trời','êi-sh'],['ubuntu','tôi là tôi vì có mọi người','u-bun-tu']],
 cau:[['Turn left at the robot.','Tới đèn giao thông thì rẽ trái.'],["Come over on Saturday, we're having a barbecue.",'Thứ Bảy qua chơi nhé, nhà tôi nướng thịt.']],
 biet:'Just now nghe tưởng ngay bây giờ, thật ra là lát nữa. Cần gấp thì phải nói right now.'},
{id:'ando',n:'Ấn Độ',xy:[78.5,22],do:[-22,-6],acc:'uk',mau:'#d9762b',chao:['Namaste! How are you, sir?','Xin chào! Ông khoẻ không ạ?'],mot:'Hơn một trăm triệu người nói tiếng Anh, từ lớp học tới Bollywood và công ty phần mềm.',
 nghe:['T và d cong đầu lưỡi, nghe đục hơn.','V và w hay đọc giống nhau.','Nhịp đều từng tiếng, giống nhịp của người Việt.'],
 tu:[['prepone','dời lịch sớm lên'],['good name','quý danh'],['do the needful','làm giúp việc cần làm'],['cousin brother','anh em họ'],['lakh','một trăm nghìn','lác'],['crore','mười triệu','cro'],['out of station','đang đi xa'],['auto','xe lam ba bánh']],
 cau:[['What is your good name?','Quý danh của bạn là gì?'],['Can we prepone the meeting to Monday?','Mình dời họp sớm lên thứ Hai được không?']],
 biet:'Cái lắc đầu nhè nhẹ qua hai bên thường là đồng ý, hoặc tôi đang nghe đây. Đừng tưởng người ta nói không.'},
{id:'singapore',n:'Singapore',xy:[103.8,1.3],do:[14,26],acc:'uk',mau:'#c22f5a',chao:['Eat already or not?','Ăn cơm chưa?'],mot:'Singlish ngắn, nhanh, có lah ở cuối câu như mình có nha, nhé, á.',
 nghe:['Bỏ bớt đuôi: last nghe như las.','Câu ngắn hết mức: Can? Can.','Pha tiếng Hoa, Mã Lai, Tamil.'],
 tu:[['lah','nha, mà, đấy','la'],['can','được'],['kiasu','sợ thua người khác','kia-su'],['shiok','đã quá, sướng quá','si-óc'],['makan','ăn','ma-can'],['chope','giữ chỗ, thường bằng gói khăn giấy','chốp'],['hawker centre','khu hàng ăn bình dân'],['aunty, uncle','cô, chú']],
 cau:[['Can we share this table? Can!','Ngồi chung bàn được không? Được!'],['This chilli crab is so good, you must try it.','Cua sốt ớt này ngon lắm, bạn phải ăn thử.']],
 biet:'Trong cuộc họp người ta nói tiếng Anh chuẩn, xuống khu hàng ăn là đổi ngay sang Singlish. Gọi cô bán hàng là aunty, y như ở nhà mình.'},
{id:'philippines',n:'Philippines',xy:[121.5,14.5],do:[46,-12],acc:'us',mau:'#2f6fb5',chao:['Kumusta! How are you?','Chào! Bạn khoẻ không?'],mot:'Giọng gần Mỹ, dễ nghe, ai cũng hát karaoke hay.',
 nghe:['F và p hay đổi chỗ cho nhau.','Từng tiếng rõ và đều.','Nói nửa Anh nửa Tagalog trong một câu, gọi là Taglish.'],
 tu:[['CR, comfort room','nhà vệ sinh'],['aircon','máy lạnh'],['ref','tủ lạnh'],['jeepney','xe jeep chở khách','gíp-ni'],['kilig','xao xuyến khi thấy chuyện tình','ki-lịch'],['halo-halo','chè trộn đá bào','ha-lo ha-lo'],['batchmate','bạn cùng khoá'],['bahala na','tới đâu hay tới đó','ba-ha-la na']],
 cau:[['Excuse me, where is the comfort room?','Xin lỗi, nhà vệ sinh ở đâu ạ?'],['Christmas starts in September here!','Ở đây Giáng sinh bắt đầu từ tháng Chín!']],
 biet:'Từ tháng Chín đã mở nhạc Giáng sinh. Nhiều thầy cô dạy tiếng Anh trực tuyến cho người Việt là người Philippines.'},
{id:'hongkong',n:'Hồng Kông',xy:[114.2,22.3],do:[14,-44],acc:'uk',mau:'#a5303a',chao:['Hello! Have you eaten yet?','Chào! Ăn gì chưa?'],mot:'Nhanh, gọn, pha tiếng Quảng Đông. Có câu đã vào từ điển Oxford.',
 nghe:['Nuốt âm cuối, giống lỗi người Việt mình hay gặp.','L và n dễ lẫn.','Đang nói tiếng Quảng chen luôn chữ Anh.'],
 tu:[['add oil','cố lên'],['dim sum','điểm tâm'],['milk tea','trà sữa kiểu Hồng Kông'],['red packet','bao lì xì'],['minibus','xe buýt nhỏ'],['the MTR','tàu điện'],['Octopus card','thẻ đi tàu, mua đồ'],['cha chaan teng','quán trà bình dân','cha chan theng']],
 cau:[['Add oil! You can do it!','Cố lên! Bạn làm được mà!'],["Let's have dim sum on Sunday.",'Chủ nhật đi ăn điểm tâm nhé.']],
 biet:'Add oil là dịch thẳng từ câu cổ vũ thêm dầu, nay là tiếng Anh chính thức trong từ điển Oxford.'},
{id:'newzealand',n:'New Zealand',xy:[173,-41],do:[0,0],acc:'uk',mau:'#1f6f7a',chao:['Kia ora!','Xin chào!'],mot:'Hiền, thoải mái, đi chân đất vào siêu thị cũng không sao.',
 nghe:['I thành ơ: fish and chips nghe như fush and chups.','E thành i: pen nghe như pin.','Cuối câu hay có eh, như hỏi: nhỉ?'],
 tu:[['kia ora','xin chào, cảm ơn','ki-a ó-ra'],['sweet as','tuyệt'],['jandals','dép xỏ ngón'],['dairy','tiệm tạp hoá góc phố'],['bach','nhà nghỉ nhỏ gần biển','bách'],['togs','đồ bơi'],['chilly bin','thùng đá'],['whānau','đại gia đình','pha-nao']],
 cau:[['Sweet as! See you at the beach.','Tuyệt! Gặp nhau ở bãi biển nhé.'],["Bring your jandals, it's hot today.",'Mang dép theo, hôm nay nóng lắm.']],
 biet:'Tiếng Māori là ngôn ngữ chính thức. Điệu haka trước trận bóng bầu dục là lời chào, lời thách đấu và niềm tự hào.'}];

// đố cuối trang: nghe chữ này ở đâu? [chữ, nơi, nghĩa]
const NOIDO = [['wee','scotland','nhỏ, bé xinh'],['loch','scotland','cái hồ'],['bairn','scotland','đứa bé'],['craic','ireland','cuộc vui'],['sláinte','ireland','chúc sức khoẻ, khi nâng ly'],['cwtch','wales','cái ôm thật ấm'],['diolch','wales','cảm ơn'],["y'all",'miennam','các bạn, cả nhà'],["fixin' to",'miennam','sắp sửa'],['irie','jamaica','ổn, vui, yên lòng'],['pickney','jamaica','trẻ con'],['jollof','nigeria','cơm đỏ nấu cà chua'],['no wahala','nigeria','không sao đâu'],['braai','namphi','tiệc nướng ngoài trời'],['robot','namphi','đèn giao thông'],['prepone','ando','dời lịch sớm lên'],['lakh','ando','một trăm nghìn'],['kiasu','singapore','sợ thua người khác'],['shiok','singapore','đã quá, sướng quá'],['kilig','philippines','xao xuyến khi thấy chuyện tình'],['comfort room','philippines','nhà vệ sinh'],['add oil','hongkong','cố lên'],['dim sum','hongkong','điểm tâm'],['jandals','newzealand','dép xỏ ngón'],['kia ora','newzealand','xin chào']];
// bản đồ chấm: 47 hàng, mỗi hàng 128 ô, mỗi chữ số hệ 16 là 4 ô; ô đầu ở kinh độ -168, vĩ độ 76, mỗi ô 2,8 độ (theo Natural Earth, dữ liệu dùng tự do)
const BANDO = '00005cf701fff80000003807f807,0000f2ff80fff8000001807ffee,1f021f37f07ff00007000dfffffffc,7ffffffe7c7f80007febfffffffffffe,7ffffffe783c0e00f7fffffffffffffb,7ffffff060380003efffffffffffffe,3c1fffe074000003e7ffffffffff76,1007fff87e000031cffffffffffc0e,0003fffeff800059ffffffffffff0c,0001ffffff80001fffffffffffff,0000fffffdc0001fffffffffffff,0000fffffe00000ffefdfffffffd,0000ffffe000007cde1dfffffff3,0000ffffc00000793bfdfffffec2,00007fff800000374bffffffff26,00003fff8000003f007fffffff1c,00001fff0000007fffffffffff,00001fc1000000fffffdffffff,00000fc1000001fffffefffffe,000003c3000003ffffffc7fffd,000001c8400003ffffdf83f7f,000000f8000001ffffdf81c3e1,0000001e000003fffffc0181f1,00000006300001fffff20180708,00000003fe0000fffffe00c000c,000000007f8000fbfffc004082,000000007fc00000fff80001c6,00000000ffe00000fff000009f8,00000000fff80000ffe00000cd06,00000001ffff00007fe000006107a,00000000ffff00007fe000000c03c,000000007fff00007fe,000000007ffe00007fe000000019,000000003ffe00007fec000000fd8,000000001ffc00007f8c000000ff8,000000001ffc00007f8c000007ffc1,000000001ff000003f88000007ffe,000000001fe000003f00000007ffe,000000001fe000001f00000003ffe,000000001fc000001e000000038fe,000000003f000000000000000003c02,000000003e000000000000000001801,000000003c000000000000000000802,000000003800000000000000000000c,0000000038,000000003,000000003';
// năm nước đã có trang riêng cũng nằm trên bản đồ: [id, kinh độ, vĩ độ, lệch ngang, lệch dọc]
const BDNUOC = [['my',-112,40,0,0],['canada',-106,57,0,0],['anh',-1.500,52.500,52,18],['uc',134,-25,0,0],['viet',106,16,-34,24]];

// ---- Video. Mỗi dòng: [mã YouTube, tên, kênh, giọng, trình độ, độ dài, một câu giới thiệu]; ghi mỗi mã nghĩa là đã có dòng đủ ở chỗ khác ----
const XVSU = {
 'goc':[
  ['H3r9bOkYW9s','The history of English (combined)','OpenLearn from The Open University','uk','B2','11:21','Mười đoạn phim hoạt hình, kể trọn lịch sử tiếng Anh.'],
  ['YEaSxhcns7Y','Where did English come from?','TED-Ed','us','B2','4:54','Tiếng Anh, tiếng Đức, tiếng Hindi có chung một tổ tiên.'],
  ['kIzFz9T5rhI','How did English evolve?','TED-Ed','us','B2','5:05','Vì sao tiếng Anh vừa giống tiếng Đức vừa giống tiếng Pháp.'],
  '842OX2_vCic',
  ['XFhY4Vy3IHc','Why is English so confusing?','TED-Ed','us','B2','5:34','Vì sao go lại thành went, và những chuyện lạ khác.'],
  ['MILj-Jku1H4','How English Took Over the World','Storied','us','B2','6:53','Tiếng Anh đi khắp thế giới bằng cách nào.'],
  ['mTOsxh4OcFU','English in the world: A very brief history of a global language','OpenLearn from The Open University','uk','B1','3:08','Ba phút: từ một hòn đảo tới cả thế giới.'],
  ['yAdWlT-Z83g',"'Etymology nerd' Adam Aleksic on how English will sound in the future",'FOX 5 Washington DC','us','B1','8:13','Tiếng Anh sắp tới sẽ nghe ra sao.'],
  ['Ac2a78D9M3c','What will English look like in 1,000 years? [Long Short]','human1011','us','B1','1:20','Tiếng Anh một nghìn năm nữa.']],
 'goc-celt':[
  ['iWDKsHm6gTA','How languages evolve','TED-Ed','us','B2','4:03','Tiếng nói sinh ra, tách ra rồi đổi khác thế nào.']],
 'goc-saxon':[
  ['r9Tfbeqyu2U','The History of English - Languages: Anglo-Saxon (1/10)','OpenLearn from The Open University','uk','B1','1:18','Một phút về người Angle và người Saxon.'],
  ['CH-_GwoO4xI','Opening Lines of Beowulf In Old English','Hillsdale Digital','us','B2','1:36','Nghe thử tiếng Anh cách đây hơn nghìn năm.']],
 'goc-viking':[
  ['XimUGRX81V8','OLD NORSE IN ENGLISH: The words the Vikings left behind','RobWords','uk','B2','14:10','Những chữ người Viking để lại.']],
 'goc-norman':[
  ['1B8TwBrCIEY','The History of English - The Norman Conquest (2/10)','OpenLearn from The Open University','uk','B1','1:18','Một phút về năm 1066.'],
  ['Es-hoET1pKQ','French words in English: A brief history','RobWords','uk','B1','1:44','Chữ Pháp vào tiếng Anh thế nào.']],
 'goc-in':[
  'BrJv_wUEKko',
  ['fmL6FClRC_s','This ruined English spelling','RobWords','uk','B2','14:29','Ai đã làm chính tả tiếng Anh rối lên.'],
  ['NXVqZpHY5R8','Why English is full of silent letters','RobWords','uk','B2','22:55','Từng chữ câm có một câu chuyện.'],
  ['VOOAb7erAmE','The Great Vowel Shift and the History of Britain.','The History Guy: History Deserves to Be Remembered','us','B2','15:43','Cuộc đổi giọng lớn của tiếng Anh.']],
 'goc-kich':[
  ['gPlpphT7n9s','Shakespeare: Original pronunciation (The Open University)','OpenLearn from The Open University','uk','B2','10:22','Hai cha con đọc Shakespeare bằng giọng thời đó.'],
  ['z_UtRe9DgvE','Did Shakespeare invent as many words as people claim?','RobWords','uk','B2','20:45','Shakespeare có thật đặt ra nhiều chữ vậy không?']],
 'goc-my':[
  ['k7tZFqg2PqU','What did the original colonists sound like? - Big Questions - (Ep. 36)','Mental Floss','us','B1','2:25','Những người đầu tiên sang Mỹ nói giọng gì.'],
  ['FXOIxT1ML1o','This Map Shows Where American Accents Come From','Insider Science','us','B1','4:34','Giọng từng vùng ở Mỹ từ đâu mà có.']],
 'goc-tudien':[
  ['PJJ_pRqvtCs','How to get a word added to the dictionary','TED-Ed','us','B2','5:23','Một từ mới vào từ điển bằng cách nào.'],
  ['uLgn3geod9Q','How a dictionary writer defines English','Vox','us','B2','9:01','Một ngày của người viết từ điển.']],
 'goc-dikhap':[
  ['NsyI9LIXbFM','The Tharoor Guide To Indian English','Brut India','qt','B2','10:51','Ông Shashi Tharoor kể về tiếng Anh ở Ấn Độ.'],
  ['iqDFPU9YeQM','Why Did English Become the International Language?','Langfocus','ca','B2','7:25','Vì sao tiếng Anh thành tiếng chung.']],
 'goc-nay':[
  ['1UnIDL-eHOs','Why we say "OK"','Vox','us','B2','5:22','Chữ OK ra đời từ một trò đùa.'],
  ['tYAft1ifNxY','The history of a word: Okay','CBS Sunday Morning','us','B1','4:30','Chuyện của chữ OK, kể trong bốn phút.'],
  ['70KHDbLmr_I','The History of English - Global English (10/10)','OpenLearn from The Open University','uk','B1','1:19','Một phút về tiếng Anh của cả thế giới.']],
 'am-1':[
  ['IMitmSFApXA','American vs British English: 50 Differences','Mike Still','us','B1','5:46','Năm mươi chỗ khác nhau trong năm phút.'],
  ['vj7o0AAfM1U','British vs American Accents','Improve Your Accent','uk','B1','7:14','Hai giọng khác nhau chỗ nào, chỉ từng âm.'],
  ['fy-bd5AC-Ms','American vs. British vs. Australian English','Language of Earth','us','A2','2:56','Cùng một chữ, ba giọng: Mỹ, Anh, Úc.'],
  ['ztGYZlI3QYk','Why Brits and Americans Spell Differently - Anglophenia Ep 14','Anglophenia','uk','B1','3:13','Vì sao người Mỹ bỏ chữ u trong colour.'],
  ['MRXv3taXkAg',"What's the difference? American & British English?",'mmmEnglish','au','A2','14:59','Cô giáo Úc giải thích Anh Anh và Anh Mỹ.'],
  ['ZI5btv2VFvk','British vs American vs Canadian ENGLISH Differences! (very different!) (+…','English with Lucy','uk','B1','18:59','Ba nước, ba cách gọi: Anh, Mỹ, Canada.'],
  ['e33vwOw8jl0','100+ Differences between British and American English (Part I)','7ESL Learning English','uk','A2','21:49','Hơn một trăm cặp từ, có hình.'],
  ['b9TIAmcUB2w','What Brits Say vs What Brits Really Mean','Eat Sleep Dream English','uk','B1','6:12','Người Anh nói vậy, nghĩ khác.'],
  ['SAqq3crdQ9Q','20 interesting things British people say (and what they really mean!)','English Speaking Success','uk','B1','21:04','Hai mươi câu người Anh hay nói và ý thật.']],
 'am-2':[
  ['1Q9F2-Se0Ss','Hugh Laurie on the difficulty of the American accent','BBC','uk','B1','1:33','Hugh Laurie kể giọng Mỹ khó cỡ nào.'],
  ['E_9ZVvvqsvg','Hugh Laurie & Tommy Lee Put Their Manners to the Test','TheEllenShow','uk','B1','4:10','Hugh Laurie thi lịch sự kiểu Anh, kiểu Mỹ.'],
  ['WhVde2qZveI','Celebrities Teach You American Slang','Vanity Fair','us','B1','10:49','Ngôi sao dạy tiếng lóng Mỹ.'],
  ['E4e3XR-0dj0','Celebrities Teach You European Slang','Vanity Fair','uk','B1','8:07','Ngôi sao dạy tiếng lóng châu Âu.'],
  ['TGKQpHDN3CM','Adam Sandler & Idina Menzel Teach You New York Slang','Vanity Fair','us','B1','5:43','Adam Sandler và Idina Menzel dạy tiếng lóng New York.'],
  ['qUpK_vfSDfU','Tiffany Haddish Teaches You Chicago Slang with Ike Barinholtz','Vanity Fair','us','B1','4:51','Tiffany Haddish dạy tiếng lóng Chicago.'],
  ['gVq0feZ9BVc','Brits and Australians Guess Each Others Slang','BuzzFeed UK','uk','B1','6:24','Người Anh và người Úc đố nhau tiếng lóng.']],
 'am-3':[
  ['FIem8iOcWa4','Millie Bobby Brown Rates British And American Food','LADbible Entertainment','uk','B1','8:10','Millie Bobby Brown chấm điểm đồ ăn hai nước.'],
  ['cMnMzbzrIP0','UK vs USA Food Fight','Sorted Food','uk','B1','16:51','Năm món trùng tên mà khác hẳn nhau.'],
  ['VZSRLyenv6U','British vs American food! ft. Neil Patrick Harris','JOLLY','uk','B1','24:04','Neil Patrick Harris ăn thử món Anh.'],
  ['8a7-cTDKCLw','Top 10 American Vs British Food Differences','English with Lucy','uk','B1','7:09','Mười món ăn hai cách gọi.'],
  ['xkxRmBE3QL8','American Schools Versus British Schools!','World Friends','us','B1','11:27','Trường Mỹ và trường Anh, học sinh kể.'],
  ['jK0KeWwCYyY','8 Ways British and American Education Systems Are Very Different','Lost in the Pond','uk','B2','12:54','Tám chỗ khác nhau giữa trường Anh và trường Mỹ.'],
  ['XBKZnFdrOBs','School! British VS American!','Evan Edinger','us','B1','12:58','Một người Mỹ và một người Anh so chuyện đi học.'],
  ['LEi_bsyq0m0','What do British Highschoolers know about America?','JOLLY','uk','B1','15:46','Học sinh Anh biết gì về nước Mỹ.'],
  ['UQ1Vypg8vbw','American in the UK: 15 British Culture Shocks','Traveling with Kristin','us','B1','14:36','Một người Mỹ sốc văn hoá ở Anh.'],
  ['4nogMqM3yqE','US Culture Shock: British Verdict on American Suburbs','Lost in the Pond','uk','B2','8:48','Một người Anh nói về khu nhà ở của người Mỹ.'],
  ['8U7Z2G_ohpQ','7 Myths British People Believe About America - Part 1','Lost in the Pond','uk','B2','11:25','Bảy điều người Anh hiểu nhầm về nước Mỹ.']],
 'nuoc':[
  ['FyyT2jmVPAk','One Woman, 17 British Accents - Anglophenia Ep 5','Anglophenia','uk','B1','5:20','Một cô gái, mười bảy giọng Anh.'],
  ['UZuHE9m3a8Y','The English Language in 65 Accents','The New Travel','qt','B1','13:42','Sáu mươi lăm giọng tiếng Anh trong một video.'],
  ['XKuPfZpzEHg','Accent Expert Explains How to Tell Accents Apart','WIRED','us','B2','6:02','Thầy dạy giọng cho diễn viên chỉ cách phân biệt.'],
  ['H1KP4ztKK0A','Accent Expert Gives a Tour of U.S. Accents - (Part One)','WIRED','us','B2','21:33','Đi một vòng các giọng nước Mỹ, phần một.'],
  ['IsE_8j5RL3k','Accent Expert Gives a Tour of U.S. Accents - (Part 2)','WIRED','us','B2','14:18','Đi một vòng các giọng nước Mỹ, phần hai.'],
  ['Sw7pL7OkKEE','Accent Expert Gives a Tour of North American Accents - (Part 3)','WIRED','us','B2','11:08','Các giọng ở Canada và Bắc Mỹ.'],
  ['u_BDG9JtGw8','20 British Accents in 1 Video','Eat Sleep Dream English','uk','B1','21:55','Hai mươi giọng của nước Anh.'],
  ['TzI18qA91OY','Why Does The UK Have So Many Accents?','Name Explain','uk','B2','10:20','Vì sao nước Anh nhỏ mà nhiều giọng.']],
 'scotland':[
  ['c42dvgPIfSk','Gerard Butler Teaches You Scottish Slang','Vanity Fair','uk','B1','3:32','Gerard Butler dạy tiếng lóng Scotland.'],
  ['YRo9d4Gxj3I','Americans and Australians Trying To Understand A Scottish Accent - The…','The Graham Norton Show','uk','B1','3:27','Ngôi sao ngồi nghe giọng Scotland mà ngơ ngác.'],
  ['w6oH1e_Z1PA','Learn about the SCOTTISH accent, dialect, and slang!','English Jade · Learn English with engVid','uk','B1','13:35','Cô giáo Jade chỉ giọng và từ Scotland.'],
  ['1jHfY0dDZxA',"Political blooper: MP's Scottish accent baffles British parliamentarian",'Global News','uk','B2','1:03','Nghị sĩ Anh nghe không ra giọng Scotland.']],
 'ireland':[
  ['0NTczzgcYzI','Niall Horan Teaches You Irish Slang','Vanity Fair','uk','B1','5:06','Niall Horan dạy tiếng lóng Ireland.'],
  ['Hwstj9FJHGg','Saoirse Ronan Tries To Teach Stephen An Irish Accent','The Late Show with Stephen Colbert','ie','B1','3:45','Saoirse Ronan dạy Stephen Colbert nói giọng Ireland.'],
  ['oifRCyBnPHU','A Pronunciation Guide for Saoirse Ronan & Melissa Benoist','The Late Late Show with James Corden','ie','B1','1:59','Tên người Ireland đọc sao cho đúng.'],
  ['5EPhBH2JFiQ','The Irish Accent - Dublin','Love English with Leila & Sabrah','uk','B1','9:07','Nghe hiểu giọng Dublin.']],
 'wales':[
  ['qgy4gjea1rY','Jon Hamm and Michael Sheen Teach You St. Louis and Welsh Slang','Vanity Fair','uk','B1','6:10','Michael Sheen dạy tiếng lóng xứ Wales.'],
  ['8K5UrkaWEuk','The Welsh Accent Explained','Babbel','uk','B1','2:30','Giọng Wales trong hai phút.']],
 'miennam':[
  ['mQ_KOvXIaE0','Jennifer Lawrence and Joel Edgerton Teach Kentucky and Aussie Slang','Vanity Fair','us','B1','5:22','Jennifer Lawrence dạy tiếng lóng Kentucky.']],
 'jamaica':[
  ['hNM-BE4xAyo','Jamaican Patois (NOT English!)','Langfocus','ca','B2','16:39','Patois Jamaica: không phải tiếng Anh.'],
  ['Xw10-lGSUBE','White Boy Speaks Jamaican Language, Shocks Jamaicans','Xiaomanyc','us','B1','8:02','Một người Mỹ nói Patois làm cả phố ngạc nhiên.']],
 'nigeria':[
  ['sztKANo8aic','BBC Pidgin takes to the airwaves in Nigeria','AFP News Agency','uk','B2','1:15','Kênh BBC bằng tiếng Pidgin.'],
  ['LiMdXTCT_O8','The English actress who is a Nigerian film star in Nollywood - BBC News','BBC News','uk','B1','2:21','Cô gái Anh thành ngôi sao phim Nigeria.'],
  ['fC5nkdHV2b8','Can You Understand Pidgin English? (Gabon)','Drew Binsky','us','B1','3:54','Bạn nghe hiểu Pidgin không?']],
 'namphi':[
  ['NY09gs-LY80','How To Speak With A South African Accent','Videojug','uk','A2','2:37','Tập nói giọng Nam Phi.'],
  ['Pnz-Z5_-Tl8','Aussies Guess South African Slang','BuzzFeedOz','au','B1','4:36','Người Úc đoán tiếng lóng Nam Phi.'],
  ['KhyQbun6zXw',"David Tennant's South African accent - Room 101: Series 5 Episode 1…",'BBC','uk','B1','1:16','David Tennant và giọng Nam Phi.']],
 'ando':[
  'NsyI9LIXbFM',
  ['dJgoTcyrFZ4','Do Indians Know How Their English Accent Sounds?','Asian Boss','qt','B1','8:51','Hỏi người trên phố: giọng Ấn nghe thế nào?'],
  ['9Pgg-sTY2vo','Are you using these common English words incorrectly? Shashi Tharoor on…','Brut India','qt','B2','6:01','Những chữ hay dùng nhầm.']],
 'singapore':[
  ['pb4XSy-d2Ck',"Learning Singlish (Singaporean English) - Xiaxue's Guide To Life: EP178",'Clicknetwork','qt','B1','6:21','Học Singlish với Xiaxue.'],
  ['1NncLpn-fuU','How to speak good Singlish: Ah, Meh, Leh, Sian, Lor, Lah, aka Singlish…','Mothership','qt','A2','2:30','Ah, meh, leh, lor: đặt ở đâu cho đúng.'],
  ['4CSV7cIXAS8','Why Singlish Is The Most Efficient Language In The World - TSL Comedy','TheSmartLocal','qt','A2','2:51','Vì sao Singlish nói nhanh gọn nhất.'],
  ['kUS8kyc79aQ','Crazy Rich Asians - Do You Speak Singlish?','Variety','qt','B1','3:04','Diễn viên Crazy Rich Asians thử Singlish.'],
  ['0Dj0BLs-sZU','Brits and Singaporeans Guess Each Others Slang','BuzzFeed UK','qt','B1','7:26','Người Anh và người Singapore đố nhau.']],
 'philippines':[
  ['ppItC9uwghg','Americans Guess Filipino English Words',"EL's Planet",'us','B1','18:36','Người Mỹ đoán tiếng Anh kiểu Philippines.'],
  ['jrt1i3NdYqY','What is Dogshow? Americans NEVER Expected These FILIPINO ENGLISH Phrases!',"EL's Planet",'us','B1','17:55','Dogshow là gì? Người Mỹ nghe mà ngơ ngác.']],
 'hongkong':[
  ['NlQhQjla17g','How to Speak Hong Kong English','Tiffany teaches English','qt','B1','7:15','Tiếng Anh kiểu Hồng Kông.']],
 'newzealand':[
  ['QBET1i_DR0w','KJ Apa Teaches You New Zealand Slang','Vanity Fair','us','B1','4:24','KJ Apa dạy tiếng lóng New Zealand.'],
  ['yRxFm70nOrY','How To Understand New Zealand Slang','How to DAD','au','B1','5:58','Nghe hiểu tiếng lóng New Zealand.'],
  ['7ETgmUqdH1Y','How To Teach A Kid New Zealand Slang','How to DAD','au','A2','4:26','Dạy một em bé nói tiếng lóng New Zealand.'],
  ['trCiA9DPBEo','How the Kiwi accent evolved','Re: News','au','B2','9:30','Giọng Kiwi hình thành thế nào.']]
};
const suVd = k=>(XVSU[k]||[]).map(x=>Array.isArray(x)?x[0]:x);
const suBy = id=>VHSAU.find(x=>x.id===id), noiBy = id=>NOIANH.find(x=>x.id===id);
// mọi câu và từ cần giọng đọc: chuyện của tiếng Anh theo giọng người học chọn; Anh Anh, Anh Mỹ mỗi bên một gói; mỗi nơi đọc bằng giọng gần nhất
const SUGOI = [
 ['vh-goc',[...SUANH.flatMap(x=>[...x.cau.map(c=>[c[0]]),...x.tu.map(t=>[t[0],/[\s'-]/.test(t[0])?'':'word'])]),...SUDO.map(x=>[x[0],/[\s-]/.test(x[0])?'':'word'])]],
 ['vh-khac-anh',[...AMTU.flatMap(g=>g[1].map(x=>[x[0],/[\s-]/.test(x[0])?'':'word'])),...AMDOC.map(x=>[x[0],'word']),...AMAM.map(x=>[x[3]]),...AMNP.map(x=>[x[0]]),...AMY.filter(x=>x[0]==='anh').map(x=>[x[1]]),...AMTAI.map(x=>[x[0]])],'uk'],
 ['vh-khac-my',[...AMTU.flatMap(g=>g[1].map(x=>[x[1],/[\s-]/.test(x[1])?'':'word'])),...AMDOC.map(x=>[x[0],'word']),...AMAM.map(x=>[x[3]]),...AMNP.map(x=>[x[1]]),...AMY.filter(x=>x[0]==='my').map(x=>[x[1]]),...AMTAI.map(x=>[x[0]])],'us'],
 ['vh-noi-anh',NOIANH.filter(x=>x.acc==='uk').flatMap(x=>x.cau.map(c=>[c[0]])),'uk'],
 ['vh-noi-my',NOIANH.filter(x=>x.acc==='us').flatMap(x=>x.cau.map(c=>[c[0]])),'us']];

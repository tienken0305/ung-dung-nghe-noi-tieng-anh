// Video của từng sở thích, chia nhóm. Mỗi mục: [tên nhóm, [video]]; video là một dòng đủ [mã YouTube, tên, kênh, giọng, trình độ, độ dài, một câu giới thiệu]
// hoặc chỉ là mã, khi video đó đã có dòng ở nhóm khác hay ở bảng XVD (thich.js). Tên và kênh lấy đúng theo YouTube, không chép lời thoại.
const THVD = {
 'vpop':[
  ['Nghệ sĩ Việt nói tiếng Anh',[
   ['2agqBRCcDgY','Sơn Tùng M-TP Trả Lời Phỏng Vấn Tại Head In The Clouds Los Angeles 2026','Sky Archive','qt','A2','3:01','Sơn Tùng trả lời phỏng vấn ở lễ hội Head In The Clouds.'],
   ['4-W4lfjEWRY','Vietnamese rapper Suboi shows her skills to U.S. President Obama','Đất Khách','qt','B1','3:08','Suboi rap cho Tổng thống Obama nghe ở Sài Gòn.'],
   ['zvoi1sqlO4Q','Suboi - Beats1 Interview by Zane Lowe','Suboi','qt','B1','1:30','Suboi trò chuyện với Zane Lowe.'],
   ['TbeOrqlBT-0',"Wren's Interview on @COLORSxSTUDIOS",'Wren Evans Official','qt','B1','2:01','Wren Evans trả lời phỏng vấn ở COLORS.'],
   ['ao0FMxBXI64','[MIN TV] MIN speaking English, German, Korean, Japanese and Rap…','MIN OFFICIAL','qt','A2','5:16','MIN thử nói bốn thứ tiếng, có tiếng Anh.'],
   ['aXTd7gfXHe4','Thuỳ Tiên nói tiếng Anh hùng biện ở Chung Kết Miss Grand International','Ulearn Ielts Trainer','qt','B1','1:08','Thuỳ Tiên hùng biện ở chung kết Miss Grand.'],
   ['c-ZE1r4tt4Y','VIETNAM, Luong Thuy Linh - Contestant Introduction (Miss World 2019)','Miss World','qt','A2','2:02','Lương Thuỳ Linh tự giới thiệu ở Miss World.'],
   ['KDS232GLY60','Sangeeta - The Vietnamese-origin singer nominated for a Grammy','VTV24','us','B1','2:31','Sangeeta, ca sĩ gốc Việt được đề cử Grammy.']]],

  ['Gốc Việt, hát ở Mỹ',[
   ['xPatMDMmgkY','Thuy on being the first Vietnamese American artist to perform solo at…','CBS LA','us','B1','3:52','thuy, nữ ca sĩ gốc Việt đầu tiên hát ở Coachella.'],
   ['CJWdaeIFL6U','How thuy Made It','Spotify for Artists','us','B1','2:53','thuy kể mình đi lên thế nào.'],
   ['zjO0MOWDj2g','Thuy Gets In Her Emotions At Outside Lands 2022','GRAMMYS','us','B1','1:58','Hỏi nhanh thuy ở lễ hội Outside Lands.'],
   ['8LIHLNIYcMU','COACHELLA!!!! performing as the first viet american female solo artist!','thuy','us','B1','13:13','Nhật ký Coachella do chính thuy quay.'],
   ['p0xYCYvxgnU','keshi Requiem World Tour backstage interview with MTV Asia','keshi updates','us','B1','3:36','keshi nói chuyện ở hậu trường tour Requiem.'],
   ['iuxVC6_0Kgk','Rising Music STAR Keshi Shows Off The BEST Things To Do In Houston Texas!','Whistle','us','B1','7:50','keshi dẫn đi chơi những chỗ anh thích.'],
   ['0egwnfjCNik','How Keshi failed his Vietnamese parents (and got famous).','brokethehabit','us','B1','8:39','Vì sao keshi từng làm bố mẹ thất vọng.']]],

  ['Gốc Việt ở Hollywood',[
   ['G3J_nCZLqfE','Ke Huy Quan Reflects On His Journey From Refugee To Oscar Winner','The View','us','B1','8:17','Ke Huy Quan: từ người tị nạn tới Oscar.'],
   ['G7JZdH0A2kE',"Ke Huy Quan reflects on his family's escape from post-war Vietnam on…",'PBS NewsHour','us','B1','3:45','Ke Huy Quan kể ngày gia đình rời Việt Nam.'],
   ['nDdHyRMmKRI','"Everything Everywhere All at Once" star Ke Huy Quan','CBS Sunday Morning','us','B1','7:25','Ke Huy Quan và bộ phim đổi đời.'],
   ['-bP2j7kDhSY','Kelly Marie Tran - Disney Princess Warrior & Social Media Advice','The Daily Show','us','B1','9:52','Kelly Marie Tran: công chúa Disney và mạng xã hội.'],
   ['5lD_zV0VA5Q','Kelly Marie Tran - Taking on "The Rise of Skywalker" and Ditching Social…','The Daily Show','us','B1','6:00','Kelly Marie Tran nói về Star Wars.'],
   ['LX7MDHC_WtQ','Hong Chau Shares Her Story as a Refugee Coming to America','Late Night with Seth Meyers','us','B1','1:22','Hong Chau kể chuyện gia đình mình sang Mỹ.'],
   ['bUYTY5Bjv64','Hong Chau - "The Instigators"','The Daily Show','us','B1','7:57','Hong Chau nói về phim The Instigators.'],
   ['cH6zBRQsXCk','Lana Condor Returned to her Vietnam Orphanage','SiriusXM','us','B1','5:50','Lana Condor về thăm trại trẻ ở Việt Nam.'],
   ['7o1k1_Inkcg',"Lana Condor Landed 'X-Men' Job In The Middle Of Class",'The Kelly Clarkson Show','us','B1','5:57','Lana Condor được nhận vai X-Men ngay giữa giờ học.'],
   ['UV0oZfFOcF8','Actor Hoa Xuande on his rise in Hollywood, working on "The Sympathizer"','CBS Mornings','au','B1','4:52','Hoa Xuande kể đường tới Hollywood.'],
   ['yixo2P4ym5U',"'The Sympathizer' stars on 'different perspective' of Vietnam War",'TODAY','us','B1','6:30','Dàn diễn viên The Sympathizer nói về phim.'],
   ['aojmxt3NQfc','Why Quynh From The Old Guard Looks So Familiar','Still Watching Netflix','us','B1','5:27','Ngô Thanh Vân trong The Old Guard.']]],

  ['V-pop và bài hát tiếng Anh',[
   ['JHSRTU31T14',"There's No One At All",'Sơn Tùng M-TP Official','qt','B1','3:42',"There's No One At All, Sơn Tùng M-TP."],
   ['niPkap1ozUA','Making My Way','Sơn Tùng M-TP Official','qt','B1','4:18','Making My Way, Sơn Tùng M-TP.'],
   ['SlQR9iu09bQ','Come My Way','Sơn Tùng M-TP Official and Tyga','qt','B1','3:55','Come My Way, Sơn Tùng M-TP và Tyga.'],
   ['bAMAVxG7x_A','See The Light','My Tam','qt','B1','3:53','See The Light, Mỹ Tâm hát trực tiếp.'],
   ['VLezb63S8tA','What Is Vpop: Vietnamese Pop','VPOP ON','us','B1','14:24','V-pop là gì, kể từ đầu.'],
   ['luT2-cZTRpQ',"Viet Nam's music industry gains momentum",'Vietnam Today','qt','B1','5:55','Nhạc Việt đang lớn mạnh thế nào.'],
   ['ucX3VdpuBe8','The Rise of Vietnamese Hip-hop','VICE Indonesia','qt','B1','9:35','Hip-hop Việt đi lên.'],
   ['zPNfn-PeyQE','Bắc Bling (bắc Ninh)','MUSA LOVE L1FE','us','B1','10:46','Khán giả nước ngoài xem Bắc Bling lần đầu.'],
   ['Uosbt4KCcao','German reacts to SƠN TÙNG M-TP','Stephan Baooo','qt','B1','13:05','Một người Đức xem Hãy Trao Cho Anh.']]]],
 'lich-su':[
  ['Việt Nam',[
   ['u8R9MtM42P8','History of Vietnam explained in 8 minutes (All Vietnamese dynasties)','Epimetheus','us','B1','8:10','Lịch sử Việt Nam trong 8 phút.'],
   ['wh-u5lyJVLg','Trung Sisters Rebellion History of Ancient Vietnam','Epimetheus','us','B1','8:01','Khởi nghĩa Hai Bà Trưng.'],
   ['Rf2fSB3JNT8','The Two Sisters Who Kicked an Empire Out of Vietnam','Adam History','us','B1','8:56','Hai chị em đuổi cả một đế chế.'],
   ['vAVYfh2_GTE','The Battle of Dien Bien Phu (ft. Overly Sarcastic Productions)','The Armchair Historian','us','B2','15:05','Trận Điện Biên Phủ kể bằng hình vẽ.'],
   ['dZUmgavuC68','Why France Lost The Battle of Dien Bien Phu 1954','Real Time History','us','B2','22:49','Vì sao Pháp thua ở Điện Biên Phủ.'],
   ['361JXun9SW8','The Vietnam War: Animated History.','Satz History','us','B1','10:07','Chiến tranh Việt Nam bằng hoạt hình.']]],

  ['Thời xa xưa',[
   ['dWq0iC4YqbE','Building The Great Pyramid of Giza','National Geographic UK','us','B1','2:02','Người ta xây Đại kim tự tháp Giza thế nào.'],
   ['Y6EhRwn4zkc','History vs. Cleopatra','TED-Ed','us','B2','4:28','Cleopatra ra trước toà án lịch sử.'],
   ['8bYRy_wZEJI',"The pharaoh that wouldn't be forgotten",'TED-Ed','us','B2','4:34','Vị pharaoh bị người ta muốn xoá tên.'],
   ['2rvLEJrQm7g','A day in the life of an ancient Egyptian doctor','TED-Ed','us','B2','4:34','Một ngày của nữ thầy thuốc Ai Cập cổ.'],
   ['ZsiHrK9DvvQ','A day in the life of an ancient Babylonian business mogul','TED-Ed','us','B2','4:47','Một ngày của bà chủ buôn ở Babylon.'],
   ['ar8S6virCwM','A day in the life of an ancient Athenian','TED-Ed','us','B2','5:02','Một ngày của người Athens cổ.'],
   ['VuMcxthzZk0','History Summarized: The Fall of Rome','Overly Sarcastic Productions','us','B2','13:44','La Mã sụp đổ ra sao.'],
   ['Eq-Wk3YqeH4','History vs. Genghis Khan','TED-Ed','us','B2','6:06','Thành Cát Tư Hãn ra trước toà án lịch sử.'],
   ['wUVvTqvjUaM','The rise and fall of the Mongol Empire','TED-Ed','us','B2','5:01','Đế quốc Mông Cổ thịnh rồi suy.'],
   ['23oHqNEqRyo','What makes the Great Wall of China so extraordinary','TED-Ed','us','B2','4:30','Vì sao Vạn Lý Trường Thành kỳ lạ đến thế.'],
   ['mP5p4QbvPtc',"The incredible history of China's terracotta warriors",'TED-Ed','us','B2','4:32','Đội quân đất nung nằm dưới lòng đất.'],
   ['vn3e37VWc0k','The Silk Road: Connecting the ancient world through trade','TED-Ed','us','B2','5:20','Con đường tơ lụa nối cả thế giới cổ.']]],

  ['Nước Anh, nước Mỹ',[
   ['jNgP6d9HraI','Brief History of the Royal Family','CGP Grey','us','B2','8:38','Lịch sử hoàng gia Anh kể thật nhanh.'],
   ['842OX2_vCic','From Old English to Modern American English in One Monologue','Simon Roper','uk','B2','10:26','Từ tiếng Anh cổ tới tiếng Anh hôm nay trong một bài nói.'],
   ['gzALIXcY4pg','The American Revolution - OverSimplified (Part 1)','OverSimplified','us','B1','15:08','Cách mạng Mỹ, kể vui, phần 1.'],
   ['rtYC2jx1LM0','The American Revolution - OverSimplified (Part 2)','OverSimplified','us','B1','14:41','Cách mạng Mỹ, kể vui, phần 2.'],
   ['_IB0i6bJIjw',"Martin Luther King, Jr.'s \"I Have A Dream\" Speech",'HISTORY','us','B2','4:58','Martin Luther King: "Tôi có một giấc mơ".']]],

  ['Thế kỷ vừa qua',[
   ['TpABdOzmxJY','Titanic 101: National Geographic','National Geographic','us','B1','5:16','Con tàu Titanic.'],
   ['ond6r5pafjw','Who Was Anne Frank?','HISTORY','us','B1','3:33','Anne Frank là ai.'],
   ['LxZkdQfgot8','How one person saved over 2,000 children from the Nazis','TED-Ed','us','B2','5:57','Người phụ nữ cứu hơn 2.000 đứa trẻ.'],
   ['_uk_6vfqwTA','WW2 - OverSimplified (Part 1)','OverSimplified','us','B1','13:46','Thế chiến thứ hai, kể vui, phần 1.'],
   ['fo2Rb9h788s','WW2 - OverSimplified (Part 2)','OverSimplified','us','B1','15:35','Thế chiến thứ hai, kể vui, phần 2.'],
   ['I79TpDe3t2g','The Cold War - OverSimplified (Part 1)','OverSimplified','us','B1','16:04','Chiến tranh Lạnh, kể vui.'],
   ['A9fQPzZ1-hg','The rise and fall of the Berlin Wall','TED-Ed','us','B2','6:26','Bức tường Berlin dựng lên rồi đổ xuống.'],
   ['OCjhCL2iqlQ',"Apollo 11's journey to the moon, annotated",'Vox','us','B1','5:14','Apollo 11 đi lên Mặt Trăng.']]],

  ['Chuyện nhỏ mà hay',[
   ['yqc9zX04DXs','The history of our world in 18 minutes','TED','us','B2','17:41','18 phút kể cả lịch sử thế giới.'],
   ['LaLvVc1sS20','The history of tea','TED-Ed','us','B2','4:58','Lịch sử của trà.'],
   ['xQ156y4TtJs','How humanity got hooked on coffee','TED-Ed','us','B2','5:35','Loài người mê cà phê từ bao giờ.'],
   ['LMt8xm4t7XQ','Why plague doctors wore beaked masks','TED-Ed','us','B2','5:33','Vì sao thầy thuốc đeo mặt nạ mỏ chim.'],
   ['7B0ydm64cV8','The weird history of the internet...','Fireship','us','B2','8:06','Chuyện lạ về Internet.']]]],
 'dia-ly':[
  ['Việt Nam',[
   ['jiQNNKPkE1o','Geography GO! VIETNAM','Geography Now','us','B1','17:05','Geography Now đi Việt Nam.'],
   ['IIKCN5wZeqA',"Why Vietnam Is Quietly Becoming Asia's Next Power",'Geography By Geoff','us','B2','13:11','Vì sao Việt Nam đang lặng lẽ mạnh lên.'],
   ['M2PUn-eFPE8',"Vietnam's Son Doong cave is big enough for a skyscraper to fit inside",'60 Minutes','us','B1','13:06','Hang Sơn Đoòng, đủ chỗ cho cả toà nhà cao tầng.'],
   ['87Jor5G_NBs',"The World's Largest Cave: It Has a Forest, a River, and Clouds Inside",'Ruhi Cenet Documentaries','qt','B1','16:28','Trong hang lớn nhất thế giới có rừng, có sông.'],
   ['SpOWgms2uto',"Vietnam's Ha Long Bay Is a Spectacular Garden of Islands",'National Geographic','us','B1','2:49','Vịnh Hạ Long, vườn đảo giữa biển.']]],

  ['Bản đồ và các nước',[
   ['kIID5FDi2JQ','Why all world maps are wrong','Vox','us','B1','6:00','Vì sao mọi tấm bản đồ đều sai.'],
   ['eTYsIePy5zg','Why every world map is wrong','TED-Ed','us','B2','4:58','Vẽ quả đất tròn lên giấy phẳng.'],
   ['nf9k0YVH-Mk','The Tiny Sea No One Can Conquer','Map Men','uk','B2','15:05','Vùng biển bé tí không ai chiếm được.'],
   ['pJU-KYMREbQ','Internet Vs Ocean: the essential wires we never think about','Map Men','uk','B2','10:19','Dây cáp dưới đáy biển mang Internet tới bạn.'],
   ['IiQMgKOh8e4','How the Geography of the US is Weirder Than You Think','RealLifeLore','us','B1','6:17','Địa lý nước Mỹ lạ hơn bạn nghĩ.'],
   ['iQnhoYc2QTg','Geography Now! Cuba','Geography Now','us','B1','8:36','Đất nước Cuba.'],
   ['j3XpfBChLyk','Geography Now! Japan','Geography Now','us','B1','16:20','Đất nước Nhật Bản.'],
   ['8D3IUtgL754','The Geographic Problem With Japan','Geography By Geoff','us','B2','15:16','Cái khó của Nhật Bản nằm ở địa lý.'],
   ['mpyFspzfy08',"The World's Smallest Countries Explained",'The Geography Bible','us','B1','9:42','Những nước nhỏ nhất thế giới.'],
   ['JH9baH2i0VE','The strategic significance of Greenland explained','ABC News In-depth','au','B2','9:58','Vì sao ai cũng để ý tới Greenland.'],
   ['KgsxapE27NU',"The World's Shortcut: How the Panama Canal Works",'Wendover Productions','us','B1','11:23','Kênh đào Panama chạy thế nào.'],
   ['zCx7_VzR1Ho','How the Panama Canal Was Built','HISTORY','us','B1','10:12','Người ta đào kênh Panama ra sao.']]],

  ['Thiên nhiên dữ dội',[
   ['DrwYtGf40hA',"Why there's a ring of natural disasters around the Pacific",'Vox','us','B1','6:35','Vành đai lửa quanh Thái Bình Dương.'],
   ['QT-VO1uRanM','All The Ways Mt. Everest Can Kill You','WIRED','us','B1','8:41','Everest có thể giết bạn bằng những cách nào.'],
   ['daV-tMnZeIw','What happens to your body at the top of Mount Everest','TED-Ed','us','B2','5:12','Cơ thể ra sao trên đỉnh Everest.'],
   ['Qxby1J5bnPQ','Is the Amazon Rainforest disappearing?','TED-Ed','us','B2','5:04','Rừng Amazon có đang biến mất.'],
   ['X3uT89xoKuc','Antarctica: Destination World','Nat Geo Kids','us','A2','2:58','Nam Cực, kể cho trẻ em.'],
   ['Z5VRoGTF60s','The Arctic vs. the Antarctic','TED-Ed','us','B2','4:25','Bắc Cực khác Nam Cực chỗ nào.'],
   ['ZQP-7BPvvq0','When the Sahara Was Green','PBS Eons','us','B2','8:35','Ngày sa mạc Sahara còn xanh.'],
   ['tUaN_tki82o',"Iceland's Volcanic World",'National Geographic','us','B1','6:16','Thế giới núi lửa ở Iceland.'],
   ['L21xIU4tNM0',"Why Iceland's Latest Volcanic Eruption Looks So Different",'The Wall Street Journal','us','B1','4:21','Núi lửa Iceland phun lần mới nhất.'],
   ['GE-lAftuQgc','The Ocean is Way Deeper Than You Think','RealLifeLore','us','B1','6:36','Biển sâu hơn bạn nghĩ rất nhiều.'],
   ['UwVNkfCov1k','This Incredible Animation Shows How Deep The Ocean Really Is','Insider Tech','us','A2','3:29','Biển sâu cỡ nào, xem là hiểu.']]]],
 'chinh-tri':[
  ['Cuba và Mỹ',[
   ['CB_v935laSk','The US and Cuba: How we got here','BBC News','uk','B2','10:00','BBC kể vì sao Mỹ và Cuba tới nước này.'],
   ['FpDSvBf6Jlk',"Timeline: A history of US-Cuba tensions from 1959 to Trump's blockade",'Associated Press','us','B1','4:41','Dòng thời gian căng thẳng Mỹ và Cuba từ 1959.'],
   ['chYBlArm9Ao','A brief history of America and Cuba','Vox','us','B1','6:14','Tóm tắt lịch sử Mỹ và Cuba.'],
   ['bwWW3sbk4EU','The history of the Cuban Missile Crisis','TED-Ed','us','B2','4:52','Khủng hoảng tên lửa Cuba.'],
   ['UXUsyBf8sQU','Why did Trump launch military strikes on Cuba?','Reuters','us','B2','10:19','Reuters: vì sao Mỹ đánh vào Cuba.'],
   ['MySk_7lEab4','Trump faces mounting questions over Cuba strikes','Reuters','us','B2','9:03','Reuters: những câu hỏi sau vụ Cuba.'],
   ['H6xSAhszuDM','US strikes Cuba: What happens next?','DW News','qt','B2','16:04','DW: chuyện gì có thể xảy ra tiếp.'],
   ['PZflsFgS9ck','Full Trump speech at Cuba strike press conference explains why US…','USA TODAY','us','B2','10:37','Ông Trump nói tại buổi họp báo về Cuba.'],
   ['JIxQ_oqbkms','What we know about U.S. strikes on Cuba','ABC7','us','B1','2:40','Những gì đã biết về vụ Cuba, bản tin ngắn.']]],

  ['Donald Trump và nước Mỹ',[
   ['mEtLMEV_OmM',"Highlights from Trump's second inaugural address",'POLITICO','us','B2','3:03','Những đoạn chính trong diễn văn nhậm chức lần hai của ông Trump.'],
   ['OTu6OrjSang','Trump vs. the world order','DW News','qt','B2','18:47','Ông Trump và trật tự thế giới.'],
   ['tVfEwXw1jXY','2026 Midterms, explained.','Brut America','us','B1','13:42','Bầu cử giữa kỳ 2026 là gì.'],
   ['9TkNG9i3EiQ','Everything You Need to Know About the 2026 US Midterm Elections','New York Post','us','B1','3:13','Bầu cử giữa kỳ 2026, bản ngắn.'],
   ['d9FVB6-7BN0','FULL SPEECH: Kamala Harris delivers concession speech','ABC7','us','B2','11:29','Bà Kamala Harris phát biểu sau khi thua cử.'],
   ['efG56KcQj0Q','Barack Obama & Anthony Bourdain Have Dinner','HBO Max','us','B1','5:09','Ông Obama ăn bún chả ở Hà Nội.'],
   ['BW6hxlThB_o',"What's Inside of the White House?",'Jared Owen','us','B1','6:09','Bên trong Nhà Trắng có gì.'],
   ['F-JFlEEjqCw',"Secrets of US President's $3.2 Billion Air Force One",'Xplained','us','B1','8:14','Chuyên cơ Air Force One.'],
   ['TcSpBAZvMhI','A Week in the Life of a US President','Wendover Productions','us','B2','20:19','Một tuần của Tổng thống Mỹ.']]],

  ['Chiến sự',[
   ['AX_-hirzdcg',"The Ukraine war looked very different in 2026. Here's why",'Guardian News','uk','B2','5:09','Chiến sự Ukraine năm 2026 khác trước thế nào.'],
   ['rlXIIhlIe4Q','Where the Russia-Ukraine war stands as Trump holds call with Putin amid…','CBS News','us','B1','5:11','Chiến sự Nga và Ukraine đang tới đâu.'],
   ['O_5a8LR0XZY','Volodymyr Zelensky on losing time with family and his dream after the war…','The Telegraph and Ukraine: The Latest','qt','B1','11:13','Ông Zelensky nói về gia đình và ước mơ.'],
   ['NcUIuhY4lwg','Can Europe become a superpower? EU vs. US and China','DW News','qt','B2','13:40','Châu Âu có thành siêu cường được không.'],
   ['7CRgQTIioCQ','How Iran and the US went from friends to bitter foes - BBC Africa','BBC News Africa','uk','B2','12:49','Iran và Mỹ từ bạn thành thù.'],
   ['d8uHnOCWzDs','Why did US and Israel attack Iran?','BBC News','uk','B2','4:41','Vì sao Mỹ và Israel đánh Iran.'],
   ['wUGFsjjH_II',"How Yemen fits into Saudi Arabia and Iran's rivalry",'BBC News','uk','B2','12:40','Yemen giữa Ả Rập Xê Út và Iran.']]],

  ['Hiểu chính trị từ đầu',[
   ['HuFR5XBYLfU','How is power divided in the United States government?','TED-Ed','us','B2','3:50','Quyền lực ở Mỹ chia làm ba.'],
   ['W9H3gvnN468','Does your vote count? The Electoral College explained','TED-Ed','us','B2','5:22','Người Mỹ bầu Tổng thống thế nào.'],
   ['RAMbIz3Y2JA','An introduction to Parliament','UK Parliament','uk','B1','8:26','Quốc hội Anh làm việc ra sao.'],
   ['2C3Gg7IBxdg',"UK Prime Minister Andy Burnham Answers The Web's Most Searched Questions",'WIRED','uk','B1','9:54','Thủ tướng Anh Andy Burnham trả lời câu hỏi trên mạng.'],
   ['SaAmfiJtV4I','United Nations - explained l CBC Kids News','CBC Kids News','ca','A2','2:31','Liên Hợp Quốc là gì, kể cho trẻ em.'],
   ['JGc3v56_ZZY','What is NATO?: CNBC Explains','CNBC International','us','B1','3:36','NATO là gì.'],
   ['BSdEiOYvKpE','What are tariffs, and how do they work?','TED-Ed','us','B2','5:40','Thuế quan là gì, ai trả.'],
   ['4j_dejvxV0M','How Vietnam Was Able To Forgive America','Rice Degree','us','B1','8:35','Vì sao Việt Nam tha thứ được cho Mỹ.']]]],
 'dau-tu':[
  ['Vàng',[
   ['CelIpn03m1w','Why gold is so valuable 6 Minute English','BBC Learning English','uk','B1','6:29','Vì sao vàng quý đến thế, bài 6 phút của BBC.'],
   ['QCQ_d0NOF4g','Why Gold Is So Expensive','Business Insider','us','B1','6:29','Vì sao vàng đắt.'],
   ['uhZW4Rofa3Y',"Gold isn't rare. So why is it valuable?",'Verge Science','us','B1','10:30','Vàng không hiếm, sao vẫn quý.'],
   ['18yIHCSemhs','What Makes Gold So Valuable?','Seeker','us','B1','3:35','Điều gì làm nên giá của vàng.'],
   ['7UdTXIFLw-4',"GOLD: How It's Made",'Discovery UK','uk','B1','4:56','Vàng được làm ra thế nào.'],
   ['-mbKzYZzqis','Making a PERFECT 10 Kilogram Gold Bar','TraxNYC Diamond Jewelry','us','B1','14:46','Đúc một thỏi vàng 10 cân.'],
   ['W8CRa731N4o','How 99% Pure Gold is Made - Inside Secret Gold Factory','Beyond Facts','us','B1','10:31','Bên trong nhà máy tinh luyện vàng.'],
   ['u8XpObQqb9c','Gold hits record high as global risks drive rush to safe haven','BBC News','uk','B2','2:39','BBC: vàng lập đỉnh vì thế giới bất ổn.'],
   ['mi0nnOla8wQ','Gold Could Touch Ceiling of $4,200, Says Broker Garner','Bloomberg Television','us','B2','4:57','Một nhà môi giới đoán về giá vàng.'],
   ['WADrihZtckk','Why Central Banks Are Shifting To Gold','WION','qt','B1','2:18','Vì sao ngân hàng trung ương mua vàng.']]],

  ['Bắt đầu đầu tư',[
   ['p7HKvqRI_Bo','How does the stock market work?','TED-Ed','us','B2','4:30','Thị trường chứng khoán chạy thế nào.'],
   ['CMQLdJa64Wk','How do investors choose stocks?','TED-Ed','us','B2','5:02','Nhà đầu tư chọn cổ phiếu ra sao.'],
   ['qO3v3F31Vow','What Are Index Funds?','Charles Schwab','us','B1','4:49','Quỹ chỉ số là gì.'],
   ['O5Qb_PGpeFE','How to Invest for Beginners','Your Rich BFF','us','B1','7:46','Người mới bắt đầu từ đâu.'],
   ['bEElvs_5byk','How to invest as a beginner (and everything to do BEFORE that!)','Miki Rai','us','B1','15:32','Trước khi đầu tư, làm gì đã.'],
   ['wf91rEGw88Q','What Is Compound Interest?','Investopedia','us','B1','2:00','Lãi kép là gì.'],
   ['XjTQW4efqQc',"Kevin O'Leary Explains Compound Interest With A Piggy Bank",'CNBC Make It','us','A2','1:26','Lãi kép giải thích bằng con heo đất.'],
   ['JP__utZQLb8','How To Save $10K Effortlessly: 8.5 Saving Tips','Vincent Chan','us','B1','13:46','8 cách để dành tiền dễ làm.'],
   ['9QbwphRMZnA','Real Estate vs. Stock Market - Which One Will Make Me More Money?','The Ramsey Show Highlights','us','B1','9:32','Mua nhà hay mua cổ phiếu.']]],

  ['Người giàu nói gì',[
   ['Tr6MMsoWAog','Warren Buffett shares advice on becoming successful','Yahoo Finance','us','B1','8:53','Warren Buffett khuyên người trẻ.'],
   ['-LzzZBevXI0',"Warren Buffett's Advice for Young People Who Want to Be Rich",'Success Secrets TV','us','B1','9:18','Buffett: muốn giàu thì làm gì.'],
   ['6JjOk78sxI8',"Charlie Munger's Life Advice: Let Go of Things That Don't Matter",'YAPSS','us','B1','3:08','Charlie Munger dạy cách buông bớt.'],
   ['__msRgEFFXo','Paul Tudor Jones: 2027 is going to be really…','CNBC Television','us','B2','8:11','Paul Tudor Jones nói về năm 2027.']]],

  ['Tiền chạy thế nào',[
   ['opxrty7fIvU','How The Economic Machine Works Part 3','Principles by Ray Dalio','us','B2','4:54','Cỗ máy kinh tế, Ray Dalio kể.'],
   ['BB2r_eOjsPw','Principles for Dealing with the Changing World Order (5-minute Version)…','Principles by Ray Dalio','us','B2','4:53','Trật tự thế giới đang đổi, bản 5 phút.'],
   ['zIbNJCSCEjk','INFLATION, Explained in 6 Minutes','Johnny Harris','us','B1','8:44','Lạm phát là gì, 6 phút là hiểu.'],
   ['UMAELCrJxt0','What is Inflation?','The School of Life','uk','B2','8:01','Lạm phát theo cách kể của The School of Life.'],
   ['IxxBuFTmtxs','Steve Ballmer Explains: The Federal Reserve','USAFacts','us','B1','13:52','Ngân hàng trung ương Mỹ làm gì.'],
   ['b3__nZ1Lb1Q','Financial expert breaks down what interest rate hike means for you','CBS New York','us','B1','3:15','Lãi suất tăng thì mình bị gì.'],
   ['KE-WJevx-7c',"The 2008 Financial Crisis Explained Like You're 5",'Crayon Capital','us','B1','13:26','Khủng hoảng 2008 kể cho trẻ lên năm.'],
   ['37TL_N9Rjx8',"What EXACTLY Happens When You Mine A Bitcoin - Explained Like You're Five","Explaining Tech Like You're Five",'us','B1','12:35','Đào Bitcoin thật ra là làm gì.']]]],
 'nha-dat':[
  ['Giá nhà',[
   ['bqdPtjxzQaE','Why Nobody Can Afford a Home Anymore','Explains 101','us','B1','13:43','Vì sao không ai mua nổi nhà nữa.'],
   ['xpEBcSE9Ipc','A Short Story About Why You Cannot Buy A House','Economics Explained','us','B1','12:07','Chuyện ngắn: vì sao bạn không mua được nhà.'],
   ['rANtRuIFZf8','Real Estate Expert Answers US Housing Crisis Questions','WIRED','us','B1','17:04','Chuyên gia trả lời về khủng hoảng nhà ở Mỹ.'],
   ['oG5MTh9aY74','BIG GAINS: Housing market expected to BOOM in 2027','Fox News Clips','us','B2','5:51','Thị trường nhà Mỹ năm 2027, một ý kiến.'],
   ['Qhwk3O6JHZk',"Inside China's Property Crisis",'Bloomberg Originals','us','B2','8:54','Khủng hoảng nhà đất ở Trung Quốc.'],
   ['6krCT8NtVJ4','Vietnam Real Estate Makes ZERO Sense!','Duong Global Business Consulting Group','us','B1','9:59','Giá nhà ở Việt Nam qua mắt người nước ngoài.']]],

  ['Mua và thuê',[
   ['zOHJUVSAeDw','How Do You Actually Buy a House?','Two Cents','us','B1','5:48','Mua nhà thật ra làm thế nào.'],
   ['991Sw9U9nQU','How to Buy a House in 2026 Step By Step - ALL First Time Buyers Need to…','Shaheedah Hill','us','B1','13:14','Mua căn nhà đầu tiên, từng bước.'],
   ['CBIJwb37O_4','What are Mortgages?','Wall Street Survivor','us','B1','2:57','Vay mua nhà là gì.'],
   ['engzD-d8IOY','What To Expect During The Mortgage Process','Win The House You Love','us','B1','6:28','Vay mua nhà gồm những bước nào.'],
   ['7P2aJ6oFyGo','How To Negotiate Real Estate Price','Kris Krohn','us','B1','8:44','Trả giá khi mua nhà.'],
   ['53zj0d4zLNI','Negotiation Mistakes Home Buyers Should Avoid','Javier Vidana','us','B1','15:21','Những lỗi trả giá nên tránh.'],
   ['q5aXFIJLxXo','Everything You Need To Know About Renting Your First Apartment: A…','Step','us','B1','8:53','Thuê căn hộ đầu tiên cần biết gì.'],
   ['rBCZ4yMT3zE','First Apartment Things To Know! expenses, checklist, search process','Hannah Ashton','us','B1','11:37','Danh sách trước khi dọn vào nhà thuê.'],
   ['btuJgi0qaeo','A Day in the Life of a Real Estate Agent','Indeed','us','A2','4:50','Một ngày của người môi giới nhà.']]],

  ['Vào nhà người ta xem',[
   ['eewE0vQAh4g',"Inside Julianne Moore's Rooftop NYC Home",'Architectural Digest','us','B1','11:38','Nhà sân thượng của Julianne Moore ở New York.'],
   ['v293iGJ2PVY',"Inside John Legend & Chrissy Teigen's Serene Family Home",'Architectural Digest','us','B1','17:00','Nhà của John Legend và Chrissy Teigen.'],
   ['5WH-PSs9hI8',"Inside RuPaul's Fabulous Beverly Hills Mansion",'Architectural Digest','us','B1','11:23','Biệt thự của RuPaul ở Beverly Hills.'],
   ['NOVFh-zgCvY','Touring a $218,000,000 Florida Mega Mansion on a Private Island','Erik Van Conover','us','B1','18:13','Biệt thự 218 triệu đô ở Florida.'],
   ['P2oHQpKgz_o','a tour of our London apartment','Arden Rose','us','B1','11:05','Một căn hộ ở London.'],
   ['HJ2zHr3k4OM','A Cozy Fall Apartment in New York City','Pretty in the Pines','us','B1','17:01','Căn hộ mùa thu ấm cúng ở New York.'],
   ['i13gysH3ww4','My Unbelievable $1,250 New York City Apartment Tour','Brett Conti','us','B1','15:45','Căn hộ New York giá thuê không tưởng.'],
   ['pfU-1XMxrxI','How an Interiors Journalist Made Her Small Flat Feel Considered and…','The Sunday Times Style','uk','B2','8:49','Làm căn hộ nhỏ trông rộng ra.']]],

  ['Nhà nhỏ, sửa nhà',[
   ['PXE2hmtzXdc','The Top Tiny Homes of 2026!','Living Big In A Tiny House','us','B1','15:53','Những ngôi nhà tí hon đẹp nhất năm.'],
   ['Ts4PML3oCpg','Our Own Tiny House Revisited - And Some Very Exciting News!','Living Big In A Tiny House','us','B1','16:10','Thăm lại ngôi nhà nhỏ của chính mình.'],
   ['avg9Y9ooxko','No Loft! Our Spacious Tiny Home Tour For Aging in Place','Tiny House Giant Journey','us','B1','14:47','Nhà nhỏ mà không cần gác.'],
   ['5KSsRWWtibA','Studio Apartment Makeover Ideas - IKEA Home Tour (Episode 109)','IKEA USA','us','A2','3:24','IKEA làm mới một căn hộ một phòng.'],
   ['SNz3aP4X8_s','Small apartment storage ideas (+IKEA hacks)','cloudyhills','us','B1','8:39','Mẹo cất đồ cho căn hộ nhỏ.']]]],
 'ai':[
  ['Mới nhất',[
   ['2esNdX4-djY',"AI Trends 2027: What's Next for AI Agents & Agentic AI?",'IBM Technology','us','B2','17:33','Xu hướng AI năm 2027.'],
   ['O3gYyCB2n9o',"Researchers studied AI layoffs. Here's their warning.",'BBC Global','uk','B2','10:18','Người ta nghiên cứu chuyện mất việc vì AI.'],
   ['S3NO9K2mSmU','Dario Amodei: The 60 Minutes Interview','60 Minutes','us','B2','13:41','Dario Amodei trả lời 60 Minutes.'],
   ['hQR_VJF6ukk','Extended interview: Dario Amodei','CBS Sunday Morning','us','B2','23:47','Bài phỏng vấn dài với Dario Amodei.'],
   ['TxyayEjTiZQ',"AI is not a new species, it's software: Nvidia CEO Jensen Huang",'CNN','us','B2','10:42','Jensen Huang: AI không phải một loài mới.'],
   ['hf9FpE1YB8M','OpenAI CEO Sam Altman on AI, the Future of Work & Human Potential','Operation HOPE','us','B2','22:01','Sam Altman nói về tương lai của công việc.'],
   ['DWMZYqS79VA','Demis Hassabis: How AI Solves Impossible Problems','Intelligence Squared','uk','B2','13:54','Demis Hassabis: AI giải bài toán tưởng không thể.'],
   ['8VaxRMgN2EM',"'We can create beings that aren't the results of evolution': Hinton on AI",'ABC News','uk','B2','10:48','Geoffrey Hinton nói về những sinh thể mới.'],
   ['IZMjJGi4YhI',"'Godfather of AI' on the \"not unreasonable\" 10% chance AI could kill all…",'BBC Politics','uk','B2','6:33','"Cha đỡ đầu của AI" nói về rủi ro.'],
   ['HdI_aYzgJIg','Personal Agents, Clearly Explained','Jeff Su','us','B1','15:21','Trợ lý AI riêng là gì.']]],

  ['Hiểu AI từ đầu',[
   ['uMzUB89uSxU','What is Artificial Intelligence?','Simplilearn','us','B1','4:45','AI là gì, 5 phút.'],
   ['LPZh9BOjkQs','Large Language Models explained briefly','3Blue1Brown','us','B2','7:58','Mô hình ngôn ngữ lớn, giải thích ngắn.'],
   ['5sLYAQS9sWQ','How Large Language Models Work','IBM Technology','us','B1','5:34','Máy trò chuyện hiểu chữ thế nào.'],
   ['67_aMPDk2zw','LLM Explained: What is LLM','codebasics','qt','B1','4:17','Mô hình ngôn ngữ, giải thích bằng tranh.'],
   ['jmmW0F0biz0','Neural Networks Explained in 5 minutes','IBM Technology','us','B1','4:32','Mạng nơ ron trong 5 phút.'],
   'bSvTVREwSNw',
   ['vtEMMdJ3xIk','From Zero to Your First AI Agent in 6 Minutes','Futurepedia','us','B1','6:57','Tự làm một trợ lý AI trong 6 phút.'],
   ['gg7WjuFs8F4','AlphaFold: The making of a scientific breakthrough','Google DeepMind','uk','B2','7:55','AlphaFold, cú đột phá của khoa học.'],
   ['40riCqvRoMs','How we teach computers to understand pictures','TED','us','B2','18:03','Dạy máy hiểu bức ảnh, Fei-Fei Li kể.'],
   ['y8NtMZ7VGmU','With Spatial Intelligence, AI Will Understand the Real World','TED','us','B2','15:12','AI rồi sẽ hiểu thế giới thật.']]],

  ['AI ngoài đời',[
   ['8nwBjW9Ja9Q','Are consumers ready for humanoid robots?','Financial Times','uk','B2','5:11','Người ta đã sẵn sàng cho robot hình người chưa.'],
   ['-WLDlulHV-4','How The Tesla Bot Will Take Over in 2027','The Tesla Space','us','B1','11:24','Robot của Tesla.'],
   ['N6--id0Up7c',"Exclusive: Ride-Along Inside Aurora's Self-Driving Semitruck",'CNBC','us','B1','3:36','Ngồi thử xe tải tự lái.'],
   ['8Nu36Rwxz_0','The $8.6B Startup Trying to Beat Waymo Without Maps','The Wall Street Journal','us','B2','5:29','Xe tự lái không cần bản đồ.'],
   ['73jXmuClmc4','FULLY Self-driving Cars Are Finally Here','Top Gear Tech and Top Gear','uk','B1','15:50','Xe tự lái hẳn đã tới.'],
   ['WPWZ8tqrd3Y','How AI is being used in medical research','Claude','us','B2','8:32','AI giúp nghiên cứu y học thế nào.'],
   ['c55CBQuGvnc','AI is Changing What It Means to Be a Doctor: Are We Ready','TEDx Talks','us','B2','9:07','AI đổi nghề bác sĩ ra sao.'],
   ['cJfKqKEyw1o','AI is Coming for Your Job. Now What?','TED','us','B2','15:28','AI lấy mất việc rồi thì sao.'],
   ['wSuWuPUTC10','Every Generation Thinks This Time Is Different: The AI Job Myth','IBM Technology','us','B1','12:46','Thế hệ nào cũng tưởng lần này khác.'],
   ['ERjwxuIH8GM','I Wore The AI Glasses CEOs Are Secretly Using For 30 Days','Jensen Tung','us','B1','9:18','Đeo kính AI suốt 30 ngày.'],
   ['gNWatVuaGSA','Are Smart Glasses Worth It After a Month?','Tech Gear Talk','us','B1','8:31','Kính thông minh sau một tháng.'],
   ['v6bqRIjwddE','AI Video Generators Ranked from Worst to Best (2026)','Youri van Hofwegen','qt','B1','19:13','Xếp hạng các công cụ làm video bằng AI.']]]],
 'huyen-hoc':[
  ['Cung hoàng đạo',[
   ['6fvu2Af1dSE','Every Zodiac Sign Explained','EverythingProfessor','us','B1','15:21','Đủ mười hai cung hoàng đạo.'],
   ['AUdxh5HgMW8','FIRE Signs of the Zodiac and Personality Traits','Zodiac Talks','us','B1','4:22','Ba cung lửa: Bạch Dương, Sư Tử, Nhân Mã.'],
   ['8-UOtMgEH-0','Which Do I Watch? My Sun Moon Rising or Venus sign?','Soulful Revolution','us','B1','7:50','Xem cung nào: Mặt Trời, Mặt Trăng hay cung mọc.'],
   ['eBIS17Va9sA','The Zodiac Constellations: Crash Course Kids .1','Crash Course Kids','us','A2','4:09','Mười hai chòm sao trên trời.'],
   ['cVna6dhrEMc','Does Astrology Work?','Sadhguru','qt','B1','7:31','Chiêm tinh có đúng không, Sadhguru nói.'],
   ['oH2UWiUbpjE',"Astrology isn't science, but your horoscope is more real than you think",'Quartz','us','B2','10:00','Tử vi không phải khoa học, sao vẫn thấy đúng.'],
   ['ESYo1IqIuV4','The Barnum Effect - Why Do People Believe In Horoscopes?','The Infographics Show','us','B1','6:23','Vì sao đọc tử vi ai cũng thấy giống mình.']]],

  ['Bát tự, tử vi',[
   ['5z6KxagYYyY','What is BaZi (Chinese Astrology)?','Joey Yap','qt','B1','12:48','Bát tự là gì.'],
   ['Ps9jPFU5048','Every Part of a BaZi Chart - Explained','Joey Yap','qt','B1','8:21','Từng ô trong lá số bát tự.'],
   ['cdGmjCYRjdg','BaZi Four Pillars Explained: Year, Month, Day and Hour in Plain English','Bloom Chart','us','B1','16:23','Bốn trụ: năm, tháng, ngày, giờ sinh.'],
   ['Gz6aGoFOfmw','Ziwei: The Purple Star at the Center of Your Chart','AlphaInceptions','us','B1','4:02','Sao Tử Vi ở giữa lá số.'],
   ['Ye8i_Sh6hw0','A Simple Model that Changes Everything About How Luck Affects You','Joey Yap','qt','B1','9:16','Vận may đến và đi thế nào.']]],

  ['Tuổi con giáp',[
   ['Kxg0_EpOcWs','The Chinese zodiac, explained','TED','qt','B1','6:05','Mười hai con giáp, kể trong 6 phút.'],
   ['may2s9j4RLk','The myth behind the Chinese zodiac - Megan Campisi and Pen-Pen Chen','TED-Ed','us','B2','4:23','Truyền thuyết về mười hai con giáp.'],
   ['vtm3SUTZA70','2027 Year of the Fire Goat: Which Animal Signs Will Be the Luckiest?','Joey Yap','qt','B1','9:53','Năm 2027 Đinh Mùi hợp tuổi nào.'],
   ['Xw9qhRHWd-o','Year of the Fire Goat: Which zodiac signs will be luckiest in 2027? Coach…','Bilyonaryo News Channel','qt','B1','24:22','Năm Mùi, tuổi nào gặp may.']]],

  ['Phong thuỷ, bài, chỉ tay',[
   ['XfDcAgsXOS0',"Feng Shui Made Easy: Beginner's Guide To Harmonizing Your Home (Feng Shui…",'Julie Khuu','us','B1','17:17','Phong thuỷ cho người mới.'],
   ['0iwsKDxIqdg','How Does A Good Feng Shui House Look Like? Easy Feng Shui Tips To…','Joey Yap','qt','B1','9:53','Nhà phong thuỷ tốt trông thế nào.'],
   ['J3UxROqbYGY','How To Read All 78 Tarot Cards in 30 Minutes!! EASIER Than You Think!','Spot On Psychic Readings by Tammy','us','B1','24:19','Đọc 78 lá bài tarot.'],
   ['77H7rUGQVSE','How to Do a Palm Reading','Howcast','us','B1','7:50','Xem chỉ tay từng bước.'],
   ['oQUBRP2Uyio','How to Read Palms','Howcast','us','B1','2:26','Xem chỉ tay bản ngắn.'],
   ['K3_S3QJDiTU','Numerology: Life Path # 5 - Adventurous and Free','Fatebrew Tarot','us','B1','8:13','Thần số học: số chủ đạo 5.']]],

  ['Âm dương, giấc mơ, điều kiêng',[
   ['ezmR9Attpyc','The hidden meanings of yin and yang','TED-Ed','us','B2','4:10','Ý nghĩa ẩn sau âm và dương.'],
   ['6gIMVxFen_A','The Deep Meaning Of Yin & Yang','Einzelgänger','qt','B2','11:13','Âm dương nói gì về cuộc sống.'],
   ['s_TGkDcjBqI','The Chinese myth of the forbidden lovers','TED-Ed','us','B2','5:10','Chuyện Ngưu Lang Chức Nữ.'],
   ['quOdF1CAPXs','Where do superstitions come from?','TED-Ed','us','B2','5:11','Mê tín từ đâu mà ra.'],
   ['Ls6xQRl_s8g','The Craziest Superstitions in the World','The Infographics Show','us','B1','5:48','Những điều kiêng lạ nhất thế giới.'],
   ['2W85Dwxx218','Why do we dream?','TED-Ed','us','B2','5:38','Vì sao ta nằm mơ.'],
   ['XK4yjmApcHo','The Strange Science of Why We Dream','Be Smart','us','B1','15:02','Khoa học lạ lùng về giấc mơ.']]]],
 'the-thao':[
  ['Tennis',[
   ['r2JR4LHF_2Q','Roger Federer Stuns With Brilliant Speech At Dartmouth Graduation Ceremony','Mint','qt','B1','3:49','Roger Federer nói trước sinh viên Dartmouth.'],
   ['mFE2bPtJhjI','Rafael Nadal On His Rivalry With Roger Federer','Letterman','qt','B1','7:17','Rafael Nadal kể về Federer.'],
   ['-8L8o9aPCcg','2018 US Open Press Conference: Rafael Nadal (English)','US Open Tennis Championships','qt','B1','10:03','Nadal họp báo ở US Open.'],
   ['zWluaKRyeQw',"Novak Djokovic Answers the Web's Most Searched Questions",'WIRED','qt','B1','11:03','Djokovic trả lời câu hỏi trên mạng.'],
   ['HY5EPQe9EPs','Tennis giants Sinner and Alcaraz talk rivalry, friendship','CNN','qt','B1','5:25','Sinner và Alcaraz: vừa là bạn vừa là đối thủ.'],
   ['veOVwAHHvkc','ATP Players ask questions to Carlos Alcaraz','ATP Tour','qt','A2','3:44','Các tay vợt hỏi Alcaraz.'],
   ['cAnuc-jmlR8','Serena Williams Debunks Every Tennis Myth','Glamour','us','B1','6:53','Serena Williams bóc những điều đồn về tennis.'],
   ['Kz1j-xFoE6k','Serena Williams on Evolving Away from Tennis and Her Book The Adventures…','The Tonight Show Starring Jimmy Fallon','us','B1','6:26','Serena Williams rời sân đấu.']]],

  ['Bóng rổ',[
   ['1pJMbQtdqZc','Victor Wembanyama: The 60 Minutes Interview','60 Minutes','qt','B1','13:12','Victor Wembanyama trên 60 Minutes.'],
   ['qU3GuO-2rk0',"Stephen Curry Answers The Web's Most Searched Questions",'WIRED','us','B1','11:05','Stephen Curry trả lời câu hỏi trên mạng.'],
   ['OuOkS2tm89k','Stephen Curry Replies to Fans on the Internet','GQ','us','B1','9:34','Stephen Curry đáp lời fan.'],
   ['TD1QbG5Xdp0','LeBron James Postgame Interview','NBA','us','B1','12:50','LeBron James sau trận chung kết.'],
   ['G7QspzZIpCY',"Inside LeBron and Savannah James's Home, Full of Wonderful Objects",'Vogue','us','B1','11:48','Vào nhà LeBron James.'],
   ['wYjp2zoqQrs','The Rules of Basketball - EXPLAINED!','Ninh Ly','uk','A2','5:01','Luật bóng rổ, 5 phút là hiểu.']]],

  ['Đua xe, võ, chạy',[
   ['A_D0tt9Sq10',"Lewis Hamilton's guide to being a Londoner",'Esquire UK','uk','B1','6:53','Lewis Hamilton chỉ cách sống ở London.'],
   ['0PdtS98IlcM','Lewis Hamilton Goes Full Send While Eating Spicy Wings','First We Feast','uk','B1','23:07','Lewis Hamilton ăn cánh gà cay.'],
   ['VybzXU1dYk4',"A Beginner's Guide To Formula 1",'FORMULA 1','uk','B1','6:09','Đua xe Công thức 1 cho người mới.'],
   ['SSdsncLXLYs','Formula 1, Explained for Rookies','Cleo Abram','us','B1','12:58','Công thức 1 giải thích thật dễ.'],
   ['SlvMGjM7iAY','ISRAEL ADESANYA: Sundae Conversation with Caleb Pressley','Sundae Conversation','qt','B1','4:43','Israel Adesanya nói chuyện vui.'],
   ['xBfQW0tvnig','Muhammad Ali Most Life Changing Interview In Newcastle (1977)','MWPS2','us','B2','9:30','Muhammad Ali: bài phỏng vấn đổi đời người nghe.'],
   ['Jv0qjWsXgP8','1965 _ Bruce Lee - Interview','BRUCE LEE MANIA','us','B1','8:08','Lý Tiểu Long phỏng vấn năm 1965.'],
   ['FnfryZmTytI',"10 Things Marathoner Eliud Kipchoge Can't Live Without",'GQ','qt','B1','7:29','Eliud Kipchoge khoe mười món không rời.'],
   ['UvPKkGXERi4',"Usain Bolt Can't Go Anywhere Without Racing Someone",'The Jonathan Ross Show','qt','B1','8:22','Usain Bolt đi đâu cũng bị thách chạy.']]],

  ['Thế vận hội',[
   ['ao4fEglWqms',"Michael Phelps Opens Up About Struggles With Anxiety: 'I Didn't Want To…",'TODAY','us','B1','10:02','Michael Phelps nói thật về nỗi lo âu.'],
   ['kl6O1zwjpO0','Simone Biles Debunks Every Gymnastics Myth','Glamour','us','B1','8:52','Simone Biles bóc những điều đồn về thể dục.'],
   ['aIAy0vn4fRo','Simone Biles Talks Possibility of Competing in 2028 Olympics and Meeting…','The Tonight Show Starring Jimmy Fallon','us','B1','7:08','Simone Biles và Thế vận hội 2028.'],
   ['niAp_GxfDVI','All the Best Moments of the Olympic Winter Games','Olympic Games','us','B1','6:59','Những lúc đẹp nhất ở Thế vận hội Mùa đông.'],
   ['UyLIi-TbcFc','The Rules of Badminton - EXPLAINED!','Ninh Ly','uk','A2','3:29','Luật cầu lông.'],
   ['8c_lt66Yvn4','How to Swim All Four Strokes','MySwimPro','us','B1','11:33','Bơi đủ bốn kiểu.'],
   ['W4cJH7ppPbU',"Tony Hawk Answers the Web's Most Searched Questions",'WIRED','us','B1','13:24','Tony Hawk trả lời câu hỏi về ván trượt.']]]],
 'thien-nhien':[
  ['Thú trên cạn',[
   ['B3OjfK0t1XM','Iguana chased by killer snakes','BBC','uk','B1','2:11','Kỳ đà con chạy trốn bầy rắn.'],
   ['Uj0EVT-Ekog','Snow Leopard Hunting','BBC Earth','uk','B1','3:32','Báo tuyết đi săn.'],
   ['8Ds6zt4LZ1Q','How Snow Leopards Survive on the Roof of the World','BBC Earth','uk','B1','3:37','Báo tuyết sống trên nóc nhà thế giới.'],
   ['3VN8YVvj0S8','How the Amur Leopard Survives Winter','BBC Earth','uk','B1','3:13','Báo Amur vượt qua mùa đông.'],
   ['Fk3VdpuFx0Q','African Elephant: Amazing Animals','Nat Geo Kids','us','A2','1:16','Voi châu Phi, kể cho trẻ em.'],
   ['Aw6GkiCvcWs','Elephants 101: Nat Geo Wild','Nat Geo Animals','us','B1','4:59','Mọi điều về loài voi.'],
   ['WSmIat8BKpU','How Elephant Families Communicate and Bond','National Geographic','us','B1','5:31','Gia đình voi nói chuyện với nhau.'],
   ['dqT-UlYlg1s','Giant Pandas 101: Nat Geo Wild','Nat Geo Animals','us','B1','4:32','Gấu trúc lớn.'],
   ['YXRha4U7gb0','Why Are Giant Pandas So Hard to Save?','SciShow','us','B1','4:26','Vì sao cứu gấu trúc khó thế.'],
   ['0fts6x_EE_E','A Rare Look at the Secret Life of Orangutans','National Geographic','us','B1','17:25','Đời kín đáo của đười ươi.'],
   ['TTtsHKKb-CI','Baby Orangutans Learn How to Crack Coconuts','Smithsonian Channel','us','B1','3:56','Đười ươi con học đập dừa.']]],

  ['Dưới biển',[
   ['VLkKiVIBxXU','Why the octopus brain is so extraordinary','TED-Ed','us','B2','4:17','Bộ não lạ thường của bạch tuộc.'],
   ['rLob3orinHo','Why The Octopus is So Incredibly Intelligent','SciShow','us','B1','11:23','Vì sao bạch tuộc thông minh đến thế.'],
   ['0guNyC6cEJE','Top 5 Whale Scenes','BBC Earth','uk','B1','17:23','Năm cảnh cá voi đẹp nhất.'],
   ['1fzT6ifrhL8','Blue Whale: Blue Planet','BBC Studios','uk','B1','1:02','Cá voi xanh.'],
   ['yfs6ef5YcFs','Killer whales use new hunting technique to kill blue whale','BBC','uk','B1','2:05','Cá voi sát thủ có chiêu săn mới.'],
   ['ZiULxLLP32s','Coral Reefs 101: National Geographic','National Geographic','us','B1','3:53','Rạn san hô.'],
   ['J2BKd5e15Jc','Exploring the Coral Reef: Learn about Oceans for Kids - FreeSchool','Free School','us','A2','9:22','Đi thăm rạn san hô, kể cho trẻ em.'],
   ['eNqbSi_6KdA','Why are coral reefs so important?','Natural History Museum','uk','B1','1:59','Vì sao rạn san hô quan trọng.']]],

  ['Chim, ong và cây',[
   ['MfstYSUscBc','Emperor penguins: The Greatest Wildlife Show on Earth','BBC Earth','uk','B1','4:14','Chim cánh cụt hoàng đế.'],
   ['woCIpMyyjxw','Best Penguin Moments','BBC Earth','uk','B1','24:11','Những lúc hay nhất của chim cánh cụt.'],
   ['UREUvuS2MsA','Emperor Penguins Fight Over Mate','BBC Earth','uk','B1','2:48','Chim cánh cụt tranh nhau bạn đời.'],
   ['JilYBVrFiLA','What Happens If All The Bees Die?','AsapSCIENCE','ca','B1','3:28','Ong chết hết thì sao.'],
   ['Un2yBgIAxYs','How trees talk to each other','TED','ca','B2','18:25','Cây nói chuyện với nhau thế nào.'],
   ['7kHZ0a_6TxY','How Trees Secretly Talk to Each Other in the Forest','National Geographic','us','B1','3:42','Cây trong rừng lén nói chuyện.'],
   ['raZvqDd6VKI','Why do Trees Talk to Each Other?','Be Smart','us','B1','5:59','Vì sao cây trò chuyện.'],
   ['TfBNG5KD1oU','Ozzy Man Reviews: Iguana vs Snakes - Planet Earth 2','Ozzy Man Reviews','au','B2','1:35','Kỳ đà và rắn, bình luận kiểu Úc hài hước.']]]],
 'khoa-hoc':[
  ['Cơ thể mình',[
   ['dqONk48l5vY',"What would happen if you didn't sleep?",'TED-Ed','us','B2','4:35','Không ngủ thì chuyện gì xảy ra.'],
   ['idrbwnWLJ7w','What staying up all night does to your brain','TED-Ed','us','B2','5:37','Thức trắng đêm làm gì bộ não.'],
   ['9iMGFqMmUFs',"What would happen if you didn't drink water?",'TED-Ed','us','B2','4:52','Không uống nước thì sao.'],
   ['yOgAbKJGrTA','How memories form and how we lose them','TED-Ed','us','B2','4:20','Trí nhớ hình thành rồi mất đi thế nào.'],
   ['TqFtWwQCzFI','How Your Memory Works','Be Smart','us','B1','9:43','Trí nhớ của bạn chạy ra sao.'],
   ['zQGOcOUBi6s','The Immune System Explained I – Bacteria Infection','Kurzgesagt – In a Nutshell','uk','B2','7:49','Hệ miễn dịch đánh vi khuẩn.'],
   ['lXfEK8G8CUI','How The Immune System ACTUALLY Works – IMMUNE','Kurzgesagt – In a Nutshell','uk','B2','10:48','Hệ miễn dịch thật ra làm việc thế nào.'],
   ['rb7TVW77ZCs','How do vaccines work?','TED-Ed','us','B2','4:36','Vắc xin hoạt động thế nào.'],
   ['zwibgNGe4aY','What is DNA and How Does it Work?','Stated Clearly','us','B1','5:24','DNA là gì.']]],

  ['Bộ não và ngoại ngữ',[
   ['MMmOLN5zBLY','The benefits of a bilingual brain','TED-Ed','us','B2','5:04','Biết hai thứ tiếng tốt cho não.'],
   ['o_XVt5rdpFY','The secrets of learning a new language','TED','qt','B1','10:46','Bí quyết học ngoại ngữ của người biết tám thứ tiếng.'],
   ['zj0yud4wv74','The Brain and Language','Professor Dave Explains','us','B2','6:32','Não xử lý ngôn ngữ ra sao.']]],

  ['Thử là biết',[
   ['GMb6GNYPqXA','Bare Hand Bottle Busting- Science Investigation','Mark Rober','us','B1','5:26','Đập đáy chai bằng tay không.'],
   ['I5-dI74zxPg','How To See Germs Spread Experiment (Coronavirus)','Mark Rober','us','B1','8:37','Xem vi trùng lây đi thế nào.'],
   ['M7-h3FO-KKo','Testing If You Can Blow Your Own Sail','Mark Rober','us','B1','17:07','Tự thổi vào cánh buồm của mình có chạy không.'],
   ['QazQbr7aFWo','Why does everything important run on Linux?','Veritasium','us','B1','1:05','Vì sao thứ gì quan trọng cũng chạy Linux.'],
   ['2i-S2N7cENw','What produces most of the oxygen on Earth?','Veritasium','us','B1','1:02','Oxy trên Trái Đất từ đâu ra.'],
   ['EAuscabJPAk','Why do astronauts on the International Space Station float?','Veritasium','us','B1','1:09','Vì sao phi hành gia lơ lửng.']]],

  ['Hỏi trời hỏi đất',[
   ['UvmWxm3nR6E','Neil deGrasse Tyson Explains Why The Sky Is Blue','StarTalk','us','B1','13:12','Vì sao trời xanh, Neil deGrasse Tyson kể.'],
   ['bcVr13Fw7w8','Why Is the Sky Blue?','SciShow Kids','us','A2','2:51','Vì sao trời xanh, kể cho trẻ em.'],
   ['K0-GxoJ_Pcg','What If The Earth Stopped Spinning?','Vsauce','us','B1','9:44','Trái Đất ngừng quay thì sao.'],
   ['qUxZ4T6IMIM','What If The Earth Stopped Spinning - Minute By Minute','The Infographics Show','us','B1','17:06','Trái Đất ngừng quay, từng phút một.'],
   ['yuD34tEpRFw',"Time Dilation - Einstein's Theory Of Relativity Explained!",'Science ABC','us','B1','8:06','Vì sao thời gian có thể chậm lại.'],
   ['tzQC3uYL67U','General Relativity Explained simply & visually','Arvin Ash','us','B2','14:04','Thuyết tương đối giải thích bằng hình.'],
   ['TeYY0m0lFWA','How Going Fast Taught Us New Physics','StarTalk','us','B1','14:12','Đi thật nhanh dạy ta điều gì.'],
   ['TjLxK5vRDs0',"Neil's Most Obscure Explainer",'StarTalk','us','B1','10:42','Neil deGrasse Tyson giảng chuyện ít ai biết.']]]],
 'hai':[
  ['Hài độc thoại',[
   ['88bD9f2MivI','15 Minutes of Trevor Noah: Man of All Nations','Netflix Is A Joke','qt','B1','15:02','Trevor Noah và các nước anh đi qua.'],
   ['MhCEdIqFCck',"\"Don't Lose Your Accent / Learning Accents\" - TREVOR NOAH (Pay Back The…",'Trevor Noah','qt','B1','7:14','Trevor Noah: đừng bỏ giọng của mình.'],
   ['yWI61kpFEAA',"The Best of Trevor's Accents - Between The Scenes",'The Daily Show','qt','B1','23:52','Trevor Noah nhại giọng các nước.'],
   ['y5B4m7PzOdU','Everything is just like something','Just For Laughs','us','B1','4:28','Jimmy O. Yang: cái gì cũng giống cái gì.'],
   ['lbicNSnF7e0','The Best of: Jimmy O. Yang','Laugh Society','us','B1','12:07','Những đoạn hay của Jimmy O. Yang.'],
   ['oUUVRa2SNWU','15 Minutes of Ronny Chieng','Netflix Is A Joke','qt','B1','15:55','15 phút với Ronny Chieng.'],
   ['O_KpLrHCAx0','Ronny Chieng Explains Why Chinese People Love Money','Netflix Is A Joke','qt','B1','4:47','Ronny Chieng: vì sao người Hoa mê tiền.'],
   ['siSRQ057_pE','Jo Koy on Filipino Moms','Netflix Is A Joke','us','B1','2:45','Jo Koy kể về bà mẹ Philippines.'],
   ['O4oispNnwyA',"Jo Koy's Mom Only Uses Vicks VapoRub",'Netflix Is A Joke','us','B1','4:41','Mẹ Jo Koy và lọ dầu gió.'],
   ['gbxSpLDQehg','15 Minutes of Kevin Hart Dad Jokes','Netflix Is A Joke','us','B1','15:01','Kevin Hart kể chuyện làm bố.'],
   ['u1k11DKT-cg','Fluffy vs. Starbucks Lady','Gabriel Iglesias','us','B1','6:39','Gabriel Iglesias và cô bán Starbucks.']]],

  ['Tiếng Anh cũng buồn cười',[
   ['I21QYzumagc','ISMO Leikola - English Is So Messed Up','Just For Laughs','qt','B1','5:50','ISMO: tiếng Anh rối thật.'],
   ['BrJv_wUEKko',"How the English language would sound if silent letters weren't silent…",'BBC','uk','B1','4:40','Nếu đọc cả chữ câm thì tiếng Anh nghe thế nào.'],
   ['-gepRC0O9Yc','The English Language Is Full Of Stupid Words. Phil Palisoul','Dry Bar Comedy','us','B1','5:16','Tiếng Anh toàn từ vô lý.'],
   ['ObkJNstaog8','Gallagher: English Language Pronunciation','The Smothers Brothers','us','B1','2:50','Cách đọc tiếng Anh chẳng theo luật nào.'],
   ['2YQIA_FEe3o','How the Kilt was designed to be opposite to the English!','BBC','uk','B1','2:52','Vì sao người Scotland mặc váy, kể vui.'],
   ['LNFw1XcRu_E','British Humour Explained (with examples)','English with Lucy','uk','B1','16:32','Hài kiểu Anh, có ví dụ.'],
   ['FBEOTzNt1Uw','5 Ways British and American Humor is Very Different','Lost in the Pond','us','B1','9:22','Hài Anh khác hài Mỹ thế nào.']]],

  ['Mr. Bean và phim hài',[
   ['9LhLjpsstPY','The Exam: Mr. Bean Official','Mr Bean','uk','A2','5:57','Mr. Bean đi thi.'],
   ['_Vx3lWoDJXY','Library BEAN: RARE episode','Mr Bean','uk','A2','15:04','Mr. Bean ở thư viện.'],
   ['wq2T1h6tgDY','Rowan Atkinson Breaks Down His Most Iconic Characters','GQ','uk','B2','12:12','Rowan Atkinson kể về các vai của mình.'],
   ['B9npiMH76eU','The Scenes Where They Break Character','Friends','us','B1','8:51','Những cảnh Friends diễn viên bật cười.'],
   ['y5jchMm0Ae8','Most ICONIC Moments - Voted by YOU! - The Office US','The Office','us','B1','23:23','Những đoạn khó quên của The Office.'],
   '53me-ICi_f8',
   ['FrUfwpaNNIM','Uncle Roger Review GORDON RAMSAY Fried Rice','mrnigelng','qt','B1','11:42','Uncle Roger chấm cơm chiên của Gordon Ramsay.']]],

  ['Chơi cùng ngôi sao',[
   ['ny_81R_jhDQ','Whisper Challenge with Sandra Bullock','The Tonight Show Starring Jimmy Fallon','us','B1','4:57','Đọc môi đoán chữ cùng Sandra Bullock.'],
   ['ykJZqBPwM0s',"Tonight Show Pictionary with Eugene Levy, Catherine O'Hara, Nick Jonas…",'The Tonight Show Starring Jimmy Fallon','us','B1','15:24','Vẽ hình đoán chữ ở trường quay.'],
   ['pnC6ONe5ZXM','Charades with Ewan McGregor, Charles Barkley and Jeff Tweedy','The Tonight Show Starring Jimmy Fallon','us','B1','8:26','Diễn tả không lời cùng Ewan McGregor.'],
   ['329xjDM7YaE','One Direction Carpool Karaoke','The Late Late Show with James Corden','uk','B1','13:22','One Direction hát karaoke trên ô tô.'],
   ['ckdsJ-LaCvM','Ed Sheeran Carpool Karaoke','The Late Late Show with James Corden','uk','B1','13:23','Ed Sheeran hát karaoke trên ô tô.'],
   ['wuxEpasO1po','Ellen and Steve Harvey Talk to Kids','TheEllenShow','us','B1','6:00','Ellen và Steve Harvey nói chuyện với trẻ em.'],
   ['0POHnKF2pH4','Ellen Meets a 5-Year-Old Geography Expert','TheEllenShow','us','A2','4:35','Cậu bé 5 tuổi giỏi địa lý.'],
   ['34FwHrVPb_I','Best of Kid Pranks','Just For Laughs Gags','us','A2','10:36','Trẻ em chơi khăm người lớn.']]]],
 'lam-dep':[
  ['Người nổi tiếng làm đẹp',[
   'j2H3qk0ZN5Q',
   ['CXvG2CBJ3SE',"Olivia Rodrigo's Guide to Effortless Skin-Care and Makeup",'Vogue','us','B1','10:33','Olivia Rodrigo chăm da và trang điểm nhẹ.'],
   ['539npAj_I0Y',"Bella Hadid's Favorite Beauty Routines",'Vogue','us','B1','16:49','Bella Hadid và những bước cô mê.'],
   ['kGg44zdgHYM',"Selena Gomez's Guide to the Perfect Cat Eye",'Vogue','us','B1','11:20','Selena Gomez kẻ mắt mèo.'],
   ['BIS7cwqPTYQ','Get Ready with Selena Gomez','Rare Beauty','us','B1','6:43','Sửa soạn cùng Selena Gomez.'],
   ['U0svrc0TDQM',"Hailey Bieber's skincare routine for a super glowy complexion",'Vogue France','us','B1','4:42','Hailey Bieber giữ da căng bóng.'],
   ['d1Cew7ccIbY','Hailey Bieber Has Never Looked Back After This Skincare Step',"Harper's BAZAAR",'us','B1','6:30','Hailey Bieber và một thói quen đổi làn da.'],
   ['ESn5pzg8tOE',"Obsession Star Inde Navarrette's Date Night Makeup Routine",'Vogue','us','B1','14:25','Trang điểm cho buổi hẹn.']]],

  ['Chăm da',[
   ['Y3EZR8Nse4w','Dermatologist Reveals His ENTIRE Skincare Routine (Morning & Night)','Doctorly','us','B1','20:38','Bác sĩ da liễu làm gì mỗi sáng và tối.'],
   ['DUBrDEtmdmM','The Most Science-Backed Skincare Routine','Dr. Danny Guo','us','B1','9:09','Chăm da theo khoa học.'],
   ['2BKPq_WDS9A','The ULTIMATE Skincare Routine For Men','Doctorly','us','B1','23:37','Chăm da cho nam.'],
   ['qZ1VKbghIsk','Korean skin-healing routine I wish I knew earlier (for natural glow! )','Beauty Within','us','B1','17:17','Chăm da kiểu Hàn cho da yếu.'],
   ['nmrnmma8vW8','Korean Skincare: What a Formulator Would Actually Buy (Not Sponsored)','Marlena Stell','us','B1','12:19','Mỹ phẩm Hàn: chuyên gia mua gì.'],
   ['ZSJITdsTze0','Why do we have to wear sunscreen?','TED-Ed','us','B2','5:02','Vì sao phải bôi kem chống nắng.'],
   ['JX8rv_natkw','Which sunscreen should you choose?','TED-Ed','us','B2','4:40','Chọn kem chống nắng nào.'],
   ['uN3rfAqLDQw','Is Wearing Sunblock Really Bad For You?','Doctor Mike','us','B1','8:29','Kem chống nắng có hại không, bác sĩ Mike nói.']]],

  ['Trang điểm và tóc',[
   ['u36P_z64i4M','5-Minute No Foundation Makeup With Just 5 Products','Elena Rachitskaya','qt','B1','5:21','Trang điểm 5 phút với 5 món.'],
   ['BKhe2TCYhHM','easy natural makeup','Bre Rook','us','B1','12:25','Trang điểm nhẹ, dễ làm.'],
   ['imgklZ01gKk',"Beginner Makeup Step By Step For People Who Don't Know Where To Start",'Christen Dominique','us','B1','20:07','Trang điểm từng bước cho người chưa biết gì.'],
   ['ZA1rAa0uKEI','5 Hair Secrets That Instantly Make You Look More Polished','Blowout Professor','us','B1','7:03','5 mẹo tóc trông gọn gàng ngay.'],
   ['e6JnY0vsZuI',"The Busy Woman's 15-Minute Hair Routine (That Actually Works)",'Blowout Professor','us','B1','13:32','Tóc đẹp trong 15 phút.'],
   ['vTY7RaC7PWQ','TOP 2 TIPS to Add Volume That Lasts All Day','Sharalees Box Of Chocolates','us','B1','12:15','Hai mẹo cho tóc phồng cả ngày.'],
   ['kjsHN65avhE','7 EASY Steps To Find Your Signature Scent (Backed By Science!)','Real Men Real Style','us','B1','9:33','Tìm mùi nước hoa của riêng mình.']]],

  ['Vẻ đẹp qua thời gian',[
   ['LOyVvpXRX6w','USA (Nina): 100 Years of Beauty - Ep 1','Cut','us','A2','1:18','100 năm vẻ đẹp nước Mỹ.'],
   ['5SWHjWtykns','Korea (Tiffany): 100 Years of Beauty - Ep 4','Cut','us','A2','1:19','100 năm vẻ đẹp Hàn Quốc.'],
   ['G7XmJUtcsak','Iran (Sabrina): 100 Years of Beauty - Ep 3','Cut','us','A2','1:10','100 năm vẻ đẹp Iran.']]]],
 'xe':[
  ['Hiểu cái xe',[
   ['ZQvfHyfgBtA','How a Car Engine Works','Animagraffs','us','B2','7:55','Động cơ ô tô chạy thế nào.'],
   ['9KKfIYch1FE','Every Part of an Engine Explained (in 15 minutes)','Donut','us','B1','15:34','Từng bộ phận của động cơ trong 15 phút.'],
   ['gqK3dCpwzxE','Engines 101: The Basics of How Engines Work','Toyota USA','us','B1','5:42','Động cơ cho người mới.'],
   ['QjZ5ohr7sGA','How to Change a Tire: A Step-by-Step Guide Cars.com','Cars.com','us','A2','2:01','Thay lốp xe từng bước.'],
   ['314HE4aMG-g','How to Change a Tire (plus jacking it up)','ChrisFix','us','B1','14:21','Thay lốp và kích xe lên.']]],

  ['Học lái',[
   ['3dx04Vz3jiI','First Driving Lesson (For Beginners)-Automatic Car','Helpful DIY','ca','B1','11:57','Buổi học lái đầu tiên.'],
   ['2rc_i7cWdUs','How To Drive An Automatic Car-FULL Tutorial For Beginners','Helpful DIY','ca','B1','9:36','Lái xe số tự động cho người mới.'],
   ['foG63Eo2cEc','How To Drive A Car-For Beginners-Driving Lesson','Helpful DIY','ca','B1','18:08','Lái ô tô từ con số không.']]],

  ['Lái thử xe mới',[
   ['AJUqu8ilqO8','The Vinfast VF8 is.... trying','Auto Focus','us','B1','14:21','Lái thử VinFast VF8.'],
   ['Vgb1sT5Ok6o',"2025 Tesla Cybertruck Review: What's It Like To Live With?",'Cars.com','us','B1','9:41','Sống cùng Tesla Cybertruck.'],
   ['Q49hsOZKKxU','2024 Tesla Cybertruck Early Review','Consumer Reports','us','B1','19:23','Chấm Tesla Cybertruck.'],
   ['SNIupgb6mh8','NEW BYD Atto 3 EVO Review – Has China Built a Better Skoda Elroq?','What Car?','uk','B2','14:14','BYD Atto 3 bản mới.'],
   ['wVHEBtoaClo','SIX MONTHS with a BYD Atto 2: would I buy one?','Electrifying','uk','B2','17:20','Sáu tháng cùng BYD Atto 2.'],
   ['dfRusQ7VkKc','2027 BMW i3 Review: Great to Drive, but It Has a Peugeot Problem','BMWBLOG','us','B1','8:43','BMW i3 đời 2027.'],
   ['BQmqz9Z_J-k','Mercedes GLA Electric Review: The New Family EV to Beat?','Electrifying','uk','B2','13:22','Mercedes GLA chạy điện.'],
   ['hm1SNucVmOs','NEW Porsche Cayenne Electric Review – From £83k. But Is It Any Good?','What Car?','uk','B2','18:50','Porsche Cayenne chạy điện.'],
   ['0aFJEo-WwdU','The New 2027 Fiat Topolino Is an Insane, Quirky Microcar','Doug DeMuro','us','B1','24:50','Fiat Topolino bé xíu và kỳ quặc.'],
   ['CVHP_E5kFQU','The New 2027 Volkswagen Atlas Is a Huge Improvement','Doug DeMuro','us','B1','24:46','Volkswagen Atlas đời 2027.'],
   ['DF7kaLTsNHQ','We Drove the Worst Reviewed Car in America','Donut','us','B1','14:24','Lái chiếc xe bị chê nhiều nhất nước Mỹ.']]],

  ['Top Gear và Việt Nam',[
   ['O1zfuBgCUqY','Vietnam Motorbike Special Part 1 - Top Gear Series 12','Top Gear','uk','B2','9:20','Top Gear đi xe máy xuyên Việt.'],
   ['dyBl9vf8Td0','Vietnam Motorbike Special','Top Gear','uk','B2','10:02','Biến xe máy thành thuyền ở Hạ Long.'],
   ['M4qnTMrLTh0','Buying Presents in Vietnam!','Top Gear Classic','uk','B2','8:21','Mua quà ở Việt Nam.'],
   ['xKCEDwOEElA','What I wish I knew before Ha Giang Loop motorbike tour in Vietnam','madeleineaabo','us','B1','5:25','Những điều nên biết trước khi đi Hà Giang.']]],

  ['Nhà máy xe',[
   ['Gs7HdSTTHvc','Welcome To Ferrari City In Maranello!','Kym Illman','au','B1','8:01','Thành phố Ferrari ở Maranello.'],
   ['0zUxRFHeIrU',"Inside Ferrari's Top Italian Factory Building Massive V12 Engines",'FRAME','us','B1','17:17','Bên trong nhà máy Ferrari.'],
   ['chXx6NRo3lo','How They Build the Most Expensive Rolls Royce From Scratch - Production…','FRAME','us','B1','17:38','Người ta làm chiếc Rolls Royce đắt nhất.'],
   ['BVvnSzMqI3M','How LUXURY Rolls-Royce Cars Are Made ? (Mega Factories Video)','Engineering World','us','B1','18:07','Xe sang Rolls Royce ra đời thế nào.']]]],
 'song-tot':[
  ['Bài nói cả thế giới nghe',[
   ['1i9kcBHX2Nw','English Speech: Steve Jobs: Stanford Speech','English Speeches','us','B1','14:03','Steve Jobs nói với sinh viên Stanford.'],
   ['3sK3wJAxGfs','Navy Seal William McRaven: If You Want To Change The World, Make Your Bed!','Goalcast','us','B1','6:01','Muốn đổi đời, hãy bắt đầu bằng gấp chăn.'],
   ['yaQZFhrW0fU','Admiral McRaven addresses the University of Texas at Austin Class of 2014','The University of Texas at Austin','us','B1','19:27','Bài nói đầy đủ của Đô đốc McRaven.'],
   ['arj7oStGLkU','Inside the Mind of a Master Procrastinator','TED','us','B1','14:04','Trong đầu người hay trì hoãn.'],
   ['eIho2S0ZahI','How to Speak So That People Want to Listen','TED','uk','B1','9:59','Nói sao cho người ta muốn nghe.'],
   ['c0KYU2j0TM4','The power of introverts','TED','us','B2','19:05','Sức mạnh của người hướng nội.'],
   ['8KkKuTCFvzI','What Makes a Good Life? Lessons from the Longest Study on Happiness','TED','us','B2','12:47','Thế nào là sống tốt: nghiên cứu dài nhất.']]],

  ['Thói quen',[
   ['1gdkBt9it84','ATOMIC HABITS - Tiny Changes that Create Remarkable Results - James Clear','After Skool','us','B1','9:05','Atomic Habits: đổi nhỏ, kết quả lớn.'],
   ['UI8Mlh99QGg','James Clear Explains How to Build Habits That Stick With One Simple…','MasterClass','us','B1','3:24','James Clear chỉ cách giữ thói quen.'],
   ['Rk5C149J9C0','Why you procrastinate -- and how to still get things done','TED','us','B1','3:51','Vì sao hay trì hoãn và cách làm xong việc.'],
   ['9pLk3OU6bOs','This morning routine is scientifically proven to make you limitless.','SpoonFedStudy','us','B1','15:19','Buổi sáng theo khoa học.'],
   ['gR_f-iwUGY4','The Optimal Morning Routine - Andrew Huberman','After Skool','us','B2','16:29','Buổi sáng tốt nhất, Andrew Huberman.'],
   ['1QgC0xhSIF8','The ONLY morning routine that ACTUALLY changed my life','Allison Baek','us','B1','10:36','Nếp buổi sáng đã đổi đời một cô gái.']]],

  ['Tự tin',[
   ['l_NYrWqUR40','3 tips to boost your confidence - TED-Ed','TED-Ed','us','B1','4:17','Ba mẹo để tự tin hơn.'],
   ['w-HYZv6HzAs','The skill of self confidence','TEDx Talks','ca','B1','13:21','Tự tin là một kỹ năng.'],
   ['IitIl2C3Iy8','Six behaviors to increase your confidence','TEDx Talks','us','B1','10:13','Sáu việc làm tăng tự tin.'],
   ['eVFzbxmKNUw',"How to be confident (even if you're not)",'TEDx Talks','us','B1','16:08','Tự tin cả khi trong lòng chưa.'],
   ['MT2q1YKZQPE',"The Secret to Great Public Speaking (No, It's Not Confidence)",'TEDx Talks','us','B1','8:19','Bí quyết nói trước đám đông.'],
   ['lg48Bi9DA54','The science behind dramatically better conversations','TEDx Talks','us','B2','12:58','Khoa học của những cuộc trò chuyện hay.']]],

  ['Nhẹ lòng',[
   ['RcGyVTAoXEU','How to Make Stress Your Friend','TED','us','B2','14:29','Biến căng thẳng thành bạn.'],
   ['awhOrqGb-TU','How to make your stress work for you','TED-Ed','us','B2','5:29','Dùng căng thẳng cho có ích.'],
   ['cTnPqgL8ZPs','How to Make Anxiety Your Friend','TED','us','B2','15:00','Làm bạn với nỗi lo.'],
   ['TGUouL4ZAN4','How To Stop Overthinking','Dr. Tracey Marks','uk','B1','10:24','Dừng nghĩ quá nhiều.'],
   ['tK2LaefZcy8','6 Therapy Skills to Stop Overthinking Everything','Therapy in a Nutshell','us','B1','15:41','Sáu cách thôi nghĩ quẩn.'],
   ['o1Y4Z0oh1GE','The quiet power of introverts','BBC Ideas','uk','B2','3:43','Sức mạnh lặng lẽ của người hướng nội.']]],

  ['Lời của người nổi tiếng',[
   ['OKJImnk-gzQ','Matthew McConaughey','Video Advice','us','B1','5:49','Matthew McConaughey: năm phút cho năm mươi năm tới.'],
   ['wD2cVhC-63I','Matthew McConaughey winning Best Actor','Oscars','us','B1','4:31','Matthew McConaughey nhận giải Oscar.'],
   ['BxY_eJLBflk','Put God First - Denzel Washington Motivational & Inspiring Commencement…','ABOVE INSPIRATION','us','B1','8:37','Denzel Washington nói với sinh viên.'],
   ['aWrFppphs6w','Denzel Washington Accepts the AFI Life Achievement Award','TNT','us','B1','3:53','Denzel Washington nhận giải thành tựu trọn đời.']]]],
 'kpop':[
  ['BTS',[
   'W4mmfzFazoI',
   'ZhJ-LAQ6e_Y',
   ['qsobCAGiuRU',"BTS Answer the Web's Most Searched Questions",'WIRED','kr','B1','9:18','BTS trả lời câu hỏi trên mạng.'],
   ['PKoaxkX4wGw','BTS Reply To Fans Online','GQ','kr','B1','14:48','BTS đáp lời fan.'],
   ['N0-uQR19dVg',"BTS react to British food and SPILL on comeback album 'Arirang'",'Capital','kr','B1','15:30','BTS ăn thử món Anh.'],
   ['MvJSyU_zuLY','English Speech: Bts: Speak Yourself','English Speeches','kr','B1','7:05','RM: hãy nói về chính bạn, có chữ chạy theo.'],
   ['wAXcMD5dOBA','BTS Shine Spotlight on the United Nations as Envoys of the President of…','United Nations','kr','B1','12:23','BTS trở lại Liên Hợp Quốc.'],
   ['1H4YdNmxYSk',"Jung Kook Talks About Solo Stardom, ARMY critiques, 'Arirang,' and More",'Rolling Stone','kr','B1','11:33','Jung Kook nói về đường hát riêng.'],
   'yY5wZemtXHI',
   '5vXiaaIxPHs',
   '3UTfekR1vNQ']],

  ['BLACKPINK',[
   'gP6QnHYtJqE',
   '62VN_HFBA48',
   'IhA4XU8ju7A',
   'UGrTMEDAn7I',
   '68OBI8nVkZs',
   'ZaZkn7ihS9o',
   'PLzJsIAR8Ns',
   ['ECXAFUmdJkI','Jennie: Chicken Shop Date','Amelia Dimoldenberg','kr','B1','8:02','Jennie hẹn hò ở quán gà.'],
   ['jP7HuWOE19s','JENNIE Creates a Sculpture of Herself','Vanity Fair','kr','B1','8:23','Jennie nặn tượng chính mình.'],
   ['HQoJMIgNdjo','ROSÉ Judges British And Korean Food','LADbible Entertainment','au','B1','15:25','Rosé chấm món Anh và món Hàn.'],
   ['CbbL5xUKx9o',"Rosé on creating 'APT', being in BLACKPINK and her biggest career secret",'Capital','au','B1','16:13','Rosé kể chuyện làm bài APT.'],
   ['Auq2emmS47M',"BLACKPINK's LISA on Las Vegas Residency, New EP, Acting in 'The White…",'SiriusXM','qt','B1','11:12','Lisa nói về phim và sân khấu.'],
   ['y64o1TW2DZc','How Lisa and Tyla Got the Whole World Dancing','Rolling Stone','qt','B1','20:07','Lisa và Tyla trò chuyện.']]],

  ['Nhóm nam',[
   'P9XrOlIlH8Y',
   'tvBpFTKy2Ho',
   ['boE7qhukhQo','Stray Kids Answers 30 Questions As Quickly As Possible','BuzzFeed Celeb','kr','B1','5:56','Stray Kids trả lời nhanh 30 câu.'],
   ['PDMWJTQ9Niw',"'We feel old' : Stray Kids on what comes next",'BBC News Korea','kr','B2','8:54','Stray Kids nói với BBC về chặng tới.'],
   ['Yj4bSA8XXYk','SEVENTEEN Competes in a Compliment Battle','Teen Vogue','kr','B1','7:41','SEVENTEEN thi khen nhau.'],
   ['v7ls4RoPbAY','SEVENTEEN Reveal Uncomfortable Truths in the Hot Seat','Vanity Fair','kr','B1','13:17','SEVENTEEN ngồi ghế nóng.'],
   ['dmY3Mqgibzc',"ENHYPEN Answer The Web's Most Searched Questions",'WIRED','kr','B1','14:55','ENHYPEN trả lời câu hỏi trên mạng.'],
   ['0Gn9KUHweVU',"TXT Answer The Web's Most Searched Questions",'WIRED','kr','B1','8:45','TXT trả lời câu hỏi trên mạng.'],
   ['5bWQVWORJrk','ATEEZ Reveal Uncomfortable Truths in the Hot Seat','Vanity Fair','kr','B1','9:51','ATEEZ ngồi ghế nóng.']]],

  ['Nhóm nữ',[
   'FWayd7Ya02A',
   '9VikNsZYuXM',
   '5hpuoMilm_4',
   ['lCa9uX6IpfM',"TWICE Answer the Web's Most Searched Questions",'WIRED','kr','B1','9:54','TWICE trả lời câu hỏi trên mạng.'],
   ['AjuEWFOz6vE','TWICE: The Puppy Interview','BuzzFeed Celeb','kr','B1','13:55','TWICE chơi với cún con.'],
   ['GuNfTMKUGCc','Aespa Reveals Uncomfortable Truths in the Hot Seat','Vanity Fair','kr','B1','9:51','aespa ngồi ghế nóng.'],
   ['g-pZwwRZ0ug','Aespa Answer 20 Questions for 2025','MTV','kr','B1','6:03','aespa trả lời 20 câu.'],
   ['vnb4eUzYUdg',"LE SSERAFIM Answer More of The Web's Most Searched Questions",'WIRED','kr','B1','10:28','LE SSERAFIM trả lời câu hỏi trên mạng.'],
   ['Rjo8NWIemJs','KATSEYE Spill Secrets After Sipping the Truth Serum','Allure','us','B1','14:08','KATSEYE uống thuốc nói thật.'],
   ['6y0MD1WkMN0','BABYMONSTER Answers Rapid-Fire Questions','Cosmopolitan','kr','B1','7:31','BABYMONSTER trả lời nhanh.']]]],
 'phim':[
  ['Tom Holland, Zendaya',[
   'yEmgU9oX7ns',
   'MGO4_8YRKro',
   ['HHI9ovCKRpA','Tom Holland, Zendaya & Jacob Batalon Play Would You Rather','LADbible Entertainment','uk','B1','10:15','Tom Holland, Zendaya: bạn chọn cái nào.'],
   ['zJ5rFV5b9Xs','Tom Holland & Zendaya Answer Fan Questions','IMDb','uk','B1','11:34','Tom Holland và Zendaya trả lời fan.'],
   ['teLlSLJEwc0','Zendaya and Tom Holland Battle Over Who Wears the Hardest Costumes','Late Night with Seth Meyers','us','B1','10:50','Ai mặc bộ đồ khó hơn.'],
   ['2GT5gwKhFg4','Zendaya on Dune Coming to an End, Dancing with the Stars Loss & Huge…','Jimmy Kimmel Live','us','B1','14:41','Zendaya nói về Dune.'],
   ['aZwEJYLUu40','Dune: Part 3 Cast Play Would You Rather','LADbible Entertainment','us','B1','11:58','Dàn sao Dune 3: bạn chọn cái nào.'],
   ['HWSL6tfPpTo','Timothée Chalamet on LOVING the Knicks, Dune: Part Three & He Rips Milk…','Jimmy Kimmel Live','us','B1','16:51','Timothée Chalamet nói về Dune 3.']]],

  ['Siêu anh hùng',[
   'nEP-_Ogi1bA',
   'm0CggGCdgAg',
   'Jdq-Grx4muk',
   ['ca6-AbCD_WY','Ryan Reynolds and Hugh Jackman: The Puppy Interview','BuzzFeed Celeb','ca','B1','8:16','Ryan Reynolds, Hugh Jackman và lũ cún.'],
   ['Xenstc6mHWs','Ryan Reynolds & Hugh Jackman vs. Lie Detector','Vanity Fair','ca','B1','14:41','Ryan Reynolds, Hugh Jackman thử máy nói dối.'],
   ['ckBP_Wx-R-4',"Robert Downey Jr. on Avengers: Doomsday Premiere, Dr. Doom's Accent…",'Jimmy Kimmel Live','us','B1','14:54','Robert Downey Jr. nói về Avengers mới.'],
   ['qipqD2jdXeI','Scarlett Johansson Rewatches The Avengers, Lost in Translation & More','Vanity Fair','us','B2','18:17','Scarlett Johansson xem lại phim mình.'],
   ['6DplZIS_Nvo',"Scarlett Johansson & Jonathan Bailey Answer The Web's Most Searched…",'WIRED','us','B1','9:25','Scarlett Johansson và Jonathan Bailey.']]],

  ['Ngôi sao nước Anh, nước Úc',[
   '0ZWCjoyKdEo',
   '9VpJ5ci5zcw',
   'qNZIJmEZ91g',
   ['mwOB_pVNI1c',"Emma Watson On Rupert Grint's Ice Cream Truck","Conan O'Brien",'uk','B1','9:16','Emma Watson và chiếc xe kem của Rupert.'],
   ['Aq5caDB3sNE','Watch Emma Watson FANGIRL Over Brad Pitt in 2002 Harry Potter Interview','extratv','uk','A2','5:47','Emma Watson năm 2002, mê Brad Pitt.'],
   ['wb6zZfakPJ0','Cillian Murphy: The 60 Minutes Interview','60 Minutes','ie','B2','13:31','Cillian Murphy trên 60 Minutes.'],
   ['C4thl7r2MB4','Extended Interview: Cillian Murphy','CBS Sunday Morning','ie','B2','14:41','Bài phỏng vấn dài với Cillian Murphy.'],
   ['Ljhd8zfAs2Q','Margot Robbie rates your Unpopular Opinions','BBC Radio 1','au','B1','11:19','Margot Robbie chấm những ý kiến lạ.']]],

  ['Ngôi sao gốc Á',[
   '7kJecBEOwPw',
   'EZ1SUKxSAi4',
   'e0IWSyc5AQQ',
   'PZ7YERWPftA',
   'b6uQ1YJpE5I',
   'Lr0AMxtz_us',
   ['kNfy6S10Tfw','Michelle Yeoh Gets Physical While Eating Spicy Wings','First We Feast','qt','B1','23:58','Dương Tử Quỳnh ăn cánh gà cay.'],
   ['DHOSiFzcHJ8','Michelle Yeoh Breaks Down Her Most Iconic Characters','GQ','qt','B1','18:00','Dương Tử Quỳnh kể về các vai nổi tiếng.'],
   ['swpjc1vNLZQ',"Jackie Chan's Fighting Styles","Conan O'Brien",'qt','B1','8:50','Thành Long chỉ các kiểu đánh.']]],

  ['Huyền thoại',[
   'fl0x9Swgfgw',
   'xpyrefzvTpI',
   'N8HqyuLBqnU',
   ['usqUrdA_R3I','Leonardo DiCaprio Reveals the Stories Behind His Most Iconic Movies','TIME','us','B1','6:02','Leonardo DiCaprio kể chuyện sau các vai.'],
   ['fNJI2A0v8yI',"Leo's Bad Luck",'TheEllenShow','us','B1','4:43','Leonardo DiCaprio và những lần xui.'],
   ['ytTr_jyp0dY','Keanu Reeves Answers Motorcycle Questions With Gard Hollinger','WIRED','us','B1','18:03','Keanu Reeves nói về mô tô.'],
   ['7ZFh7qI1xyg','Tom Cruise Dangles From Upside Down Plane in BTS of Mission: Impossible…','The Tonight Show Starring Jimmy Fallon','us','B1','12:13','Tom Cruise treo mình trên máy bay lộn ngược.'],
   ['QLFRGj-PPNI','Tom Cruise Reacts to Slow-Mo Footage of How He Broke His Ankle','The Graham Norton Show','us','B1','4:07','Tom Cruise xem lại cú gãy chân.'],
   ['51rWHebscl0','Dwayne "The Rock" Johnson Answers Increasingly Personal Questions','Vanity Fair','us','B1','16:22','The Rock trả lời câu hỏi riêng tư.']]],

  ['Sau máy quay',[
   'UU-2LBc25TU',
   ['-lsFs2615gw','Mission: Impossible - Dead Reckoning','Paramount Pictures','us','B1','9:23','Pha mạo hiểm lớn nhất của Mission: Impossible.'],
   ['S2hkexeu3_8','Christopher Nolan: The 60 Minutes Interview','60 Minutes','uk','B2','13:14','Christopher Nolan trên 60 Minutes.'],
   ['fez7X_oevNs',"Robert Downey Jr. & Christopher Nolan Answer The Web's Most Searched…",'WIRED','us','B2','13:54','Robert Downey Jr. và Christopher Nolan.'],
   ['elcOxmCBr3U','How Sound Effects Are Made For Movies','Insider','us','B1','3:01','Tiếng động trong phim làm từ gì.'],
   ['dD7wxim88UQ','Avatar: Fire and Ash – Behind the Visual Effects','Movie VFX','us','B1','8:27','Kỹ xảo của Avatar.']]]],
 'nhac':[
  ['Taylor Swift',[
   'XnbCSboujF4',
   'wjSER73EAcU',
   ['nDzhoofkRJI','Taylor Swift on "Lover" and haters','CBS Sunday Morning','us','B1','11:57','Taylor Swift nói về album Lover và người ghét mình.'],
   ['9HydaC6soW0','Taylor Swift Accepts Sherry Lansing Leadership Award','The Hollywood Reporter','us','B2','9:40','Taylor Swift nhận giải và phát biểu.'],
   ['9qDW_ZKpvxI',"Taylor Swift Talks Travis Kelce's Proposal, Addresses Selena Gomez, Ed…",'The Tonight Show Starring Jimmy Fallon','us','B1','20:53','Taylor Swift kể chuyện được cầu hôn.']]],

  ['Adele, Ed Sheeran, Dua Lipa',[
   '544DTGHIBM0',
   'zDdAPHuRGN0',
   'esfChb49_Rk',
   ['FYYUMMy2BRk','Adele Explains Why She Disappears After Each Album','The Graham Norton Show','uk','B1','1:31','Vì sao Adele hay biến mất sau mỗi album.'],
   ['vl0VUESrDH8','ADELE: World exclusive interview','60 Minutes Australia','uk','B1','23:10','Adele trên 60 Minutes nước Úc.'],
   ['NcCKlsTgjeM','Ed Sheeran Shows on His Guitar How He Won His Copyright Lawsuit','The Howard Stern Show','uk','B1','3:34','Ed Sheeran cầm đàn kể vụ kiện bản quyền.'],
   ['ZpMNJbt3QDE',"Ed Sheeran's 'Shape of You': Making 2017's Biggest Track",'Popcast','uk','B2','8:45','Bài Shape of You ra đời thế nào.'],
   ['y0Ro5UmLUq0','Dua Lipa on the Books That Have Impacted Her the Most','i-D','uk','B1','7:52','Dua Lipa kể những cuốn sách đổi mình.'],
   ['XUIR4jpSR_8','What Time Does Dua Lipa Go To Sleep After A Show?','The Late Show with Stephen Colbert','uk','B1','7:27','Dua Lipa mấy giờ đi ngủ sau buổi diễn.'],
   ['CzaJoyxRETQ',"Harry Styles Answers Ellen's 'Burning Questions'",'TheEllenShow','uk','B1','3:14','Harry Styles trả lời câu hỏi nóng.'],
   ['MDaRe44gSPY','Harry Styles Talks About Releasing His Self-Titled Debut Album','The Tonight Show Starring Jimmy Fallon','uk','B1','11:40','Harry Styles nói về album đầu tiên.']]],

  ['Billie Eilish, Olivia, Sabrina, Ariana',[
   'KYTr1BAa9bU',
   ['55XJ1ObZKaM','Billie Eilish: Same Interview, The Sixth Year','Vanity Fair','us','B1','21:19','Billie Eilish, cùng câu hỏi, năm thứ sáu.'],
   ['MR5sVwY6yOU','Olivia Rodrigo: The 60 Minutes Interview','60 Minutes','us','B1','13:14','Olivia Rodrigo trên 60 Minutes.'],
   ['xhbkuf1pNFA',"Olivia Rodrigo Answers The Web's Most Searched Questions",'WIRED','us','B1','10:18','Olivia Rodrigo trả lời câu hỏi trên mạng.'],
   ['Zy7wviOPvx8','Olivia Rodrigo tries British pub snacks & reveals her favourite album…','Capital','us','B1','15:51','Olivia Rodrigo ăn thử đồ vặt quán rượu Anh.'],
   ['54b3tCV3LFk',"Sabrina Carpenter Answers the Web's Most Searched Questions",'WIRED','us','B1','14:57','Sabrina Carpenter trả lời câu hỏi trên mạng.'],
   ['msnI0D1SDSg','Sabrina Carpenter Talks Nonsense While Eating Spicy Wings','First We Feast','us','B1','24:38','Sabrina Carpenter ăn cánh gà cay.'],
   ['pT3Sq62u60E','Ariana Grande Breaks Down 21 Looks, From Victorious to Wicked','Vogue','us','B1','20:32','Ariana Grande kể về 21 bộ đồ.']]],

  ['Bruno Mars, The Weeknd, Bieber, Coldplay',[
   ['Tk7_94UrgHs',"1 on 1 with Bruno Mars: On his Filipino roots and his 'Romantic' return…",'ABS-CBN News','us','B1','9:50','Bruno Mars nói về gốc Philippines.'],
   ['FpduupFAWLk',"Bruno Mars interview with The Edge's Harrison Keefe",'The Edge NZ','us','B1','6:46','Bruno Mars trả lời đài New Zealand.'],
   ['oMWu7YqVP1E','The Weeknd Reveals How Tom Cruise Transformed His Career, Talks Filming…','The Tonight Show Starring Jimmy Fallon','ca','B1','11:45','The Weeknd và Tom Cruise.'],
   ['wKKzX1ULG3I','Shawn Mendes Swaps Places to Interview Jimmy','The Tonight Show Starring Jimmy Fallon','ca','B1','9:39','Shawn Mendes đổi chỗ phỏng vấn Jimmy.'],
   ['9wu2328g_6A','Justin Bieber: Full Interview Part 1','Zach Sang Show','ca','B1','24:36','Justin Bieber trò chuyện dài.'],
   ['F9mhtDyChRY',"Chris Martin Makes Fan's Dream Come True",'The Graham Norton Show','uk','B1','13:02','Chris Martin làm fan thoả ước mơ.'],
   ['V61NWC0djbc','Chris Martin On The Simplicity Of Coldplay Songs','Team Coco','uk','B1','5:46','Chris Martin: bài hát Coldplay đơn giản ở đâu.']]],

  ['Huyền thoại',[
   ['JoTlmekON-U',"Céline Dion on stiff person syndrome battle: 'My voice will be heard'",'TODAY','ca','B1','8:41','Céline Dion nói về bệnh và giọng hát.'],
   ['WBtMVlA2TgQ','Céline Dion Breaks Down 13 Looks, From 1991 to Now','Vogue','ca','B1','14:07','Céline Dion kể về 13 bộ đồ.'],
   ['X3n5Pk8fkLg','Seth and Rihanna Go Day Drinking','Late Night with Seth Meyers','qt','B1','11:58','Seth và Rihanna đi chơi ban ngày.'],
   ['AwZjWigTTHM','73 Questions With Alicia Keys','Vogue','us','B1','23:38','73 câu hỏi với Alicia Keys.'],
   ['NJ5UQOMlEQo','Lady Gaga: On The Record','Fuse','us','B1','20:26','Lady Gaga kể về nghề.'],
   ['ygkcwU0SWNk','The return of ABBA','CBS Sunday Morning','qt','B2','9:55','ABBA trở lại.']]],

  ['Hiểu và tập làm nhạc',[
   'o3epEnJAyu4',
   'QpKypvDjiPM',
   'd52MZJw-hIE',
   ['6gTmyhRM6k0','Charlie Puth Creates an Original Beat on the Spot With a Mug and a Spoon','The Tonight Show Starring Jimmy Fallon','us','B1','4:30','Charlie Puth làm một bản nhạc ngay tại chỗ.'],
   ['IU8BEMi8UyM','See Charlie Puth Break Down Emotional Hit Song, "Attention"','Rolling Stone','us','B1','6:35','Charlie Puth mổ xẻ bài Attention.'],
   ['fucFmhYm7is',"Prof. Charlie Puth Mixes Jimmy's Raw Vocals to Create a Song on the Spot",'The Tonight Show Starring Jimmy Fallon','us','B1','9:21','Charlie Puth phối giọng của Jimmy.'],
   ['jog-nfLldRI','Your FIRST Singing Lesson (Beginner Lesson from a REAL Vocal Coach)','Ramsey Voice Studio','us','B1','11:06','Bài học hát đầu tiên.']]]],
 'bong':[
  ['Arsenal, Manchester United',[
   ['poP9Z9TtR6s',"Bukayo Saka says it's time to win 'BIG THINGS' with Arsenal",'Sky Sports Football','uk','B1','10:19','Bukayo Saka: đã tới lúc thắng lớn.'],
   ['gu4LTNOz8lA','EXCLUSIVE: Bukayo Saka on Winning the Premier League, the Celebrations…','TNT Sports Football','uk','B1','9:15','Saka nói về chức vô địch Ngoại hạng Anh.'],
   ['C2AmxuVo9Vg','Saka And Lewis-skelly Surprise Superfan Joyce','Arsenal','uk','A2','2:32','Saka làm một bà fan lớn tuổi bất ngờ.'],
   ['HA2-D0UqCzA','Mikel Arteta gets Arsenal Christmas presents & answers related questions!','Sky Sports Premier League','qt','B1','10:49','Mikel Arteta mở quà Giáng sinh.'],
   ['xwtiIMpiJJo','The Moments That Won Arsenal The Premier League Title','Premier League','uk','B1','10:10','Những khoảnh khắc đưa Arsenal lên ngôi.'],
   ['OtRBQySRoJ4',"Bruno Fernandes: Manchester United's loss to Arsenal is 'something to…",'NBC Sports','qt','B1','10:10','Bruno Fernandes sau trận thua Arsenal.'],
   ['i3oJA1mqfz8','Bruno Fernandes FULL post-match interview Man Utd 3-1 Aston Villa','Sky Sports Premier League','qt','B1','2:03','Bruno Fernandes sau trận thắng.'],
   ['LhPZwdtvPcE','Senne Lammens on what has changed at Man Utd behind the scenes since…','Sky Sports Premier League','qt','B1','14:25','Thủ môn Senne Lammens nói về Man Utd.'],
   ['IE-b7R7ozK4','Spend The Day With United At Carrington!','Manchester United','uk','B1','16:24','Một ngày cùng Man Utd ở Carrington.'],
   ['n8bF5LyfQ7M','Gary Neville interviews Sir Alex Ferguson','Sky Sports Retro','uk','B2','12:16','Gary Neville phỏng vấn Sir Alex Ferguson.'],
   ['3VsZQktf4uk',"Sir David Beckham's moving tribute to Sir Alex Ferguson",'Manchester United','uk','B1','6:06','David Beckham nói về Sir Alex.']]],

  ['Liverpool, Man City, Chelsea',[
   ['2OA2cNYwtII',"Liverpool's Virgil van Dijk Replies To Fans Online",'GQ','qt','B1','9:58','Van Dijk đáp lời fan.'],
   ['ZNCfretX1PU','Van Dijk takes Lie Detector Test','Liverpool FC','qt','B1','2:49','Van Dijk ngồi máy nói dối.'],
   ['MsVVxhGnrv0','ASK ME ANYTHING! Barcola, Ekitike & Jacquet','Liverpool FC','qt','B1','11:33','Tân binh Liverpool: hỏi gì cũng được.'],
   ['3VSAMrNdIqg','Klopp about Klopp: Life is my preparation!','DW Kick off!','qt','B1','19:28','Klopp kể về Klopp.'],
   'sL0vmjlkhII',
   ['9o81jetTkPE','First Interview With Erling Haaland','Man City','qt','B1','8:33','Haaland: buổi phỏng vấn đầu tiên ở Man City.'],
   ['9zl3oYyi3do','Erling Haaland on what Man City means to him, his viral haircut, the new…','Sky Sports Premier League','qt','B1','11:46','Haaland nói Man City là gì với mình.'],
   ['Qm4VU_4hgpI',"Pep Guardiola answers 13 questions you've ALWAYS wanted to ask a Premier…",'Sky Sports Premier League','qt','B1','9:15','Guardiola trả lời 13 câu ai cũng muốn hỏi.'],
   ['i8P12Qzk55o',"Cole Palmer answers the internet's most asked questions...",'Sky Sports Premier League','uk','A2','9:26','Cole Palmer trả lời câu hỏi trên mạng.']]],

  ['Real Madrid, Barcelona, Bayern',[
   ['z4uWJyEkZyI','EXTENDED INTERVIEW: Jude Bellingham on life at Real Madrid','CBS Sports Golazo','uk','B1','8:32','Jude Bellingham kể cuộc sống ở Real Madrid.'],
   ['q6N3pNf5e-U','Jude Bellingham speaks after winning his FIRST UCL with Real Madrid','CBS Sports Golazo','uk','B1','8:15','Bellingham sau cúp C1 đầu tiên.'],
   ['P6oRQE6yeaE','"Oh My God, The Disrespect!" Bellingham, Gordon & Rogers','England','uk','B1','17:07','Bellingham và đồng đội tuyển Anh đùa nhau.'],
   ['OL-pocOMsOY','De Jong On His Injury, The Champions Restart, Napoli...','FC Barcelona','qt','B1','12:22','Frenkie de Jong nói chuyện chấn thương.'],
   ['ycKorOwc_mc','Marcus Rashford Takes The 90 Seconds Challenge','FC Barcelona','uk','A2','4:01','Rashford thử 90 giây ở Barcelona.'],
   ['Pv3gD7zUBsI',"Harry Kane: Winning Bundesliga with Bayern was 'magical'",'BBC Sport','uk','B1','8:01','Harry Kane vô địch cùng Bayern.']]],

  ['Messi, Ronaldo, Mbappé, Son',[
   ['n_1Z1LjchG8','Cristiano Ronaldo & Kylian Mbappé: A Conversation for the Ages','UR Cristiano','qt','B1','16:38','Ronaldo và Mbappé ngồi nói chuyện.'],
   ['R00LqJ47PlA','An 18-year-old Cristiano Ronaldo is helped by Gary Neville in his first…','Sky Sports Retro','uk','A2','2:28','Ronaldo tuổi 18 được Gary Neville đỡ lời.'],
   ['tdDTlsfqgRE','Messi vs Ronaldo: A 21st Century story','Tifo Football by The Athletic','uk','B2','7:29','Messi và Ronaldo: chuyện của thế kỷ 21.'],
   ['iApx5HpjjLk','Kylian Mbappé Answers Questions Without Dropping the Ball','Vanity Fair','qt','B1','5:32','Mbappé vừa tâng bóng vừa trả lời.'],
   'VTCuG1sJQDo',
   'k90apZnDtzo',
   ['1Rsd13At9ls','Does Sonny Have the British Accent?','KoreanBilly','kr','B1','8:17','Son Heung-min có giọng Anh không.']]],

  ['World Cup 2026, Việt Nam, luật chơi',[
   ['X9lTtLNOZxM','Best Moments of the 2026 FIFA World Cup','FOX Sports','us','B1','5:05','Những lúc đẹp nhất của World Cup 2026.'],
   ['6HaHNYjnghE','Highlights: Spain 1-0 Argentina','FIFA','us','B1','1:58','Chung kết World Cup 2026.'],
   ['ts5FlmM2STo','The Untold Rise of the Vietnam National Team','Maqwell','us','B1','22:22','Đội tuyển Việt Nam đi lên thế nào.'],
   '1W4bRAKfMeM',
   ['kjnrfRJ6yv0','Offside Rule for Beginners - Ninh explains Football / Soccer','Ninh Ly','uk','A2','6:05','Luật việt vị cho người mới.'],
   ['cfouMI5ffXM','10 Players SHOCKINGLY Good at English','WeTalkFootball','us','B1','9:59','Mười cầu thủ nói tiếng Anh giỏi bất ngờ.'],
   ['4WPfKMcGO2s','"TOUGH Game" Sam Kerr on Chelsea Win Alexia Putellas, Beth Mead & MORE','CBS Sports W Golazo','au','B1','14:57','Sam Kerr nói về Chelsea.']]]],
 'nau':[
  ['Món Việt',[
   'A4A15EdCNLQ',
   'crPVJ3CXs1g',
   ['yslkYSjAPh4','How to Make Quick Beef Pho with Jet Tila','Food Network','us','B1','8:28','Phở bò nhanh kiểu Mỹ.'],
   ['5bIjDYEs6Qc','PHO BO - Vietnamese Beef Noodle Soup Recipe',"Helen's Recipes (Vietnamese Food)",'qt','B1','6:43','Nấu phở bò với Helen.'],
   ['6FAUmCnoinI',"AUNTIE'S PHO - The Best I've Ever Had","Pailin's Kitchen",'us','B1','15:37','Tô phở ngon nhất cô từng ăn.'],
   ['k4HA1ejw_hA','How To Make Banh Mi with Andrea Nguyen','Munchies','us','B1','11:09','Làm bánh mì cùng Andrea Nguyen.'],
   ['2_bZX66nDzI','Vietnamese BaguetteBanh MiApron','Apron','us','B1','8:29','Bánh mì Việt Nam ngọt tay.'],
   ['yZJ1J6TsHqM','Vietnamese Street Food Grand Slam at Com Tam Ba Ghien!','Mark Wiens','us','B1','8:56','Ăn cơm tấm Ba Ghiền ở Sài Gòn.'],
   ['v7v6zSqe5ro','The Lunch Lady of Saigon - Famous Street Food in Vietnam!','Mark Wiens','us','B1','8:07','Bà bán bún nổi tiếng ở Sài Gòn.'],
   ['13zWgdi06h8','Vietnamese Street Food: Cơm Bình Dân - Typical Rice and Side Dishes','Mark Wiens','us','B1','7:00','Cơm bình dân là gì.'],
   ['QSEoC9lBUPw',"How Chef Helen Nguyen Uses Dry-Aged Beef to Make Some of NYC's Best Pho…",'Eater','us','B1','14:14','Bếp trưởng Helen Nguyen và thịt bò ủ khô.'],
   ['T9IYuInuYwY','Christine Hà Returns To The MasterChef Kitchen','MasterChef On FOX','us','B1','2:30','Christine Hà, đầu bếp khiếm thị gốc Việt.']]],

  ['Gordon Ramsay, Jamie Oliver',[
   ['VhJFyyukAzA',"Gordon Ramsay's perfect scrambled eggs tutorial",'Good Morning America','uk','A2','1:38','Trứng bác của Gordon Ramsay.'],
   ['yv64abAJvEA',"Ramsay's Classic Scrambled Eggs and Smoked Salmon",'Gordon Ramsay','uk','B1','3:42','Trứng bác và cá hồi hun khói.'],
   ['Jf75I9LKhvg','How To Cook The Perfect Rice','Gordon Ramsay','uk','A2','2:21','Nấu cơm ngon kiểu Gordon Ramsay.'],
   ['D_2DBLAt57c','How to Make Classic Carbonara','Jamie Oliver','uk','B1','4:40','Mì carbonara đúng điệu.'],
   ['lWaBh-r2ZP0','3 Minute Tomato Pasta Sauce','Jamie Oliver','uk','B1','4:59','Sốt cà chua ba phút.'],
   ['-7_fe4u8yIY','Super Quick Pasta 3 ways','Jamie Oliver','uk','B1','5:12','Ba món mì làm thật nhanh.'],
   'feqnUdym5DE',
   '9e_r_btut7Y']],

  ['Tập làm bếp',[
   ['Ydc_SaQ_eRQ','Basic Knife Skills You Need to Know','Allrecipes','us','A2','4:06','Cầm dao cho đúng.'],
   ['YrHpeEwk_-U','9 Essential Knife Skills To Master','Epicurious','us','B1','13:00','Chín kiểu cắt cần biết.'],
   ['G-Fg7l7G1zw','Basic Knife Skills','Tasty','us','A2','6:34','Kỹ năng dùng dao cơ bản.'],
   ['Xx7sxWI9FNI','How To Cook Perfect Rice Every Time','Tasty','us','A2','4:34','Nấu cơm lần nào cũng ngon.'],
   ['hnkVNVH3XzE','Never Mess Up White Rice Again','Epicurious','us','B1','6:15','Hết sợ nấu hỏng cơm trắng.']]],

  ['Thử thách và cười',[
   '53me-ICi_f8',
   ['5M_Z0ARqol8','Uncle Roger Amazed By Perfect Egg Fried Rice (chef Wang Gang)','mrnigelng','qt','B1','12:33','Uncle Roger gặp món cơm chiên hoàn hảo.'],
   ['SGBP3sG3a9Y','Uncle Roger MAKE EGG FRIED RICE (3M Subscriber Special!)','mrnigelng','qt','B1','15:34','Uncle Roger tự nấu cơm chiên.'],
   ['weAb6lw617k','Can I Beat Gordon Ramsay?','Nick DiGiovanni','us','B1','23:25','Thi nấu với Gordon Ramsay.'],
   ['1fGScw5eX0M','10 Levels Of Spicy Food','Nick DiGiovanni','us','B1','19:38','Mười cấp độ cay.'],
   'efG56KcQj0Q']]],
 'cafe':[
  ['Pha ở nhà',[
   'st571DYYTR8',
   'epIgulaBryA',
   'X9tg3J5OiYU',
   ['rpyBYuu-wJI','Make Great Coffee with a Moka Pot','ChefSteps','us','A2','3:36','Pha cà phê bằng ấm Moka.'],
   ['BfDLoIvb0w4','The Ultimate Moka Pot Technique (Episode )','James Hoffmann','uk','B2','12:05','Dùng ấm Moka cho thật ngon.'],
   ['y1LUkfpTtu0','The Best Cheap Espresso Setup (£250 Budget)','James Hoffmann','uk','B2','19:12','Bộ pha espresso rẻ mà tốt.'],
   ['7HIGdYy5of4','The Best Espresso Machine Under £500','James Hoffmann','uk','B2','22:20','Máy espresso ngon trong tầm tiền.']]],

  ['Cà phê Việt Nam',[
   ['aHFiHD3Ij84','What is Vietnamese Coffee ( & How to Make it)','Annie Dang','us','B1','9:09','Cà phê Việt Nam là gì, pha sao.'],
   ['Cb-6UyXo7Js','How to Make Vietnamese Iced Coffee -- easy recipe','emmymade','us','B1','3:14','Cà phê sữa đá, làm thật dễ.'],
   ['Ke8ESh2XCgw','How to make Vietnamese coffee at home l GMA','Good Morning America','us','A2','1:34','Pha cà phê Việt Nam tại nhà.'],
   ['GIIrCRvWWTg','I Tried 7 Egg Coffees in Hanoi','Ted Aroi','us','B1','15:45','Uống thử bảy ly cà phê trứng ở Hà Nội.']]],

  ['Vẽ hình trên sữa',[
   'fN_iiDCxjPo',
   ['SiefJJv-Qho','Latte Art For Beginners: How To Pour Heart (Latte Art Tutorial)','European Coffee Trip','uk','B1','8:08','Rót hình trái tim cho người mới.'],
   ['tg_BWkx20hE','Barista Latte Art Training: Hearts, Tulips, and Swans (Easy for…','Morgan Eckroth','us','B1','8:06','Trái tim, hoa tulip, thiên nga.'],
   ['o86p0cKwjUw','How to Make Latte Art at Home','Starbucks Coffee','us','A2','2:23','Vẽ hình trên sữa tại nhà.']]],

  ['Gọi món cho đúng',[
   ['epMDcqKoQys','All Espresso Drinks Explained: Cappuccino vs Latte vs Flat White and more!','European Coffee Trip','uk','B1','7:38','Cappuccino, latte, flat white khác gì nhau.'],
   ['LUVwR2hd8Ks','Essential Coffee Drinks You Should Know','Morgan Eckroth','us','B1','18:20','Những món cà phê nên biết.'],
   ['93waR1jzoLA','Espresso Drinks Explained: Histories, Recipes and More…','James Hoffmann','uk','B2','15:52','Chuyện về từng món espresso.'],
   ['kEZZCQTSSAg','A Beginners Guide to Coffee Tasting','James Hoffmann','uk','B2','19:28','Tập nếm cà phê.']]],

  ['Nghề pha chế',[
   ['aJwdWeiSc8c',"A Day With a Barista in One of NYC's Busiest Coffee Shops",'NYT Cooking','us','B1','13:17','Một ngày ở quán đông nhất New York.'],
   ['rcTUvKYCEJo','A Day in the Life of a Barista','Indeed','us','A2','4:12','Một ngày của người pha chế.'],
   ['RycqbPnw9Vw','A day in a life of a Barista!','IssackxCoffee','us','B1','13:04','Đi làm cùng một barista.']]],

  ['Cà phê với cơ thể',[
   ['62wEk02YKs0','Coffee and what it does to your body - BBC World Service','BBC World Service','uk','B2','6:18','Cà phê làm gì với cơ thể.'],
   ['hmflDZ30ipc',"The Ugly Truth About Coffee's Effects On Your Body",'Doctor Mike','us','B1','6:36','Mặt trái của cà phê, bác sĩ Mike kể.'],
   ['f5pAlI13zVc','How Caffeine Affects Your Brain?','Institute of Human Anatomy','uk','B2','18:49','Caffeine và bộ não.'],
   'xQ156y4TtJs']]],
 'di':[
  ['Trước chuyến đi',[
   'oz4Dt3jnB-c',
   'GvzdLolM4rY',
   'ecgD1GLreZI',
   ['58HdRSTAFec',"European Travel Skills: Packing Light - Rick Steves' Europe Travel Guide","Rick Steves' Europe",'us','B1','4:11','Gói đồ thật nhẹ.'],
   ['slq23yeGZHM','17 Packing Tricks to Instantly Make More Room in Your Carry-On','Aly Smalls','us','B1','13:05','17 mẹo xếp vali cho rộng chỗ.'],
   ['aK5_2LZTxKY','Airport Security Line: What to Do the First Time in TSA)','Travel Tips by Laurie','us','B1','9:03','Lần đầu qua cửa an ninh sân bay.'],
   ['1DvFLiBmdTQ','My First Time Flying on an Airplane!','SciShow Kids','us','A2','4:54','Lần đầu đi máy bay, kể cho trẻ em.']]],

  ['Việt Nam',[
   'wVBNPBrOHv8',
   ['rbNZbC2IqLs','Vietnam Travel Guide: Best Things To Do in Vietnam 2027 4K','Island Hopper TV','us','B1','19:39','Đi Việt Nam nên làm gì.'],
   ['h3nS8BBKELA','Best places to travel in Vietnam in 2026','What The Pho','us','B1','13:38','Những nơi đẹp ở Việt Nam.'],
   ['SHauDoLWWJg','My crazy week in Vietnam',"Nas Daily's Best Videos",'qt','B1','11:01','Một tuần điên rồ ở Việt Nam.'],
   ['y1wHnjzF148','6 Things I Love About About Hanoi, Vietnam','Drew Binsky','us','B1','3:23','Sáu điều đáng yêu ở Hà Nội.'],
   ['WQo2DC3IJ8g','What Can $10 Get in Hanoi, Vietnam?','Drew Binsky','us','A2','1:14','10 đô mua được gì ở Hà Nội.'],
   ['BwhjfrqpCEU',"Why I'm Moving to Hanoi, Vietnam",'Drew Binsky','us','B1','3:42','Vì sao tôi dọn tới Hà Nội.']]],

  ['Nhật Bản, Singapore',[
   ['00ZXaXIABMY','15 Tips for First-Time Travellers to Japan','Japan Guide','us','B1','10:00','15 mẹo cho người đi Nhật lần đầu.'],
   ['QAA9xO40tDc','15 Japan Travel Tips for First Time Travelers (What I Wish I Knew)','Maya Lee','us','B1','11:21','Đi Nhật: những điều ước gì biết sớm.'],
   ['FTwxtyOEGyM','Japan Travel (2026)','World Wild Hearts','us','B1','15:07','Mười nơi đẹp nhất Nhật Bản.'],
   ['P_q3BdrFsLI','Singapore Vacation Travel Guide','Expedia','us','B1','5:27','Singapore trong 5 phút.'],
   ['L8sPZIkKywA','TOP 10 things to do in SINGAPORE','Hungry Passport','us','B1','12:49','Mười việc nên làm ở Singapore.']]],

  ['London, Paris, New York',[
   ['b8BQbguFbGk',"Museums of London Rick Steves' Europe Travel Guide","Rick Steves' Europe",'us','B1','11:22','Bảo tàng ở London.'],
   ['PP7lLcVYHfA',"London, England: Thames to the Tower - Rick Steves' Europe Travel Guide…","Rick Steves' Europe",'us','B1','2:59','Dọc sông Thames tới Tháp London.'],
   ['AQ6GmpMu5L8','Paris Vacation Travel Guide','Expedia','us','B1','6:29','Paris trong 6 phút.'],
   ['LFZ3pZuXMEU','Paris, France (2026)','World Wild Hearts','us','B1','19:57','15 việc hay nhất ở Paris.'],
   ['8d896SkuLyc','Ultimate New York City Travel Guide 2025: Top Neighborhoods for…','Expedia','us','B1','8:57','Những khu đáng đi ở New York.'],
   ['TT2R5B9F3EQ','How To See NYC in 3 Days (Without The Stress!)','Jon Barr','us','B1','16:43','New York trong ba ngày.']]],

  ['Đi một mình',[
   ['1VsqF1yUmbM','Intro to Solo Travel: Tips for Your First Time Traveling Alone','Pack Hacker','us','B1','11:43','Lần đầu đi một mình.'],
   ['kKdcumFGOrw','24 Solo Travel Tips & Hacks: travel alone without feeling lonely','Maya Lee','us','B1','10:54','24 mẹo để đi một mình mà không cô đơn.'],
   ['lTF1en41hq4','How To Plan A Solo Trip Abroad + Tips for Solo Travelers','Maddie Borge','uk','B1','16:19','Lên kế hoạch cho chuyến đi một mình.']]]],
 'cong-nghe':[
  ['Điện thoại',[
   ['ohqxP8EEumo','iPhone 18 Pro Review: All About that Chip','Marques Brownlee','us','B2','16:36','iPhone 18 Pro, chuyện nằm ở con chip.'],
   ['_oRgdlJUD18','iOS 27 Hands-On: Top 5 New Features!','Marques Brownlee','us','B1','15:19','Năm điều mới của iOS 27.'],
   ['JubXeaZX2gs','The BEST phone of 2026 is...','Android Authority','us','B1','10:56','Điện thoại tốt nhất năm 2026.'],
   ['1dC_5scDY90','The Best Phones of 2026 (I Tested Them All)','Matthew Moniz','ca','B1','11:08','Những điện thoại đáng mua nhất năm.'],
   ['Z6z_feacXW8',"Galaxy Z Fold 8 Review: Honeymoon's Over",'Marques Brownlee','us','B2','11:36','Galaxy Z Fold 8 sau những ngày đầu.'],
   ['eFUB_jL_XcM','So This is Peak Foldable','Marques Brownlee','us','B2','10:47','Điện thoại gập đã tới đỉnh.'],
   ['7OFVKTmT1pI',"Foldable Phones Should Have Failed. Why Didn't They?",'Mrwhosetheboss','uk','B2','14:51','Điện thoại gập đáng ra phải thất bại.'],
   ['gz1WB2BJuXQ','Is Your Phone SPYING On You?','Mrwhosetheboss','uk','B2','1:14','Điện thoại có nghe lén bạn không.'],
   '5aS-8QCRdGE']],

  ['Apple',[
   ['TD74a5g5rp0','Everything Apple announced in under 10 mins - Welcome Home 2026','Linus Tech Tips','ca','B1','9:57','Mọi thứ Apple vừa ra mắt, gói trong 10 phút.'],
   ['jwh3asyiIgs','iPhone Duo Event in 24 minutes','The Verge','us','B2','24:33','Buổi ra mắt iPhone Duo.'],
   'MnrJzXM7a6o',
   ['P2SraxoofFQ','From the archives: Apple releases first iPhone in 2007','CBS News','us','B1','2:20','Bản tin về chiếc iPhone đầu tiên.']]],

  ['Internet và máy tính',[
   ['TNQsmPf24go','How Does the Internet Work? - Glad You Asked S1','Vox','us','B1','19:54','Internet chạy thế nào.'],
   ['sMHzfigUxz4','How the Internet Works in 9 Minutes','ByteByteGo','us','B2','9:15','Internet trong 9 phút.'],
   ['x3c1ih2NJEg','How does the INTERNET work?','Sabin Civil Engineering','qt','B1','8:59','Internet giải thích bằng mô hình.'],
   ['Mzl4Wud_Bp0','What is The Cloud? A Basic Overview','Mashable','us','B1','3:12','Đám mây là gì.'],
   ['_a6us8kaq0g','Cloud Computing Explained','PowerCert Animated Videos','us','B1','8:37','Điện toán đám mây.'],
   ['QGIY1frbVik','Why the Internet is Dying.','Mrwhosetheboss','uk','B2','24:45','Vì sao Internet đang chết dần.'],
   'bSvTVREwSNw']],

  ['Con chip và tương lai',[
   ['IkRXpFIRUl4','How are microchips made?','TED-Ed','us','B2','5:29','Con chip được làm ra thế nào.'],
   ['1JkzrR-hznE','How ASML Makes Chips Faster With Its New $400 Million High NA Machine','CNBC','us','B2','17:25','Chiếc máy 400 triệu đô để làm chip.'],
   ['B3U1NDUiwSA','Quantum Computers Explained: How Quantum Computing Works','Science ABC','us','B1','5:41','Máy tính lượng tử là gì.'],
   ['JhHMJCUmq28','Quantum Computers Explained – Limits of Human Technology','Kurzgesagt – In a Nutshell','uk','B2','7:17','Máy tính lượng tử, giới hạn của con người.'],
   ['0BtDx7W6HOc','Joe Rogan - "What Is Quantum Computing?" - Sean Carroll Explains','JRE Clips','us','B2','6:06','Joe Rogan hỏi về máy tính lượng tử.'],
   '73jXmuClmc4']]],
 'mac':[
  ['73 câu hỏi, trong túi có gì',[
   ['G1FLUuDKRYI','73 Questions With Olivia Rodrigo','Vogue','us','B1','14:50','73 câu hỏi với Olivia Rodrigo.'],
   ['uIsg5x19Xu8','73 Questions With Jennifer Lawrence','Vogue','us','B1','14:31','73 câu hỏi với Jennifer Lawrence.'],
   ['AVAb-iLIwfA','73 Questions With Jennifer Lopez','Vogue','us','B1','11:20','73 câu hỏi với Jennifer Lopez.'],
   'XnbCSboujF4',
   'MGO4_8YRKro',
   ['Kg2t6fz4gQw',"Inside Zendaya's Louis Vuitton Bag",'Vogue','us','B1','8:55','Trong túi của Zendaya.'],
   ['gibHrNVNysU',"Inside Olivia Rodrigo's Vintage Fendi Bag",'Vogue','us','B1','11:16','Trong túi của Olivia Rodrigo.'],
   ['VBr1UkwmI4Y',"Inside Bella Hadid's YSL Bag",'Vogue','us','B1','4:58','Trong túi của Bella Hadid.']]],

  ['Mặc cho đẹp',[
   'TnNv7Zvui6E',
   'PaijMUFpdZQ',
   ['uxhqi8uNauU','How to Build a SIMPLE Capsule Wardrobe in 5 Easy Steps Minimalist Travel…','Miss Louie','us','B1','9:24','Tủ đồ gọn trong năm bước.'],
   ['1t0TqmwmGt0','HOW TO Build Your WARDROBE From SCRATCH! *very easy*','Desi Rich','us','B1','9:57','Dựng tủ đồ từ con số không.'],
   ['4GlJOTVcm5A','A New Simple Way to Build a Capsule Wardrobe','Alyssa Beltempo','ca','B1','17:33','Cách mới để có tủ đồ gọn.'],
   ['Fwv--P0lqK0','How To Dress For Your BODY TYPE (Real Examples That Actually Work!)','Desi Rich','us','B1','8:01','Mặc theo dáng người.'],
   ['xxGya7dCqfI',"\"I look bad in everything.\" dude, no. you're just not dressing for YOUR…",'Kaiti Yoo','us','B1','6:37','"Mặc gì cũng xấu": không phải đâu.'],
   ['iXR4AWCH_Sk','HOW TO THRIFT LIKE A PRO (*actually useful* thrifting tips)','bestdressed','us','B1','20:51','Mua đồ cũ như dân chuyên.']]],

  ['Thảm đỏ',[
   ['zXCHO7lpCfQ','Met Gala 2026: All the best, worst and weirdest celeb looks','news.com.au','au','B1','4:26','Met Gala 2026: đẹp nhất, lạ nhất.'],
   ['bZGb2icaeV0','every met gala 2026 messy moment','Rent Free','us','B2','12:00','Những lúc rối ren ở Met Gala 2026.'],
   ['ZLN-JythCFk',"Emma Chamberlain's Met Gala Dress Fitting",'Vogue','us','B1','12:23','Emma Chamberlain thử váy Met Gala.'],
   'pT3Sq62u60E',
   'WBtMVlA2TgQ']],

  ['Làm ra cái áo, đôi giày',[
   ['Xd7j0mJ1OSo','How New Balance Sneakers Are Made','Business Insider','us','B1','5:47','Đôi giày New Balance ra đời.'],
   ['9BXG9h3l7nU','How Nike Shoes Are Made in Factory','Captain Discovery','us','B1','17:07','Giày Nike làm trong nhà máy thế nào.'],
   ['LS8wuGu9CUo','Why Japanese Denim Is So Expensive','Business Insider','us','B1','11:07','Vì sao vải jean Nhật đắt thế.'],
   ['201B82SoXYI','How $200 Jeans Are Made','Insider','us','B1','3:39','Chiếc quần jean 200 đô.'],
   'j2H3qk0ZN5Q']]],
 'game':[
  ['Game đang hot',[
   ['RHDxKdYRM4g',"GTA 6's New Update is More Interesting Than We Thought",'Hazard','us','B1','11:11','Bản cập nhật mới của GTA 6.'],
   ['jQgJZlrrFSo',"25 Things Rockstar Didn't Think ANYONE Would Try (GTA 6)",'T5G','us','B1','12:24','25 điều người chơi thử trong GTA 6.'],
   ['dZSgdctfbzI',"You've been robbing banks WRONG this whole time in GTA 6...",'ShawnP','us','B1','16:10','Cướp nhà băng trong GTA 6 sao cho đúng.'],
   ['tOJlEjBqdd4','The New Switch 2 is BETTER','Austin Evans','us','B1','7:53','Máy Switch 2 bản mới.'],
   ['sibVMQEkpy0','Nintendo Switch 2: Everything You Need to Know Before Buying!','Tech Fowler','us','B1','21:30','Trước khi mua Switch 2.'],
   ['y0xHtvcKD5k','A Year After Its Release, Is The Nintendo Switch 2 Worth It?','GamingBolt','qt','B2','9:32','Một năm sau, Switch 2 có đáng tiền.']]],

  ['Minecraft',[
   'GHjeObM0mUY',
   ['BEH_fMgRNrc','Minecraft Beginners Guide - Part 1 - Tools, Weapons, Food and Surviving','Capp00','us','B1','12:01','Minecraft cho người mới, phần 1.'],
   ['R7ATTVv1kJk','The ULTIMATE Minecraft Beginners Guide','The Breakdown','us','B1','5:10','Bắt đầu Minecraft thật nhanh.']]],

  ['Người chơi, người làm',[
   ['toiVoGvgTRY','Faker Answers YOUR League of Legends Questions','Esports Spotlight','kr','A2','4:41','Faker trả lời câu hỏi về Liên Minh.'],
   ['K-NBcP0YUQI','How the inventor of Mario designs a game','Vox','us','B1','5:55','Cha đẻ của Mario làm game thế nào.'],
   ['qApEgUxp58k','51 Rapid-Fire Questions About The Legend Of Zelda: Breath Of The Wild','Game Informer','qt','B1','4:09','51 câu hỏi nhanh về Zelda.'],
   ['NxH4qKcW35U','How Speedrunners Beat Echoes of Wisdom in 30 Minutes (Speedrun Explained)','Linkus7','us','B2','24:37','Phá đảo Zelda trong 30 phút.'],
   ['MTWeFG-532c',"The Glitch That Killed Majora's Mask Speedrunning (almost)",'LunaticJ','us','B2','24:12','Lỗi game làm thay đổi cả cuộc đua.'],
   'PP8Zc778B8s']],

  ['Game từ đâu ra',[
   'x24KoVNliMk',
   ['xt3ccmwN5ZU','Video Game History','Cool School','us','A2','8:04','Lịch sử game cho trẻ em.'],
   ['VlhlGk_9X4A','Invention Of VIDEO GAME','Peekaboo Kidz','us','A2','6:54','Ai nghĩ ra trò chơi điện tử.'],
   ['GoyGlyrYb9c','A Brief History of Video Games','Ahoy','uk','B2','19:10','Lịch sử game từ đầu tới nay.'],
   ['C8YtdC8mxTU','How do Video Game Graphics Work?','Branch Education','us','B2','21:00','Hình trong game được vẽ ra sao.'],
   ['eANjGomWZp4','Game Development for Dummies','Thomas Brush','us','B1','12:28','Làm game cho người chưa biết gì.'],
   ['HP08BFEpneU',"How It's Actually Made - Video Games",'Huggbees','us','B2','5:37','Game được làm ra thế nào, kể vui.']]]],
 'cun':[
  ['Dạy cún',[
   ['gYjnAPtID1w','Puppy TRAINING - The FIRST 5 Things To Teach Any Puppy!','Tom Davis Dog Training','us','B1','10:10','Năm điều dạy cún trước tiên.'],
   ['g6eB8IeX_cs','3 Easy Things to Teach your NEW PUPPY!','Zak George','us','B1','7:42','Ba điều dễ dạy cho cún mới về.'],
   ['JRVCbd4pQOI','5 Puppy House Training Tips Every Puppy Owner NEEDS To Know','McCann Dog Training','ca','B1','8:35','Tập cho cún đi vệ sinh đúng chỗ.'],
   ['0tmKy2awfxE','How Puppies Train To Be Guide Dogs','Insider','us','B1','6:02','Cún con học làm chó dẫn đường.'],
   ['09ZJ8bgMKOg','How to train a guide dog - Guinness World Records','Guinness World Records','uk','B1','6:55','Dạy chó dẫn đường.']]],

  ['Hiểu loài chó',[
   'p7fXa2Occ_U',
   'tt40EK8kUmo',
   'gp_ChjQQPnU',
   ['tGlUZWNjxPA','The smartest dog in the world','60 Minutes','us','B1','12:59','Con chó thông minh nhất thế giới.'],
   ['2xJ0GlJ2ZnY','How Intelligent are Dogs, Really? (feat. @TraceDominguez)','PBS Terra','us','B1','9:35','Chó thật ra thông minh tới đâu.'],
   ['ZipzqCphi8s','The Science of DOGS','AsapSCIENCE','ca','B1','3:05','Khoa học về loài chó.'],
   ['Ik9dHDqlTpc','Every Dog Breed Explained (Part 1)','WIRED','us','B1','23:27','Các giống chó, giải thích từng con.'],
   ['ikxGwImO5sc','Why are there so many different kinds of dogs?','TED-Ed','us','B2','5:06','Vì sao có nhiều giống chó đến thế.'],
   ['tuRl8moQbXU','ALL The Dogs, Explained','MinuteEarth','us','B1','10:12','Mọi loài chó trong 10 phút.']]],

  ['Mèo',[
   ['7KowU4tPi7Q','Why Do Cats Purr?','SciShow','us','B1','3:22','Vì sao mèo kêu gừ gừ.'],
   ['7_zKkBKu1fs','How (And Why) Do Cats Purr?','BrainStuff - HowStuffWorks','us','B1','3:44','Mèo gừ gừ bằng cách nào.'],
   ['WzuhuaeS0aQ','Cat Body Language 101','Jackson Galaxy','us','B1','13:27','Đọc cử chỉ của mèo.'],
   ['UWohxDOXsl4','Can my Cats Get Along? Cat-to-Cat Body Language basics & Introduction Tips','Jackson Galaxy','us','B1','6:41','Hai con mèo có hợp nhau không.'],
   ['aEY_csYMglg','All About Kittens: Kitten Growth Stages & Milestones!','Jackson Galaxy','us','B1','14:19','Mèo con lớn lên thế nào.']]],

  ['Chuyện ấm lòng',[
   ['ZnE7A3x2DrI','Dog Found in Trash Bag Finds The PERFECT Family','The Dodo','us','B1','6:48','Chú chó trong túi rác tìm được nhà.'],
   ['VgjNBR53Cgc','3 Incredible Rescue Dog Transformations','The Dodo','us','B1','9:05','Ba chú chó thay đổi hẳn sau khi được cứu.'],
   ['30AfRJx-LJs','Dog Who Tried To Make Himself Disappear Learns (Some) People Are Good','The Dodo','us','B1','2:03','Chú chó sợ người học tin trở lại.']]]],
 'sach':[
  ['Đọc được nhiều hơn',[
   'KMTlsGsjwzg',
   'XU8BUptT3TU',
   'KeYl7l8vW_I',
   ['lAhFdLDqoiE','HOW TO READ MORE!! how i read 100 books a year','Jack Edwards','uk','B2','10:38','Một năm đọc 100 cuốn sách.'],
   ['3mKmyPDm0Sg','How to Actually Read More Books','WheezyWaiter','us','B1','10:14','Đọc nhiều hơn, làm thật sự thế nào.'],
   ['k420WX81lIU','Are you a book club-curious man? Here are rules for starting your own','PBS NewsHour','us','B1','3:17','Mở câu lạc bộ đọc sách cho người ngại.'],
   ['tnOqjK6AFDQ','a cosy autumnal day in london','Hannah Roadknight','uk','B1','12:17','Một ngày thu đi hiệu sách ở London.']]],

  ['Nhà văn nói',[
   ['cmZLl6EeJMg','J.K. Rowling 1998 Elephant House interview with STV','Color_me_jared','uk','B2','8:04','J.K. Rowling năm 1998, ở quán cà phê.'],
   ['D9Ihs241zeg','Chimamanda Ngozi Adichie: The Danger of a Single Story','TED','qt','B2','19:17','Nguy hiểm của một câu chuyện duy nhất.'],
   ['Md5XzoYZalU','The Dangers of The Single African Story: Chimamanda Ngozi Adichie','Pan African Lifestyle','qt','B2','4:21','Đoạn hay trong bài nói của Chimamanda.'],
   ['LTBm58TbPmA','Viet Thanh Nguyen on "The Sympathizer" at the 2016 AWP Book Fair','PBS Books','us','B2','11:48','Viet Thanh Nguyen nói về The Sympathizer.']]],

  ['Sách nói về thói quen, tiền bạc',[
   '1gdkBt9it84',
   'UI8Mlh99QGg',
   ['TJDcGv9OH4Q','The Psychology Of Money (by Morgan Housel)','The Swedish Investor','qt','B1','15:35','Tâm lý học về tiền, tóm tắt bằng hình vẽ.'],
   ['cuOHqTosWmA','Psychology of Money Explained - Rich Vs Wealthy - Morgan Housel','Book Buddy','us','B1','14:54','Giàu khác với sang: ý chính của một cuốn sách.']]],

  ['Nên đọc cuốn nào',[
   ['Vjr1pdRmZvs','Best Books Of All Time (According To Me)',"Steven's Book Reviews",'us','B1','17:14','Những cuốn hay nhất, theo ý một người mê sách.'],
   ['16P0NEAzeQI','New York Times releases list of top books of the 21st century','NBC News','us','B2','7:54','100 cuốn hay nhất thế kỷ 21.'],
   'y0Ro5UmLUq0',
   ['cwwK7NmfF9w','Why should you read Kurt Vonnegut?','TED-Ed','us','B2','5:24','Vì sao nên đọc Kurt Vonnegut.'],
   ['Vtkv3-endYc','Why should you read "Crime and Punishment"?','TED-Ed','us','B2','4:46','Vì sao nên đọc Tội ác và Hình phạt.'],
   ['4dn7TEjnbPY',"Why should you read Tolstoy's \"War and Peace\"?",'TED-Ed','us','B2','5:10','Vì sao nên đọc Chiến tranh và Hoà bình.']]]],
 'vu-tru':[
  ['Lên Mặt Trăng và xa hơn',[
   ['IfRqrrBbT-Y','Artemis II Moon Mission Complete!','NASA','us','B1','3:33','Chuyến Artemis II hoàn thành.'],
   ['HAyfSH-80bw','Artemis II: Mission around the moon','NBC News','us','B1','24:59','Artemis II: vòng quanh Mặt Trăng.'],
   ['SGxz4LQfRpo','ARTEMIS II: A Visual Masterpiece. 8K Cinematic Supercut','melodysheep','us','B1','8:11','Artemis II bằng hình ảnh tuyệt đẹp.'],
   ['s2U54BS25bE','Blastoff! SpaceX Starship launches to orbit for first time, booster…','VideoFromSpace','us','B1','13:35','Tàu Starship của SpaceX lên quỹ đạo.'],
   ['G6TJ14AKhME',"What Exactly Happened On SpaceX's FOURTEENTH Starship Test Flight!",'The Space Race','us','B1','14:39','Chuyến bay thứ 14 của Starship.'],
   ['ZQt3tQojWqA','SpaceX Starship Flight Test 15: Everything That Happened in 12 Minutes','CNET','us','B1','12:33','Chuyến bay thứ 15 của Starship.'],
   'OCjhCL2iqlQ',
   'NtQkz0aRDe8']],

  ['Sống trên trạm vũ trụ',[
   '3bCoGC532p8',
   'o8TssbmY-GM',
   'XkM_04Ch76E',
   ['SOCixRhRGDw','Take a Tour of the Space Station','SciShow Kids','us','A2','3:15','Đi thăm trạm vũ trụ, kể cho trẻ em.'],
   ['nmBbcNTUkOg','Step Inside the International Space Station (POV Tour)','NASA','us','B1','14:57','Đi trong trạm vũ trụ bằng mắt mình.'],
   ['zAxtRSNBXtM','A tour of the International Space Station with Andreas Mogensen','European Space Agency, ESA','qt','B1','7:38','Andreas Mogensen dẫn đi xem trạm.'],
   ['hsIWXg9tSww','Full Video: Astronaut Suni Williams says she missed the Fall colors in…','CBS Boston','us','B1','12:08','Suni Williams nhớ điều gì nhất trên đó.'],
   ['Yc0clnWXiao','NASA astronaut Suni Williams on hardest part of returning to Earth','KHOU 11','us','B1','5:18','Suni Williams kể phần khó nhất khi trở về.'],
   ['siL97hz8o2w','What Exactly Does Space Travel Do To Your Body?','Life Noggin','us','B1','3:51','Cơ thể ra sao khi đi vũ trụ.'],
   ['FG-_N51_FSY','What Happens to Your Body in Space','Dark Science','us','B1','10:56','Trong vũ trụ cơ thể thay đổi gì.']]],

  ['Hố đen, Sao Hoả và vũ trụ rộng lớn',[
   ['e-P5IFTqB98','Black Holes Explained – From Birth to Death','Kurzgesagt – In a Nutshell','uk','B2','5:56','Hố đen từ lúc sinh tới lúc chết.'],
   ['kOEDG3j1bjs','Black Holes 101: National Geographic','National Geographic','us','B1','3:11','Hố đen, giải thích ngắn.'],
   ['X4fcI4PMvwg','BLACK HOLE: The Dr. Binocs Show','Peekaboo Kidz','us','A2','3:24','Hố đen, kể cho trẻ em.'],
   ['5NU2t5zlxQQ','How Big is the Universe?','minutephysics','us','B1','4:17','Vũ trụ lớn cỡ nào.'],
   ['pSHVbLPWA28','How Big is The Universe?','Science Time','us','B1','11:10','Vũ trụ rộng tới đâu.'],
   ['Iy7NzjCmUf0','How the Universe is Way Bigger Than You Think','RealLifeLore','us','B1','9:06','Vũ trụ còn lớn hơn bạn nghĩ.'],
   ['Hbh0tRaZUmw',"Signs of Life on Mars? NASA's Discovery, Explained",'NOVA PBS Official','us','B1','3:47','Dấu vết sự sống trên Sao Hoả.'],
   ['_wdrFB_SpzI','NASA Probably Just Found Life On Mars','AstroKobi','au','B1','14:16','NASA có thể đã tìm thấy sự sống trên Sao Hoả.']]]],
 'tap':[
  ['Yoga, giãn cơ',[
   'klmBssEYkdU',
   'g6DdOHaAmSQ',
   ['C2RAjUEAoLI','10 min Gentle Morning Yoga for Beginners (NO PROPS)','Yoga with Kassandra','us','A2','11:18','Yoga sáng 10 phút cho người mới.'],
   ['EvMTrP8eRvM','15 min Gentle Yoga for Flexibility & Stress Reduction','Yoga with Kassandra','us','A2','16:20','Yoga nhẹ 15 phút cho đỡ căng thẳng.'],
   ['Ho9em79_0qg','Yoga For Hips & Lower Back Release','Yoga With Adriene','us','A2','23:20','Yoga cho hông và lưng dưới.'],
   ['FI51zRzgIe4',"8 Minute Stretching Routine For People Who AREN'T Flexible!",'Tone and Tighten','us','A2','8:56','Giãn cơ 8 phút cho người cứng người.'],
   ['COO2S7lPBzA','10 Minute Total Body Stretch! [Daily Flexibility Routine for Beginners]','Tone and Tighten','us','A2','10:49','Giãn cơ toàn thân 10 phút.'],
   ['nm-fxV-bwWg','6 Minute Stretching Routine For Tight Hips and Low Back Pain','Tone and Tighten','us','A2','7:41','Giãn hông và lưng 6 phút.']]],

  ['Tập tại nhà',[
   '8gQbgyTlS-8',
   ['LvV7K_i7aDQ','10 MIN FULL BODY SWEAT SESH (no repeats, no jumping, no equipment)','MadFit','us','A2','11:30','Toàn thân 10 phút, không nhảy.'],
   ['PwXUHMKamP8','10 Min Cardio Hiit Workout - ALL Standing - Full Body, No Equipment, No…','Nobadaddiction','us','A2','10:36','Đốt mỡ 10 phút, tập đứng.'],
   ['bQKIczEj8m4','10 Min Morning Workout (no Equipment Bodyweight Workout!)','Fraser Wilson','au','A2','10:23','Tập sáng 10 phút, không cần dụng cụ.'],
   ['IODxDxX7oi4','The Perfect Push Up','Calisthenicmovement','us','A2','3:38','Chống đẩy cho đúng.'],
   ['I9fsqKE5XHo','Do Push-Ups with Proper Form!','Upright Health','us','B1','6:51','Chống đẩy đúng dáng.'],
   ['3M1PY4Ygv6U',"Don't Do Planks or Sit-Ups, Train Your CORE.",'Bro Pump','us','B1','8:04','Tập bụng không cần gập bụng.'],
   ['Tjd4TTI4NE8','Most Ab Exercises Are a Waste Of Time (you need to hear this)','trainer winny','us','B1','8:12','Phần lớn bài tập bụng là phí công.'],
   ['y5BpvYGyVb0','Military Sit Ups (bad For Your Back?)','ATHLEAN-X','us','B1','4:30','Gập bụng có hại lưng không.']]],

  ['Chạy',[
   ['kVnyY17VS9Y','11 Beginner Run Tips','Global Triathlon Network','uk','B1','6:30','11 mẹo cho người mới chạy.'],
   ['vqV0j68ulJA','How to Get Into Running: Everything I Wish I Knew When I Started','Global Triathlon Network','uk','B1','7:44','Bắt đầu chạy: những điều ước gì biết sớm.'],
   ['GwKnceMTw9Y',"Ultimate Beginner's Guide to Running",'Shervin Shares','us','B1','24:17','Hướng dẫn chạy từ đầu.']]],

  ['Bơi',[
   ['p6ROh-M7S0k','5 Beginner Swim Tips!','Global Triathlon Network','uk','B1','9:09','Năm mẹo bơi cho người mới.'],
   ['wrHL1igBhOg','How To Swim Perfect Freestyle in 2026','Fares Ksebati','us','B1','11:14','Bơi sải cho đẹp.'],
   ['G-Gy76-tGLE','How To Swim Laps: 5 Beginner Mistakes to AVOID','MySwimPro','us','B1','6:13','Năm lỗi người mới bơi hay mắc.'],
   '8c_lt66Yvn4']],

  ['Tập cùng ngôi sao',[
   ['WwVs1qVaOb4','MrBeast Takes On My Workout Circuit','Chris Hemsworth','au','B1','5:43','MrBeast thử bài tập của Chris Hemsworth.'],
   ['KjLs69aRoUA','We Built a Custom Gym For My Mates and Trainers','Chris Hemsworth','au','B1','14:01','Chris Hemsworth xây phòng tập cho bạn bè.'],
   'FnfryZmTytI']]],
 've':[
  ['Tập vẽ',[
   ['7q3Y6cyE0LI','How To Draw A Teddy Bear - US National Teddy Bear Day','Art for Kids Hub','us','A2','5:30','Vẽ gấu bông, theo từng nét.'],
   ['2iF-9DAqYu8','How To Draw A Baby Axolotl','Art for Kids Hub','us','A2','4:54','Vẽ con kỳ giông bé xíu.'],
   ['VtgB2pCC73M','How to ACTUALLY Start Drawing? (for beginners)','KeshArt','us','B1','2:31','Bắt đầu vẽ thật ra thế nào.'],
   ['10dBjmFDD-k','Learn Face Drawing In 9 Minutes With Loomis Method!!','One Pencil drawing','us','B1','9:01','Vẽ mặt người trong 9 phút.'],
   ['65kzDOSKU60','An Essential Lesson In Watercolour','Karen Rice Art','uk','B1','16:23','Bài học màu nước quan trọng nhất.']]],

  ['Hiểu tranh',[
   ['PMerSm2ToFY',"The unexpected math behind Van Gogh's \"Starry Night\"",'TED-Ed','us','B2','4:39','Toán học ẩn trong tranh Van Gogh.'],
   ['crCPVoPsTtk',"Great Art Explained: Vincent Van Gogh's The Starry Night",'Great Art Explained','uk','B2','20:14','Bức Đêm đầy sao của Van Gogh.'],
   ['0nBMyj-r92A',"Neil deGrasse Tyson on Van Gogh's \"Starry Night\"",'StarTalk','us','B1','6:27','Neil deGrasse Tyson nói về Đêm đầy sao.'],
   ['yRK_uCMwZPY','Why is the Mona Lisa so famous?','TED-Ed','us','B2','5:37','Vì sao nàng Mona Lisa nổi tiếng.'],
   ['A_DRNbpsU3Q',"Why Is the 'Mona Lisa' So Famous?",'Great Big Story','us','B1','2:18','Mona Lisa, chuyện ngắn.'],
   ['T9JvUDrrXmY','Mona Lisa: Great Art Explained','Great Art Explained','uk','B2','13:51','Nhìn kỹ nàng Mona Lisa.']]],

  ['Chụp ảnh',[
   'ixRKeQMa7Nc',
   'PW8tr4j1ZWE',
   ['S57BEqoeNvg','10 PRO TIPS For Incredible iPhone Photos','iPhone Photography School','us','B1','14:27','Mười mẹo chụp bằng iPhone.'],
   ['KfVG_2n-iTM','7 Little-Known Tricks For Incredible iPhone Photography','iPhone Photography School','us','B1','10:14','Bảy mẹo iPhone ít người biết.'],
   ['BOQcSfoz8Uk','5 iPhone Photography Tips with Kristi Hemric','B&H Photo Video Pro Audio','us','B1','3:51','Năm mẹo chụp ảnh bằng điện thoại.'],
   ['O5oAxxzTG34','5 Street Photography Tips Every Photographer Should Know','Faizal Westcott','us','B1','12:55','Năm mẹo chụp đường phố.'],
   ['Dyf2WDPttko','5 Priceless Street Photography Tips From A Pro!','Jason Vong','us','B1','12:02','Dân chuyên chỉ cách chụp đường phố.'],
   ['AuoMaGMBHVg','16 street photography tips that actually make a difference','Mike Chudley','uk','B2','19:22','16 mẹo chụp phố làm ảnh khác hẳn.'],
   'v6bqRIjwddE']]],
 'kinh-doanh':[
  ['Gọi vốn, thuyết phục',[
   'ae5MssJ8en4',
   ['zHP7kntYtAY','Shark Tank US: Mark Cuban Calls Jax Sheets The Best Pitch Ever','Sony Pictures Television','us','B1','10:03','Màn gọi vốn hay nhất, theo Mark Cuban.'],
   ['l0hVIH3EnlQ','The Secret to Successfully Pitching an Idea','TED','us','B1','4:47','Bí quyết trình bày một ý tưởng.'],
   ['hFL0qLOihzc','How to Pitch a TV Show Idea TV Writing & Development: Ep6','StudioBinder','us','B1','3:28','Trình bày ý tưởng phim truyền hình.'],
   '7P2aJ6oFyGo']],

  ['Người sáng lập',[
   'yLFt0hdBMaI',
   ['GltlJO56S1g',"Jeff Bezos In 1999 On Amazon's Plans Before The Dotcom Crash",'CNBC','us','B1','7:45','Jeff Bezos năm 1999.'],
   ['8OsY1V3iN6E','Jeff Bezos: "Nerd of the Amazon"','60 Minutes','us','B1','13:40','Jeff Bezos, "chàng mọt sách của Amazon".'],
   ['M-ZH3psUbfU','Elon Musk: Advice for Young People','Lex Clips','qt','B1','8:19','Elon Musk khuyên người trẻ.'],
   ['6sUwRiIncKU',"Tesla CEO Elon Musk: I'll say what I want to say, and if we lose money…",'CNBC Television','qt','B2','5:11','Elon Musk: tôi nói điều tôi muốn nói.'],
   ['cUNX3azkZyk',"Mark Zuckerberg's 2004 Interview: See How Far He And Facebook Have Come",'CNBC','us','B1','3:45','Mark Zuckerberg năm 2004.'],
   ['G6DOhioBfyY',"Mark Zuckerberg: \"I'm really sorry that this happened\"",'CNN','us','B2','14:56','Mark Zuckerberg xin lỗi.'],
   ['9DBJXRy5dvk','MrBeast Shares His Best YouTube Advice','Think Media','us','B1','19:27','MrBeast chỉ cách làm YouTube.'],
   ['3A8kawxMOcQ','How Mr. Beast Became Successful on YouTube','PowerfulJRE','us','B1','14:57','MrBeast nổi lên thế nào.'],
   '1i9kcBHX2Nw']],

  ['Phỏng vấn xin việc',[
   ['HG68Ymazo18','How to Prepare for a Job Interview: Common Questions, Body Language and…','Indeed','us','A2','4:58','Chuẩn bị phỏng vấn: câu hỏi hay gặp.'],
   ['mmQcX6HpCGs','6 Steps to ACE your Job Interview (+ pep talk!)','AdviceWithErin','us','B1','10:27','Sáu bước để phỏng vấn thật tốt.'],
   ['ZU9x1vFx5lI','Stand Out in a Job Interview','Harvard Business Review','us','B1','10:06','Nổi bật khi phỏng vấn.'],
   'lg48Bi9DA54']],

  ['Tiếp thị',[
   ['8Sj2tbh-ozE','Introduction To Marketing','Adam Erhart','ca','B1','6:25','Tiếp thị là gì, bài mở đầu.'],
   ['QusJ4fpWQwA','What Is Marketing In 3 Minutes','Shane Hummus','us','B1','3:01','Tiếp thị trong ba phút.'],
   ['zslTD2MqO0E','What is Marketing?','Leaders Talk - ThinkEduca','qt','B1','16:12','Bốn chữ P của tiếp thị.']]],

  ['Chuyện các hãng lớn',[
   ['XUBeH7VQaFY','How Starbucks Became An $80B Business','CNBC','us','B1','7:40','Starbucks thành hãng 80 tỉ đô.'],
   ['1-OJX1rwnl8','Why Starbucks Operates Like a Bank','The Wall Street Journal','us','B2','7:22','Starbucks chạy như một ngân hàng.'],
   ['yz6o31J-eUk','Starbucks: The First 50 Years','Starbucks Coffee','us','B1','8:30','50 năm đầu của Starbucks.'],
   ['kJVj3vp-lho',"How McDonald's Really Makes Money",'PolyMatter','us','B2','9:07',"McDonald's thật ra kiếm tiền bằng gì."],
   ['kr_iqkRcLHU',"How Much Mcdonald's Franchise Owners Really Make Per Year",'Mashed','us','B1','4:42',"Chủ một tiệm McDonald's kiếm bao nhiêu."]]]],
};

# sua_cau.py <canh.json> <ra.json>: nối lại các câu bị bẻ đôi, đưa từ lạc về đúng câu. Chữ không đổi, chỉ đổi chỗ ngắt, dấu câu và chữ hoa.
# mỗi mục: (tập, câu đầu, câu cuối, [(câu tiếng Anh mới, nghĩa mới), …])
import sys,json,re
SUA=[
('v1-1',9,10,[('Well, Anna with two "n\'s"... Welcome to 1400 Irving Street!','Vậy thì Anna có hai chữ "n"... Chào mừng bạn đến số 1400 phố Irving!')]),
('v1-4',19,19,[('I have a...',None)]),
('v1-4',21,21,[('I have a...',None)]),
('v1-17',9,9,[("Let's see... I'm busy.",None)]),
('v1-22',50,51,[('When I see that blue ocean, I want to leave Washington, D.C. immediately and go to the beach!','Khi nhìn thấy biển xanh kia, mình muốn rời Washington, D.C. ngay lập tức để ra biển!')]),
('v1-24',3,4,[('Dear Penelope, life in Washington, D.C. is interesting.','Penelope thân mến, cuộc sống ở Washington, D.C. thú vị lắm.')]),
('v1-25',19,20,[('When you find an American symbol, you win points and a Fun Fact about a U.S. President.','Khi tìm được một biểu tượng nước Mỹ, bạn được điểm và một Chuyện Vui về một Tổng thống Mỹ.')]),
('v1-25',23,24,[('The Statue of Liberty for 20 points, Uncle Sam for 40 points and the American flag for 60 points.','Tượng Nữ thần Tự do được 20 điểm, Chú Sam 40 điểm và lá cờ Mỹ 60 điểm.')]),
('v1-26',2,2,[("You have to find things that aren't really there...",'Anna nhớ Dan đã nói: Bạn phải tìm những thứ không thật sự ở đó...')]),
('v1-26',3,4,[('When you find an American symbol, you win points and a Fun Fact about a U.S. President.','Khi tìm được một biểu tượng nước Mỹ, bạn được điểm và một Chuyện Vui về một Tổng thống Mỹ.')]),
('v1-27',0,1,[("Hello! I'm sure that today, in Washington, D.C., there are a lot of great things to do.",'Chào bạn! Mình chắc là hôm nay, ở Washington, D.C., có nhiều thứ hay để làm.')]),
('v1-27',3,4,[("I'm sick.",'Mình ốm rồi.'),("Right now, I'm going to call my boss and tell her I cannot come in to work.",'Bây giờ mình sẽ gọi cho sếp báo là không đi làm được.')]),
('v1-29',23,24,[('When I was a little girl... I was not like other children.','Hồi mình còn bé... mình không giống những đứa trẻ khác.')]),
('v1-29',30,30,[('They also played ball. But not me.',None)]),
('v1-29',32,33,[("In fact, I wanted to be... don't laugh... President of the United States.",'Thật ra mình muốn làm... đừng cười nhé... Tổng thống Mỹ.')]),
('v1-35',27,28,[('I bought a jar of peanut butter and a loaf of bread...','Mình mua một lọ bơ lạc và một ổ bánh mì...'),('No, wait... two loaves of bread.','Không, khoan... hai ổ bánh mì.')]),
('v1-36',0,1,[("Last time on Let's Learn English, Marsha and I invited friends to a dinner party.",'Lần trước, Marsha với mình mời bạn bè đến ăn tối.'),('But I shopped with the wrong list.','Nhưng mình đi mua đồ theo nhầm danh sách.')]),
('v1-40',1,2,[('Some people, at the start of a new year, make a resolution -- a promise to yourself to be better.','Đầu năm mới, có người đặt quyết tâm, tức là hứa với mình sẽ tốt hơn.')]),
('v1-40',38,39,[("'You will never... get out of the woods alive.'",'"Ngươi sẽ không bao giờ... sống sót ra khỏi khu rừng này."')]),
('v1-43',47,50,[("Won't you give? Could you... Thank you very much, sir!",'Cho tôi xin, cho... Cảm ơn anh nhiều!'),("Would you give me money, won't you give... Thank you very much!",'Cho tôi xin ít tiền, cho tôi xin... Cảm ơn nhiều!'),("Could you give, won't you give me money... until next time!",'Cho tôi xin, cho tôi xin ít tiền... hẹn lần sau nhé!'),("Won't you give me money?",'Cho tôi xin ít tiền nhé?')]),
('v1-47',19,20,[('Well, Anna, last night I was watching the online video course, "You CAN Fix a Car Yourself!"','À Anna, tối qua mình xem khóa học trên mạng "Bạn CÓ THỂ Tự Sửa Xe!"')]),
('v1-47',28,28,[('I have this...','Mình có cái này...')]),
('v1-47',31,32,[("But, Anna, I don't need your... help.",'Nhưng Anna, mình không cần bạn... giúp.')]),
('v1-52',34,35,[('To prepare for your play, I had to find out what it was like to BE a tree in the world.','Để chuẩn bị cho vở kịch của chị, tôi phải tìm hiểu làm một cái cây trên đời thì thế nào.')]),
('v1-52',36,37,[('I had to find out where to eat, where to shop, where to meet people and how to get around the city.','Tôi phải tìm hiểu ăn ở đâu, mua sắm ở đâu, gặp mọi người ở đâu và đi lại trong thành phố thế nào.')]),
('v2-2',4,5,[('So, as I said at the meeting last week, I have new assignments for everyone at The Studio.','Như chị đã nói ở cuộc họp tuần trước, chị có việc mới cho mọi người ở Xưởng phim.')]),
('v2-6',17,18,[('Hey, did you know that this bus... um, boat was created during World War II to carry people and supplies?','Này, bạn có biết chiếc xe... ừm, chiếc thuyền này ra đời trong Thế chiến thứ hai để chở người và hàng không?')]),
('v2-6',33,34,[('Penelope, the only thing between us and the President is the street...','Penelope, giữa mình với Tổng thống chỉ còn con đường...'),('And a park... and a security gate... and police officers... with guns.','Và một công viên... một cổng an ninh... và cảnh sát... có súng.')]),
('v2-8',9,10,[('This festival, which is known as one of the biggest food festivals in the United States, brings together barbecue lovers from all over the country!','Lễ hội này, vốn nổi tiếng là một trong những lễ hội ẩm thực lớn nhất nước Mỹ, gom người mê thịt nướng từ khắp cả nước về!')]),
('v2-11',29,30,[('It will give us the temperature, wind speed, wind direction and amount of snowfall... in real time! Boom, boom!','Nó cho mình biết nhiệt độ, sức gió, hướng gió và lượng tuyết rơi... ngay lúc đang diễn ra! Bùm, bùm!')]),
('v2-11',41,42,[('So far, in Washington, D.C., 29 inches of snow has fallen.','Đến giờ, ở Washington, D.C., tuyết đã rơi 29 inch.')]),
('v2-16',34,35,[('Just answer this one question: As a child, what did you use to do to feel happy?','Chỉ cần trả lời một câu: hồi nhỏ, bạn hay làm gì để thấy vui?')]),
('v2-20',12,14,[('People all over town are saying that if you like cars, this is the place to be!','Khắp thành phố ai cũng nói nếu bạn thích xe hơi thì phải đến đây!')]),
('v2-21',12,13,[("Well, from the way he was speaking, I don't think he likes cake or presents or fun.",'Nghe cách anh ấy nói, mình nghĩ anh ấy không thích bánh, không thích quà, không thích vui.')]),
('v2-23',22,23,[("Now, Emma, let's talk about your schedule.",'Nào Emma, nói về lịch của chị nhé.'),('Tell me... I mean, tell us exactly where you will be and when. Exactly.','Kể tôi nghe... Ý tôi là, kể cho mọi người biết chính xác chị sẽ ở đâu, lúc nào. Chính xác nhé.')]),
('v2-30',15,15,[("I guess... not so good. I'm dying!?",None)]),
]
GACH=lambda w:not re.search(r'\w',w)
goc=lambda w:re.sub(r"[^a-z0-9]","",w.lower())
def chuyen(C):
    """w thành giây thật của từng từ; trả về bản mới cùng số câu đã đổi"""
    for f in C.values():
        for l in f['l']: l[5]=[round(l[3]+int(l[5][j:j+2],36)/50,3) for j in range(0,len(l[5]),2)]
    return C
def sua(C):
    n=[0,0]
    for k,i,j,moi in sorted(SUA,key=lambda x:(x[0],-x[1])):
        f=C[k]; cu=f['l'][i:j+1]; T=[]
        for l in cu:
            t=l[1].split(); assert len(t)==len(l[5]),(k,l[1])
            for w,x in zip(t,l[5]):
                p=[y for y in re.split(r'(?<=\w)\.\.(?=\w)',w)] # "guess..not" là hai từ
                for y in p:
                    if not GACH(y): T.append((goc(y),x))
        p=0; ra=[]
        for en,vi in moi:
            w=[]
            for x in en.split():
                if GACH(x): w.append(T[p][1]); continue
                assert goc(x)==T[p][0],(k,i,x,T[p]); w.append(T[p][1]); p+=1
            assert vi or len(cu)==len(moi)==1; ra.append([cu[0][0],en,vi or cu[0][2],w[0],None,w])
        assert p==len(T),(k,i,p,len(T))
        for x,y in zip(ra,ra[1:]): x[4]=y[3]
        ra[0][3]=cu[0][3]; ra[-1][4]=cu[-1][4]
        f['l'][i:j+1]=ra; lech=len(ra)-len(cu); assert not any(i<s<=j for s in f['s']),(k,i,f['s'])
        f['s']=[s+lech if s>j else s for s in f['s']]; n[0]+=len(cu); n[1]+=len(ra)
    return n
if __name__=='__main__':
    C=chuyen(json.load(open(sys.argv[1]))); n0=sum(len(f['l']) for f in C.values()); n=sua(C); json.dump(C,open(sys.argv[2],'w'),ensure_ascii=False)
    print('sửa',n[0],'câu thành',n[1],'| cả kho',n0,'->',sum(len(f['l']) for f in C.values()))

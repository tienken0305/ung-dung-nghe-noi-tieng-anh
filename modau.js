// Màn mở đầu: mỗi lần mở app, Bara bay khinh khí cầu tới một nơi khác, kèm một bản nhạc khác và vài câu tiếng Anh nói được ngay. Sắp Tết, sắp năm mới thì cảnh Tết và năm mới xen vào.
// n: nơi đang tới; tua: các lời chào [Anh, Việt], chọn câu nào thì xem moTua; nhac: [file trong audio/mo, tên bài, người viết]; cau: câu nói và nghĩa, mỗi lần đưa ra ba câu
// canh: cảnh vẽ trong canhmo.js; nen: hình vẽ trong canhve.js; không có cả hai là bầu trời theo giờ (bautroi.js). bar: màu dải sau đồng hồ của điện thoại; bong: màu khinh khí cầu, chữ trên đai, đồ Bara đội
// Giọng đọc các câu này nằm ở gói mo (audio/us/mo.mp3, audio/uk/mo.mp3). Sửa câu ở đây thì thu lại gói đó: tools/voice-text.js rồi tools/voices.py
const KML='Kevin MacLeod', MODAU = {
  tet:{n:'Hồ Gươm, Hà Nội',canh:'tet',bar:'#7c1a36',nhac:['tet','Tet Is Coming','Fluentia'],tua:[['Tet is coming!','Tết sắp tới rồi!'],['Happy Lunar New Year!','Chúc mừng năm mới!']],
    cau:[['Tet is just around the corner!','Tết sắp tới nơi rồi!'],['Have you bought your peach blossoms yet?','Bạn mua cành đào chưa?'],["I can't wait to see my family.",'Mong được gặp cả nhà quá.'],["We're making banh chung this weekend.",'Cuối tuần này nhà mình gói bánh chưng.'],['What do you usually do during Tet?','Tết bạn hay làm gì?']],
    trong:[['Wishing you health and happiness!','Chúc bạn sức khoẻ và hạnh phúc!'],["Here's some lucky money for you!",'Lì xì cho bạn đây!'],['May all your wishes come true.','Chúc mọi điều bạn mong đều thành.'],['I ate way too much banh chung.','Mình ăn bánh chưng nhiều quá rồi.']]},
  mai:{n:'Chợ hoa miền Tây',canh:'mai',bar:'#a8451a',nhac:['tet2','River of Flowers','Fluentia'],tua:[['Spring is in the air!','Xuân đang về!'],['Happy Lunar New Year!','Chúc mừng năm mới!']],
    cau:[['Are you going home for Tet?','Tết này bạn có về quê không?'],['The flower market is packed today.','Chợ hoa hôm nay đông nghịt.'],['How much is this pot of flowers?','Chậu hoa này bao nhiêu ạ?'],['Can you give me a discount?','Bớt cho mình chút được không?'],['Let me help you clean the house.','Để mình phụ dọn nhà cho.']],
    trong:[['Come in, come in! Have some tea.','Vào nhà đi! Uống trà nhé.'],['Happy New Year, Grandma!','Con chúc mừng năm mới bà ạ!'],["You haven't changed a bit!",'Bạn chẳng thay đổi chút nào!'],['Help yourself to some candied fruit.','Ăn mứt tự nhiên nhé.']]},
  nam:{n:'Bến Bạch Đằng, Sài Gòn',canh:'nam',bar:'#04061f',nhac:['happyboy','Happy Boy End Theme',KML],tua:[['Happy New Year 2027!','Chúc mừng năm mới 2027!'],['Hello, 2027!','Chào năm 2027!']],
    cau:[["Any New Year's resolutions?",'Năm mới bạn có mục tiêu gì chưa?'],['This is the year I speak English.','Năm nay mình nhất định nói được tiếng Anh.'],["Let's count down together!",'Cùng đếm ngược nào!'],["Here's to a great year ahead!",'Chúc một năm thật tuyệt vời!'],["How did you spend New Year's Eve?",'Đêm giao thừa bạn làm gì?'],['New year, new me!','Năm mới, mình mới!']]},
  london:{n:'London, nước Anh',canh:'london',bar:'#1d2a6b',nhac:['riley','Life of Riley',KML],tua:[['Hello, London!','Chào London!']],
    cau:[['Fancy a cup of tea?','Uống tách trà không?'],['Lovely weather today, isn\'t it?','Hôm nay trời đẹp nhỉ?'],['Mind the gap, please.','Xin chú ý khoảng hở. (loa ở ga tàu)'],['Cheers, mate!','Cảm ơn nhé, bạn hiền!'],['Sorry, is this seat taken?','Xin lỗi, chỗ này có ai ngồi chưa?'],["Where's the nearest Tube station?",'Ga tàu điện ngầm gần nhất ở đâu?']]},
  newyork:{n:'New York, nước Mỹ',canh:'newyork',bar:'#0a1140',nhac:['hepcats','Hep Cats',KML],tua:[['Hello, New York!','Chào New York!']],
    cau:[["How's it going?",'Dạo này sao rồi?'],['Can I get a coffee to go?','Cho mình một cà phê mang đi.'],['This city never sleeps.','Thành phố này không bao giờ ngủ.'],["It's about a ten-minute walk.",'Đi bộ chừng mười phút là tới.'],['Keep the change.','Khỏi thối lại nhé.'],["What's good here?",'Ở đây có món gì ngon?']]},
  sydney:{n:'Sydney, nước Úc',canh:'sydney',bar:'#0a63c2',nhac:['beach','Beachfront Celebration',KML],tua:[["G'day, mate!",'Chào bạn hiền! (kiểu Úc)']],
    cau:[['No worries!','Không sao đâu!'],["Let's hit the beach this arvo.",'Chiều nay ra biển đi. (arvo: buổi chiều)'],["It's summer in December here.",'Ở đây tháng Mười Hai là mùa hè.'],["Don't forget your sunscreen.",'Nhớ bôi kem chống nắng nhé.'],['How ya going?','Bạn khoẻ không? (kiểu Úc)']]},
  halong:{n:'Vịnh Hạ Long',nen:'halong',bar:'#274f8d',nhac:['carefree','Carefree',KML],tua:[['Good morning, Ha Long!','Chào buổi sáng, Hạ Long!']],
    cau:[['The view is breathtaking.','Cảnh đẹp nghẹt thở.'],["Let's go kayaking!",'Đi chèo thuyền kayak đi!'],['Could you take a picture of us?','Bạn chụp giúp tụi mình tấm hình nhé?'],['I could stay here forever.','Mình ở đây mãi cũng được.'],['Take your time.','Cứ từ từ thôi.']]},
  hoian:{n:'Phố cổ Hội An',nen:'hoian',bar:'#1a1746',nhac:['monkeys','Monkeys Spinning Monkeys',KML],tua:[['Welcome to Hoi An!','Chào mừng tới Hội An!']],
    cau:[['Make a wish!','Ước một điều đi!'],['How much is this lantern?','Cái đèn lồng này bao nhiêu?'],["It's my treat.",'Bữa này để mình mời.'],['This place feels magical.','Chỗ này như trong truyện cổ tích.'],['Can you recommend a good restaurant?','Bạn chỉ giúp mình một quán ngon nhé?']]},
  saigon:{n:'Sài Gòn',nen:'saigon',bar:'#3a2a78',nhac:['cheery','Cheery Monday',KML],tua:[['Good evening, Saigon!','Chào buổi tối, Sài Gòn!']],
    cau:[['Long time no see!','Lâu quá không gặp!'],["Let's grab a bite.",'Đi ăn chút gì đi.'],["I'm running a bit late.",'Mình tới trễ một chút.'],['One iced milk coffee, please.','Cho mình một cà phê sữa đá.'],['Traffic is crazy today.','Hôm nay kẹt xe kinh khủng.']]},
  ruong:{n:'Mù Cang Chải',nen:'ruong',bar:'#3f97cf',nhac:['fluffing','Fluffing a Duck',KML],tua:[['What a beautiful day!','Một ngày đẹp quá!']],
    cau:[['The air is so fresh here.','Không khí ở đây trong lành quá.'],['Are we there yet?','Sắp tới chưa?'],["Let's take a break.",'Nghỉ một chút nào.'],['It was worth the climb.','Leo mệt mà đáng.']]},
  cucquang:{n:'Iceland',nen:'cucquang',bar:'#04132f',nhac:['forecast','Local Forecast',KML],tua:[['Look up!','Nhìn lên trời kìa!']],
    cau:[['Look! The northern lights!','Nhìn kìa! Cực quang!'],["It's freezing out here.",'Ngoài này lạnh cóng.'],["I've always wanted to see this.",'Mình mong được thấy cảnh này lâu lắm rồi.'],["Bundle up, it's cold.",'Mặc ấm vào, lạnh lắm.']]},
  vutru:{n:'Giữa các vì sao',nen:'vutru',bar:'#120b38',nhac:['wallpaper','Wallpaper',KML],tua:[['Shoot for the moon!','Cứ mơ thật lớn!']],
    cau:[["The sky's the limit.",'Không có gì là không thể.'],['Dream big, start small.','Mơ lớn, bắt đầu từ việc nhỏ.'],['One small step at a time.','Từng bước nhỏ một.'],["I'm over the moon!",'Mình vui như ở trên mây!']]},
  ho:{n:'Hồ của Bara',nhac:['chao','Hello, Hello','Fluentia'],tua:[['Good morning!','Chào buổi sáng!'],['Good afternoon!','Chào buổi chiều!'],['Good evening!','Chào buổi tối!']],
    cau:[['Ready when you are.','Bạn sẵn sàng là mình đi.'],['How was your day?','Hôm nay của bạn thế nào?'],["Little by little, you'll get there.",'Từng chút một rồi sẽ tới.'],["I'm so happy to see you!",'Gặp bạn mình vui quá!']]}
};
// người mới mở app lần đầu (chao.js) thì Bara tự giới thiệu trước
const MOCHAO=[['Welcome to Fluentia!','Chào mừng bạn đến với Fluentia!'],["I'm Bara. Nice to meet you!",'Mình là Bara. Rất vui được gặp bạn!'],["Let's learn English together!",'Cùng học tiếng Anh nhé!']];
// mùng một Tết các năm tới (đã tính theo âm lịch). tetCon: còn mấy ngày nữa, số âm hoặc 0 là đang trong Tết, tới hết rằm tháng Giêng
const TETS=['2027-02-06','2028-01-26','2029-02-13','2030-02-02','2031-01-23'], tetCon=(k=TODAY)=>{ const L=TETS.map(t=>ddiff(k,t)).filter(n=>n>-15); return L.length?L[0]:999 };
const moDip=()=>{ const n=tetCon(), d=TODAY.slice(5); return [...(n<=45?['tet']:[]),...(d>='12-30'||d<='01-05'?['nam']:[]),...(n<=45?['mai']:[])] }, DIPMO=['tet','mai','nam'];
// chọn cảnh: một lần theo dịp, một lần đi nơi khác; đi hết các nơi rồi mới quay lại
const moChon=()=>{ const da=ls.get('mo-da',[]), dip=moDip(), D=dip.length&&ls.get('mo-lan',0)%2===0?dip:Object.keys(MODAU).filter(k=>!DIPMO.includes(k)), cu=k=>da.lastIndexOf(k); return D.map((k,i)=>[cu(k),i,k]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])[0][2] };
const moGhi=id=>{ ls.set('mo-da',[...ls.get('mo-da',[]).filter(k=>k!==id),id]); ls.set('mo-lan',ls.get('mo-lan',0)+1); ls.set('mo-ngay',TODAY) };
const moTua=id=>{ const T=MODAU[id].tua, g=new Date().getHours(); return DIPMO.includes(id)&&id!=='nam'?T[tetCon()<=0?1:0]:id==='nam'?T[TODAY.endsWith('-12-31')||TODAY.endsWith('-01-01')?0:1]:id==='ho'?T[g<11?0:g<18?1:2]:T[0] };
const moCau=id=>{ const M=MODAU[id], L=M.trong&&tetCon()<=0?M.trong:M.cau; return [L[0],...shuffle(L.slice(1))].slice(0,3) };
const moBai=id=>MODAU[id].nhac[0]==='chao'?'audio/chao.mp3':`audio/mo/${MODAU[id].nhac[0]}.mp3`;
const moBar=id=>MODAU[id]?.bar||troiBar();

// cảnh: trời, đất, hoa rơi, pháo hoa, rồi khinh khí cầu của Bara
const moCanh=id=>{ const M=MODAU[id], n='o'+(++troiSo), c=CANHMO[M.canh], bong=c?.bong||{chu:'Fluentia',mu:muaDang()}, bay=TROI.khinh(n+'a',1,bong), xa=`<span class="mt-k3">${TROI.khinh(n+'c')}</span><span class="mt-k2">${TROI.khinh(n+'b')}</span>`;
  if(M.canh) return dungCanh(M.canh,n,xa,bay);
  if(M.nen) return `<div class="nve mt" data-canh="ve" aria-hidden="true">${veCanh(M.nen,'mt-ve')}<canvas class="mt-phao"></canvas>${xa}<span class="mt-k1">${bay}</span></div>`;
  return veTroi() };
// lời chào của cảnh: chữ Anh to, nghĩa Việt, số ngày tới Tết
const moBao=id=>{ const n=tetCon(); return id==='tet'||id==='mai'?n>0?`Còn <b>${n}</b> ngày nữa là Tết`:'Năm mới an khang':'' };
const mdLoi=(id,x='')=>{ const [en,vi]=moTua(id), b=moBao(id); return `<div class="md-loi"><h1 class="md-tua${en.length>14?' dai':''}" lang="en" aria-label="${esc(en)}"${x}><span aria-hidden="true">${mdChu(en)}</span></h1><p class="md-vi">${esc(vi)}</p>${b?`<p class="md-tet">${b}</p>`:''}</div>` };
const moNhac=id=>{ const [f,ten,ai]=MODAU[id].nhac; return `<p class="md-nhac">${ico('nhac')}${esc(ten)}, ${esc(ai)}</p>` }, moNoiO=id=>`<span class="md-noi">${ico('noi')}${esc(MODAU[id].n)}</span>`;
const mdChu=s=>{ let i=0; return s.split(' ').map(w=>`<span>${[...w].map(c=>`<i style="--i:${i++}">${esc(c)}</i>`).join('')}</span>`).join(' ') };
// bong bóng lời của Bara: ba câu thay nhau hiện, bấm vào là nghe đọc
const moBub=()=>`<button type="button" class="md-bub" data-d="noi"><span class="md-c"><b class="en" lang="en"></b><small class="vi"></small></span><span class="md-ch" aria-hidden="true"><i></i><i></i><i></i></span>${ico('ear')}</button>`;
const moNoi=(o,id,L=moCau(id))=>{ const b=$('.md-bub',o); let i=-1, hen=0, doc=0; if(!b) return {dung(){},doc(){}};
  const ve=()=>{ i=(i+1)%L.length; $('.en',b).textContent=L[i][0]; $('.vi',b).textContent=L[i][1]; $$('.md-ch i',b).forEach((x,k)=>x.classList.toggle('co',k===i)); b.setAttribute('aria-label','Nghe câu: '+L[i][0]); if(!still){ b.classList.remove('doi'); void b.offsetWidth; b.classList.add('doi') } }, sau=ms=>{ clearTimeout(hen); hen=setTimeout(()=>{ if(!b.isConnected) return; if(!document.hidden&&!doc) ve(); sau(4800) },ms) };
  ve(); sau(5600);
  return {dung(){ clearTimeout(hen); if(doc) silence() },async doc(){ if(doc) return; doc=1; b.classList.add('noi'); nhacChao.diu(1); clearTimeout(hen); try{ await say(L[i][0]) }catch{} doc=0; nhacChao.diu(0); if(b.isConnected){ b.classList.remove('noi'); sau(2600) } }} };

// ---- tấm màn phủ lên trang Hôm nay lúc vừa mở app ----
const moDau=(()=>{ let O=null, cau=null, dungP=null, tro=[], an=0;
  // conf('mo'): luon mỗi lần mở, ngay mỗi ngày một lần, tat. Tải lại trang giữa chừng, mở thẳng một bài, hay chưa qua màn chào thì không hiện
  const duoc=()=>{ const k=conf('mo'); try{ if(sessionStorage.getItem('mm-mo')) return false }catch{} return k!=='tat'&&!(k==='ngay'&&ls.get('mo-ngay')===TODAY)&&!canChao()&&/^(#(hom-nay)?)?$/.test(location.hash) };
  function mo(ep){ if(O) return; const id=MODAU[ep]?ep:moChon(), ten=goiTen(); moGhi(id); try{ sessionStorage.setItem('mm-mo','1') }catch{}
    O=document.createElement('section'); O.className='md'; O.dataset.id=id; O.setAttribute('role','dialog'); O.setAttribute('aria-modal','true'); O.setAttribute('aria-label','Màn mở đầu');
    O.innerHTML=`${moCanh(id)}<div class="md-tren">${moNoiO(id)}<button type="button" class="mc-am" data-d="am"></button></div>${mdLoi(id)}${moBub()}<div class="md-day"><button type="button" class="btn big" data-d="vao">${ten?`Vào học thôi, ${esc(ten)}`:'Vào học thôi'}</button>${ten?'':'<button type="button" class="md-ten" data-d="ten">Đặt tên, biệt danh của bạn</button>'}${moNhac(id)}</div>`;
    document.body.append(O); document.documentElement.classList.add('comd'); tro=[...document.body.children].filter(e=>e!==O&&!e.inert&&!/^(SCRIPT|STYLE)$/.test(e.tagName)); tro.forEach(e=>{ e.inert=true }); $('meta[name=theme-color]')?.setAttribute('content',moBar(id));
    dungP=phaoXa($('.mt',O),id==='nam'?2:0); cau=moNoi(O,id); nhacChao.dat(moBai(id)); nhacChao.nut($('.mc-am',O)); nhacChao.thu();
    O.onclick=e=>{ const d=e.target.closest('[data-d]')?.dataset.d; if(d==='am') return nhacChao.doi(); nhacChao.cham(); if(d==='vao') return dong(); if(d==='ten'){ dong(); location.hash='#chao-1'; return } if(d==='noi') return cau.doc(); nhay(e) };
    O.onkeydown=e=>{ if(e.key==='Escape') dong() }; O.tabIndex=-1; O.focus({preventScroll:true}) }
  // chạm vào trời: Bara nhún một cái, chỗ ngón tay nở pháo hoa
  const nhay=e=>{ dungP?.ban?.(e.clientX,e.clientY); const k=$('.mt-k1 .kk',O); if(k&&!still) k.animate([{transform:'none'},{transform:'translateY(-16px) rotate(-3deg)'},{transform:'none'}],{duration:620,easing:'cubic-bezier(.3,.7,.3,1)'}) };
  function dong(){ if(!O) return; const o=O; O=null; cau.dung(); tro.forEach(e=>{ e.inert=false }); tro=[]; document.documentElement.classList.remove('comd'); datNen(); nhacChao.nut(null); nhacChao.sau(8); o.inert=true; o.classList.add('di'); setTimeout(()=>{ dungP?.(); dungP=null; o.remove() },still?0:760); $('#main h1')?.focus?.({preventScroll:true}) }
  // để app nằm im từ ba tiếng trở lên rồi mở lại thì cũng là một lần mở mới
  if(typeof document!=='undefined') document.addEventListener('visibilitychange',()=>{ if(document.hidden){ an=Date.now(); return } if(an&&Date.now()-an>108e5&&ready&&!O&&!document.querySelector('dialog[open]')){ try{ sessionStorage.removeItem('mm-mo') }catch{} if(duoc()) mo() } });
  return {duoc,mo,dong,get dang(){ return O?.dataset.id||'' }} })();

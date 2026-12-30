// Phim ảnh: mọi cảnh phim của app, xếp theo 12 chủ đề của năm trước, rồi mới theo từng bộ phim.
// Dữ liệu nằm ở FILMS trong videos.js. Trong mỗi chủ đề, cảnh dễ nghe đứng trước.
const PHIMK = FILMS.map((x,i)=>({k:'f-'+i,i,f:x[1],lv:x[4],th:x[7]}));
const phimCd = th=>PHIMK.filter(x=>x.th===th).sort((a,b)=>(a.lv>='B1')-(b.lv>='B1')||a.i-b.i), phimBo = f=>PHIMK.filter(x=>x.f===f);
const phimSlug = s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const phimXong = L=>L.filter(x=>vst(x.k).done).length;
// chưa xem đứng trước, đã xem xếp sau
const phimMoi = L=>[...L.filter(x=>!vst(x.k).done),...L.filter(x=>vst(x.k).done)];
const PHIMTRUYEN = new Set(['Friends','How I Met Your Mother','How I Met Your Father','The Office (UK)','The IT Crowd','Miranda','The Big Bang Theory','Young Sheldon','Modern Family','Abbott Elementary','Fresh Off the Boat','black-ish','Everybody Loves Raymond','Everybody Hates Chris','Full House','The Fresh Prince of Bel-Air','Wednesday','Stranger Things','Never Have I Ever','Mr Bean']);
const PHIMHOAT = new Set(['Bluey','Charlie and Lola','Bing','Hey Duggee','Sarah & Duck','Ben & Holly','Pocoyo','Daniel Tiger','Curious George','Sesame Street','Winnie the Pooh','Toy Story','Finding Nemo','Zootopia','Moana','Kung Fu Panda','Ratatouille','Coco','Frozen','The Incredibles','Elemental','Tangled','Beauty and the Beast','Shrek','How to Train Your Dragon','Despicable Me','Madagascar','Puss in Boots','Cloudy with a Chance of Meatballs','The Boss Baby']);
const PHIMGT = {
  'Friends':'Sáu người bạn thân ở New York. RM của BTS kể anh tự học tiếng Anh bằng phim này.',
  'How I Met Your Mother':'Ted kể cho hai con nghe chuyện mình gặp mẹ của chúng, cùng bốn người bạn ở New York.',
  'How I Met Your Father':'Sophie kể cho con trai nghe chuyện mình gặp bố của con. Phim nối tiếp How I Met Your Mother.',
  'The Big Bang Theory':'Hai anh chàng rất giỏi vật lý và cô hàng xóm Penny. Penny nói dễ nghe nhất.',
  'Young Sheldon':'Sheldon hồi còn bé, sống cùng gia đình ở Texas.',
  'The IT Crowd':'Ba người trong phòng máy tính dưới tầng hầm. Giọng Anh, nói rõ, rất vui.',
  'The Office (UK)':'Bản gốc của Anh: chuyện công sở ở một công ty bán giấy.',
  'Modern Family':'Ba gia đình họ hàng với nhau, nói toàn chuyện trong nhà.',
  'Everybody Hates Chris':'Cậu bé Chris lớn lên ở Brooklyn, nhà đông và bố rất tiết kiệm.',
  'Paddington':'Chú gấu lịch sự nhất London. Giọng Anh rõ, nói chậm.',
  'Harry Potter':'Trường phép thuật Hogwarts. Giọng Anh, nhiều câu đối thoại ngắn.',
  'Bluey':'Gia đình cún ở Úc, chơi cùng nhau mỗi ngày. Câu ngắn, đời thường.',
  'Charlie and Lola':'Hai anh em ở nước Anh. Giọng trẻ con, câu ngắn, hợp khi mới bắt đầu.'
};
const phimLoai = f=>PHIMTRUYEN.has(f)?0:PHIMHOAT.has(f)?1:2, phimTen = ()=>[...new Set(PHIMK.map(x=>x.f))].map(f=>[f,phimBo(f).length]).sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1));
// cảnh kế tiếp: ưu tiên chủ đề của tháng, trong đó cảnh dễ đi trước; hết thì sang cảnh chưa xem bất kỳ
function phimKe(th){ const mo=x=>!vst(x.k).done&&!vst(x.k).skip; return (phimCd(th).find(mo)||PHIMK.find(mo))?.k||oldest(PHIMK.map(x=>x.k)) }

const phimLuoi = (L,o)=>`<ul class="grid phim2">${L.map(x=>vidCard(x.k,o)).join('')}</ul>`;
const phimPd = (gi='cảnh')=>!tube.co?'':gem.on()?`<p class="tip pdq">${ico('cc')}Phụ đề Anh + Việt đang bật cho mọi ${gi}.</p>`:`<a class="moi pdq" href="#phu-de"><em>Phụ đề</em><span>Bật chữ Anh + Việt cho mọi ${gi}</span>${ico('right')}</a>`;
const phimCdThe = t=>{ const L=phimCd(t.id), d=phimXong(L); return `<li class="cd"><a href="#canh-phim-${t.id}"><span class="im">${photo(THPIC[t.id][0])}<em>${L.length} cảnh</em>${L.length&&d===L.length?`<u>${ico('check')}</u>`:''}</span><b>${esc(t.vi)}</b>${d?`<span class="ft"><span>Đã xem ${d} cảnh</span></span>`:''}</a></li>` };
const phimBoThe = f=>{ const L=phimBo(f), d=phimXong(L); return `<li class="cd"><a href="#bo-phim-${phimSlug(f)}"><span class="im">${vidPhoto(vid(L[0].k))}<em>${L.length} cảnh</em></span><b lang="en">${esc(f)}</b>${d?`<span class="ft"><span>Đã xem ${d} cảnh</span></span>`:''}</a></li>` };
const phimChip = L=>`<div class="chips">${L.map(([f,n])=>`<a class="chip" href="#bo-phim-${phimSlug(f)}"><span lang="en">${esc(f)}</span>${n>1?`<small>${n}</small>`:''}</a>`).join('')}</div>`;

// phần Phim ảnh trong trang Nghe
function phimTab(){
  const now=themeOf(TODAY), i=THEMES.findIndex(t=>t.id===now.id), T=phimTen(), n=PHIMK.length, d=phimXong(PHIMK);
  return `<p class="tip">${n} cảnh ngắn của ${T.length} bộ phim, mỗi cảnh vài phút.${d?` Bạn đã xem ${d}.`:''} ${RM3}</p>${phimPd()}
    ${rail('Tháng này: '+esc(now.vi),'#canh-phim-'+now.id,phimMoi(phimCd(now.id)).slice(0,10).map(x=>vidCard(x.k,{sum:true})),{cls:'big3'})}
    <section class="row1"><h2 class="sh">Chọn theo chủ đề</h2><ul class="grid phim2">${[...THEMES.slice(i),...THEMES.slice(0,i)].map(phimCdThe).join('')}</ul></section>
    ${rail('Chọn theo phim','#bo-phim',T.filter(x=>x[1]>3).map(x=>phimBoThe(x[0])),{sub:'Theo một phim lâu dài thì quen giọng nhân vật, nghe nhanh lên thấy rõ.'})}
    <section class="row1"><h2 class="sh">Muốn xem cả phim</h2><div class="card"><ul class="tips">${MOVIES.map(([l,f,w])=>`<li><b lang="en">${esc(f)}</b> (${l}): ${esc(w)}</li>`).join('')}</ul></div></section>`;
}
let moTab=''; // bấm vào #phim-anh hay #kenh thì mở trang Nghe ngay ở phần đó
ROOMS['phim-anh']={open(root){ moTab='film'; frame(root,{title:'Phim ảnh',sk:'nghe'}); location.replace('#nghe') }};

// một chủ đề: dễ trước, khó sau
ROOMS['canh-phim']={open(root,id){
  const t=THEMES.find(x=>x.id===id); if(!t) return lost(root); const L=phimCd(id), de=L.filter(x=>x.lv<'B1'), kho=L.filter(x=>x.lv>='B1');
  const el=frame(root,{title:t.vi,lead:`${L.length} cảnh phim. ${RM3}`,sk:'nghe',back:['#phim-anh','Phim ảnh']});
  const draw=()=>{ el.innerHTML=`${phimPd()}${de.length?`<h2>Dễ nghe, xem trước</h2>${phimLuoi(phimMoi(de))}`:''}${kho.length?`<h2>Nói nhanh như ngoài đời</h2>${phimLuoi(phimMoi(kho))}`:''}<h2>Chủ đề khác</h2><div class="chips">${THEMES.filter(x=>x!==t).map(x=>`<a class="chip" href="#canh-phim-${x.id}">${esc(x.vi)}<small>${phimCd(x.id).length}</small></a>`).join('')}</div>` };
  acts(root,{mark:b=>markVid(b)}); draw();
}};
// một bộ phim, hoặc danh sách tất cả
ROOMS['bo-phim']={open(root,slug){
  const T=phimTen();
  if(slug){ const f=T.find(x=>phimSlug(x[0])===slug)?.[0]; if(!f) return lost(root); const L=phimBo(f), el=frame(root,{title:f,lead:`${PHIMGT[f]?PHIMGT[f]+' ':''}${L.length} cảnh ngắn trên YouTube.`,sk:'nghe',back:['#bo-phim','Tất cả phim']});
    el.innerHTML=`${phimPd()}${phimLuoi(phimMoi(L),{cd:true})}<p class="tip">Đây là những đoạn chính hãng đăng công khai. Muốn xem cả tập thì mở phim ở nơi bạn hay xem, rồi học cũng đúng ba bước này.</p>`; return void acts(root,{mark:b=>markVid(b)}) }
  const el=frame(root,{title:'Tất cả phim',lead:`${T.length} bộ phim, ${PHIMK.length} cảnh.`,sk:'nghe',back:['#phim-anh','Phim ảnh']});
  el.innerHTML=`<label class="vh" for="tp">Tìm phim</label><input id="tp" class="tx" type="search" placeholder="Tìm tên phim hoặc tên cảnh" autocomplete="off"><div class="kq"></div>`;
  const kq=$('.kq',el), tim=()=>{ const q=khongDau($('#tp',el).value.trim()); if(!q){ kq.innerHTML=[['Phim bộ',0],['Hoạt hình và thiếu nhi',1],['Phim lẻ',2]].map(([t,l])=>`<h2>${t}</h2>${phimChip(T.filter(x=>phimLoai(x[0])===l))}`).join(''); return }
    const L=PHIMK.filter(x=>khongDau(`${x.f} ${FILMS[x.i][2]} ${FILMS[x.i][6]}`).includes(q)); kq.innerHTML=L.length?`<p class="tip">${L.length} cảnh.</p>${phimLuoi(L.slice(0,60))}`:'<p class="tip">Chưa có cảnh nào như vậy. Bạn thử tên phim bằng tiếng Anh, hoặc dán link YouTube ở mục Khám phá.</p>' };
  root.oninput=e=>{ if(e.target.id==='tp') tim() }; acts(root,{mark:b=>markVid(b)}); tim();
}};

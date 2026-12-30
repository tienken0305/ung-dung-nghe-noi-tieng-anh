// Giao diện theo mùa: ảnh thật ở đầu trang, bộ màu (data-mua trong style.css) và đồ của Bara. Tự đổi theo ngày, hoặc chọn trong Cài đặt.
// n: tên, d: có gì, anh + vt: ảnh trang chủ và chỗ lấy nét, kh: khăn của Bara, doi: đồ đội (vẽ trong ban.js), bar: màu sau đồng hồ của điện thoại
const MUA = {
  dong:{n:'Mùa đông',d:'Núi tuyết, khăn len xanh',anh:'mountain',vt:'62% 50%',kh:['#2467f0','#1b52c9'],doi:'',bar:'#0f5f9c'},
  nam:{n:'Năm mới',d:'Pháo hoa, mũ tiệc',anh:'fireworks',vt:'64% 40%',kh:['#f0355b','#c81e44'],doi:'nam',bar:'#141a33'},
  tet:{n:'Tết Đinh Mùi',d:'Hoa đào, khăn đóng, lì xì',anh:'blossom',vt:'60% 45%',kh:['#e6303c','#b81f2a'],doi:'tet',bar:'#a3141c'},
  xuan:{n:'Mùa xuân',d:'Đồng xanh, hoa cài tai',anh:'fields',vt:'40% 50%',kh:['#19a463','#0f8049'],doi:'xuan',bar:'#1d6b3c'},
  he:{n:'Mùa hè',d:'Biển xanh, kính râm',anh:'island',vt:'46% 50%',kh:['#ff8f2e','#e2700c'],doi:'he',bar:'#0c5a9e'},
  thu:{n:'Mùa thu',d:'Hoàng hôn, mũ nồi',anh:'sunup',vt:'40% 62%',kh:['#ffb52e','#e0930c'],doi:'thu',bar:'#5a4038'}
};
// dịp theo ngày, xét trước mùa. Tết: từ ông Công ông Táo tới hết rằm tháng Giêng (đã tính theo âm lịch)
const DIP = [['2026-02-10','2026-03-03','tet'],['2026-12-31','2027-01-03','nam'],['2027-01-30','2027-02-20','tet'],['2027-12-31','2028-01-03','nam'],['2028-01-19','2028-02-09','tet']];
const muaNgay = (k=TODAY)=>DIP.find(([a,b])=>k>=a&&k<=b)?.[2]||['dong','xuan','xuan','xuan','he','he','he','he','thu','thu','thu','dong'][+k.slice(5,7)-1];
const muaDang = ()=>{ const v=ls.get('mua','auto'); return MUA[v]?v:muaNgay() };
function datMua(){ const k=muaDang(), h=document.documentElement; if(h.dataset.mua===k) return; h.dataset.mua=k; $('meta[name=theme-color]')?.setAttribute('content',MUA[k].bar) }

// ảnh rộng trong thư mục canh/; bản một file thì ảnh nằm sẵn trong trang
const canhPic = n=>window.MO_MIENG_PIC?.['c-'+n]||`canh/${n}.webp`;
const anhRong = (n,vt='50% 50%')=>`<img class="nen" src="${esc(canhPic(n))}" style="object-position:${vt}" alt="" decoding="async" width="1024" height="680">`;
// đầu trang: ảnh thật phủ kín, tựa viết tay, một bạn đứng ở mép dưới; phần còn lại nằm trên nền
const dauTrang = (t,{anh,vt,tem='',mau='',duoi='',cls=''})=>`<header class="vh1 ${cls}"><div class="anh">${anhRong(anh,vt)}<div class="wide"><h1 class="vt ${cls}"${mau?` style="--mau:${mau}"`:''}>${t}</h1>${tem}</div></div>${duoi?`<div class="wide duoi">${duoi}</div>`:''}</header>`;

// ---- hai sticker mặt của chủ nhân app: "Ủa???" khi sai, "Mlem mlem~" khi xong ----
const toi = (k,cls='')=>`<img class="toi ${cls}" src="${esc(canhPic('toi-'+k))}" alt="" decoding="async" width="320" height="320">`;
let loT = 0;
// ló lên ở góc dưới rồi tự lặn; góc dưới đang có nút thì ló ở đầu trang, ngay chỗ bạn dẫn phòng đứng, để không che nút. Cách nhau ít nhất 8 giây để không gây rối
function loLen(k){ const t=Date.now(); if(t-loT<8000||document.hidden||$('.end,.slip',main)) return; loT=t; const e=document.createElement('div'); e.className='lo'; e.setAttribute('aria-hidden','true'); e.innerHTML=toi(k);
  requestAnimationFrame(()=>{ if($('.end,.slip',main)) return; const day=Math.max(0,...$$('.rb button,.rb a,.rb input,.rb textarea',main).map(x=>x.getBoundingClientRect()).filter(r=>r.height&&r.top<innerHeight&&r.right>innerWidth-170).map(r=>r.bottom)), ban=$('.rh1 .tem',main)?.getBoundingClientRect(); if(innerHeight-day<150&&ban&&ban.top>-8){ e.className='lo tren'; e.style.top=Math.max(0,ban.top-14)+'px' } document.body.append(e); setTimeout(()=>e.remove(),2000) }) }
const loCat = ()=>$$('.lo').forEach(e=>e.remove());

// sai thì "Ủa???", đúng ba câu liền thì "Mlem mlem~"
let dungLien = 0;
const dungSai = ok=>{ if(!ok){ dungLien=0; return loLen('ua') } if(++dungLien%3===0) loLen('mlem') };

// ---- biểu tượng của app: mặt Bara ----
const logoSVG = ()=>baraSVG({cls:'lg'});

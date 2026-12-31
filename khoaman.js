// Khoá màn hình khi xem phim, giống Netflix: bấm ổ khoá là các nút lặn đi, tay chạm nhầm cũng không dừng, không tua, không trượt trang. Phim và phụ đề vẫn chạy, chỗ nào ở nguyên chỗ đó.
// Đang khoá thì chạm vào đâu cũng chỉ hiện nút Mở khoá trong ba giây. Phim dừng thì nút hiện sẵn; hết phim hoặc rời phòng phim thì tự mở.
// Lớp hứng ngón tay (.khoal) trong suốt. Khung YouTube nằm trên lớp này và để ngón tay đi xuyên qua, nên không có gì đè lên video
const nutKhoa = ()=>`<button type="button" class="gtn khm" aria-label="Khoá màn hình">${ico('khoa')}<span>Khoá</span></button>`;
const khoaMan = (()=>{ const H=document.documentElement; let L=null, hen=0, xet=0, im=0;
  const phong=()=>$('.coi:not(.xongl) .xem'), chay=()=>tube.on()||rap.on();
  const hien=()=>{ if(!L) return; L.classList.add('hien'); clearTimeout(hen); hen=setTimeout(()=>L?.classList.remove('hien'),3000) };
  const mo=()=>{ if(!L) return; clearTimeout(hen); clearInterval(xet); L.remove(); L=null; H.classList.remove('khoa'); $('#main').inert=false };
  const dong=()=>{ if(L||!phong()) return; $('.xem .chd .xong')?.click(); im=0; L=document.createElement('div'); L.className='khoal'; L.innerHTML=`<button type="button" class="khoan">${ico('mokhoa')}<span>Mở khoá</span></button>`; const b=L.firstChild;
    L.addEventListener('touchstart',e=>{ if(b.contains(e.target)) return; e.preventDefault(); hien() },{passive:false}); L.addEventListener('touchmove',e=>e.preventDefault(),{passive:false}); L.addEventListener('pointerdown',e=>{ if(e.pointerType==='mouse'&&!b.contains(e.target)) hien() }); L.addEventListener('wheel',e=>e.preventDefault(),{passive:false}); b.onclick=mo;
    document.body.append(L); H.classList.add('khoa'); $('#main').inert=true; b.focus({preventScroll:true}); hien(); xet=setInterval(()=>{ if(!phong()) return mo(); im=chay()?0:im+1; L.classList.toggle('dung',im>2) },400) };
  document.addEventListener('click',e=>{ if(e.target.closest?.('.khm')) dong() }); addEventListener('hashchange',mo);
  return {mo,dong,dang:()=>!!L} })();

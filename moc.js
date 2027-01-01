// Huy hiệu cột mốc ở trang Tiến bộ. Mỗi nhóm là một dãy: đạt rồi thì có màu, mốc kế tiếp có vòng đang đầy dần, mốc xa để mờ. Điều kiện đạt nằm ở MILES trong coach.js.
const mocBai = re=>docs('videos').filter(v=>v.done&&re.test(v.id)).length;
// [tên nhóm, hình, màu, đơn vị, đang có bao nhiêu, các mốc 'mã:số[:chữ trên huy hiệu]', chiếm cả hàng]
const MOCN = [
 ['Ngày học','cal','#ffd257','ngày học',()=>streakOf(DB.days).n,'d1:1 d7:7 d30:30 d100:100 d200:200 d300:300',1],
 ['Giờ học','slow','#8fd0ff','giờ',()=>total(dayMin)/60,'h10:10 h50:50 h100:100 h200:200',1],
 ['Bài nói','talk','#ffb3c8','bài',()=>bnDem(),'n10:10 n30:30 n100:100 n365:365',1],
 ['Trạm','noi','#f6b26b','trạm',()=>trDem(),'t4:4 t12:12 t24:24'],
 ['Từ nói ra','mic','#97e2ae','từ',()=>total(d=>d.w||0),'w1k:1000:1k w10k:10000:10k w50k:50000:50k'],
 ['Bài VOA','ear','#ffb778','bài',()=>mocBai(/^v\d/),'v10:10 v26:26 v52:52'],
 ['Cảnh phim','film','#cbbaff','cảnh',()=>mocBai(/^f-/),'f5:5 f20:20'],
 ['Cụm từ','cards','#86e0dc','cụm',()=>docs('cards').filter(wordDone).length,'k50:50 k150:150'],
 ['Tai và miệng','bolt','#d3ea7c','',null,'r3:3:3s c90:90:90% m20:20:20',1]
];
// ba mốc đo bằng cách khác nhau: [đã đi được mấy phần, còn thiếu gì]
const MOCR = {
 r3:()=>{ const r=allPts('react').slice(-8); return r.length<8?[r.length/16,`Cần 8 câu có đo phản xạ, đang có ${r.length}.`]:[clamp(3/avg(r),0,.99),`Tám câu gần nhất trung bình ${num1(avg(r))} giây.`] },
 c90:()=>{ const r=allPts('dict').slice(-3); return r.length<3?[r.length/6,`Cần ba bài chép chính tả, đang có ${r.length}.`]:[clamp(avg(r)/90,0,.99),`Ba lần chép gần nhất trung bình ${num1(avg(r))}%.`] },
 m20:()=>{ const n=docs('mist').filter(m=>m.fixed).length; return [clamp(n/20,0,1),`Còn ${Math.max(0,20-n)} lỗi nữa. Vào Sổ lỗi để sửa.`] }
};
const mocXem = k=>{ // mọi điều cần biết về một mốc
  const N=MOCN.find(n=>(' '+n[5]).includes(' '+k+':')), [,so,chu]=N[5].split(' ').find(x=>x.startsWith(k+':')).split(':'), M=MILES.find(m=>m[0]===k), ngay=(doc('prog','miles')||{})[k], co=N[4]?N[4]():0, [p,con]=N[4]?[clamp(co/so,0,1),`Còn ${vnum(Math.max(1,Math.ceil(so-co)))} ${N[3]} nữa.`]:MOCR[k]();
  return {k,mau:N[2],chu:chu||so,ten:M[2],y:M[3],ngay,p,con};
};
const MOCV = (()=>{ let d=''; const P=(t,q)=>(28+q*Math.cos(t)).toFixed(1)+' '+(28+q*Math.sin(t)).toFixed(1); for(let i=0;i<12;i++){ const a=Math.PI*i/6; d+=(i?'':'M'+P(a,21.5))+'Q'+P(a+Math.PI/12,28)+' '+P(a+Math.PI/6,21.5) } return d+'Z' })(); // viền răng cưa của huy hiệu
function huyHieu(k,kieu){ // kieu: co đã đạt, toi mốc kế tiếp, xa còn xa
  const m=mocXem(k); kieu??=m.ngay?'co':'toi'; const v=2*Math.PI*22, t=`<text x="28" y="28" class="c${m.chu.length}">${m.chu}</text>`;
  return `<svg class="huy ${kieu}" viewBox="0 0 56 66" aria-hidden="true">${kieu==='co'?`<path class="dai" d="M17 44l-3 19 7.5-4 5 5 2-16zM39 44l3 19-7.5-4-5 5-2-16z"/><path class="bong" d="${MOCV}" transform="translate(0 2)"/><path class="mat" d="${MOCV}" fill="${m.mau}"/><circle class="chi" cx="28" cy="28" r="17.5"/>`:kieu==='toi'?`<circle class="vo" cx="28" cy="28" r="22"/>${m.p>0?`<circle class="day" cx="28" cy="28" r="22" stroke-dasharray="${(v*Math.max(.03,m.p)).toFixed(1)} ${v.toFixed(1)}" transform="rotate(-90 28 28)"/>`:''}`:'<circle class="mo" cx="28" cy="28" r="22"/>'}${t}</svg>`;
}
const mocChu = m=>m.ngay?`<b>${esc(m.ten)}</b>, đạt ngày ${dvi(m.ngay)}. ${esc(m.y)}`:`<b>${esc(m.ten)}</b>. ${esc(m.con)}`;
const mocSo = n=>n>=10000?Math.floor(n/1000)+'k':vnum(Math.floor(n));
function mocHTML(){
  newMiles(); // mốc đạt được ở nơi khác (khôi phục dữ liệu, học ở máy kia) cũng được ghi
  const G=MOCN.map(n=>({n,L:n[5].split(' ').map(x=>mocXem(x.split(':')[0]))})), co=sum(G.map(g=>g.L.filter(m=>m.ngay).length)), gan=G.map(g=>g.L.find(m=>!m.ngay)).filter(m=>m&&m.p>0).sort((a,b)=>b.p-a.p)[0];
  return `<p>${co?`Bạn có <b>${co}</b> trên ${MILES.length} huy hiệu. `:''}${gan?`Gần tới nhất: ${esc(gan.ten.toLowerCase())}. ${esc(gan.con)}`:co?'':'Học xong buổi đầu tiên là có huy hiệu đầu tiên.'}</p>
  <div class="moc">${G.map(({n,L})=>{ const nx=L.find(m=>!m.ngay); return `<section class="card mocn ${n[6]?'rong':''}${n[4]?'':' roi'}"><h3>${ico(n[1])}<span>${n[0]}</span>${n[4]?`<em>${mocSo(n[4]())}</em>`:''}</h3><div class="mocr">${L.map(m=>`<button type="button" data-act="moc" data-k="${m.k}" aria-label="${esc(m.ten)}, ${m.ngay?'đã đạt':'chưa đạt'}">${huyHieu(m.k,m.ngay?'co':m===nx||!n[4]?'toi':'xa')}</button>`).join('')}</div><p class="mocd" aria-live="polite">${mocChu(nx||L.at(-1))}</p></section>` }).join('')}</div>`;
}
const mocBam = b=>{ const o=b.closest('.mocn'); $$('button',o).forEach(x=>x.classList.toggle('on',x===b)); $('.mocd',o).innerHTML=mocChu(mocXem(b.dataset.k)) };
const mocMoi = m=>`<div class="mile co">${huyHieu(m[0],'co')}<p><b>${esc(m[2])}</b><br>${esc(m[3])}</p></div>`; // hiện lúc vừa đạt
const mocKhoe = L=>`${(L.length>4?L.slice(-3):L).map(mocMoi).join('')}${L.length>4?`<p><a href="#tien-bo">Xem cả ${L.length} huy hiệu mới</a></p>`:''}`; // vừa khôi phục dữ liệu cũ thì được cả chục cái một lúc, chỉ khoe ba cái

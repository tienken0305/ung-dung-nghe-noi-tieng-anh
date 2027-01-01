// Hai đường học (bài ở tram.js): con đường 12 trạm ở trang Lộ trình, thẻ trạm kế tiếp ở trang Hôm nay, phần thêm trong phòng học của một trạm.
// Mỗi trạm ba sao: luyện nói xong (prog/bai), nhập vai với thầy AI (cuộc nói chuyện có cd là tr-<mã bài>), mang ra đời thật (prog/tram.v, người học tự ghi).
const TRD = {
  h:{n:'Đi học',t:'Đường đi học',mau:'#1f6fd0',d:'12 chuyện bạn sẽ gặp thật ở trường. Mỗi trạm chừng 7 phút: nghe, nói theo, tự đáp, rồi nhập vai.',dich:'Nói được ở trường mà không run'},
  l:{n:'Đi làm',t:'Đường đi làm',mau:'#b4400a',d:'12 chuyện bạn sẽ gặp thật ở chỗ làm. Mỗi trạm chừng 7 phút: nghe, nói theo, tự đáp, rồi nhập vai.',dich:'Nói được ở chỗ làm mà không run'}
};
// đường đang theo: đường đã bấm chọn, chưa chọn thì theo thẻ học viên
const trDuong = ()=>{ const v=ls.get('duong',''), n=hoSo().nhom; return TRD[v]?v:n==='hoc'?'h':n==='lam'?'l':'' };
const trTach = id=>{ const m=/^([hl])-(\d+)$/.exec(id||''), T=m&&TRAM[m[1]][m[2]-1]; return T?{id,d:m[1],i:+m[2],b:baiTheo(id),canh:T[1],vai:T[2],that:T[3],anh:T[0].split(' ')[0],vt:T[0].split(' ')[1]||'50%'}:null };
const trAnh = id=>{ const t=trTach(id); return /^v\d/.test(t.anh)?vidPhoto(vid(t.anh)):photo(t.anh) };
const trTron = (id,trong='')=>`<span class="trm-a" style="--vt:${trTach(id).vt}">${trAnh(id)}${trong}</span>`; // ảnh tròn
// ba sao của một trạm; chưa bật thầy AI thì không có sao nhập vai (null)
const trSao = id=>{ const v=docs('talks').some(t=>t.cd==='tr-'+id); return [bnXong(id),v||aiOn()?v:null,!!doc('prog','tram')?.v?.[id]] };
const trKe = (d,tu=0)=>{ for(let n=0;n<12;n++){ const i=(tu+n)%12+1; if(!bnXong(d+'-'+i)) return i } return 0 }; // trạm chưa học kế tiếp, tính từ sau trạm tu; 0 là đã đi hết
const trDem = ()=>Object.keys(bnSo().d||{}).filter(trTach).length;
const trSaoHTML = id=>{ const S=trSao(id).filter(x=>x!==null), n=S.filter(Boolean).length; return `<span class="trm-s" role="img" aria-label="Được ${n} trong ${S.length} sao">${S.map((_,i)=>`<i class="${i<n?'co':''}">${ico('star')}</i>`).join('')}</span>` };

// ---- con đường ----
const TRCO = '<svg viewBox="0 0 88 88" aria-hidden="true"><path d="M30 17v56" stroke="#5d7596" stroke-width="6" stroke-linecap="round"/><path class="co" d="M33 19c11-7 21 6 34 0v29c-13 6-23-7-34 0z" stroke-width="3" stroke-linejoin="round"/><path d="M50 25.500l2.700 5.500 6.100.9-4.400 4.300 1 6-5.400-2.800-5.400 2.800 1-6-4.400-4.300 6.100-.9z" fill="#fff"/></svg>'; // cờ ở đích
function trHTML(d){
  const D=TRD[d], L=baiThang(d), k=trKe(d), n=L.filter(b=>bnXong(b.id)).length;
  const tram=(b,j)=>{ const i=j+1, t=trTach(b.id), nay=i===k, x=bnXong(b.id); return `<li class="${x?'xong':nay?'nay':''}" style="--x:${Math.round((1-Math.cos(j*Math.PI/3))*27)}px"><a href="#bai-${b.id}">${trTron(b.id,`<em>${i}</em>${x?`<u>${ico('check')}</u>`:''}${nay?`<span class="trm-toi">${thuSVG(hoSo().mat||'bara')}</span>`:''}`)}<span class="trm-t"><b>${esc(b.vi)}</b><small class="trm-en"><span lang="en">${esc(b.en)}</span></small>${nay?`<span class="trm-c">${esc(t.canh)}</span><span class="btn sm">${ico('talk')}<span>Vào trạm ${i}</span></span>`:trSaoHTML(b.id)}</span></a></li>` };
  return `<section class="trm" style="--mau:${D.mau}"><div class="trm-dau"><h2 class="vt">${D.t}</h2><p class="trm-so"><span><b>${n}/12</b> trạm</span>${ltThanh(Math.round(n/12*100))}</p></div>
    <div class="trm-o"><svg class="trm-ve" aria-hidden="true"></svg><ol class="trm-l">${L.map(tram).join('')}<li class="dich ${k?'':'xong'}" style="--x:0px"><div><span class="trm-a">${TRCO}</span><span class="trm-t"><b>${k?D.dich:'Bạn đã tới đích!'}</b><small>${k?'Xong 12 trạm là tới đích.':'Giờ quay lại trạm nào cũng được, lần này kể chuyện của chính mình.'}</small></span></div></li></ol></div></section>`;
}
// vẽ mặt đường đi qua tâm của từng trạm. Màn hẹp: đường uốn từ trên xuống. Màn rộng: bốn trạm một hàng, cuối hàng thì vòng xuống
function trVe(o,k){
  const s=$('.trm-ve',o), R=o.getBoundingClientRect(); if(!R.width) return; const P=$$('.trm-a',o).map(e=>{ const r=e.getBoundingClientRect(); return [Math.round(r.left-R.left+r.width/2),Math.round(r.top-R.top+r.height/2)] }), rong=Math.abs(P[1][1]-P[0][1])<24, w=R.width/8*1.34;
  const noi=([a,b],[c,d])=>{ if(Math.abs(d-b)<24) return `L${c} ${d}`; if(rong){ const g=a>R.width/2?w:-w; return `C${a+g} ${b} ${c+g} ${d} ${c} ${d}` } const h=(d-b)/2; return `C${a} ${b+h} ${c} ${d-h} ${c} ${d}` }, ve=n=>P.slice(0,n).map((p,i)=>i?noi(P[i-1],p):`M${p[0]} ${p[1]}`).join('');
  const het=ve(P.length), di=k===1?'':ve(k||P.length); s.innerHTML=`<path class="le" d="${het}"/><path class="mat" d="${het}"/>${di?`<path class="di" pathLength="1" d="${di}"/>`:''}<path class="vach" d="${het}"/>`;
}

// ---- thẻ ở trang Hôm nay, hàng ở trang Nói ----
const trNay = ()=>{
  const d=trDuong(); if(!d) return `<a class="card trm-nay hai" href="#lo-trinh-hoc">${trTron('h-1')}${trTron('l-1')}<span class="tx1"><b>Bạn đi học hay đi làm?</b><small>Hai con đường riêng, mỗi đường 12 trạm</small></span></a>`;
  const i=trKe(d), D=TRD[d], t=trTach(d+'-'+(i||12)); return `<a class="card trm-nay" href="${i?'#bai-'+t.id:'#lo-trinh-'+(d==='h'?'hoc':'lam')}" style="--mau:${D.mau}">${trTron(t.id,`<em>${i||12}</em>`)}<span class="tx1"><small>${D.t}, ${i?`trạm ${i} trong 12`:'đủ 12 trạm'}</small><b>${i?esc(t.b.vi):'Bạn đã tới đích!'}</b><small class="trm-c">${i?esc(t.canh):'Ghé lại trạm nào cũng được.'}</small></span></a>`;
};
const trCard = b=>{ const t=trTach(b.id), x=bnXong(b.id); return `<li class="cd ${x?'done':''}"><a href="#bai-${b.id}"><span class="im">${trAnh(b.id)}<em>Trạm ${t.i}</em>${x?`<u>${ico('check')}</u>`:''}</span><b>${esc(b.vi)}</b><p class="trm-en" lang="en">${esc(b.en)}</p></a></li>` };
const trHang = ()=>{ const d=trDuong()||'h', k=trKe(d)||1, L=baiThang(d), D=TRD[d], kia=d==='h'?'l':'h'; return rail(D.t,'#lo-trinh-'+(d==='h'?'hoc':'lam'),[...L.slice(k-1),...L.slice(0,k-1)].map(trCard),{sub:`12 tình huống có thật. Bạn ${kia==='l'?'đi làm':'đi học'} thì qua <a href="#lo-trinh-${kia==='l'?'lam':'hoc'}">${TRD[kia].t.toLowerCase()}</a>.`}) };

// ---- phần thêm trong phòng học của một trạm ----
const trMo = t=>`<li>${ico('chat')}<span><b>Rồi nhập vai:</b> nói chuyện với ${aiOn()?tenThay():'thầy'} y như ngoài đời.</span></li><li>${ico('noi')}<span><b>Mang ra đời thật:</b> ${esc(t.that)}</span></li>`;
function trKet(t){
  const [,vai,that]=trSao(t.id), k=trKe(t.d,t.i), ke=k&&trTach(t.d+'-'+k), h=cuaNoi('#chat-bai-'+t.id), hang=(x,b,s,nut)=>`<li class="${x?'co':''}"><i>${ico('star')}</i><span><b>${b}</b><small>${s}</small></span>${nut}</li>`;
  return `<section class="trm-ket"><h3>Ba sao của trạm này</h3><ul>${hang(1,'Luyện nói','Xong rồi.','')}${hang(vai,'Nhập vai',esc(t.canh),`<a class="btn sm ${vai?'soft':''}" href="${esc(h)}"${ngoai(h)}>${ico('chat')}<span>${vai?'Nhập vai lại':'Nhập vai'}</span></a>`)}${hang(that,'Mang ra đời thật',esc(t.that),that?'':`<button type="button" class="btn sm soft" data-act="dathat">${ico('check')}<span>Tôi làm rồi</span></button>`)}</ul>${ke?`<a class="btn big" href="#bai-${ke.id}">${ico('next')}<span>Trạm ${k}: ${esc(ke.b.vi)}</span></a>`:`<a class="btn big" href="#lo-trinh-${t.d==='h'?'hoc':'lam'}">${ico('star')}<span>Bạn đã tới đích!</span></a>`}</section>`;
}
const trThat = id=>mut('prog','tram',p=>{ p.v??={}; p.v[id]=TODAY });
// lời mở đầu khi nhập vai với thầy AI: thầy đóng vai người trong cảnh, không chào như thầy giáo
const trVai = t=>({nhan:'Nhập vai',ten:t.b.vi,tenen:`a role play. Your part: ${t.vai} Stay in that part and keep the scene going. The learner plays themselves`,cd:'tr-'+t.id,q:t.b.q.map(x=>x.q),w:t.b.w.map(x=>x.en),en:t.b.mo[0],vi:t.b.mo[1],tips:[{en:t.b.mo[2],vi:t.b.mo[3]}],hinh:()=>trAnh(t.id)});

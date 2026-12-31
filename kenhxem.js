// Kênh của bạn: các kênh YouTube bạn hay xem, xem ngay trong app với đủ cách nghe như video khác. Danh sách kênh và video nằm ở kenh.js.
// Trang của mỗi kênh: video mới nhất ở trên đầu, lấy thẳng từ danh sách của YouTube nên kênh ra video nào là có video đó; dưới là những video đã chọn sẵn, dễ trước khó sau.
const kenhXong = k=>k[7].filter(x=>vst('k-'+x[0]).done).length;
const kenhThe = k=>{ const n=kenhXong(k); return `<li class="cd"><a href="#kenh-${k[0]}"><span class="im">${vidPhoto(vid('k-'+k[7][0][0]))}<em>Giọng ${ACC[k[3]]}</em></span><b lang="en">${esc(k[1])}</b><p>${esc(k[6])}</p><span class="ft"><span>${k[7].length} video${n?`, đã xem ${n}`:''}</span></span></a></li>` };
// chưa xem đứng trước, đã xem xếp sau
const kenhMoiTruoc = L=>[...L.filter(x=>!vst('k-'+x[0]).done),...L.filter(x=>vst('k-'+x[0]).done)];

// phần Kênh của bạn trong trang Nghe
function kenhTab(){
  const n=KENH.reduce((s,k)=>s+k[7].length,0), d=KENH.reduce((s,k)=>s+kenhXong(k),0), de=KENH.flatMap(k=>k[7].filter(x=>x[2]<'B1'));
  return `<p class="tip">${KENH.length} kênh YouTube bạn hay xem, ${n} video đã chọn sẵn.${d?` Bạn đã xem ${d}.`:''} Vào kênh nào cũng có video mới nhất ở trên đầu.</p>${phimPd('video')}<ul class="grid ke">${KENH.map(kenhThe).join('')}</ul>
    ${rail('Dễ nghe, xem trước','',kenhMoiTruoc(de).slice(0,12).map(x=>vidCard('k-'+x[0])),{sub:'Nói chậm, câu ngắn, hợp khi mới bắt đầu.'})}`;
}
ROOMS.kenh={open(root,c){
  if(!c){ moTab='kenh'; frame(root,{title:'Kênh của bạn',sk:'nghe'}); return void location.replace('#nghe') }
  const k=kenhBy(c); if(!k) return lost(root); const [,ten,,acc,ma,,s,L]=k, tb=tube.co, nha=`https://www.youtube.com/channel/${ma}/videos`, de=L.filter(x=>x[2]<'B1'), kho=L.filter(x=>x[2]>='B1'); let nay=null, loi=0, thu=0; // thu: đang ở video mới thứ mấy
  const el=frame(root,{title:ten,sk:'nghe',lead:`${esc(s)} Giọng ${ACC[acc]}.`,back:['#kenh','Kênh của bạn']}), luoi=A=>`<ul class="grid phim2">${kenhMoiTruoc(A).map(x=>vidCard('k-'+x[0],{sum:true})).join('')}</ul>`;
  el.innerHTML=`${tb?`<section class="moik"><h2>Mới nhất trên kênh</h2><div class="tube"></div><div class="card" data-live></div></section>`:`<div class="btns"><a class="btn line" href="${nha}" target="_blank" rel="noopener">${ico('out')}<span>Mở kênh trên YouTube</span></a></div>`}
    ${de.length?`<h2>Dễ nghe, xem trước</h2>${luoi(de)}`:''}${kho.length?`<h2>${de.length?'Nói nhanh như ngoài đời':`${L.length} video chọn sẵn cho bạn`}</h2>${luoi(kho)}`:''}<h2>Kênh khác</h2><div class="chips">${KENH.filter(x=>x!==k).map(x=>`<a class="chip" href="#kenh-${x[0]}"><span lang="en">${esc(x[1])}</span><small>${x[7].length}</small></a>`).join('')}</div>`;
  const m=$('.moik',el), ve=()=>{ $('.card',m).innerHTML=nay?.t?`<p lang="en"><b>${esc(nay.t)}</b></p><div class="btns"><button type="button" class="btn sm" data-act="ky">${ico('head')}<span>Học kỹ video này</span></button><button type="button" class="btn sm soft" data-act="ke">${ico('next')}<span>Video kế tiếp</span></button></div><p class="mini">${thu?`<button type="button" class="lk" data-act="lui">${ico('back')}Video trước</button>`:''}<a class="lk" href="${nha}" target="_blank" rel="noopener">${ico('out')}Mở kênh trên YouTube</a></p>`:'<p class="tip">Đang hỏi YouTube xem kênh có gì mới…</p>' };
  // học kỹ: video đã có trong danh sách thì mở phòng của nó, chưa có thì thêm vào Video của bạn
  acts(root,{mark:b=>markVid(b),ke:()=>{ thu++; tube.ke() },lui:()=>{ thu=Math.max(0,thu-1); tube.ke(true) },ky:()=>{ const id=!nay?'':KVID.has('k-'+nay.id)||XVID.has('k-'+nay.id)?'k-'+nay.id:addMine('https://www.youtube.com/watch?v='+nay.id,nay.t); if(id) location.hash='#xem-'+id }});
  if(!tb) return; ve(); const bo=()=>{ tube.close(); m.hidden=true };
  tube.open($('.tube',m),kenhMoi(k),{title:'Video mới nhất của '+ten,cc:ls.get('chu1','vi'),ds:true,on:o=>{ if(o.vid){ nay={id:o.vid,t:o.name}; ve() } else if(o.err){ if(loi++<4){ thu++; tube.ke() } else bo() } }});
  const hen=setTimeout(()=>{ if(!nay&&m.isConnected) bo() },15000); return ()=>{ clearTimeout(hen); tube.close() }; // YouTube không trả lời thì cất khung đi, phần chọn sẵn vẫn dùng được
}};

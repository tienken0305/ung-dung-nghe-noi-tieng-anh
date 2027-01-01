// Lộ trình: 36 chủ đề của năm 2027, mỗi tháng ba chủ đề, mỗi chủ đề chừng mười ngày.
// Trang #lo-trinh: chọn đường đi học, đường đi làm (tramxem.js) hoặc 36 chủ đề: chủ đề đang học, rồi thẻ ảnh theo từng tháng. #lo-trinh-hoc, #lo-trinh-lam, #lo-trinh-nam mở đúng thẻ đó. Phòng #lo-trinh-<chủ đề>: sáu phần cần làm kèm số đã làm, bài nói từng ngày, phim và video cùng chủ đề. #lo-trinh-thang-3 mở trang ở tháng 3.
const ltSo = c=>CHUDE.indexOf(c), ltCap = s=>s[0].toUpperCase()+s.slice(1);
// chủ đề này học từ ngày nào tới ngày nào
const ltNgay = c=>{ const m=Math.floor(ltSo(c)/3)+1, n=new Date(2027,m,0).getDate(), D=[]; for(let d=1;d<=n;d++) if(cdNgay(`2027-${p2(m)}-${p2(d)}`)===c) D.push(d); return D.length?`Từ ${D[0]} đến ${D.at(-1)} tháng ${m}`:`Tháng ${m}` };
// sáu phần của một chủ đề. can: làm chừng đó là đủ để đi tiếp, không cần làm hết; can 0: làm ở nơi khác nên không đếm được
function ltPhan(c){
  const id=c[1], S=canhCd(c[0]), da=m=>{ const [k,j]=catKhoa(m); return chepOf(k).c?.[j]!==undefined }, chep=S.filter(da).length, bong=S.filter(m=>diemBong(m)!==undefined).length, K=pxKho().filter(x=>x.cd.includes(c[0])), px=pxDem(K), noi=cuaNoi('#chat-cd-'+id), nx=S.find(m=>!da(m))||S[0], B=baiCua(id);
  return [{b:'truc',t:'Bài nói từng ngày',d:'Mỗi ngày năm câu hỏi: nói theo, rồi tự đáp',lam:B.filter(x=>bnXong(x.id)).length,can:Math.min(7,B.length),dv:'bài',h:'#bai-'+bnKe(B).id},{b:'meo',t:'Nghe rồi chép',d:'Xem một cảnh ngắn, nghe từng câu, gõ lại',lam:chep,can:Math.min(3,S.length),dv:'cảnh',h:'#chep-'+nx},{b:'en',t:'Shadowing',d:'Nói theo người trong phim, giống cả nhịp',lam:bong,can:Math.min(4,S.length),dv:'cảnh',h:'#shadowing-'+id},{b:'ho',t:'Phản xạ',d:px.tu?`${px.tu} câu đã tự bật ra`:'Nghe là đáp, thấy là bật ra',lam:px.hoc,can:Math.min(20,K.length),dv:'câu',h:'#phan-xa-'+id},
    {b:'cu',t:'Nói ba lượt',d:'Cùng một ý, nói 60 giây, 45 giây, 30 giây',lam:doc('prog','lotrinh')?.ke?.[id]||0,can:1,dv:'lần',h:'#ke-cd-'+id},{b:'bara',t:'Trò chuyện',d:`Nói chuyện thật về chủ đề này với ${ngoai(noi)?'Claude':tenThay()}`,lam:docs('talks').filter(t=>t.kind==='goi'&&t.cd===id).length,can:ngoai(noi)?0:1,dv:'cuộc',h:noi}];
}
const ltPct = P=>{ const L=P.filter(x=>x.can); return Math.round(avg(L.map(x=>Math.min(1,x.lam/x.can)))*100) }, ltThanh = n=>`<span class="ltb" role="img" aria-label="Đã làm ${n} phần trăm"><i style="width:${n}%"></i></span>`;
function ltThe(c,rong){
  const n=ltPct(ltPhan(c)), nay=c===cdNgay(), S=canhCd(c[0]).length, K=pxKho().filter(x=>x.cd.includes(c[0])).length;
  return `<li class="cd ${rong?'rong':''} ${n===100?'done':''}"><a href="#lo-trinh-${c[1]}"><span class="im">${anhCd(c)}<em>${ltSo(c)+1}</em>${nay?'<i>Đang học</i>':''}${n===100?`<u>${ico('check')}</u>`:''}</span><b>${esc(c[2])}</b><span class="ft"><span>${n?`Đã làm ${n}%`:`${S} cảnh, ${K} câu`}</span></span>${n&&n<100?ltThanh(n):''}</a></li>`;
}
// thẻ ở trang Hôm nay: chủ đề đang học và bài nói của ngày
const ltNay = ()=>{ const c=cdNgay(), b=baiNgay(), n=ltPct(ltPhan(c)); return `<a class="card tcard" href="#lo-trinh-${c[1]}"><span class="im">${anhCd(c)}<em>${themeOf(TODAY).warm?'Khởi động':`Chủ đề ${ltSo(c)+1} trong 36`}</em></span><div class="in"><h2>${esc(c[2])}</h2><p class="sub">${b?`Hôm nay: ${esc(b.vi)}`:ltNgay(c)}</p>${n?ltThanh(n):''}</div></a>` };
let ltThang=0;
// ba thẻ: đường đi học, đường đi làm (tramxem.js) và 36 chủ đề của năm
VIEWS['lo-trinh']={open(root){
  let tab=ltThang?'nam':ls.get('lt-tab','')||trDuong()||'nam', theo=null;
  root.innerHTML=`${dauTrang('Lộ trình của bạn',{anh:'sunup',vt:'50% 50%',mau:'#b4400a',cls:'dai',tem:bara('noi',{chu:'Đi thôi~'}),duoi:'<p class="lead"></p>'})}<div class="wide sec"><div class="trm-chon"></div><div class="lt-noi"></div></div>`;
  const nam=()=>{ const c=cdNgay(), b=baiNgay(), n=ltPct(ltPhan(c)), xong=CHUDE.filter(x=>ltPct(ltPhan(x))===100).length, m0=Math.floor(ltSo(c)/3);
    return `<section class="card bnay"><a class="im" href="#lo-trinh-${c[1]}" aria-label="Mở chủ đề ${esc(c[2])}">${anhCd(c)}</a><div><p class="meta">Đang học, chủ đề ${ltSo(c)+1} trong 36</p><h2>${esc(c[2])}</h2><p>${b?`Hôm nay nói về: <a href="#bai-${b.id}"><b>${esc(b.vi)}</b></a>. `:''}${xong?`Bạn đã xong ${xong} chủ đề.`:ltNgay(c)+'.'}</p>${n?ltThanh(n):''}<a class="btn big" href="#lo-trinh-${c[1]}">${ico('next')}<span>${n?`Học tiếp, đã làm ${n}%`:'Vào chủ đề'}</span></a></div></section>
  ${THEMES.map((t,i)=>`<section class="row1 ltm" id="lt-${i+1}"><p class="meta">Tháng ${i+1}${i===m0?', đang học':''}</p><h2 class="sh">${esc(t.vi)}</h2><p class="shs">${esc(t.can)}</p><ul class="grid lt3">${CHUDE.slice(i*3,i*3+3).map((x,j)=>ltThe(x,!j)).join('')}</ul></section>`).join('')}` };
  const ve=()=>{ theo?.disconnect(); theo=null; const k=TRD[tab]?trKe(tab):0;
    $('.lead',root).textContent=TRD[tab]?TRD[tab].d:'36 chủ đề cho cả năm 2027, mỗi tháng ba chủ đề. Mỗi chủ đề đều nghe, nói theo, đáp lại, rồi tự nói.';
    $('.trm-chon',root).innerHTML=seg('Lộ trình',[['h',TRD.h.n],['l',TRD.l.n],['nam','36 chủ đề']],tab); $('.lt-noi',root).innerHTML=TRD[tab]?trHTML(tab):nam();
    const o=$('.trm-o',root); if(o){ trVe(o,k); theo=new ResizeObserver(()=>trVe(o,k)); theo.observe(o) } };
  acts(root,{seg:b=>{ tab=b.dataset.v; ls.set('lt-tab',tab); if(TRD[tab]) ls.set('duong',tab); ve(); $(`.trm-chon [data-v="${tab}"]`,root).focus({preventScroll:true}) }}); ve();
  if(ltThang){ const e=$('#lt-'+ltThang,root); ltThang=0; requestAnimationFrame(()=>e?.isConnected&&scrollTo(0,e.getBoundingClientRect().top+scrollY-80)) }
  return ()=>theo?.disconnect();
}};

// ---- một chủ đề ----
ROOMS['lo-trinh']={open(root,arg){
  const dg={hoc:'h',lam:'l',nam:'nam'}[arg]; if(dg){ ls.set('lt-tab',dg); if(TRD[dg]) ls.set('duong',dg); frame(root,{title:'Lộ trình của bạn'}); return void location.replace('#lo-trinh') }
  const th=/^thang-(\d+)$/.exec(arg); if(th&&+th[1]>=1&&+th[1]<=12){ ltThang=+th[1]; frame(root,{title:'Lộ trình của bạn'}); return void location.replace('#lo-trinh') }
  const c=cdTheo(arg); if(!c) return lost(root); const i=ltSo(c), T=THEMES[Math.floor(i/3)], P=ltPhan(c), n=ltPct(P), nx=P.find(x=>x.can&&x.lam<x.can), S=canhCd(c[0]), Y=ytCd(c[0]), B=baiCua(c[1]), ke=CHUDE[(i+1)%36], nay=baiNgay()?.id;
  const el=frame(root,{title:c[2],lead:`<span lang="en">${esc(c[3])}</span>. Chủ đề ${i+1} trong 36, ${ltNgay(c).toLowerCase()}.`,back:['#lo-trinh','Lộ trình']});
  const bai=b=>{ const h=cuaNoi('#chat-bai-'+b.id), [m,d]=b.id.split('-'); return `<details class="hop ltbai" ${b.id===nay?'open':''}><summary><span><b>${esc(b.vi)}</b><small lang="en">${esc(b.en)}</small></span><small>${bnXong(b.id)?ico('check'):''}${b.id===nay?'Hôm nay':+m?`Ngày ${d}`:''}</small></summary><ol>${b.q.map(x=>`<li><p class="en" lang="en"><b>${plainWords(x.q)}</b></p><p class="vi">${esc(x.qv)}</p><p class="en" lang="en">${plainWords(x.a)}</p><p class="vi">${esc(x.av)}</p></li>`).join('')}</ol><div class="chips">${b.w.map(w=>`<button type="button" class="chip" data-pw="${esc(w.en)}"><span lang="en">${esc(w.en)}</span><small>${esc(w.vi)}</small></button>`).join('')}</div><div class="btns"><a class="btn sm" href="#bai-${b.id}">${ico('talk')}<span>Luyện nói bài này</span></a><a class="btn sm soft" href="${esc(h)}"${ngoai(h)}>${ico('chat')}<span>Trò chuyện về bài này</span></a></div></details>` };
  el.innerHTML=`<section class="card ltc"><span class="im">${anhCd(c)}</span><div><h2>${n===100?'Đã đủ sáu phần':n?`Đã làm ${n}%`:'Sáu phần của chủ đề này'}</h2>${ltThanh(n)}<ol class="steps">${P.map(x=>{ const d=x.can&&x.lam>=x.can; return `<li class="${d?'done':x===nx?'now':''}"><a href="${esc(x.h)}"${ngoai(x.h)}><span class="ic">${thuSVG(x.b)}${d?`<span class="bd">${ico('check')}</span>`:''}</span><span class="tx1"><b>${x.t}</b><small>${esc(x.d)}</small></span><span class="mn">${!x.can?ico('out'):d?`${x.lam} ${x.dv}`:`${x.lam}/${x.can} ${x.dv}`}</span></a></li>` }).join('')}</ol></div></section>
    ${B.length?`<section class="row1"><h2 class="sh">Bài nói từng ngày</h2><p class="shs">Mỗi ngày năm câu hỏi, câu trả lời mẫu và sáu từ mới. Bấm Luyện nói để nghe câu mẫu, nói theo, rồi tự đáp.</p>${B.map(bai).join('')}</section>`:''}
    ${rail('Phim người thật','#shadowing-'+c[1],S.slice(0,14).map(canhThe),{sub:`${S.length} cảnh ngắn có chủ đề này.`})}
    ${rail('Video để nghe thêm','',[...Y.map(ytThe),...TOPICS[T.id].map((_,k)=>vidCard(`t-${T.id}-${k}`))].slice(0,16),{sub:'YouTube, chạy ngay trong app.'})}
    ${rail('Cảnh phim hay','#canh-phim-'+T.id,phimMoi(phimCd(T.id)).slice(0,10).map(x=>vidCard(x.k)))}
    <section class="row1"><h2 class="sh">Nói thêm trong tháng này</h2><div class="chips">${T.weeks.map((w,k)=>`<a class="chip" href="#ke-tp-${T.id}-${k}">${esc(w)}</a>`).join('')}<a class="chip" href="#kho-nhom-thang-${T.id}">Cụm từ hay dùng</a></div><div class="btns"><a class="btn line" href="#lo-trinh-${ke[1]}">${ico('next')}<span>Chủ đề kế tiếp: ${esc(ke[2])}</span></a></div></section>`;
  acts(root,{mark:b=>markVid(b)}); el.addEventListener('click',e=>{ const w=e.target.closest('[data-pw]'); if(w) wordSheet(w.dataset.pw) });
}};

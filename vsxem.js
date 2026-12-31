// Văn hoá đi sâu, phần trang: #van-hoa-goc (chuyện của tiếng Anh), #van-hoa-anh-my (Anh Anh và Anh Mỹ), #van-hoa-cac-nuoc (tiếng Anh ở mười hai nơi).
// Chữ và video ở vansu.js. ROOMS['van-hoa'] (vhxem.js) thấy id của ba trang này thì gọi suMo.
// hai thành phố chia nhau một khung, đường chéo ở giữa: London bên trái, New York bên phải
const suDoi = n=>`<div class="sut-doi"><div>${vhCanh('london',n+'l')}</div><div>${vhCanh('newyork',n+'n')}</div></div>`;
// ở đầu trang trên điện thoại thì kéo cảnh lên một đoạn, chừa chỗ dưới cho tên trang; màn rộng thì cảnh nằm bên phải, hai mép tan vào nền. SUDAY: [màu nối phía dưới cảnh, màu nền từ trên xuống]
const SUDAY = {viking:['#0f3f5f','#123a63,#3a86a3 40%,#d9c49c 72%,#2a7c93 75%,#1c607c'],diacau:['#7fd0f5','#143282,#2463c0 52%,#4a93d8']}, suHinh = (v,n,dau)=>!v.ve?suDoi(n):dau&&innerWidth<760?veCanh(v.ve).replace('viewBox="0 0 ','viewBox="0 120 ').replace('</svg>',`<rect y="999" width="1000" height="200" fill="${SUDAY[v.ve][0]}"/></svg>`):veCanh(v.ve), suCua = yt=>{ for(const k in XVSU) if(suVd(k).includes(yt)) return suBy(k.startsWith('goc')?'goc':k.startsWith('am-')?'anh-my':'cac-nuoc') };
const suThe = v=>{ const d=vhDau(v.id); return `<li><a class="vnh-nuoc" href="#van-hoa-${v.id}" style="--mau:${v.mau}"><span class="vnh-canh">${suHinh(v,'st'+v.id)}${d?vhTem(v,d):''}</span><span class="vnh-mo"><b class="sut-t">${esc(v.ten)}</b>${esc(v.mot)}</span></a></li>` };
const suXem = (k,ten,sub='')=>suVd(k).length?rail(ten,'',suVd(k).map(x=>vidCard('k-'+x)),{sub}):'';
const suNay = (t,y)=>`<p class="sut-nay">${ico('bolt')}<span><b>${t}</b> ${esc(y)}</span></p>`;

// ---- từ này ở đâu ra: ba lựa chọn, đảo chỗ ----
const suTron = (L,i)=>L.map((x,k)=>[x,(k*7+i*5+3)%11]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
const suCau = (x,i)=>{ const [w,m,dung,s1,s2,y]=x, L=suTron([dung,s1,s2],i); return {hoi:`<span class="sut-hoi"><button type="button" class="ib" data-act="nghe" data-p="vh-goc" data-t="${esc(w)}" aria-label="Nghe: ${esc(w)}">${ico('play')}</button><span><b lang="en">${esc(w)}</b><small>${esc(m)}</small></span></span>`,chon:L,dung:L.indexOf(dung),giai:`<b>${esc(dung)}.</b> ${esc(y)}`} };
// mỗi ngày một từ ở trang Văn hoá, chọn xong mới hiện chuyện của nó
const suTuNay = D=>{ const i=Math.abs(ddiff(YEAR0,TODAY))%SUDO.length, q=suCau(SUDO[i],i); let chon=null;
  const ve=()=>{ D.innerHTML=q.hoi+vhChon(q,chon)+(chon===null?'':`<div class="vnh-vs" aria-live="polite"><p>${q.giai}</p><a class="btn sm soft" href="#van-hoa-goc">${ico('book')}<span>Đọc chuyện của tiếng Anh</span></a></div>`) }; ve();
  return b=>{ if(chon!==null) return; chon=+b.dataset.i; dungSai(chon===q.dung); ve() } };

// ---- chuyện của tiếng Anh: mười chặng, mỗi chặng một cảnh ----
const sutChang = x=>{ const co=x.tu.filter(t=>t[2]), khong=x.tu.filter(t=>!t[2]); return `<section class="row1 sut" data-k="${x.id}" style="--mau:${x.mau}"><div class="sut-anh">${veCanh(x.canh)}<b class="vt${/^\d+$/.test(x.nam)?'':' dai'}">${esc(x.nam)}</b></div><h2 class="sh" tabindex="-1">${esc(x.n)}</h2>${x.ke.map(p=>`<p class="sut-p">${esc(p)}</p>`).join('')}
  ${co.length?`<ul class="rail vnh-l sut-w">${co.map(([w,m,y])=>`<li><button type="button" class="ib" data-act="nghe" data-p="vh-goc" data-t="${esc(w)}" aria-label="Nghe: ${esc(w)}">${ico('play')}</button><b class="w" lang="en">${plainWords(w)}</b><small>${esc(m)}</small><p>${esc(y)}</p></li>`).join('')}</ul>`:''}
  ${khong.length?`<div class="chips thc-tu">${khong.map(([w,m])=>`<button type="button" class="chip" ${/ /.test(w)?`data-act="nghe" data-p="vh-goc" data-t="${esc(w)}"`:`data-pw="${esc(w)}"`}><span lang="en">${esc(w)}</span><small>${esc(m)}</small></button>`).join('')}</div>`:''}
  ${suNay('Vì vậy hôm nay:',x.nay)}<div class="sut-cau">${x.cau.map(([en,vi])=>vhLoi(en,vi,'vh-goc')).join('')}</div>${suVd('goc-'+x.id).length?`<ul class="rail">${suVd('goc-'+x.id).map(k=>vidCard('k-'+k)).join('')}</ul>`:''}</section>` };
const suGoc = ()=>`<nav class="rail sut-day" aria-label="Các chặng">${SUANH.map(x=>`<button type="button" data-act="toi" data-k="${x.id}" style="--mau:${x.mau}"><span>${veCanh(x.canh)}</span><small>${esc(x.nam)}</small></button>`).join('')}</nav>
  ${SUANH.map(sutChang).join('')}
  <section class="row1" id="vnh-do"><h2 class="sh">Từ này từ đâu tới?</h2><p class="shs">10 từ, đoán xem ai đã mang nó vào tiếng Anh. Trúng từ 7 trở lên là được đóng dấu.</p><div class="card vnh-do"></div></section>
  ${suXem('goc','Xem cả câu chuyện','Chạy ngay trong app, có phụ đề Anh và Việt.')}`;

// ---- Anh Anh và Anh Mỹ: chữ nào cũng có hai nút, bên trái giọng Anh, bên phải giọng Mỹ ----
const amNut = (n,t,chu=t,ph='')=>`<button type="button" class="sut-ng ${n==='anh'?'ga':'gm'}" data-act="nghe" data-p="vh-khac-${n}" data-t="${esc(t)}" aria-label="Nghe giọng ${n==='anh'?'Anh':'Mỹ'}: ${esc(t)}">${ico('play')}<span><b lang="en">${esc(chu)}</b>${ph?`<small>${esc(ph)}</small>`:''}</span></button>`;
const amHai = (a,m,pa='',pm='')=>`<div class="sut-hai">${amNut('anh',a,a,pa)}${amNut('my',m,m,pm)}</div>`, amNhan = '<div class="sut-hai sut-dau" aria-hidden="true"><b class="ga">Anh</b><b class="gm">Mỹ</b></div>';
const amBang = (t,a,m,y)=>`<li><h3>${esc(t)}</h3><p class="sut-ab ga"><b>Anh</b><span>${esc(a)}</span></p><p class="sut-ab gm"><b>Mỹ</b><span>${esc(m)}</span></p>${y?`<p class="sut-nho">${esc(y)}</p>`:''}</li>`;
const suAmChon = ()=>`<p><b>Giọng bạn đang học theo</b></p>${seg('accent',[['us','Giọng Mỹ'],['uk','Giọng Anh']],conf('accent'))}`;
const suAnhMy = ()=>`${rail('Nghe hai giọng cạnh nhau','',AMAM.map(([t,a,m,en,vi])=>`<li><h3>${esc(t)}</h3><p class="sut-ab ga"><b>Anh</b><span>${esc(a)}</span></p><p class="sut-ab gm"><b>Mỹ</b><span>${esc(m)}</span></p><div class="vnh-cau"><p class="en" lang="en">${plainWords(en)}</p><p class="vi">${esc(vi)}</p><div class="sut-hai">${amNut('anh',en,'Anh')}${amNut('my',en,'Mỹ')}</div></div></li>`),{cls:'vnh-l rong',sub:'Cùng một câu, bấm nút trái nghe người Anh, nút phải nghe người Mỹ.'})}
  ${suXem('am-1','Xem người thật so hai giọng','Chạy ngay trong app, có phụ đề Anh và Việt.')}
  ${rail('Cùng một thứ, hai cái tên','',AMTU.map(([n,L])=>`<li><h3>${esc(n)}</h3>${amNhan}<ul class="sut-ten">${L.map(([a,m,y])=>`<li><small>${esc(y)}</small>${amHai(a,m)}</li>`).join('')}</ul></li>`),{cls:'vnh-l rong',sub:'40 cặp từ. Chạm vào chữ nào là nghe đúng giọng nước đó.'})}
  ${rail('Cùng một chữ, đọc khác hẳn','',AMDOC.map(([w,y,a,m])=>`<li><p class="vnh-w"><button type="button" class="w" lang="en" data-pw="${esc(w)}">${esc(w)}</button><small>${esc(y)}</small></p><div class="sut-hai">${amNut('anh',w,'Anh',a)}${amNut('my',w,'Mỹ',m)}</div></li>`),{cls:'vnh-l hai sut-doc',sub:'Chữ in hoa là chỗ nhấn mạnh.'})}
  ${rail('Nói khác một chút','',AMNP.map(([a,m,vi,y])=>`<li><p class="sut-nghia">${esc(vi)}</p>${amNut('anh',a,a)}${amNut('my',m,m)}${y?`<p class="sut-nho">${esc(y)}</p>`:''}</li>`),{cls:'vnh-l rong',sub:'Nói kiểu nào người ta cũng hiểu, chỉ là quen tai hay không.'})}
  <section class="row1"><h2 class="sh">Viết khác một chút</h2><div class="card sut-viet"><div class="sut-hai sut-dau"><b class="ga">Anh</b><b class="gm">Mỹ</b></div><ul>${AMVIET.map(([q,a,m,y])=>`<li><small>${esc(q)}</small><div class="sut-hai"><span lang="en">${esc(a)}</span><span lang="en">${esc(m)}</span></div>${y?`<p class="sut-nho">${esc(y)}</p>`:''}</li>`).join('')}</ul></div></section>
  ${rail('Một chữ, hai nghĩa','',AMLAM.map(([w,a,m,y])=>amBang(w,a,m,y).replace('<h3>','<h3 lang="en">')),{cls:'vnh-l',sub:'Mấy chữ này dễ gây cười nhất.'})}
  ${rail('Con số và thói quen','',AMSO.map(x=>amBang(...x)),{cls:'vnh-l'})}
  ${rail('Nói một đằng, nghĩ một nẻo','',AMY.map(([n,en,vi,that])=>`<li>${amNut(n,en,en,n==='anh'?'Người Anh nói':'Người Mỹ nói')}<p class="vi">Nghe như: ${esc(vi)}</p><h4>Ý thật</h4><p>${esc(that)}</p></li>`),{cls:'vnh-l'})}
  <section class="row1" id="vnh-do"><h2 class="sh">Đố tai: Anh hay Mỹ?</h2><p class="shs">10 câu. Nghe xong đoán người nói là người Anh hay người Mỹ. Trúng từ 8 trở lên là được đóng dấu.</p><div class="card vnh-do"></div></section>
  <section class="row1"><h2 class="sh">Vậy mình học giọng nào?</h2><div class="card sut-chon"><p>Chọn một giọng để nói cho đều miệng, còn tai thì nghe cả hai. Mê phim Mỹ thì theo giọng Mỹ, mê Harry Potter hay bóng đá Anh thì theo giọng Anh. Giọng nào người ta cũng hiểu bạn.</p><div data-am>${suAmChon()}</div></div></section>
  ${suXem('am-2','Người nổi tiếng dạy tiếng lóng, đổi giọng')}${suXem('am-3','Đồ ăn, trường học, lối sống')}`;
// đố tai: mười câu, mỗi câu ngẫu nhiên một giọng, trả lời xong thì so lại cả hai
const amDo = ()=>shuffle([...AMTAI]).slice(0,10).map(([en,vi,y])=>{ const n=Math.random()<.5?'anh':'my'; return {hoi:`<span class="sut-nghe"><button type="button" class="btn" data-act="nghe" data-p="vh-khac-${n}" data-t="${esc(en)}">${ico('play')}<span>Nghe</span></button><span>Người này nói giọng nước nào?</span></span>`,chon:['Giọng Anh','Giọng Mỹ'],dung:n==='anh'?0:1,giai:`${esc(y)}<span class="sut-so"><b lang="en">${esc(en)}</b><small>${esc(vi)}</small></span>`,them:`<div class="sut-hai">${amNut('anh',en,'Anh')}${amNut('my',en,'Mỹ')}</div>`} });

// ---- tiếng Anh ở mười hai nơi: bản đồ chấm kéo ngang được, chạm ghim thì mở đúng nơi đó ----
const bdXY = (kd,vd)=>[(kd+168)/2.8*7.4+3.7,(76-vd)/2.8*7.4+3.7];
const suBanDo = ()=>{ let d=''; BANDO.split(',').forEach((h,j)=>[...h].forEach((c,i)=>{ const v=parseInt(c,16); for(let b=0;b<4;b++) if(v>>(3-b)&1) d+=`M${((i*4+b)*7.4+3.7).toFixed(1)} ${(j*7.4+3.7).toFixed(1)}h.01` }));
  const G=[...BDNUOC.map(([id,kd,vd,dx,dy])=>({id,n:vhBy(id).n,mau:vhBy(id).mau,xy:[kd,vd],do:[dx,dy],nuoc:1})),...NOIANH].map(x=>{ const [a,b]=bdXY(...x.xy); return {...x,a,b,x:a+x.do[0],y:b+x.do[1]} });
  return `<div class="sut-bando" role="group" aria-label="Bản đồ tiếng Anh"><div class="sut-trai"><svg viewBox="0 -44 947 400" aria-hidden="true"><path d="${d}" fill="none" stroke="#9fbbe0" stroke-width="5.400" stroke-linecap="round"/>${G.map(g=>`${g.do.some(Boolean)?`<path d="M${g.a.toFixed(1)} ${g.b.toFixed(1)}L${g.x.toFixed(1)} ${g.y.toFixed(1)}" stroke="${g.mau}" stroke-width="1.600"/>`:''}<circle cx="${g.a.toFixed(1)}" cy="${g.b.toFixed(1)}" r="4.400" fill="${g.mau}" stroke="#fff" stroke-width="1.600"/>`).join('')}</svg>
  ${G.map(g=>{ const s=`style="left:${g.x.toFixed(1)}px;top:${(g.y+44).toFixed(1)}px;--mau:${g.mau}"`; return g.nuoc?`<a class="sut-ghim nuoc" href="#van-hoa-${g.id}" ${s}><span>${esc(g.n)}</span></a>`:`<button type="button" class="sut-ghim" data-act="ghe" data-k="${g.id}" ${s}><span>${esc(g.n.replace(' nước Mỹ',' Mỹ'))}</span></button>` }).join('')}</div></div>` };
const noiNay = ()=>NOIANH[Math.abs(ddiff(YEAR0,TODAY))%NOIANH.length];
const suNoi = (x,mo)=>{ const P=x.acc==='us'?'vh-noi-my':'vh-noi-anh'; return `<details class="hop sut-noi" data-k="${x.id}" style="--mau:${x.mau}"${mo?' open':''}><summary><i class="sut-cham"></i><span class="tx1"><b>${esc(x.n)}</b><small>${esc(x.mot)}</small></span></summary>
  <p class="sut-chao"><b class="vt" lang="en">${esc(x.chao[0])}</b><small>${esc(x.chao[1])}</small></p>
  <h3>Nghe sẽ thấy</h3><ul class="sut-y">${x.nghe.map(y=>`<li>${ico('ear')}<span>${esc(y)}</span></li>`).join('')}</ul>
  <h3>Chữ riêng của nơi này</h3><ul class="sut-chu">${x.tu.map(([w,m,d])=>`<li><b lang="en">${esc(w)}</b><span>${esc(m)}</span>${d?`<small>đọc: ${esc(d)}</small>`:''}</li>`).join('')}</ul>
  <h3>Thử nói</h3><div class="sut-cau">${x.cau.map(([en,vi])=>vhLoi(en,vi,P)).join('')}</div>${suNay('Nên biết:',x.biet)}
  ${suVd(x.id).length?`<h3>Nghe giọng thật</h3><ul class="rail">${suVd(x.id).map(k=>vidCard('k-'+k)).join('')}</ul>`:''}</details>` };
const suCacNuoc = ()=>{ const n=noiNay(); return `<section class="row1 sut-ban"><h2 class="sh">Chạm vào một nơi để ghé thăm</h2><p class="shs">Kéo ngang để xem cả thế giới.</p>${suBanDo()}</section>
  <section class="row1"><h2 class="sh">Mười hai nơi, mười hai giọng</h2><p class="shs">Hôm nay ghé ${esc(n.n)}. Câu mẫu đọc giọng chuẩn cho dễ nghe, giọng thật của từng nơi nằm trong video.</p>${NOIANH.map(x=>suNoi(x,x===n)).join('')}</section>
  <section class="row1" id="vnh-do"><h2 class="sh">Chữ này nghe ở đâu?</h2><p class="shs">8 chữ. Trúng từ 6 trở lên là được đóng dấu.</p><div class="card vnh-do"></div></section>
  ${suXem('nuoc','Nghe nhiều giọng trong một video','Chạy ngay trong app, có phụ đề Anh và Việt.')}` };
const noiDo = ()=>shuffle([...NOIDO]).slice(0,8).map(([w,id,y])=>{ const L=shuffle([id,...shuffle(NOIANH.map(x=>x.id).filter(x=>x!==id)).slice(0,2)]); return {hoi:`<span class="sut-hoi"><span><b lang="en">${esc(w)}</b><small>Chữ này nghe ở đâu?</small></span></span>`,chon:L.map(i=>noiBy(i).n),dung:L.indexOf(id),giai:`<b>${esc(noiBy(id).n)}.</b> <span lang="en">${esc(w)}</span> nghĩa là ${esc(y)}.`} });

// ---- mở một trong ba trang ----
const suMo = (root,v)=>{ const id=v.id, ke=VHSAU[VHSAU.indexOf(v)+1]||VANHOA[0], h=cuaNoi('#chat-vh-'+id);
  const el=frame(root,{title:v.ten,sk:'nghe',tem:' ',back:['#van-hoa','Văn hoá']}), dau=$('.rhead',root); dau.classList.add('vnh-h','thc-h','sut-h'); root.firstElementChild.style.setProperty('--mau',v.mau); $('h1',dau).classList.add('vt');
  dau.insertAdjacentHTML('afterbegin',`<div class="thc-nen"${v.ve?` style="background:linear-gradient(${SUDAY[v.ve][1]})"`:''}>${suHinh(v,'sd',1)}</div>`);
  el.innerHTML=`<div class="vnh-tom">${thuSVG(VHBAN[id])}<p>${esc(v.mot)}</p></div>${id==='goc'?suGoc():id==='anh-my'?suAnhMy():suCacNuoc()}
  <div class="btns vnh-cuoi"><a class="btn big" href="${esc(h)}"${ngoai(h)}>${ico('chat')}<span>Trò chuyện với ${tenThay()} về chuyện này</span></a><a class="btn big line" href="#van-hoa-${ke.id}">${ico('next')}<span>Đi tiếp: ${esc(ke.ten)}</span></a></div>`;
  const Q=vhDoVui($('.vnh-do',el),{v,...(id==='goc'?{dat:7,ra:()=>shuffle([...SUDO]).slice(0,10).map(suCau)}:id==='anh-my'?{dat:8,ra:amDo,moi:D=>{ const b=$('[data-act=nghe]',D); if(b) vhNghe(b) }}:{dat:6,ra:noiDo})});
  const cuon=(n,mo)=>{ n.scrollIntoView({block:'start',behavior:still?'auto':'smooth'}); mo?.focus({preventScroll:true}) };
  acts(root,{nghe:(b,e)=>{ e.preventDefault(); vhNghe(b) },noi:vhNoi,mark:b=>markVid(b),...Q,
    toi:b=>{ const n=$(`.sut[data-k="${b.dataset.k}"]`,el); cuon(n,$('h2',n)) },
    ghe:b=>{ const n=$(`.sut-noi[data-k="${b.dataset.k}"]`,el); $$('.sut-noi[open]',el).forEach(x=>{ if(x!==n) x.open=false }); n.open=true; cuon(n,$('summary',n)) },
    seg:b=>{ if(b.dataset.g!=='accent') return; setConf('accent',b.dataset.v); setConf('voice','auto'); $('[data-am]',el).innerHTML=suAmChon(); toast(b.dataset.v==='uk'?'Từ giờ app đọc mẫu bằng giọng Anh.':'Từ giờ app đọc mẫu bằng giọng Mỹ.') }});
  vhTu(el); const B=$('.sut-bando',el); if(B){ const [x]=bdXY(...noiNay().xy); B.scrollLeft=Math.max(0,x-B.clientWidth/2) }
  (id==='goc'?['vh-goc']:id==='anh-my'?['vh-khac-anh','vh-khac-my']:['vh-noi-anh','vh-noi-my']).forEach(p=>clips.ready(p)); };

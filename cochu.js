// Phụ đề to hay nhỏ, nằm ở đâu: bạn tự chỉnh. Nút Chỉnh chữ nằm ngay dưới phụ đề trong phòng xem phim, kéo tới đâu chữ trên phim đổi theo tới đó. Trong Cài đặt cũng có đúng bảng này.
// cpd: cỡ chữ, tính theo phần trăm của cỡ vừa. cpv: chỗ đặt chữ (duoi, tren, trong). cpk: chữ cách mép hình bao nhiêu điểm.
// Chữ nằm trong hình chỉ có ở phim của app và video bạn chọn từ máy. YouTube không cho đặt gì đè lên khung của họ, nên với video YouTube thì chữ nằm ngay dưới hình.
const MUCHU = {cpd:{ten:'Cỡ chữ',min:70,max:180,buoc:5,goc:100},cpk:{ten:'Cách hình',min:0,max:44,buoc:2,goc:10}};
const CHOCHU = [['tren','Trên hình'],['trong','Trong hình'],['duoi','Dưới hình']];
const coPhu = ()=>{ const c=+conf('cpd'); return c>9?c:[90,100,130][c]||100 }; // 0, 1, 2 là cách ghi của bản cũ: nhỏ, vừa, to
// Chữ to thì một cụm dài cần ba dòng, nên ô chữ cao thêm một dòng; cỡ vừa thì hai dòng là đủ
function dongPhu(){ const h=document.documentElement, c=parseFloat(h.style.getPropertyValue('--cs'))||1; h.style.setProperty('--dong',35*clamp(innerWidth*.0195,15,18)*c/(Math.min(innerWidth,760)-28)>1.9?3:2) }
function datPhu(x={}){ const h=document.documentElement; h.style.setProperty('--cs',(x.cpd??coPhu())/100); h.style.setProperty('--ck',(x.cpk??+conf('cpk'))+'px'); h.dataset.chu=conf('cpv'); dongPhu(); for(let i=0;i<2;i++) dispatchEvent(new Event('resize')) } // resize: khung YouTube đậu lại đúng chỗ, chữ dài tự vừa ô
addEventListener('resize',dongPhu,{passive:true});

const nutChinh = ()=>`<button type="button" class="gtn chn" data-chc="mo" aria-expanded="false" aria-label="Chỉnh cỡ chữ và chỗ đặt phụ đề"><b aria-hidden="true">Aa</b><span>Chỉnh chữ</span></button>`;
const hinhCho2 = v=>`<svg viewBox="0 0 40 30" aria-hidden="true"><rect class="h" x="2" y="${v==='tren'?12:2}" width="36" height="${v==='trong'?26:16}" rx="3"/><path class="${v==='trong'?'c t':'c'}" d="${v==='tren'?'M8 3h24M13 7.500h14':v==='trong'?'M9 19h22M14 23.500h12':'M8 22.500h24M13 27h14'}"/></svg>`;
// kieu: yt (video YouTube), nha (phim của app, video từ máy), cd (trong Cài đặt)
function chinhHTML(kieu){
  const keo=k=>{ const m=MUCHU[k], v=k==='cpd'?coPhu():+conf(k); return `<div class="chh" data-k="${k}"><span class="cht">${m.ten}</span><button type="button" data-chc="${k}-" aria-label="${k==='cpd'?'Chữ nhỏ lại':'Gần hình hơn'}">${k==='cpd'?'<b class="a1">A</b>':'−'}</button><input type="range" class="chr" data-k="${k}" min="${m.min}" max="${m.max}" step="${m.buoc}" value="${v}" aria-label="${m.ten}"><button type="button" data-chc="${k}+" aria-label="${k==='cpd'?'Chữ to lên':'Xa hình hơn'}">${k==='cpd'?'<b class="a2">A</b>':'+'}</button><output>${v}${k==='cpd'?'%':''}</output></div>` };
  const v=kieu==='yt'&&conf('cpv')==='trong'?'duoi':conf('cpv');
  return `<div class="chc" role="group" aria-label="Chỉnh phụ đề">${kieu==='cd'?'':'<p class="chd"><b>Chỉnh phụ đề</b><button type="button" data-chc="goc">Như ban đầu</button><button type="button" class="xong" data-chc="xong">Xong</button></p>'}${keo('cpd')}<div class="chv"><span class="cht">Chỗ đặt</span>${CHOCHU.map(([k,t])=>`<button type="button" data-chc="${k}" aria-pressed="${k===v}" ${kieu==='yt'&&k==='trong'?'class="mo2"':''}>${hinhCho2(k)}<span>${t}</span></button>`).join('')}</div>${keo('cpk')}${kieu==='cd'?'<p class="tip">Chữ trong hình có ở phim của app và video bạn chọn từ máy. YouTube không cho đặt chữ đè lên hình của họ, nên ở đó chữ nằm sát dưới hình.</p><p class="mini"><button type="button" class="lk" data-chc="goc">Đưa phụ đề về như ban đầu</button></p>':''}</div>`;
}
{
  const veKeo=c=>{ for(const r of $$('.chr',c)){ const k=r.dataset.k, v=k==='cpd'?coPhu():+conf(k); r.value=v; nhin(r) } for(const b of $$('.chv button',c)) b.setAttribute('aria-pressed',b.dataset.chc===(conf('cpv')==='trong'&&$('.mo2',c)?'duoi':conf('cpv'))) };
  const nhin=r=>{ r.style.setProperty('--keo',((r.value-r.min)/(r.max-r.min)*100).toFixed(1)+'%'); const o=r.closest('.chh').querySelector('output'); o.textContent=r.value+(r.dataset.k==='cpd'?'%':'') };
  // đang không có câu nào trên màn hình (chưa ai nói, hoặc đang tắt chữ) thì hiện một câu mẫu để thấy chữ đổi
  const mau=x=>{ const p=$('.phude',x); if(!p||!p.hidden&&$('[lang=en],.vi',p)) return; p.dataset.mau=p.hidden?'an':'co'; p.hidden=false; p.classList.add('hai'); p.innerHTML='<span lang="en">Your subtitles will look like this.</span><small class="vi">Phụ đề của bạn sẽ hiện như thế này.</small>' };
  const dong=x=>{ $('.chc',x)?.remove(); x.classList.remove('chinh'); $('.chn',x)?.setAttribute('aria-expanded','false'); const p=$('.phude',x); if(p?.dataset.mau){ delete p.dataset.mau; tell('cochu') } dispatchEvent(new Event('resize')) };
  const mo=(x,b)=>{ x.insertAdjacentHTML('beforeend',chinhHTML(x.closest('.tube:not(.co-tep)')?'yt':'nha')); x.classList.add('chinh'); b.setAttribute('aria-expanded','true'); $$('.chr',x).forEach(nhin); mau(x); dispatchEvent(new Event('resize')) };
  const cat=(k,v)=>{ setConf(k,v); datPhu(); $$('.chc').forEach(veKeo) };
  document.addEventListener('input',e=>{ const r=e.target; if(!r.matches?.('.chr')) return; nhin(r); datPhu({[r.dataset.k]:+r.value}) });
  document.addEventListener('change',e=>{ const r=e.target; if(r.matches?.('.chr')) cat(r.dataset.k,+r.value) });
  document.addEventListener('click',e=>{ const b=e.target.closest?.('[data-chc]'); if(!b) return; const v=b.dataset.chc, x=b.closest('.xem');
    if(v==='mo') return $('.chc',x)?dong(x):mo(x,b); if(v==='xong') return dong(x); if(v==='goc'){ for(const k in MUCHU) setConf(k,MUCHU[k].goc); return cat('cpv','duoi') }
    const n=v.match(/^(cp[dk])([+-])$/); if(n){ const m=MUCHU[n[1]], cu=n[1]==='cpd'?coPhu():+conf(n[1]); return cat(n[1],clamp(cu+(n[2]==='+'?1:-1)*m.buoc*(n[1]==='cpk'?2:1),m.min,m.max)) }
    if(b.matches('.mo2')) return toast('YouTube không cho đặt chữ đè lên hình của họ. Chữ trong hình dùng được ở phim của app và video bạn chọn từ máy.'); cat('cpv',v) });
}

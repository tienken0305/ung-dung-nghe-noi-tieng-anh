// Thầy miễn phí: trò chuyện, chữa bài và hỏi thầy bằng khoá Gemini đã có trên máy (chính là khoá làm phụ đề).
// Chỉ bật khi bạn bấm đồng ý, vì bản miễn phí cho phép Google đọc và dùng lại nội dung gửi lên. Máy đã nối Claude thì Claude vẫn được dùng trước.
const thayG = (()=>{
  const ok=()=>SOLO&&!!ls.get('gem-noi',0), on=()=>ok()&&gem.on(), bat=v=>{ ls.set('gem-noi',v?1:null); if(!v){ ls.set('gem-song',null); if(ls.get('gem-tai',null)) ls.set('gem-tai',0) } link.wire(); tell('cap') };
  // Trò chuyện: bản nhẹ đi trước, vì trả lời nhanh, nhiều lượt miễn phí, lại để dành lượt của bản giỏi cho phụ đề. Chữa bài: bản khá đi trước, bản nhẹ đi cuối.
  const xep=(L,ky)=>{ const nhe=L.filter(m=>/lite/.test(m)), gioi=L.filter(m=>!/lite/.test(m)).reverse(); return ky?[...gioi,...nhe]:[...nhe,...gioi] };
  const nghi=(m,ky)=>/lite/.test(m)?ky?'MEDIUM':'MINIMAL':/helium/.test(m)&&!ky?'MINIMAL':'LOW'; // nghĩ càng ít thì trả lời càng nhanh
  const doi=x=>(typeof x==='string'?[{role:'user',content:x}]:x).map(m=>({role:m.role==='assistant'?'model':'user',parts:m.parts||[{text:String(m.content)}]}));
  // lượt miễn phí của Google tính lại lúc nửa đêm giờ California
  const lucLai=()=>{ const d=new Date(), p=new Date(d.toLocaleString('en-US',{timeZone:'America/Los_Angeles'})); return +d+864e5-((p.getHours()*60+p.getMinutes())*60+p.getSeconds())*1e3 };
  // o.tai: việc không cần bật trò chuyện, chỉ cần có khoá: nghe giúp một đoạn thu (đã xin phép riêng), giải thích một câu phim (không kèm gì về bạn)
  async function hoi(input,o={},lan=0){
    if(!(o.tai?gem.on():on())) throw gem.oops('key_bad','',{gem:1}); const c=gem.get(), ky=o.effort==='medium', M=xep(c.list,ky).filter(m=>!(c.het?.[m]>Date.now())); let loi=gem.oops('gem_het'), chan=0;
    for(const m of M){ let ban=0; for(;;){ const kn=!gem.get().nghi?.[m];
      try{ const r=await gem.goi(m,{contents:doi(input),generationConfig:{...(o.json?{responseMimeType:'application/json'}:{}),...(kn?{thinkingConfig:{thinkingLevel:nghi(m,ky)}}:{})}},{signal:o.signal,cho:ky?60000:25000,onText:t=>o.onText?.({text:t})}); if(!r.text.trim()) throw gem.oops('gem_chan'); return {text:r.text,truncated:r.het==='MAX_TOKENS'} }
      catch(e){ if(o.signal?.aborted||e?.name==='AbortError') throw Object.assign(Error('aborted'),{name:'AbortError'}); loi=e;
        if(e.code==='gem_400'&&kn){ gem.nho(m,{nghi:1}); continue } // bản này không hiểu mức nghĩ: bỏ mục đó rồi hỏi lại
        if(e.code==='gem_ban'&&!ban++){ await wait(900); continue }
        if(e.code==='gem_het') gem.nho(m,{het:Math.min(lucLai(),Date.now()+3*3600e3)});
        if(['key_bad','key_denied','gem_vung','offline'].includes(e.code)||e.code==='gem_chan'&&chan++) throw Object.assign(e,{gem:1}); break } } }
    if(loi.code==='gem_cho'&&!lan&&(loi.cho||8)<=20){ await wait((loi.cho||8)*1000+300); return hoi(input,o,1) } // cả nhà cùng bảo đợi mà đợi không lâu thì đợi rồi hỏi lại một lần
    throw Object.assign(loi,{gem:1});
  }
  const sample=(input,o={})=>hoi(input,o); sample.json=link.quaJSON((x,o)=>hoi(x,{...o,json:true}));
  hearBus('phude',()=>{ link.wire(); tell('cap') }); // vừa dán hoặc vừa xoá khoá
  return {ok,on,bat,sample,hoi,lucLai};
})();
const gioLai = ()=>{ const d=new Date(thayG.lucLai()); return `khoảng ${d.getHours()} giờ ${dkey(d)===dkey()?'hôm nay':'ngày mai'}` };
const thayLoi = e=>({gem_het:`Hết lượt miễn phí của Google rồi, ${gioLai()} lại có. Trong lúc chờ, bạn vào Shadowing nói theo phim nhé.`,gem_cho:'Google đang nhận nhiều yêu cầu quá. Đợi khoảng một phút rồi bấm Thử lại.',gem_ban:'Máy chủ của Google đang bận. Bấm thử lại sau một lát.',gem_chan:'Google không trả lời câu này. Bạn thử nói cách khác nhé.',offline:'Mất mạng. Có mạng lại thì bấm Thử lại.',
  key_bad:'Google không nhận khoá này nữa. Vào Cài đặt, mục Phụ đề, dán lại khoá.',invalid_json:AIERR.invalid_json})[e?.code]||gemFail(e).replace('Chưa làm được phụ đề.','Chưa hỏi được Bara.');

// ---- tờ giấy xin phép: nói rõ gửi gì, gửi cho ai, rồi mới bật ----
function gemMo(xong){
  sheet('<div class="wsheet gmo"></div>',d=>{ const el=$('.gmo',d);
    const ve=()=>{ const co=gem.on(); el.innerHTML=`<div class="gmh">${face('free')}<h2>Nói chuyện với Bara</h2></div><p>${goiThat.may()?'Bara nghe thẳng giọng bạn và đáp ngay bằng giọng tự nhiên, chỉ chỗ sai và chữa bài viết. Không mất tiền.':'Bara nghe câu bạn nói, trả lời đúng câu đó, chỉ chỗ sai và chữa bài viết. Không mất tiền.'}</p>
      <ul class="tips"><li>Bara trả lời bằng <b>Google Gemini</b> bản miễn phí, dùng chung một khoá với phần phụ đề.</li><li>App gửi cho Google câu bạn nói, bài bạn viết, câu bạn hỏi, kèm trình độ, lỗi hay mắc và điều Bara ghi nhớ về bạn. ${goiThat.may()?'Lúc gọi và lúc làm bài nói thì gửi cả <b>tiếng nói của bạn</b>, nói xong là thôi.':''}</li><li>Bản miễn phí cho phép Google đọc và dùng lại nội dung đó, nên <b>đừng kể chuyện riêng tư</b>.</li></ul>
      ${co?`<div class="btns"><button type="button" class="btn big" data-gdy>${ico('check')}<span>Đồng ý, bật luôn</span></button><button type="button" class="btn line" data-gth>Để sau</button></div><p class="tip">Tắt lúc nào cũng được trong Cài đặt.</p>`:'<h3>Cần một khoá Gemini</h3><div class="pdb"></div>'}`; if(!co) pdGan($('.pdb',el),ve,'noi') };
    el.onclick=e=>{ if(e.target.closest('[data-gdy]')){ shut(); ls.set('gem-song',1); ls.set('gem-tai',1); thayG.bat(1); xong?xong():toast('Bara sẵn sàng nói chuyện rồi.') } else if(e.target.closest('[data-gth]')) shut() }; ve() });
}
// nút bật đặt ở bất cứ trang nào: gắn data-gembat, bật xong thì mở trang ghi trong đó
document.addEventListener('click',e=>{ const b=e.target.closest?.('[data-gembat]'); if(!b||b.onclick) return; const h=b.dataset.gembat; gemMo(()=>{ if(h&&location.hash!==h) location.hash=h }) });
const nutBat = (chu='Bật Bara miễn phí',h='',cls='btn')=>`<button type="button" class="${cls}" data-gembat="${esc(h)}">${ico('chat')}<span>${esc(chu)}</span></button>`;

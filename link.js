// Nối thẳng với Claude bằng khoá riêng của bạn, khi mở app ngoài claude.ai (trang trên GitHub Pages hoặc bản một file).
// Trên claude.ai thì không cần khoá: trang dùng luôn tài khoản Claude đang đăng nhập.
// Khoá chỉ nằm trong trình duyệt của máy này, không vào sổ học hay file sao lưu, và chỉ được gửi tới api.anthropic.com qua bộ thư viện chính thức của Anthropic.
const link = (()=>{
  const FILE='vendor/anthropic-sdk-1.21.0.min.js', LINES=['opus','sonnet','haiku','fable','mythos'];
  const oops=(code,msg='')=>Object.assign(Error(msg||code),{code});
  const get=()=>SOLO?ls.get('claude',null)||{}:{}, set=v=>{ ls.set('claude',v&&v.key?v:null); wire(); tell('cap') }, on=()=>{ const c=get(); return !!(c.key&&c.model) };
  let box=null, boxKey=''; const nofall=new Set();
  async function sdk(){
    if(!window.AnthropicSDK){ const t=$('#claudesdk')?.textContent, s=document.createElement('script'); if(t){ s.textContent=t; document.head.append(s) } else await new Promise((ok,no)=>{ s.src=FILE; s.onload=ok; s.onerror=()=>{ s.remove(); no(oops('offline')) }; document.head.append(s) }) }
    if(!window.AnthropicSDK) throw oops('sdk'); return window.AnthropicSDK;
  }
  async function api(key){ const A=await sdk(); if(!box||boxKey!==key){ box=new A({apiKey:key,dangerouslyAllowBrowser:true}); boxKey=key } return box } // người học tự dán khoá của mình trên máy của mình
  // đổi lỗi của thư viện sang mã lỗi chung với trang trên claude.ai
  function tidy(e){
    const A=window.AnthropicSDK; if(e?.code&&!e.status) return e; if(!A||!(e instanceof A.AnthropicError)) return e?.name==='AbortError'?e:oops('upstream_error',e?.message);
    if(e instanceof A.APIUserAbortError) return Object.assign(Error('aborted'),{name:'AbortError'});
    if(e instanceof A.APIConnectionError) return oops('offline'); if(e instanceof A.AuthenticationError) return oops('key_bad'); if(e instanceof A.PaymentRequiredError) return oops('key_money',e.message); if(e instanceof A.PermissionDeniedError) return oops('key_denied',e.message);
    if(e instanceof A.NotFoundError) return oops('model_gone'); if(e instanceof A.RateLimitError) return oops(e.errorCode==='enforced_spend_limit_reached'?'key_money':'rate_limited',e.message); if(e instanceof A.BadRequestError) return oops('key_400',e.error?.error?.message||e.message);
    return oops({authentication_error:'key_bad',billing_error:'key_money',permission_error:'key_denied',rate_limit_error:'rate_limited'}[e.type]||'upstream_error',e.message);
  }
  // danh sách Claude mà khoá này dùng được: mỗi dòng lấy bản mới nhất
  async function models(key){
    try{ const c=await api(key), best={}; for await(const m of c.models.list({limit:100})){ if(m.lifecycle&&m.lifecycle!=='active') continue; const l=m.line||LINES.find(x=>m.id.includes(x))||m.id; if(!best[l]||m.created_at>best[l].created_at) best[l]=m }
      return Object.entries(best).map(([l,m])=>({id:m.id,name:m.display_name||m.id,line:l,max:m.max_tokens||0,eff:!!m.capabilities?.effort?.low?.supported})).sort((a,b)=>(LINES.indexOf(a.line)+9)%9-(LINES.indexOf(b.line)+9)%9) }
    catch(e){ throw tidy(e) }
  }
  async function connect(key){ const L=await models(key); if(!L.length) throw oops('model_gone'); const was=get(); set({key,list:L,model:L.some(m=>m.id===was.model)?was.model:L[0].id}); return L }
  async function sample(input,o={},again=0){
    const c=get(), m=(c.list||[]).find(x=>x.id===c.model)||{}, back=m.line!=='haiku'&&!nofall.has(c.model); if(!on()) throw oops('key_bad'); let full='';
    try{ const box=await api(c.key), st=box.beta.messages.stream({model:c.model,max_tokens:Math.min(16000,m.max||16000),messages:typeof input==='string'?[{role:'user',content:input}]:input,...(m.eff?{output_config:{effort:o.effort||'low'}}:{}),
        ...(back?{betas:['server-side-fallback-2026-07-01'],fallbacks:'default'}:{})},{signal:o.signal}); // bị từ chối nhầm thì máy chủ tự hỏi lại bằng bản Claude khác (dòng Haiku không có mục này)
      st.on('text',d=>{ full+=d; try{ o.onText?.({text:full}) }catch{} }); const r=await st.finalMessage(); if(r.stop_reason==='refusal') throw oops('refused');
      const text=r.content.filter(b=>b.type==='text').map(b=>b.text).join(''); if(!text.trim()) throw oops('upstream_error'); return {text,truncated:r.stop_reason==='max_tokens'} }
    catch(e){ const x=tidy(e); if(x.code==='model_gone'&&!again){ await connect(c.key); return sample(input,o,1) } // bản Claude đang chọn đã ngừng: lấy lại danh sách rồi thử một lần
      if(x.code==='key_400'&&back&&/fallback/i.test(x.message)){ nofall.add(c.model); return sample(input,o,again) } throw x }
  }
  const pick=t=>{ const a=t.search(/[[{]/), b=Math.max(t.lastIndexOf('}'),t.lastIndexOf(']')); if(a<0||b<a) throw 0; return JSON.parse(t.slice(a,b+1)) };
  // hỏi để lấy JSON: trả lời hỏng khuôn thì nhờ gửi lại đúng một lần. hoi là cửa hỏi nào cũng được (Claude ở đây, Gemini ở mienphi.js)
  const quaJSON=hoi=>async(input,o={})=>{ const r=await hoi(input,{effort:'medium',...o}); try{ return pick(r.text) }catch{ const q=typeof input==='string'?[{role:'user',content:input}]:input, r2=await hoi([...q,{role:'assistant',content:r.text},{role:'user',content:'That was not valid JSON. Send the same answer again as valid JSON only.'}],{effort:'medium',...o}); try{ return pick(r2.text) }catch{ throw oops('invalid_json') } } };
  sample.json=quaJSON(sample);
  function wire(){ if(!SOLO) return; cap.sample=on()?sample:thayG.on()?thayG.sample:null; box=null } // khoá Claude trước, rồi tới Gemini miễn phí
  return {get,set,on,connect,models,wire,quaJSON,name(){ const c=get(); return (c.list||[]).find(m=>m.id===c.model)?.name||'' }};
})();
// tên người thầy đang trả lời: Claude khi máy nối Claude, còn lại là Bara
const tenThay = ()=>!SOLO||link.on()?'Claude':'Bara';

// Trò chuyện: trang chọn người, phòng trò chuyện nhìn chữ (#chat-<cảnh>), gọi điện không nhìn chữ (#goi-<cảnh>), ô nối với Claude bằng khoá riêng.
const aiState = ()=>!cap.ready?{t:'Đang tìm Claude…'}:aiOn()?{on:1,t:SOLO?`Đã nối với ${link.name()}`:'Dùng tài khoản Claude của bạn'}:{t:SOLO?'Chưa nối với Claude trên máy này':'Claude chưa được bật cho trang này'};
const talkWho = t=>t.who||SCENES.find(s=>s[1]===t.topic)?.[0]||'free';
// những lần trước bạn đã kể gì với người này, để Claude nhớ mà hỏi tiếp
const toldBefore = id=>docs('talks').filter(t=>t.kind==='goi'&&!t.sc&&talkWho(t)===id).sort((a,b)=>(b.up||0)-(a.up||0)).slice(0,2).map(t=>`On ${t.day} the learner told you: ${(t.log||[]).filter(x=>x.me).map(x=>`"${x.t}"`).join(' ').slice(0,500)}`).join('\n');
const talkLines = (log,name)=>`<ol class="qa">${log.filter(x=>x.t).map(x=>`<li class="${x.me?'me':''}"><b>${x.me?'Bạn':esc(name)}</b> <span lang="en">${esc(x.t)}</span>${x.b||x.fix?.b?`<br><small>Nên nói: <b lang="en">${esc(x.b||x.fix.b)}</b></small>`:''}</li>`).join('')}</ol>`;

// ---- ô nối với Claude, dùng ở trang Trò chuyện và trong Cài đặt ----
const keyBox = {msg:'',busy:false,show:false};
function keyHTML(){
  if(!SOLO) return `<p class="state ${aiOn()?'on':''}"><b>${esc(aiState().t)}.</b> ${aiOn()?'Không cần khoá. Mỗi câu trò chuyện và mỗi bài chữa tính vào lượt dùng của gói Claude bạn đang có.':'Tải lại trang, bấm Nói chuyện, rồi chọn Cho phép khi được hỏi.'}</p>`;
  const c=link.get(), on=link.on(), m=keyBox.msg?`<p class="note ${keyBox.good?'good':''}" role="status">${esc(keyBox.msg)}</p>`:'', keep='<p class="tip">Khoá chỉ lưu trong trình duyệt của máy này, không nằm trong file sao lưu, và chỉ được gửi thẳng tới Claude. Đừng gửi khoá cho ai.</p>';
  if(on) return `<p class="state on"><b>${esc(aiState().t)}.</b> Trò chuyện, chữa bài và hỏi thầy đều dùng Claude này.</p>${(c.list||[]).length>1?`<label>Bản Claude<select class="tx" data-clm>${c.list.map(x=>`<option value="${esc(x.id)}" ${x.id===c.model?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>`:''}${m}<div class="btns"><button type="button" class="btn line" data-act="clnew">${ico('redo')}<span>Kiểm tra lại</span></button><button type="button" class="btn line" data-act="cldel">Xoá khoá khỏi máy này</button></div><p class="tip">Mỗi lượt nói được tính tiền theo <a href="https://claude.com/pricing" target="_blank" rel="noopener">bảng giá Claude API</a>. Nên đặt mức chi tối đa mỗi tháng trong platform.claude.com.</p>${keep}`;
  return `<form data-clf><label>Khoá Claude API<span class="inb"><input id="clk" class="tx" type="${keyBox.show?'text':'password'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Dán khoá bắt đầu bằng sk-ant-"><button type="button" class="ib" data-act="cleye" aria-label="${keyBox.show?'Ẩn khoá':'Hiện khoá'}">${ico('eye')}</button></span></label>${m}<div class="btns"><button class="btn" ${keyBox.busy?'disabled':''}>${ico('key')}<span>${keyBox.busy?'Đang thử khoá…':'Nối với Claude'}</span></button></div></form>
    <details><summary>Lấy khoá ở đâu, có mất tiền không?</summary><ol class="tips"><li>Vào <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener">platform.claude.com</a>, đăng nhập, bấm tạo khoá mới (Create key) rồi chép lại.</li><li>Nạp một ít tiền trong mục Billing và đặt mức chi tối đa mỗi tháng.</li><li>Dán khoá vào ô trên, bấm Nối với Claude.</li></ol><p class="tip">Khoá API trả tiền theo lượng dùng và tính riêng với gói Claude hằng tháng, xem <a href="https://claude.com/pricing" target="_blank" rel="noopener">bảng giá</a>.</p></details>${keep}`;
}
// gắn vào trang đang mở: trả về các việc cho acts() và xử lý ô nhập
function keyActs(root,redraw){
  const test=async key=>{ keyBox.busy=true; keyBox.msg=''; redraw(); try{ await link.connect(key); keyBox.msg=`Nối được rồi, đang dùng ${link.name()}. Giờ bạn nói chuyện được.`; keyBox.good=true }catch(e){ keyBox.good=false; keyBox.msg=e?.code==='key_bad'?'Claude từ chối khoá này. Có thể chép thiếu, hoặc khoá đã bị xoá. Chép lại cả khoá rồi dán vào ô trên.':aiFail(e)||'Chưa nối được. Thử lại.'; const f=$('#clk',root); if(f) f.value=key } keyBox.busy=false; redraw(); const f=$('#clk',root); if(f&&!link.on()) f.value=key };
  root.addEventListener('submit',e=>{ if(!e.target.matches('[data-clf]')) return; e.preventDefault(); e.stopPropagation(); const k=$('#clk',root).value.trim(); if(!/^sk-ant-\S{20,}$/.test(k)){ keyBox.good=false; keyBox.msg='Khoá Claude API bắt đầu bằng sk-ant- và khá dài. Chép lại cả khoá rồi dán vào đây.'; redraw(); const f=$('#clk',root); if(f) f.value=k; return } test(k) });
  root.addEventListener('change',e=>{ if(!e.target.matches('[data-clm]')) return; link.set({...link.get(),model:e.target.value}); keyBox.msg=''; toast(`Từ giờ dùng ${link.name()}.`) });
  return {cleye:()=>{ keyBox.show=!keyBox.show; const f=$('#clk',root), v=f.value; f.type=keyBox.show?'text':'password'; f.value=v },clnew:()=>test(link.get().key),cldel:()=>{ link.set(null); keyBox.msg='Đã xoá khoá khỏi máy này.'; keyBox.good=true; redraw() }};
}

// ---- trang Trò chuyện ----
VIEWS['tro-chuyen']={open(root){
  const gate=()=>SOLO?`<section class="gate" id="gate"><div class="card"><h3>${ico('chat')}Nhanh nhất: không cần khoá</h3><p>Mở bản Mở miệng nằm trong tài khoản Claude của bạn. Ở đó trò chuyện được ngay, Claude nói bằng giọng tự nhiên.</p><p>Hoặc chép lời mở đầu này, sang Claude dán vào rồi trò chuyện. Ứng dụng Claude trên điện thoại có nút nói bằng giọng.</p><div class="btns"><button type="button" class="btn soft" data-act="copy">${ico('list')}<span>Chép lời mở đầu</span></button><a class="btn line" href="https://claude.ai/new" target="_blank" rel="noopener">${ico('out')}<span>Mở Claude</span></a></div></div>
      <div class="card"><h3>${ico('key')}Nối thẳng ở đây bằng khoá của bạn</h3>${keyHTML()}</div></section>`
    :`<section class="gate"><div class="card"><h3>${ico('key')}Bật Claude cho trang này</h3><p>Tải lại trang, bấm Nói chuyện, rồi chọn Cho phép khi được hỏi. Trong lúc chờ, bạn vẫn nói theo kịch bản được.</p></div></section>`;
  const draw=()=>{ const th=themeOf(TODAY), st=aiState(), on=!!st.on, L=docs('talks').filter(t=>t.kind==='goi').sort((a,b)=>(b.up||0)-(a.up||0)).slice(0,6);
    root.innerHTML=`<header class="vh1"><div class="wide"><h1>Trò chuyện</h1><p class="lead">Nói tiếng Anh với một người luôn chờ bạn nói hết câu. Sai cứ nói, câu đúng hiện ngay bên dưới.</p></div></header>
    <div class="wide sec"><section class="lead0">${face('free',{ring:1})}<div><h2>Nói chuyện với Claude</h2><p class="st0 ${on?'':'off'}">${esc(st.t)}</p></div><p>${on?'Nói hoặc gõ. Claude nghe, trả lời bằng giọng nói, kèm nghĩa tiếng Việt và cách sửa câu của bạn.':'Chưa nối thì bạn vẫn tập được 15 tình huống có giọng thu sẵn và câu mẫu.'}</p><div class="btns"><a class="btn big" href="#chat-free">${ico('chat')}<span>${on?'Nói chuyện ngay':'Tập theo kịch bản'}</span></a>${on?`<a class="btn big soft" href="#goi-free">${ico('phone')}<span>Gọi điện</span></a>`:SOLO?`<button type="button" class="btn big soft" data-act="gate">${ico('key')}<span>Nối với Claude</span></button>`:''}</div></section>
    ${!on&&cap.ready?gate():''}
    <section class="row1"><h2 class="sh">Chọn một tình huống</h2><p class="shs">Hai người đầu hợp với chủ đề tháng này: ${esc(th.vi.toLowerCase())}.</p><ul class="grid ppl2">${talkOrder(th.id).filter(x=>x!=='free').map(pplCard).join('')}</ul></section>
    ${L.length?`<section class="row1"><h2 class="sh">Những lần trước</h2><ul class="rows card">${L.map(t=>{ const w=talkWho(t), me=(t.log||[]).filter(x=>x.me); return `<li><button type="button" class="rowb" data-act="old" data-id="${esc(t.id)}"><span class="ic">${face(w)}</span><span class="tx1"><b>${esc(person(w).n)}: ${esc(scene(w).vi.toLowerCase())}</b><small>${dlong(t.day)}, ${me.length} lượt nói, ${t.w||0} từ</small></span>${ico('right')}</button></li>` }).join('')}</ul></section>`:''}
    <section class="row1"><h2 class="sh">Muốn hỏi bằng tiếng Việt?</h2><ul class="tiles"><li><a href="#hoi-thay">${ico('ask')}<span>Hỏi thầy: câu này nói thế nào, sai ở đâu</span></a></li><li><a href="#so-loi">${ico('redo')}<span>Sửa những lỗi bạn hay lặp lại</span></a></li></ul></section></div>`; faceNow(root) };
  acts(root,{gate:()=>{ $('#gate',root)?.scrollIntoView({behavior:still?'auto':'smooth',block:'start'}) },copy:()=>copyText(rolePrompt(scene('free'),1)),...keyActs(root,()=>draw()),
    old:b=>{ const t=doc('talks',b.dataset.id), w=talkWho(t||{}); if(t) sheet(`<h2>${esc(person(w).n)}</h2><p class="tip">${esc(scene(w).vi)}, ${dlong(t.day)}, ${mmss(t.sec||0)} phút</p>${t.praise?`<p class="praise">${esc(t.praise)}</p>`:''}${talkLines(t.log||[],person(w).n)}${t.better?`<h3>Nói lại cho hay hơn</h3><div class="better" lang="en">${esc(t.better)}</div>`:''}<div class="btns"><a class="btn" href="#chat-${w}">${ico('chat')}<span>Nói chuyện tiếp</span></a></div>`) }});
  draw(); return {redraw:()=>{ if(!keyBox.busy&&document.activeElement?.id!=='clk') draw() }};
}};

// ---- phòng trò chuyện ----
// Có Claude: trò chuyện thật, kèm nghĩa, câu sửa và gợi ý. Không có: đi theo kịch bản trong PLAYS, có giọng thu sẵn và câu mẫu.
function talkRoom(root,arg,byPhone){
  const s=scene(arg), id=s.id, p=person(id), play=PLAYS[id], pack='c-'+id, want=(cur.step?.min||0)*60, key='g-'+newId(), other=p.v[0]==='m'?'w1':'m1', q=x=>$(x,root); s.before=toldBefore(id);
  const sam=i=>play[i][2]?[{en:play[i][2],vi:play[i][3]}]:[], first=id==='free'?[...sam(0),...[STARTERS[themeOf(TODAY).id],...STARTERS.any].map(([en,vi])=>({en,vi}))]:sam(0);
  const log=[{t:s.open,vi:s.openvi,tips:first}]; let call=byPhone, phase=byPhone?'idle':'you', script=false, k=0, live=0, typing=earKind()==='type', tips=!!ls.get('chat-tips',1), allVi=!!ls.get('chat-vi',0), sec=0, tk=0, ses=null, ac=null, warn='', err=false, spk=0, dead=false, off=false, told=false, heard='', draft='', dirty=false;
  const last=()=>log.findLast(x=>!x.me), words=()=>sum(log.filter(x=>x.me).map(x=>/[à-ỹđ]/i.test(x.t)?0:wordsOf(x.t).length));
  const say1=()=>({idle:`${p.n} đang chờ bạn gọi`,talk:`${p.n} đang nói`,think:`${p.n} đang nghĩ`,you:typing?'Đến lượt bạn':'Đến lượt bạn. Bấm micro rồi nói',hear:'Đang nghe. Nói xong thì bấm lần nữa',over:'Hết kịch bản rồi'})[phase];
  const save=()=>{ if(!log.some(x=>x.me)) return; dirty=false; mut('talks',key,d=>{ Object.assign(d,{day:d.day||TODAY,kind:'goi',who:id,topic:s.vi,w:words(),sec:Math.round(sec),log:log.filter(x=>x.t).slice(-40).map(x=>({me:!!x.me,t:x.t,...(x.fix?{b:x.fix.b}:{})}))}); if(script) d.sc=1 }) };

  // từng lượt nói trong khung chữ
  const item=(x,i)=>x.me?`<div class="m u"><div class="bb" lang="en">${esc(x.t)}</div></div>${x.fix?`<div class="crt"><small>${script?'Câu mẫu để so':'Nói thế này tự nhiên hơn'}</small><b lang="en">${esc(x.fix.b)}</b>${x.fix.w?`<small>${esc(x.fix.w)}</small>`:''}<button type="button" class="lk" data-act="fixsay" data-i="${i}">${ico('play')}Nghe câu này</button></div>`:x.ok?`<p class="crt ok">${ico('check')} Câu này đúng rồi.</p>`:''}`
    :`<div class="m"><div class="bb">${x.t?`<span lang="en">${plainWords(x.t)}</span>`:'<span class="dots" role="img" aria-label="Đang nghĩ"><i></i><i></i><i></i></span>'}${(x.sv??allVi)&&(x.vi||x.wait)?`<p class="vi">${esc(x.vi||'Đang dịch…')}</p>`:''}</div>${x.t&&!x.run?`<div class="ac"><button type="button" data-act="hearit" data-i="${i}">${ico('play')}Nghe</button><button type="button" data-act="slowit" data-i="${i}">${ico('slow')}Chậm</button><button type="button" data-act="vi" data-i="${i}" aria-pressed="${!!(x.sv??allVi)}">${ico('vi')}Dịch</button></div>`:''}</div>`;
  const down=()=>{ const L=q('.log'); if(L) L.scrollTop=L.scrollHeight };
  const putLog=()=>{ const L=q('.log'); if(!L) return; L.innerHTML=`<p class="hintl">${script?'Đang nói theo kịch bản có sẵn: người kia chưa hiểu câu bạn vừa nói. Nối với Claude để được trả lời thật.':'Bấm vào từ nào cũng xem được cách đọc.'}</p>`+log.map((x,i)=>`<div class="it">${item(x,i)}</div>`).join(''); down() };
  const putOne=x=>{ const i=log.indexOf(x), n=$$('.log .it',root)[i]; if(!n) return putLog(); n.innerHTML=item(x,i); if(i>=log.length-2) down() };
  const mode=()=>phase==='idle'?'idle':phase==='over'?'over':typing?'type':'mic';
  const ctl=m=>m==='idle'?`<div class="btns mid1"><button type="button" class="btn big" data-act="start">${ico('phone')}<span>Gọi cho ${esc(p.n)}</span></button></div>`:m==='over'?`<div class="btns mid1"><button type="button" class="btn big" data-act="bye">${ico('check')}<span>Xong</span></button><button type="button" class="btn soft" data-act="again">${ico('redo')}<span>Nói lại từ đầu</span></button></div>`
    :m==='type'?`<form class="wr"><button type="button" class="ib" data-act="type" aria-label="Chuyển sang nói">${ico('mic')}</button><label class="vh" for="wr1">Câu của bạn</label><textarea id="wr1" rows="1" lang="en" autocomplete="off" enterkeyhint="send" placeholder="${script?'Nói to, rồi gõ câu của bạn':'Viết tiếng Anh, bí thì viết tiếng Việt'}"></textarea><button class="ib send" aria-label="Gửi">${ico('send')}</button></form>`
    :`<div class="say1"><button type="button" class="ib" data-act="type"></button><button type="button" class="bigm" data-act="mic"></button><button type="button" class="ib" data-act="tips" aria-label="Gợi ý câu trả lời">${ico('brain')}</button></div>`;
  function paint(){
    const T=q('.talk'); if(dead||!T) return; T.classList.toggle('call',call); const a=q('[data-act=mode]'); a.innerHTML=ico(call?'chat':'phone'); a.setAttribute('aria-label',call?'Hiện chữ':'Gọi điện, không nhìn chữ');
    q('.callf .st').textContent=say1(); q('.dock>.hintl').textContent=call?'':say1(); q('.nt').innerHTML=warn?`<div class="note" role="alert"><p>${esc(warn)}</p>${err?`<button type="button" class="btn soft sm" data-act="retry">${ico('redo')}<span>Thử lại</span></button>`:''}</div>`:'';
    const m=mode(), c=q('.ctl'); if(c.dataset.m!==m){ c.dataset.m=m; c.innerHTML=ctl(m); const t=$('textarea',c); if(t){ t.value=draft; grow(t) } }
    if(m==='mic'){ const on=phase==='hear', b=$('.bigm',c), l=$('[data-act=type]',c); b.classList.toggle('on',on); b.innerHTML=ico(on?'stop':'mic'); b.disabled=phase==='think'; b.setAttribute('aria-label',on?'Nói xong':'Bấm để nói'); l.innerHTML=ico(on?'x':'text'); l.setAttribute('aria-label',on?'Bỏ câu này':'Gõ chữ'); $('[data-act=tips]',c).setAttribute('aria-pressed',tips) }
    const h=q('.hear1'); h.hidden=phase!=='hear'; h.textContent=heard; const L=last()?.tips||[], g=q('.sug'), k1=(tips||typing)&&phase!=='idle'&&phase!=='over'?L.map(x=>x.en).join('|'):''; g.hidden=!k1; if(g.dataset.k!==k1){ g.dataset.k=k1; g.scrollLeft=0; g.innerHTML=k1?L.map((x,i)=>`<button type="button" data-act="tip" data-i="${i}"><span lang="en">${esc(x.en)}</span><small>${esc(x.vi)}</small></button>`).join(''):'' }
    down();
  }
  const grow=t=>{ t.style.height='auto'; t.style.height=Math.min(130,Math.max(52,t.scrollHeight+3))+'px' };
  const tick=()=>{ if(document.hidden||off) return; sec++; const e=q('#ths'); if(e) e.textContent=mmss(sec)+(want?` / ${mmss(want)}`:''); if(want&&!told&&sec>=want){ told=true; toast('Đủ giờ rồi. Nói nốt rồi bấm Xong để thầy chữa.') } };
  function open(){
    off=false; clock.sk='noi'; root.innerHTML=`<section class="talk"><header class="th0"><a class="back" href="${cur.step?'#hom-nay':'#tro-chuyen'}" aria-label="Quay lại">${ico('back')}</a><button type="button" class="who" data-act="who" data-live aria-label="Đổi giọng và tốc độ của ${esc(p.n)}">${face(id)}</button><div><h1>${esc(p.n)}</h1><small id="ths">${esc(p.r)}</small></div><button type="button" class="ib" data-act="mode"></button><button type="button" class="btn sm soft" data-act="bye">Xong</button></header>
      <div class="log" role="log" aria-label="Cuộc trò chuyện" tabindex="0"></div><div class="callf"><div data-live>${face(id)}</div><p class="st" aria-live="polite"></p><p class="sub">Tập nghe bằng tai. Bí quá thì bấm biểu tượng chữ ở góc trên để xem lời.</p></div>
      <div class="dock"><div class="nt"></div><div class="sug" hidden></div><p class="hear1" aria-live="polite" hidden></p><div class="ctl"></div><p class="hintl"></p></div></section>`; faceNow(root); putLog(); paint(); acts(root,map); if(!tk) tk=setInterval(tick,1000);
  }

  // nói và nghe
  async function speak(x,o={}){ const n=++spk, was=phase; phase='talk'; paint(); const ok=await say(x.t,{v:p.v,pid:id,pack,live:!script,rate:o.rate}); if(dead||off||n!==spk||phase!=='talk') return; phase=was==='over'||x.end?'over':'you'; paint(); if(ok&&call&&phase==='you'&&!o.old&&!isIOS&&earKind()!=='type'&&!typing) mic() }
  async function mic(){
    if(phase==='hear') return ses?.stop(); if(phase==='think'||phase==='idle') return; spk++; hush(); if(earKind()==='type'){ typing=true; phase='you'; paint(); return q('textarea')?.focus() }
    phase='hear'; warn=heard=''; err=false; const S=ses=hear({wait:15000,quiet:3200,max:60000,onText:t=>{ heard=t; const h=q('.hear1'); if(h) h.textContent=t; down() }}); paint(); const r=await S.done; if(dead||off||ses!==S) return; ses=null; if(r.code==='ok') return mine(r.text); phase='you'; if(r.code==='cancel') return paint(); if(r.code==='denied'||r.code==='lang') typing=true; warn=(EARMSG[r.code]||EARMSG.fail)(); paint();
  }
  function mine(t){ warn=''; err=false; heard=draft=''; const f=q('textarea'); if(f){ f.value=''; grow(f) } log.push({me:true,t}); dirty=true; if(!/[à-ỹđ]/i.test(t)) addWords(wordsOf(t).length); reply() }
  // Claude trả lời: chữ hiện dần, đủ câu tiếng Anh là đọc luôn, phần nghĩa và câu sửa tới sau vài giây
  async function reply(){
    phase='think'; warn=''; err=false; spk++; hush(); ac?.abort(); ac=null; for(const y of [...log]) if(y.run){ y.run=0; if(!y.t) log.splice(log.indexOf(y),1) } const x={t:'',run:1}, me=log.findLast(y=>y.me); log.push(x); putLog(); paint(); if(!await aiReady()) script=true; if(dead||off) return;
    if(!script){
      const A=ac=new AbortController(); let go=false; const talk=()=>{ if(!go&&x.t){ go=true; speak(x) } };
      try{
        const r=await cap.sample(roleTurns(s,log.slice(0,-1)),{cache:false,signal:A.signal,onText:({text})=>{ if(dead||off||A!==ac) return; const cut=text.indexOf('###'), en=(cut<0?text.replace(/[\s#]+$/,''):text.slice(0,cut)).trim(); if(en) x.t=en.replace(/[*_`]/g,''); putOne(x); if(cut>=0) talk() }});
        if(dead||off||A!==ac) return; const R=readReply(r.text); if(!R.t) throw {code:'upstream_error'}; live++; x.t=R.t; x.vi=R.vi; x.tips=R.tips; me.fix=R.fix&&clean(R.fix.b.replace(/ /g,''))!==clean(me.t.replace(/ /g,''))?R.fix:null; me.ok=!me.fix&&(R.ok||!!R.fix); x.run=0; save(); putOne(me); putOne(x); if(!go) talk(); else paint(); return;
      }catch(e){
        if(dead||off||A!==ac||e?.name==='AbortError') return; if(go){ x.run=0; putOne(x); save(); return paint() } log.splice(log.indexOf(x),1); const m=aiFail(e); if(aiOn()){ warn=m||'Chưa nghe được câu trả lời.'; err=true; phase='you'; putLog(); return paint() } script=true; log.push(x);
      }
    }
    // kịch bản: đưa câu mẫu của lượt vừa rồi để so, rồi nói câu kế tiếp
    await wait(500); if(dead||off) return; const m=play[k]; if(m?.[2]&&me&&!live) me.fix={b:m[2],w:m[3]}; k++; const n=play[k]; x.run=0; if(!n){ log.splice(log.indexOf(x),1); phase='over'; save(); putLog(); return paint() } Object.assign(x,{t:n[0],vi:n[1],tips:sam(k),end:!n[2]}); save(); putLog(); speak(x);
  }
  const quiet=()=>{ off=true; spk++; ac?.abort(); ac=null; ses=null; silence(); clearInterval(tk); tk=0 };
  // hết cuộc: thầy đọc lại cả cuộc rồi chữa vài lỗi đáng chữa nhất
  function bye(){
    quiet(); const x=log.at(-1); if(x&&!x.me&&x.run) log.pop(); const me=log.filter(y=>y.me), w=words(); if(!me.length) return location.hash=cur.step?'#hom-nay':'#tro-chuyen'; if(phase==='hear'||phase==='talk'||phase==='think') phase='you'; save();
    const el=frame(root,{title:`Xong cuộc trò chuyện với ${esc(p.n)}`,sk:'noi',lead:`${mmss(sec)} phút, ${me.length} lượt nói, ${w} từ.`,back:cur.step?null:['#tro-chuyen','Trò chuyện']}); el.innerHTML=`<div id="fx"></div><details><summary>Xem lại lời hai bên</summary>${talkLines(log,p.n)}</details><div class="btns"><button type="button" class="btn big" data-act="end">${ico('check')}<span>Xong</span></button>${phase==='over'?'':`<button type="button" class="btn soft" data-act="more">${ico('chat')}<span>Nói tiếp</span></button>`}</div>`;
    const fx=$('#fx',el), pr=reportPrompt(s,log), go=async()=>{ fx.innerHTML='<p class="wait">Thầy đang nghe lại cuộc trò chuyện…</p>'; if(!await aiReady()){ fx.innerHTML=selfCheck(pr); return } try{ const j=cleanFix(await askJSON(pr)); keepMist(j.fixes,'trò chuyện'); fx.innerHTML=fixHTML(j); wireFix(fx,j,'trò chuyện'); mut('talks',key,d=>{ d.better=j.better; d.praise=j.praise }) }catch(e){ const m=aiFail(e); if(!aiOn()) return go(); fx.innerHTML=`<p class="note">${esc(m)}</p><button type="button" class="btn soft" data-again>Thử lại</button>`; $('[data-again]',fx).onclick=go } };
    if(w>=6) go(); else fx.innerHTML='<p class="tip">Cuộc này còn ngắn. Lần tới nói thêm vài câu, thầy sẽ có nhiều thứ để chữa hơn.</p>';
    acts(root,{end:()=>finish(el,{title:'Nói chuyện xong',line:esc(`${me.length} lượt nói, ${w} từ, ${mmss(sec)} phút trò chuyện bằng tiếng Anh.`)}),more:()=>{ silence(); if(phase==='idle') phase='you'; open() }});
  }
  // đổi giọng, tốc độ, luôn hiện nghĩa
  function whoSheet(){
    const acc=conf('accent'), mine=ls.get('pv',{})[id]||'', cl=cap.tts&&!ttsOff, V=[...(cl?[['',id==='free'?'Giọng bạn đang dùng trong Claude':'Tự chọn'],...CLAUDEV.map((v,i)=>['c:'+v,`Giọng Claude ${i+1}`])]:[['','Tự chọn']]),...(azVoice()?[...AZV[acc].w,...AZV[acc].m].map(v=>['a:'+v,`${v.slice(6).replace('Neural','')} (Azure)`]):[]),...(cl?[]:goodVoices(acc).slice(0,6).map(v=>['b:'+v.voiceURI,v.name.replace(/Microsoft |Google /,'').slice(0,34)]))];
    sheet(`<div class="wsheet"><div class="wm" data-live>${face(id)}</div><h2>${esc(p.n)}</h2><p class="tip">${esc(p.r)}. ${esc(s.vi)}.</p>${script?'<p class="tip">Kịch bản dùng giọng thu sẵn. Khi nói chuyện với Claude, bạn chọn được giọng ở đây.</p>':`<h3>Giọng của ${esc(p.n)}</h3><div class="seg" role="group" aria-label="Giọng">${V.map(([v,t])=>`<button type="button" data-v="${esc(v)}" aria-pressed="${v===mine}">${esc(t)}</button>`).join('')}</div>`}<h3>Tốc độ nói</h3><div class="seg" role="group" aria-label="Tốc độ">${[[.8,'Chậm'],[.9,'Hơi chậm'],[1,'Bình thường']].map(([v,t])=>`<button type="button" data-r="${v}" aria-pressed="${conf('rate')===v}">${t}</button>`).join('')}</div><label class="ck"><input type="checkbox" ${allVi?'checked':''}> <span>Luôn hiện nghĩa tiếng Việt</span></label></div>`,d=>{ faceNow(d); d.onclose=()=>{ silence(); d.onclose=null };
      $('.wsheet',d).onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const on=x=>$$(x,d).forEach(y=>y.setAttribute('aria-pressed',y===b)); if(b.dataset.v!==undefined){ const m=ls.get('pv',{}); b.dataset.v?m[id]=b.dataset.v:delete m[id]; ls.set('pv',m); on('[data-v]') } else if(b.dataset.r){ setConf('rate',+b.dataset.r); on('[data-r]') } else return; say(TRYLINE,{v:p.v,pid:id,live:!script}) };
      $('input',d).onchange=e=>{ allVi=e.target.checked; ls.set('chat-vi',allVi?1:null); log.forEach(x=>delete x.sv); putLog() } });
  }
  const at=b=>log[b.dataset.i], map={
    mode:()=>{ call=!call; paint() },who:()=>{ if(phase==='hear') ses?.cancel(); spk++; hush(); if(phase==='talk') phase='you'; paint(); whoSheet() },bye,mic:()=>mic(),start:()=>{ phase='you'; speak(log[0]) },
    type:()=>{ if(phase==='hear') return ses?.cancel(); typing=!typing; warn=''; if(typing) spk++,hush(),phase==='talk'&&(phase='you'); paint(); if(typing) q('textarea')?.focus(); else if(earKind()==='type'){ typing=true; warn=EARMSG.denied(); paint() } },
    tips:()=>{ tips=!tips; ls.set('chat-tips',tips?null:0); paint(); if(tips&&!(last()?.tips||[]).length) toast('Lượt này chưa có gợi ý.') },
    tip:b=>{ const t=(last()?.tips||[])[b.dataset.i]; if(!t) return; if(typing){ const f=q('textarea'); draft=f.value=t.en; grow(f) } spk++; if(phase==='talk') phase='you'; if(phase==='hear') ses?.cancel(); say(t.en,{v:other,live:!script,pack}).then(()=>!dead&&!off&&paint()); paint() },
    hearit:b=>{ if(phase==='think') return; if(talking){ spk++; hush(); if(phase==='talk') phase='you'; return paint() } speak(at(b),{old:1}) },slowit:b=>{ if(phase!=='think') speak(at(b),{rate:.72,old:1}) },fixsay:b=>{ if(talking) return hush(); spk++; if(phase==='talk') phase='you'; say(at(b).fix.b,{v:other,live:!script,pack}) },
    vi:async b=>{ const x=at(b), on=!(x.sv??allVi); x.sv=on; if(on&&!x.vi&&aiOn()){ x.wait=1; putOne(x); try{ const r=await ask(`Translate this into natural Vietnamese with full diacritics. Reply with the translation only.\n\n${x.t}`); x.vi=str(r.text,900).trim() }catch(e){ x.vi=aiFail(e)||'Chưa dịch được.' } x.wait=0 } if(!dead&&!off) putOne(x) },
    retry:()=>{ if(log.at(-1)?.me) reply() },again:()=>{ log.length=1; k=0; phase='you'; putLog(); speak(log[0]) }};

  // bàn phím iPhone che nửa màn hình: khung trò chuyện co theo phần còn nhìn thấy
  const VV=window.visualViewport, fit=()=>{ const r=document.documentElement; r.style.setProperty('--vvh',Math.round(VV.height)+'px'); if(scrollY&&!off) scrollTo(0,0); down() }; VV?.addEventListener('resize',fit); VV?.addEventListener('scroll',fit); if(VV) fit();
  root.addEventListener('click',e=>{ const w=e.target.closest('.log [data-pw]'); if(w){ if(phase==='hear') return; spk++; hush(); if(phase==='talk'){ phase='you'; paint() } wordSheet(w.dataset.pw) } });
  root.addEventListener('submit',e=>{ if(!e.target.matches('.wr')) return; e.preventDefault(); const t=$('textarea',e.target).value.trim(); if(t&&phase!=='think') mine(t) });
  root.addEventListener('input',e=>{ if(e.target.id==='wr1'){ draft=e.target.value; grow(e.target) } });
  root.addEventListener('keydown',e=>{ if(e.target.id==='wr1'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){ e.preventDefault(); e.target.form.requestSubmit() } });
  open(); aiReady().then(on=>{ if(dead||on||script||log.length>1) return; script=true; log[0].tips=sam(0); putLog(); paint() });
  if(!byPhone&&(navigator.userActivation?navigator.userActivation.hasBeenActive:true)) speak(log[0]); // chưa bấm gì trên trang thì trình duyệt chưa cho phát tiếng
  return ()=>{ dead=true; if(dirty) save(); quiet(); VV?.removeEventListener('resize',fit); VV?.removeEventListener('scroll',fit); document.documentElement.style.removeProperty('--vvh') };
}
ROOMS.chat={open:(root,arg)=>talkRoom(root,arg,false)};
ROOMS.goi={open:(root,arg)=>talkRoom(root,arg,true)};

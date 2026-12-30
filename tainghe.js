// Tai nghe bằng Google Gemini: bạn nói tới đâu, chữ hiện ra tới đó (Gemini Live Transcribe, nối qua WebSocket).
// Vì sao cần: nhiều iPhone đời iOS 26 và 27 có lỗi, bộ nhận giọng có sẵn chỉ nghe được lần đầu. Những lần sau micro vẫn sáng mà không ra chữ nào, cũng không báo lỗi (lỗi WebKit số 321436).
// Đường dây hỏng hay hết lượt thì gửi cả đoạn vừa thu cho Gemini chép lại sau khi nói xong, nên câu bạn vừa nói không bị mất.
// Dùng chung khoá với phần phụ đề. Chỉ chạy khi bạn đã đồng ý, micro chỉ mở lúc bạn bấm, nói xong là tắt.
const taiGem = (()=>{
  const PHUT={gem_het:60,model_gone:360,key_bad:10,key_denied:60,gem_vung:60}, nghiToi=k=>(ls.get(k,null)?.den||0)>Date.now(), nghi=(k,phut)=>{ if(phut) ls.set(k,{den:Date.now()+phut*6e4}) }; // gt-day: đường dây trực tiếp, gt-ghi: cách gửi đoạn thu. Hỏng cả hai thì quay về cách cũ của máy
  const hop=()=>SOLO&&hasTape&&goiThat.may()&&(isIOS||!SR), co=()=>SOLO&&hasTape&&goiThat.may()&&gem.on(), duoc=()=>co()&&ls.get('gem-tai',null)===1&&!(nghiToi('gt-day')&&nghiToi('gt-ghi'));
  const hoi=()=>hop()&&gem.on()&&ls.get('gem-tai',null)===null&&conf('ear')==='auto'; // chưa hỏi ý bạn lần nào

  // ---- đường dây: giữ thêm một phút sau mỗi câu, câu sau khỏi nối lại ----
  let day=null; const cat=me=>{ clearTimeout(me.hen); me.d?.thoi(); me.d=null; if(day===me) day=null }, giu=me=>{ clearTimeout(me.hen); me.hen=setTimeout(()=>cat(me),60000) };
  function noiDay(lang){
    if(day&&day.lang===lang&&!day.sap){ clearTimeout(day.hen); return day.cho } if(day) cat(day); const me=day={lang,d:null,sap:false,mau:0}; // mau: đã gửi bao nhiêu mẫu tiếng trên dây này
    // Bấm nói rồi bấm dừng là một lượt: app tự báo đầu và cuối, để Google không cắt câu ở chỗ bạn ngừng nghĩ. Mức 1: bỏ mục chọn tiếng, mức 2: để Google tự đoán lúc nào nói xong
    return me.cho=(async()=>{ try{ me.d=await goiThat.goi({ds:await gem.tai(),dat:(m,muc)=>({model:'models/'+m,inputAudioTranscription:muc<1?{languageCodes:[lang]}:{},...(muc<2?{realtimeInputConfig:{automaticActivityDetection:{disabled:true}}}:{})}),tin:j=>{ if(j.goAway) me.sap=true; me.tin?.(j) },dong:e=>{ me.d=null; if(day===me) day=null; me.dut?.(e) }}); return me }
      catch(e){ if(day===me) day=null; nghi('gt-day',PHUT[e.code]); throw e } })();
  }
  // ---- cách thứ hai: gửi cả đoạn vừa thu ----
  const LOIDAN=lang=>`Write down exactly what the speaker says in this recording, word for word. The speaker is a Vietnamese person ${/^vi/.test(lang)?'speaking Vietnamese. Write it in Vietnamese with full diacritics.':'who is learning English and is speaking English.'} Write what you really hear: keep wrong words, wrong grammar, missing words and repeated words. Never correct, complete or translate anything. Answer with the words only. If nobody speaks, answer with exactly: (none)`;
  async function chep(b,lang){ const data=goiThat.b64(new Uint8Array(await b.arrayBuffer())), r=await thayG.hoi([{role:'user',parts:[{inlineData:{mimeType:'audio/wav',data}},{text:LOIDAN(lang)}]}],{tai:1}), t=r.text.replace(/\s+/g,' ').trim().replace(/^["“](.*)["”]$/,'$1'); return /^\(?(none|silence|no speech)\)?\.?$/i.test(t)?'':t }
  const loiVi=e=>({gem_het:`Google hết lượt nghe miễn phí rồi, ${gioLai()} lại có. Trong lúc chờ, bạn nói to rồi gõ lại câu của mình nhé.`,gem_cho:'Google đang nhận nhiều yêu cầu quá. Đợi khoảng một phút rồi nói lại.',gem_ban:'Máy chủ của Google đang bận. Lát nữa nói lại nhé.',key_bad:'Google không nhận khoá Gemini nữa. Vào Cài đặt, mục Phụ đề, dán lại khoá.',gem_vung:'Google chưa mở Gemini ở nơi bạn đang nối mạng. Nếu đang bật VPN thì tắt đi rồi nói lại.'})[e?.code]||'Google chưa nghe được câu này. Bấm micro nói lại lần nữa nhé.';

  // Nghe một lượt. Phải gọi ngay trong cú bấm thì iPhone mới cho mở micro.
  // o: lang, max, onLevel, mo() micro đã mở, noi(lúc) bắt đầu có tiếng nói, chu(chữ tới lúc này), het({t, blob, ma, vi, cuoi})
  function nghe(o){
    let xong=false, dung=false, me=null, dangNoi=false, loi=null, moi=false, sach=false, hang=[], hangN=0, chu='', doan='', tam='', hen=0, dungLuc=0; // đường dây
    let moLuc=0, noiLuc=0, cuoi=0, nen=.004, kN=0, coN=0; const T=[]; // tiếng thu được
    const them=(a,b)=>(a.trim()+' '+b.trim()).trim(), ca=()=>them(chu,doan.length>=tam.length*.8?doan:tam), R=record({auto:false,max:o.max||90000,onLevel:o.onLevel,onGo:()=>{ moLuc=performance.now(); o.mo?.() },onPcm:mau});
    function mau(p,to){ if(xong||dung) return; const n=performance.now(); T.push(p); if(me||dangNoi){ hang.push(p); hangN+=p.length; gui() }
      nen=to<nen?to*.25+nen*.75:Math.min(nen*1.004,.05); if(to>Math.max(.012,nen*3.2)){ cuoi=n; coN++; if(++kN>=3&&!noiLuc){ noiLuc=n-150; o.noi?.(noiLuc) } } else kN=Math.max(0,kN-.5) }
    function gui(het){ if(!me?.d) return; if(!moi){ moi=true; if(me.d.muc<2) me.d.gui({realtimeInput:{activityStart:{}}}) } if(hangN<(het?1:1600)) return;
      const a=new Int16Array(hangN); let k=0; for(const x of hang){ a.set(x,k); k+=x.length } hang=[]; hangN=0; me.mau+=a.length; for(let i=0;i<a.length;i+=3200) me.d.gui({realtimeInput:{audio:{data:goiThat.b64(new Uint8Array(a.buffer,i*2,Math.min(3200,a.length-i)*2)),mimeType:'audio/pcm;rate=16000'}}}) }
    // Google trả chữ tạm (được sửa dần) rồi chữ chốt của từng đoạn. Chữ chốt tới từng mẩu, nên khi chưa đủ thì vẫn hiện chữ tạm
    function tin(j){ if(xong) return; const c=j.serverContent||{}, a=c.interimInputTranscription?.text, it=c.inputTranscription||j.inputTranscription, b=it?.text, hetDoan=it?.finished||c.generationComplete||c.turnComplete, v=j.voiceActivity, nghiRoi=/IDLE|REQUIRES_ACTION/.test(c.interactionStatus||'')||!!c.turnComplete&&!c.interactionStatus;
      if(a){ if(doan&&!clean(a).startsWith(clean(doan).slice(0,16))){ chu=them(chu,doan); doan='' } tam=a } if(b) doan+=b; if(hetDoan){ chu=them(chu,doan||tam); doan=tam='' } if(a||b||hetDoan) o.chu?.(ca());
      if(!dung) return; if(hetDoan||nghiRoi) sach=true; if(!ca()){ if(nghiRoi) doiCuoi(600); return } const hetTieng=v?.type==='ACTIVITY_END'&&(parseFloat(v.audioOffset)||0)*16000>=(me?.mau||0)-8000&&!doan&&!tam;
      if(nghiRoi||hetTieng) doiCuoi(0); else if(hetDoan) doiCuoi(450); else if(b) doiCuoi(900); else if(a) doiCuoi(1500) }
    // nói xong: đợi mấy chữ cuối. Mạng còn đang gửi dở thì đợi thêm, không có chữ nào thì gửi cả đoạn thu
    function doiCuoi(ms){ clearTimeout(hen); hen=setTimeout(()=>{ if(xong) return; if(me?.d?.dem()>0&&performance.now()-dungLuc<9000) return doiCuoi(600); ca()?ket():doanThu() },ms) }
    const chot=()=>{ gui(true); me.d.gui({realtimeInput:me.d.muc<2?{activityEnd:{}}:{audioStreamEnd:true}}); doiCuoi(2800) }, gio=()=>{ clearTimeout(hen); document.removeEventListener('visibilitychange',an) };
    async function ket(x={}){ const r=await R.done; if(xong) return; xong=true; gio(); if(me){ me.tin=me.dut=null; if(me.d) moi&&!sach?cat(me):giu(me) } o.het({t:ca(),blob:r.blob||null,cuoi,...x}) } // lượt này chưa khép hẳn thì bỏ dây, để chữ tới muộn không lẫn sang câu sau
    async function doanThu(){ clearTimeout(hen); const r=await R.done, cu=me; if(xong) return; let f=null; try{ f=T.length?T.map(p=>Float32Array.from(p,v=>v/32768)):r.blob?[await nhip.pcm(r.blob)]:null }catch{} if(xong) return; if(!f||T.length&&coN<5) return ket();
      if(nghiToi('gt-ghi')) return ket({ma:loi?.code==='offline'?'network':'fail',vi:loiVi(loi)});
      try{ const t=await chep(nhip.wav(f,16000),o.lang); if(xong) return; if(t&&cu?.d){ const {ban,muc}=cu.d; muc<2?gem.nho(ban,{smuc:muc+1}):nghi('gt-day',360); sach=false } chu=t; doan=tam=''; ket() } // đường dây chạy mà không ra chữ: lần sau gọi theo cách đơn giản hơn
      catch(e){ if(xong) return; nghi('gt-ghi',PHUT[e.code]); if(e.code==='key_bad'||e.code==='gem_vung') nghi('gt-day',PHUT[e.code]); ket({ma:e.code==='offline'?'network':'fail',vi:loiVi(e)}) } }
    const S={ get mo(){ return moLuc }, get cuoi(){ return cuoi }, get mu(){ return !!moLuc&&!T.length&&performance.now()-moLuc>1500 }, // mu: micro mở mà không lấy được từng mẩu tiếng, đành đợi bạn bấm dừng
      xong(){ if(xong||dung) return; dung=true; dungLuc=performance.now(); R.stop(); if(!moLuc) ket(); else if(me?.d) chot(); else if(dangNoi) hen=setTimeout(doanThu,4000); else doanThu() },
      thoi(){ if(xong) return; xong=true; gio(); R.cancel(); if(me){ me.tin=me.dut=null; if(me.d) moi?cat(me):giu(me) } } };
    const an=()=>{ if(document.hidden) S.xong() }; document.addEventListener('visibilitychange',an);
    R.done.then(r=>{ if(xong||dung) return; r.code==='ok'?S.xong():ket({ma:r.code}) });
    if(!nghiToi('gt-day')){ dangNoi=true; noiDay(o.lang).then(m=>{ dangNoi=false; if(xong) return m.tin||giu(m); clearTimeout(m.hen); me=m; m.tin=tin; m.dut=e=>{ loi=e; me=null; if(dung&&!xong){ clearTimeout(hen); ca()?ket():doanThu() } }; if(dung){ clearTimeout(hen); chot() } else gui() },e=>{ dangNoi=false; loi=e; if(dung&&!xong){ clearTimeout(hen); doanThu() } }) }
    return S;
  }

  // ---- xin phép: tiếng nói thật được gửi đi, nên hỏi riêng một lần ----
  // xong(1) đồng ý, xong(0) không đồng ý, xong(null) đóng tờ giấy mà chưa chọn
  function xin(xongX){
    hush(); let da=false; const tra=v=>{ if(da) return; da=true; if(v!==null) ls.set('gem-tai',v); shut(); if(v!==null) tell('cap'); xongX?.(v) };
    sheet('<div class="wsheet gmo"></div>',d=>{ const el=$('.gmo',d), ve=()=>{ const c=gem.on(); el.innerHTML=`<div class="gmh">${face('free')}<h2>Cho Bara nghe giọng của bạn</h2></div><p>${isIOS?'Nhiều iPhone đời mới có lỗi: app nghe được bạn lần đầu, những lần sau thì không ra chữ nào. Nhờ Google Gemini nghe giúp thì lần nào cũng được, bạn nói tới đâu chữ hiện tới đó.':'Trình duyệt này không tự nghe được giọng nói. Nhờ Google Gemini nghe giúp thì bạn nói tới đâu chữ hiện tới đó.'} Không mất tiền.</p>
      <ul class="tips"><li>Lúc bạn bấm micro để làm bài, <b>tiếng nói của bạn được gửi cho Google</b>. Nói xong là micro tắt.</li><li>Bản miễn phí cho phép Google nghe và dùng lại nội dung đó, nên <b>đừng kể chuyện riêng tư</b>.</li></ul>
      ${c?`<div class="btns"><button type="button" class="btn big" data-tdy>${ico('mic')}<span>Đồng ý, bật luôn</span></button><button type="button" class="btn line" data-tko>Không gửi, dùng cách cũ</button></div><p class="tip">Đổi lại lúc nào cũng được trong Cài đặt, mục Micro.</p>`:'<h3>Cần một khoá Gemini</h3><div class="pdb"></div>'}`; if(!c) pdGan($('.pdb',el),ve,'noi') };
      ve(); el.onclick=e=>{ if(e.target.closest('[data-tdy]')) tra(1); else if(e.target.closest('[data-tko]')) tra(0) }; d.onclose=()=>{ d.onclose=null; tra(null) } });
  }
  // bấm micro mà chưa từng xin phép: hỏi trước, đồng ý rồi mới mở micro. Phòng học không cần biết chuyện này
  function hoiNghe(o){
    let fin, that=null, xong=false; const trong=$('#sheet').open, S={kind:'gem',on:true,done:new Promise(r=>fin=r)}, ra=r=>{ if(xong) return; xong=true; S.on=false; if(ear.cur===S) ear.cur=null; fin(r); tell('ear') }, bo=code=>ra({text:'',code,first:0,ms:0,kind:'gem',blob:null});
    S.stop=()=>that?.stop(); S.cancel=()=>{ if(that) return that.cancel(); bo('cancel'); shut() }; ear.cur?.cancel(); ear.cur=S; tell('ear');
    xin(v=>{ if(xong) return; if(trong){ bo('cancel'); if(v!==null) toast('Xong rồi. Mở lại rồi bấm micro nhé.'); return } if(v===null) return bo('dismissed'); if(ear.cur===S) ear.cur=null; if(earKind()==='type') return bo('denied'); that=hear(o); that.done.then(ra) }); return S;
  }
  return {hop,co,duoc,hoi,nghe,xin,hoiNghe};
})();

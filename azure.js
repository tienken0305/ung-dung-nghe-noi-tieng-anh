// Chấm từng âm bằng Microsoft Azure Speech. Chạy ở bản riêng một file và ở trang trên GitHub Pages; trang trên claude.ai không được gọi máy chủ khác.
// Khoá chỉ nằm trong trình duyệt của máy này: không vào sổ học, không vào file sao lưu.
const azure = { get:()=>SOLO?ls.get('azure',null):null, set:v=>ls.set('azure',v), on(){ const a=this.get(); return !!(a&&a.key&&a.region&&!a.off&&hasTape) } };
// Bộ chấm của Microsoft (Speech SDK 1.53.0): nằm sẵn trong bản một file, còn trang trên GitHub Pages thì tải từ thư mục vendor/. Chỉ chạy khi cần.
async function azSDK(){
  if(!window.SpeechSDK){ const t=$('#azsdk')?.textContent, s=document.createElement('script'); if(t){ s.textContent=t; document.head.append(s) } else await new Promise((ok,no)=>{ s.src='vendor/speechsdk-1.53.0.min.js'; s.onload=ok; s.onerror=()=>{ s.remove(); no(Error('Chưa tải được bộ chấm của Microsoft. Kiểm tra mạng rồi thử lại.')) }; document.head.append(s) }) }
  if(!window.SpeechSDK) throw Error('Bộ chấm của Microsoft không chạy được trên trình duyệt này. Hãy dùng Chrome hoặc Safari mới.'); return window.SpeechSDK;
}
async function pcm16(blob){
  const AC=window.AudioContext||window.webkitAudioContext, c=new AC(); let b; try{ b=await c.decodeAudioData(await blob.arrayBuffer()) }catch{ throw Error('Không đọc được bản ghi âm. Ghi lại lần nữa.') } finally { c.close?.() }
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext, o=new O(1,Math.max(1,Math.ceil(b.duration*16000)),16000), s=o.createBufferSource(); s.buffer=b; s.connect(o.destination); s.start();
  const f=(await o.startRendering()).getChannelData(0), out=new Int16Array(f.length); for(let i=0;i<f.length;i++) out[i]=Math.max(-1,Math.min(1,f[i]))*32767; return out.buffer;
}
const azErr = m=>/401|Authentication|Unauthorized|invalid subscription/i.test(m)?'Azure từ chối khoá này. Kiểm tra lại API Key và Region: hai thứ phải cùng một tài nguyên Speech.':/403|quota|429|Too many/i.test(m)?'Azure báo đã hết lượt miễn phí hoặc gọi quá nhanh. Đợi một lát, hoặc xem lại gói trong Azure.':/1006|1002|connect|network|WebSocket/i.test(m)?'Không nối được tới Azure. Kiểm tra mạng và ô Region (ví dụ southeastasia).':'Azure chưa chấm được: '+m;
async function azureRun(pcm,ref){
  const a=azure.get(), K=await azSDK(), lang=a.lang||'en-US', cfg=K.SpeechConfig.fromSubscription(a.key.trim(),a.region.trim().toLowerCase().replace(/[\s_-]+/g,'')); cfg.speechRecognitionLanguage=lang;
  try{ cfg.setProperty(K.PropertyId.Speech_SegmentationSilenceTimeoutMs,'2500') }catch{}
  const ps=K.AudioInputStream.createPushStream(K.AudioStreamFormat.getWaveFormatPCM(16000,16,1)); ps.write(pcm); ps.close();
  const rec=new K.SpeechRecognizer(cfg,K.AudioConfig.fromStreamInput(ps));
  if(ref){ const pa=new K.PronunciationAssessmentConfig(ref,K.PronunciationAssessmentGradingSystem.HundredMark,K.PronunciationAssessmentGranularity.Phoneme,true); pa.phonemeAlphabet='IPA'; pa.nbestPhonemeCount=3; if(lang==='en-US') pa.enableProsodyAssessment=true; pa.applyTo(rec) }
  return new Promise((ok,no)=>{ const t=setTimeout(()=>{ try{ rec.close() }catch{} no(Error('Azure trả lời quá lâu. Thử lại.')) },30000), stop=()=>{ clearTimeout(t); try{ rec.close() }catch{} };
    rec.recognizeOnceAsync(r=>{ stop(); if(r.reason===K.ResultReason.Canceled){ const d=K.CancellationDetails.fromResult(r); return d.reason===K.CancellationReason.EndOfStream&&!d.errorDetails?ok(null):no(Error(azErr(d.errorDetails||'bị ngắt'))) } if(r.reason===K.ResultReason.NoMatch) return ok(null); try{ ok(JSON.parse(r.properties.getProperty(K.PropertyId.SpeechServiceResponse_JsonResult))) }catch{ no(Error('Azure trả về kết quả lạ. Thử lại.')) } },e=>{ stop(); no(Error(azErr(String(e)))) }) });
}
// đọc một câu bằng giọng tự nhiên của Azure, dùng cho lời Claude trả lời khi không có bản thu sẵn
async function azureVoice(text,name,rate=1){
  const a=azure.get(), K=await azSDK(), cfg=K.SpeechConfig.fromSubscription(a.key.trim(),a.region.trim().toLowerCase().replace(/[\s_-]+/g,'')); cfg.speechSynthesisOutputFormat=K.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3;
  const syn=new K.SpeechSynthesizer(cfg,null), xml=`<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${name.slice(0,5)}"><voice name="${name}"><prosody rate="${Math.round((rate*.92-1)*100)}%">${esc(text)}</prosody></voice></speak>`;
  return new Promise((ok,no)=>{ const t=setTimeout(()=>{ try{ syn.close() }catch{} no(Error('chậm')) },12000), stop=()=>{ clearTimeout(t); try{ syn.close() }catch{} }; syn.speakSsmlAsync(xml,r=>{ stop(); r.reason===K.ResultReason.SynthesizingAudioCompleted&&r.audioData?.byteLength?ok(URL.createObjectURL(new Blob([r.audioData],{type:'audio/mpeg'}))):no(Error(r.errorDetails||'')) },e=>{ stop(); no(Error(String(e))) }) });
}
const azureCheck = ()=>azureRun(new Int16Array(16000).buffer,'Hello.');
// Azure có hai kiểu trả điểm (lồng trong PronunciationAssessment hoặc nằm thẳng), đọc được cả hai
const azg = (o,k)=>o?.PronunciationAssessment?.[k]??o?.[k];
function azureRead(j,ref){
  const nb=j.NBest?.[0]||{}, r=x=>x===undefined||x===null?null:Math.round(x);
  const all=(nb.Words||[]).map(w=>({w:w.Word,score:r(azg(w,'AccuracyScore')),err:azg(w,'ErrorType')||'None',syl:(w.Syllables||[]).map(s=>({t:s.Grapheme||'',p:s.Syllable||'',score:r(azg(s,'AccuracyScore'))})),ph:(w.Phonemes||[]).map(p=>({p:p.Phoneme||'',score:r(azg(p,'AccuracyScore')),alt:(azg(p,'NBestPhonemes')||[])[0]?.Phoneme||''})),fb:azg(w,'Feedback')?.Prosody}));
  const said=all.filter(w=>w.err!=='Insertion'), R=wordsOf(ref); let k=0;
  const words=R.map(w=>{ let i=k; while(i<said.length&&i<k+3&&clean(said[i].w)!==clean(w)) i++; if(i>=said.length||i>=k+3) i=said.length===R.length?k:-1; if(i<0) return {w,st:'miss',h:''}; k=i+1; const a=said[i]; return {w,az:a,h:'',st:a.err==='Omission'?'miss':a.err==='Mispronunciation'||a.score<60?'bad':a.score<80?'near':'ok'} });
  const n=words.length, ok=words.filter(x=>x.st==='ok').length, P={acc:r(azg(nb,'AccuracyScore')),flu:r(azg(nb,'FluencyScore')),full:r(azg(nb,'CompletenessScore')),pro:r(azg(nb,'ProsodyScore')),all:r(azg(nb,'PronScore'))};
  return {score:P.all??P.acc??Math.round(ok/n*100),P,words,extra:all.filter(w=>w.err==='Insertion').map(w=>w.w),res:{words:words.map(({w,st,h})=>({w,st,h})),extra:[],ok,n,pct:Math.round(ok/n*100),said:said.length}};
}
async function azureScore(blob,ref){ const j=await azureRun(await pcm16(blob),ref); if(!j||!(j.NBest?.[0]?.Words||[]).length) throw Error('Azure chưa nghe thấy câu nào. Nói to và gần micro hơn.'); const a=azureRead(j,ref); noteAz(a); return a }
function noteAz(a){ const ids=[]; for(const w of a.words) for(const [i,p] of (w.az?.ph||[]).entries()) if(p.score!==null&&p.score<60){ const id=soundFor({e:p.p,g:p.alt&&p.alt!==p.p?p.alt:'',last:i===w.az.ph.length-1,i},clean(w.w)); if(id) ids.push(id) } if(ids.length) mut('prog','sounds',p=>{ p.bad??={}; ids.forEach(i=>p.bad[i]=(p.bad[i]||0)+1) }) }
const lvl = s=>s===null?'':s>=80?'ok':s>=60?'near':'bad';
function azureHTML(a){
  const G=[['Phát âm',a.P.acc,'từng âm có đúng không'],['Trôi chảy',a.P.flu,'ngắt nghỉ có tự nhiên không'],['Đủ từ',a.P.full,'có bỏ sót từ nào không'],['Nhấn và ngữ điệu',a.P.pro,'trọng âm, lên xuống giọng, nhịp']];
  const say=[]; for(const [i,w] of a.words.entries()){ const f=w.az?.fb; if(f?.Break?.ErrorTypes?.includes('UnexpectedBreak')) say.push(`Bạn dừng hơi lâu trước “${w.w}”. Nói liền cụm từ đó.`); if(f?.Break?.ErrorTypes?.includes('MissingBreak')) say.push(`Trước “${w.w}” nên nghỉ một nhịp ngắn.`); if(f?.Intonation?.ErrorTypes?.includes('Monotone')&&!say.some(x=>/đều/.test(x))) say.push('Giọng còn đều đều. Nhấn mạnh từ mang nghĩa, lướt từ nối.') }
  const row=w=>{ const z=w.az, ip=ipaOf(clean(w.w)), sy=ip?ip.split(/(?=[ˈˌ.])/).filter(Boolean):[], si=sy.findIndex(s=>s.includes('ˈ')), low=(z?.ph||[]).filter(p=>p.score!==null&&p.score<60).sort((x,y)=>x.score-y.score)[0];
    const st=z&&z.syl.length>1&&si>=0&&z.syl[si]&&z.syl[si].score<Math.max(...z.syl.map(s=>s.score??0))-12?`Nhấn rõ hơn ở âm tiết ${z.syl[si].t?`“${z.syl[si].t}”`:'thứ '+(si+1)}.`:'';
    return `<li class="azw"><div><button type="button" class="w ${w.st}" data-pw="${esc(w.w)}">${esc(w.w)}</button>${z&&z.score!==null?`<b class="n">${z.score}</b>`:'<span class="n">chưa đọc</span>'}</div>${z?.ph.some(p=>p.p)?`<div class="phs">${z.ph.map(p=>`<span class="ph ${lvl(p.score)}">${esc(p.p)}<small>${p.score??''}</small></span>`).join('')}</div>`:''}${low&&low.p?`<p>Âm /${esc(low.p)}/ còn yếu${low.alt&&low.alt!==low.p?`, nghe gần /${esc(low.alt)}/`:''}. ${esc(PHTIP[low.p]||'')}</p>`:''}${st?`<p>${esc(st)}</p>`:''}</li>` };
  const weak=a.words.filter(w=>w.st!=='ok'), rest=a.words.filter(w=>w.st==='ok');
  return `<div class="az"><p class="verdict"><b>${a.score}/100.</b> ${scoreWord(a.score)}.</p><dl class="g4">${G.map(([n,v,d])=>`<div><dt>${n}</dt><dd>${v===null?'<span class="na">không chấm</span>':`<b>${v}</b><span class="bar"><i style="width:${v}%"></i></span>`}<small>${d}</small></dd></div>`).join('')}</dl>${a.P.pro===null?'<p class="tip">Azure chỉ chấm nhấn và ngữ điệu khi chọn giọng Mỹ.</p>':''}${say.length?`<ul class="tips">${say.slice(0,3).map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}${weak.length?`<ul class="azws">${weak.map(row).join('')}</ul>`:'<p class="tip">Không có từ nào dưới 80 điểm.</p>'}${rest.length?`<details><summary>Xem điểm từng âm của ${rest.length} từ còn lại</summary><ul class="azws">${rest.map(row).join('')}</ul></details>`:''}</div>`;
}

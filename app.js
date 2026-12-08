/* Singapore English Kit – bản cài đặt độc lập (PWA) */
(()=>{
const VERSION="1.0.0 · 08/12/2026";
const KEY="sgkit1";
let S={};
try{S=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){S={}}
const norm0=()=>{S.t=S.t||{};S.k=S.k||{};S.again=S.again||{};S.p=S.p||{};S.sa=S.sa||{};S.sb=S.sb||{};S.pr=S.pr||{};S.my=S.my||[];S.xt=S.xt||{}};
norm0();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const HINT={name:"Long Dinh",role:"a policy officer",dept:"Industry and Trade",focus:"developing high-quality human resources for industry and trade",hotel:"the hotel"};
if(!S.p.v2){S.p.name=S.p.name||HINT.name;S.p.dept=S.p.dept||HINT.dept;S.p.focus=S.p.focus||HINT.focus;S.p.v2=1;save()}
const PHX=()=>S.my.length?PH.concat([{c:"Của tôi",mine:1,s:S.my}]):PH;
const fill=s=>s.replace(/\{(\w+)\}/g,(m,k)=>(S.p[k]||"").trim()||HINT[k]);
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const STANDALONE=window.navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
$("ver").textContent=VERSION;

/* ---------- giọng đọc (Web Speech API, chạy offline với giọng có sẵn của iPhone) ---------- */
const synth=window.speechSynthesis;
let voices=[],curBtn=null;
const EN=/^en[-_](GB|US|AU|SG|IE|IN|NZ|ZA)/i;
const good=v=>/premium|enhanced|neural|natural|siri/i.test(v.name+" "+(v.voiceURI||""));
const rank=v=>(good(v)?0:10)+(/GB/i.test(v.lang)?0:/SG/i.test(v.lang)?1:/AU|IE|NZ/i.test(v.lang)?2:3)+(/Daniel|Serena|Kate|Arthur|Martha|Stephanie/i.test(v.name)?0:1);
function loadVoices(){
 if(!synth)return;
 const all=synth.getVoices().filter(v=>EN.test(v.lang));
 // bỏ các giọng hiệu ứng của macOS/iOS
 voices=all.filter(v=>!/Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Bells|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley/i.test(v.name)).sort((a,b)=>rank(a)-rank(b));
 if(!voices.length)voices=all;
 const sel=$("voice"),cur=S.ovoice||"";
 sel.innerHTML='<option value="">Tự chọn (Anh–Anh)</option>'+voices.map(v=>`<option value="${esc(v.voiceURI||v.name)}">${esc(v.name)} · ${esc(v.lang.replace("_","-"))}</option>`).join("");
 sel.value=voices.some(v=>(v.voiceURI||v.name)===cur)?cur:"";
}
if(synth){loadVoices();synth.onvoiceschanged=loadVoices;setTimeout(loadVoices,800)}
const myVoice=()=>{const id=$("voice").value;return voices.find(v=>(v.voiceURI||v.name)===id)||voices[0]||null};
const otherVoice=role=>{const m=myVoice();const rest=voices.filter(v=>v!==m);if(!rest.length)return m;const pref=rest.filter(v=>!/US/i.test(v.lang));const pool=pref.length?pref:rest;return pool[(role||"").length%pool.length]};
const btnOff=()=>{if(curBtn)curBtn.classList.remove("on");curBtn=null};
let keep=null;
function speak(txt,btn,done,slow,vo){
 btnOff();if(btn){btn.classList.add("on");curBtn=btn}
 if(!synth){$("ttsMsg").textContent="Thiết bị chưa hỗ trợ đọc.";btnOff();return}
 try{
  synth.cancel();
  const u=new SpeechSynthesisUtterance(txt);
  const v=vo||myVoice();
  u.lang=v?v.lang:"en-GB";if(v)u.voice=v;
  u.rate=slow?.75:(+$("rate").value||1);
  u.onend=()=>{btnOff();if(done)done()};
  u.onerror=e=>{btnOff();if(e&&e.error!=="interrupted"&&e.error!=="canceled")$("ttsMsg").textContent="Không phát được âm thanh."};
  keep=u; // giữ tham chiếu để iOS không thu hồi
  $("ttsMsg").textContent="";
  synth.speak(u);
 }catch(e){btnOff();$("ttsMsg").textContent="Thiết bị chưa hỗ trợ đọc."}
}
const stopSpeak=()=>{try{synth&&synth.cancel()}catch(e){}btnOff()};

/* ---------- chấm phát âm ---------- */
const CON={"i'm":"i am","it's":"it is","that's":"that is","what's":"what is","i'd":"i would","i'll":"i will","we're":"we are","you're":"you are","don't":"do not","can't":"cannot","let's":"let us","there's":"there is","we'll":"we will","i've":"i have","we've":"we have","didn't":"did not","doesn't":"does not","isn't":"is not","here's":"here is","who'd":"who would","we'd":"we would","you'd":"you would","it'd":"it would","won't":"will not"};
const SP={programme:"program",programmes:"programs",centre:"center",centres:"centers",organisers:"organizers",organiser:"organizer",organisation:"organization",organisations:"organizations",prioritise:"prioritize",summarise:"summarize",utilisation:"utilization",okay:"ok",percent:"%"};
const NUM={zero:"0",one:"1",two:"2",three:"3",four:"4",five:"5",six:"6",seven:"7",eight:"8",nine:"9",ten:"10",eleven:"11",twelve:"12",twenty:"20",thirty:"30",first:"1st",second:"2nd",third:"3rd",sixth:"6th",twentythird:"23rd"};
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/a\.m\./g,"am").replace(/p\.m\./g,"pm").replace(/(\d+)(st|nd|rd|th)\b/g,"$1 $2").replace(/[-–—\/]/g," ").replace(/[^a-z0-9' ]+/g," ").split(/\s+/).filter(Boolean).flatMap(w=>(CON[w]||w).split(" ")).map(w=>w.replace(/^'+|'+$/g,"").replace(/'s$/,"")).map(w=>SP[w]||NUM[w]||w).filter(Boolean);
function align(a,b){const n=a.length,m=b.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);const hit=new Array(n).fill(false),extra=[];let i=0,j=0;while(i<n&&j<m){if(a[i]===b[j]){hit[i]=true;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else{extra.push(b[j]);j++}}while(j<m)extra.push(b[j++]);return{hit,extra}}
const disp=s=>s.split(/\s+/).filter(Boolean);
let pk="",ptxt="";
function openPr(key,txt){
 pk=key;ptxt=txt;$("shT").textContent=txt;$("shIn").value="";$("shRes").innerHTML="";$("shMine").innerHTML="";$("shRec").value="";$("shMsg").hidden=true;
 $("sheet").hidden=false;document.body.style.overflow="hidden";
}
function closePr(){$("sheet").hidden=true;document.body.style.overflow="";stopSpeak();stopMic();stopRec()}
function check(){
 const said=$("shIn").value.trim();if(!said){$("shRes").innerHTML='<p class="note">Hãy đọc câu mẫu để máy ghi lại trước.</p>';return}
 const tw=disp(ptxt),a=[],owner=[];
 tw.forEach((w,i)=>{norm(w).forEach(x=>{a.push(x);owner.push(i)})});
 const b=norm(said),{hit,extra}=align(a,b);
 const okW=tw.map((_,i)=>{const idx=owner.map((o,k)=>o===i?k:-1).filter(k=>k>=0);return idx.length===0||idx.every(k=>hit[k])});
 const sc=a.length?Math.round(hit.filter(Boolean).length/a.length*100):0;
 $("shT").innerHTML=tw.map((w,i)=>`<span class="${okW[i]?"ok":"bad"}">${esc(w)}</span>`).join(" ");
 const miss=tw.filter((_,i)=>!okW[i]);
 const verdict=sc>=90?"Rất tốt, máy nghe rõ gần như mọi từ.":sc>=70?"Khá. Luyện lại các từ gạch đỏ.":"Cần luyện thêm. Nghe chậm từng từ đỏ rồi đọc lại.";
 $("shRes").innerHTML=`<div class="score"><b style="color:${sc>=90?"var(--sea)":sc>=70?"var(--ink)":"var(--red)"}">${sc}</b><span>/100 · ${verdict}</span></div>`+(miss.length?`<p class="note">Từ chưa khớp: <b>${esc(miss.join(", "))}</b> <button class="go" id="sayMiss" style="min-height:32px;padding:0">Nghe các từ này</button></p>`:"")+(extra.length?`<p class="note">Máy nghe thành: ${esc(extra.join(" "))}</p>`:"");
 const sm=$("sayMiss");if(sm)sm.addEventListener("click",()=>speak(miss.join(". "),null,null,true));
 S.pr[pk]=Math.max(S.pr[pk]||0,sc);save();renderMe();renderPhr();
}

/* nhận dạng giọng nói: Web Speech (Safari iOS 14.5+), dự phòng bằng micro bàn phím */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null,micOn=false,micOk=false,finalTxt="",micWait=null;
function kbd(){const t=$("shIn");t.value="";t.focus();const m=$("shMsg");m.hidden=false;m.innerHTML="Bàn phím đã mở. Chuyển sang bàn phím <b>English</b> (biểu tượng quả địa cầu), chạm <b>biểu tượng micro</b> ở góc dưới bàn phím rồi đọc câu mẫu. Đọc xong chạm Xong, app tự chấm điểm."}
function setMic(on){micOn=on;$("shMic").classList.toggle("live",on);$("shMic").textContent=on?"Đang nghe… bấm để dừng":"Bấm để nói"}
function stopMic(){clearTimeout(micWait);if(rec&&micOn){try{rec.stop()}catch(e){}}}
function startMic(){
 if(!SR){kbd();return}
 stopSpeak();
 try{
  rec=new SR();rec.lang="en-GB";rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
  finalTxt="";$("shIn").value="";$("shMsg").hidden=true;micOk=false;
  rec.onstart=()=>{setMic(true)};
  rec.onresult=e=>{micOk=true;let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)finalTxt+=" "+r[0].transcript;else interim+=" "+r[0].transcript}$("shIn").value=(finalTxt+" "+interim).trim()};
  rec.onerror=e=>{clearTimeout(micWait);setMic(false);if(e.error==="not-allowed"||e.error==="service-not-allowed"){const m=$("shMsg");m.hidden=false;m.innerHTML="iPhone chưa cho app dùng micro. Vào <b>Cài đặt → Safari → Micrô</b> (hoặc Quyền riêng tư → Nhận dạng lời nói) để cho phép, hoặc dùng micro bàn phím như hướng dẫn.";setTimeout(kbd,50)}else if(e.error==="no-speech"){const m=$("shMsg");m.hidden=false;m.textContent="Chưa nghe thấy gì. Bấm lại và nói to, rõ hơn."}else if(e.error!=="aborted"){kbd()}};
  rec.onend=()=>{clearTimeout(micWait);setMic(false);if($("shIn").value.trim())check()};
  rec.start();
  micWait=setTimeout(()=>{if(!micOn&&!micOk){try{rec.abort()}catch(e){}kbd()}},4000);
 }catch(e){setMic(false);kbd()}
}
$("shMic").addEventListener("click",()=>{if(micOn){stopMic();return}startMic()});
let autoT=null;
$("shIn").addEventListener("input",()=>{if(micOn)return;clearTimeout(autoT);autoT=setTimeout(()=>{if($("shIn").value.trim()&&!micOn)check()},2500)});
$("shIn").addEventListener("blur",()=>{clearTimeout(autoT);if($("shIn").value.trim()&&!micOn)check()});
$("shX").addEventListener("click",closePr);
$("sheet").addEventListener("click",e=>{if(e.target.id==="sheet")closePr()});
$("shListen").addEventListener("click",e=>speak(ptxt,e.currentTarget));
$("shSlow").addEventListener("click",e=>speak(ptxt,e.currentTarget,null,true));
$("shCheck").addEventListener("click",check);

/* ghi âm để nghe lại: MediaRecorder (iOS 14.3+), dự phòng bằng quay video */
let mr=null,chunks=[],recUrl=null,stream=null;
const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
if(!canRec)$("shRecBtn").hidden=true;
function showMine(url,isVideo){
 const m=$("shMine");m.innerHTML='<p class="note" style="margin:8px 0 0">Bản ghi của bạn. Phát xen kẽ với giọng mẫu để so sánh.</p>';
 const el=document.createElement(isVideo?"video":"audio");el.src=url;el.controls=true;el.setAttribute("playsinline","");m.appendChild(el);
}
function stopRec(){if(mr&&mr.state==="recording")mr.stop()}
$("shRecBtn").addEventListener("click",async()=>{
 const b=$("shRecBtn");
 if(mr&&mr.state==="recording"){mr.stop();return}
 stopSpeak();
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true});
  const type=["audio/mp4","audio/webm;codecs=opus","audio/webm"].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
  mr=type?new MediaRecorder(stream,{mimeType:type}):new MediaRecorder(stream);chunks=[];
  mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());b.classList.remove("live");b.textContent="Ghi âm lại";if(recUrl)URL.revokeObjectURL(recUrl);recUrl=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||"audio/mp4"}));showMine(recUrl,false)};
  mr.start();b.classList.add("live");b.textContent="Đang ghi… bấm để dừng";
 }catch(e){const m=$("shMsg");m.hidden=false;m.innerHTML="Không mở được micro để ghi âm. Cho phép micro trong <b>Cài đặt → Safari → Micrô</b>, hoặc dùng nút Quay video tự đọc."}
});
$("shRec").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(recUrl)URL.revokeObjectURL(recUrl);recUrl=URL.createObjectURL(f);showMine(recUrl,true)});

/* ---------- lịch 16 ngày ---------- */
const now=new Date();
const todayIdx=(()=>{const base=new Date(2026,11,8);const t=new Date(now.getFullYear(),now.getMonth(),now.getDate());const i=Math.round((t-base)/864e5);return i<0?0:i>15?15:i})();
let sel=S.sel!=null&&S.selDay===now.toDateString()?S.sel:todayIdx;
const KK=i=>DAYS[i].k.concat((S.xt&&S.xt[i])||[]);
const dayDone=i=>KK(i).filter((_,j)=>S.t[i+"-"+j]).length;
function renderDays(){
 $("days").innerHTML=DAYS.map((x,i)=>{const n=dayDone(i),p=n/KK(i).length*100;return `<button class="d${i===sel?" sel":""}${i===todayIdx?" today":""}${n===KK(i).length?" done":""}" data-i="${i}" aria-label="Ngày ${x.d}">${esc(x.d.slice(0,2))}<b>${i+1}</b><span class="bar"><i style="width:${p}%"></i></span></button>`}).join("");
 const tot=DAYS.reduce((a,x,i)=>a+KK(i).length,0),dn=DAYS.reduce((a,x,i)=>a+dayDone(i),0);
 $("pct").textContent=`${Math.round(dn/tot*100)}% hoàn thành`;
 const left=Math.round((new Date(2026,11,12)-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
 $("cd").textContent=left>0?`Còn ${left} ngày đến giờ bay`:"Ngày luyện";
}
function renderToday(){
 const x=DAYS[sel],base=x.k.length;
 $("tPhase").textContent=`Ngày ${sel+1}/16 · ${x.d}/2026 · ${x.ph}`;
 $("tTitle").textContent=x.t;$("tLead").textContent=x.l;
 $("tasks").innerHTML=KK(sel).map((k,j)=>{const id=sel+"-"+j,ok=!!S.t[id];return `<div class="task${ok?" ok":""}"><input type="checkbox" id="t${id}" data-id="${id}"${ok?" checked":""}><label for="t${id}">${esc(k)}</label>${j>=base?`<button class="del" data-x="${j-base}" aria-label="Xóa việc này">×</button>`:""}</div>`}).join("");
 $("tTip").innerHTML="<b>Mẹo:</b> "+esc(x.tip);
}
$("days").addEventListener("click",e=>{const b=e.target.closest(".d");if(!b)return;sel=+b.dataset.i;S.sel=sel;S.selDay=now.toDateString();save();renderDays();renderToday()});
$("tasks").addEventListener("change",e=>{const id=e.target.dataset.id;if(!id)return;S.t[id]=e.target.checked;save();renderDays();renderToday();renderMe()});
$("tasks").addEventListener("click",e=>{const b=e.target.closest(".del");if(!b)return;const k=+b.dataset.x,base=DAYS[sel].k.length,arr=S.xt[sel]||[];
 // dời trạng thái hoàn thành của các việc phía sau lên một bậc
 for(let j=base+k;j<base+arr.length;j++){const nx=S.t[sel+"-"+(j+1)];if(nx)S.t[sel+"-"+j]=nx;else delete S.t[sel+"-"+j]}
 arr.splice(k,1);S.xt[sel]=arr;save();renderDays();renderToday();renderMe()});
$("addTask").addEventListener("submit",e=>{e.preventDefault();const v=$("addTaskIn").value.trim();if(!v)return;(S.xt[sel]=S.xt[sel]||[]).push(v.slice(0,200));$("addTaskIn").value="";save();renderDays();renderToday();renderMe()});

/* ---------- văn bản pháp luật ---------- */
$("laws").innerHTML=LAW.map(L=>`<details class="box"><summary>${esc(L.so)}</summary><div style="font-size:14px;padding-bottom:10px"><p style="margin:0 0 6px"><b>${esc(L.ten)}</b><br>${esc(L.cq)} · ${esc(L.ngay)}<br>${esc(L.hl)}<br><i>${esc(L.en)}</i></p>${L.bocuc.length?`<p style="margin:8px 0 4px;color:var(--mut)">Bố cục</p><ul style="margin:0;padding-left:18px">${L.bocuc.map(c=>`<li>${esc(c)}</li>`).join("")}</ul>`:""}${L.dieu.map(d=>`<p style="margin:10px 0 4px"><b>${esc(d[0])}</b></p><ul style="margin:0;padding-left:18px">${d[1].map(k=>`<li>${esc(k)}</li>`).join("")}</ul>`).join("")}${L.nguon?`<p style="margin:10px 0 0;color:var(--mut)">Nguồn: ${esc(L.nguon)}</p>`:""}<p style="margin:10px 0 0">${L.link.length?L.link.map(l=>`<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join("<br>"):"<i>Chưa có link nguồn chính thống</i>"}</p></div></details>`).join("");

/* ---------- mẫu câu ---------- */
let pc=0;
function renderPhr(){
 const G=PHX();if(pc>=G.length)pc=0;
 $("pCats").innerHTML=G.map((g,i)=>`<button class="chip${i===pc?" on":""}" data-i="${i}">${esc(g.c)}</button>`).join("");
 const g=G[pc];
 $("phr").innerHTML=g.s.map((s,i)=>{const b=S.pr["p"+pc+"-"+i];return `<div class="ph${g.long?" long":""}"><p>${esc(fill(s[0]))}<small>${esc(s[1])}${b!=null?`<span class="best">Điểm cao nhất ${b}</span>`:""}${g.mine?` <button class="go del-my" data-i="${i}" style="min-height:28px;padding:0;color:var(--red);font-size:13px">Xóa</button>`:""}</small></p><button class="say" data-i="${i}" aria-label="Nghe mẫu">${SPK}</button><button class="prc" data-i="${i}" aria-label="Luyện phát âm">${MIC}</button></div>`}).join("");
}
$("pCats").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;pc=+b.dataset.i;renderPhr()});
$("phr").addEventListener("click",e=>{
 const d=e.target.closest(".del-my");if(d){S.my.splice(+d.dataset.i,1);save();renderPhr();return}
 const b=e.target.closest(".say");if(b){speak(fill(PHX()[pc].s[+b.dataset.i][0]),b);return}
 const p=e.target.closest(".prc");if(p)openPr("p"+pc+"-"+p.dataset.i,fill(PHX()[pc].s[+p.dataset.i][0]));
});
["name","role","dept","focus","hotel"].forEach(k=>{const el=$("p-"+k);el.value=S.p[k]||"";el.addEventListener("input",()=>{S.p[k]=el.value;save();renderPhr();renderRp()})});
$("addPh").addEventListener("submit",e=>{e.preventDefault();const en=$("addPhEn").value.trim();if(!en)return;S.my.push([en.slice(0,400),($("addPhVi").value.trim()||"Câu của tôi").slice(0,200)]);$("addPhEn").value="";$("addPhVi").value="";save();pc=PHX().length-1;renderPhr();$("pCats").scrollLeft=1e5});

/* ---------- từ vựng ---------- */
let vc=0,vi=0,flip=false;
const ALL=()=>VG[vc].w;
function renderVoc(){
 $("vCats").innerHTML=VG.map((g,i)=>`<button class="chip${i===vc?" on":""}" data-i="${i}">${esc(g.c)}</button>`).join("");
 const w=ALL()[vi],id=vc+"-"+vi;
 $("card").innerHTML=`<span class="g">${esc(VG[vc].c)}${S.k[id]?" · đã thuộc":S.again[id]?" · cần ôn":""}</span><span><span class="w">${esc(w[0])}</span>${flip?`<br><span class="a">${esc(w[1])}</span>`:""}</span><span class="h">${flip?"Chạm để ẩn":"Chạm để xem tiếng Anh"}</span>`;
 $("vPos").textContent=`Thẻ ${vi+1}/${ALL().length}`;
 $("vKnown").textContent=`Đã thuộc ${ALL().filter((_,j)=>S.k[vc+"-"+j]).length}/${ALL().length}`;
 $("vTable").innerHTML=ALL().map((x,j)=>`<tr><td class="k">${S.k[vc+"-"+j]?"✓":""}</td><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join("");
}
const step=d=>{vi=(vi+d+ALL().length)%ALL().length;flip=false;renderVoc()};
$("vCats").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;vc=+b.dataset.i;vi=0;flip=false;renderVoc()});
$("card").addEventListener("click",()=>{flip=!flip;renderVoc();if(flip)speak(ALL()[vi][1])});
$("vPrev").addEventListener("click",()=>step(-1));
$("vNext").addEventListener("click",()=>step(1));
$("vSay").addEventListener("click",()=>{speak(ALL()[vi][1]);if(!flip){flip=true;renderVoc()}});
$("vKnow").addEventListener("click",()=>{const id=vc+"-"+vi;S.k[id]=true;delete S.again[id];save();renderMe();step(1)});
$("vAgain").addEventListener("click",()=>{const id=vc+"-"+vi;S.again[id]=true;delete S.k[id];save();renderMe();step(1)});
$("vPr").addEventListener("click",()=>{openPr("v"+vc+"-"+vi,ALL()[vi][1].split(" / ")[0])});
// vuốt ngang trên thẻ để chuyển từ
{let x0=null;$("card").addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});$("card").addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>60){e.preventDefault();step(dx<0?1:-1)}})}

/* ---------- nhập vai ---------- */
let rc=0;const shown={},rPos={};
function renderRp(){
 $("rCats").innerHTML=RP.map((g,i)=>`<button class="chip${i===rc?" on":""}" data-i="${i}">${esc(g.c)}</button>`).join("");
 const g=RP[rc],hide=$("hide").checked;
 $("rp").innerHTML=g.l.map((x,i)=>{const me=x[0]===ME,h=me&&hide&&!shown[rc+"-"+i];return `<div class="line${me?" me":""}"><span class="who">${esc(x[0])}</span><p class="bubble${h?" hid":""}" data-i="${i}">${esc(fill(x[1]))}</p><span style="display:grid;gap:6px"><button class="say" data-i="${i}" aria-label="Nghe">${SPK}</button>${me?`<button class="prc" data-i="${i}" aria-label="Luyện phát âm">${MIC}</button>`:""}</span></div>`}).join("")+(g.n?`<p class="note">${esc(g.n)}</p>`:"")+`<button class="go" id="rAll">Nghe lời đối phương, dừng ở lượt của tôi</button>`;
}
$("rCats").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;rc=+b.dataset.i;rPos[rc]=0;renderRp()});
$("hide").addEventListener("change",renderRp);
$("rp").addEventListener("click",e=>{
 const h=e.target.closest(".hid");if(h){shown[rc+"-"+h.dataset.i]=1;h.classList.remove("hid");return}
 const b=e.target.closest(".say");if(b){const L=RP[rc].l[+b.dataset.i];speak(fill(L[1]),b,null,false,L[0]===ME?myVoice():otherVoice(L[0]));return}
 const p=e.target.closest(".prc");if(p){openPr("r"+rc+"-"+p.dataset.i,fill(RP[rc].l[+p.dataset.i][1]));return}
 if(e.target.id==="rAll"){
  const L=RP[rc].l,bt=e.target;let i=rPos[rc]||0;if(i>=L.length)i=0;
  while(i<L.length&&L[i][0]===ME)i++;
  const run=()=>{if(i>=L.length||L[i][0]===ME){rPos[rc]=i+1;bt.textContent=i>=L.length?"Phát lại từ đầu":"Đến lượt bạn nói. Nói xong bấm để nghe tiếp";return}const k=i++;speak(fill(L[k][1]),$("rp").querySelectorAll(".say")[k],run,false,otherVoice(L[k][0]))};
  run();
 }
});

/* ---------- tiến độ ---------- */
let rnd="a";
function renderMe(){
 $("sTask").textContent=Object.values(S.t).filter(Boolean).length;
 $("sWord").textContent=Object.values(S.k).filter(Boolean).length;
 $("sDay").textContent=DAYS.filter((x,i)=>dayDone(i)===KK(i).length).length;
 const pv=Object.values(S.pr);$("sPr").textContent=pv.length?Math.round(pv.reduce((a,b)=>a+b,0)/pv.length):"–";$("sPrL").textContent=`điểm phát âm TB · ${pv.length} câu`;
 const r=S["s"+rnd];
 $("skills").innerHTML=SK.map((s,i)=>{const o=S.sa[i],n=S.sb[i];return `<div class="sk"><span>${esc(s)}</span><span class="dots">${[1,2,3,4,5].map(v=>`<button data-i="${i}" data-v="${v}" class="${r[i]===v?"on":""}" aria-label="${v} điểm">${v}</button>`).join("")}</span>${o&&n?`<span class="lbl">${o} → ${n}</span>`:""}</div>`}).join("");
}
document.querySelectorAll("[data-r]").forEach(b=>b.addEventListener("click",()=>{rnd=b.dataset.r;document.querySelectorAll("[data-r]").forEach(x=>x.classList.toggle("on",x===b));renderMe()}));
$("skills").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;S["s"+rnd][b.dataset.i]=+b.dataset.v;save();renderMe()});
$("reset").addEventListener("click",()=>{$("confirm").hidden=false});
$("no").addEventListener("click",()=>{$("confirm").hidden=true});
$("yes").addEventListener("click",()=>{S={t:{},k:{},again:{},p:S.p,sa:{},sb:{},pr:{},my:S.my||[],xt:S.xt||{}};save();$("confirm").hidden=true;renderAll()});

/* sao lưu */
$("bkOut").addEventListener("click",async()=>{
 const name=`sgkit-backup-${new Date().toISOString().slice(0,10)}.json`;
 const blob=new Blob([JSON.stringify({app:"sgkit",v:1,at:new Date().toISOString(),data:S})],{type:"application/json"});
 try{const f=new File([blob],name,{type:"application/json"});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:"Sao lưu Singapore English Kit"});$("bkMsg").textContent="Đã mở bảng chia sẻ: chọn “Lưu vào Tệp”.";return}}catch(e){if(e&&e.name==="AbortError")return}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);$("bkMsg").textContent="Đã tạo file "+name+".";
});
$("bkIn").addEventListener("change",async e=>{
 const f=e.target.files&&e.target.files[0];if(!f)return;
 try{const j=JSON.parse(await f.text());const d=j&&j.app==="sgkit"?j.data:j;if(!d||typeof d!=="object"||!("t" in d||"k" in d||"p" in d))throw 0;S=d;norm0();save();renderAll();$("bkMsg").textContent="Đã khôi phục tiến độ từ file."}
 catch(err){$("bkMsg").textContent="File không đúng định dạng sao lưu của app."}
 e.target.value="";
});

["voice","rate"].forEach(k=>{const el=$(k);if(S["o"+k]&&k==="rate")el.value=S["o"+k];el.addEventListener("change",()=>{S["o"+k]=el.value;save();speak(k==="voice"?fill("Hello, I'm {name} from Hanoi."):"This is how fast I will speak.")})});

/* ---------- tab ---------- */
const show=v=>{document.querySelectorAll(".view").forEach(x=>x.classList.toggle("on",x.id==="v-"+v));document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));S.tab=v;save();window.scrollTo(0,0);stopSpeak()};
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>show(b.dataset.v)));

function renderAll(){renderDays();renderToday();renderPhr();renderVoc();renderRp();renderMe()}
renderAll();
show(S.tab||"today");
const sb=$("days").children[sel];if(sb)sb.scrollIntoView({inline:"center",block:"nearest"});

/* hướng dẫn cài khi đang mở bằng Safari */
if(IOS&&!STANDALONE&&!S.noInstallTip)$("installTip").hidden=false;
$("installX").addEventListener("click",()=>{S.noInstallTip=1;save();$("installTip").hidden=true});

/* ---------- service worker: chạy offline + tự cập nhật ---------- */
const toast=(t,btn)=>{$("toastT").textContent=t;$("toastB").hidden=!btn;$("toast").hidden=false};
if("serviceWorker" in navigator&&location.protocol!=="file:"){
 let refreshing=false;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{if(refreshing)return;refreshing=true;location.reload()});
 navigator.serviceWorker.register("sw.js").then(reg=>{
  const ask=w=>{toast("Có bản mới của app.",true);$("toastB").onclick=()=>w.postMessage("skip")};
  if(reg.waiting&&navigator.serviceWorker.controller)ask(reg.waiting);
  reg.addEventListener("updatefound",()=>{const w=reg.installing;if(!w)return;w.addEventListener("statechange",()=>{if(w.state==="installed"){if(navigator.serviceWorker.controller)ask(w);else{toast("Đã lưu app để dùng không cần mạng.");setTimeout(()=>{$("toast").hidden=true},3500)}}})});
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")reg.update().catch(()=>{})});
 }).catch(()=>{});
}
})();

const STAMP="assets/img/stamp.webp";
const PAPER="assets/img/paper.webp";
// ===== SUPABASE: isi dua nilai ini (Project Settings -> API) =====
const SUPABASE_URL="https://uuwjjyzcqmukamknaetu.supabase.co",SUPABASE_ANON_KEY="sb_publishable_O9bMtmcA80VZ1H0PZ3qkAw_NpvzmpkT";
const C="AF Afghanistan|AL Albania|DZ Algeria|AD Andorra|AO Angola|AG Antigua & Barbuda|AR Argentina|AM Armenia|AU Australia|AT Austria|AZ Azerbaijan|BS Bahamas|BH Bahrain|BD Bangladesh|BB Barbados|BY Belarus|BE Belgium|BZ Belize|BJ Benin|BT Bhutan|BO Bolivia|BA Bosnia & Herzegovina|BW Botswana|BR Brazil|BN Brunei|BG Bulgaria|BF Burkina Faso|BI Burundi|CV Cabo Verde|KH Cambodia|CM Cameroon|CA Canada|CF Central African Republic|TD Chad|CL Chile|CN China|CO Colombia|KM Comoros|CG Congo|CD Congo (DRC)|CR Costa Rica|CI Côte d’Ivoire|HR Croatia|CU Cuba|CY Cyprus|CZ Czechia|DK Denmark|DJ Djibouti|DM Dominica|DO Dominican Republic|EC Ecuador|EG Egypt|SV El Salvador|GQ Equatorial Guinea|ER Eritrea|EE Estonia|SZ Eswatini|ET Ethiopia|FJ Fiji|FI Finland|FR France|GA Gabon|GM Gambia|GE Georgia|DE Germany|GH Ghana|GR Greece|GD Grenada|GT Guatemala|GN Guinea|GW Guinea-Bissau|GY Guyana|HT Haiti|HN Honduras|HK Hong Kong|HU Hungary|IS Iceland|IN India|ID Indonesia|IR Iran|IQ Iraq|IE Ireland|IL Israel|IT Italy|JM Jamaica|JP Japan|JO Jordan|KZ Kazakhstan|KE Kenya|KI Kiribati|XK Kosovo|KW Kuwait|KG Kyrgyzstan|LA Laos|LV Latvia|LB Lebanon|LS Lesotho|LR Liberia|LY Libya|LI Liechtenstein|LT Lithuania|LU Luxembourg|MO Macao|MG Madagascar|MW Malawi|MY Malaysia|MV Maldives|ML Mali|MT Malta|MH Marshall Islands|MR Mauritania|MU Mauritius|MX Mexico|FM Micronesia|MD Moldova|MC Monaco|MN Mongolia|ME Montenegro|MA Morocco|MZ Mozambique|MM Myanmar|NA Namibia|NR Nauru|NP Nepal|NL Netherlands|NZ New Zealand|NI Nicaragua|NE Niger|NG Nigeria|KP North Korea|MK North Macedonia|NO Norway|OM Oman|PK Pakistan|PW Palau|PS Palestine|PA Panama|PG Papua New Guinea|PY Paraguay|PE Peru|PH Philippines|PL Poland|PT Portugal|PR Puerto Rico|QA Qatar|RO Romania|RU Russia|RW Rwanda|KN Saint Kitts & Nevis|LC Saint Lucia|VC Saint Vincent & Grenadines|WS Samoa|SM San Marino|ST São Tomé & Príncipe|SA Saudi Arabia|SN Senegal|RS Serbia|SC Seychelles|SL Sierra Leone|SG Singapore|SK Slovakia|SI Slovenia|SB Solomon Islands|SO Somalia|ZA South Africa|KR South Korea|SS South Sudan|ES Spain|LK Sri Lanka|SD Sudan|SR Suriname|SE Sweden|CH Switzerland|SY Syria|TW Taiwan|TJ Tajikistan|TZ Tanzania|TH Thailand|TL Timor-Leste|TG Togo|TO Tonga|TT Trinidad & Tobago|TN Tunisia|TR Türkiye|TM Turkmenistan|TV Tuvalu|UG Uganda|UA Ukraine|AE United Arab Emirates|GB United Kingdom|US United States|UY Uruguay|UZ Uzbekistan|VU Vanuatu|VA Vatican City|VE Venezuela|VN Vietnam|YE Yemen|ZM Zambia|ZW Zimbabwe".split("|").map(s=>({c:s.slice(0,2),n:s.slice(3)}));
const $=s=>document.querySelector(s);
const flag=c=>String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0)));
const S={game:null,country:null,interest:new Set(),file:null,plat:"instagram"};
const isOn=e=>e.classList.contains("on");
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const cap=s=>String(s||"").trim().replace(/(^|[\s\-'’.])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
const first=n=>String(n||"").trim().split(/\s+/)[0];
const okPic=p=>typeof p==="string"&&/^data:image\/(webp|png|jpeg);base64,/.test(p);

// ---- fade in/out on scroll ----
const mkIO=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.1});return io;};
const IO=mkIO(),CIO=mkIO();   // reveal sekali saja (tidak toggle tiap scroll); CIO khusus kartu crew
function watch(els){const rs=els.map(e=>e.getBoundingClientRect());els.forEach((e,i)=>{e.classList.add("rv");if(rs[i].top<innerHeight&&rs[i].bottom>0)e.classList.add("in");else CIO.observe(e);});}
document.querySelectorAll(".rv").forEach(el=>IO.observe(el));

// ---- overlays ----
function openOv(e){clearTimeout(e._t);e.hidden=false;document.body.style.overflow="hidden";void e.offsetWidth;e.classList.add("on");}
function closeOv(e){e.classList.remove("on");clearTimeout(e._t);e._t=setTimeout(()=>{e.hidden=true;if(!document.querySelector(".ov.on"))document.body.style.overflow="";},320);}
function trap(e,box,sel){const f=[...box.querySelectorAll(sel)].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const i=f.indexOf(document.activeElement);
  if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}

// ---- chips ----
function chips(id,items,multi,otherEl){
  const box=$(id);
  items.forEach(t=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.setAttribute("aria-pressed","false");
    b.onclick=()=>{
      if(multi){const on=b.getAttribute("aria-pressed")!=="true";if(on&&S.interest.size>=2)return;b.setAttribute("aria-pressed",on);on?S.interest.add(t):S.interest.delete(t);const full=S.interest.size>=2;box.querySelectorAll("button").forEach(x=>{x.disabled=full&&x.getAttribute("aria-pressed")!=="true";});$("#intHint").textContent="choose up to 2 ("+S.interest.size+"/2)";}
      else{box.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true");S.game=t;}
      if(t.startsWith("Other")){const el=$(otherEl);const show=multi?S.interest.has(t):true;el.classList.toggle("show",show);if(show)el.querySelector("input").focus({preventScroll:true});}
      else if(!multi)$(otherEl).classList.remove("show");
      box.closest("[data-f]").classList.remove("bad");};
    box.appendChild(b);});
}
chips("#game",["IMVU","Roblox","Zepeto","Second Life","Sims","Other Game"],false,"#gameO");
chips("#interest",["Social","Design","Fashion","Gaming","Editing","Copywriting","Music","Art","Other"],true,"#intO");

// ---- country combo ----
const combo=$("#combo"),list=$("#clist"),cs=$("#csearch");let hl=-1,shown=[];
function render(q=""){q=q.toLowerCase();shown=C.filter(x=>x.n.toLowerCase().includes(q));
  list.innerHTML="";shown.forEach(x=>{const d=document.createElement("div");d.className="opt";d.setAttribute("role","option");
    d.innerHTML=`<i>${flag(x.c)}</i><span></span>`;d.lastChild.textContent=x.n;d.onclick=()=>pick(x);list.appendChild(d);});
  if(!shown.length)list.innerHTML='<div class="opt">No results found</div>';hl=-1;}
function pick(x){S.country=x;$("#cbtn .fl").textContent=flag(x.c);$("#cname").textContent=x.n;combo.classList.add("sel");comboClose();combo.closest("[data-f]").classList.remove("bad");}
function comboOpen(){combo.classList.add("open");cs.value="";render();cs.focus();}
function comboClose(){combo.classList.remove("open");}
$("#cbtn").onclick=()=>combo.classList.contains("open")?comboClose():comboOpen();
cs.oninput=()=>render(cs.value);
cs.onkeydown=e=>{const o=list.querySelectorAll(".opt");
  if((e.key==="ArrowDown"||e.key==="ArrowUp")&&shown.length){e.preventDefault();hl=Math.max(0,Math.min(o.length-1,hl+(e.key==="ArrowDown"?1:-1)));o.forEach(x=>x.classList.remove("hl"));o[hl].classList.add("hl");o[hl].scrollIntoView({block:"nearest"});}
  else if(e.key==="Enter"){e.preventDefault();const t=shown[hl<0?0:hl];if(t)pick(t);}
  else if(e.key==="Escape"){comboClose();$("#cbtn").focus();}};
document.addEventListener("click",e=>{if(!combo.contains(e.target))comboClose();});

// ---- image ----
const file=$("#file"),drop=$("#drop");
function setFile(f){const e=$("#picE");if(!f)return;
  if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>5*1024*1024){e.textContent="File must be JPG, PNG or WEBP, max 5 MB.";drop.closest("[data-f]").classList.add("bad");return;}
  S.file=f;drop.closest("[data-f]").classList.remove("bad");
  const r=new FileReader();r.onload=()=>{$("#prev").textContent="";const im=new Image();im.src=r.result;im.alt="Profile picture preview";$("#prev").appendChild(im);};r.readAsDataURL(f);}
file.onchange=()=>setFile(file.files[0]);
["dragover","dragenter"].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.add("over");}));
["dragleave","drop"].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.remove("over");}));
drop.addEventListener("drop",e=>setFile(e.dataTransfer.files[0]));
["dragover","drop"].forEach(n=>window.addEventListener(n,e=>e.preventDefault()));
const hasAlpha=c=>{const d=c.getContext("2d").getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i]<250)return true;return false;};
function toData(f){return new Promise((res,rej)=>{const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{URL.revokeObjectURL(u);let max=440,out="";for(let k=0;k<5;k++){const r=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");
    c.width=Math.max(1,Math.round(im.width*r));c.height=Math.max(1,Math.round(im.height*r));c.getContext("2d").drawImage(im,0,0,c.width,c.height);
    out=c.toDataURL("image/webp",.85);
    if(!out.startsWith("data:image/webp"))out=hasAlpha(c)?c.toDataURL("image/png"):c.toDataURL("image/jpeg",.85);   // BUG: Safari tidak bisa encode webp -> dulu selalu gagal "img"
    if(out.length<150000)break;max=Math.round(max*.7);}
    out.length>380000||!okPic(out)?rej(new Error("img")):res(out);};
  im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("img"));};im.src=u;});}

// ---- counters + social ----
[["#quote","#qc"],["#why","#wc"]].forEach(([a,b])=>$(a).oninput=()=>{$(b).textContent=$(a).value.length+"/200";$(a).closest("[data-f]").classList.remove("bad");});
$("#name").oninput=e=>e.target.closest("[data-f]").classList.remove("bad");
$("#uname").oninput=e=>e.target.closest("[data-f]").classList.remove("bad");
const base={instagram:"instagram.com/",tiktok:"tiktok.com/@"};
function soc(){const u=$("#user").value.replace(/^@/,"").replace(/[^\w.]/g,"");$("#user").value=u;$("#pfx").textContent=base[S.plat];
  $("#lnk").textContent=u?"https://www."+base[S.plat]+u:"";}
document.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{S.plat=b.dataset.p;document.querySelectorAll(".seg button").forEach(x=>x.setAttribute("aria-pressed",x===b));soc();});
$("#user").oninput=soc;

// ---- open / close the join form ----
function openForm(focus){$("#f").hidden=false;$("#openJoin").hidden=true;if(focus){$("#f").scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>$("#name").focus({preventScroll:true}),600);}}
function closeForm(){$("#f").hidden=true;$("#openJoin").hidden=false;}
// ---- terms & conditions ----
const TK="snpdrnk_tnc_2027";   // ganti angkanya kalau isi S&K berubah
let tncOk=false,tncNext=null,tncLast=null;
const agreed=()=>{if(tncOk)return true;try{return sessionStorage.getItem(TK)==="1";}catch(_){return false;}};
const clearAgree=()=>{tncOk=false;try{sessionStorage.removeItem(TK);}catch(_){}};
// next diisi = mode persetujuan (ada centang); kosong = hanya baca
function openTnc(next){tncNext=next||null;tncLast=document.activeElement;$("#tChk").checked=false;$("#tOk").disabled=true;$("#tAsk").hidden=!next;
  openOv($("#tov"));$("#tBody").scrollTop=0;$("#tdlg").focus({preventScroll:true});}
function closeTnc(){tncNext=null;closeOv($("#tov"));if(tncLast&&tncLast.focus)tncLast.focus({preventScroll:true});}
const withTnc=fn=>agreed()?fn():openTnc(fn);
$("#tChk").onchange=e=>{$("#tOk").disabled=!e.target.checked;};
$("#tOk").onclick=()=>{if(!$("#tChk").checked)return;const fn=tncNext;tncOk=true;try{sessionStorage.setItem(TK,"1");}catch(_){}closeTnc();if(fn)fn();};
$("#tx").onclick=closeTnc;$("#tncBtn").onclick=()=>openTnc();
$("#tov").addEventListener("pointerdown",e=>{if(e.target.id==="tov")closeTnc();});
document.addEventListener("keydown",e=>{if(!isOn($("#tov")))return;
  if(e.key==="Escape")closeTnc();else if(e.key==="Tab")trap(e,$("#tdlg"),"button,input,.tbody");});
$("#joinBtn").onclick=()=>withTnc(()=>openForm(true));
// ---- form <-> data ----
function collect(){
  const u=$("#user").value,og=S.game&&S.game.startsWith("Other");
  return{name:$("#name").value.trim(),username:$("#uname").value.trim(),game:S.game?(og?$("#gameT").value.trim():S.game):"",
    country:S.country?S.country.n:"",cc:S.country?S.country.c:"",
    interests:[...S.interest].map(i=>i==="Other"?$("#intT").value.trim():i).filter(Boolean),
    quote:$("#quote").value.trim(),why:$("#why").value.trim(),social:u?{platform:S.plat,user:u}:null};
}
function resetForm(){
  S.game=null;S.country=null;S.interest.clear();S.file=null;
  ["#game","#interest"].forEach(id=>$(id).querySelectorAll("button").forEach(b=>{b.setAttribute("aria-pressed","false");b.disabled=false;}));
  ["#gameO","#intO"].forEach(i=>$(i).classList.remove("show"));["#gameT","#intT"].forEach(i=>$(i).value="");
  $("#intHint").textContent="choose up to 2 (0/2)";
  $("#combo").classList.remove("sel");$("#cbtn .fl").textContent="🌐";$("#cname").textContent="Select country";
  $("#prev").textContent="No image";$("#file").value="";
  document.querySelectorAll("#f [data-f]").forEach(e=>e.classList.remove("bad"));$("#subE").textContent="";
  document.querySelector('.seg button[data-p="instagram"]').click();$("#user").value="";$("#user").dispatchEvent(new Event("input"));
  ["#name","#uname","#quote","#why"].forEach(i=>{$(i).value="";$(i).dispatchEvent(new Event("input"));});
}
function fillForm(m){
  resetForm();
  $("#name").value=m.name||"";$("#uname").value=m.username||"";
  const co=C.find(x=>x.c===m.cc)||C.find(x=>x.n===m.country);if(co)pick(co);
  if(m.game){const gb=[...$("#game").querySelectorAll("button")],g=gb.find(b=>b.textContent.toLowerCase()===String(m.game).toLowerCase());
    if(g)g.click();else{gb[gb.length-1].click();$("#gameT").value=m.game;}}
  const ib=[...$("#interest").querySelectorAll("button")];
  (Array.isArray(m.interests)?m.interests:[]).forEach(t=>{const b=ib.find(x=>x.textContent!=="Other"&&x.textContent.toLowerCase()===String(t).toLowerCase());
    if(b)b.click();else if(!S.interest.has("Other")){ib[ib.length-1].click();$("#intT").value=t;}});
  $("#quote").value=m.quote||"";$("#why").value=m.why||"";["#quote","#why"].forEach(q=>$(q).dispatchEvent(new Event("input")));
  const sp=m.social&&m.social.platform;if(sp&&base[sp]){document.querySelector('.seg button[data-p="'+sp+'"]').click();$("#user").value=m.social.user||"";$("#user").dispatchEvent(new Event("input"));}
}
// draft survives the Google redirect
const DK="snpdrnk_draft";
function stashDraft(){try{const d=collect();if(d.name||d.username||d.quote||d.why||d.game||d.interests.length)sessionStorage.setItem(DK,JSON.stringify(d));}catch(_){}}
function restoreDraft(){try{const d=JSON.parse(sessionStorage.getItem(DK)||"null");sessionStorage.removeItem(DK);if(d){fillForm(d);openForm(false);}}catch(_){}}

// ---- state ----
let sb=null,BK="pending",DB=null,MEMBERS=[],lastFocus=null,AUTH=null,MYID=null,ME=null,LAST=null,EDIT=null,KEEP=null;
const CFG=!!(SUPABASE_URL&&SUPABASE_ANON_KEY);
const SVG={instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
tiktok:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>'};
function avatar(el,m){el.textContent="";if(okPic(m.pic)){const i=new Image();i.decoding="async";i.src=m.pic;i.alt="";el.appendChild(i);}else el.textContent="?";}
const hasSoc=m=>!!(m.social&&/^[\w.]{1,30}$/.test(m.social.user||"")&&base[m.social.platform]);
const COL=new Intl.Collator(undefined,{sensitivity:"base"}),sorted=()=>MEMBERS.slice().sort((a,b)=>(hasSoc(b)-hasSoc(a))||COL.compare(cap(a.name),cap(b.name)));
const matching=(all,q)=>q?all.filter(m=>[m.name,m.username,m.country,m.game,...(Array.isArray(m.interests)?m.interests:[])].join(" ").toLowerCase().includes(q)):all;
function renderCrew(){
  const q=$("#crewQ").value.trim().toLowerCase(),g=$("#crewGrid");g.textContent="";CIO.disconnect();const fr=document.createDocumentFragment();
  const all=sorted(),ls=matching(all,q);
  $("#crewEmpty").hidden=all.length>0;$("#crewNone").hidden=!(all.length&&!ls.length);
  ls.forEach(m=>{const b=document.createElement("button");b.type="button";b.className="mem glass";
    const a=document.createElement("span"),n=document.createElement("b"),s=document.createElement("span");
    a.className="av";n.className="mn";s.className="ms";avatar(a,m);
    n.textContent=cap(m.name)||"Unknown";s.textContent=(m.game||"")+" / "+(m.country||"");
    b.append(a,n,s);b.onclick=()=>openM(m);fr.appendChild(b);});g.append(fr);watch([...g.children]);
  if(DB)$("#crewState").textContent=all.length?(q?ls.length+" of ":"")+all.length+(all.length===1?" member":" members"):"";
}
let qt;$("#crewQ").oninput=()=>{clearTimeout(qt);qt=setTimeout(renderCrew,120);};

// ---- kertas usang, noda, cap ----
function rng(str){let h=2166136261;for(const c of String(str))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296;};}
function sizeCv(c){const p=c.parentElement,W=1000,H=Math.round(W*p.offsetHeight/p.offsetWidth)||600;c.width=W;c.height=H;return[c.getContext("2d"),W,H];}
function wear(c,r,top){
  const[x,W,H]=sizeCv(c);
  for(let i=0;i<1000;i++){x.fillStyle="rgba(52,52,54,"+(r()*.22)+")";x.fillRect(r()*W,r()*H,r()*2.2,r()*2.2);}
  x.lineWidth=.8;for(let i=0;i<22;i++){const a=r()*W,b=r()*H;x.strokeStyle="rgba(70,70,70,"+(.08+r()*.18)+")";x.beginPath();x.moveTo(a,b);x.lineTo(a+r()*90-45,b+r()*30-15);x.stroke();}
  // bayangan lipatan tengah
  const y=top?H:0,q=x.createLinearGradient(0,y,0,top?H-60:60);q.addColorStop(0,"rgba(30,30,35,.55)");q.addColorStop(.25,"rgba(30,30,35,.18)");q.addColorStop(1,"rgba(30,30,35,0)");x.fillStyle=q;x.fillRect(0,0,W,H);
  wearMore(x,W,H,r,top);
}
const PAL=["#b0302a","#2b4c9c","#262a33"];let SK=1,IC=0,OFF=0;
function ink(x,r,cx,cy,rot,w,h,draw){
  const c=document.createElement("canvas");c.width=Math.round(w*SK);c.height=Math.round(h*SK);const g=c.getContext("2d");g.scale(c.width/w,c.height/h);
  if(!IC)OFF=(r()*3)|0;g.strokeStyle=g.fillStyle=PAL[(IC++ +OFF)%3];g.textAlign="center";g.textBaseline="middle";g.lineJoin="round";
  draw(g,w,h);
  g.globalCompositeOperation="destination-out";
  for(let i=0;i<2200;i++){g.globalAlpha=r()*.85;g.beginPath();g.arc(r()*w,r()*h,r()*r()*3.8,0,7);g.fill();}
  for(let i=0;i<28;i++){const a=r()*w,b=r()*h;g.globalAlpha=.5+r()*.5;g.lineWidth=.6+r()*1.4;g.beginPath();g.moveTo(a,b);g.lineTo(a+r()*54-27,b+r()*36-18);g.stroke();}   // retakan tinta
  for(let i=0;i<7;i++){g.globalAlpha=.25+r()*.4;g.beginPath();g.arc(r()*w,r()*h,6+r()*16,0,7);g.fill();}   // bercak tinta hilang
  const q=g.createLinearGradient(r()*w,0,r()*w,h);q.addColorStop(0,"rgba(0,0,0,0)");q.addColorStop(1,"rgba(0,0,0,"+(.22+r()*.3)+")");g.globalAlpha=1;g.fillStyle=q;g.fillRect(0,0,w,h);
  x.save();x.translate(cx,cy);x.rotate(rot);x.globalCompositeOperation="multiply";x.globalAlpha=.59;x.drawImage(c,-w*SK/2,-h*SK/2,w*SK,h*SK);x.restore();
}
const MONO='"Space Mono","Courier New",monospace';
function tx(g,t,a,b,wt,px,sp,mw){g.font=wt+" "+px+"px "+MONO;if("letterSpacing" in g)g.letterSpacing=sp+"px";g.fillText(t,a,b,mw);if("letterSpacing" in g)g.letterSpacing="0px";}
function rrp(g,a,b,w,h,r){g.beginPath();g.moveTo(a+r,b);g.arcTo(a+w,b,a+w,b+h,r);g.arcTo(a+w,b+h,a,b+h,r);g.arcTo(a,b+h,a,b,r);g.arcTo(a,b,a+w,b,r);g.closePath();}
function arcText(g,t,cx,cy,rad,from,span,wt,px){g.font=wt+" "+px+"px "+MONO;const st=span/t.length;
  [...t].forEach((ch,i)=>{const an=from+(i+.5)*st;g.save();g.translate(cx+Math.cos(an)*rad,cy+Math.sin(an)*rad);g.rotate(an+Math.PI/2);g.fillText(ch,0,0);g.restore();});}
// lapisan teks: dipudarkan + dilubangi tanpa merusak kertas
function faded(x,W,H,r,alpha,n,fn){
  const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  g.textBaseline="alphabetic";g.textAlign="left";fn(g);
  g.globalCompositeOperation="destination-out";g.fillStyle="#000";
  for(let i=0;i<n;i++){g.globalAlpha=.35+r()*.6;g.beginPath();g.arc(r()*W,r()*H,.4+r()*r()*2,0,7);g.fill();}
  x.save();x.globalAlpha=alpha;x.globalCompositeOperation="multiply";x.drawImage(c,0,0);x.restore();
}
function perfo(x,t,px,py){ // nomor seri berlubang, vertikal
  const c=document.createElement("canvas");c.width=460;c.height=60;const g=c.getContext("2d");g.font="700 50px Arial";g.textBaseline="middle";g.fillText(t,0,32,460);
  const d=g.getImageData(0,0,460,60).data;x.save();x.translate(px,py);x.rotate(-Math.PI/2);x.fillStyle="rgba(24,32,50,.88)";
  for(let i=2;i<460;i+=5.5)for(let j=2;j<60;j+=5.5)if(d[((j|0)*460+(i|0))*4+3]>120){x.beginPath();x.arc(i,j,2.1,0,7);x.fill();}
  x.restore();
}
// ---- penuaan kertas: noda teh, foxing, bercak tinta, pemucatan, lipatan ----
function aging(x,W,H,r){
  const rnd=(a,b)=>a+r()*(b-a);
  const wob=(cx,cy,R,amp)=>{const ph=r()*9,ph2=r()*9;x.beginPath();let f=1;for(let t=0;t<=6.2832;t+=.06){const d=R*(1+Math.sin(t*3+ph)*amp+Math.sin(t*5+ph2)*amp*.6+(r()-.5)*amp*.35),px=cx+Math.cos(t)*d,py=cy+Math.sin(t)*d;if(f){x.moveTo(px,py);f=0;}else x.lineTo(px,py);}x.closePath();};
  const soft=v=>{if("filter" in x)x.filter=v?"blur("+v+"px)":"none";};
  // pemudaran netral abu-abu (tanpa pergeseran warna)
  const wm=x.createLinearGradient(0,0,W,H);wm.addColorStop(0,"rgba(118,122,126,.10)");wm.addColorStop(.5,"rgba(118,122,126,.03)");wm.addColorStop(1,"rgba(108,112,116,.13)");x.fillStyle=wm;x.fillRect(0,0,W,H);
  // awan noda abu-abu lembut
  for(let i=0;i<10;i++){const a=r()*W,b=r()*H,s=rnd(110,290),q=x.createRadialGradient(a,b,0,a,b,s);q.addColorStop(0,"rgba(96,100,104,"+rnd(.12,.24)+")");q.addColorStop(.6,"rgba(104,108,112,.07)");q.addColorStop(1,"rgba(104,108,112,0)");x.fillStyle=q;x.fillRect(a-s,b-s,s*2,s*2);}
  // bekas rembesan air (tide mark) abu-abu, tepi lembut
  soft(1.4);
  for(let i=0;i<11;i++){const cx=rnd(0,W),cy=rnd(0,H),R=rnd(50,170);
    wob(cx,cy,R,.09);x.fillStyle="rgba(120,124,128,"+rnd(.06,.12)+")";x.fill();
    x.lineWidth=rnd(2,5);x.strokeStyle="rgba(92,96,100,"+rnd(.14,.28)+")";x.stroke();
    wob(cx+rnd(-6,6),cy+rnd(-6,6),R*rnd(.65,.88),.1);x.lineWidth=1;x.strokeStyle="rgba(92,96,100,.10)";x.stroke();}
  // cincin cangkir (putus-putus), abu-abu
  {const cx=rnd(W*.1,W*.9),cy=rnd(H*.1,H*.9),R=rnd(38,66);wob(cx,cy,R,.04);x.fillStyle="rgba(120,124,128,.05)";x.fill();
   x.setLineDash([R*rnd(3,5),R*rnd(.12,.5)]);x.lineWidth=rnd(4,7);x.strokeStyle="rgba(96,100,104,.17)";x.stroke();x.lineWidth=1.2;x.strokeStyle="rgba(80,84,88,.26)";x.stroke();x.setLineDash([]);}
  soft(0);
  // bintik kecil abu-abu
  for(let i=0;i<210;i++){const a=r()*W,b=r()*H,s=rnd(1.5,8)*(r()<.1?2:1),q=x.createRadialGradient(a,b,0,a,b,s);
    q.addColorStop(0,"rgba(104,108,112,"+rnd(.2,.42)+")");q.addColorStop(.6,"rgba(110,114,118,.11)");q.addColorStop(1,"rgba(110,114,118,0)");x.fillStyle=q;x.beginPath();x.arc(a,b,s,0,7);x.fill();}
  // percikan abu-abu
  for(let i=0;i<5;i++){const a=r()*W,b=r()*H,s=rnd(2,7),n=3+((r()*6)|0);x.fillStyle="rgba(72,76,80,"+rnd(.18,.34)+")";x.beginPath();x.arc(a,b,s,0,7);x.fill();
    for(let k=0;k<n;k++){const an=r()*6.28,d=s+rnd(3,22);x.beginPath();x.arc(a+Math.cos(an)*d,b+Math.sin(an)*d,rnd(.6,2.2),0,7);x.fill();}}
  // area memudar / pucat
  for(let i=0;i<13;i++){const a=r()*W,b=r()*H,s=rnd(90,260),q=x.createRadialGradient(a,b,0,a,b,s);q.addColorStop(0,"rgba(240,243,243,"+rnd(.5,.78)+")");q.addColorStop(1,"rgba(240,243,243,0)");x.fillStyle=q;x.fillRect(a-s,b-s,s*2,s*2);}
  // tepi menggelap abu-abu
  [[0,0,70,0],[W,0,W-70,0],[0,0,0,60],[0,H,0,H-60]].forEach(e=>{const q=x.createLinearGradient(...e);q.addColorStop(0,"rgba(100,104,108,.38)");q.addColorStop(1,"rgba(100,104,108,0)");x.fillStyle=q;x.fillRect(0,0,W,H);});
  // lipatan
  for(let i=0;i<2;i++){const a=r()*W,b=r()*H,l=rnd(.4,.9)*W,an=rnd(-.5,.5);x.save();x.translate(a,b);x.rotate(an);x.lineWidth=1.2;x.strokeStyle="rgba(50,50,52,.2)";x.beginPath();x.moveTo(-l/2,0);for(let t=-l/2;t<l/2;t+=18)x.lineTo(t,(r()-.5)*1.6);x.stroke();x.translate(0,1.7);x.strokeStyle="rgba(255,255,255,.38)";x.beginPath();x.moveTo(-l/2,0);x.lineTo(l/2,0);x.stroke();x.restore();}
}
// lapisan aus di atas isi: noda abu-abu halus, tepi terkikis, goresan
function wearMore(x,W,H,r,top){
  const rnd=(a,b)=>a+r()*(b-a);
  const hq=(a,b,s)=>top&&b+s>H*.78&&b-s<H*.995&&a+s>60&&a-s<980; // zona tulisan tangan dibiarkan jelas
  for(let i=0;i<5;i++){const a=r()*W,b=r()*H,s=rnd(40,110);if(hq(a,b,s))continue;const q=x.createRadialGradient(a,b,0,a,b,s);q.addColorStop(0,"rgba(226,230,232,"+rnd(.05,.1)+")");q.addColorStop(1,"rgba(226,230,232,0)");x.fillStyle=q;x.fillRect(a-s,b-s,s*2,s*2);}
  for(let i=0;i<5;i++){const a=r()*W,b=r()*H,s=rnd(30,90);if(hq(a,b,s))continue;const q=x.createRadialGradient(a,b,0,a,b,s);q.addColorStop(0,"rgba(100,104,108,"+rnd(.04,.08)+")");q.addColorStop(.75,"rgba(100,104,108,.03)");q.addColorStop(1,"rgba(100,104,108,0)");x.fillStyle=q;x.fillRect(a-s,b-s,s*2,s*2);}
  for(let i=0;i<40;i++){const a=r()*W,b=r()*H;if(hq(a,b,3))continue;x.fillStyle="rgba(236,239,239,"+rnd(.25,.55)+")";x.fillRect(a,b,rnd(.8,2.4),rnd(.8,2));}
  for(let i=0;i<460;i++){const sd=(r()*4)|0,t=r(),d=r()*r()*14;let a,b;if(sd<2){a=t*W;b=sd?H-d:d;}else{b=t*H;a=sd===2?d:W-d;}
    x.fillStyle=r()<.55?"rgba(238,240,240,"+rnd(.25,.7)+")":"rgba(84,86,90,"+rnd(.1,.28)+")";x.fillRect(a,b,rnd(1,5),rnd(1,3));}
  for(let i=0;i<2;i++){const a=r()<.5?0:W,b=r()<.5?0:H,s=rnd(34,70),q=x.createRadialGradient(a,b,0,a,b,s);q.addColorStop(0,"rgba(236,239,239,.6)");q.addColorStop(1,"rgba(236,239,239,0)");x.fillStyle=q;x.fillRect(a-s,b-s,s*2,s*2);}
}
// teks kanvas: pudar + timbul (highlight, bayangan, tinta tipis)
function emb(x,fn){
  x.save();x.fillStyle="rgba(255,255,255,.5)";x.translate(.8,1);fn();x.restore();
  x.save();x.fillStyle="rgba(20,28,48,.1)";x.translate(-.5,-.6);fn();x.restore();
  x.save();x.fillStyle="rgba(12,20,40,1)";x.shadowColor="rgba(28,40,66,.25)";x.shadowBlur=.5;fn();x.restore();
}
function warpPaper(x,W,H,r){   // trigonometri dipindah ke tabel (suku sin-nya separable) -> loop piksel tanpa sin()
  const s=new Uint32Array(x.getImageData(0,0,W,H).data.buffer),d=new Uint32Array(W*H),p1=r()*6,p2=r()*6,p3=r()*6,p4=r()*6,A=16+r()*8,
  T=(n,f,o,fn)=>Float32Array.from({length:n},(_,i)=>fn(i*f+o)),S=Math.sin,C=Math.cos,
  X3=T(W,.008,p3,S),X17=T(W,.017,p4,S),Xs11=T(W,.011,p2,S),Xc11=T(W,.011,p2,C),Xs05=T(W,.05,0,S),Xc05=T(W,.05,0,C),
  Y1=T(H,.021,p1,S),Ys63=T(H,.063,0,S),Yc63=T(H,.063,0,C),Ys13=T(H,.013,p1,S),Yc13=T(H,.013,p1,C);
  for(let y=0,o=0;y<H;y++)for(let i=0;i<W;i++,o++){
    let sx=Math.round(i+Y1[y]*A+(Ys63[y]*Xc11[i]+Yc63[y]*Xs11[i])*A*.45+X3[i]*3),sy=Math.round(y+X17[i]*A*.7+(Xs05[i]*Yc13[y]+Xc05[i]*Ys13[y])*A*.3);
    sx=sx<0?0:sx>=W?W-1:sx;sy=sy<0?0:sy>=H?H-1:sy;d[o]=s[sy*W+sx];}
  x.putImageData(new ImageData(new Uint8ClampedArray(d.buffer),W,H),0,0);
}
function paper(c,r,off,wash){
  const[x,W,H]=sizeCv(c);
  if(PAPERIMG){
    x.fillStyle="#e6eaea";x.fillRect(0,0,W,H);
    const k=Math.max(W/PAPERIMG.width,H/PAPERIMG.height),dw=PAPERIMG.width*k,dh=PAPERIMG.height*k;
    x.drawImage(PAPERIMG,(W-dw)/2,-(dh-H)*off,dw,dh);
    x.fillStyle="rgba(238,242,243,"+wash+")";x.fillRect(0,0,W,H);
  }else{
    const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#e3e9ec");g.addColorStop(.5,"#d6e1e8");g.addColorStop(1,"#dfe5e8");x.fillStyle=g;x.fillRect(0,0,W,H);
  }
  const blot=(a,b,s,col)=>{const q=x.createRadialGradient(a,b,0,a,b,s);q.addColorStop(0,col+".07)");q.addColorStop(.7,col+".04)");q.addColorStop(.86,col+".08)");q.addColorStop(1,col+"0)");x.fillStyle=q;x.beginPath();const ph=r()*7;for(let t=0;t<6.29;t+=.07){const d=s*(.86+Math.sin(t*3+ph)*.07+Math.sin(t*7+ph*2)*.04+r()*.025);x.lineTo(a+Math.cos(t)*d,b+Math.sin(t)*d);}x.fill();};
  for(let i=0;i<3;i++)blot(r()*W,r()*H,40+r()*130,"rgba(100,104,108,");
  for(let i=0;i<140;i++){x.fillStyle="rgba(50,52,55,"+(.06+r()*.24)+")";x.beginPath();x.arc(r()*W,r()*H,r()*r()*3,0,7);x.fill();}
  x.lineWidth=.7;for(let i=0;i<220;i++){const a=r()*W,b=r()*H;x.strokeStyle="rgba(70,80,95,.16)";x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+r()*16-8,b+r()*16-8,a+r()*22-11,b+r()*22-11);x.stroke();}
  aging(x,W,H,r);warpPaper(x,W,H,r);
  const d=x.getImageData(0,0,W,H),p=d.data;for(let i=0;i<p.length;i+=4){const n=(r()-.5)*26;p[i]+=n;p[i+1]+=n;p[i+2]+=n;}x.putImageData(d,0,0);
  [[0,0,60,0],[W,0,W-60,0],[0,0,0,44],[0,H,0,H-44]].forEach(e=>{const q=x.createLinearGradient(...e);q.addColorStop(0,"rgba(70,74,78,.3)");q.addColorStop(1,"rgba(70,74,78,0)");x.fillStyle=q;x.fillRect(0,0,W,H);});
  return[x,W,H];
}
let painted="",paintTok=0;
const flip=()=>requestAnimationFrame(()=>{$(".book").classList.remove("pre");});   // tampil setelah canvas siap, tanpa animasi
   // jangan cat ulang kertas kalau kartu yang sama dibuka lagi
function paintBook(m){
  const key=[m.id,m.createdAt,m.username,m.name,m.game].join("|");if(painted===key){flip();return;}painted=key;IC=0;
  const r=rng(m.id||m.username||m.name),t=new Date(m.createdAt||Date.now());
  const date=String(t.getDate()).padStart(2,"0")+" "+MON[t.getMonth()].toUpperCase()+" "+t.getFullYear(),yr=t.getFullYear();
  const game=(m.game||"VIRTUAL").toUpperCase(),no=memNo(m);
  const[x,W,H]=paper($("#vc"),r,r()*.3,.34),j=k=>(r()-.5)*k;
  faded(x,W,H,r,.7,H*13,g=>{
  emb(g,()=>tx(g,"CERTIFIED CREW · MEMBERSHIP IDENTITY",144,50,400,16,1.6));
  g.font="400 17.5px Arial,Helvetica,sans-serif";
  const PL=["This card certifies that the bearer is a","registered member of SNPDRNK Virtual","Collective. It is issued for virtual avatars and","community use only and is not a","government identity or travel document."],PR=["Membership is personal to the account","holder. Keep your profile up to date and","respect fellow members. Est. 2022."],wR=Math.min(380,Math.max(...PR.map(l=>g.measureText(l).width)));
  g.save();g.translate(505-(144+588+wR)/2,213);   // blok paragraf dipindah ke tengah area stempel (kotak merah); stempel digambar sesudahnya jadi menimpa tulisan
  PL.forEach((l,i)=>emb(g,()=>g.fillText(l,144,92+i*23,420)));PR.forEach((l,i)=>emb(g,()=>g.fillText(l,588,92+i*23,380)));
  g.restore();
  perfo(g,no,46,H-30);
  });
  SK=1;   // skala stempel
  ink(x,r,862,169,.12+j(.06),210,150,(g,w,h)=>{g.lineWidth=5;g.strokeRect(8,8,w-16,h-16);tx(g,"NEW",w/2-12,h*.36,700,38,3);tx(g,"CREW",w/2+8,h*.68,700,38,3);});
  ink(x,r,292,247,-.035+j(.04),330,192,(g,w,h)=>{g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);g.lineWidth=2;g.strokeRect(20,20,w-40,h-40);tx(g,"SNPDRNK ENTRY",w/2,h*.32,700,25,2,270);tx(g,date,w/2,h*.55,700,35,1,270);tx(g,"ADMITTED",w/2,h*.78,400,22,3);});
  ink(x,r,592,263,j(.2),250,250,(g,w,h)=>{const c=w/2;[[118,5],[101,2],[61,2]].forEach(([R,L])=>{g.lineWidth=L;g.beginPath();g.arc(c,c,R,0,7);g.stroke();});
    arcText(g,"SNPDRNK · VIRTUAL · COLLECTIVE",c,c,81,Math.PI*.78,Math.PI*1.5,700,17);tx(g,"EST.",c,c-17,700,22,2);tx(g,"2022",c,c+17,700,34,1);});
  ink(x,r,352,389,.015+j(.03),330,192,(g,w,h)=>{g.lineWidth=6;rrp(g,8,8,w-16,h-16,36);g.stroke();tx(g,"CERTIFIED CREW",w/2,h*.43,700,30,2,290);tx(g,(game+" · SND").slice(0,24),w/2,h*.67,400,23,3,270);});
  ink(x,r,792,365,-.2+j(.05),250,160,(g,w,h)=>{g.lineWidth=5;g.beginPath();g.ellipse(w/2,h/2,118,72,0,0,7);g.stroke();g.lineWidth=2;g.beginPath();g.ellipse(w/2,h/2,106,61,0,0,7);g.stroke();tx(g,"ID · "+yr,w/2,h/2-13,700,30,2);tx(g,"MEMBER",w/2,h/2+23,700,25,2);});
  SK=1;
  faded(x,W,H,r,.7,H*13,g=>{g.textAlign="right";emb(g,()=>tx(g,"SND"+no.slice(-7),966,H-128,400,31,0));});
  wear($("#vw"),r,true);
  setTimeout(()=>{if(painted!==key)return;paper($("#dc"),r,.5+r()*.5,.58);wear($("#dw"),r,false);flip();},30);   // halaman 2 di frame berikutnya, UI tidak freeze
}

// ---- member card popup ----
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MONL=["January","February","March","April","May","June","July","August","September","October","November","December"];
let rkFor=null,RK=new Map();
function rankOf(m){if(rkFor!==MEMBERS||RK.size!==MEMBERS.length){rkFor=MEMBERS;RK=new Map(MEMBERS.slice().sort((p,q)=>(p.createdAt||0)-(q.createdAt||0)).map((x,i)=>[x.id,i+1]));}return RK.get(m.id)||1;}
const memNo=m=>"S22V02C2192"+String(m.no||rankOf(m)).padStart(4,"0");
const issue=t=>{const d=new Date(t||Date.now());return String(d.getDate()).padStart(2,"0")+" "+MON[d.getMonth()]+"/"+MONL[d.getMonth()]+" "+d.getFullYear();};
const mz=s=>String(s||"").toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Z0-9]+/g,"<").replace(/^<+|<+$/g,"");
const mrz=m=>("S<SNDCREW<<"+mz(m.username)+"<"+mz(m.name)).slice(0,44).padEnd(44,"<");
// tanda tangan: pendek -> diperbesar sampai ±kotak hijau (G); panjang -> dikecilkan, atau turun baris bila terlalu kecil; batas maksimal kotak hitam (M). Satuan cqw
const SG={g:[25.7,17.3],m:[47,19.6],base:7.2,min:5,lh:1.1,hEm:1.011,sin:.0698,cos:.9976};
let sgC=null;
function fitSig(){
  const el=$("#mSig"),t=(el.dataset.t||"").trim();if(!t)return;
  const c=sgC||(sgC=document.createElement("canvas").getContext("2d"));c.font='400 100px Thesignature,"Reenie Beanie",Caveat,"Segoe Script",cursive';
  const ew=q=>{const k=c.measureText(q);return(k.actualBoundingBoxLeft+k.actualBoundingBoxRight)/100||q.length*.4;};
  const size=(L,b)=>{const w=Math.max(...L.map(ew)),h=(L.length-1)*SG.lh+SG.hEm;return Math.min(b[0]/(w*SG.cos+h*SG.sin),b[1]/(h*SG.cos+w*SG.sin));};
  const pick=L=>Math.min(Math.max(SG.base,size(L,SG.g)),size(L,SG.m));
  const split=n=>{const W=t.split(/\s+/);if(W.length>=n){const T=Math.ceil(t.length/n),L=[""];W.forEach(x=>{const k=L.length-1;if(L[k]&&(L[k]+" "+x).length>T&&L.length<n)L.push(x);else L[k]=L[k]?L[k]+" "+x:x;});return L;}
    const T=Math.ceil(t.length/n);return Array.from({length:n},(_,i)=>t.slice(i*T,(i+1)*T)).filter(Boolean);};
  let L=[t],f=pick(L);
  if(f<SG.min&&t.length>1)for(let n=2;n<=3&&n<=t.length;n++){const L2=split(n),f2=pick(L2);if(f2>f){f=f2;L=L2;}}
  if(!(f>0))return;
  el.textContent=L.join("\n");el.style.fontSize=f.toFixed(2)+"cqw";
}
// topeng teks data passport: pola pudar halus berbeda tiap member (stabil untuk member yang sama)
const pmask=sd=>'url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='a' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='2' seed='8' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5 3.84' result='s'/><feTurbulence type='fractalNoise' baseFrequency='.035' numOctaves='2' seed='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.5' result='f'/><feComposite in='s' in2='f' operator='in' result='h'/><feTurbulence type='fractalNoise' baseFrequency='.028 .045' numOctaves='3' seed='"+sd+"' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3.2 2.504'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 .5' result='p'/><feComposite in='h' in2='p' operator='in'/></filter><rect width='100%' height='100%' filter='url(#a)'/></svg>")+'")';
function openM(m,step){
  const tok=++paintTok,bk=$(".book");CUR=m;bk.classList.add("pre");bk.style.setProperty("--pm",pmask(1+((rng(String(m.id||m.username||m.name||"x")+"~pudar")()*899)|0)));if(!step)lastFocus=document.activeElement;
  updatePos(m);
  avatar($("#mAv"),m);{const f=$("#mAv img");if(f){const g=f.cloneNode();g.className="glow";f.after(g);}}$("#mNo").textContent=memNo(m);
  const R=$("#mRows");R.textContent="";
  const add=(l,v,w)=>{const d=document.createElement("div"),i=document.createElement("i"),b=document.createElement("b");if(w)d.className="w";b.className="v";i.textContent=l;b.textContent=v||"—";d.append(i,b);R.appendChild(d);};
  const game=m.game||"";
  add("Name",cap(m.name),true);add("Username ["+(game.toUpperCase()||"GAME")+"]",m.username,true);add("Game",game,false);add("Nationality",m.country,false);
  add("Interest",(Array.isArray(m.interests)?m.interests:[]).join(" / "),true);add("Date of issue",issue(m.createdAt),true);
  {const q=$("#mQuote"),qt=(m.quote||"").trim();q.textContent=qt?"“"+qt+"”":"";q.className=qt.length>110?"l":qt.length>55?"m":"";}{const sg=$("#mSig");sg.dataset.t=first(cap(m.name));sg.textContent=sg.dataset.t;sg.style.fontSize="";}
  {const d=new Date(m.createdAt||Date.now()),ymd=String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");$("#mMrz").textContent=mrz(m)+"\n"+(mz(memNo(m))+"<SND"+ymd+"<"+mz(m.game)).slice(0,44).padEnd(44,"<");}
  const so=$("#mSoc");so.textContent="";
  if(hasSoc(m)){const sc=m.social,a=document.createElement("a");a.href=sc.platform==="instagram"?"https://www.instagram.com/"+sc.user:"https://www.tiktok.com/@"+sc.user;
    a.target="_blank";a.rel="noopener noreferrer";a.setAttribute("aria-label",sc.platform==="instagram"?"Instagram":"TikTok");
    a.innerHTML=SVG[sc.platform];a.appendChild(document.createTextNode("@"+sc.user));so.appendChild(a);}
  
  if(m.id&&m.id===MYID){const eb=document.createElement("button");eb.type="button";eb.className="ghost";eb.textContent="Edit my card";eb.onclick=()=>startEdit(m);so.appendChild(eb);}
  openOv($("#ov"));if(!step)$("#dlg").scrollTop=0;Promise.all([document.fonts.load('700 20px "Space Mono"'),document.fonts.load('400 20px "Space Mono"'),document.fonts.load("700 20px Caveat"),document.fonts.load("20px Thesignature"),paperReady].map(p=>p.catch(()=>0))).then(()=>{if(tok===paintTok&&isOn($("#ov"))){fitSig();paintBook(m);}});if(!step)$("#dlg").focus({preventScroll:true});
}
// ---- previous / next ----
let CUR=null;
function navList(m){   // urutan sama dengan daftar crew (ikut hasil pencarian)
  const all=sorted();let L=matching(all,$("#crewQ").value.trim().toLowerCase());
  if(!L.some(x=>x.id===m.id))L=all;
  return L.some(x=>x.id===m.id)?L:[m];}
function updatePos(m){const L=navList(m);$("#pNav").hidden=L.length<2;$("#pPos").textContent=(L.findIndex(x=>x.id===m.id)+1)+" / "+L.length;}
function stepM(d){if(!CUR)return;const L=navList(CUR);if(L.length<2)return;
  openM(L[(L.findIndex(x=>x.id===CUR.id)+d+L.length)%L.length],true);}
$("#pPrev").onclick=()=>stepM(-1);$("#pNext").onclick=()=>stepM(1);
let swX=null,swY=0;   // geser kartu di HP
$(".book").addEventListener("touchstart",e=>{swX=e.touches.length===1?e.touches[0].clientX:null;swY=e.touches[0].clientY;},{passive:true});
$(".book").addEventListener("touchend",e=>{if(swX===null)return;const t=e.changedTouches[0],dx=t.clientX-swX,dy=t.clientY-swY;swX=null;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)stepM(dx<0?1:-1);},{passive:true});

function closeM(){closeOv($("#ov"));if(lastFocus&&lastFocus.focus)lastFocus.focus();}
$("#mx").onclick=closeM;
$("#ov").addEventListener("pointerdown",e=>{if(e.target.id==="ov")closeM();});
document.addEventListener("keydown",e=>{if(!isOn($("#ov"))||isOn($("#aov")))return;
  if(e.key==="Escape")closeM();else if(e.key==="ArrowLeft")stepM(-1);else if(e.key==="ArrowRight")stepM(1);else if(e.key==="Tab")trap(e,$("#dlg"),"button,a");});

let PAPERIMG=null;   // tekstur kertas paspor
const paperReady=new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=PAPER;}).then(i=>{PAPERIMG=i;}).catch(()=>{});

$("#viewCard").onclick=()=>{if(LAST)openM(LAST);};

// ---- backend (Supabase) ----
const mapRow=r=>({id:r.id,no:r.no,name:r.name,username:r.username,country:r.country,cc:r.cc,game:r.game,interests:r.interests||[],quote:r.quote,...("why" in r&&{why:r.why}),pic:r.pic,social:r.social,createdAt:Date.parse(r.created_at)||Date.now()});
function offline(t){DB=null;$("#crewState").textContent=t||"";renderCrew();}
let RT=null,rtT=0,curId;
const PUB="id,no,name,username,country,cc,game,interests,quote,pic,social,created_at";
let loadP=null,again=false,lastSig="",lastLoad=0;
function loadCrew(){if(!sb)return;if(loadP){again=true;return loadP;}   // satu request pada satu waktu
  return loadP=(async()=>{do{again=false;
    const {data,error}=await sb.from("members").select(PUB).order("created_at",{ascending:true});   // tanpa kolom "why" milik orang lain
    if(error){console.error("crew load:",error);$("#crewState").textContent="Couldn’t load the crew list ("+(error.message||error.code)+").";break;}
    lastLoad=Date.now();const sig=JSON.stringify(data);if(sig===lastSig)continue;lastSig=sig;   // data sama -> tidak render ulang
    MEMBERS=data.map(mapRow);const me=MEMBERS.find(x=>x.id===MYID);
    if(me&&AUTH){ME={...ME,...me};LAST=ME;fillHolder(ME);}
    renderCrew();updateNav();}while(again);})().finally(()=>{loadP=null;});}
function startRealtime(){if(RT||!sb)return;try{RT=sb.channel("members-live").on("postgres_changes",{event:"*",schema:"public",table:"members"},()=>{clearTimeout(rtT);rtT=setTimeout(loadCrew,400);}).subscribe();}catch(_){}}
function fillHolder(m){if(!m)return;avatar($("#hAv"),m);$("#dn").textContent=cap(m.name);$("#hMeta").textContent=(m.game||"")+" / "+(m.country||"");$("#hNo").textContent=memNo(m);$("#hQuote").textContent=m.quote?"“"+m.quote+"”":"";}
function showMine(){if(!ME)return;fillHolder(ME);if(!EDIT)$("#join").classList.add("sent");$("#crew").hidden=false;}
async function onSession(session){
  const u=session&&session.user,id=u?u.id:null;
  if(id===curId)return;curId=id;
  if(!u){AUTH=null;MYID=null;ME=null;LAST=null;EDIT=null;KEEP=null;
    $("#join").classList.remove("sent");closeForm();$("#cancelEdit").hidden=true;$("#submit").firstChild.textContent="Submit ";
    updateNav();refreshAuth();loadCrew();return;}
  AUTH={id,name:cap((u.user_metadata&&(u.user_metadata.full_name||u.user_metadata.name))||(u.email||"").split("@")[0]),email:u.email||null};MYID=id;
  try{const {data}=await sb.from("members").select("*").eq("id",id).maybeSingle();ME=data?mapRow(data):null;}catch(_){ME=null;}
  LAST=ME;
  if(ME)showMine();
  loadCrew();
  updateNav();refreshAuth();
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&sb&&Date.now()-lastLoad>6e4)loadCrew();});
const initP=(async()=>{
  if(!CFG){BK="off";offline("Backend not connected — sign-ups are kept on this device only.");return;}
  try{
    const {createClient}=await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm");
    sb=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);DB=sb;BK="on";
    sb.auth.onAuthStateChange((_e,session)=>{setTimeout(()=>onSession(session),0);});
    const {data}=await sb.auth.getSession();await onSession(data.session);startRealtime();
  }catch(e){BK="off";offline("Couldn’t reach the server. Reload the page to try again.");}
})();

// ---- submit / edit ----
$("#submit").onclick=async()=>{
  await initP;
  if(!ME&&!EDIT&&!agreed()){openTnc(()=>$("#submit").click());return;}   // anggota baru wajib setuju dulu
  if(sb&&!AUTH){stashDraft();openAuth("up");return;}
  const bad=[];const mark=(k,c)=>{if(c){const el=document.querySelector(`[data-f=${k}]`);el.classList.add("bad");bad.push(el);}};
  mark("name",!$("#name").value.trim());mark("username",!$("#uname").value.trim());
  mark("game",!S.game||(S.game.startsWith("Other")&&!$("#gameT").value.trim()));
  mark("country",!S.country);
  mark("interest",!S.interest.size||(S.interest.has("Other")&&!$("#intT").value.trim()));
  if(!S.file&&!KEEP)$("#picE").textContent="Upload your profile picture (max 5 MB).";
  mark("pic",!S.file&&!KEEP);mark("quote",!$("#quote").value.trim());mark("why",!$("#why").value.trim());
  if(bad.length){bad[0].scrollIntoView({behavior:"smooth",block:"center"});return;}
  finish(collect());
};
async function finish(data){
  const btn=$("#submit"),msg=$("#subE");msg.textContent="";btn.disabled=true;
  try{
    const editing=!!EDIT,pic=S.file?await toData(S.file):KEEP;
    const row={name:cap(data.name),username:data.username,country:data.country,cc:data.cc,game:data.game,interests:data.interests,quote:data.quote,why:data.why,pic,social:data.social};
    let m;
    if(sb){
      const {data:r,error}=await sb.from("members").upsert({id:AUTH.id,...row},{onConflict:"id"}).select().single();
      if(error)throw error;m=mapRow(r);
    }else{
      const id=editing?EDIT.id:"m_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
      m={id,...row,createdAt:editing?(EDIT.createdAt||Date.now()):Date.now(),no:editing?(EDIT.no||rankOf(EDIT)):Math.max(0,MEMBERS.length,...MEMBERS.map(x=>x.no||0))+1};
    }
    const i=MEMBERS.findIndex(x=>x.id===m.id);if(i>=0)MEMBERS[i]=m;else MEMBERS.push(m);
    MYID=m.id;ME=m;LAST=m;EDIT=null;KEEP=null;
    $("#submit").firstChild.textContent="Submit ";$("#cancelEdit").hidden=true;
    $("#crew").hidden=false;renderCrew();updateNav();if(sb){startRealtime();loadCrew();}
    fillHolder(m);$("#join").classList.add("sent");$("#join").scrollIntoView({behavior:"smooth",block:"start"});
  }catch(e){
    msg.textContent=e&&e.message==="img"?"We couldn’t process your image. Try another file.":"We couldn’t save your card"+(e&&e.message?" ("+e.message+")":"")+". Please try again.";
  }
  btn.disabled=false;
}
function startEdit(m){
  m=(m&&ME&&m.id===ME.id?ME:m)||ME||LAST;if(!m)return;
  if(isOn($("#ov")))closeM();
  fillForm(m);EDIT=m;KEEP=m.pic;$("#join").classList.remove("sent");openForm(false);
  const pv=$("#prev");pv.textContent="";if(okPic(m.pic)){const i=new Image();i.src=m.pic;i.alt="Current profile picture";pv.appendChild(i);}else pv.textContent="No image";
  $("#submit").firstChild.textContent="Save changes ";$("#cancelEdit").hidden=false;
  $("#join").scrollIntoView({behavior:"smooth",block:"start"});
}
$("#cancelEdit").onclick=()=>{EDIT=null;KEEP=null;resetForm();$("#submit").firstChild.textContent="Submit ";$("#cancelEdit").hidden=true;if(ME||LAST)$("#join").classList.add("sent");};
$("#editMe").onclick=()=>startEdit();

// ---- sign in / sign up ----
let aTab="in",lastFA=null;
const btnEl=(label,cls,fn)=>{const b=mk("button",cls);b.type="button";if(cls==="btn"){b.append(document.createTextNode(label+" "));b.appendChild(mk("i",null,"→"));}else b.textContent=label;b.onclick=fn;return b;};
function updateNav(){document.body.classList.toggle("member",!!ME);const b=$("#navAuth");b.textContent=AUTH?(first(ME&&ME.name)||first(AUTH.name)||"Account"):"Sign in";b.classList.toggle("in",!!AUTH);}
function acct(){const a=mk("div","acc"),i=mk("i",null,(first(AUTH.name)[0]||"@").toUpperCase()),d=mk("div"),b=mk("b",null,AUTH.name||"Your account"),s=mk("span",null,AUTH.email||"");d.append(b,s);a.append(i,d);return a;}
const redirect=()=>location.origin+location.pathname;
async function signOut(){clearAgree();try{if(sb)await sb.auth.signOut();}catch(_){}curId=undefined;await onSession(null);resetForm();closeAuth();}
function openAuth(t){lastFA=document.activeElement;renderAuth(t||"in");openOv($("#aov"));$("#adlg").focus();}
function closeAuth(){closeOv($("#aov"));if(lastFA&&lastFA.focus)lastFA.focus();}
const refreshAuth=()=>{if(isOn($("#aov"))&&!$("#aBody").querySelector("input:focus"))renderAuth(aTab);};
function goForm(){closeAuth();withTnc(()=>{openForm(false);setTimeout(()=>$("#join").scrollIntoView({behavior:"smooth",block:"start"}),180);setTimeout(()=>$("#name").focus({preventScroll:true}),700);});}
const authMsg=e=>{const m=String(e&&e.message||e||"");
  if(/invalid login/i.test(m))return"Wrong email or password.";
  if(/not confirmed/i.test(m))return"Please confirm your email first — check your inbox.";
  if(/already registered/i.test(m))return"This email already has an account. Try signing in.";
  if(/password/i.test(m)&&/6/.test(m))return"Password must be at least 6 characters.";
  if(/rate limit|too many/i.test(m))return"Too many attempts. Please wait a moment.";
  return m||"Something went wrong. Please try again.";};
function renderAuth(tab){
  aTab=tab;$("#tIn").setAttribute("aria-pressed",tab==="in");$("#tUp").setAttribute("aria-pressed",tab==="up");$(".tabs").hidden=!!AUTH;
  const B=$("#aBody");B.textContent="";
  const h=mk("h3",null,AUTH?"Your account":tab==="in"?"Member sign in":"Create your card");h.id="aT";B.appendChild(h);
  if(BK==="pending"){B.appendChild(mk("p",null,"Connecting…"));return;}
  if(BK!=="on"){B.appendChild(mk("p",null,"Sign-in isn’t available right now. Please reload the page and try again."));return;}
  if(AUTH){
    B.appendChild(acct());const acts=mk("div","acts");
    if(ME){B.appendChild(mk("p",null,cap(ME.name)+" · "+memNo(ME)));
      acts.append(btnEl("My card","btn",()=>{closeAuth();setTimeout(()=>openM(ME),220);}),btnEl("Edit my card","ghost",()=>{closeAuth();startEdit(ME);}),btnEl("Sign out","ghost",signOut));}
    else{B.appendChild(mk("p",null,"No member card on this account yet."));acts.append(btnEl("Create my card","btn",goForm),btnEl("Sign out","ghost",signOut));}
    B.appendChild(acts);return;}
  B.appendChild(mk("p",null,tab==="in"?"Sign in to open your card or edit it.":"Membership is linked to your account, so you can come back and edit your card any time."));
  const em=mk("p","msg");em.setAttribute("role","alert");
  const g=mk("button","btn gbtn");g.type="button";g.append(document.createTextNode("Continue with Google "),mk("i",null,"G"));
  g.onclick=async()=>{em.textContent="";g.disabled=true;stashDraft();
    try{const {error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:redirect()}});if(error)throw error;}
    catch(e){em.textContent=authMsg(e);g.disabled=false;}};
  B.append(g,mk("div","or","or use email"));
  const f=mk("form");f.noValidate=true;
  const e1=mk("input");e1.type="email";e1.placeholder="Email";e1.autocomplete="email";e1.setAttribute("aria-label","Email");
  const e2=mk("input");e2.type="password";e2.placeholder="Password (min. 6 characters)";e2.autocomplete=tab==="in"?"current-password":"new-password";e2.setAttribute("aria-label","Password");
  const go=mk("button","btn");go.type="submit";go.append(document.createTextNode((tab==="in"?"Sign in":"Create account")+" "),mk("i",null,"→"));
  const row=mk("div","acts");row.appendChild(go);f.append(e1,e2,row,em);
  f.onsubmit=async ev=>{ev.preventDefault();em.textContent="";
    const mail=e1.value.trim(),pw=e2.value;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){em.textContent="Enter a valid email.";e1.focus();return;}
    if(pw.length<6){em.textContent="Password must be at least 6 characters.";e2.focus();return;}
    go.disabled=true;
    try{
      if(tab==="in"){const {error}=await sb.auth.signInWithPassword({email:mail,password:pw});if(error)throw error;}
      else{const {data,error}=await sb.auth.signUp({email:mail,password:pw,options:{emailRedirectTo:redirect()}});if(error)throw error;
        if(data.user&&data.user.identities&&!data.user.identities.length)throw new Error("User already registered");
        if(!data.session){em.textContent="Almost there — check your email to confirm your account, then sign in.";go.disabled=false;return;}
        await onSession(data.session);goForm();}
    }catch(err){em.textContent=authMsg(err);}
    go.disabled=false;};
  B.appendChild(f);
}
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>renderAuth(b.dataset.t));
$("#navAuth").onclick=()=>openAuth("in");$("#ax").onclick=closeAuth;
$("#aov").addEventListener("pointerdown",e=>{if(e.target.id==="aov")closeAuth();});
document.addEventListener("keydown",e=>{if(!isOn($("#aov")))return;
  if(e.key==="Escape")closeAuth();else if(e.key==="Tab")trap(e,$("#adlg"),"button,input");});

document.querySelectorAll(".stampimg").forEach(i=>{i.src=STAMP;});
$("#crew").hidden=false;
document.head.append(Object.assign(document.createElement("link"),{rel:"apple-touch-icon",href:$("link[rel=icon]").href}));
restoreDraft();
renderCrew();

let leaveT;
addEventListener("click",e=>{const a=e.target.closest("a[href]");
  if(!a||a.target||a.hasAttribute("download")||a.getAttribute("href")[0]==="#"||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  e.preventDefault();document.documentElement.classList.add("leaving");clearTimeout(leaveT);leaveT=setTimeout(()=>location.href=a.href,700);});
addEventListener("pageshow",e=>{if(e.persisted)document.documentElement.classList.remove("leaving");});


// ===== SAVE CARD: 2 jenis (passport & kartu story) -> PNG =====
const IMG=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
const nap=()=>new Promise(r=>setTimeout(r,0));
function dlCanvas(c,name){return new Promise(res=>c.toBlob(b=>{if(!b){res(false);return;}const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);res(true);},"image/png"));}
const fname=(m,k)=>"snpdrnk-"+k+"-"+(mz(m.username||m.name||"member").toLowerCase().replace(/</g,"-")||"member")+".png";
function fx(g,v){try{g.filter=v;}catch(_){}}
function recolor(im,w,h,col,al){const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.drawImage(im,0,0,w,h);g.globalCompositeOperation="source-in";g.fillStyle=col;g.fillRect(0,0,w,h);g.globalAlpha=al;return c;}
function cover(g,im,x,y,w,h,top){const k=Math.max(w/im.width,h/im.height),dw=im.width*k,dh=im.height*k;g.drawImage(im,x+(w-dw)/2,top?y:y+(h-dh)/2,dw,dh);}

// --- gambar teks DOM apa adanya (per huruf, posisi persis seperti di layar) ---
function domText(g,el,box,s,mul){
  const cs=getComputedStyle(el),tf=cs.transform,old=el.style.transform;
  let M=null,ox=0,oy=0;
  if(tf&&tf!=="none"){M=new DOMMatrix(tf);el.style.transform="none";}
  const er=el.getBoundingClientRect(),tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),rg=document.createRange();
  if(M){const o=cs.transformOrigin.split(" ").map(parseFloat);ox=er.left-box.left+(o[0]||0);oy=er.top-box.top+(o[1]||0);}
  const up=cs.textTransform==="uppercase",px=parseFloat(cs.fontSize);
  g.save();g.scale(s,s);
  if(M){g.translate(ox,oy);g.transform(M.a,M.b,M.c,M.d,M.e,M.f);g.translate(-ox,-oy);}
  g.font=cs.fontStyle+" "+cs.fontWeight+" "+px+"px "+cs.fontFamily;g.fillStyle=cs.color;g.textBaseline="alphabetic";
  g.globalAlpha=parseFloat(cs.opacity)*(mul?mul:1);
  const asc=g.measureText("Mg").fontBoundingBoxAscent||px*.9;
  let n;while((n=tw.nextNode())){const t=n.nodeValue;for(let i=0;i<t.length;i++){if(/\s/.test(t[i]))continue;rg.setStart(n,i);rg.setEnd(n,i+1);const r=rg.getBoundingClientRect();
    if(!r.width||r.bottom>er.bottom+2||r.right>er.right+4)continue;   // teks terpotong (line-clamp)
    g.fillText(up?t[i].toUpperCase():t[i],r.left-box.left,r.top-box.top+asc);}}
  g.restore();if(M)el.style.transform=old;
}

// --- 1) PASSPORT: dua halaman (visa + data) ditumpuk, pakai canvas kertas yang sudah ada ---
async function savePassport(m){
  const bk=$(".book");if(!bk)return false;if(painted!==[m.id,m.createdAt,m.username,m.name,m.game].join("|"))return false;
  const bw=bk.getBoundingClientRect().width,OW=1400,s=OW/bw,pages=[$("#vp"),$("#dp")];
  const H=Math.round(pages.reduce((a,p)=>a+p.getBoundingClientRect().height,0)*s),out=document.createElement("canvas");out.width=OW;out.height=H;
  const g=out.getContext("2d");let y=0;
  const stamp=await IMG(STAMP);
  for(const [i,pg] of pages.entries()){
    const pr=pg.getBoundingClientRect(),ph=Math.round(pr.height*s),c=document.createElement("canvas");c.width=OW;c.height=ph;const p=c.getContext("2d");
    p.fillStyle="#dde3e4";p.fillRect(0,0,OW,ph);
    p.drawImage(pg.querySelector(".bg"),0,0,OW,ph);
    const sel=i?".dh .brand,.meta i,.meta b,.pf i,.pf b,.sig,.mrz":".hq p";
    pg.querySelectorAll(sel).forEach(el=>{p.globalCompositeOperation="multiply";fx(p,i&&!el.matches(".sig")?"blur("+(.4*s*.5)+"px)":"none");domText(p,el,pr,s,i&&!el.matches(".sig,.brand")?.9:1);});
    fx(p,"none");p.globalCompositeOperation="source-over";
    if(i){ // foto
      const pc=pg.querySelector(".pic"),im=pc.querySelector("img:not(.glow)"),r=pc.getBoundingClientRect(),x=(r.left-pr.left)*s,yy=(r.top-pr.top)*s,w=r.width*s,h=r.height*s,rad=.006*bw*s;
      p.save();p.fillStyle="#c9d0d4";p.fillRect(x,yy,w,h);if(im){p.beginPath();p.roundRect?p.roundRect(x,yy,w,h,rad):p.rect(x,yy,w,h);p.clip();fx(p,"saturate(.42) contrast(.96) brightness(1.06) sepia(.08)");cover(p,im,x,yy,w,h,true);fx(p,"none");}p.restore();
      p.strokeStyle="rgba(225,232,236,.8)";p.lineWidth=.005*bw*s;p.strokeRect(x-.0025*bw*s,yy-.0025*bw*s,w+.005*bw*s,h+.005*bw*s);
    }else if(stamp){ // stempel iblis merah di halaman visa
      const st=pg.querySelector(".stampimg"),r=st.getBoundingClientRect(),w=.112*bw*s,h=w*stamp.height/stamp.width,cx=(r.left+r.width/2-pr.left)*s,cy=(r.top+r.height/2-pr.top)*s;
      p.save();p.translate(cx,cy);p.rotate(9*Math.PI/180);p.globalCompositeOperation="multiply";p.globalAlpha=.6;p.drawImage(recolor(stamp,Math.round(w),Math.round(h),"rgb(176,48,42)",1),-w/2,-h/2);p.restore();
    }
    p.drawImage(pg.querySelector(".wear"),0,0,OW,ph);
    g.save();g.beginPath();const R=.026*bw*s;
    if(g.roundRect)g.roundRect(0,y,OW,ph,i?[3,3,R,R]:[R,R,3,3]);else g.rect(0,y,OW,ph);g.clip();g.drawImage(c,0,y);g.restore();
    y+=ph;await nap();
  }
  return dlCanvas(out,fname(m,"passport"));
}

// --- 2) KARTU STORY 1080x1920 (gaya kartu gelap) ---
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function sp(g,t,x,y,ls,al){g.textAlign=al||"left";if("letterSpacing" in g)g.letterSpacing=ls+"px";g.fillText(t,x,y);if("letterSpacing" in g)g.letterSpacing="0px";}
function fitTxt(g,t,w){while(t.length>1&&g.measureText(t).width>w)t=t.slice(0,-1);return t;}
function wrapTxt(g,t,w,max){const W=t.split(/\s+/),L=[""];W.forEach(x=>{const k=L.length-1,c=L[k]?L[k]+" "+x:x;if(g.measureText(c).width<=w||!L[k])L[k]=c;else L.push(x);});
  if(L.length>max){L.length=max;L[max-1]=fitTxt(g,L[max-1]+"…",w).replace(/…?$/,"…");}return L;}
async function saveStory(m){
  const W=1080,H=1920,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),r=rng(m.id||m.username||m.name||"x");
  await Promise.all([document.fonts.load('900 40px Archivo'),document.fonts.load('400 30px "Space Mono"'),document.fonts.load('700 30px "Space Mono"'),document.fonts.load('italic 400 24px Inter'),document.fonts.load('500 36px Inter')].map(p=>p.catch(()=>0)));
  // latar: gradasi gelap + tulisan pudar + grain
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#0f1011");bg.addColorStop(.45,"#232426");bg.addColorStop(1,"#4a4d50");g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.save();g.globalAlpha=.07;g.fillStyle="#fff";g.font="900 150px Archivo";g.textAlign="center";
  for(let i=0;i<9;i++){g.save();g.translate(W/2+(r()-.5)*160,100+i*230);g.rotate((r()-.5)*.25);g.fillText(i%2?"VIRTUAL COLLECTIVE":"SNPDRNK",0,0);g.restore();}g.restore();
  const grain=(a,n,sz)=>{g.save();g.globalAlpha=a;for(let i=0;i<n;i++){g.fillStyle=r()<.5?"#fff":"#000";g.fillRect(r()*W,r()*H,sz,sz);}g.restore();};grain(.05,26000,2);
  // kartu
  const X=40,Y=300,CW=1000,CH=1310;
  g.save();g.shadowColor="rgba(0,0,0,.6)";g.shadowBlur=90;g.shadowOffsetY=40;rr(g,X,Y,CW,CH,56);const cg=g.createLinearGradient(0,Y,0,Y+CH);cg.addColorStop(0,"#434446");cg.addColorStop(.3,"#2c2d2f");cg.addColorStop(1,"#1e1f21");g.fillStyle=cg;g.fill();g.restore();
  g.save();rr(g,X,Y,CW,CH,56);g.clip();g.globalAlpha=.05;g.fillStyle="#fff";g.font="900 120px Archivo";g.textAlign="center";
  for(let i=0;i<6;i++){g.save();g.translate(X+CW/2,Y+120+i*230);g.rotate((r()-.5)*.3);g.fillText("SNPDRNK",0,0);g.restore();}g.restore();
  g.save();rr(g,X+1,Y+1,CW-2,CH-2,55);g.strokeStyle="rgba(255,255,255,.08)";g.lineWidth=2;g.stroke();g.restore();
  // header
  g.fillStyle="#f1f2f3";g.font="900 42px Archivo";sp(g,"SNPDRNK VIRTUAL",85,372,-1);sp(g,"COLLECTIVE®",85,416,-1);
  g.fillStyle="#9a9ea2";g.font="400 22px 'Space Mono'";sp(g,"CERTIFIED CREW",85,458,6);
  g.fillStyle="#9a9ea2";g.font="italic 400 24px Inter";sp(g,"Member No.",996,350,0,"right");
  g.fillStyle="#f1f2f3";g.font="700 34px 'Space Mono'";sp(g,memNo(m),996,390,0,"right");
  // foto
  const pic=okPic(m.pic)?await IMG(m.pic):null;g.save();rr(g,84,500,340,453,16);g.clip();g.fillStyle="#3a3c3f";g.fillRect(84,500,340,453);
  if(pic)cover(g,pic,84,500,340,453,true);else{g.fillStyle="#8a8f94";g.font="700 120px Archivo";sp(g,"?",254,760,0,"center");}g.restore();
  // data
  const rows=[["Name",cap(m.name)],["Username ["+((m.game||"GAME").toUpperCase())+"]",m.username],["Game",m.game],["Nationality",m.country],["Interest",(Array.isArray(m.interests)?m.interests:[]).join(" / ")],["Date of issue",issue(m.createdAt)]];
  rows.forEach(([l,v],i)=>{const y=520+i*98;g.fillStyle="#9a9ea2";g.font="italic 400 23px Inter";sp(g,l,501,y,0);g.fillStyle="#f1f2f3";g.font="400 31px 'Space Mono'";sp(g,fitTxt(g,String(v||"—").toUpperCase(),500),501,y+36,0);});
  // stempel iblis
  const st=await IMG(STAMP);if(st){const w=210,h=w*st.height/st.width;g.save();g.translate(400,950);g.rotate(-.12);g.globalAlpha=.92;g.drawImage(recolor(st,Math.round(w),Math.round(h),"rgb(190,32,32)",1),-w/2,-h/2);g.restore();}
  // quote
  const q=(m.quote||"").trim();if(q){g.fillStyle="#9a9ea2";g.font="italic 400 24px Inter";sp(g,"Quote",996,1130,0,"right");g.fillStyle="#f1f2f3";g.font="500 38px Inter";
    wrapTxt(g,"“"+q+"”",780,3).forEach((l,i)=>sp(g,l,996,1172+i*48,0,"right"));}
  // sosial
  if(hasSoc(m)){const sc=m.social,ic=await IMG("data:image/svg+xml,"+encodeURIComponent(SVG[sc.platform].replace(/currentColor/g,"#f1f2f3").replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')));
    if(ic)g.drawImage(ic,86,1400,42,42);g.fillStyle="#f1f2f3";g.font="400 30px 'Space Mono'";sp(g,"@"+sc.user,145,1432,0);}
  // MRZ
  g.fillStyle="rgba(255,255,255,.07)";rr(g,60,1480,960,104,20);g.fill();g.fillStyle="#d3d6d8";g.font="400 33px 'Space Mono'";sp(g,mrz(m),85,1543,0);
  return dlCanvas(c,fname(m,"card"));
}

// --- tombol ---
let saving=false;
async function doSave(kind,btn){
  if(saving||!CUR)return;saving=true;const t=btn.textContent;btn.textContent="Saving…";btn.disabled=true;
  try{const ok=kind==="passport"?await savePassport(CUR):await saveStory(CUR);if(!ok)btn.textContent="Try again";else btn.textContent="Saved ✓";}
  catch(e){console.error(e);btn.textContent="Failed";}
  setTimeout(()=>{btn.textContent=t;btn.disabled=false;saving=false;},1600);
}
$("#savePass").onclick=e=>doSave("passport",e.currentTarget);
$("#saveCard").onclick=e=>doSave("card",e.currentTarget);

(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const exh=t=>esc(t||'').replace(/\\n|\n/g,'<br>');
const L='কখগঘ',S={bn:'বাংলা',en:'English',math:'গণিত',gk:'সাধারণ জ্ঞান'},LV=['স্কুল ও সমপর্যায়','স্কুল-২','কলেজ'];
const MON=['জানু','ফেব্রু','মার্চ','এপ্রি','মে','জুন','জুলা','আগ','সেপ্টে','অক্টো','নভে','ডিসে'];
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const IC={doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',arr:'<path d="M5 12h14M13 6l6 6-6 6"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',eyeoff:'<path d="M3 3l18 18M10.6 5.1A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',chk:'<path d="M5 12l5 5L20 7"/>',go:'<path d="M9 6l6 6-6 6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',mix:'<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'};
const svg=(k,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const go=`<span class="go">${svg('go',20)}</span>`;
const ord=n=>bn(n)+(n==2||n==3?'য়':n==4?'র্থ':n==6?'ষ্ঠ':n<=10?'ম':'তম');

/* local progress */
let D;try{D=JSON.parse(localStorage.getItem('cntrca')||'{}')}catch(e){D={}}
D.st=D.st||{};D.mis=(D.mis||[]).map(String);D.bm=(D.bm||[]).map(String);D.hist=D.hist||[];
const save=()=>{try{localStorage.setItem('cntrca',JSON.stringify(D))}catch(e){}};
const isBm=id=>D.bm.includes(id);
const acc=s=>{const t=D.st[s];return t&&t.r+t.w?Math.round(t.r/(t.r+t.w)*100):null};
const totals=()=>{let r=0,w=0;Object.values(D.st).forEach(t=>{r+=t.r;w+=t.w});return{r,w,n:r+w,p:r+w?Math.round(r/(r+w)*100):0}};
let refresh=()=>{};

/* ui */
const tEl=document.createElement('div');tEl.className='toast';tEl.setAttribute('role','status');document.body.append(tEl);let tT;
function toast(m){tEl.textContent=m;tEl.classList.add('show');clearTimeout(tT);tT=setTimeout(()=>tEl.classList.remove('show'),2400)}
const chips=(el,items,cur,fn)=>{el.innerHTML=items.map(([k,n])=>`<button data-k="${k}" aria-pressed="${k===cur}">${n}</button>`).join('');
el.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',el).forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.k)}};
const ov=$('#ov'),sheet=$('.sheet');let tick=null;
function open(t,body,foot,short){clearInterval(tick);$('#ovt').textContent=t;$('#ovb').innerHTML=body;$('#ovf').innerHTML=foot||'';$('#ovf').hidden=!foot;$('#tm').hidden=true;sheet.classList.toggle('short',!!short);ov.classList.add('open');document.body.style.overflow='hidden';$('#ovb').scrollTop=0;$('#ovb').onclick=null;$('#ovf').onclick=null}
function close(){clearInterval(tick);ov.classList.remove('open');document.body.style.overflow='';refresh()}
$('#ovx').onclick=close;ov.onclick=e=>{if(e.target===ov)close()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('open'))close()});
const onC=fn=>{$('#ovf').onclick=e=>{if(e.target.closest('[data-c]'))close();else fn&&fn(e)}};
function premium(){open('প্রিমিয়াম ফিচার','<p>এটি প্রিমিয়াম সদস্যদের জন্য। প্রিমিয়ামে পাবেন সব প্র্যাকটিস প্রশ্ন, সব মডেল টেস্ট আর সব স্টাডি ম্যাটেরিয়ালস।</p>','<button class="btn soft" data-c>পরে</button><span class="grow"></span><a class="btn gold" href="premium.html">প্রিমিয়াম দেখুন</a>',true);onC()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bm]');if(!b)return;e.stopPropagation();const id=b.dataset.bm;
D.bm=isBm(id)?D.bm.filter(x=>x!==id):[...D.bm,id];save();toast(isBm(id)?'বুকমার্কে রাখা হয়েছে':'বুকমার্ক থেকে সরানো হয়েছে');$$('[data-bm]').forEach(s=>s.dataset.bm===id&&s.classList.toggle('on',isBm(id)))},true);

/* account button */
const hb=document.createElement('button');hb.className='hb';hb.id='acct';hb.setAttribute('aria-label','অ্যাকাউন্ট');hb.innerHTML=svg('user',21);
$('header .wrap').insertBefore(hb,$('header .wrap a.hb'));
function acctUI(){const u=CNT.user;hb.innerHTML=u?`<span style="font-weight:700;color:var(--g)">${esc((u.name||u.email||'?').trim()[0])}</span>`:svg('user',21);hb.style.borderColor=u?'var(--g)':''}
hb.onclick=async()=>{await CNT.ready();const u=CNT.user;
if(!u){open('লগইন',`<p style="margin-top:0">লগইন করলে প্রিমিয়াম কিনতে ও আপনার অ্যাকাউন্টে প্রিমিয়াম ব্যবহার করতে পারবেন।</p>${CNT.live?'':'<p class="banner">ডেমো মোড: Google ছাড়াই ডেমো অ্যাকাউন্টে লগইন হবে।</p>'}`,`<button class="btn soft" data-c>পরে</button><span class="grow"></span><button class="btn" data-l>Google দিয়ে লগইন</button>`,true);
onC(async e=>{if(!e.target.closest('[data-l]'))return;try{await CNT.login();acctUI();close();toast('লগইন হয়েছে');location.reload()}catch(err){toast('লগইন হয়নি, আবার চেষ্টা করুন')}});return}
const p=CNT.profile||{};open('আমার অ্যাকাউন্ট',`<div class="prof"><div class="av">${esc((u.name||u.email)[0])}</div><h2>${esc(u.name)}</h2><p class="muted">${esc(u.email)}</p><p>${p.premium?'<span class="tag gold">প্রিমিয়াম সদস্য</span>':'<span class="tag">ফ্রি অ্যাকাউন্ট</span>'}</p></div>`,
`<button class="btn soft" data-o>লগআউট</button><span class="grow"></span>${CNT.admin?'<a class="btn soft" href="admin.html">অ্যাডমিন প্যানেল</a>':''}${p.premium?'':'<a class="btn gold" href="premium.html">প্রিমিয়াম নিন</a>'}`,true);
onC(async e=>{if(e.target.closest('[data-o]')){await CNT.logout();close();location.reload()}})};

/* question card */
let CH={};const chap=x=>(CH[x.s]||[])[x.c]||'';
function qCard(x,n,chosen){return `<div class="card qc"><div class="qh"><h4><span>${bn(n)}.</span>${esc(x.q)}</h4><button class="star${isBm(x.id)?' on':''}" data-bm="${esc(x.id)}" aria-label="বুকমার্ক">${svg('star',20)}</button></div>
<div class="qo">${x.o.map((t,k)=>`<div class="${k===x.a?'ok':k===chosen?'no':''}">${L[k]}. ${esc(t)}</div>`).join('')}</div>${x.e?`<p class="ex">ব্যাখ্যা: ${exh(x.e)}</p>`:''}</div>`}

/* quiz runner */
function run(cfg){const{title,qs,mode='practice',time=0,onDone}=cfg;let i=0,done=false,left=time;const ans=qs.map(()=>null);
open(title,'','<span></span>');
const tm=$('#tm'),fmt=s=>bn(String(Math.floor(s/60)).padStart(2,'0'))+':'+bn(String(s%60).padStart(2,'0'));
if(time){tm.hidden=false;tm.textContent=fmt(left);tm.classList.remove('low');tick=setInterval(()=>{left--;tm.textContent=fmt(Math.max(left,0));tm.classList.toggle('low',left<=30);if(left<=0)finish()},1000)}
function render(){const x=qs[i],a=ans[i],show=mode==='practice'&&a!=null;
$('#ovb').innerHTML=`<div class="pal">${qs.map((q,k)=>`<button data-k="${k}" class="${k===i?'cur ':''}${ans[k]==null?'':mode==='practice'?(ans[k]===q.a?'r':'w'):'d'}" aria-label="প্রশ্ন ${bn(k+1)}">${bn(k+1)}</button>`).join('')}</div>
<div class="card rq"><div class="qh"><span class="tag">${S[x.s]||''}${chap(x)?' · '+esc(chap(x)):''}</span><button class="star${isBm(x.id)?' on':''}" data-bm="${esc(x.id)}" aria-label="বুকমার্ক">${svg('star',20)}</button></div>
<h3>${bn(i+1)}. ${esc(x.q)}</h3>${x.o.map((t,k)=>`<button class="opt${show?(k===x.a?' ok':k===a?' no':''):(a===k?' sel':'')}" data-o="${k}"${show?' disabled':''}><em>${L[k]}</em>${esc(t)}</button>`).join('')}
${show?`<div class="fb"><b>${a===x.a?'সঠিক!':'সঠিক উত্তর: '+L[x.a]+'. '+esc(x.o[x.a])}</b>${x.e?'<br>'+exh(x.e):''}</div>`:''}</div>`;
$('#ovf').innerHTML=`<button class="btn soft sm" data-a="p"${i?'':' disabled'}>← আগের</button><span class="grow muted small" style="text-align:center">${bn(ans.filter(v=>v!=null).length)}/${bn(qs.length)}</span>${i<qs.length-1?'<button class="btn soft sm" data-a="n">পরের →</button>':''}<button class="btn sm" data-a="s">জমা দিন</button>`;
const c=$('.pal .cur');c&&c.scrollIntoView({block:'nearest',inline:'center'})}
$('#ovb').onclick=e=>{if(done)return;const p=e.target.closest('[data-k]'),o=e.target.closest('[data-o]');
if(p){i=+p.dataset.k;render()}else if(o){if(mode==='practice'&&ans[i]!=null)return;ans[i]=+o.dataset.o;render();if(mode==='exam'&&i<qs.length-1)setTimeout(()=>{if(!done){i++;render()}},250)}};
$('#ovf').onclick=e=>{const b=e.target.closest('[data-a]');if(!b||done)return;const a=b.dataset.a;if(a==='p'&&i){i--;render()}if(a==='n'){i++;render()}if(a==='s')finish()};
function finish(){if(done)return;done=true;clearInterval(tick);tm.hidden=true;let r=0,w=0;const wrong=[];
qs.forEach((x,k)=>{const a=ans[k];if(a==null)return;const t=D.st[x.s]=D.st[x.s]||{r:0,w:0};
if(a===x.a){r++;t.r++;D.mis=D.mis.filter(id=>id!==x.id)}else{w++;t.w++;wrong.push(x);if(!D.mis.includes(x.id))D.mis.push(x.id)}});
const sc=r-w*.25,pct=Math.max(0,Math.round(sc/qs.length*100));
D.hist.unshift({t:title,r,w,n:qs.length,p:pct,d:Date.now()});D.hist=D.hist.slice(0,20);onDone&&onDone(pct);save();
$('#ovb').innerHTML=`<div class="big"><b>${bn(sc.toFixed(2).replace(/\.00$/,''))} / ${bn(qs.length)}</b>নেট স্কোর · ${bn(pct)}%</div>
<div class="rs"><div><b>${bn(r)}</b>সঠিক</div><div><b>${bn(w)}</b>ভুল</div><div><b>${bn(qs.length-r-w)}</b>উত্তর দেননি</div><div><b>−${bn((w*.25).toFixed(2))}</b>নেগেটিভ</div></div>
<h3 style="font-size:18px;margin-bottom:10px">উত্তর পর্যালোচনা</h3>${qs.map((x,k)=>qCard(x,k+1,ans[k])).join('')}`;$('#ovb').scrollTop=0;
$('#ovf').innerHTML=`${wrong.length?'<button class="btn soft sm" data-a="w">ভুলগুলো আবার</button>':''}<button class="btn soft sm" data-a="r">আবার দিন</button><span class="grow"></span><button class="btn sm" data-a="c">শেষ</button>`;
$('#ovf').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
if(a==='w')run({title:'ভুল প্রশ্ন প্র্যাকটিস',qs:shuffle(wrong),mode:'practice'});if(a==='r')run(Object.assign({},cfg,{qs:cfg.fresh?cfg.fresh():cfg.qs}));if(a==='c')close()}}
render()}

/* practice setup */
let FREE=10;
function setup(title,pool){if(!pool.length){toast('এই অংশে এখনও প্রশ্ন যুক্ত হয়নি');return}
const prem=CNT.premium,lim=prem?pool.length:Math.min(FREE,pool.length);let n=lim,m='practice';
const opts=[...new Set([5,10,20].filter(v=>v<pool.length).concat(pool.length))];if(!opts.includes(n))n=opts.filter(v=>v<=lim).pop()||lim;
open(title,`<div class="set"><p class="muted" style="margin:0">${bn(pool.length)}টি প্রশ্ন আছে</p>
<label>প্রশ্ন সংখ্যা</label><div class="chips" id="sn">${opts.map(v=>`<button data-v="${v}" aria-pressed="${v===n}">${v>lim?'🔒 ':''}${bn(v)}টি</button>`).join('')}</div>
<label>মোড</label><div class="chips" id="sm"><button data-v="practice" aria-pressed="true">সাথে সাথে উত্তর</button><button data-v="exam" aria-pressed="false">পরীক্ষা মোড (টাইমারসহ)</button></div>
${prem?'':`<div class="banner">ফ্রি ব্যবহারকারীরা প্রতি সেটে ${bn(FREE)}টি প্রশ্ন পাবেন। প্রিমিয়ামে সব প্রশ্ন।</div>`}</div>`,`<button class="btn soft" data-c>বাতিল</button><span class="grow"></span><button class="btn" data-go>শুরু করুন →</button>`,true);
$('#ovb').onclick=e=>{const b=e.target.closest('button[data-v]');if(!b)return;const g=b.parentNode;
if(g.id==='sn'){const v=+b.dataset.v;if(v>lim){premium();return}n=v}else m=b.dataset.v;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b))};
onC(e=>{if(e.target.closest('[data-go]'))run({title,qs:shuffle(pool).slice(0,n),fresh:()=>shuffle(pool).slice(0,n),mode:m,time:m==='exam'?n*36:0})})}

const dfmt=s=>{const d=new Date(s+'T00:00:00');return isNaN(d)?['',''] :[bn(d.getDate()),MON[d.getMonth()]]};
const nItem=n=>{const[d,m]=dfmt(n.date);return `<div class="card ni"><time><b>${d}</b>${m}</time><div><span class="tag${n.tag==='এনটিআরসিএ'?' gold':''}">${esc(n.tag)}</span><h4>${esc(n.title)}</h4>${n.body?`<p class="muted small" style="margin:4px 0 0">${esc(n.body)}</p>`:''}</div></div>`};
const sortN=a=>a.sort((x,y)=>String(y.date).localeCompare(String(x.date)));



/* ---------- material media (image / video / pdf links) ---------- */
function mType(u){u=String(u||'').trim();let m;
if(m=u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/))return{k:'yt',u,src:'https://www.youtube-nocookie.com/embed/'+m[1],thumb:`https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`,label:'ভিডিও'};
if(m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]{20,})/))return{k:'drive',u,src:`https://drive.google.com/file/d/${m[1]}/preview`,label:'ফাইল'};
if(m=u.match(/vimeo\.com\/(\d+)/))return{k:'vid',u,src:'https://player.vimeo.com/video/'+m[1],label:'ভিডিও'};
if(/\.(png|jpe?g|gif|webp|avif|svg)(\?|#|$)/i.test(u)||/^https?:\/\/(i\.ibb\.co|i\.imgur\.com|images\.unsplash\.com)\//i.test(u))return{k:'img',u,thumb:u,label:'ছবি'};
if(/\.(mp4|webm|ogg)(\?|#|$)/i.test(u))return{k:'mp4',u,label:'ভিডিও'};
if(/\.pdf(\?|#|$)/i.test(u))return{k:'pdf',u,src:'https://docs.google.com/viewer?embedded=true&url='+encodeURIComponent(u),label:'PDF'};
return{k:'link',u,label:'লিংক'}}
function mHtml(x){const a=`<a class="mopen" href="${esc(x.u)}" target="_blank" rel="noopener">${svg('ext',15)} নতুন ট্যাবে খুলুন</a>`;
if(x.k==='img')return `<figure class="mimg"><img src="${esc(x.u)}" alt="" loading="lazy"><figcaption>${a}</figcaption></figure>`;
if(x.k==='mp4')return `<figure class="mvid"><video src="${esc(x.u)}" controls preload="metadata"></video><figcaption>${a}</figcaption></figure>`;
if(x.k==='yt'||x.k==='vid')return `<figure class="mvid"><iframe src="${esc(x.src)}" title="ভিডিও" loading="lazy" allow="accelerometer;encrypted-media;gyroscope;picture-in-picture;fullscreen" allowfullscreen></iframe><figcaption>${a}</figcaption></figure>`;
if(x.k==='pdf'||x.k==='drive')return `<figure class="mpdf"><iframe src="${esc(x.src)}" title="${x.label}" loading="lazy" allow="fullscreen"></iframe><figcaption><span class="tag">${x.label}</span>${a}</figcaption></figure>`;
let h='';try{h=new URL(x.u).hostname.replace(/^www\./,'')}catch(e){}
return `<a class="mlink card" href="${esc(x.u)}" target="_blank" rel="noopener"><span class="ic">${svg('ext',20)}</span><span class="grow"><b>${esc(h||x.u)}</b><span class="muted small">${esc(x.u)}</span></span></a>`}
/* ---------- routine tests (admin-built) ---------- */
const today0=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const rList=R=>R.slice().sort((a,b)=>(+a.n||0)-(+b.n||0)||String(a.date||'').localeCompare(String(b.date||'')));
const rQs=(r,Q)=>{const m=new Map(Q.map(q=>[String(q.id),q]));return (r.items||[]).map((it,k)=>it.r!=null?m.get(String(it.r)):Object.assign({c:0},it,{id:r.id+'-'+k,a:+it.a})).filter(q=>q&&Array.isArray(q.o)&&q.o.length===4)};
const rMin=r=>+r.minutes||Math.max(5,Math.round((r.items||[]).length*.6));
const rInfo=r=>`${bn((r.items||[]).length)} প্রশ্ন · ${bn(rMin(r))} মিনিট`;
const rNext=RT=>{const t=today0();return RT.find(r=>D['rt'+r.id]==null&&(!r.date||r.date>=t))||RT.find(r=>D['rt'+r.id]==null)};
const rDay=s=>{if(!s)return['',''];const d=new Date(s+'T00:00');return[bn(d.getDate()),d.toLocaleDateString('bn-BD',{month:'short'})]};
const rLong=s=>s?new Date(s+'T00:00').toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long'}):'';
function rStart(r,Q,after){if(r.premium&&!CNT.premium)return premium();const qs=rQs(r,Q);if(!qs.length)return toast('এই টেস্টে এখনও প্রশ্ন যুক্ত হয়নি');
run({title:r.title,qs,mode:'exam',time:rMin(r)*60,onDone:p=>{D['rt'+r.id]=Math.max(D['rt'+r.id]??0,p);setTimeout(()=>after&&after(),0)}})}

/* ---------- init ---------- */
(async()=>{
try{await CNT.ready()}catch(e){console.error(e);toast('ডেটা লোড করা যায়নি')}
acctUI();
if(!CNT.live){const b=document.createElement('div');b.className='demo-bar';b.innerHTML='ডেমো মোড — Firebase যুক্ত হলে আসল ডেটা দেখাবে';$('header').append(b)}
const meta=await CNT.getMeta();CH=meta.chapters||{};FREE=+meta.freeLimit||10;
const need=c=>({home:['questions','routines'],routine:['questions','routines'],past:['questions'],practice:['questions','tests'],model:['questions','tests'],materials:['materials'],notice:['notices'],dash:['questions'],team:['team']}[page]||[]).includes(c);
const get=async c=>need(c)?(await CNT.list(c)).filter(x=>c!=='questions'||(Array.isArray(x.o)&&x.o.length===4)):[];
const [Q,N,M,T,TEAM,R]=await Promise.all(['questions','notices','materials','tests','team','routines'].map(get));
Q.forEach(x=>{x.id=String(x.id);x.a=+x.a;x.c=+x.c||0});

/* home */
if(page==='home'){
const B=Object.assign({on:true,theme:'teal'},meta.banner||{}),safe=u=>/^(https?:|[\w./#-]+$)/i.test(u||'')?u:'#';
if(B.on&&B.title)$('#xbn').innerHTML=`<div class="yb t-${esc(B.theme||'teal')}"><div>${B.badge?`<span class="bb">${esc(B.badge)}</span>`:''}<h1>${esc(B.title)}</h1>${B.text?`<p>${esc(B.text)}</p>`:''}<div class="acts">${B.btn?`<a class="y-btn y-w2" href="${esc(safe(B.link))}"><span>${esc(B.btn)}</span>${svg('arr',18)}</a>`:''}${B.btn2?`<a class="y-btn y-gh" href="${esc(safe(B.link2))}">${esc(B.btn2)}</a>`:''}</div></div>
<div class="art">${B.img?`<img src="${esc(B.img)}" alt="">`:`<div class="ya" aria-hidden="true"><span class="bk"></span><div class="q"><b>সন্ধির প্রধান সুবিধা কী?</b><i>ক. লেখার সুবিধা</i><i class="ok">খ. উচ্চারণের সুবিধা ✓</i><i>গ. পড়ার সুবিধা</i><i>ঘ. শোনার সুবিধা</i></div><span class="tm">⏱ ১৫:০০</span><span class="st">✓ সঠিক উত্তর +১</span></div>`}</div></div>`;
const ex=new Set(Q.map(x=>+x.exam).filter(Boolean));
if(Q.length){$('#xq').textContent=bn(Q.length.toLocaleString('en-US'))+'+';$('#xe').textContent=bn(ex.size)}
const RT=rList(R);$('#xrc').textContent=bn(RT.length);
const nb=()=>{const nx=rNext(RT);if(!nx){$('#xnt').textContent=RT.length?'সব রুটিন টেস্ট সম্পন্ন!':'শীঘ্রই রুটিন টেস্ট যুক্ত হবে';$('#xnd').textContent='';$('#xnm').innerHTML='';$('#xnp').textContent='';$('#xngo').hidden=true;return}
const t=today0();$('#xnt').textContent=nx.title;$('#xnd').textContent=nx.date?rLong(nx.date):'যেকোনো সময় দেওয়া যায়';
$('#xnp').textContent=nx.date===t?'আজ':nx.premium&&!CNT.premium?'প্রিমিয়াম':'';
$('#xnm').innerHTML=`<span>${svg('doc',15)}${bn((nx.items||[]).length)} প্রশ্ন</span><span>${svg('clock',15)}${bn(rMin(nx))} মিনিট</span><span>ভুলে −০.২৫</span>`;
$('#xngo').hidden=false;$('#xngo').onclick=()=>rStart(nx,Q,nb)};refresh=nb;nb()}

/* info (notices) */
if(page==='notice'){sortN(N);const tags=['সব',...new Set(N.map(n=>n.tag).filter(Boolean))];
const drawN=f=>{const L2=N.filter(n=>f==='সব'||n.tag===f),imp=L2.filter(n=>n.important),rest=L2.filter(n=>!n.important);
$('#nfeat').innerHTML=imp.map(n=>`<div class="card feat"><span class="tag">${esc(n.tag)}</span><h3 style="margin-top:10px;font-size:21px">${esc(n.title)}</h3>${n.body?`<p>${esc(n.body)}</p>`:''}</div>`).join('');
$('#nlist').innerHTML=rest.map(nItem).join('')||(imp.length?'':'<p class="muted">এই বিভাগে এখনও কোনো তথ্য নেই।</p>')};
chips($('#nf'),tags.map(t=>[t,t]),'সব',drawN);drawN('সব')}

/* past */
if(page==='past'){const EX=(meta.exams||[]).map(Number);
const pq=(e,l)=>Q.filter(x=>+x.exam===e&&+x.level===l);
function index(){$('#crumb').innerHTML=`<a href="index.html">হোম</a> › বিগত প্রশ্ন`;$('#view').innerHTML=`<div class="page-h"><h1>শিক্ষক নিবন্ধন প্রিলিমিনারি — বিগত প্রশ্ন</h1><p>পরীক্ষায় চাপ দিন, তারপর পর্যায় বেছে নিন। প্রতিটি প্রশ্নের সঠিক উত্তর সবুজে দেখানো।</p></div>
<div id="acc">${EX.map(e=>{const cnt=LV.map((l,i)=>pq(e,i).length),tot=cnt.reduce((a,b)=>a+b,0);return `<div class="card exam acc"><button class="acc-h" aria-expanded="false" aria-controls="lv${e}"><span class="ic">${bn(e)}</span><span class="grow"><h3>${ord(e)} শিক্ষক নিবন্ধন পরীক্ষা</h3><span class="muted small">${tot?bn(tot)+'টি প্রশ্ন · ৩টি পর্যায়':'শীঘ্রই যুক্ত হবে'}</span></span><span class="chev">${svg('go',20)}</span></button>
<div class="acc-b" id="lv${e}"><div><div class="lv">${LV.map((l,i)=>`<a href="#e${e}-${i}">${l}${cnt[i]?'':'<br><small class="muted">শীঘ্রই</small>'}</a>`).join('')}</div></div></div></div>`}).join('')||'<p class="muted">এখনও কোনো পরীক্ষা যুক্ত হয়নি।</p>'}</div>
<div class="cta"><h2>অনলাইনে মডেল টেস্ট দিন</h2><p>টাইমারসহ পরীক্ষা, ভুলগুলো আবার প্র্যাকটিস আর ড্যাশবোর্ডে অগ্রগতি দেখুন।</p><a class="btn gold" href="practice.html">ফ্রি প্র্যাকটিস শুরু করুন</a></div>`;
$('#acc').onclick=e=>{const h=e.target.closest('.acc-h');if(!h)return;const o=h.getAttribute('aria-expanded')!=='true';$$('.acc-h',$('#acc')).forEach(x=>x.setAttribute('aria-expanded',x===h&&o))}}
function paper(title,qs){let hide=false,f='';const sh=new Set(),ch={};$('#crumb').innerHTML=`<a href="index.html">হোম</a> › <a href="#">বিগত প্রশ্ন</a> › ${title}`;
if(!qs.length){$('#view').innerHTML=`<div class="page-h"><h1>${title}</h1><p>এই প্রশ্নপত্র এখনও যুক্ত হয়নি। শীঘ্রই আসছে।</p></div><a class="btn soft" href="#">← সব পরীক্ষা</a>`;return}
const mins=Math.max(5,Math.round(qs.length*.6));
$('#view').innerHTML=`<div class="page-h"><h1>${title}</h1><p>${bn(qs.length)}টি প্রশ্ন · প্রতিটি প্রশ্নে আলাদাভাবে উত্তর দেখা/লুকানো যায়</p></div>
<div class="pexam card"><span class="ic">${svg('clock')}</span><span class="grow"><b>এই সেটে পরীক্ষা দিন</b><span class="muted small">${bn(qs.length)} প্রশ্ন · ${bn(mins)} মিনিট · প্রতি ভুলে −০.২৫ · শেষে পূর্ণ ফলাফল</span></span><button class="btn gold" id="ex">পরীক্ষা শুরু</button></div>
<div class="tool"><input class="search" id="q" type="search" placeholder="প্রশ্ন খুঁজুন…" aria-label="প্রশ্ন খুঁজুন"><button class="btn soft" id="hd">সব উত্তর লুকান</button><button class="btn soft" id="pr">প্র্যাকটিস মোড</button></div>
<p class="muted small" id="hint" hidden>উত্তর লুকানো আছে — অপশনে চাপ দিয়ে নিজে যাচাই করুন, অথবা "উত্তর দেখুন" চাপুন।</p><div id="list"></div>`;
const card=(x,n)=>{const vis=hide?sh.has(x.id):!sh.has(x.id),c=ch[x.id];return `<div class="card qc pc${vis?'':' hid'}"><div class="qh"><h4><span>${bn(n)}.</span>${esc(x.q)}</h4><button class="star${isBm(x.id)?' on':''}" data-bm="${esc(x.id)}" aria-label="বুকমার্ক">${svg('star',20)}</button></div>
<div class="qo">${x.o.map((t,k)=>`<button type="button" data-o="${k}" data-id="${esc(x.id)}" class="${vis?(k===x.a?'ok':k===c?'no':''):''}">${L[k]}. ${esc(t)}</button>`).join('')}</div>
<div class="pcf"><button type="button" class="rv" data-rv="${esc(x.id)}">${svg(vis?'eyeoff':'eye',17)}${vis?'উত্তর লুকান':'উত্তর দেখুন'}</button>${vis&&c!=null?`<span class="${c===x.a?'okt':'not'}">${c===x.a?'সঠিক হয়েছে':'ভুল — সঠিক উত্তর '+L[x.a]}</span>`:''}</div>
${vis&&x.e?`<p class="ex">ব্যাখ্যা: ${exh(x.e)}</p>`:''}</div>`};
const draw=()=>{const l=qs.filter(x=>!f||(x.q+x.o.join(' ')).toLowerCase().includes(f));$('#hint').hidden=!hide;$('#list').innerHTML=l.map(x=>card(x,qs.indexOf(x)+1)).join('')||'<p class="muted">কোনো প্রশ্ন পাওয়া যায়নি।</p>'};
const flip=id=>{sh.has(id)?sh.delete(id):sh.add(id)};
$('#list').onclick=e=>{const r=e.target.closest('[data-rv]'),o=e.target.closest('[data-o]');
if(r){flip(r.dataset.rv);delete ch[r.dataset.rv];draw();return}
if(o){const id=o.dataset.id,x=qs.find(q=>q.id===id),vis=hide?sh.has(id):!sh.has(id);if(vis)return;ch[id]=+o.dataset.o;flip(id);draw()}};
$('#q').oninput=e=>{f=e.target.value.trim().toLowerCase();draw()};
$('#hd').onclick=e=>{hide=!hide;sh.clear();for(const k in ch)delete ch[k];e.target.textContent=hide?'সব উত্তর দেখান':'সব উত্তর লুকান';draw()};
$('#pr').onclick=()=>setup(title,qs);
$('#ex').onclick=()=>run({title:title+' — পরীক্ষা',qs:qs.slice(),mode:'exam',time:mins*60});draw()}
function route(){const m=location.hash.match(/^#e(\d+)-(\d)$/);if(m){const e=+m[1],l=+m[2];paper(`${ord(e)} নিবন্ধন · ${LV[l]||''}`,pq(e,l))}else index();scrollTo(0,0)}
addEventListener('hashchange',route);route()}

/* practice */
if(page==='practice'){let tab='chap';const SUBS=['bn','en','math','gk'];T.sort((a,b)=>(+a.n||0)-(+b.n||0));
const full=()=>SUBS.flatMap(s=>shuffle(Q.filter(q=>q.s===s)).slice(0,25));
function draw(){const T1=$('#pv');
const top=`<div class="grid g2" style="margin-bottom:16px"><button class="card tile" data-x="mis"><span class="ic" style="color:var(--bad)">${svg('x')}</span><b>ভুল প্রশ্ন</b><span class="muted">${bn(Q.filter(q=>D.mis.includes(q.id)).length)}টি জমা আছে</span></button>
<button class="card tile" data-x="bm"><span class="ic" style="color:var(--gold)">${svg('star')}</span><b>বুকমার্ক</b><span class="muted">${bn(Q.filter(q=>D.bm.includes(q.id)).length)}টি প্রশ্ন</span></button></div>`;
if(tab==='sub')T1.innerHTML=Object.entries(S).map(([k,n])=>{const a=acc(k),c=Q.filter(x=>x.s===k).length;return `<button class="card row" data-s="${k}"><span class="ic">${n[0]}</span><span class="grow"><h3>${n}</h3><span class="muted small">${bn(c)}টি প্রশ্ন · ${bn((CH[k]||[]).length)}টি অধ্যায়${a!=null?' · নির্ভুলতা '+bn(a)+'%':''}</span><span class="meter"><b style="width:${a||0}%"></b></span></span>${go}</button>`}).join('')+top;
else if(tab==='chap')T1.innerHTML=Object.entries(S).map(([k,n])=>`<div class="card chap"><h3>${n}</h3>${(CH[k]||[]).map((c,i)=>`<button class="cr" data-s="${k}" data-c="${i}"><span class="grow">${esc(c)}<br><span class="muted small">${bn(Q.filter(x=>x.s===k&&x.c===i).length)}টি প্রশ্ন</span></span>${go}</button>`).join('')||'<p class="muted small">অধ্যায় যুক্ত হয়নি</p>'}</div>`).join('')+top;
else T1.innerHTML=`<div class="grid g2 fullg"><button class="card fullc" data-x="fp"><span class="ic">${svg('mix')}</span><b>পূর্ণাঙ্গ প্র্যাকটিস</b><span class="muted">১০০ প্রশ্ন · চার বিষয়ে ২৫ করে · সময়ের চাপ নেই, প্রতিটি উত্তরের পরে ব্যাখ্যা</span><span class="btn sm">শুরু করুন</span></button>
<button class="card fullc hot" data-x="fe"><span class="ic">${svg('clock')}</span><b>পূর্ণাঙ্গ মডেল টেস্ট</b><span class="muted">১০০ প্রশ্ন · ৬০ মিনিট · প্রতি ভুলে −০.২৫ — আসল পরীক্ষার মতো</span><span class="btn gold sm">টেস্ট দিন</span></button></div>
${T.length?`<h2 class="rw">মডেল টেস্ট সেট</h2>`+T.map((t,k)=>{const lock=t.premium&&!CNT.premium,sc=D['m'+t.n];return `<div class="card mt${lock?' lock':''}"><span class="ic">${lock?svg('lock',20):bn(t.n)}</span><span class="grow"><h3>${esc(t.title)}</h3><span class="muted small">${bn(t.count)} প্রশ্ন · ${bn(t.minutes)} মিনিট · ${sc!=null?'সেরা '+bn(sc)+'%':t.premium?'প্রিমিয়াম':'ফ্রি'}</span></span><button class="btn sm${lock?' soft':''}" data-k="${k}">${lock?'আনলক':'শুরু'}</button></div>`}).join(''):''}`}
$('#pv').onclick=e=>{const b=e.target.closest('[data-s],[data-x],[data-k]');if(!b)return;const s=b.dataset.s,c=b.dataset.c,x=b.dataset.x;
if(b.dataset.k!=null){const t=T[b.dataset.k];if(t.premium&&!CNT.premium)return premium();if(!Q.length)return toast('প্রশ্ন যুক্ত হয়নি');const pick=()=>shuffle(Q).slice(0,+t.count||20);
return run({title:t.title,qs:pick(),fresh:pick,mode:'exam',time:(+t.minutes||12)*60,onDone:p=>{if(D['m'+t.n]==null||p>D['m'+t.n])D['m'+t.n]=p;setTimeout(draw,0)}})}
if(x==='fp')return run({title:'পূর্ণাঙ্গ প্র্যাকটিস',qs:full(),mode:'practice'});
if(x==='fe')return run({title:'পূর্ণাঙ্গ মডেল টেস্ট',qs:full(),fresh:full,mode:'exam',time:3600});
if(x==='mis'||x==='bm'){const p=Q.filter(q=>(x==='mis'?D.mis:D.bm).includes(q.id));return p.length?run({title:x==='mis'?'ভুল প্রশ্ন প্র্যাকটিস':'বুকমার্ক প্র্যাকটিস',qs:shuffle(p),mode:'practice'}):toast(x==='mis'?'এখনও কোনো ভুল প্রশ্ন নেই':'প্রশ্নের ☆ চাপলে বুকমার্ক হবে')}
if(c!=null)setup(`${S[s]} · ${CH[s][c]}`,Q.filter(q=>q.s===s&&q.c===+c));else setup(`${S[s]} — বিষয়ভিত্তিক`,Q.filter(q=>q.s===s))};
chips($('#ptab'),[['chap','অধ্যায়ভিত্তিক'],['sub','বিষয়ভিত্তিক'],['full','পূর্ণাঙ্গ']],tab,k=>{tab=k;draw()});refresh=draw;draw()}

/* materials — blog */
if(page==='materials'){const MS={all:'সব',...S,tip:'কৌশল'},SC2={bn:'c1',en:'c2',math:'c3',gk:'c5',tip:'c4'};
const posts=M.map((m,i)=>Object.assign({},m,{id:String(m.id||'m'+i)})).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(b.t||0)-(a.t||0));
const plain=m=>String(m.body||'').split('\n').filter(l=>l.trim()&&!/^\s*(#|https?:\/\/\S+\s*$)/.test(l)).map(l=>l.replace(/^\s*[-*]\s+/,'')).join(' ')||(m.points||[]).join(' · ');
const cover=m=>{if(m.cover)return m.cover;const t=(m.media||[]).map(mType).find(x=>x.thumb);if(t)return t.thumb;const u=String(m.body||'').split('\n').map(l=>l.trim()).filter(l=>/^https?:\/\/\S+$/.test(l)).map(mType).find(x=>x.thumb);return u?u.thumb:''};
const words=m=>(String(m.body||'')+' '+(m.points||[]).join(' ')).split(/\s+/).filter(Boolean).length;
const rt=m=>Math.max(1,Math.round(words(m)/180));
const dt=d=>d?new Date(d+'T00:00').toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'}):'';
const kinds=m=>[...new Set((m.media||[]).concat(String(m.body||'').split('\n').map(l=>l.trim()).filter(l=>/^https?:\/\/\S+$/.test(l))).map(u=>mType(u).label))].filter(k=>k!=='লিংক');
function inline(t){return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}
function renderBody(txt){const out=[];let ul=null;const flush=()=>{if(ul){out.push(`<ul>${ul.join('')}</ul>`);ul=null}};
String(txt||'').split('\n').forEach(raw=>{const l=raw.trim();if(!l){flush();return}
if(/^[-*]\s+/.test(l)){(ul=ul||[]).push(`<li>${inline(l.replace(/^[-*]\s+/,''))}</li>`);return}flush();
if(/^###\s+/.test(l))out.push(`<h3>${inline(l.slice(4))}</h3>`);else if(/^##?\s+/.test(l))out.push(`<h2>${inline(l.replace(/^##?\s+/,''))}</h2>`);
else if(/^>\s*/.test(l))out.push(`<blockquote>${inline(l.replace(/^>\s*/,''))}</blockquote>`);
else if(/^https?:\/\/\S+$/.test(l))out.push(`<div class="media">${mHtml(mType(l))}</div>`);else out.push(`<p>${inline(l)}</p>`)});flush();return out.join('')}
const cardP=m=>{const lock=m.premium&&!CNT.premium,cv=cover(m),k=kinds(m),ex=plain(m);
return `<a class="bc ${SC2[m.s]||'c1'}" href="#post/${encodeURIComponent(m.id)}"><span class="bcv"${cv?` style="background-image:url('${esc(cv)}')"`:''}>${cv?'':`<b>${esc((MS[m.s]||'নোট').slice(0,1))}</b>`}${lock?`<i class="bl">${svg('lock',14)} প্রিমিয়াম</i>`:''}${k.includes('ভিডিও')?`<i class="bp">${svg('play',18)}</i>`:''}</span>
<span class="bcb"><span class="btag">${MS[m.s]||''}</span><h3>${esc(m.title)}</h3>${ex?`<p>${esc(ex.slice(0,140))}${ex.length>140?'…':''}</p>`:''}<span class="bmeta">${m.date?dt(m.date)+' · ':''}${bn(rt(m))} মিনিটে পড়া${k.length?' · '+k.join(', '):''}</span></span></a>`};
let filt='all',qq='';
function list(){$('#mcrumb').innerHTML=`<a href="index.html">হোম</a> › স্টাডি ম্যাটেরিয়ালস`;document.title='স্টাডি ম্যাটেরিয়ালস — Crack NTRCA';
$('#mview').innerHTML=`<div class="page-h bh"><div><h1>স্টাডি ম্যাটেরিয়ালস</h1><p>নোট, ছবি, ভিডিও ক্লাস আর PDF — প্রতিটি আলাদা পোস্ট হিসেবে, বিষয় অনুযায়ী সাজানো</p></div><input class="search" id="bq" type="search" placeholder="ম্যাটেরিয়াল খুঁজুন…" aria-label="ম্যাটেরিয়াল খুঁজুন" value="${esc(qq)}"></div><div class="chips" id="mf"></div><div class="bgrid" id="mlist"></div>`;
const draw=()=>{const a=posts.filter(m=>(filt==='all'||m.s===filt)&&(!qq||(m.title+' '+plain(m)).toLowerCase().includes(qq)));$('#mlist').innerHTML=a.map(cardP).join('')||'<p class="muted">কোনো ম্যাটেরিয়াল পাওয়া যায়নি।</p>'};
chips($('#mf'),Object.entries(MS),filt,f=>{filt=f;draw()});$('#bq').oninput=e=>{qq=e.target.value.trim().toLowerCase();draw()};draw()}
function post(id){const m=posts.find(x=>x.id===id);if(!m)return list();const lock=m.premium&&!CNT.premium,cv=m.cover||'';
document.title=m.title+' — Crack NTRCA';$('#mcrumb').innerHTML=`<a href="index.html">হোম</a> › <a href="#">স্টাডি ম্যাটেরিয়ালস</a> › ${esc(MS[m.s]||'')}`;
const rel=posts.filter(x=>x.id!==m.id&&x.s===m.s).slice(0,3);const md=(m.media||[]).map(mType);
$('#mview').innerHTML=`<article class="art ${SC2[m.s]||'c1'}"><header class="arh"><span class="btag">${MS[m.s]||''}</span><h1>${esc(m.title)}</h1><p class="bmeta">${m.date?dt(m.date)+' · ':''}${bn(rt(m))} মিনিটে পড়া${m.premium?' · <span class="tag gold">প্রিমিয়াম</span>':''}</p></header>
${cv?`<img class="acv" src="${esc(cv)}" alt="">`:''}
${lock?`<div class="alock"><p>${esc(plain(m).slice(0,220))}…</p><div class="card"><span class="ic">${svg('lock')}</span><div class="grow"><b>এই ম্যাটেরিয়ালটি প্রিমিয়াম সদস্যদের জন্য</b><span class="muted small">আনলক করলে পুরো লেখা, ভিডিও ও PDF দেখতে পাবেন।</span></div><button class="btn gold" id="unl">আনলক করুন</button></div></div>`:
`<div class="abody">${renderBody(m.body)}</div>${(m.points||[]).length?`<div class="akey"><b>${svg('star',18)} মূল পয়েন্ট</b><ul>${m.points.map(t=>`<li>${inline(t)}</li>`).join('')}</ul></div>`:''}${md.length?`<h2 class="aat">সংযুক্তি</h2><div class="media">${md.map(mHtml).join('')}</div>`:''}`}
<div class="anav"><a class="btn soft" href="#">← সব ম্যাটেরিয়ালস</a><a class="btn" href="practice.html">এই বিষয়ে প্র্যাকটিস করুন</a></div></article>
${rel.length?`<h2 class="arel">আরও পড়ুন</h2><div class="bgrid">${rel.map(cardP).join('')}</div>`:''}`;
const u=$('#unl');if(u)u.onclick=premium}
function route(){const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith('post/'))post(h.slice(5));else list();scrollTo(0,0)}
addEventListener('hashchange',route);refresh=route;route()}

/* routine */
if(page==='routine'){const RT=rList(R);
function draw(){const t=today0(),nx=rNext(RT),dn=RT.filter(r=>D['rt'+r.id]!=null),avg=dn.length?Math.round(dn.reduce((a,r)=>a+D['rt'+r.id],0)/dn.length):0;
$('#rsum').innerHTML=`<div class="card"><b>${bn(dn.length)}/${bn(RT.length)}</b>টেস্ট সম্পন্ন</div><div class="card"><b>${bn(avg)}%</b>গড় স্কোর</div><div class="card"><b>${nx?(nx.date?rDay(nx.date).join(' '):'#'+bn(nx.n)):'—'}</b>পরের টেস্ট</div>`;
$('#rbar').style.width=(RT.length?Math.round(dn.length/RT.length*100):0)+'%';$('#rnext').textContent=nx?nx.title:'সব টেস্ট সম্পন্ন!';$('#rgo').disabled=!nx;
$('#rlist').innerHTML=RT.map((r,k)=>{const sc=D['rt'+r.id],lock=r.premium&&!CNT.premium,[d,m]=rDay(r.date),td=r.date===t,past=r.date&&r.date<t&&sc==null;
return `<div class="card rday${nx&&nx.id===r.id?' today':''}${sc!=null?' done':''}"><span class="rn">${sc!=null?svg('chk',20):d?`<b>${d}</b><small>${m}</small>`:bn(r.n||k+1)}</span><span class="grow"><span class="muted small">${r.date?rLong(r.date):'টেস্ট '+bn(r.n||k+1)}${td?' · <b class="rt">আজ</b>':''}${past?' · বাদ পড়েছে':''}${r.premium?' · <span class="tag gold">প্রিমিয়াম</span>':''}</span><h3>${esc(r.title)}</h3><span class="muted small">${rInfo(r)}${r.note?' · '+esc(r.note):''}${sc!=null?' · স্কোর '+bn(sc)+'%':''}</span></span><button class="btn sm${nx&&nx.id===r.id?'':' soft'}" data-i="${k}">${lock?'আনলক':sc!=null?'আবার দিন':'শুরু'}</button></div>`}).join('')||'<p class="muted">অ্যাডমিন এখনও কোনো রুটিন টেস্ট যুক্ত করেননি।</p>'}
$('#rlist').onclick=e=>{const b=e.target.closest('[data-i]');if(b)rStart(RT[b.dataset.i],Q,draw)};
$('#rgo').onclick=()=>{const nx=rNext(RT);nx&&rStart(nx,Q,draw)};refresh=draw;draw()}

/* model */
if(page==='model'){T.sort((a,b)=>(+a.n||0)-(+b.n||0));
function tiles(){$('#mtlist').innerHTML=T.map((t,k)=>{const lock=t.premium&&!CNT.premium,s=D['m'+t.n];
return `<div class="card mt${lock?' lock':''}"><span class="ic">${lock?svg('lock',20):bn(t.n)}</span><span class="grow"><h3>${esc(t.title)}</h3><span class="muted small">${bn(t.count)} প্রশ্ন · ${bn(t.minutes)} মিনিট · ${s!=null?'সেরা '+bn(s)+'%':t.premium?'প্রিমিয়াম':'ফ্রি'}</span></span><button class="btn sm${lock?' soft':''}" data-k="${k}">${lock?'আনলক':'শুরু'}</button></div>`}).join('')||'<p class="muted">এখনও কোনো মডেল টেস্ট যুক্ত হয়নি।</p>'}
$('#mtlist').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const t=T[b.dataset.k];if(t.premium&&!CNT.premium)return premium();
if(!Q.length)return toast('প্রশ্ন যুক্ত হয়নি');const pick=()=>shuffle(Q).slice(0,+t.count||20);
run({title:t.title,qs:pick(),fresh:pick,mode:'exam',time:(+t.minutes||12)*60,onDone:p=>{if(D['m'+t.n]==null||p>D['m'+t.n])D['m'+t.n]=p}})};
refresh=tiles;tiles()}

/* dashboard */
if(page==='dash'){
function draw(){const T2=totals(),ms=Object.keys(D).filter(k=>/^m\d+$/.test(k)).map(k=>+k.slice(1)).sort((a,b)=>a-b);
$('#dv').innerHTML=`${CNT.user?`<div class="card row"><span class="ic">${esc((CNT.user.name||'?')[0])}</span><span class="grow"><h3>${esc(CNT.user.name)}</h3><span class="muted small">${CNT.premium?'প্রিমিয়াম সদস্য':'ফ্রি অ্যাকাউন্ট'}</span></span>${CNT.premium?'':'<a class="btn gold sm" href="premium.html">প্রিমিয়াম</a>'}</div>`:'<div class="banner">প্র্যাকটিসের অগ্রগতি এই ডিভাইসের ব্রাউজারে সেভ হয়। প্রিমিয়ামের জন্য ওপরের অ্যাকাউন্ট আইকন থেকে লগইন করুন।</div>'}
<div class="stats"><div class="card"><b>${bn(T2.n)}</b>মোট উত্তর</div><div class="card"><b>${bn(T2.r)}</b>সঠিক</div><div class="card"><b>${bn(T2.w)}</b>ভুল</div><div class="card"><b>${bn(T2.p)}%</b>নির্ভুলতা</div></div>
<div class="sec-t"><h2>বিষয়ভিত্তিক অগ্রগতি</h2></div><div class="card" style="padding:6px 16px">${Object.entries(S).map(([k,n])=>{const a=acc(k),t=D.st[k]||{r:0,w:0};return `<div style="padding:12px 0;border-bottom:1px solid var(--line)"><div style="display:flex;justify-content:space-between"><b>${n}</b><span class="muted small">${a==null?'শুরু করেননি':bn(a)+'% · '+bn(t.r+t.w)+'টি'}</span></div><div class="meter"><b style="width:${a||0}%"></b></div></div>`}).join('')}</div>
<div class="sec-t"><h2>রিভিশন</h2></div><div class="grid">
<button class="card tile" data-x="mis"><span class="ic" style="color:var(--bad)">${svg('x')}</span><b>ভুল প্রশ্ন (${bn(Q.filter(q=>D.mis.includes(q.id)).length)})</b><span class="muted">আবার প্র্যাকটিস করুন</span></button>
<button class="card tile" data-x="bm"><span class="ic" style="color:var(--gold)">${svg('star')}</span><b>বুকমার্ক (${bn(Q.filter(q=>D.bm.includes(q.id)).length)})</b><span class="muted">সেভ করা প্রশ্ন দেখুন</span></button></div>
<div class="sec-t"><h2>মডেল টেস্টের সেরা স্কোর</h2><a href="model.html">সব টেস্ট</a></div>${ms.length?ms.map(n=>`<div class="card row"><span class="ic">${bn(n)}</span><span class="grow"><h3>মডেল টেস্ট ${bn(String(n).padStart(2,'0'))}</h3><span class="meter"><b style="width:${D['m'+n]}%"></b></span></span><b>${bn(D['m'+n])}%</b></div>`).join(''):'<p class="muted">এখনও কোনো মডেল টেস্ট দেননি।</p>'}
<div class="sec-t"><h2>সাম্প্রতিক কার্যক্রম</h2></div>${D.hist.length?D.hist.slice(0,8).map(h=>`<div class="card row"><span class="grow"><h3>${esc(h.t)}</h3><span class="muted small">${new Date(h.d).toLocaleDateString('bn-BD')} · সঠিক ${bn(h.r)} · ভুল ${bn(h.w)} / ${bn(h.n)}</span></span><b>${bn(h.p)}%</b></div>`).join(''):'<p class="muted">এখনও কোনো প্র্যাকটিস বা টেস্ট দেননি। <a href="practice.html">শুরু করুন</a></p>'}
<p style="text-align:center;margin-top:24px"><button class="btn soft sm" id="rst">অগ্রগতি মুছে ফেলুন</button></p>`;
let sure=false;$('#rst').onclick=e=>{if(!sure){sure=true;e.target.textContent='নিশ্চিত? আবার চাপুন';return}D={st:{},mis:[],bm:[],hist:[]};save();toast('অগ্রগতি মুছে ফেলা হয়েছে');draw()}}
$('#dv').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x,p=Q.filter(q=>(x==='mis'?D.mis:D.bm).includes(q.id));
if(!p.length)return toast(x==='mis'?'এখনও কোনো ভুল প্রশ্ন নেই':'প্রশ্নের ☆ চাপলে বুকমার্ক হবে');
if(x==='mis')run({title:'ভুল প্রশ্ন প্র্যাকটিস',qs:shuffle(p),mode:'practice'});else open(`বুকমার্ক (${bn(p.length)})`,p.map((q,k)=>qCard(q,k+1)).join(''))});
refresh=draw;draw()}

/* team */
if(page==='team'){const G={all:'সব',lead:'পরিচালনা',content:'কনটেন্ট',support:'সাপোর্ট'};
const ini=n=>(n||'?').trim().split(/\s+/).pop()[0];
const card=(m,i)=>m.open?`<button class="card mem open" data-i="${i}"><span class="av">+</span><b>${esc(m.role)}</b><span class="muted">পদটি খালি আছে</span><span class="tag gold">যোগ দিন</span><span class="more">আবেদন করুন →</span></button>`
:`<button class="card mem" data-i="${i}"><span class="av">${esc(ini(m.name))}</span><b>${esc(m.name)}</b><span class="muted">${esc(m.role)}</span><span class="tag">${G[m.grp]||''}</span><span class="more">প্রোফাইল দেখুন →</span></button>`;
const draw=f=>{$('#tg').innerHTML=TEAM.map((m,i)=>[m,i]).filter(([m])=>f==='all'||m.grp===f).map(([m,i])=>card(m,i)).join('')||'<p class="muted">কেউ নেই।</p>'};
chips($('#tf'),Object.entries(G),'all',draw);draw('all');
$('#steps').innerHTML=[['১','প্রশ্ন সংগ্রহ','বিগত পরীক্ষা ও নির্ভরযোগ্য বই থেকে প্রশ্ন সংগ্রহ করা হয়।'],['২','বিশেষজ্ঞ যাচাই','প্রতিটি উত্তর ও ব্যাখ্যা বিষয় বিশেষজ্ঞ মিলিয়ে দেখেন।'],['৩','প্রকাশ ও হালনাগাদ','ভুল ধরা পড়লে বা তথ্য বদলালে দ্রুত সংশোধন করা হয়।']].map(([n,t,d])=>`<div class="card step"><span class="ic">${n}</span><div><h3>${t}</h3><p>${d}</p></div></div>`).join('');
function join(role){const roles=TEAM.filter(m=>m.open).map(m=>m.role);if(!roles.length)roles.push('যেকোনো পদ');
open('টিমে যোগ দিন',`<form class="form" id="jf" novalidate><label for="jn">আপনার নাম</label><input id="jn" autocomplete="name" required>
<label for="jp">মোবাইল নম্বর</label><input id="jp" type="tel" inputmode="tel" autocomplete="tel" required>
<label for="jr">কোন পদে আগ্রহী</label><select id="jr">${roles.map(r=>`<option${r===role?' selected':''}>${esc(r)}</option>`).join('')}</select>
<label for="ja">আপনার অভিজ্ঞতা (সংক্ষেপে)</label><textarea id="ja" placeholder="যেমন: ১৭তম নিবন্ধনে উত্তীর্ণ, ৩ বছর শিক্ষকতা…"></textarea><div class="err" id="je"></div></form>`,
`<button class="btn soft" data-c>বাতিল</button><span class="grow"></span><button class="btn" data-s>আবেদন পাঠান</button>`,true);
onC(async e=>{const b=e.target.closest('[data-s]');if(!b)return;const n=$('#jn').value.trim(),p=$('#jp').value.trim();
if(!n||!/^[0-9০-৯+\-\s]{10,}$/.test(p)){$('#je').textContent='নাম ও সঠিক মোবাইল নম্বর দিন।';return}
b.disabled=true;try{await CNT.save('applications',{name:n.slice(0,80),phone:p.slice(0,20),role:$('#jr').value,about:$('#ja').value.trim().slice(0,1000),createdAt:Date.now()});
$('#ovb').innerHTML='<div class="prof"><div class="av">✓</div><h2>আবেদন পাঠানো হয়েছে</h2><p class="muted">আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।</p></div>';$('#ovf').innerHTML='<span class="grow"></span><button class="btn" data-c>ঠিক আছে</button>'}
catch(err){b.disabled=false;$('#je').textContent='পাঠানো যায়নি, আবার চেষ্টা করুন।'}})}
$('#tg').onclick=e=>{const b=e.target.closest('.mem');if(!b)return;const m=TEAM[b.dataset.i];if(m.open)return join(m.role);
open(m.name,`<div class="prof"><div class="av">${esc(ini(m.name))}</div><h2>${esc(m.name)}</h2><p class="muted">${esc(m.role)} · Crack NTRCA</p><p class="small">${esc(m.bio||'')}</p><ul>${(m.work||[]).map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>`,'',true)};
$('#jbtn').onclick=()=>join()}

/* premium */
if(page==='premium'){
if(meta.price)$('#price').textContent=`মূল্য: ৳${bn(meta.price)} (এককালীন)`;
async function pay(){const el=$('#pay'),u=CNT.user;
if(!u){el.innerHTML=`<h2>প্রিমিয়াম কিনুন</h2><p>প্রথমে আপনার অ্যাকাউন্টে লগইন করুন, তারপর bKash-এ পেমেন্ট করে ট্রানজেকশন আইডি দিন।</p><button class="btn gold" id="lg">লগইন করুন</button>`;$('#lg').onclick=()=>hb.click();return}
if(CNT.premium){el.innerHTML='<h2>আপনি প্রিমিয়াম সদস্য ✓</h2><p>সব প্র্যাকটিস, মডেল টেস্ট ও নোট আপনার জন্য খোলা।</p><a class="btn gold" href="practice.html">প্র্যাকটিস শুরু করুন</a>';return}
let mine=[];try{mine=await CNT.list('payments',['uid',u.uid])}catch(e){}
const pend=mine.find(p=>p.status==='pending');
if(pend){el.innerHTML=`<h2>পেমেন্ট যাচাই হচ্ছে</h2><p>ট্রানজেকশন আইডি ${esc(pend.trx)} পাওয়া গেছে। অ্যাডমিন যাচাই করলেই প্রিমিয়াম চালু হবে।</p>`;return}
if(!meta.bkash){el.innerHTML='<h2>প্রিমিয়াম কিনুন</h2><p>bKash পেমেন্ট শীঘ্রই চালু হবে।</p>';return}
el.innerHTML=`<h2>bKash দিয়ে প্রিমিয়াম কিনুন</h2><p>১) bKash অ্যাপ থেকে <b>${esc(meta.bkash)}</b> নম্বরে ${meta.price?'৳'+bn(meta.price):'প্রিমিয়ামের টাকা'} Send Money করুন।<br>২) নিচে আপনার bKash নম্বর ও ট্রানজেকশন আইডি দিন।</p>
<form class="form" id="pf" novalidate style="text-align:start;max-width:420px;margin:0 auto"><label for="pp" style="color:#fff">আপনার bKash নম্বর</label><input id="pp" type="tel" inputmode="tel" required><label for="pt" style="color:#fff">ট্রানজেকশন আইডি (TrxID)</label><input id="pt" required autocapitalize="characters"><div class="err" id="pe" style="color:#ffb4a6"></div><button class="btn gold" style="width:100%;margin-top:8px">পেমেন্ট জমা দিন</button></form>
${mine.some(p=>p.status==='rejected')?'<p class="small">আগের পেমেন্টটি যাচাই হয়নি — সঠিক তথ্য দিয়ে আবার জমা দিন।</p>':''}`;
$('#pf').onsubmit=async e=>{e.preventDefault();const p=$('#pp').value.trim(),t=$('#pt').value.trim().toUpperCase();
if(!/^[0-9০-৯+\s]{11,}$/.test(p)||t.length<6){$('#pe').textContent='সঠিক নম্বর ও ট্রানজেকশন আইডি দিন।';return}
try{await CNT.save('payments',{uid:u.uid,email:u.email||'',name:u.name||'',phone:p,trx:t,amount:meta.price||'',status:'pending',createdAt:Date.now()});toast('জমা হয়েছে');pay()}catch(err){$('#pe').textContent='জমা দেওয়া যায়নি, আবার চেষ্টা করুন।'}}}
pay()}
})();
})();

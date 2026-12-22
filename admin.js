(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const num=s=>String(s??'').trim()===''?null:+String(s).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L='কখগঘ',S={bn:'বাংলা',en:'English',math:'গণিত',gk:'সাধারণ জ্ঞান'},LV=['স্কুল ও সমপর্যায়','স্কুল-২','কলেজ'];
const ord=n=>bn(n)+(n==2||n==3?'য়':n==4?'র্থ':n==6?'ষ্ঠ':n<=10?'ম':'তম');
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const dstr=t=>t?new Date(t).toLocaleDateString('bn-BD',{day:'numeric',month:'short',year:'numeric'}):'';
const tEl=document.createElement('div');tEl.className='toast';tEl.setAttribute('role','status');document.body.append(tEl);let tT;
const toast=m=>{tEl.textContent=m;tEl.classList.add('show');clearTimeout(tT);tT=setTimeout(()=>tEl.classList.remove('show'),2400)};
const ov=$('#ov'),sheet=$('.sheet');
function open(t,body,foot,short){$('#ovt').textContent=t;$('#ovb').innerHTML=body;$('#ovf').innerHTML=foot||'';$('#ovf').hidden=!foot;$('#tm').hidden=true;sheet.classList.toggle('short',!!short);ov.classList.add('open');document.body.style.overflow='hidden';$('#ovb').scrollTop=0;$('#ovb').onclick=null;$('#ovb').onchange=null;$('#ovf').onclick=null}
function close(){ov.classList.remove('open');document.body.style.overflow=''}
$('#ovx').onclick=close;ov.onclick=e=>{if(e.target===ov)close()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('open'))close()});
const fail=e=>{console.error(e);toast('সমস্যা হয়েছে: '+(e.code||e.message||'আবার চেষ্টা করুন'))};

const mKind=u=>{u=String(u||'');return /youtube\.com|youtu\.be|vimeo\.com|\.(mp4|webm)(\?|$)/i.test(u)?'ভিডিও':/drive\.google\.com/i.test(u)?'Drive ফাইল':/\.pdf(\?|#|$)/i.test(u)?'PDF':/\.(png|jpe?g|gif|webp|avif|svg)(\?|#|$)/i.test(u)||/i\.ibb\.co|i\.imgur\.com/i.test(u)?'ছবি':'লিংক'};
let meta={},DATA={},tab='home';
const MS={...S,tip:'কৌশল'},G={lead:'পরিচালনা',content:'কনটেন্ট',support:'সাপোর্ট'};

/* schemas for editable collections */
const SC={
questions:{label:'প্রশ্ন',one:'প্রশ্ন',blank:()=>({s:'bn',c:0,q:'',o:['','','',''],a:0,e:'',exam:null,level:0}),
 fields:[{k:'s',l:'বিষয়',t:'sel',o:()=>Object.entries(S)},{k:'c',l:'অধ্যায়',t:'chap'},{k:'q',l:'প্রশ্ন',t:'area',req:1},{k:'o',l:'অপশন',t:'opts'},{k:'a',l:'সঠিক উত্তর',t:'ans'},{k:'e',l:'ব্যাখ্যা (ঐচ্ছিক)',t:'area'},
 {k:'exam',l:'বিগত প্রশ্ন হলে — কোন পরীক্ষা',t:'sel',n:1,o:()=>[['','— বিগত প্রশ্ন নয় —'],...(meta.exams||[]).map(e=>[e,ord(e)+' নিবন্ধন'])]},{k:'level',l:'পর্যায়',t:'sel',n:1,o:()=>LV.map((l,i)=>[i,l])}],
 row:x=>`<b>${esc(x.q)}</b><span class="muted small">${S[x.s]||''} · ${esc((meta.chapters[x.s]||[])[x.c]||'অধ্যায় নেই')} · উত্তর: ${L[x.a]}. ${esc((x.o||[])[x.a])}${x.exam!=null&&x.exam!==''?` · <span class="tag gold">${ord(x.exam)} · ${LV[x.level]||''}</span>`:''}</span>`},
notices:{label:'তথ্য',one:'তথ্য',blank:()=>({title:'',body:'',date:today(),tag:'সাইট',important:false}),
 fields:[{k:'title',l:'শিরোনাম',t:'text',req:1},{k:'body',l:'বিস্তারিত (ঐচ্ছিক)',t:'area'},{k:'date',l:'তারিখ',t:'date'},{k:'tag',l:'বিভাগ',t:'sel',o:()=>['পরীক্ষা','সিলেবাস','আবেদন','ফলাফল','এনটিআরসিএ','সাইট'].map(x=>[x,x])},{k:'important',l:'গুরুত্বপূর্ণ — তথ্য পেজের ওপরে বড় করে দেখাবে',t:'check'}],
 row:x=>`<b>${esc(x.title)}</b><span class="muted small">${esc(x.date)} · ${esc(x.tag)}${x.important?' · <span class="tag gold">গুরুত্বপূর্ণ</span>':''}</span>`,sort:(a,b)=>String(b.date).localeCompare(String(a.date))},
materials:{label:'স্টাডি ম্যাটেরিয়ালস',one:'পোস্ট',blank:()=>({title:'',s:'bn',date:today(),cover:'',body:'',points:[],media:[],premium:false}),sort:(a,b)=>String(b.date||'').localeCompare(String(a.date||'')),
 fields:[{k:'title',l:'পোস্টের শিরোনাম',t:'text',req:1},{k:'s',l:'বিষয়',t:'sel',o:()=>Object.entries(MS)},{k:'date',l:'প্রকাশের তারিখ',t:'date'},{k:'cover',l:'কভার ছবির লিংক (ঐচ্ছিক — না দিলে ভিডিও থাম্বনেইল বা রঙিন কভার)',t:'text'},{k:'body',l:'পোস্টের লেখা',t:'post'},{k:'points',l:'মূল পয়েন্ট — প্রতি লাইনে একটি (ঐচ্ছিক)',t:'lines'},{k:'media',l:'সংযুক্তি — পোস্টের শেষে দেখাবে (ছবি, ভিডিও বা PDF-এর লিংক, প্রতি লাইনে একটি)',t:'media'},{k:'premium',l:'শুধু প্রিমিয়াম সদস্যদের জন্য',t:'check'}],
 row:x=>{const md=(x.media||[]).map(mKind);return `<b>${esc(x.title)}</b><span class="muted small">${x.date?esc(x.date)+' · ':''}${MS[x.s]||''}${(x.points||[]).length?' · '+bn(x.points.length)+'টি পয়েন্ট':''}${md.length?' · '+[...new Set(md)].join(', '):''}${x.premium?' · <span class="tag gold">প্রিমিয়াম</span>':''}</span>`}},
tests:{label:'মডেল টেস্ট',one:'মডেল টেস্ট',blank:()=>({n:(DATA.tests||[]).length+1,title:'',count:20,minutes:12,premium:false}),
 fields:[{k:'n',l:'ক্রমিক নম্বর',t:'num',req:1},{k:'title',l:'নাম',t:'text',req:1},{k:'count',l:'প্রশ্ন সংখ্যা (প্রশ্নব্যাংক থেকে এলোমেলোভাবে)',t:'num'},{k:'minutes',l:'সময় (মিনিট)',t:'num'},{k:'premium',l:'শুধু প্রিমিয়াম সদস্যদের জন্য',t:'check'}],
 row:x=>`<b>${esc(x.title)}</b><span class="muted small">#${bn(x.n)} · ${bn(x.count)} প্রশ্ন · ${bn(x.minutes)} মিনিট${x.premium?' · <span class="tag gold">প্রিমিয়াম</span>':' · ফ্রি'}</span>`,sort:(a,b)=>(+a.n||0)-(+b.n||0)},
team:{label:'টিম',one:'সদস্য/পদ',blank:()=>({name:'',role:'',grp:'content',bio:'',work:[],open:false}),
 fields:[{k:'role',l:'পদ',t:'text',req:1},{k:'name',l:'নাম (খালি পদ হলে ফাঁকা রাখুন)',t:'text'},{k:'grp',l:'দল',t:'sel',o:()=>Object.entries(G)},{k:'bio',l:'পরিচিতি',t:'area'},{k:'work',l:'দায়িত্ব (প্রতি লাইনে একটি)',t:'lines'},{k:'open',l:'পদটি খালি — সাইটে "যোগ দিন" কার্ড দেখাবে',t:'check'}],
 row:x=>`<b>${esc(x.open?x.role:x.name)}</b><span class="muted small">${x.open?'<span class="tag gold">খালি পদ</span>':esc(x.role)} · ${G[x.grp]||''}</span>`}};

const SV=(p,z=19)=>`<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const AI={home:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',questions:'<path d="M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V14M12 17.5h.01"/><circle cx="12" cy="12" r="9.5"/>',routines:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',materials:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',notices:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',tests:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',banner:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10M8 9h6M8 12h4"/>',team:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.6 14H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 3.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.4 9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 2z"/>',users:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',payments:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',applications:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 14l2 2 4-4"/>'};
const GROUPS=[['',[['home','ওভারভিউ']]],['কনটেন্ট',[['questions','প্রশ্নব্যাংক'],['routines','রুটিন টেস্ট'],['materials','স্টাডি ম্যাটেরিয়ালস'],['notices','তথ্য'],['tests','মডেল টেস্ট সেট']]],['হোমপেজ ও সাইট',[['banner','হোমপেজ ব্যানার'],['team','টিম'],['settings','সেটিংস']]],['শিক্ষার্থী ও আয়',[['users','শিক্ষার্থী'],['payments','পেমেন্ট'],['applications','টিমে আবেদন']]]];
const TABS=GROUPS.flatMap(g=>g[1]);
const load=async c=>{DATA[c]=await CNT.list(c);if(SC[c]&&SC[c].sort)DATA[c].sort(SC[c].sort);if(c==='questions')DATA[c].reverse();return DATA[c]};

/* ---------- gate ---------- */
async function start(){
try{await CNT.ready()}catch(e){$('#app').innerHTML=`<div class="card gate"><h2>Firebase লোড হয়নি</h2><p class="muted">config.js-এর তথ্য ও ইন্টারনেট সংযোগ দেখুন।</p></div>`;return}
if(!CNT.user||!CNT.admin){
$('#app').innerHTML=`<div class="card gate"><div class="ic" style="margin:0 auto 12px;width:56px;height:56px"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div><h2>অ্যাডমিন লগইন</h2>
${CNT.user&&!CNT.admin?`<p class="muted">${esc(CNT.user.email)} অ্যাকাউন্টটির অ্যাডমিন অনুমতি নেই।</p><button class="btn soft" id="lo">অন্য অ্যাকাউন্টে লগইন</button>`:
CNT.live?'<p class="muted">অ্যাডমিন Google অ্যাকাউন্ট দিয়ে লগইন করুন।</p><button class="btn" id="li">Google দিয়ে লগইন</button>':'<p class="muted">Firebase এখনও যুক্ত হয়নি, তাই প্যানেল ডেমো মোডে চলবে। এখানে যা বদলাবেন, এই ব্রাউজারে সাইটেও দেখাবে।</p><button class="btn" id="li">ডেমো মোডে প্রবেশ করুন</button>'}</div>`;
$('#li')&&($('#li').onclick=async()=>{try{await CNT.login(true);start()}catch(e){fail(e)}});
$('#lo')&&($('#lo').onclick=async()=>{await CNT.logout();start()});return}
$('#who').textContent=CNT.user.email;$('#out').hidden=false;
$('#app').innerHTML=`${CNT.live?'':'<div class="banner">ডেমো মোড — ডেটা শুধু এই ব্রাউজারে সেভ হচ্ছে। config.js-এ Firebase যুক্ত করলে আসল ডাটাবেসে সেভ হবে।</div>'}<div class="adm"><nav class="side" id="side" aria-label="অ্যাডমিন মেনু"></nav><section id="main"></section></div>`;
meta=await CNT.getMeta();
$('#side').innerHTML=GROUPS.map(([g,ts])=>`${g?`<span class="sg">${g}</span>`:''}${ts.map(([k,n])=>`<button data-t="${k}" aria-pressed="${k===tab}"><span class="si">${SV(AI[k])}${n}</span><span class="cnt" id="c-${k}"></span></button>`).join('')}`).join('');
$('#side').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;tab=b.dataset.t;$$('#side button').forEach(x=>x.setAttribute('aria-pressed',x===b));show()};
show()}
$('#out').onclick=async()=>{await CNT.logout();location.reload()};

async function show(){const m=$('#main');m.innerHTML='<p class="muted">লোড হচ্ছে…</p>';
try{if(tab==='home')await home();else if(SC[tab])await crud(tab);else if(tab==='applications')await apps();else if(tab==='payments')await pays();else if(tab==='users')await users();else if(tab==='settings')settings();else if(tab==='routines')await routines();else if(tab==='banner')banner()}catch(e){fail(e);m.innerHTML='<p class="muted">ডেটা লোড হয়নি। Firestore rules ও ইন্টারনেট সংযোগ দেখুন।</p>'}
if(location.hash.slice(1)!==tab)history.replaceState(null,'','#'+tab)}

/* ---------- overview ---------- */
async function home(){const cs=['questions','routines','notices','materials','tests','team','applications','payments','users'];await Promise.all(cs.map(load));
const pend=DATA.payments.filter(p=>p.status==='pending').length,prem=DATA.users.filter(u=>u.premium).length,pastQ=DATA.questions.filter(q=>q.exam!=null&&q.exam!=='').length,newApp=DATA.applications.filter(a=>!a.status||a.status==='new').length;
const t0=today(),upc=DATA.routines.filter(r=>r.date&&r.date>=t0).length;
const box=(k,t,v,sub,col)=>`<button class="card stat ${col}" data-go="${k}"><span class="sic">${SV(AI[k],20)}</span><b>${bn(v)}</b><span>${t}</span>${sub?`<small>${sub}</small>`:''}</button>`;
const act=(attr,t,d,k,col)=>`<button class="card qact ${col}" ${attr}><span class="sic">${SV(AI[k],20)}</span><span class="grow"><b>${t}</b><small>${d}</small></span><span class="pl">+</span></button>`;
$('#main').innerHTML=`${CNT.live&&!DATA.questions.length?`<div class="card alert" style="display:block!important"><b>ডাটাবেস এখনও খালি</b><p class="small" style="margin:6px 0 12px">সাইটের সাথে দেওয়া ${bn(CNT.seedCount())}টি আইটেম (৩,৫০০ প্রশ্ন, রুটিন টেস্ট, ম্যাটেরিয়ালস, তথ্য, টিম) এক ক্লিকে Firestore-এ তুলে দিন।</p><button class="btn" id="seedgo">স্টার্টার ডেটা ইমপোর্ট করুন</button> <span class="small muted" id="seedst"></span></div>`:''}<h1 class="ah">স্বাগতম 👋 <span class="muted">${esc(CNT.user.name||CNT.user.email||'')}</span></h1>
${pend?`<button class="card alert" data-go="payments"><b>${bn(pend)}টি পেমেন্ট যাচাইয়ের অপেক্ষায়</b><span>দেখুন →</span></button>`:''}${newApp?`<button class="card alert" data-go="applications"><b>${bn(newApp)}টি নতুন টিম-আবেদন</b><span>দেখুন →</span></button>`:''}
<h2 class="ah2">কনটেন্ট</h2><div class="sgrid s4">${box('questions','প্রশ্নব্যাংক',DATA.questions.length,`বিগত প্রশ্ন ${bn(pastQ)}টি`,'c1')}${box('routines','রুটিন টেস্ট',DATA.routines.length,`সামনে ${bn(upc)}টি`,'c3')}${box('materials','স্টাডি ম্যাটেরিয়ালস',DATA.materials.length,'নোট, ছবি, ভিডিও, PDF','c4')}${box('notices','তথ্য',DATA.notices.length,'','c5')}</div>
<h2 class="ah2">শিক্ষার্থী ও আয়</h2><div class="sgrid s4">${box('users','শিক্ষার্থী',DATA.users.length,`প্রিমিয়াম ${bn(prem)} জন`,'c2')}${box('payments','পেমেন্ট',DATA.payments.length,pend?`অপেক্ষায় ${bn(pend)}টি`:'সব যাচাই করা','c2')}${box('tests','মডেল টেস্ট সেট',DATA.tests.length,'প্র্যাকটিস › পূর্ণাঙ্গ','c1')}${box('team','টিম',DATA.team.length,`আবেদন ${bn(DATA.applications.length)}টি`,'c3')}</div>
<h2 class="ah2">দ্রুত কাজ</h2><div class="qgrid">
${act('data-new="questions"','নতুন প্রশ্ন','একটি করে প্রশ্ন যোগ করুন','questions','c1')}
${act('data-csv','CSV থেকে প্রশ্ন','একসাথে অনেক প্রশ্ন আপলোড','questions','c1')}
${act('data-go="routines"','রুটিন টেস্ট বানান','বিগত/নতুন প্রশ্ন দিয়ে সূচি সাজান','routines','c3')}
${act('data-new="materials"','নতুন ম্যাটেরিয়াল পোস্ট','ব্লগের মতো লেখা, ছবি, ভিডিও, PDF','materials','c4')}
${act('data-new="notices"','নতুন তথ্য','পরীক্ষা, সিলেবাস, ফলাফল','notices','c5')}
${act('data-go="banner"','হোমপেজ ব্যানার','শুরুর ব্যানারের লেখা ও ছবি','banner','c2')}</div>
<h2 class="ah2">বিষয় অনুযায়ী প্রশ্ন</h2><div class="card" style="padding:6px 16px">${Object.entries(S).map(([k,n])=>{const c=DATA.questions.filter(q=>q.s===k).length,mx=Math.max(1,...Object.keys(S).map(s=>DATA.questions.filter(q=>q.s===s).length));
return `<div class="brow"><span>${n}</span><span class="meter"><b style="width:${c/mx*100}%"></b></span><b>${bn(c)}</b></div>`}).join('')}</div>`;
cs.forEach(c=>{const e=$('#c-'+c);if(e)e.textContent=bn(DATA[c].length)});const pe=$('#c-payments');if(pe)pe.textContent=pend?bn(pend):'';
const sg=$('#seedgo');if(sg)sg.onclick=async()=>{sg.disabled=true;try{const n=await CNT.importSeed((d,t)=>$('#seedst').textContent=`${bn(d)}/${bn(t)} সেভ হয়েছে…`);toast(bn(n)+'টি আইটেম ইমপোর্ট হয়েছে');meta=await CNT.getMeta();home()}catch(err){sg.disabled=false;fail(err)}};
$('#main').onclick=e=>{const g=e.target.closest('[data-go]'),n=e.target.closest('[data-new]');
if(g){tab=g.dataset.go;$$('#side button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===tab));show()}
if(n)form(n.dataset.new);if(e.target.closest('[data-csv]'))importCSV()}}

/* ---------- homepage banner ---------- */
const BTH={teal:'টিল',violet:'বেগুনি',sunset:'সূর্যাস্ত (কোরাল)',ocean:'নীল'};
function banner(){const b=Object.assign({on:true,badge:'',title:'',text:'',btn:'',link:'',btn2:'',link2:'',img:'',theme:'teal'},meta.banner||{});
$('#main').innerHTML=`<h1 class="ah">হোমপেজ ব্যানার</h1><p class="muted" style="margin-top:-8px">সাইটের একদম ওপরে যে ব্যানার দেখায়, তার লেখা, বাটন, ছবি ও রং এখান থেকে বদলান। পাশে সঙ্গে সঙ্গে প্রিভিউ দেখাবে।</p>
<div class="bgrid"><form class="form aform card" id="bf" style="padding:18px" novalidate>
<label class="chk" style="margin-top:0!important"><input id="b_on" type="checkbox"${b.on?' checked':''}> ব্যানার দেখান</label>
<label for="b_badge">ছোট ট্যাগ</label><input id="b_badge" value="${esc(b.badge)}" placeholder="যেমন: নতুন রুটিন শুরু">
<label for="b_title">শিরোনাম</label><textarea id="b_title" rows="2">${esc(b.title)}</textarea>
<label for="b_text">ছোট বিবরণ</label><textarea id="b_text" rows="2">${esc(b.text)}</textarea>
<div class="cgrid2"><div><label for="b_btn">প্রধান বাটনের লেখা</label><input id="b_btn" value="${esc(b.btn)}"></div><div><label for="b_link">প্রধান বাটনের লিংক</label><input id="b_link" value="${esc(b.link)}" placeholder="routine.html"></div>
<div><label for="b_btn2">দ্বিতীয় বাটন (ঐচ্ছিক)</label><input id="b_btn2" value="${esc(b.btn2)}"></div><div><label for="b_link2">দ্বিতীয় বাটনের লিংক</label><input id="b_link2" value="${esc(b.link2)}" placeholder="past.html"></div></div>
<label for="b_img">ছবির লিংক (ঐচ্ছিক — না দিলে ডিজাইন করা ছবি দেখাবে)</label><input id="b_img" value="${esc(b.img)}" placeholder="https://…/banner.png">
<label for="b_theme">রং</label><select id="b_theme">${Object.entries(BTH).map(([k,n])=>`<option value="${k}"${k===b.theme?' selected':''}>${n}</option>`).join('')}</select>
<div class="qa" style="margin-top:18px"><button class="btn">ব্যানার সেভ করুন</button></div></form>
<div><p class="muted small" style="margin:0 0 8px">প্রিভিউ</p><div id="bprev"></div></div></div>`;
const rd=()=>({on:$('#b_on').checked,badge:$('#b_badge').value.trim(),title:$('#b_title').value.trim(),text:$('#b_text').value.trim(),btn:$('#b_btn').value.trim(),link:$('#b_link').value.trim(),btn2:$('#b_btn2').value.trim(),link2:$('#b_link2').value.trim(),img:$('#b_img').value.trim(),theme:$('#b_theme').value});
const pv=()=>{const x=rd();$('#bprev').innerHTML=x.on?`<div class="bpv t-${x.theme}">${x.badge?`<span class="bb">${esc(x.badge)}</span>`:''}<b>${esc(x.title||'শিরোনাম লিখুন')}</b>${x.text?`<p>${esc(x.text)}</p>`:''}<div>${x.btn?`<span class="b1">${esc(x.btn)}</span>`:''}${x.btn2?`<span class="b2">${esc(x.btn2)}</span>`:''}</div>${x.img?`<img src="${esc(x.img)}" alt="">`:''}</div>`:'<p class="muted">ব্যানার বন্ধ আছে — হোমপেজ সরাসরি সেকশনগুলো দিয়ে শুরু হবে।</p>'};
$('#bf').oninput=pv;$('#bf').onchange=pv;pv();
$('#bf').onsubmit=async e=>{e.preventDefault();const x=rd();if(x.on&&!x.title)return toast('শিরোনাম দিন');const m=Object.assign({},meta,{banner:x});try{await CNT.saveMeta(m);meta=m;toast('ব্যানার সেভ হয়েছে')}catch(err){fail(err)}}}

/* ---------- generic list ---------- */
let qf={s:'',c:'',exam:'',q:''},lim=50;
async function crud(c){const sc=SC[c];await load(c);if(c==='questions')meta=await CNT.getMeta();lim=50;
const m=$('#main');
m.innerHTML=`<div class="ahead"><h1 class="ah">${sc.label} <span class="muted">(${bn(DATA[c].length)})</span></h1><div class="qa">${c==='questions'?'<button class="btn soft sm" data-csv>CSV আপলোড</button><button class="btn soft sm" data-exp>CSV ডাউনলোড</button>':''}<button class="btn sm" data-new>+ নতুন ${sc.one}</button></div></div>
${c==='questions'?`<div class="filt"><input class="search" id="fq" type="search" placeholder="প্রশ্ন খুঁজুন…" value="${esc(qf.q)}"><select id="fs"><option value="">সব বিষয়</option>${Object.entries(S).map(([k,n])=>`<option value="${k}"${qf.s===k?' selected':''}>${n}</option>`).join('')}</select><select id="fc"></select><select id="fe"><option value="">সব প্রশ্ন</option><option value="none"${qf.exam==='none'?' selected':''}>শুধু প্র্যাকটিস প্রশ্ন</option>${(meta.exams||[]).map(e=>`<option value="${e}"${qf.exam==String(e)?' selected':''}>${ord(e)} নিবন্ধন</option>`).join('')}</select></div>`:''}
<div id="list"></div>`;
const fc=()=>{const f=$('#fc');if(!f)return;f.innerHTML=`<option value="">সব অধ্যায়</option>`+(qf.s?(meta.chapters[qf.s]||[]).map((n,i)=>`<option value="${i}"${qf.c===String(i)?' selected':''}>${esc(n)}</option>`).join(''):'');f.disabled=!qf.s};fc();
const items=()=>DATA[c].filter(x=>c!=='questions'||((!qf.s||x.s===qf.s)&&(qf.c===''||String(x.c)===qf.c)&&(!qf.exam||(qf.exam==='none'?(x.exam==null||x.exam===''):String(x.exam)===qf.exam))&&(!qf.q||(x.q+' '+(x.o||[]).join(' ')).toLowerCase().includes(qf.q))));
const draw=()=>{const a=items();$('#list').innerHTML=(a.length?'':'<p class="muted">কিছু পাওয়া যায়নি।</p>')+a.slice(0,lim).map(x=>`<div class="card arow"><div class="grow">${sc.row(x)}</div><div class="acts"><button class="btn soft sm" data-ed="${esc(x.id)}">এডিট</button><button class="btn soft sm del" data-del="${esc(x.id)}">মুছুন</button></div></div>`).join('')+(a.length>lim?`<p style="text-align:center"><button class="btn soft" data-more>আরও দেখুন (${bn(a.length-lim)}টি বাকি)</button></p>`:'')};draw();
m.oninput=e=>{if(e.target.id==='fq'){qf.q=e.target.value.trim().toLowerCase();lim=50;draw()}};
m.onchange=e=>{const id=e.target.id;if(id==='fs'){qf.s=e.target.value;qf.c='';fc()}if(id==='fc')qf.c=e.target.value;if(id==='fe')qf.exam=e.target.value;lim=50;draw()};
m.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
if(b.hasAttribute('data-new'))form(c);if(b.hasAttribute('data-csv'))importCSV();if(b.hasAttribute('data-exp'))exportCSV(items());
if(b.hasAttribute('data-more')){lim+=50;draw()}
if(b.dataset.ed)form(c,DATA[c].find(x=>x.id===b.dataset.ed));
if(b.dataset.del){if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='নিশ্চিত?';setTimeout(()=>{b.classList.remove('sure');b.textContent='মুছুন'},3000);return}
try{await CNT.remove(c,b.dataset.del);DATA[c]=DATA[c].filter(x=>x.id!==b.dataset.del);toast('মুছে ফেলা হয়েছে');draw();$('.ah .muted').textContent=`(${bn(DATA[c].length)})`}catch(err){fail(err)}}}}

/* ---------- form ---------- */
function field(f,v,o){const id='f_'+f.k;
if(f.t==='text')return `<label for="${id}">${f.l}</label><input id="${id}" value="${esc(v)}">`;
if(f.t==='num')return `<label for="${id}">${f.l}</label><input id="${id}" type="number" inputmode="numeric" value="${esc(v)}">`;
if(f.t==='date')return `<label for="${id}">${f.l}</label><input id="${id}" type="date" value="${esc(v)}">`;
if(f.t==='area')return `<label for="${id}">${f.l}</label><textarea id="${id}">${esc(v)}</textarea>`;
if(f.t==='lines')return `<label for="${id}">${f.l}</label><textarea id="${id}" rows="5">${esc((v||[]).join('\n'))}</textarea>`;
if(f.t==='post')return `<label for="${id}">${f.l}</label><textarea id="${id}" rows="14" class="ptxt" placeholder="## উপশিরোনাম\nসাধারণ অনুচ্ছেদ লিখুন…\n- তালিকার পয়েন্ট\n> গুরুত্বপূর্ণ টিপস\nhttps://youtu.be/… (আলাদা লাইনে লিংক দিলে ভিডিও/ছবি/PDF সেখানেই দেখাবে)">${esc(v)}</textarea><p class="muted small" style="margin:6px 0 0">লেখার নিয়ম: <b>## </b> দিয়ে উপশিরোনাম, <b>- </b> দিয়ে তালিকা, <b>&gt; </b> দিয়ে টিপস বক্স, <b>**লেখা**</b> দিয়ে বোল্ড। কোনো লাইনে শুধু ছবি/ভিডিও/PDF-এর লিংক দিলে পোস্টের ঠিক সেই জায়গায় প্রিভিউ দেখাবে।</p>`;
if(f.t==='media')return `<label for="${id}">${f.l}</label><textarea id="${id}" rows="4" placeholder="https://youtu.be/…\nhttps://example.com/note.pdf\nhttps://i.ibb.co/…/photo.jpg">${esc((v||[]).join('\n'))}</textarea><p class="muted small" style="margin:6px 0 0">YouTube/Vimeo ভিডিও, Google Drive ফাইল, PDF লিংক আর ছবির লিংক (.jpg, .png) সাইটে সরাসরি প্রিভিউ হবে। অন্য লিংক বাটন হিসেবে দেখাবে।</p><div class="mprev" id="mprev"></div>`;
if(f.t==='check')return `<label class="chk"><input id="${id}" type="checkbox"${v?' checked':''}> ${f.l}</label>`;
if(f.t==='sel')return `<label for="${id}">${f.l}</label><select id="${id}">${f.o().map(([k,n])=>`<option value="${esc(k)}"${String(k)===String(v??'')?' selected':''}>${esc(n)}</option>`).join('')}</select>`;
if(f.t==='chap')return `<label for="${id}">${f.l}</label><select id="${id}">${(meta.chapters[o.s]||[]).map((n,i)=>`<option value="${i}"${i===+v?' selected':''}>${esc(n)}</option>`).join('')||'<option value="0">— সেটিংসে অধ্যায় যোগ করুন —</option>'}</select>`;
if(f.t==='opts')return `<label>${f.l}</label><div class="ogrid">${[0,1,2,3].map(i=>`<div class="oin"><span>${L[i]}</span><input id="f_o${i}" value="${esc((v||[])[i])}" aria-label="অপশন ${L[i]}"></div>`).join('')}</div>`;
if(f.t==='ans')return `<label>${f.l}</label><div class="ans">${[0,1,2,3].map(i=>`<label><input type="radio" name="f_a" value="${i}"${i===+v?' checked':''}><span>${L[i]}</span></label>`).join('')}</div>`}
function form(c,x,pre){const sc=SC[c],o=x?JSON.parse(JSON.stringify(x)):Object.assign(sc.blank(),pre||{});
const render=()=>`<form class="form aform" id="af" novalidate>${sc.fields.map(f=>field(f,o[f.k],o)).join('')}<div class="err" id="ae"></div></form>`;
open((x?'এডিট: ':'নতুন ')+sc.one,render(),`<button class="btn soft" data-c>বাতিল</button><span class="grow"></span>${x?'':'<button class="btn soft" data-sv="again">সেভ ও আরেকটি</button>'}<button class="btn" data-sv="1">সেভ করুন</button>`);
$('#ovb').onchange=e=>{if(e.target.id==='f_s'&&c==='questions'){read();o.c=0;$('#ovb').innerHTML=render()}};
const mp=()=>{const t=$('#f_media'),p=$('#mprev');if(!t||!p)return;p.innerHTML=t.value.split('\n').map(x=>x.trim()).filter(Boolean).map(u=>`<span class="tag${mKind(u)==='লিংক'?'':' gold'}">${mKind(u)}</span>`).join(' ')};$('#ovb').oninput=e=>{if(e.target.id==='f_media')mp()};mp();
function read(){sc.fields.forEach(f=>{const el=$('#f_'+f.k);
if(f.t==='opts')o.o=[0,1,2,3].map(i=>$('#f_o'+i).value.trim());else if(f.t==='ans'){const r=$('input[name=f_a]:checked');o.a=r?+r.value:0}
else if(f.t==='check')o[f.k]=el.checked;else if(f.t==='lines'||f.t==='media')o[f.k]=el.value.split('\n').map(s=>s.trim()).filter(Boolean);
else if(f.t==='num'||f.t==='chap')o[f.k]=num(el.value);else if(f.t==='sel'&&f.n)o[f.k]=num(el.value);else o[f.k]=el.value.trim()})}
$('#ovf').onclick=async e=>{if(e.target.closest('[data-c]'))return close();const b=e.target.closest('[data-sv]');if(!b)return;read();
const miss=sc.fields.find(f=>f.req&&(o[f.k]==null||o[f.k]===''));if(miss)return $('#ae').textContent=`"${miss.l}" দিতে হবে।`;
if(c==='questions'&&o.o.some(v=>!v))return $('#ae').textContent='চারটি অপশনই লিখুন।';
if(c==='questions'&&o.exam==null)o.level=null;
$$('#ovf button').forEach(x=>x.disabled=true);
try{await CNT.save(c,o);toast('সেভ হয়েছে');if(SC[tab])crud(tab);if(b.dataset.sv==='again'){form(c,null,c==='questions'?{s:o.s,c:o.c,exam:o.exam,level:o.level}:{});setTimeout(()=>{const q=$('#f_q')||$('#f_title')||$('#f_role');q&&q.focus()},50)}else close()}
catch(err){fail(err);$$('#ovf button').forEach(x=>x.disabled=false)}}}

/* ---------- routine tests ---------- */
const rSort=a=>a.sort((x,y)=>(+x.n||0)-(+y.n||0)||String(x.date||'').localeCompare(String(y.date||'')));
async function routines(){await Promise.all([load('routines'),DATA.questions?null:load('questions')]);rSort(DATA.routines);const m=$('#main');
const draw=()=>{m.innerHTML=`<div class="ahead"><h1 class="ah">রুটিন টেস্ট <span class="muted">(${bn(DATA.routines.length)})</span></h1><div class="qa"><button class="btn soft sm" data-full>+ পূর্ণাঙ্গ মডেল টেস্ট</button><button class="btn sm" data-new>+ নতুন রুটিন টেস্ট</button></div></div>
<p class="muted small" style="margin-top:0">শিক্ষার্থীরা এই ক্রমেই টেস্টগুলো দেখবে। প্রতিটি টেস্টে প্রশ্নব্যাংক/বিগত প্রশ্ন থেকে বা নতুন প্রশ্ন লিখে প্রশ্ন যোগ করুন।</p>
${DATA.routines.map((r,k)=>`<div class="card arow"><span class="ic" style="width:42px;height:42px;font-size:15px">${bn(k+1)}</span><div class="grow"><b>${esc(r.title)}</b><span class="muted small">${r.date?esc(r.date)+' · ':''}${bn((r.items||[]).length)} প্রশ্ন · ${bn(r.minutes||0)} মিনিট${r.premium?' · <span class="tag gold">প্রিমিয়াম</span>':' · ফ্রি'}${r.note?' · '+esc(r.note):''}</span></div>
<div class="acts"><button class="btn soft sm" data-up="${k}"${k?'':' disabled'} aria-label="ওপরে">↑</button><button class="btn soft sm" data-dn="${k}"${k<DATA.routines.length-1?'':' disabled'} aria-label="নিচে">↓</button><button class="btn soft sm" data-ed="${k}">এডিট</button><button class="btn soft sm del" data-del="${k}">মুছুন</button></div></div>`).join('')||'<p class="muted">এখনও কোনো রুটিন টেস্ট নেই। "+ নতুন রুটিন টেস্ট" চাপুন।</p>'}`};
const renum=async()=>{for(let i=0;i<DATA.routines.length;i++){const r=DATA.routines[i];if(+r.n!==i+1){r.n=i+1;await CNT.save('routines',{id:r.id,n:i+1})}}};
draw();
m.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const R=DATA.routines;
try{if(b.hasAttribute('data-new'))return editR(null);if(b.hasAttribute('data-full'))return editR(null,'full');
if(b.dataset.ed)return editR(R[b.dataset.ed]);
if(b.dataset.up||b.dataset.dn){const i=+(b.dataset.up??b.dataset.dn),j=b.dataset.up?i-1:i+1;[R[i],R[j]]=[R[j],R[i]];await renum();draw();return toast('ক্রম বদলানো হয়েছে')}
if(b.dataset.del){if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='নিশ্চিত?';setTimeout(()=>{b.classList.remove('sure');b.textContent='মুছুন'},3000);return}
await CNT.remove('routines',R[b.dataset.del].id);R.splice(+b.dataset.del,1);await renum();draw();toast('মুছে ফেলা হয়েছে')}}catch(err){fail(err)}}}

function editR(x,preset){const Qs=DATA.questions,QM=new Map(Qs.map(q=>[String(q.id),q]));
const r=x?JSON.parse(JSON.stringify(x)):{title:preset==='full'?'পূর্ণাঙ্গ মডেল টেস্ট '+bn(String((DATA.routines.length+1)).padStart(2,'0')):'',date:today(),minutes:preset==='full'?60:15,premium:false,note:preset==='full'?'চার বিষয় · ২৫ করে':'',items:[]};
r.items=r.items||[];let at=preset==='full'?'full':'bank';const f={exam:'',level:'',s:'',c:'',q:''};let nq={s:'bn',c:0,q:'',o:['','','',''],a:0,e:''};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const qOf=it=>it.r!=null?QM.get(String(it.r)):it;
const has=id=>r.items.some(it=>String(it.r)===String(id));
const pool=()=>Qs.filter(q=>(f.exam===''||(f.exam==='none'?(q.exam==null||q.exam===''):f.exam==='past'?(q.exam!=null&&q.exam!==''):String(q.exam)===f.exam))&&(f.level===''||String(q.level)===f.level)&&(!f.s||q.s===f.s)&&(f.c===''||String(q.c)===f.c)&&(!f.q||(q.q+' '+(q.o||[]).join(' ')).toLowerCase().includes(f.q)));
const m=$('#main');
const sel=(id,opts,v)=>`<select id="${id}">${opts.map(([k,n])=>`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(n)}</option>`).join('')}</select>`;
function addPanel(){
if(at==='bank'){const p=pool(),avail=p.filter(q=>!has(q.id));return `<div class="filt">${sel('rx',[['','সব প্রশ্ন'],['past','শুধু বিগত প্রশ্ন'],['none','শুধু প্র্যাকটিস প্রশ্ন'],...(meta.exams||[]).map(e=>[e,ord(e)+' নিবন্ধন'])],f.exam)}${sel('rl',[['','সব পর্যায়'],...LV.map((l,i)=>[i,l])],f.level)}${sel('rs',[['','সব বিষয়'],...Object.entries(S)],f.s)}${sel('rc',[['','সব অধ্যায়'],...(f.s?(meta.chapters[f.s]||[]).map((n,i)=>[i,n]):[])],f.c)}<input class="search" id="rq" type="search" placeholder="খুঁজুন…" value="${esc(f.q)}"></div>
<div class="rbadd"><span class="muted small">${bn(p.length)}টি মিলেছে · যোগ করা যাবে ${bn(avail.length)}টি</span><span class="grow"></span><input id="rn" type="number" min="1" value="25" aria-label="কয়টি" style="width:80px;min-height:40px;padding:0 10px;border-radius:11px;border:1px solid var(--line);background:var(--card)"><button class="btn sm" data-rand>এলোমেলো যোগ</button><button class="btn soft sm" data-all>সব যোগ (সর্বোচ্চ ১০০)</button></div>
<div class="rbl">${p.slice(0,40).map(q=>`<div class="rbi"><div class="grow"><b>${esc(q.q)}</b><span class="muted small">${S[q.s]||''} · ${esc((meta.chapters[q.s]||[])[q.c]||'')}${q.exam!=null&&q.exam!==''?` · ${ord(q.exam)} ${LV[q.level]||''}`:''} · উত্তর ${L[q.a]}</span></div><button class="btn ${has(q.id)?'soft':''} sm" data-add="${esc(q.id)}"${has(q.id)?' disabled':''}>${has(q.id)?'যোগ হয়েছে':'+ যোগ'}</button></div>`).join('')}${p.length>40?`<p class="muted small">প্রথম ৪০টি দেখানো হচ্ছে — ফিল্টার দিয়ে খুঁজুন অথবা "এলোমেলো যোগ" ব্যবহার করুন।</p>`:''}</div>`}
if(at==='new')return `<div class="form aform">${'<label for="ns">বিষয়</label>'+sel('ns',Object.entries(S),nq.s)}<label for="nc">অধ্যায়</label>${sel('nc',(meta.chapters[nq.s]||[]).map((n,i)=>[i,n]),nq.c)}
<label for="nq">প্রশ্ন</label><textarea id="nq">${esc(nq.q)}</textarea><label>অপশন</label><div class="ogrid">${[0,1,2,3].map(i=>`<div class="oin"><span>${L[i]}</span><input id="no${i}" value="${esc(nq.o[i])}" aria-label="অপশন ${L[i]}"></div>`).join('')}</div>
<label>সঠিক উত্তর</label><div class="ans">${[0,1,2,3].map(i=>`<label><input type="radio" name="na" value="${i}"${i===nq.a?' checked':''}><span>${L[i]}</span></label>`).join('')}</div>
<label for="ne">ব্যাখ্যা (ঐচ্ছিক)</label><textarea id="ne">${esc(nq.e)}</textarea><label class="chk"><input id="nb" type="checkbox"> প্রশ্নব্যাংকেও সেভ করুন (প্র্যাকটিসে দেখাবে)</label><div class="err" id="nerr"></div><p><button class="btn" data-nadd>+ টেস্টে যোগ করুন</button></p></div>`;
return `<p class="muted small" style="margin-top:0">প্রতি বিষয় থেকে কয়টি প্রশ্ন এলোমেলোভাবে নেওয়া হবে ঠিক করুন। আসল প্রিলিমিনারির মতো ২৫ করে মোট ১০০।</p>
<div class="fgrid">${Object.entries(S).map(([k,n])=>`<label>${n}<input type="number" min="0" id="fn_${k}" value="25"></label>`).join('')}</div>
<div class="filt">${sel('fsrc',[['all','সব প্রশ্ন থেকে'],['past','শুধু বিগত প্রশ্ন থেকে'],['none','শুধু প্র্যাকটিস প্রশ্ন থেকে']],'all')}${sel('fmode',[['replace','আগের প্রশ্ন সরিয়ে নতুন করে'],['add','আগের প্রশ্নের সাথে যোগ করে']],'replace')}</div>
<p><button class="btn" data-mkfull>পূর্ণাঙ্গ টেস্ট সাজিয়ে দিন</button></p>`}
function list(){return r.items.map((it,k)=>{const q=qOf(it);return `<div class="rsi"><span class="rsn">${bn(k+1)}</span><div class="grow">${q?`<b>${esc(q.q)}</b><span class="muted small">${S[q.s]||''} · উত্তর ${L[+q.a]}. ${esc((q.o||[])[+q.a])} · ${it.r!=null?(q.exam!=null&&q.exam!==''?`<span class="tag gold">${ord(q.exam)} ${LV[q.level]||''}</span>`:'প্রশ্নব্যাংক'):'<span class="tag">নতুন প্রশ্ন</span>'}</span>`:'<span class="muted">প্রশ্নটি প্রশ্নব্যাংকে আর নেই</span>'}</div><div class="acts"><button class="btn soft sm" data-iu="${k}"${k?'':' disabled'} aria-label="ওপরে">↑</button><button class="btn soft sm" data-id="${k}"${k<r.items.length-1?'':' disabled'} aria-label="নিচে">↓</button><button class="btn soft sm" data-ix="${k}" aria-label="সরান">✕</button></div></div>`}).join('')||'<p class="muted small">এখনও কোনো প্রশ্ন যোগ হয়নি। নিচের অংশ থেকে প্রশ্ন যোগ করুন।</p>'}
const cnt=()=>{const c={};r.items.forEach(it=>{const q=qOf(it);if(q)c[q.s]=(c[q.s]||0)+1});return Object.entries(S).filter(([k])=>c[k]).map(([k,n])=>`${n} ${bn(c[k])}`).join(' · ')};
function render(){m.innerHTML=`<div class="ahead"><h1 class="ah">${x?'এডিট: রুটিন টেস্ট':'নতুন রুটিন টেস্ট'}</h1><div class="qa"><button class="btn soft sm" data-back>← তালিকায় ফিরুন</button><button class="btn sm" data-save>সেভ করুন</button></div></div>
<div class="card" style="padding:18px"><div class="form aform rmeta"><div><label for="rt">টেস্টের নাম</label><input id="rt" value="${esc(r.title)}" placeholder="যেমন: বাংলা — সন্ধি ও সমাস"></div><div><label for="rd">তারিখ (সূচি)</label><input id="rd" type="date" value="${esc(r.date||'')}"></div><div><label for="rm">সময় (মিনিট)</label><input id="rm" type="number" min="1" value="${esc(r.minutes)}"></div><div><label for="rnote">ছোট নোট (ঐচ্ছিক)</label><input id="rnote" value="${esc(r.note||'')}" placeholder="যেমন: বিগত প্রশ্ন থেকে"></div></div>
<label class="chk"><input id="rp" type="checkbox"${r.premium?' checked':''}> শুধু প্রিমিয়াম সদস্যদের জন্য</label><div class="err" id="rerr"></div></div>
<h2 class="ah2">টেস্টের প্রশ্ন <span class="muted small">(${bn(r.items.length)}টি${r.items.length?' · '+cnt():''})</span>${r.items.length?' <button class="btn soft sm" data-clear style="margin-inline-start:8px">সব সরান</button> <button class="btn soft sm" data-shuf>এলোমেলো সাজান</button>':''}</h2><div class="card rsl">${list()}</div>
<h2 class="ah2">প্রশ্ন যোগ করুন</h2><div class="tabs t3" id="rtab">${[['bank','প্রশ্নব্যাংক / বিগত প্রশ্ন'],['new','নতুন প্রশ্ন লিখুন'],['full','পূর্ণাঙ্গ মডেল টেস্ট']].map(([k,n])=>`<button data-tab="${k}" aria-pressed="${k===at}">${n}</button>`).join('')}</div><div class="card" style="padding:18px" id="rap">${addPanel()}</div>`}
const keep=()=>{r.title=$('#rt').value.trim();r.date=$('#rd').value;r.minutes=num($('#rm').value)||0;r.note=$('#rnote').value.trim();r.premium=$('#rp').checked;
if(at==='new'&&$('#nq')){nq={s:$('#ns').value,c:+$('#nc').value||0,q:$('#nq').value.trim(),o:[0,1,2,3].map(i=>$('#no'+i).value.trim()),a:+(($('input[name=na]:checked')||{}).value||0),e:$('#ne').value.trim()}}};
const re=()=>{const y=scrollY;render();scrollTo(0,y)};
render();
m.oninput=e=>{if(e.target.id==='rq'){f.q=e.target.value.trim().toLowerCase();keep();const pos=e.target.selectionStart;$('#rap').innerHTML=addPanel();const q=$('#rq');q.focus();q.setSelectionRange(pos,pos)}};
m.onchange=e=>{const id=e.target.id;keep();if(id==='rx')f.exam=e.target.value;else if(id==='rl')f.level=e.target.value;else if(id==='rs'){f.s=e.target.value;f.c=''}else if(id==='rc')f.c=e.target.value;else if(id==='ns'){nq.s=e.target.value;nq.c=0}else return;$('#rap').innerHTML=addPanel()};
m.onclick=async e=>{const b=e.target.closest('button');if(!b)return;keep();
if(b.dataset.tab){at=b.dataset.tab;return re()}
if(b.hasAttribute('data-back'))return routines();
if(b.dataset.add){r.items.push({r:b.dataset.add});return re()}
if(b.hasAttribute('data-rand')||b.hasAttribute('data-all')){const av=pool().filter(q=>!has(q.id)),n=b.hasAttribute('data-all')?100:Math.max(1,num($('#rn').value)||25);const pick=(b.hasAttribute('data-all')?av:shuf(av)).slice(0,n);
if(!pick.length)return toast('যোগ করার মতো প্রশ্ন নেই');pick.forEach(q=>r.items.push({r:q.id}));toast(bn(pick.length)+'টি প্রশ্ন যোগ হয়েছে');return re()}
if(b.hasAttribute('data-nadd')){if(!nq.q)return $('#nerr').textContent='প্রশ্ন লিখুন।';if(nq.o.some(v=>!v))return $('#nerr').textContent='চারটি অপশনই লিখুন।';
const toBank=$('#nb').checked;try{if(toBank){const id=await CNT.save('questions',Object.assign({},nq,{exam:null,level:null}));const q=Object.assign({id},nq);DATA.questions.unshift(q);QM.set(String(id),q);r.items.push({r:id})}else r.items.push(Object.assign({},nq))}catch(err){return fail(err)}
nq={s:nq.s,c:nq.c,q:'',o:['','','',''],a:0,e:''};toast('প্রশ্ন যোগ হয়েছে');return re()}
if(b.hasAttribute('data-mkfull')){const src=$('#fsrc').value,mode=$('#fmode').value;const ok=q=>src==='all'||(src==='past'?(q.exam!=null&&q.exam!==''):(q.exam==null||q.exam===''));
if(mode==='replace')r.items=[];let added=0;Object.keys(S).forEach(k=>{const n=Math.max(0,num($('#fn_'+k).value)||0);const p=shuf(Qs.filter(q=>q.s===k&&ok(q)&&!has(q.id))).slice(0,n);p.forEach(q=>r.items.push({r:q.id}));added+=p.length});
if(!r.minutes||r.minutes<30)r.minutes=60;toast(bn(added)+'টি প্রশ্ন সাজানো হয়েছে');return re()}
if(b.dataset.iu!=null){const i=+b.dataset.iu;[r.items[i-1],r.items[i]]=[r.items[i],r.items[i-1]];return re()}
if(b.dataset.id!=null){const i=+b.dataset.id;[r.items[i+1],r.items[i]]=[r.items[i],r.items[i+1]];return re()}
if(b.dataset.ix!=null){r.items.splice(+b.dataset.ix,1);return re()}
if(b.hasAttribute('data-clear')){r.items=[];return re()}
if(b.hasAttribute('data-shuf')){r.items=shuf(r.items);return re()}
if(b.hasAttribute('data-save')){if(!r.title)return $('#rerr').textContent='টেস্টের নাম দিন।';if(!r.items.length)return $('#rerr').textContent='অন্তত একটি প্রশ্ন যোগ করুন।';
if(!r.minutes)r.minutes=Math.max(5,Math.round(r.items.length*.6));if(!x)r.n=DATA.routines.length+1;b.disabled=true;
try{const o=Object.assign({},r);if(x)o.id=x.id;await CNT.save('routines',o);toast('সেভ হয়েছে');routines()}catch(err){b.disabled=false;fail(err)}}}}
/* ---------- CSV ---------- */
const CSVH='বিষয়,অধ্যায়,প্রশ্ন,ক,খ,গ,ঘ,উত্তর,ব্যাখ্যা,পরীক্ষা,পর্যায়';
function parseCSV(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];
if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}else if(ch==='"')q=true;else if(ch===','||ch==='\t'){r.push(f);f=''}
else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(f);rows.push(r);r=[];f=''}else f+=ch}
if(f||r.length){r.push(f);rows.push(r)}return rows.filter(x=>x.some(c=>c.trim()))}
const SMAP={'bn':'bn','বাংলা':'bn','bangla':'bn','en':'en','english':'en','ইংরেজি':'en','math':'math','গণিত':'math','gk':'gk','সাধারণ জ্ঞান':'gk','general knowledge':'gk'};
function toQ(r,i){const c=r.map(x=>(x||'').trim()),err=m=>({err:`লাইন ${bn(i)}: ${m}`});
const s=SMAP[c[0].toLowerCase()];if(!s)return err('বিষয় চেনা যায়নি ('+c[0]+')');
let ch=(meta.chapters[s]||[]).findIndex(n=>n.trim()===c[1]);if(ch<0){const k=num(c[1]);ch=k&&k>=1&&k<=(meta.chapters[s]||[]).length?k-1:(c[1]?-1:0)}if(ch<0)return err('অধ্যায় চেনা যায়নি ('+c[1]+')');
if(!c[2])return err('প্রশ্ন নেই');const o=c.slice(3,7);if(o.some(v=>!v))return err('চারটি অপশন নেই');
const am={'ক':0,'খ':1,'গ':2,'ঘ':3,'a':0,'b':1,'c':2,'d':3,'1':0,'2':1,'3':2,'4':3,'১':0,'২':1,'৩':2,'৪':3};const a=am[c[7].toLowerCase()];if(a==null)return err('উত্তর ক/খ/গ/ঘ হতে হবে');
let exam=num(c[9]);if(exam!=null&&isNaN(exam))return err('পরীক্ষা নম্বর ভুল');let level=null;
if(exam!=null){const lv=c[10]||'';level=/২|2|স্কুল-?২/.test(lv)?1:/কলেজ|college|3|৩/i.test(lv)?2:0}
return{s,c:ch,q:c[2],o,a,e:c[8]||'',exam,level}}
function importCSV(){open('CSV থেকে প্রশ্ন আপলোড',`<p style="margin-top:0">Excel/Google Sheets-এ নিচের কলামগুলো সাজিয়ে CSV হিসেবে সেভ করুন, অথবা সরাসরি কপি করে বক্সে পেস্ট করুন।</p>
<div class="copybox small">${CSVH}</div><p class="muted small">বিষয়: বাংলা / English / গণিত / সাধারণ জ্ঞান · অধ্যায়: নাম বা ক্রমিক নম্বর · উত্তর: ক/খ/গ/ঘ · পরীক্ষা ও পর্যায় শুধু বিগত প্রশ্নের জন্য (যেমন ১৮, কলেজ)</p>
<div class="qa"><button class="btn soft sm" id="cpH">কলামের নাম কপি</button><label class="btn soft sm" style="cursor:pointer">ফাইল বেছে নিন<input type="file" id="cf" accept=".csv,.txt,.tsv" hidden></label></div>
<div class="form"><label for="ct">অথবা এখানে পেস্ট করুন</label><textarea id="ct" rows="8" placeholder="${CSVH}"></textarea></div><div id="cpv"></div>`,
`<button class="btn soft" data-c>বাতিল</button><span class="grow"></span><button class="btn soft" id="cchk">যাচাই করুন</button><button class="btn" id="cgo" disabled>আপলোড করুন</button>`);
let ok=[];
const check=()=>{const rows=parseCSV($('#ct').value);if(rows.length&&/বিষয়|subject/i.test(rows[0][0]))rows.shift();ok=[];const errs=[];
rows.forEach((r,i)=>{const q=toQ(r,i+1);q.err?errs.push(q.err):ok.push(q)});
$('#cpv').innerHTML=`<div class="banner" style="margin-top:12px">${bn(ok.length)}টি প্রশ্ন ঠিক আছে${errs.length?`, ${bn(errs.length)}টিতে সমস্যা:`:'।'}</div>${errs.slice(0,15).map(e=>`<p class="small" style="color:var(--bad);margin:4px 0">${esc(e)}</p>`).join('')}`;$('#cgo').disabled=!ok.length};
$('#ovb').onchange=e=>{if(e.target.id==='cf'){const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{$('#ct').value=rd.result;check()};rd.readAsText(f,'utf-8')}};
$('#ovb').onclick=e=>{if(e.target.id==='cpH')navigator.clipboard.writeText(CSVH).then(()=>toast('কপি হয়েছে'),()=>toast('কপি করা যায়নি'))};
$('#ovf').onclick=async e=>{if(e.target.closest('[data-c]'))return close();if(e.target.id==='cchk')check();
if(e.target.id==='cgo'){e.target.disabled=true;e.target.textContent='আপলোড হচ্ছে…';try{await CNT.saveMany('questions',ok);toast(`${bn(ok.length)}টি প্রশ্ন যুক্ত হয়েছে`);close();if(tab==='questions')crud('questions');else show()}catch(err){fail(err);e.target.disabled=false;e.target.textContent='আপলোড করুন'}}}}
function exportCSV(a){const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
const t=CSVH+'\n'+a.map(x=>[S[x.s],(meta.chapters[x.s]||[])[x.c]||'',x.q,...(x.o||[]),L[x.a],x.e,x.exam??'',x.exam!=null&&x.exam!==''?LV[x.level]||'':''].map(q).join(',')).join('\n');
open(`CSV (${bn(a.length)}টি প্রশ্ন)`,`<div class="form"><textarea id="et" rows="14" readonly>${esc(t)}</textarea></div>`,`<span class="grow"></span><button class="btn soft" id="ecp">কপি</button><a class="btn" id="edl" download="crack-ntrca-questions.csv">ডাউনলোড</a>`);
$('#edl').href=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/csv;charset=utf-8'}));
$('#ovf').onclick=e=>{if(e.target.id==='ecp')navigator.clipboard.writeText(t).then(()=>toast('কপি হয়েছে'),()=>{$('#et').select();toast('সিলেক্ট করা হয়েছে, কপি করুন')})}}

/* ---------- applications ---------- */
async function apps(){await load('applications');DATA.applications.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
const draw=()=>{$('#main').innerHTML=`<h1 class="ah">টিমে যোগদানের আবেদন <span class="muted">(${bn(DATA.applications.length)})</span></h1>`+(DATA.applications.map(a=>`<div class="card arow"><div class="grow"><b>${esc(a.name)}</b><span class="muted small">${esc(a.role)} · ${dstr(a.createdAt)}</span><span class="small">📞 <a href="tel:${esc(a.phone)}">${esc(a.phone)}</a></span>${a.about?`<p class="small" style="margin:6px 0 0">${esc(a.about)}</p>`:''}</div><div class="acts"><button class="btn soft sm del" data-del="${esc(a.id)}">মুছুন</button></div></div>`).join('')||'<p class="muted">এখনও কোনো আবেদন আসেনি।</p>')};draw();
$('#main').onclick=async e=>{const b=e.target.closest('[data-del]');if(!b)return;if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='নিশ্চিত?';return}
try{await CNT.remove('applications',b.dataset.del);DATA.applications=DATA.applications.filter(x=>x.id!==b.dataset.del);draw();toast('মুছে ফেলা হয়েছে')}catch(err){fail(err)}}}

/* ---------- payments ---------- */
async function pays(){await load('payments');let f='pending';
const ST={pending:'অপেক্ষায়',approved:'অনুমোদিত',rejected:'বাতিল'};
const draw=()=>{const a=DATA.payments.filter(p=>!f||p.status===f).sort((x,y)=>(y.createdAt||0)-(x.createdAt||0));
$('#main').innerHTML=`<h1 class="ah">পেমেন্ট</h1><div class="chips" id="pf">${[['pending','অপেক্ষায়'],['approved','অনুমোদিত'],['rejected','বাতিল'],['','সব']].map(([k,n])=>`<button data-f="${k}" aria-pressed="${k===f}">${n} (${bn(DATA.payments.filter(p=>!k||p.status===k).length)})</button>`).join('')}</div>
<p class="muted small">bKash অ্যাপে ট্রানজেকশন আইডি মিলিয়ে তারপর অনুমোদন দিন। অনুমোদন দিলে শিক্ষার্থীর প্রিমিয়াম সাথে সাথে চালু হবে।</p>`+
(a.map(p=>`<div class="card arow"><div class="grow"><b>${esc(p.name||p.email)}</b><span class="muted small">${esc(p.email)} · ${dstr(p.createdAt)}</span><span class="small">TrxID: <b class="mono">${esc(p.trx)}</b> · bKash: ${esc(p.phone)}${p.amount?' · ৳'+bn(p.amount):''}</span><span class="tag${p.status==='approved'?'':p.status==='pending'?' gold':''}" style="align-self:flex-start;margin-top:4px">${ST[p.status]||p.status}</span></div>
<div class="acts">${p.status!=='approved'?`<button class="btn sm" data-ok="${esc(p.id)}">অনুমোদন</button>`:''}${p.status==='pending'?`<button class="btn soft sm" data-no="${esc(p.id)}">বাতিল</button>`:''}</div></div>`).join('')||'<p class="muted">এখানে কোনো পেমেন্ট নেই।</p>')};draw();
$('#main').onclick=async e=>{const fb=e.target.closest('[data-f]');if(fb){f=fb.dataset.f;return draw()}
const ok=e.target.closest('[data-ok]'),no=e.target.closest('[data-no]');if(!ok&&!no)return;const p=DATA.payments.find(x=>x.id===(ok||no).dataset[ok?'ok':'no']);
try{(ok||no).disabled=true;p.status=ok?'approved':'rejected';await CNT.save('payments',{id:p.id,status:p.status,decidedAt:Date.now()});
if(ok)await CNT.save('users',{id:p.uid,premium:true,premiumAt:Date.now()});toast(ok?'প্রিমিয়াম চালু হয়েছে':'বাতিল করা হয়েছে');draw()}catch(err){fail(err);(ok||no).disabled=false}}}

/* ---------- users ---------- */
async function users(){await load('users');let f='',only='';
const draw=()=>{const a=DATA.users.filter(u=>(!f||(u.name+' '+u.email).toLowerCase().includes(f))&&(!only||(only==='p'?u.premium:!u.premium))).sort((x,y)=>(y.createdAt||0)-(x.createdAt||0));
$('#list').innerHTML=a.slice(0,200).map(u=>`<div class="card arow"><div class="grow"><b>${esc(u.name||'—')}</b><span class="muted small">${esc(u.email)} · যোগ দিয়েছেন ${dstr(u.createdAt)}</span></div><div class="acts">${u.premium?'<span class="tag gold">প্রিমিয়াম</span>':''}<button class="btn soft sm" data-p="${esc(u.id)}">${u.premium?'প্রিমিয়াম বন্ধ':'প্রিমিয়াম দিন'}</button></div></div>`).join('')||'<p class="muted">কেউ নেই।</p>'};
$('#main').innerHTML=`<h1 class="ah">শিক্ষার্থী <span class="muted">(${bn(DATA.users.length)} · প্রিমিয়াম ${bn(DATA.users.filter(u=>u.premium).length)})</span></h1><div class="filt"><input class="search" id="uq" type="search" placeholder="নাম বা ইমেইল খুঁজুন…"><select id="uo"><option value="">সবাই</option><option value="p">শুধু প্রিমিয়াম</option><option value="f">শুধু ফ্রি</option></select></div><div id="list"></div>`;draw();
$('#main').oninput=e=>{if(e.target.id==='uq'){f=e.target.value.trim().toLowerCase();draw()}};$('#main').onchange=e=>{if(e.target.id==='uo'){only=e.target.value;draw()}};
$('#main').onclick=async e=>{const b=e.target.closest('[data-p]');if(!b)return;const u=DATA.users.find(x=>x.id===b.dataset.p);
try{b.disabled=true;u.premium=!u.premium;await CNT.save('users',{id:u.id,premium:u.premium});toast(u.premium?'প্রিমিয়াম চালু':'প্রিমিয়াম বন্ধ');draw()}catch(err){fail(err);b.disabled=false}}}

/* ---------- settings ---------- */
function settings(){const ch=meta.chapters||{};
$('#main').innerHTML=`<h1 class="ah">সেটিংস</h1><form class="form card" id="sf" style="padding:18px" novalidate>
<h2 class="ah2" style="margin-top:0">অধ্যায় (প্রতি লাইনে একটি)</h2><p class="muted small" style="margin:0">ক্রম বদলাবেন না — প্রশ্নগুলো অধ্যায়ের ক্রমিক নম্বর দিয়ে যুক্ত। নতুন অধ্যায় নিচে যোগ করুন।</p>
<div class="cgrid">${Object.entries(S).map(([k,n])=>`<div><label for="ch_${k}">${n}</label><textarea id="ch_${k}" rows="6">${esc((ch[k]||[]).join('\n'))}</textarea></div>`).join('')}</div>
<h2 class="ah2">বিগত প্রশ্নের পরীক্ষা</h2><label for="s_ex">পরীক্ষার নম্বর, কমা দিয়ে (যেমন ১৮, ১৭, ১৬)</label><input id="s_ex" value="${esc((meta.exams||[]).map(bn).join(', '))}">
<h2 class="ah2">প্রিমিয়াম ও পেমেন্ট</h2><div class="cgrid2"><div><label for="s_pr">প্রিমিয়াম মূল্য (টাকা)</label><input id="s_pr" inputmode="numeric" value="${esc(meta.price)}"></div><div><label for="s_bk">bKash নম্বর (Send Money)</label><input id="s_bk" inputmode="tel" value="${esc(meta.bkash)}"></div>
<div><label for="s_fl">ফ্রি ব্যবহারকারীর প্রতি সেটে প্রশ্ন</label><input id="s_fl" type="number" value="${esc(meta.freeLimit)}"></div></div>
<h2 class="ah2">যোগাযোগ</h2><div class="cgrid2"><div><label for="s_em">ইমেইল</label><input id="s_em" type="email" value="${esc(meta.email)}"></div><div><label for="s_fb">ফেসবুক পেজ লিংক</label><input id="s_fb" value="${esc(meta.facebook)}"></div></div>
<div class="qa" style="margin-top:18px"><button class="btn">সেটিংস সেভ করুন</button>${CNT.live?'':'<button type="button" class="btn soft" id="rd">ডেমো ডেটা রিসেট</button>'}</div></form>`;
$('#sf').onsubmit=async e=>{e.preventDefault();const m=Object.assign({},meta);
m.chapters={};Object.keys(S).forEach(k=>m.chapters[k]=$('#ch_'+k).value.split('\n').map(s=>s.trim()).filter(Boolean));
m.exams=$('#s_ex').value.split(/[,،\s]+/).map(num).filter(n=>n>0).sort((a,b)=>b-a);m.price=$('#s_pr').value.trim();m.bkash=$('#s_bk').value.trim();m.freeLimit=num($('#s_fl').value)||10;m.email=$('#s_em').value.trim();m.facebook=$('#s_fb').value.trim();
try{await CNT.saveMeta(m);meta=m;toast('সেটিংস সেভ হয়েছে');settings()}catch(err){fail(err)}};
const rd=$('#rd');if(rd)rd.onclick=()=>{if(!rd.classList.contains('sure')){rd.classList.add('sure');rd.textContent='নিশ্চিত? সব ডেমো পরিবর্তন মুছে যাবে';return}CNT.resetDemo();toast('রিসেট হয়েছে');start()}}

const h=location.hash.slice(1);if(TABS.some(t=>t[0]===h))tab=h;
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(k!==tab&&TABS.some(t=>t[0]===k)&&$('#side')){tab=k;$$('#side button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===tab));show()}});
start();
})();

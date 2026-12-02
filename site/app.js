(function(){
const sb=window.supabase.createClient(IC_CONFIG.url,IC_CONFIG.anon,{auth:{persistSession:true,autoRefreshToken:true}});
const app=document.getElementById('app');
function h(tag,attrs,...kids){const e=document.createElement(tag);for(const k in(attrs||{})){if(k==='class')e.className=attrs[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),attrs[k]);else e.setAttribute(k,attrs[k])}for(const c of kids.flat()){if(c==null)continue;e.append(c.nodeType?c:document.createTextNode(String(c)))}return e}
function mount(...n){app.replaceChildren(...n.flat(Infinity))}
// motion effects: scroll reveal, parallax, cursor glow (desktop, reduced-motion aware)
let io=null;
function fx(){const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const els=[...document.querySelectorAll('.ic-about,.ic-dside,.ic-card,.ic-delhi,.ic-ev')];
 if(RM){els.forEach(e=>e.classList.add('in'))}else{
  if(!io)io=new IntersectionObserver(es=>{es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);setTimeout(()=>x.target.classList.add('done'),850)}})},{threshold:.12});
  els.forEach((e,i)=>{if(!e.classList.contains('in')){e.classList.add('rv');e.style.transitionDelay=((i%3)*.09)+'s';io.observe(e)}})}
 if(!window.__icFx&&!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches&&innerWidth>=1024){
  window.__icFx=1;
  const glow=document.createElement('div');glow.className='ic-glow';glow.setAttribute('aria-hidden','true');document.body.appendChild(glow);
  addEventListener('pointermove',e=>{glow.style.transform='translate('+(e.clientX-260)+'px,'+(e.clientY-260)+'px)'},{passive:true});
  let tick=0;
  addEventListener('scroll',()=>{if(tick)return;tick=1;requestAnimationFrame(()=>{tick=0;const y=scrollY;
   document.querySelectorAll('.ic-wmr').forEach((r,i)=>{r.style.transform='translateY('+(y*(-.04-.03*i))+'px)'});
   const q=document.querySelector('.ic-qwm');if(q)q.style.transform='translateY('+((y-q.offsetParent.offsetTop)*.06)+'px)'})},{passive:true})}}
// page wipe between routes
let wipeEl=null,firstRoute=1;
function wipeIn(){if(firstRoute){firstRoute=0;return Promise.resolve()}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return Promise.resolve();
 if(!wipeEl){wipeEl=document.createElement('div');wipeEl.className='ic-wipe';wipeEl.setAttribute('aria-hidden','true');document.body.appendChild(wipeEl)}
 wipeEl.classList.remove('out');wipeEl.classList.add('on');
 return new Promise(r=>setTimeout(r,300))}
function wipeOut(){if(!wipeEl||!wipeEl.classList.contains('on'))return;wipeEl.classList.add('out');setTimeout(()=>wipeEl.classList.remove('on','out'),480)}
// menu
const burger=document.getElementById('burger'),panel=document.getElementById('panel');
function setMenu(o){burger.classList.toggle('open',o);panel.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)}
burger.onclick=()=>setMenu(!panel.classList.contains('open'));
document.getElementById('owner').onclick=()=>{location.hash='#/owner'};
// opening
let raf=0;
function opening(){if(window.__icOpened)return [];window.__icOpened=1;
 const c=h('canvas',{class:'ic-opening','aria-label':'Animated Inspire Circle opening'});document.body.appendChild(c);
 const de=document.documentElement;de.style.overflow='hidden';
 const x=c.getContext('2d');const logo=new Image();logo.src='logo.png';const draw=window.icDraw(x,logo);
 let W,H,D,st,done=0,oraf=0,LS=0,SC=1,OX=0,OY=0,lastN=0;
 const sk=h('div',{class:'ic-skip','aria-hidden':'true'},'TAP TO SKIP');document.body.appendChild(sk);
 c.style.cursor='pointer';c.addEventListener('pointerdown',()=>{if(st!==undefined&&lastN-st<8600)st=lastN-8600});
 function size(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2);c.width=Math.round(W*D);c.height=Math.round(H*D);
  LS=W/H>1.2;SC=LS?(H*0.9)/480:Math.min(W/390,H/844);OX=W/2-195*SC;OY=LS?H/2-420*SC:(H-844*SC)/2}
 size();addEventListener('resize',size);
 function f(n){st=st??n;lastN=n;const t=Math.min(11,(n-st)/1000);
  try{x.setTransform(D,0,0,D,0,0);x.fillStyle='#0B1F3A';x.fillRect(0,0,W,H);const s=SC,ox=OX,oy=OY;x.translate(ox,oy);x.scale(s,s);draw(t);
   if(t>=8){const q=Math.min(1,(t-8)/1.7),p=q*q*(3-2*q);x.setTransform(D,0,0,D,0,0);const cx=W/2,cy=oy+408*s,R=Math.max(510*s,Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy)));x.save();x.beginPath();x.rect(0,0,W,H);x.rect(ox,oy,390*s,844*s);x.clip('evenodd');x.beginPath();x.arc(cx,cy,p*R,0,7);x.clip();x.fillStyle='#FAF7F0';x.fillRect(0,0,W,H);x.restore()}}catch(e){}
  if(!done&&t>=9.9){done=1;c.style.transition='opacity .5s ease';c.style.opacity='0';sk.style.transition='opacity .3s ease';sk.style.opacity='0';setTimeout(()=>{cancelAnimationFrame(oraf);removeEventListener('resize',size);c.remove();sk.remove();de.style.overflow='';document.body.classList.add('ic-ready')},560)}
  oraf=requestAnimationFrame(f)}
 const kick=()=>{st=undefined;oraf=requestAnimationFrame(f)};if(document.fonts&&document.fonts.ready)document.fonts.ready.then(kick);else kick();return []}
const formats=[['E-sessions','Focused learning sessions with practitioners.'],['Podcast','One-to-one conversations with HSSE professionals, from Inspire Circle.'],['Awards','Recognising people who lead safety well.']];
function hero(C){const t=C.hero_title,k=t.toLowerCase().indexOf('inspire growth');
 const title=k<0?[t]:[t.slice(0,k),h('span',{class:'hl'},t.slice(k,k+14)),t.slice(k+14)];
 const unit=C.hero_sub.replace(/\s+/g,' ').toUpperCase(),items=[];for(let n=0;n<8;n++)items.push(h('span',{},unit),h('i',{'aria-hidden':'true'},'\u2726'));
 return h('section',{class:'ic-hero'},h('div',{class:'ic-wms','aria-hidden':'true'},...['CIRCLE','INSPIRE','GROWTH'].map((w,k)=>h('div',{class:'ic-wmr r'+k},(w+' ').repeat(8)))),
  h('div',{class:'ic-hin'},h('span',{class:'ic-tag'},'INSPIRE CIRCLE'),h('h1',{class:'ic-h1'},...title),h('p',{class:'ic-hsub'},C.hero_sub),
   h('div',{class:'row'},h('a',{class:'btn',href:'#/events'},'View Events'),window.ICC.joinBtn('btn gold'))),
  h('div',{class:'ic-tick','aria-hidden':'true'},h('div',{class:'ic-track'},...items)))}
async function home(){const C=await window.ICC.load();window.ICC.applyFooter();return [opening(),
 hero(C),
 h('div',{class:'ic-fmt'},
  h('aside',{class:'ic-about'},h('div',{class:'ic-qk'},'ABOUT THE CIRCLE'),
   h('p',{class:'ic-aq'},'\u201C'+C.hero_title.replace(/\.$/,'')+'.\u201D'),
   h('p',{class:'ic-as'},C.hero_sub+' Focused learning sessions with practitioners, one-to-one conversations with HSSE professionals, and recognition for people who lead safety well.')),
  h('div',{class:'ic-cards'},[1,2,3].map(k=>h('div',{class:'ic-card',style:'animation-delay:'+((k-1)*.18)+'s'},h('span',{},String(k).padStart(2,'0')),h('h2',{},C['f'+k+'_title']),h('p',{},C['f'+k+'_text']))))),
 h('section',{class:'ic-delhi'},h('div',{class:'ic-dring'}),h('div',{class:'ic-dwm'},'DELHI'),
  h('div',{class:'ic-dcol'},h('span',{},C.delhi_kicker),h('h2',{},window.ICC.lines(C.delhi_title)),h('div',{class:'ic-dline'}),h('p',{},C.delhi_text),h('div',{class:'ic-dtag'},C.delhi_tag)),
  h('div',{class:'ic-dside'},h('div',{class:'ic-dsk'},'THE CIRCLE'),h('p',{class:'ic-dsp'},C.hero_sub+' Conversations that inspire growth.'),window.ICC.joinBtn('btn ic-djoin'))),
 h('div',{class:'row'},h('a',{class:'btn',href:'#/events'},'Events'),h('a',{class:'btn alt',href:'#/podcast'},'Podcast'))]}
async function podcast(){return window.ICP.page()}
function fmtDate(e){const p=[];if(e.event_date){const d=new Date(e.event_date+'T00:00:00');p.push(d.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}))}if(e.event_time)p.push(e.event_time);return p.join(' \u00b7 ')}
function safeUrl(u){try{const x=new URL(u);return x.protocol==='https:'?x.href:null}catch(e){return null}}
window.IC={sb,h,safeUrl,route};
function evCard(e,k){const u=e.register_url&&safeUrl(e.register_url);return h('div',{class:'ic-ev',style:'animation-delay:'+(k*.12)+'s'},h('div',{class:'ic-evtop'},e.format.toUpperCase()),h('h2',{},e.title),fmtDate(e)?h('p',{},fmtDate(e)):null,e.description?h('p',{},e.description):null,u?h('a',{class:'ic-reg',href:u,target:'_blank',rel:'noopener noreferrer'},'Register here \u2192'):null)}
async function events(){let cat='All';const box=h('div');const cats=h('div',{class:'row'});
 let rows=null,err=null;try{const r=await sb.from('events').select('*').eq('published',true).order('event_date',{ascending:true,nullsFirst:false});if(r.error)throw r.error;rows=r.data}catch(e){err=true}
 function paint(){cats.replaceChildren(...['All','E-sessions','Awards'].map(c=>h('button',{type:'button',class:'btn sm'+(c===cat?'':' alt'),onclick:()=>{cat=c;paint()}},c)));
  const list=(rows||[]).filter(e=>cat==='All'||FMT[cat]===e.format);
  box.replaceChildren(err?h('div',{class:'ic-empty'},h('h2',{},'Events are unavailable right now'),h('p',{},'Please check back shortly.')):list.length?h('div',{class:'ic-evlist'},list.map(evCard)):h('div',{class:'ic-empty'},h('h2',{},'Events will be announced here'),h('p',{},(cat==='All'?'Our upcoming E-sessions and Awards':cat)+' will appear here when announced.')))}
 paint();return [h('div',{class:'ic-eventhead'},h('span',{},'INSPIRE CIRCLE PRESENTS'),h('h2',{},'Our events.',h('br'),'One Circle.')),cats,box,h('a',{class:'btn alt',href:'#/'},'Back to Home')]}
// admin
let fails=0,lockUntil=0;
function bar(t){return h('div',{class:'ic-adbar'},h('b',{},'INSPIRE CIRCLE'),h('span',{},t))}
async function admin(){const {data:{session}}=await sb.auth.getSession();if(!session)return signin();
 const a=await sb.auth.mfa.getAuthenticatorAssuranceLevel();const d=a.data;
 if(d.currentLevel==='aal2')return dash();
 if(d.nextLevel==='aal2')return challenge();
 return enroll()}
function card(t,...k){return h('div',{class:'ic-admin'},bar(t),...k)}
function signin(){const em=h('input',{type:'email',autocomplete:'username',required:'',maxlength:'200'}),pw=h('input',{type:'password',autocomplete:'current-password',required:'',maxlength:'200'}),msg=h('div',{class:'ic-err',role:'alert'});
 const btn=h('button',{class:'btn',type:'submit'},'Sign in');
 const f=h('form',{class:'ic-form',onsubmit:async ev=>{ev.preventDefault();const w=lockUntil-Date.now();if(w>0){msg.textContent='Too many attempts. Wait '+Math.ceil(w/1000)+' seconds.';return}
  btn.disabled=true;msg.textContent='';const r=await sb.auth.signInWithPassword({email:em.value.trim(),password:pw.value});btn.disabled=false;pw.value='';
  if(r.error){fails++;if(fails>=3)lockUntil=Date.now()+Math.min(300,Math.pow(2,fails))*1000;msg.textContent='Sign-in failed. Check your email and password.';return}
  fails=0;route()}},h('label',{},'Email',em),h('label',{},'Password',pw),msg,btn);
 mount(card('Owner sign-in',h('h2',{},'Owner sign-in'),h('p',{class:'ic-note'},'Only the owner account can sign in. Every change is checked on the server.'),f))}
function code(onSubmit,label){const i=h('input',{inputmode:'numeric',pattern:'[0-9]{6}',maxlength:'6',autocomplete:'one-time-code',required:''}),msg=h('div',{class:'ic-err',role:'alert'}),b=h('button',{class:'btn',type:'submit'},label);
 return {el:h('form',{class:'ic-form',onsubmit:async ev=>{ev.preventDefault();b.disabled=true;msg.textContent='';const err=await onSubmit(i.value.trim());b.disabled=false;if(err){msg.textContent=err;i.value=''}}},h('label',{},'6-digit code',i),msg,b)}}
async function challenge(){const f=await sb.auth.mfa.listFactors();const fac=(f.data.totp||[]).find(x=>x.status==='verified');if(!fac){return enroll()}
 const c=code(async v=>{const r=await sb.auth.mfa.challengeAndVerify({factorId:fac.id,code:v});if(r.error)return 'That code did not work. Try the current code.';route()},'Verify');
 mount(card('Second step',h('h2',{},'Enter your code'),h('p',{class:'ic-note'},'Open your authenticator app and type the current 6-digit code.'),c.el,signoutBtn()))}
async function enroll(){const f=await sb.auth.mfa.listFactors();for(const x of(f.data.all||[]))if(x.status!=='verified')await sb.auth.mfa.unenroll({factorId:x.id});
 const r=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'Authenticator'});if(r.error){mount(card('Second step',h('p',{class:'ic-err'},'Could not start setup. Sign out and try again.'),signoutBtn()));return}
 const id=r.data.id;const c=code(async v=>{const ch=await sb.auth.mfa.challengeAndVerify({factorId:id,code:v});if(ch.error)return 'That code did not work. Try the current code.';route()},'Turn on');
 mount(card('Set up second step',h('h2',{},'Add your authenticator'),h('p',{class:'ic-note'},'Scan this with Google Authenticator, 1Password or any authenticator app, then type the 6-digit code it shows. You only do this once.'),h('img',{class:'ic-qr',alt:'Authenticator QR code',src:r.data.totp.qr_code}),h('p',{class:'ic-note'},'Cannot scan? Enter this key:'),h('div',{class:'ic-secret'},r.data.totp.secret),c.el,signoutBtn()))}
function signoutBtn(){return h('button',{class:'btn alt sm',type:'button',onclick:async()=>{await sb.auth.signOut();location.hash='#/';route()}},'Sign out')}
async function dash(){
 const r=await sb.from('events').select('*').order('event_date',{ascending:true,nullsFirst:false});const rows=r.data||[];
 let editing=null;const msg=h('div',{class:'ic-err',role:'alert'});
 const T=h('input',{maxlength:'120',required:''}),F=h('select',{},h('option',{value:'E-session'},'E-session'),h('option',{value:'Awards'},'Awards')),D=h('input',{type:'date'}),Ti=h('input',{maxlength:'40',placeholder:'7:00 PM IST'}),De=h('textarea',{maxlength:'1000',rows:'4'}),U=h('input',{type:'url',maxlength:'500',placeholder:'https://'}),P=h('select',{},h('option',{value:'true'},'Published'),h('option',{value:'false'},'Hidden (draft)'));
 const sub=h('button',{class:'btn',type:'submit'},'Add event'),cancel=h('button',{class:'btn alt sm',type:'button',style:'display:none',onclick:()=>reset()},'Cancel edit');
 function reset(){editing=null;[T,D,Ti,De,U].forEach(i=>i.value='');F.value='E-session';P.value='true';sub.textContent='Add event';cancel.style.display='none'}
 function validate(){const t=T.value.trim();if(t.length<2||t.length>120)return 'Title must be 2 to 120 characters.';if(U.value&&!/^https:\/\/[^\s<>"]+$/.test(U.value.trim()))return 'Register link must start with https://';if(De.value.length>1000)return 'Description is limited to 1000 characters.';return ''}
 const form=h('form',{class:'ic-form',onsubmit:async ev=>{ev.preventDefault();const v=validate();if(v){msg.className='ic-err';msg.textContent=v;return}
  const row={title:T.value.trim(),format:F.value,event_date:D.value||null,event_time:Ti.value.trim()||null,description:De.value.trim()||null,register_url:U.value.trim()||null,published:P.value==='true'};
  sub.disabled=true;const q=editing?sb.from('events').update(row).eq('id',editing):sb.from('events').insert(row);const res=await q;sub.disabled=false;
  if(res.error){msg.className='ic-err';msg.textContent='Not saved: '+res.error.message;return}route()}},
  h('label',{},'Title',T),h('label',{},'Format',F),h('label',{},'Date',D),h('label',{},'Time',Ti),h('label',{},'Description (optional)',De),h('label',{},'Register link (https, optional)',U),h('label',{},'Visibility',P),msg,sub,cancel);
 const list=rows.length?rows.map(e=>h('div',{class:'ic-adrow'},h('div',{},h('b',{},e.title),h('i',{},e.format+(fmtDate(e)?' \u00b7 '+fmtDate(e):'')+(e.published?'':' \u00b7 hidden'))),h('div',{},
  h('button',{class:'btn alt sm',type:'button',onclick:()=>{editing=e.id;T.value=e.title;F.value=e.format;D.value=e.event_date||'';Ti.value=e.event_time||'';De.value=e.description||'';U.value=e.register_url||'';P.value=String(e.published);sub.textContent='Save changes';cancel.style.display='';form.scrollIntoView({behavior:'smooth'})}},'Edit'),' ',
  h('button',{class:'btn alt sm',type:'button',onclick:async ev=>{const b=ev.currentTarget;if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Tap again to remove';setTimeout(()=>{b.dataset.arm='';b.textContent='Remove'},4000);return}const d=await sb.from('events').delete().eq('id',e.id);if(d.error){alert('Not removed: '+d.error.message);return}route()}},'Remove')))):[h('p',{class:'ic-note'},'No events yet. Add the first one above.')];
 mount(card('Signed in as owner',h('h2',{},'Events'),h('p',{class:'ic-note'},'Events you publish appear on the Events page straight away.'),form,h('h2',{style:'font-size:22px;margin-top:20px'},'All events'),...list,await window.ICP.admin(),await window.ICC.admin(),h('div',{class:'row'},signoutBtn(),h('a',{class:'btn alt sm',href:'#/events'},'View public Events page'))))}
async function route(){setMenu(false);cancelAnimationFrame(raf);const r=(location.hash.replace(/^#/,'')||'/');
 const had=window.__icOpened;
 await wipeIn();
 await window.ICC.load();window.ICC.applyFooter();
 panel.querySelectorAll('a').forEach(a=>a.classList.toggle('cur',a.dataset.r===r));
 if(r==='/events')mount(...await events());else if(r==='/podcast')mount(...await podcast());else if(r==='/owner')await admin();else mount(...await home());
 if(r!=='/'||had)document.body.classList.add('ic-ready');
 window.scrollTo(0,0);fx();wipeOut()}
window.addEventListener('hashchange',route);document.addEventListener('DOMContentLoaded',route);
})();

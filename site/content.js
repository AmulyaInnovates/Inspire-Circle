(function(){
const {sb,h,safeUrl}=window.IC;
const DEF={hero_title:'Conversations that inspire growth.',hero_sub:'One profession. Many perspectives. One Circle.',
f1_title:'E-sessions',f1_text:'Focused learning sessions with practitioners.',
f2_title:'Podcast',f2_text:'One-to-one conversations with HSSE professionals, from Inspire Circle.',
f3_title:'Awards',f3_text:'Recognising people who lead safety well.',
delhi_kicker:'MEET THE CIRCLE IN PERSON',delhi_title:'The Delhi\nmeetup',delhi_text:'Conversations, faces and ideas, together in one room.',delhi_tag:'Date and venue to be announced',
foot_tag:'Conversations that inspire growth.',join_label:'Join the Circle',join_url:'https://chat.whatsapp.com/DSM0PTAm6DDISDSTQzBxYZ'};
const LAB={hero_title:'Home headline',hero_sub:'Home subline',f1_title:'Format 1 title',f1_text:'Format 1 text',f2_title:'Format 2 title',f2_text:'Format 2 text',f3_title:'Format 3 title',f3_text:'Format 3 text',delhi_kicker:'Delhi small heading',delhi_title:'Delhi title (new line = line break)',delhi_text:'Delhi text',delhi_tag:'Delhi note (date and venue)',foot_tag:'Footer line',join_label:'Join button text',join_url:'Join link (https, WhatsApp group)'};
let C=Object.assign({},DEF);
async function load(){try{for(const k in DEF)C[k]=DEF[k];const r=await sb.from('site_content').select('key,value');if(!r.error)for(const x of r.data||[])if(x.key in DEF&&x.value)C[x.key]=x.value}catch(e){}
 // never trust a stored join link: https only
 if(!safeUrl(C.join_url))C.join_url=DEF.join_url;return C}
function joinBtn(cls){return h('a',{class:cls||'btn',href:safeUrl(C.join_url),target:'_blank',rel:'noopener noreferrer'},C.join_label)}
function lines(t){const o=[];String(t).split('\n').forEach((s,i)=>{if(i)o.push(h('br'));o.push(s)});return o}
function applyFooter(){const hj=document.getElementById('hjoin');if(hj)hj.href=safeUrl(C.join_url)||hj.href;const ft=document.querySelector('.ic-foot-tag');if(ft)ft.textContent=C.foot_tag;const bot=document.querySelector('.ic-foot-nav');if(bot){let j=document.getElementById('ic-foot-join');if(!j){j=joinBtn('btn ic-foot-join');j.id='ic-foot-join';bot.after(j)}else{j.textContent=C.join_label;j.href=safeUrl(C.join_url)}}}
async function admin(){
 await load();const msg=h('div',{class:'ic-note',role:'status'});const inputs={};
 const form=h('form',{class:'ic-form',onsubmit:async ev=>{ev.preventDefault();const up=[],del=[];
  for(const k in DEF){const v=inputs[k].value.trim();if(v.length>600){msg.className='ic-err';msg.textContent=LAB[k]+' is too long (600 max).';return}
   if(k==='join_url'&&v&&!safeUrl(v)){msg.className='ic-err';msg.textContent='Join link must be a valid https link.';return}
   if(!v||v===DEF[k]){if(v===''||C[k]!==DEF[k])del.push(k)}else if(v!==C[k])up.push({key:k,value:v})}
  msg.className='ic-note';msg.textContent='Saving...';
  if(up.length){const r=await sb.from('site_content').upsert(up);if(r.error){msg.className='ic-err';msg.textContent='Not saved: '+r.error.message;return}}
  if(del.length){const r=await sb.from('site_content').delete().in('key',del);if(r.error){msg.className='ic-err';msg.textContent='Not saved: '+r.error.message;return}}
  await load();applyFooter();msg.textContent='Saved. The site now shows your text.'}});
 for(const k in DEF){const long=k.endsWith('_text')||k==='delhi_title';const i=h(long?'textarea':'input',long?{rows:'2',maxlength:'600'}:{maxlength:'600'});i.value=C[k];inputs[k]=i;form.append(h('label',{},LAB[k],i))}
 form.append(msg,h('button',{class:'btn',type:'submit'},'Save site text'),h('p',{class:'ic-note'},'Clear a box and save to go back to the original wording.'));
 return h('div',{class:'ic-admsec'},h('h2',{style:'font-size:22px;margin-top:28px'},'Site text'),h('p',{class:'ic-note'},'Change the wording on the Home page, the three format cards, the Delhi block, the footer line and the Join button. Plain text only.'),form)}
window.ICC={load,get:()=>C,joinBtn,lines,applyFooter,admin};
})();

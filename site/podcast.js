(function(){
const {sb,h,safeUrl}=window.IC;const BUCKET='podcast-previews',MAX=50*1024*1024;
function parseVideo(u){let x;try{x=new URL(u)}catch(e){return null}if(x.protocol!=='https:')return null;const ho=x.hostname.replace(/^www\./,'');let m;
 if(ho==='youtube.com'&&x.pathname==='/watch'){m=x.searchParams.get('v');if(m&&/^[A-Za-z0-9_-]{11}$/.test(m))return {t:'yt',id:m}}
 if(ho==='youtu.be'){m=x.pathname.slice(1);if(/^[A-Za-z0-9_-]{11}$/.test(m))return {t:'yt',id:m}}
 if(ho==='vimeo.com'){m=x.pathname.slice(1);if(/^[0-9]+$/.test(m))return {t:'vm',id:m}}return null}
function player(e){
 if(e.video_path){const v=h('video',{controls:'',preload:'metadata',playsinline:'',src:IC_CONFIG.url+'/storage/v1/object/public/'+BUCKET+'/'+encodeURIComponent(e.video_path)});return h('div',{class:'ic-vid'},v)}
 const p=e.video_url&&parseVideo(e.video_url);if(!p)return null;
 const src=p.t==='yt'?'https://www.youtube-nocookie.com/embed/'+p.id:'https://player.vimeo.com/video/'+p.id;
 return h('div',{class:'ic-vid'},h('iframe',{src,title:e.title,loading:'lazy',allowfullscreen:'',allow:'fullscreen; picture-in-picture',referrerpolicy:'strict-origin-when-cross-origin'}))}
function epCard(e,k){const u=safeUrl(e.podcast_url);return h('div',{class:'ic-ev ic-ep',style:'animation-delay:'+(k*.12)+'s'},h('div',{class:'ic-evtop'},'EPISODE'),h('h2',{},e.title),player(e),e.description?h('p',{},e.description):null,u?h('a',{class:'ic-reg',href:u,target:'_blank',rel:'noopener noreferrer'},'Listen to the full episode \u2192'):null)}
async function page(){
 const head=h('div',{class:'ic-eventhead'},h('span',{},'INSPIRE CIRCLE PODCAST'),h('h2',{},'One-to-one conversations.',h('br'),'From Inspire Circle.'));
 let rows=null,err=false;try{const r=await sb.from('episodes').select('*').eq('published',true).order('created_at',{ascending:false});if(r.error)err=true;else rows=r.data}catch(x){err=true}
 const body=err?h('div',{class:'ic-empty'},h('h2',{},'Episodes are unavailable right now'),h('p',{},'Please try again shortly.')):(rows&&rows.length)?h('div',{class:'ic-evlist'},rows.map(epCard)):h('div',{class:'ic-empty'},h('h2',{},'Episodes will appear here'),h('p',{},'Recordings of one-to-one conversations with HSSE professionals, from Inspire Circle, will be listed here as episodes.'));
 return [head,body,h('a',{class:'btn alt',href:'#/'},'Back to Home')]}
async function admin(){
 const r=await sb.from('episodes').select('*').order('created_at',{ascending:false});const rows=r.data||[];
 const msg=h('div',{class:'ic-err',role:'alert'});
 const T=h('input',{maxlength:'120',required:''}),D=h('textarea',{maxlength:'600',rows:'3'});
 const S=h('select',{},h('option',{value:'link'},'Video link (YouTube or Vimeo)'),h('option',{value:'file'},'Upload a video file (MP4 or WebM, up to 50 MB)'));
 const V=h('input',{type:'url',maxlength:'300',placeholder:'https://www.youtube.com/watch?v=...'}),Fi=h('input',{type:'file',accept:'video/mp4,video/webm'});
 const U=h('input',{type:'url',maxlength:'500',required:'',placeholder:'https://...'}),P=h('select',{},h('option',{value:'true'},'Published'),h('option',{value:'false'},'Hidden'));
 const lv=h('label',{},'Video link',V),lf=h('label',{style:'display:none'},'Video file',Fi);
 S.onchange=()=>{lv.style.display=S.value==='link'?'':'none';lf.style.display=S.value==='file'?'':'none'};
 let editing=null;const sub=h('button',{class:'btn',type:'submit'},'Add episode'),cancel=h('button',{class:'btn alt sm',type:'button',style:'display:none',onclick:()=>route()},'Cancel edit');
 function validate(){const t=T.value.trim();if(t.length<2||t.length>120)return 'Title must be 2 to 120 characters.';if(D.value.length>600)return 'Description is too long (600 max).';
  if(editing){if(!safeUrl(U.value.trim())||U.value.trim().length>500)return 'Podcast link must be a valid https link.';return ''}
  if(S.value==='link'){if(!parseVideo(V.value.trim()))return 'Video link must be a YouTube or Vimeo https link.'}else{const f=Fi.files[0];if(!f)return 'Choose a video file.';if(!['video/mp4','video/webm'].includes(f.type))return 'Video must be MP4 or WebM.';if(f.size>MAX)return 'Video is over 50 MB.'}
  if(!safeUrl(U.value.trim())||U.value.trim().length>500)return 'Podcast link must be a valid https link.';return ''}
 const form=h('form',{class:'ic-form',onsubmit:async ev=>{ev.preventDefault();const v=validate();if(v){msg.className='ic-err';msg.textContent=v;return}
  if(editing){sub.disabled=true;const u=await sb.from('episodes').update({title:T.value.trim(),description:D.value.trim()||null,podcast_url:safeUrl(U.value.trim()),published:P.value==='true'}).eq('id',editing);sub.disabled=false;if(u.error){msg.className='ic-err';msg.textContent='Not saved: '+u.error.message;return}route();return}
  sub.disabled=true;msg.className='ic-note';msg.textContent='Saving...';let path=null;const row={title:T.value.trim(),description:D.value.trim()||null,podcast_url:safeUrl(U.value.trim()),published:P.value==='true',video_url:null,video_path:null};
  if(S.value==='link')row.video_url=V.value.trim();else{const f=Fi.files[0];path=crypto.randomUUID()+(f.type==='video/webm'?'.webm':'.mp4');msg.textContent='Uploading video...';const up=await sb.storage.from(BUCKET).upload(path,f,{contentType:f.type,upsert:false});if(up.error){sub.disabled=false;msg.className='ic-err';msg.textContent='Upload failed: '+up.error.message;return}row.video_path=path}
  const res=await sb.from('episodes').insert(row);if(res.error){if(path)await sb.storage.from(BUCKET).remove([path]);sub.disabled=false;msg.className='ic-err';msg.textContent='Not saved: '+res.error.message;return}
  route()}},h('label',{},'Episode title',T),h('label',{},'Short description (optional)',D),h('label',{},'Preview video',S),lv,lf,h('label',{},'Link to the actual podcast',U),h('label',{},'Status',P),msg,sub,cancel);
 const list=rows.length?rows.map(e=>h('div',{class:'ic-adrow'},h('div',{},h('b',{},e.title),h('i',{},(e.video_path?'Uploaded video':'Video link')+(e.published?'':' \u00b7 hidden'))),h('div',{},
  h('button',{class:'btn alt sm',type:'button',onclick:()=>{editing=e.id;T.value=e.title;D.value=e.description||'';U.value=e.podcast_url;P.value=String(e.published);lv.style.display='none';lf.style.display='none';S.parentElement.style.display='none';sub.textContent='Save changes';cancel.style.display='';form.scrollIntoView({behavior:'smooth'});msg.className='ic-note';msg.textContent='To change the video, remove this episode and add it again.'}},'Edit'),' ',
  h('button',{class:'btn alt sm',type:'button',onclick:async()=>{const u=await sb.from('episodes').update({published:!e.published}).eq('id',e.id);if(u.error){alert('Not changed: '+u.error.message);return}route()}},e.published?'Hide':'Publish'),' ',
  h('button',{class:'btn alt sm',type:'button',onclick:async ev=>{const b=ev.currentTarget;if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Tap again to remove';setTimeout(()=>{b.dataset.arm='';b.textContent='Remove'},4000);return}const d=await sb.from('episodes').delete().eq('id',e.id);if(d.error){alert('Not removed: '+d.error.message);return}if(e.video_path)await sb.storage.from(BUCKET).remove([e.video_path]);route()}},'Remove')))):[h('p',{class:'ic-note'},'No episodes yet. Add the first one above.')];
 return h('div',{class:'ic-admsec'},h('h2',{style:'font-size:22px;margin-top:28px'},'Podcast episodes'),h('p',{class:'ic-note'},'Each episode has a preview video and a link to the full podcast. It appears on the Podcast page straight away.'),form,h('h2',{style:'font-size:18px;margin-top:20px'},'All episodes'),...list)}
const route=()=>window.IC.route();
window.ICP={page,admin};
})();

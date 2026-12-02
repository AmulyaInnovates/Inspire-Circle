window.icDraw=function(x,logo){const navy='#0B1F3A',gold='#C9A227',ivory='#FAF7F0',soft='#E8D48B';
const clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)};
function text(s,y,size,color=ivory,font='Poppins',alpha=1){x.save();x.globalAlpha=alpha;x.fillStyle=color;x.textAlign='center';x.font=(font==='Playfair Display'?'italic ':'')+size+'px "'+font+'"';x.fillText(s,195,y);x.restore()}
function line(a,b,alpha=.15){x.strokeStyle='rgba(232,212,139,'+alpha+')';x.lineWidth=.6;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}
const draw=function(t){x.clearRect(0,0,390,844);x.fillStyle=navy;x.fillRect(0,0,390,844);
let fade=1-ease((t-3.1)/.7);
// Opening line is present from the first frame, with quiet light behind it.
const glow=x.createRadialGradient(195,390,10,195,390,300);glow.addColorStop(0,'rgba(201,162,39,.10)');glow.addColorStop(1,'rgba(201,162,39,0)');x.fillStyle=glow;x.fillRect(-4000,-4000,8400,8800);
text('Conversations that',385,25,ivory,'Playfair Display',fade);text('inspire growth',423,33,soft,'Playfair Display',fade);
if(t<3.7){x.save();x.globalAlpha=fade*.65;let a=ease(t/2.4);x.strokeStyle=gold;x.lineWidth=1;x.beginPath();x.moveTo(135,454);x.lineTo(135+120*a,454);x.stroke();x.restore()}
// Distinct voices become a connected Circle.
const converge=ease((t-2.4)/2),spin=t*.08,rad=112;
let pts=[];for(let i=0;i<12;i++){let a=i*Math.PI/6-Math.PI/2;let start=[28+((i*73)%334),110+((i*127)%620)];let end=[195+Math.cos(a+spin)*rad,408+Math.sin(a+spin)*rad];pts.push([start[0]+(end[0]-start[0])*converge,start[1]+(end[1]-start[1])*converge]);}
const pa=ease((t-1.4)/1)*(1-ease((t-5.4)/.8));x.save();x.globalAlpha=pa;
for(let i=0;i<12;i++){if(t>2)line(pts[i],pts[(i+1)%12],.18*converge);x.fillStyle=i%3===0?ivory:gold;x.beginPath();x.arc(...pts[i],i%3===0?3.3:2,0,Math.PI*2);x.fill()}x.restore();
text('Every safety rule has',204,20,ivory,'Poppins',ease((t-3.5)/.6)*(1-ease((t-6)/.6)));text('a story behind it.',237,25,soft,'Playfair Display',ease((t-3.9)/.6)*(1-ease((t-6)/.6)));
// Gold circle draws, revealing the untouched leaves-and-person mark.
const ring=ease((t-4.2)/1.5);x.save();x.strokeStyle=gold;x.lineWidth=1.2;x.globalAlpha=.7*(1-ease((t-7)/.6));x.beginPath();x.arc(195,408,133,-Math.PI/2,-Math.PI/2+Math.PI*2*ring);x.stroke();x.restore();
const la=ease((t-5.1)/1);x.save();x.globalAlpha=la*(1-ease((t-8.4)/.5));let sc=.85+.15*ease((t-5.1)/1.4);x.translate(195,405);x.scale(sc,sc);if(logo.naturalWidth>0)x.drawImage(logo,-85,-85,170,170);else{x.fillStyle=gold;x.font='64px "Playfair Display"';x.textAlign='center';x.fillText('IC',0,22)}x.restore();
text('INSPIRE CIRCLE',563,31,ivory,'Anton',ease((t-6)/.7)*(1-ease((t-8.3)/.6)));
text('One profession. Many perspectives.',601,12,soft,'Poppins',ease((t-6.4)/.6)*(1-ease((t-8.3)/.6)));
text('One Circle.',626,18,soft,'Playfair Display',ease((t-6.7)/.6)*(1-ease((t-8.3)/.6)));
// The circle opens outward into the actual homepage, not a simulated bar.
if(t>=8){let p=ease((t-8)/1.7),r=p*510;x.save();x.beginPath();x.arc(195,408,r,0,Math.PI*2);x.clip();x.fillStyle=ivory;x.fillRect(0,0,390,844);if(false)x.drawImage(hero,0,0,hero.width,844,0,0,390,844);x.restore();if(p<1){x.strokeStyle=gold;x.lineWidth=4*(1-p)+1;x.beginPath();x.arc(195,408,r,0,Math.PI*2);x.stroke()}}
}
 return draw;};
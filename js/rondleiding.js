// De rondleiding met Slay: start vanzelf bij de eerste keer openen, en opnieuw via Voortgang
// Teksten aanpassen? t = titel, x = uitleg, s = wat er oplicht, v = het scherm waar de stap bij hoort
const STAPPEN=[
{v:'vandaag',t:'Hoi Floor, ik ben Slay',x:'YOLO staat voor Yoga Oefenen Leren Onthouden. Ik laat je even zien hoe alles werkt.'},
{v:'vandaag',s:['.home .btn.go'],t:'Elke dag een les',x:'Je leert één nieuwe houding uit je boek. Daarna volgt een korte quiz van hooguit vijf vragen.'},
{v:'vandaag',s:['.groep .node.now','.groep .node.now + .lab'],t:'Volg mijn slijmspoor',x:'Tik op de foto die beweegt om die houding te leren. Daarna gaat het volgende slotje open. Er zijn zes groepen, en jij kiest waar je verdergaat.'},
{v:'vandaag',s:['.weekkaart'],t:'Zeven dagen op rij',x:'Voor elke dag met een les krijg je een blaadje. Bij zeven op rij kies je een token. Een dag gemist? Dan zet ik een rustdag voor je in, als je die nog hebt.'},
{v:'vandaag',s:['.home [data-act=rush]'],t:'Snelle ronde',x:'Zoveel mogelijk houdingen herkennen in 60 seconden. Leuk voor extra punten en om je record te verbreken.'},
{v:'kaarten',s:['#q','.chips'],t:'Al je houdingen',x:'Zoek op Sanskriet, Nederlands of Engels. Tik op een foto voor de uitleg en de bladzijde in je boek. Bij Aan de beurt staat wat je vandaag het best kunt herhalen.'},
{v:'kaarten',s:['.go2 .btn'],t:'Oefenen met kaarten',x:'Bedenk hoe de houding heet en tik om de kaart te draaien. Swipe naar rechts als je het wist, en naar links als je het nog niet wist. Lastige kaarten komen vaker terug.'},
{v:'voortgang',s:['#screen .hero'],t:'Punten en levels',x:'Goede antwoorden leveren punten op. Bij elk nieuw level krijg ik iets nieuws aan. Hieronder zie je per groep hoe ver je bent.'},
{v:'beloningen',s:['.pile:nth-child(1)','.pile:nth-child(2)'],tok:1,t:'Tokens van Sam',x:'Hier spaar je munten voor een massage, een avond waarop Sam kookt, een prinsessenavond of iets dat je zelf bedenkt. Ze verlopen niet. Deze stapels zijn een voorbeeld, die van jou beginnen leeg.'},
{v:'beloningen',s:['.pile .btn'],tok:1,t:'Een token inzetten',x:'Tik op Inzetten en je krijgt een bon. Die stuur je via WhatsApp naar Sam, en dan moet hij het waarmaken.'},
{v:'vandaag',m:'cool',t:'Dat was alles',x:'Wil je dit later nog eens zien? Je vindt de rondleiding onderaan bij Voortgang. Klaar voor je eerste les?'}];
const VOORBEELD={massage:3,koken:1,prinses:2,eigen:1};
let stap=-1;
const tourEl=document.createElement('div');tourEl.id='tour';tourEl.hidden=true;tourEl.tabIndex=-1;tourEl.setAttribute('role','dialog');tourEl.setAttribute('aria-modal','true');tourEl.setAttribute('aria-labelledby','tt1');$('#phone').append(tourEl);
const stil=aan=>['#screen','#nav'].forEach(s=>$(s).inert=aan);
function toonStap(n){
 const q=STAPPEN[n];stap=n;TOUR_TOK=q.tok?VOORBEELD:null;stil(false);
 if(q.v==='kaarten'){CF='all';CQ=''}
 go(q.v);
 const doelen=(q.s||[]).map(s=>$(s)).filter(Boolean);if(doelen[0])$('#screen').scrollTop+=doelen[0].getBoundingClientRect().top-$('#screen').getBoundingClientRect().top-34;
 stil(true);tourEl.hidden=false;
 const f=$('#phone').getBoundingClientRect(),rand=$('#phone').clientLeft,H=$('#phone').clientHeight;let r=null;
 doelen.forEach(e=>{const b=e.getBoundingClientRect(),k={l:b.left,t:b.top,r:b.right,b:b.bottom};r=r?{l:Math.min(r.l,k.l),t:Math.min(r.t,k.t),r:Math.max(r.r,k.r),b:Math.max(r.b,k.b)}:k});
 const W=$('#phone').clientWidth;let licht='<div class="licht" style="left:50%;top:0;width:0;height:0"></div>',plek='midden';
 if(r){const l=Math.max(4,r.l-f.left-rand-8),t=Math.max(4,r.t-f.top-rand-8),re=Math.min(W-4,r.r-f.left-rand+8),o=Math.min(H-4,r.b-f.top-rand+8);
  licht=`<div class="licht" style="left:${l}px;top:${t}px;width:${re-l}px;height:${o-t}px"></div>`;plek=(t+o)/2>H/2?'boven':'onder'}
 tourEl.innerHTML=`${licht}<div class="uitleg ${plek}"><div class="wie">${slay(q.m||'blij',level(S.pts))}</div><div class="vel"><h2 id="tt1">${q.t}</h2><p>${q.x}</p><div class="stippen" role="img" aria-label="Stap ${n+1} van ${STAPPEN.length}">${STAPPEN.map((_,i)=>`<i class="${i<=n?'aan':''}"></i>`).join('')}</div><div class="knop"><button class="btn" data-tour="${n?'terug':'stop'}">${n?'Terug':'Overslaan'}</button><button class="btn go" data-tour="${n===STAPPEN.length-1?'klaar':'verder'}">${n===STAPPEN.length-1?'Aan de slag':n?'Verder':'Laat zien'}</button></div>${n&&n<STAPPEN.length-1?'<button class="over" data-tour="stop">Rondleiding overslaan</button>':''}</div></div>`;
 tourEl.focus({preventScroll:true})}
function stopTour(){stap=-1;TOUR_TOK=null;tourEl.hidden=true;tourEl.innerHTML='';stil(false);S.tour=true;save();go('vandaag')}
function startTour(){close();toonStap(0)}
tourEl.addEventListener('click',e=>{const a=e.target.closest('[data-tour]')?.dataset.tour;if(!a)return;e.stopPropagation();
 if(a==='verder'){geluid('kies');toonStap(stap+1)}else if(a==='terug'){geluid('tik');toonStap(stap-1)}else{geluid(a==='klaar'?'klaar':'tik');stopTour()}});
tourEl.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')stopTour();if(e.key==='Tab'){const b=[...tourEl.querySelectorAll('button')],i=b.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===b.length-1){e.preventDefault();b[e.shiftKey?b.length-1:0].focus()}}});
let maat;addEventListener('resize',()=>{clearTimeout(maat);if(stap>=0)maat=setTimeout(()=>toonStap(stap),150)});
// In de browser eerst uitleggen hoe YOLO op het beginscherm komt, want daar begint haar voortgang apart
const opBeginscherm=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const opIphone=/iPhone|iPad|iPod/.test(navigator.userAgent);
function installeer(){modal(`<h2>Zet YOLO op je beginscherm</h2><p>Dan werkt hij als een echte app, ook zonder internet. Doe dit voordat je begint, want je voortgang verhuist niet mee.</p><ol class="stappen"><li>Tik in Safari op <b>Deel</b>, het vakje met de pijl omhoog. Zie je dat niet? Tik dan eerst op de menuknop naast of in de adresbalk.</li><li>Scroll omlaag en tik op <b>Zet op beginscherm</b>.</li><li>Zie je een schakelaar om hem als webapp te openen? Laat die aan. Tik op <b>Voeg toe</b>.</li><li>Sluit Safari en open YOLO via het icoon met Slay.</li></ol><button class="btn" data-act="toch">Toch hier doorgaan</button>`);document.activeElement?.blur()}
if(!S.tour&&!TEST){if(opIphone&&!opBeginscherm())installeer();else toonStap(0)}

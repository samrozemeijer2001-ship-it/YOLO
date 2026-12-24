// De werking van YOLO: schermen, les, quiz, kaarten, reeks en tokens
// Voortgang staat in de browser (localStorage) van het apparaat zelf
let TOUR_TOK=null; // voorbeeldstapels tijdens de rondleiding
const $=s=>document.querySelector(s),TEST=document.documentElement.hasAttribute('data-test'),KEY=TEST?'yolo-test-v2':'yolo-floor-v1';
const line=(a,w,c)=>(a||[]).map(d=>`<polyline points="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
const LV=[[0,'Slakkengang'],[200,'Kruipt lekker door'],[600,'Uit haar schulp'],[1300,'Glijdt erdoorheen'],[2400,'Total Slay']];
const level=p=>LV.filter(l=>p>=l[0]).length;
const IV=[0,1,2,4,7,14];
const realDay=()=>{const d=new Date;return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const fresh=()=>({off:0,learned:{},box:{},due:{},pts:0,streak:0,last:null,seen:realDay(),rest:1,pend:0,tok:{massage:0,koken:0,prinses:0,eigen:0},used:[],rec:0,snd:true,note:'',miss:false,tour:false,fb:{}});
const demo=()=>{const s=fresh(),t=realDay();['tadasana','sukhasana','uttanasana','vrksasana','utkatasana'].forEach((id,i)=>{s.learned[id]=t-5+i;s.box[id]=[3,2,1,0,2][i];s.due[id]=t+[2,1,0,0,1][i]});Object.assign(s,{pts:315,streak:5,last:t-1,tok:{massage:3,koken:1,prinses:2,eigen:0},rec:7});return s};
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch{}
S=S&&S.tok?Object.assign(fresh(),S,{tok:{...fresh().tok,...S.tok}}):TEST?demo():fresh();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const today=()=>realDay()+S.off;
const doneToday=()=>S.last===today();
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function newDay(){ // reeks en rustdagen bijwerken
 const t=today();if(S.seen===t)return;S.note='';S.miss=false;
 if(S.last!==null&&S.streak){const from=Math.max(S.last+1,S.seen),missed=t-from;
  if(missed>0){if(S.rest>=missed){S.rest-=missed;S.note=missed===1?'Rustdag ingezet. Je reeks staat nog.':missed+' rustdagen ingezet. Je reeks staat nog.'}else{S.streak=0;S.miss=true;S.note='Je reeks begint opnieuw. Je tokens blijven van jou.'}}}
 S.seen=t;save()}


let V='vandaag',L=null,F=null,R=null,E=null,cur=null,timer,taps=0,hid=false;
const flame='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-4 2-7 2 1 3 2 3 4 2-3 3-6 2-10z" fill="currentColor"/></svg>',star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.300 4.800L18.500 22 12 18l-6.500 4 1.800-7.600L2 9.600 9 9z" fill="currentColor"/></svg>';
// foto uit het boek; klein is de lichte versie voor overzichten en het pad
const foto=(p,klein,label)=>`<span class="vak"><img src="${klein?'klein/':''}${p.f[0]}" width="${p.w}" height="${p.h}" alt="${label||'Foto van een houding'}" draggable="false" decoding="sync"></span>`;
const lang=p=>`--l:${Math.max(...p.naam.split(' ').map(w=>w.length))}`;
const info=(p,boek)=>`<h2>${p.naam}</h2><p><b>${p.nl}</b><br>${p.en}</p>${boek?`<p class="blz">Boek, blz. ${p.blz}</p>`:''}<p>${p.u}</p><div><b>Let op</b><ul class="tips">${p.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`;
const varianten=p=>p.f.length>1?`<div><b>${p.f.length===2?'Nog een foto':'Meer foto\'s'} uit je boek</b><div class="vari" tabindex="0" role="group" aria-label="Meer foto's">${p.f.slice(1).map(f=>`<img src="${f}" alt="${p.naam}, variant" loading="lazy" draggable="false">`).join('')}</div></div>`:'';
const isDue=p=>(S.due[p.id]??0)<=today(),hard=p=>S.box[p.id]===0;

const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3.5"/><rect x="4" y="10" width="16" height="12" rx="4" fill="currentColor"/></svg>';
const nextOf=g=>P.find(p=>p.g===g&&!S.learned[p.id]);
// de groep waar Slay staat: waar ze het laatst iets leerde, of de eerste met een open houding
const here=()=>{const l=P.filter(p=>S.learned[p.id]).sort((a,b)=>S.learned[b.id]-S.learned[a.id])[0];return l&&nextOf(l.g)?l.g:Math.max(0,GROUPS.findIndex((_,g)=>nextOf(g)))};
function path(g){const x=P.filter(p=>p.g===g),X=[32,20,32,72],H=140,pt=x.map((_,i)=>[X[i%4],56+i*H]),nx=nextOf(g),n=x.filter(p=>S.learned[p.id]).length,d=doneToday();
 const seg=(a,b)=>`M${a[0]} ${a[1]}C${a[0]} ${(a[1]+b[1])/2} ${b[0]} ${(a[1]+b[1])/2} ${b[0]} ${b[1]}`;
 return `<section class="groep" data-pair="${GP[g]}">${DECO3(g,x.length*H+100)}<div class="unit top"><h2>${GROUPS[g]}</h2><b>${n} van ${x.length}</b></div><div class="pad" style="height:${x.length*H}px"><svg viewBox="0 0 100 ${x.length*H}" preserveAspectRatio="none" aria-hidden="true">${pt.slice(1).map((b,i)=>`<path d="${seg(pt[i],b)}" fill="none" stroke="${S.learned[x[i].id]?'#5fae82':'#f3dca8'}" stroke-width="22" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join('')}</svg>${x.map((p,i)=>{const L=S.learned[p.id],now=p===nx,[a,b]=pt[i],left=a>50,r=p.w/p.h,W=L||now?(r>1.23?128:104*r)+12:98,hg=L||now?(r>1.23?128/r:104)+12:92;
 return `<button class="node ${L?'plaat':now?(d?'plaat':'plaat now'):'lock'}" style="left:${a}%;top:${b}px;width:${W}px;height:${hg}px;margin:${-hg/2}px 0 0 ${-W/2}px" ${L?`data-pose="${p.id}"`:now?`data-learn="${p.id}"`:`data-lock="${p.id}"`} aria-label="${p.naam}, ${L?'geleerd':now?'open':'nog op slot'}">${L||now?foto(p,1):LOCK}</button><div class="lab" style="top:${b}px;${left?`right:${100-a}%;margin-right:${W/2+8}px;text-align:right`:`left:${a}%;margin-left:${W/2+8}px`}">${now&&g===here()?`<div class="slay" style="${left?'margin-left:auto':''}">${slay(d?'slaap':'blij',level(S.pts))}</div>`:''}<span class="kaartje" style="${lang(p)}">${p.naam}${L||now?`<small>${L?(hard(p)?'Nog lastig':'Geleerd'):d?'Morgen open':'Start hier'}</small>`:''}</span></div>`}).join('')}</div></section>`}

// catalogus: het filter bepaalt wat je ziet en ook wat je oefent
let CF='all',CQ='';
const FILT=[['all','Alles','yellow'],['due','Aan de beurt','purple'],['hard','Lastig','mint'],...GROUPS.map((g,i)=>[String(i),g,GP[i]])];
const flat=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const shown=()=>P.filter(p=>(CF==='all'||(CF==='due'?S.learned[p.id]&&isDue(p):CF==='hard'?hard(p):p.g===+CF))&&flat(p.naam+' '+p.nl+' '+p.en).includes(flat(CQ.trim())));
function grid(){const x=shown(),el=$('#grid');if(!el)return;
 el.innerHTML=x.length?`<div class="poses">${x.map(p=>`<button data-pair="${GP[p.g]}" data-pose="${p.id}">${foto(p,1,p.naam)}<b style="${lang(p)}">${p.naam}</b><span class="done" style="font-weight:400">${p.nl}</span><span class="done">${S.learned[p.id]?(hard(p)?'Geleerd, nog lastig':'Geleerd'):hard(p)?'Nog lastig':'Nog niet geleerd'}</span></button>`).join('')}</div><div class="go2"><button class="btn go" data-act="deck">${x.length===1?'Oefen deze kaart':`Oefen deze ${x.length} kaarten`}</button></div>`
 :`<div style="width:150px;margin:20px 0 10px">${slay('slaap',level(S.pts))}</div><h3>${CQ.trim()?'Niets gevonden':CF==='due'?'Alles is herhaald':'Geen lastige kaarten'}</h3><p style="margin-top:6px">${CQ.trim()?'Probeer een andere naam of een ander filter.':CF==='due'?'Kies Alles om toch te oefenen.':'Kaarten die je niet weet, komen vanzelf hier.'}</p>`}

const VIEW={
vandaag(){const w=S.streak%7,d=doneToday(),nx=nextOf(here()),full=d&&w===0&&S.streak;
 const m=hid?'weg':S.miss&&!d?'boos':S.note&&!d?'slaap':'blij';
 return `<div class="hero">${DECO}<div class="top" style="align-items:start"><div><h1>YOLO</h1><p class="sub">Yoga Oefenen Leren Onthouden<br>(voor hoger opgeleiden)</p></div><div class="stats"><span title="Dagen op rij">${flame}${S.streak}</span><span title="Punten">${star}${S.pts}</span></div></div><p class="say"><span>${hid?'Slay is even niet beschikbaar.':d?'Klaar voor vandaag, Floor!':S.miss?'Daar ben je weer, Floor.':'Hoi Floor, ik lig al klaar.'}</span></p><button class="slay" data-act="slay" aria-label="Slay de slak">${slay(m,level(S.pts))}</button></div>
 <div class="stack home">${DECO4}${S.note?`<p class="banner">${S.note}</p>`:''}
 ${S.pend?'<button class="btn tokn" data-act="choose">Kies je token</button>':''}
 ${d?'<button class="btn go" data-act="extra">Extra oefenen</button>':`<button class="btn go" ${nx?`data-learn="${nx.id}"`:'data-act="extra"'}>Start de les van vandaag</button>`}
 <button class="btn" data-act="rush">Snelle ronde</button>
 <div class="weekkaart"><div class="top" style="margin-bottom:10px"><h3>${full?'Token verdiend':'Naar je token'}</h3><b>${full?7:w} van 7 dagen</b></div><div class="week">${[0,1,2,3,4,5,6].map(i=>`<i class="${i<(full?7:w)?'on':''}">${i===6?mot('eigen'):i<(full?7:w)?mot('blad'):''}</i>`).join('')}</div><p class="small" style="margin-top:10px">Rustdagen over: ${S.rest}</p></div></div>${GROUPS.map((_,g)=>path(g)).join('')}`},
leer(){const p=L.p;return `<div class="stack"><div class="top"><p class="meta">Nieuwe houding, ${GROUPS[p.g]}</p><button class="x" data-act="quit" aria-label="Stoppen">${X}</button></div>${foto(p,0,p.naam)}${info(p,1)}${varianten(p)}<div class="foot"><div>${slay('blij',level(S.pts))}</div><button class="btn go" data-act="quiz">Naar de quiz</button></div></div>`},
quiz(){const q=L.q[L.i];return `<div class="stack quizz"><div class="top"><button class="x" data-act="quit" aria-label="Stoppen">${X}</button><div class="bar"><i style="width:${(L.i+(q.end?1:0))/L.q.length*100}%"></i></div><b class="num">${L.pts}</b></div>${question(q)}
 <div class="dock ${q.end?(q.gain?'good':'bad'):q.miss?'bad':''}" role="status">${q.end||q.miss?`<div class="foot"><div>${slay(q.end?(q.gain===10?'cool':q.gain?'blij':'boos'):'weg',level(S.pts))}</div><div>${q.end?(q.gain?`<h3>${L.combo>2?L.combo+' op rij!':'Goed!'}</h3><b>${q.gain} punten</b>`:`<h3>Net niet</h3><b>Dit was ${q.p.naam}</b>`):'<h3>Niet deze</h3><b>Nog een kans, voor 5 punten</b>'}</div></div>`:''}${q.end?'<button class="btn go" data-act="next">Verder</button>':q.miss?'':`<button class="btn go" data-act="check" ${q.sel?'':'disabled'}>Controleer</button>`}</div></div>`},
eind(){return `<div class="conf">${E.conf?Array.from({length:34},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*1.4}s;background:${['#4b2560','#5fae82','#d95b43','#ee9dba'][i%4]}"></i>`).join(''):''}</div><div class="stack" style="padding-top:14px"><h1 style="font-size:66px">${E.title}</h1><div class="scene">${DECO2}<div class="${E.late?'late':''}">${slay(E.mood,level(S.pts))}</div></div><p class="big" style="font-size:80px">+${E.pts} <span style="font-size:34px">punten</span></p>${E.lines.map(l=>`<p>${l}</p>`).join('')}${E.up?`<p class="row">Nieuw level<b>${LV[level(S.pts)-1][1]}</b></p>`:''}<button class="btn go" data-act="${S.pend?'choose':'home'}">${S.pend?'Kies je token':'Terug naar Vandaag'}</button>${E.again?'<button class="btn" data-act="rush">Nog een ronde</button>':''}</div>`},
rush(){return `<div class="stack"><div class="top"><button class="x" data-act="quit" aria-label="Stoppen">${X}</button><div class="bar"><i id="tb" style="width:${R.t/60*100}%"></i></div><b id="tt" class="num">${R.t}</b></div><p><b>${R.n} goed</b>, record ${S.rec}</p>${question(R.q)}</div>`},
kaarten(){return `<div class="stack"><h1>Houdingen</h1><input id="q" type="search" autocomplete="off" aria-label="Zoek een houding" placeholder="Zoek een houding"><div class="chips" role="group" aria-label="Filter">${FILT.map(([k,t,pr])=>`<button data-filt="${k}" aria-pressed="${k===CF}" data-pair="${pr}">${t}</button>`).join('')}</div><div id="grid"></div></div>`},
kaart(){const p=by(F.q[0]);return `<div class="stack"><div class="top"><button class="x" data-go="kaarten" aria-label="Stoppen">${X}</button><div class="bar"><i style="width:${F.ok/F.n*100}%"></i></div><b class="num">${F.ok}/${F.n}</b></div><button id="card" data-pair="${GP[p.g]}" aria-label="${F.back?'Achterkant':'Voorkant'}, tik om te draaien">${F.back?`<div class="stack">${info(p)}</div>`:`${foto(p)}<h2 style="margin-top:20px">Welke houding is dit?</h2><p style="margin-top:6px">Tik om te draaien</p>`}</button><div class="two"><button class="btn" data-know="0">Nog niet</button><button class="btn yes" data-know="1">Weet ik</button></div><p class="small" style="text-align:center">Links is nog niet, rechts is weet ik</p></div>`},
kaartklaar(){return `<div class="stack" style="padding-top:24px"><h1 style="font-size:66px">Stapel klaar</h1><div class="scene">${DECO2}<div>${slay('blij',level(S.pts))}</div></div><p><b>${F.first} van ${F.n}</b> wist je meteen.</p><p>${F.n-F.first?'De andere kaarten komen morgen weer terug.':'Deze kaarten zie je voorlopig minder vaak.'}</p><button class="btn go" data-go="kaarten">Terug naar Houdingen</button></div>`},
voortgang(){const lv=level(S.pts),a=LV[lv-1][0],b=LV[lv]?.[0];return `<div class="stack"><h1>Voortgang</h1><div class="hero" style="margin:14px 0 0;padding:18px;clip-path:var(--k2)"><div class="foot" style="grid-template-columns:120px minmax(0,1fr)"><div>${slay('blij',lv)}</div><div class="stack"><p class="meta">Level ${lv}</p><h2 style="margin-top:0">${LV[lv-1][1]}</h2><div class="bar" style="margin-top:8px"><i style="width:${b?(S.pts-a)/(b-a)*100:100}%"></i></div><p class="small" style="margin-top:6px">${b?`Nog ${b-S.pts} punten tot level ${lv+1}`:'Hoogste level gehaald'}</p></div></div></div><div class="row">Dagen op rij<b>${S.streak}</b></div><div class="row">Record snelle ronde<b>${S.rec}</b></div>${GROUPS.map((g,i)=>{const x=P.filter(p=>p.g===i),n=x.filter(p=>S.learned[p.id]).length;return `<button class="tile" style="width:100%;min-height:0;display:block" data-pair="${GP[i]}" data-filt="${i}"><div class="top" style="margin-bottom:10px"><b>${g}</b><span>${n} van ${x.length}</span></div><div class="bar"><i style="width:${n/x.length*100}%"></i></div></button>`}).join('')}<button class="btn" data-act="tour">Rondleiding</button><button class="btn" data-act="snd">Geluid staat ${S.snd?'aan':'uit'}</button></div>`},
beloningen(){return `<div class="stack"><h1>Beloningen</h1><p>Elke 7 dagen op rij komt er een token bij. Sparen mag, ze verlopen niet.</p>${S.pend?'<button class="btn tokn" data-act="choose">Kies je token</button>':''}<div class="piles">${Object.keys(TOK).map(k=>{const n=(TOUR_TOK||S.tok)[k];return `<div class="pile" data-pair="${TOK[k][2]}">${pile(k,n,just===k)}<h3>${TOK[k][0]}</h3><p>${n?`${n} ${n===1?'token':'tokens'}`:'Nog geen tokens'}</p><button class="btn" data-use="${k}" aria-label="${TOK[k][0]} inzetten" ${n?'':'disabled'}>${n?'Inzetten':'Leeg'}</button></div>`}).join('')}</div>${S.used.length?`<h3 style="margin-top:22px">Ingezet</h3>${S.used.map((u,i)=>`<button class="row" data-voucher="${i}">${u.w?esc(u.w):TOK[u.k][0]}<b>${dat(u.d)}</b></button>`).join('')}`:''}</div>`}};
const dat=d=>new Date(d*864e5).toLocaleDateString('nl-NL',{day:'numeric',month:'short',timeZone:'UTC'});
function question(q){return q.type?`<h2>Welke is ${q.p.naam}?</h2><div class="opts pic">${q.o.map((o,i)=>`<button class="opt ${cls(q,o)}" data-ans="${o.id}" aria-label="Plaatje ${i+1}" ${q.end||q.wrong.includes(o.id)?'disabled':''}>${foto(o,1)}</button>`).join('')}</div>`:`<h2>Welke houding is dit?</h2><div class="fig ask" data-pair="sky">${foto(q.p)}</div><div class="opts duo">${q.o.map(o=>`<button class="opt ${cls(q,o)}" data-ans="${o.id}" ${q.end||q.wrong.includes(o.id)?'disabled':''}><span style="${lang(o)}">${o.naam}</span></button>`).join('')}</div>`}
const cls=(q,o)=>q.sel===o.id&&!q.end?'sel':q.wrong.includes(o.id)?'bad':q.end&&o===q.p?'good':'';
// twee afleiders uit dezelfde groep, een uit een andere
const afleiders=p=>{const a=shuf(P.filter(x=>x!==p&&x.g===p.g)).slice(0,2);return[...a,...shuf(P.filter(x=>x!==p&&!a.includes(x))).slice(0,3-a.length)]};
const mk=(p,type)=>({p,type,o:shuf([p,...afleiders(p)]),wrong:[],end:false,gain:0});

const DOC={
vandaag:['Vandaag','Het startscherm, met de dagelijkse les als belangrijkste knop.',['Bovenaan staan de dagen op rij en de punten','De zeven vakjes tellen af naar het volgende token','Na de les kan ze extra oefenen of een snelle ronde spelen','Easter egg: tik 5 keer op Slay','Het slijmspoor is het spelpad: elke groep houdingen heeft een eigen spoor','Per groep staat steeds één houding open, dus Floor kiest zelf in welke groep ze verdergaat','Slay staat bij de groep waar ze het laatst iets leerde']],
leer:['Nieuwe houding leren','Rustig kijken en lezen, voordat de quiz begint.',['De foto uit haar boek, met alle varianten eronder','Sanskriet, Nederlands en Engels, met het paginanummer','Uitleg en aandachtspunten: die staan niet in het boek en zijn zelf geschreven']],
quiz:['Quiz','Maximaal 5 vragen: 2 over de nieuwe houding, de rest over eerdere houdingen.',['Twee soorten: naam bij de foto, of foto bij de naam','Ze kiest een antwoord en tikt op Controleer','Bij goede antwoorden op rij klinkt het geluid steeds hoger','Meteen goed is 10 punten, bij de tweede poging 5','Na twee fouten laat de app het antwoord zien','Slay reageert op elk antwoord','Zit er een fout in, dan geldt die kaart daarna als lastig']],
eind:['Eindscherm','Het feestje na een les of snelle ronde.',['Confetti en een deuntje, met een langer deuntje als ze alles goed had','20 punten extra voor een les zonder fouten','Op dag 7 kiest ze hier haar token','Easter egg: is ze razendsnel klaar, dan komt Slay te laat aan']],
rush:['Snelle ronde','Zoveel mogelijk houdingen herkennen in 60 seconden.',['Elk goed antwoord is 5 punten','Een fout kost alleen tijd','De laatste 5 seconden tikt de klok mee','Haar record wordt bewaard','Telt niet mee voor de dagenreeks']],
kaarten:['Houdingen','De catalogus: alles bekijken, opzoeken en oefenen op één plek.',['Zoeken op Sanskriet, Nederlands of Engels','Tik op een houding voor de uitleg en aandachtspunten','Het filter bepaalt wat ze ziet én wat ze oefent','Aan de beurt: geleerde houdingen die ze vandaag het best kan herhalen','Lastig: kaarten die ze niet wist','Alles staat erin, ook wat in het spel nog op slot zit']],
kaart:['Kaart oefenen','Foto voorop, namen en uitleg achterop.',['Tik om te draaien','Swipe naar rechts voor weet ik, naar links voor nog niet','Nog niet: de kaart komt in deze stapel terug','Weet ik: steeds later terug, na 1, 2, 4, 7 en 14 dagen']],
kaartklaar:['Stapel klaar','Een korte samenvatting van de ronde.',['Laat zien hoeveel kaarten ze meteen wist','Kaarten geven geen punten']],
voortgang:['Voortgang','Alles wat ze geleerd heeft op één plek.',['Vijf levels: Slay krijgt bij elk level een accessoire','Balk per groep houdingen','Tik op een groep om die in de catalogus te openen','Geluid aan of uit']],
beloningen:['Beloningen','Haar tokens van jou, als vier stapels munten.',['Elke munt is één token, dus de stapel groeit als ze spaart','Een nieuwe munt valt boven op de stapel, een ingezette gaat eraf','Een stapel tekent hooguit 7 munten, het aantal eronder klopt altijd','Elke 7 dagen op rij kiest ze er één','Eigen token: bij het inzetten schrijft ze zelf op waarvoor','Ze kan onbeperkt sparen','Inzetten maakt een bon die ze naar jou kan sturen','Ingezette bonnen blijven terug te zien']]};
const NAV=[// uitgeknipte iconen: opgerolde mat, yogafiguur, lotus en kroon
['vandaag','Vandaag',`<path d="M4 34L40 30L45 38L10 43Z" fill="#c3aede" /><path d="M3 25C3 16 9 11 17 11L40 9C46 10 47 18 45 24L42 31L16 36C8 36 3 32 3 25Z" fill="#4b2560" /><circle cx="16" cy="24" r="10" fill="#c3aede"/><path d="M16 24C16 20 22 21 21.500 25.500C21 31 11 30 11 24C11 19 15 17 18 17.500" fill="none" stroke="#4b2560" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`],
['kaarten','Houdingen',`<circle cx="24" cy="8.5" r="5.6" fill="#e07350"/><path d="M20 15L28 15L30 26L41 28L43 33L32 33L45 38C46 43 41 45 36 44L24 40L12 44C7 45 2 43 3 38L16 33L5 33L7 28L18 26Z" fill="#e07350" />`],
['voortgang','Voortgang',`<path transform="translate(24 42) rotate(-62) scale(1.15)" d="M0 0C-9-6-10-17 1-25C10-17 9-6 0 0Z" fill="#c3aede"/><path transform="translate(24 42) rotate(62) scale(1.15)" d="M0 0C-9-6-10-17 1-25C10-17 9-6 0 0Z" fill="#c3aede"/><path transform="translate(24 42) rotate(-32) scale(1.35)" d="M0 0C-9-6-10-17 1-25C10-17 9-6 0 0Z" fill="#ee9dba"/><path transform="translate(24 42) rotate(32) scale(1.35)" d="M0 0C-9-6-10-17 1-25C10-17 9-6 0 0Z" fill="#ee9dba"/><path transform="translate(24 42) rotate(0) scale(1.45)" d="M0 0C-9-6-10-17 1-25C10-17 9-6 0 0Z" fill="#e07350"/>`],
['beloningen','Beloningen',`<path d="M6 40L3 13L15 23L24 5L33 23L45 12L42 40Z" fill="#e9ab35" /><circle cx="24" cy="31" r="3.6" fill="#e07350"/><circle cx="13.5" cy="32" r="2.6" fill="#4b2560"/><circle cx="34.5" cy="32" r="2.6" fill="#4b2560"/>`]];
const TOOLS=[['tour','Rondleiding bekijken'],['skip','Naar morgen'],['doday','Les van vandaag afvinken'],['miss3','3 dagen overslaan'],['tok','Geef een token'],['fill','Vul de stapels'],['pts','200 punten erbij'],['rest','Rustdag erbij'],['start','Begin als nieuwe speler'],['demo','Terug naar voorbeeld']];
$('#tools').innerHTML=TOOLS.map(([k,t])=>`<button data-tool="${k}">${t}</button>`).join('');
function draw(top){
 $('#screen').innerHTML=VIEW[V]();if(V==='kaarten'){$('#q').value=CQ;grid()}$('#screen').dataset.pair=V==='leer'?GP[L.p.g]:{eind:'yellow',vandaag:'yellow',kaartklaar:'mint'}[V]||'paper';if(top){$('#screen').scrollTop=0}
 const focus=['leer','quiz','rush','eind','kaart'].includes(V);$('#nav').style.display=focus?'none':'';
 const at={kaartklaar:'kaarten'}[V]||V;
 $('#nav').innerHTML=NAV.map(([k,t,i])=>`<button data-go="${k}" ${k===at?'aria-current="page"':''} aria-label="${t}" title="${t}"><span><svg viewBox="0 0 48 48" aria-hidden="true">${i}</svg></span></button>`).join('');
 const d=DOC[V];$('#pt').textContent=d[0];$('#pd').textContent=d[1];$('#pl').innerHTML=d[2].map(x=>`<li>${x}</li>`).join('');
 if($('#fb').dataset.v!==V){$('#fb').dataset.v=V;$('#fb').value=S.fb[V]||''}
 stat()}
const stat=t=>{$('#tstat').textContent=(t?t+' ':'')+`Testdag: ${dat(today())}. Reeks ${S.streak}, ${S.pts} punten, ${S.rest} rustdagen, ${S.pend} token om te kiezen.`};
const go=v=>{clearInterval(timer);V=v;draw(true)};
let back;
const modal=h=>{back=back||document.activeElement;$('#modal>div').innerHTML=`<div class="stack">${h}</div>`;$('#modal').hidden=false;$('#modal button,#modal a')?.focus()};
const close=()=>{$('#modal').hidden=true;if(back?.isConnected)back.focus();back=null};
const mark=(id,ok)=>{const b=ok?Math.min(5,(S.box[id]??0)+1):0;S.box[id]=b;S.due[id]=today()+(ok?IV[b]:1)};

function startLesson(p){const old=shuf(P.filter(x=>S.learned[x.id]&&x!==p)).sort((a,b)=>(S.box[a.id]??0)-(S.box[b.id]??0));
 let q=p?[mk(p,0),mk(p,1),...old.slice(0,3).map((x,i)=>mk(x,i%2))]:(old.length?old:P).slice(0,5).map((x,i)=>mk(x,i%2));
 if(p)q=[q[0],...shuf(q.slice(1))];L={p,q,i:0,pts:0,combo:0,t0:Date.now()};if(!p)L.t0=Date.now();go(p?'leer':'quiz')}
function dayDone(){if(doneToday())return;S.streak++;S.last=today();S.note='';S.miss=false;if(S.streak%7===0){S.pend++;S.rest=Math.min(2,S.rest+1)}}
function finish(){const flawless=L.q.every(q=>!q.wrong.length),before=level(S.pts),first=!doneToday();let pts=L.pts+(flawless?20:0);
 new Set(L.q.map(q=>q.p)).forEach(p=>{const bad=L.q.some(q=>q.p===p&&q.wrong.length);if(bad)mark(p.id,false);else if(isDue(p))mark(p.id,true)});
 if(L.p)S.learned[L.p.id]=today();S.pts+=pts;dayDone();
 E={title:flawless?'Foutloos, Floor!':'Les klaar, Floor!',pts,mood:S.pend?'token':flawless?'cool':'blij',conf:1,late:(Date.now()-L.t0)/L.q.length<4000,up:level(S.pts)>before,
 lines:[flawless?'Inclusief 20 punten voor een foutloze les.':'',L.p?`${L.p.naam} is toegevoegd aan je voortgang.`:'',first?`Je zit op ${S.streak} ${S.streak===1?'dag':'dagen'} op rij.`:''].filter(Boolean)};
 save();geluid(flawless?'foutloos':'klaar');if(E.up)setTimeout(()=>geluid('level'),1500);go('eind')}
const rq=()=>{let p;do p=P[Math.random()*P.length|0];while(R.q&&p===R.q.p);return mk(p,Math.random()<.4?1:0)};
function rush(){clearInterval(timer);R={t:60,n:0,q:null};R.q=rq();V='rush';draw(true);const end=Date.now()+60000;
 timer=setInterval(()=>{const was=R.t;R.t=Math.max(0,Math.ceil((end-Date.now())/1000));if(R.t<was&&R.t<=5&&R.t)geluid('klok');$('#tt').textContent=R.t;$('#tb').style.width=R.t/60*100+'%';
 if(!R.t){const rec=R.n>S.rec,bf=level(S.pts);S.rec=Math.max(S.rec,R.n);S.pts+=R.n*5;save();E={title:rec?'Nieuw record!':'Tijd is om!',pts:R.n*5,mood:rec?'cool':'blij',conf:rec,up:level(S.pts)>bf,again:1,lines:[`${R.n} goed in 60 seconden. Je record is ${S.rec}.`]};geluid(rec?'record':'klaar');if(E.up)setTimeout(()=>geluid('level'),1500);go('eind')}},250)}
function answer(id){
 if(V==='rush'){if(R.lock)return;const q=R.q;if(id===q.p.id){R.n++;geluid('punt');R.q=rq();draw(true)}else{q.wrong.push(id);q.end=true;R.lock=1;geluid('fout');draw();const r=R;setTimeout(()=>{r.lock=0;if(V==='rush'&&R===r){R.q=rq();draw(true)}},900)}return}
 const q=L.q[L.i];q.sel=null;if(id===q.p.id){q.end=true;q.gain=q.wrong.length?5:10;L.combo=q.wrong.length?0:L.combo+1;L.pts+=q.gain;geluid('goed',L.combo)}else{q.wrong.push(id);q.miss=true;L.combo=0;if(q.wrong.length>1)q.end=true;geluid(q.end?'netniet':'fout')}
 draw()}
function deck(){const d=shown();if(!d.length)return;F={q:shuf(d).map(p=>p.id),n:d.length,ok:0,first:0,seen:{},back:false};go('kaart')}
function know(ok){const id=F.q.shift(),again=F.seen[id];F.seen[id]=1;
 if(!again)mark(id,ok);if(ok){F.ok++;if(!again)F.first++;geluid('ja')}else{geluid('nee');F.q.splice(Math.min(3,F.q.length),0,id)}
 F.back=false;save();go(F.q.length?'kaart':'kaartklaar')}
const chooser=()=>modal(`<h2>Kies je token</h2><p>Zeven dagen op rij. Welke wil je?</p>${Object.keys(TOK).map(k=>`<button class="tok" data-take="${k}" style="padding:12px 16px;align-items:center;--bg:var(--t09);--fg:var(--ink)"><span><b class="big" style="font-size:clamp(21px,6.4vw,25px);display:block">${TOK[k][0]}</b><span class="small">${TOK[k][1]}</span></span>${coin(k)}</button>`).join('')}<button class="btn" data-act="close">Later kiezen</button>`);
const voucher=u=>modal(`<div class="voucher" data-pair="paper" style="--bg:#fff;--side:${PC[TOK[u.k][2]][1]}">${coin(u.k)}<p class="meta" style="margin-bottom:8px">${u.w?'Eigen token':'Token'}</p><h2>${u.w?esc(u.w):TOK[u.k][0]}</h2><p style="margin-top:12px">${u.w?'Door Floor zelf bedacht':TOK[u.k][1]}</p><p class="small" style="margin-top:12px">Ingezet door Floor op ${dat(u.d)}</p></div><a class="btn go" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Ik zet mijn YOLO-token in: '+(u.w||TOK[u.k][0])+'. Wanneer kun je?')}">Stuur via WhatsApp</a><button class="btn" data-act="close">Sluiten</button>`);

const ACT={info(){document.body.classList.toggle('info');$('#testbar').textContent=document.body.classList.contains('info')?'Terug naar de app':'Uitleg en testknoppen'},
 slay(){if(hid)return;if(++taps>=5){taps=0;hid=true;geluid('verstop');draw();setTimeout(()=>{hid=false;if(V==='vandaag')draw()},3000)}else geluid('slay',taps)},
 check(){const q=L.q[L.i];if(q.sel)answer(q.sel)},extra(){close();startLesson(null)},rush,quiz(){L.t0=Date.now();go('quiz')},next(){if(++L.i<L.q.length)draw(true);else finish()},
 tour(){startTour()},toch(){close();toonStap(0)},deck,quit(){clearInterval(timer);const v=V;if(v==='leer')return go('vandaag');if(v==='rush')return go('vandaag');modal(`<h2>Stoppen?</h2><p>Deze ronde telt dan niet mee.</p><button class="btn go" data-act="close">Doorgaan</button><button class="btn" data-act="home">Stoppen</button>`)},
 home(){close();go('vandaag')},choose(){chooser()},close,snd(){S.snd=!S.snd;save();draw();geluid('goed')},
 async copy(){const t=Object.keys(DOC).filter(k=>S.fb[k]?.trim()).map(k=>DOC[k][0]+': '+S.fb[k].trim()).join('\n');let m='Er staat nog geen feedback';if(t)try{await navigator.clipboard.writeText('Feedback YOLO\n'+t);m='Gekopieerd'}catch{m='Kopiëren lukt hier niet';$('#fb').value=t;$('#fb').select()}$('#cp').textContent=m;setTimeout(()=>$('#cp').textContent='Kopieer al mijn feedback',2200)}};
const TOOL={skip(){S.off++;return 'Het is nu de volgende dag.'},doday(){if(doneToday())return 'De les van vandaag was al gedaan.';const p=P.find(p=>!S.learned[p.id]);if(p){S.learned[p.id]=today();mark(p.id,true)}S.pts+=60;dayDone();return S.pend?'Er ligt een token klaar.':'Les afgevinkt.'},miss3(){S.off+=doneToday()?4:3;return 'Drie dagen gemist.'},tok(){S.pend++;return 'Er ligt een token klaar.'},fill(){Object.keys(TOK).forEach((k,i)=>S.tok[k]+=[2,1,3,1][i]);return 'Stapels gevuld, kijk bij Beloningen.'},pts(){S.pts+=200;return 'Punten toegevoegd.'},rest(){S.rest=Math.min(2,S.rest+1);return 'Maximaal 2 rustdagen.'},start(){const f=S.fb;S=fresh();S.fb=f;return 'Alles staat op nul.'},demo(){const f=S.fb;S=demo();S.fb=f;return 'Voorbeeld hersteld.'}};
let dragged=false;
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b||b.disabled)return;const d=b.dataset;
 if(b.id==='card'){if(dragged){dragged=false;return}F.back=!F.back;geluid('draai');draw();$('#card').focus({preventScroll:true})}
 else if(d.act){if(['quit','next','close','home','deck','choose','info'].includes(d.act))geluid('tik');if(['extra','rush','quiz'].includes(d.act))geluid('start');ACT[d.act]()}
 else if(d.go){geluid('tik');go(d.go)}else if(d.ans){if(V==='quiz'){const q=L.q[L.i];q.sel=d.ans;q.miss=false;geluid('kies');draw();$(`[data-ans="${d.ans}"]`)?.focus({preventScroll:true})}else answer(d.ans)}
 else if(d.learn){if(doneToday())modal(`<h2>Morgen weer</h2><p>${by(d.learn).naam} gaat morgen open. Je kunt wel oefenen met wat je al kent.</p><button class="btn go" data-act="extra">Extra oefenen</button><button class="btn" data-act="close">Sluiten</button>`);else{geluid('start');startLesson(by(d.learn))}}
 else if(d.lock){geluid('slot');modal(`<div style="width:170px">${slay('weg',level(S.pts))}</div><h2>Nog op slot</h2><p>Leer eerst ${nextOf(by(d.lock).g).naam}.</p><button class="btn go" data-act="close">Oké</button>`)}

 else if(d.pose){geluid('tik');const p=by(d.pose);modal(`<div class="fig" data-pair="${GP[p.g]}">${foto(p,0,p.naam)}</div>${info(p,1)}${varianten(p)}<button class="btn go" data-act="close">Sluiten</button>`)}
 else if(d.filt){geluid('tik');const x=$('.chips').scrollLeft;CF=d.filt;if(V==='kaarten'){draw();$('.chips').scrollLeft=x;$(`[data-filt="${CF}"]`).focus({preventScroll:true})}else{CQ='';go('kaarten')}}else if(d.know)know(d.know==='1');
 else if(d.take){S.tok[d.take]++;S.pend--;save();geluid('munt');close();just=d.take;go('beloningen');just=null}
 else if(d.use){const own=d.use==='eigen';modal(`<h2>${own?'Waar gebruik je hem voor?':TOK[d.use][0]+' inzetten?'}</h2>${own?'<input id="wish" maxlength="60" autocomplete="off" aria-label="Waar gebruik je je eigen token voor" placeholder="Schrijf je wens op"><p class="small" id="we" role="status"></p>':`<p>${TOK[d.use][1]}. Er gaat één munt van je stapel af.</p>`}<button class="btn go" data-yes="${d.use}">Ja, inzetten</button><button class="btn" data-act="close">Nog even bewaren</button>`);if(own)$('#wish').focus()}
 else if(d.yes){const w=$('#wish')?.value.trim();if(d.yes==='eigen'&&!w){$('#we').textContent='Vul eerst in waar je hem voor gebruikt.';$('#wish').focus();return}
  if(S.tok[d.yes]){S.tok[d.yes]--;S.used.unshift({k:d.yes,d:today(),...(w?{w}:{})});save();geluid('inzet');draw();voucher(S.used[0])}}
 else if(d.voucher)voucher(S.used[+d.voucher]);
 else if(d.tool==='tour'){document.body.classList.remove('info');$('#testbar').textContent='Uitleg en testknoppen';startTour()}
 else if(d.tool){close();const m=TOOL[d.tool]();newDay();save();go('vandaag');stat(m)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='wish')$('[data-yes]').click();
 if(e.key==='Escape'&&!$('#modal').hidden)close();
 if(e.key==='Tab'&&!$('#modal').hidden){const f=[...$('#modal').querySelectorAll('button,a,input')],i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}
 if(V==='kaart'&&e.target.tagName!=='TEXTAREA'&&$('#modal').hidden){if(e.key==='ArrowRight')know(true);if(e.key==='ArrowLeft')know(false)}});
$('#screen').addEventListener('input',e=>{if(e.target.id==='q'){CQ=e.target.value;grid()}});
$('#fb').addEventListener('input',e=>{S.fb[V]=e.target.value;save()});
let sx=null,dx=0;const sc=$('#screen');
sc.addEventListener('pointerdown',e=>{if(e.target.closest('#card')){sx=e.clientX;dx=0;dragged=false}});
addEventListener('pointermove',e=>{if(sx===null)return;dx=e.clientX-sx;const c=$('#card');if(!c)return;if(Math.abs(dx)>8)dragged=true;c.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;c.style.background=dx>50?'#5fae82':dx<-50?'#d95b43':''});
addEventListener('pointerup',()=>{if(sx===null)return;sx=null;const c=$('#card');if(Math.abs(dx)>90)know(dx>0);else if(c){c.style.transform='';c.style.background=''}setTimeout(()=>dragged=false,60)});
addEventListener('pointercancel',()=>{sx=null;dragged=false;const c=$('#card');if(c){c.style.transform='';c.style.background=''}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&V==='vandaag'){newDay();draw()}});
newDay();draw(true);
// staan de foto's in de map fotos (op je computer) of los naast index.html (online)? Allebei werkt
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG'||i.dataset.f)return;i.dataset.f=1;const p=i.getAttribute('src');i.src=p.startsWith('fotos/')?p.slice(6):'fotos/'+p},true);
if('serviceWorker' in navigator&&!TEST&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
try{navigator.storage?.persist?.()}catch{}

// Alle tekeningen: kleuren per groep, planten, Slay de slak en de munten
const WIT='#fffaf0';
const GP=['lilac','sky','orange','pink','mint','purple'];
// uitgeknipte motieven voor de tokens en de week
const MOT={massage:'<ellipse cx="1" cy="18" rx="29" ry="10"/><ellipse cx="-3" cy="-1" rx="21" ry="9"/><ellipse cx="3" cy="-18" rx="13" ry="8"/>',koken:'<path d="M-27-6L27-8L25 12Q22 25 10 25L-12 24Q-24 23-25 11ZM-36-3L-27-5L-26 4L-35 3ZM27-7L36-5L35 3L26 3ZM-21-12L22-15L18-21L6-21L5-27L-5-26L-6-20L-18-18Z"/>',prinses:'<path d="M-27 21L-32-16L-15-1L-1-27L14-2L32-18L27 21Z"/>',eigen:'<path d="M1-31L9-10L31-11L14 4L22 27L1 13L-20 27L-13 4L-31-9L-8-10Z"/>',blad:'<path d="M-20 24C-28-4-8-28 22-27C26 2 10 22-10 20L-17 28Z"/>'};
const mot=k=>`<svg viewBox="-40 -40 80 80" aria-hidden="true"><g fill="${WIT}">${MOT[k]}</g></svg>`;
// plantvormen voor de decors
const tak=(x,y,z,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})" fill="${c}"><path d="M-4 6C-6-40-3-86 1-122L6-121C4-80 5-40 5 6Z"/>${[[-18,1],[-46,.95],[-74,.8],[-98,.6]].map(([v,q])=>`<path transform="translate(0 ${v}) scale(${q})" d="M1 4C-14 4-38-6-42-30C-24-32-6-18 1 4ZM1-6C14-8 38-18 40-42C22-42 4-28 1-6Z"/>`).join('')}</g>`;
const DECO=`<svg class="deco" viewBox="0 0 360 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M92 128C92 76 130 38 184 40C240 42 276 82 272 134C268 186 228 220 178 216C128 214 92 180 92 128Z" fill="#e07350"/>${tak(38,214,1.12,-9,'#4b2560')}${tak(84,216,.62,14,'#fffaf0')}${tak(326,214,1.25,8,'#c3aede')}${tak(282,216,.6,-16,'#4b2560')}<path d="M6 215C60 203 130 209 200 205S305 204 354 212C338 223 270 227 190 226S42 229 6 215Z" fill="#4b2560"/></svg>`;
// het decor van Slay groeit door achter de rest van de pagina; teksten liggen op papier en blijven leesbaar
const zon=(x,y,r,c)=>`<path transform="translate(${x} ${y}) scale(${r/90})" d="M-90 4C-90-48-50-88 4-88C58-86 92-46 90 6C86 58 46 92-4 90C-54 88-90 54-90 4Z" fill="${c}"/>`;
const steel=(x,y,z,r,c,l=z<1?10:170)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${z})" d="M-4 0L5 0L7 ${l}L-6 ${l}Z" fill="${c}"/>`;
const A1='#4b2560',L1='#c3aede',T1='#e07350',W1='#2f7a57',R1='#ee9dba';
const GROEI=[
 [zon(318,250,88,T1),[338,440,1.75,-10,A1],[26,330,1.35,11,W1],[24,590,1.7,12,L1],[78,596,.8,17,A1]],
 [zon(34,330,92,T1),[24,470,1.7,10,L1],[80,478,.8,18,W1],[338,300,1.6,-11,W1],[336,500,1.5,-12,A1],[284,506,.75,-18,T1]],
 [zon(326,270,90,R1),[336,450,1.7,-11,L1],[284,458,.8,-17,A1],[24,300,1.4,11,A1],[26,500,1.6,11,W1],[82,506,.75,18,T1]],
 [zon(30,340,88,T1),[26,480,1.7,11,A1],[82,488,.8,18,W1,170],[338,330,1.6,-11,L1],[334,590,1.75,-11,W1],[280,596,.8,-18,A1]]];
const groei=(a,h=560)=>`<svg class="groei" viewBox="0 0 360 ${h}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${a.map(t=>Array.isArray(t)?steel(...t)+tak(...t):t).join('')}</svg>`;
// langere paden krijgen meer planten onder elkaar
const DECO3=(g,h)=>groei(Array.from({length:Math.ceil(h/520)},(_,k)=>GROEI[(g+k)%4].map(t=>Array.isArray(t)?[t[0],t[1]+k*520,...t.slice(2)]:`<g transform="translate(0 ${k*520})">${t}</g>`)).flat().filter(t=>!Array.isArray(t)||t[1]<h+90),h),DECO4=groei([[22,250,1.7,12,L1],[340,215,1.5,-12,W1],[334,400,1.6,-11,A1],[28,430,1.5,10,W1]]);
const DECO2=`<svg class="deco" viewBox="0 0 360 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${tak(40,196,1.2,-8,'#4b2560')}${tak(322,196,1.3,9,'#fffaf0')}${tak(284,198,.6,-14,'#e07350')}${tak(88,198,.6,16,'#c3aede')}<path d="M0 190C70 185 130 193 200 188S320 191 360 187V210H0Z" fill="#4b2560"/></svg>`;
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';

// Slay de slak
const slay=(m='blij',lv=1)=>{
 const G='#4fa877',R='#ee8fb3',U='#5f2f8e',I='#231a20',Y='#e9ab35',b=(d,w)=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const shell=`<path d="M38 128C34 80 72 42 122 44C172 46 200 82 194 134C188 180 150 200 106 196C64 192 41 168 38 128Z" fill="${R}"/><g fill="${U}"><path d="M58 88c8-9 23-5 24 6c1 12-14 18-23 11c-6-5-6-12-1-17z"/><path d="M112 54c9-5 21 0 20 11c-1 10-17 13-23 5c-4-6-2-13 3-16z"/><path d="M156 84c9-6 22 1 20 12c-2 11-19 12-24 3c-3-6-1-12 4-15z"/><path d="M50 138c8-5 19 0 18 10c-1 10-16 12-21 4c-3-5-1-11 3-14z"/><path d="M148 146c9-6 23 0 21 12c-2 11-20 13-25 3c-2-6 0-12 4-15z"/><path d="M92 166c8-5 20-1 20 9c0 10-16 13-22 5c-4-5-2-11 2-14z"/></g>${b('M113 128C114 116 131 117 131 130C130 148 101 149 98 127C96 101 132 91 147 114C152 123 151 133 147 140',7)}`;
 const foot='<path d="M10 218C24 202 58 198 96 194C146 189 192 196 197 160C199 130 202 88 236 84C274 82 284 116 278 152C272 196 262 224 214 224H26C13 224 7 222 10 218Z" fill="'+G+'"/>';
 const st=(d,x,y)=>`<path d="${d}" fill="none" stroke="${G}" stroke-width="12" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="8.500" ry="9.500" fill="${I}"/>`;
 const zz=`<g fill="${I}" font-family="Londrina Solid,sans-serif" font-weight="900"><text x="226" y="70" font-size="34">z</text><text x="250" y="46" font-size="46">z</text></g>`;
 const crown=lv>=5?`<path d="M78 50L70 14L92 30L108 6L126 28L148 12L146 48Z" fill="${Y}"/>`:'';
 if(m==='weg')return `<svg viewBox="0 0 300 230" aria-hidden="true"><path d="M20 218C40 200 150 194 214 206C226 212 222 224 208 224H30C16 224 12 222 20 218Z" fill="${G}"/>${st('M182 186C194 176 200 168 204 158',206,152)}${st('M190 196C204 192 214 186 220 176',223,170)}${shell}${crown}</svg>`;
 const up=m==='boos'?st('M222 96C212 78 200 70 186 76',181,78)+st('M252 94C264 78 278 74 290 84',292,88):m==='slaap'?st('M220 98C208 92 200 96 196 108',195,112)+st('M258 96C272 90 282 96 286 108',287,112):st('M224 98C222 76 218 60 210 46',208,40)+st('M250 96C254 76 260 62 270 50',273,44);
 const mouth={boos:'M228 142C238 138 248 138 258 142',slaap:'M232 140C240 145 248 145 255 139',token:'M220 132C228 154 256 152 264 126'}[m]||'M224 138C236 149 254 145 263 128';
 return `<svg viewBox="0 0 300 230" aria-hidden="true">${up}${foot}${shell}${m==='slaap'?b('M224 122C230 127 236 127 241 122M252 121C257 126 263 125 267 120',5)+zz:''}${b(mouth,7)}${lv===2?`<path d="M205 104C222 96 254 94 280 104L281 116C254 107 224 109 202 117Z" fill="${Y}"/>`:''}${lv===3?`<path d="M196 168C220 176 250 176 276 162L273 178C250 190 218 190 194 182Z" fill="${Y}"/><path d="M238 182L258 178L262 208L242 212Z" fill="${Y}"/>`:''}${m==='cool'||lv===4?`<path d="M202 100L286 96L283 112C280 128 256 130 250 112L242 112C239 131 212 130 208 113Z" fill="${I}"/>`:''}${crown}${m==='token'?`<g transform="translate(112 34)"><path d="M-34 2C-34-20-16-34 3-33C24-32 36-16 34 4C32 24 14 34-4 32C-22 31-34 20-34 2Z" fill="${Y}"/><g fill="${WIT}" transform="scale(.6)">${MOT.eigen}</g></g>`:''}</svg>`};

const TOK={massage:['Massage','Een massage, wanneer jij wilt','pink'],koken:['Ik kook voor jou','Een gerecht naar jouw keuze','orange'],prinses:['Prinsessenavond','Een avond lang doe ik alles wat jij vraagt','purple'],eigen:['Eigen token','Jij bepaalt waar je hem voor gebruikt','yellow']};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// stapel munten: elke munt is een bovenkant op een donkere zijkant, hooguit 7 zichtbaar
const PC={pink:['#ee9dba','#a8486f'],orange:['#e07350','#8c3420'],purple:['#7d5a9e','#4b2560'],yellow:['#e9ab35','#94610f']},JX=[0,5,-4,3,-5,2,-3];
const munt=(k,x,y,cl='')=>{const [a,b]=PC[TOK[k][2]];return `<g class="${cl}"><path d="M${x-55} ${y+1}L${x-54} ${y+14}C${x-46} ${y+30} ${x-20} ${y+37} ${x+3} ${y+36}C${x+30} ${y+36} ${x+50} ${y+27} ${x+55} ${y+13}V${y}Z" fill="${b}"/><path d="M${x-55} ${y+1}C${x-56} ${y-13} ${x-28} ${y-24} ${x+2} ${y-23}C${x+32} ${y-24} ${x+57} ${y-12} ${x+55} ${y+1}C${x+54} ${y+14} ${x+28} ${y+23} ${x-3} ${y+22}C${x-32} ${y+22} ${x-55} ${y+13} ${x-55} ${y+1}Z" fill="${a}"/><g fill="${WIT}" transform="translate(${x} ${y}) scale(.72 .4)">${MOT[k]}</g></g>`};
const coin=k=>`<svg class="c" viewBox="-46 -46 92 92" aria-hidden="true"><path d="M-44 2C-45-24-24-44 2-43C28-43 45-22 44 3C43 28 22 45-4 43C-28 42-43 24-44 2Z" fill="${PC[TOK[k][2]][0]}"/><g fill="${WIT}" transform="scale(.82)">${MOT[k]}</g></svg>`;
const pile=(k,n,drop)=>{const v=Math.min(n,7);return `<svg viewBox="0 0 140 176" aria-hidden="true"><ellipse cx="70" cy="148" rx="62" ry="25" fill="#231a20" opacity=".1"/>${v?Array.from({length:v},(_,i)=>munt(k,70+JX[i],134-i*17,drop&&i===v-1?'drop':'')).join(''):''}</svg>`};
let just=null;

// Alle geluidjes van YOLO. Ze worden live gemaakt, dus er zijn geen geluidsbestanden nodig.
// Gebruik: geluid('goed'), geluid('munt') enzovoort. Aanpassen? Verander de noten hieronder.
let audio=null,uit=null;
const N={c4:261.6,d4:293.7,e4:329.6,g4:392,a4:440,c5:523.3,d5:587.3,e5:659.3,g5:784,a5:880,c6:1046.5,d6:1174.7,e6:1318.5,g6:1568,a6:1760,c7:2093};
const maakGeluid=ctx=>{
 const uitgang=ctx.createGain();uitgang.gain.value=.55;
 const rem=ctx.createDynamicsCompressor();uitgang.connect(rem).connect(ctx.destination);
 // houten klankstaaf, zoals een marimba
 const hout=(f,t,v=.5,d=.32)=>{[[1,1,d],[3.93,.22,d*.35],[9.2,.06,d*.12]].forEach(([m,a,l])=>noot('sine',f*m,t,v*a,l))};
 // belletje met een lange staart
 const bel=(f,t,v=.3,d=.9)=>{[[1,1,d],[2.76,.35,d*.6],[5.4,.13,d*.35]].forEach(([m,a,l])=>noot('sine',f*m,t,v*a,l))};
 const noot=(type,f,t,v,d,f2)=>{const o=ctx.createOscillator(),g=ctx.createGain(),s=ctx.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);
  g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(Math.max(v,.0002),s+.006);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(uitgang);o.start(s);o.stop(s+d+.03)};
 // papierachtig geruis, voor swipen en omdraaien
 const ruis=(t,d,v,f,f2)=>{const n=Math.ceil(ctx.sampleRate*d),b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
  const s=ctx.createBufferSource(),p=ctx.createBiquadFilter(),g=ctx.createGain(),w=ctx.currentTime+t;s.buffer=b;p.type='bandpass';p.Q.value=.9;p.frequency.setValueAtTime(f,w);p.frequency.exponentialRampToValueAtTime(f2,w+d);
  g.gain.setValueAtTime(.0001,w);g.gain.exponentialRampToValueAtTime(v,w+d*.3);g.gain.exponentialRampToValueAtTime(.0001,w+d);s.connect(p).connect(g).connect(uitgang);s.start(w)};
 return{
  tik(){hout(N.g5,0,.3,.09)},
  kies(){hout(N.e5,0,.6,.13)},
  start(){[N.g4,N.c5,N.e5].forEach((f,i)=>hout(f,i*.08,.42))},
  // hoe meer goed op rij, hoe hoger het klinkt
  goed(op=1){const k=Math.pow(2,Math.min(Math.max(op,1)-1,6)*2/12);hout(N.c5*k,0,.5);hout(N.g5*k,.1,.6,.45);if(op>2)bel(N.c6*k,.2,.22,.7)},
  punt(){hout(N.g5,0,.45,.16);hout(N.c6,.06,.45,.25)},
  fout(){noot('triangle',N.e4,0,.42,.2,N.d4);noot('triangle',N.c4,.15,.42,.34,196)},
  netniet(){[N.e4,N.d4,N.c4].forEach((f,i)=>noot('triangle',f,i*.15,.36,.24));noot('triangle',196,.45,.4,.5,150)},
  klaar(){[N.c5,N.e5,N.d5,N.g5].forEach((f,i)=>hout(f,i*.12,.5,.4));[N.c5,N.e5,N.c6].forEach(f=>bel(f,.52,.22,1.1))},
  foutloos(){[N.c5,N.d5,N.e5,N.g5,N.a5].forEach((f,i)=>hout(f,i*.08,.5,.35));[N.c5,N.g5,N.e6].forEach(f=>bel(f,.44,.24,1.4));[N.g6,N.c7,N.a6,N.c7].forEach((f,i)=>bel(f,.62+i*.09,.09,.5))},
  level(){[N.g4,N.c5,N.g5].forEach((f,i)=>{hout(f,i*.13,.5,.4);bel(f*2,i*.13,.12,.5)});[N.c5,N.e5,N.g5,N.c6].forEach(f=>bel(f,.42,.2,1.6))},
  record(){[N.c5,N.c5,N.g5,N.e5,N.c6].forEach((f,i)=>hout(f,[0,.09,.18,.3,.42][i],.5,.35));bel(N.e6,.5,.25,1.2)},
  munt(){bel(N.a5*1.5,0,.3,.5);bel(N.a5*2.02,.07,.34,1);[.34,.45,.52].forEach((t,i)=>bel(N.a5*1.7,t,.13-i*.035,.2))},
  inzet(){ruis(0,.22,.3,900,3200);[N.c5,N.g5,N.c6].forEach((f,i)=>bel(f,.16+i*.09,.26,.9))},
  ja(){ruis(0,.16,.22,1200,3600);hout(N.a5,.07,.42,.22)},
  nee(){ruis(0,.18,.22,1800,500);hout(N.d4,.06,.38,.2)},
  draai(){ruis(0,.14,.8,1500,2600)},
  klok(){hout(N.a5,0,.7,.07)},
  slot(){noot('square',150,0,.22,.06);noot('square',120,.09,.22,.07)},
  // Slay klinkt een beetje als een druppel, bij elke tik hoger
  slay(n=1){noot('sine',300+n*70,0,1.2,.16,620+n*110)},
  verstop(){noot('sine',760,0,1.1,.34,150);ruis(.2,.14,.14,500,250)}
 }};
function geluid(naam,...a){
 if(typeof S!=='undefined'&&!S.snd)return;
 try{if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();uit=maakGeluid(audio)}
  if(audio.state!=='running')audio.resume();uit[naam](...a)}catch(e){}
}

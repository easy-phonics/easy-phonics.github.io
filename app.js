"use strict";
/* Easy Phonics, version 7. Works offline from a folder or inside an Android WebView. */
(function(){
const app=document.getElementById("app"),P=window.PICS;
const $=(s,r=app)=>r.querySelector(s),$$=(s,r=app)=>[...r.querySelectorAll(s)];

/* ---------- Letters: [width, shape, strokes in writing order] ---------- */
const stem="M12 40V80",hump="M12 60Q12 40 30 40Q46 40 46 58V80",bowl="M12 52A20 20 0 1 1 12 68";
const G={
s:[56,["M44 48Q40 40 28 40Q12 40 12 50Q12 58 28 60Q46 62 46 71Q46 80 28 80Q15 80 10 72"]],
a:[60,["M47 54A20 20 0 1 0 48 62","M48 40V80"],"M48 60a20 20 0 1 1-40 0a20 20 0 1 1 40 0M48 40V80"],
t:[48,["M24 18V66Q24 80 38 79","M10 40H38"]],
i:[24,[stem,"M12 22v.1"]],
p:[60,["M12 40V108",bowl],"M12 40V108M52 60a20 20 0 1 1-40 0a20 20 0 1 1 40 0"],
n:[58,[stem,hump]],
c:[54,["M44 46A20 20 0 1 0 44 74"]],
h:[58,["M12 12V80",hump]],
b:[60,["M12 12V80",bowl],"M12 12V80M52 60a20 20 0 1 1-40 0a20 20 0 1 1 40 0"],
r:[44,[stem,"M12 60Q13 40 34 41"]],
m:[78,[stem,"M12 58Q12 40 26 40Q39 40 39 56V80","M39 58Q39 40 53 40Q66 40 66 56V80"]],
d:[60,["M47 54A20 20 0 1 0 48 62","M48 12V80"],"M48 60a20 20 0 1 1-40 0a20 20 0 1 1 40 0M48 12V80"],
e:[58,["M9 60H49Q48 40 29 40Q9 40 9 60Q9 80 30 80Q42 80 47 72"]],f:[44,["M38 16Q22 8 22 28V80","M8 42H36"]],
g:[60,["M47 54A20 20 0 1 0 48 62","M48 40V90Q48 108 29 108Q18 108 12 101"],"M48 60a20 20 0 1 1-40 0a20 20 0 1 1 40 0M48 40V90Q48 108 29 108Q18 108 12 101"],
j:[32,["M22 40V92Q22 108 6 106","M22 22v.1"]],k:[52,["M12 12V80","M42 40L13 62L44 80"]],l:[24,["M12 12V80"]],
o:[56,["M38 43A20 20 0 1 0 40 44"],"M48 60a20 20 0 1 1-40 0a20 20 0 1 1 40 0"],q:[60,["M47 54A20 20 0 1 0 48 62","M48 40V108"],"M48 60a20 20 0 1 1-40 0a20 20 0 1 1 40 0M48 40V108"],
u:[58,["M12 40V62Q12 80 28 80Q46 80 46 60V40","M46 40V80"]],v:[52,["M8 40L26 80L44 40"]],w:[74,["M8 40L22 80L37 44L52 80L66 40"]],
x:[52,["M9 40L43 80","M43 40L9 80"]],y:[54,["M8 40L27 78","M46 40L20 108"]],z:[52,["M9 40H43L9 80H43"]],
A:[58,["M29 14L7 80","M29 14L51 80","M15 57H43"]],B:[56,["M12 14V80","M12 14H28A16 16 0 0 1 28 46H12H30A17 17 0 0 1 30 80H12"]],
C:[62,["M53 26Q46 14 32 14Q9 14 9 47Q9 80 32 80Q46 80 53 68"]],D:[60,["M12 14V80","M12 14H22Q50 14 50 47Q50 80 22 80H12"]],
E:[50,["M12 14V80","M12 14H42","M12 46H38","M12 80H42"]],F:[48,["M12 14V80","M12 14H42","M12 46H36"]],
G:[64,["M53 26Q46 14 32 14Q9 14 9 47Q9 80 32 80Q53 80 53 54H36"]],H:[60,["M12 14V80","M48 14V80","M12 47H48"]],
I:[40,["M20 14V80","M8 14H32","M8 80H32"]],J:[46,["M34 14V62Q34 80 20 80Q9 80 8 68"]],K:[56,["M12 14V80","M46 14L13 50L48 80"]],
L:[48,["M12 14V80H42"]],M:[72,["M12 14V80","M12 14L36 56L60 14V80"]],N:[60,["M12 14V80","M12 14L48 80V14"]],
O:[66,["M33 14Q9 14 9 47Q9 80 33 80Q57 80 57 47Q57 14 35 14"]],P:[56,["M12 14V80","M12 14H28A18 18 0 0 1 28 50H12"]],
Q:[68,["M33 14Q9 14 9 47Q9 80 33 80Q57 80 57 47Q57 14 35 14","M40 62L60 84"]],R:[56,["M12 14V80","M12 14H28A17 17 0 0 1 28 48H12","M26 48L48 80"]],
S:[56,["M46 26Q42 14 28 14Q10 14 10 30Q10 44 28 47Q48 50 48 64Q48 80 28 80Q12 80 8 68"]],T:[56,["M28 14V80","M6 14H50"]],
U:[60,["M12 14V58Q12 80 30 80Q48 80 48 58V14"]],V:[58,["M7 14L29 80L51 14"]],W:[84,["M7 14L24 80L42 24L60 80L77 14"]],
X:[56,["M9 14L47 80","M47 14L9 80"]],Y:[56,["M8 14L28 46","M48 14L28 46V80"]],Z:[54,["M9 14H45L9 80H45"]],
".":[18,["M9 80v.1"]],",":[18,["M10 78l-3 12"]],"!":[22,["M11 14V58M11 80v.1"]]};
G["_"]=[30,["M6 84H24"]];G["'"]=[20,["M11 12L8 26"]];G["?"]=[48,["M8 30Q9 14 24 14Q40 14 40 28Q40 40 24 46V58","M24 80v.1"]];G[" "]=[22,[]];
/* spellings with more than one letter are joined into one shape */
const moveBy=(d,dx)=>d.replace(/([A-Za-z])([^A-Za-z]*)/g,(m,k,a)=>{const n=(a.match(/-?\d*\.?\d+/g)||[]).map(Number);
  return"MLTQC".includes(k)?k+n.map((v,i)=>i%2?v:v+dx).join(" "):k=="H"?k+n.map(v=>v+dx).join(" "):k=="A"?k+n.map((v,i)=>i%7==5?v+dx:v).join(" "):m});
function glyph(c){if(!G[c]){let x=0,st=[],sh="";for(const k of c){const[w,q,h]=G[k];st.push(...q.map(d=>moveBy(d,x)));sh+=moveBy(h||q.join(""),x);x+=w-3}G[c]=[x+3,st,sh]}return G[c]}
const shape=c=>glyph(c)[2]||glyph(c)[1].join("");
const L=c=>`<svg class="g${/^[aeiou]/i.test(c)?" v":""}" data-l="${c}" viewBox="0 0 ${glyph(c)[0]} 120" aria-hidden="true"><path d="${shape(c)}"/></svg>`;
/* a letter that has come alive: the same shape with eyes */
const EYES={s:[28,40],a:[28,41],t:[24,32],i:[12,50],p:[30,42],n:[30,41],c:[28,41],h:[30,42],b:[32,42],r:[20,46],m:[39,44],A:[29,34],I:[20,28],N:[30,40],P:[30,16],S:[28,16],T:[28,16]};
const eyes=t=>{const c=t[0],[x,y]=EYES[c]||[G[c][0]/2,/[A-Z]/.test(c)?18:42];return[-7,7].map(d=>`<circle class="eye" cx="${x+d}" cy="${y}" r="6.5" fill="#fff" stroke="#1f2a5a" stroke-width="1.5"/><circle class="eye" cx="${x+d*.85}" cy="${y+1}" r="3" fill="#1f2a5a" stroke="none"/>`).join("")};
const LL=c=>L(c).replace("</svg>",eyes(c)+"</svg>");
const W=w=>[...w].map(L).join("");
const pic=(k,c="")=>`<svg class="p ${c}" data-p="${k}" viewBox="0 0 100 100" aria-hidden="true">${P[k]}</svg>`;
const icon=(d,w=36)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="#1f2a5a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const I={back:icon("M15 4L7 12L15 20"),next:icon("M4 12H20M13 5L20 12L13 19",44),ear:icon("M4 9v6h4l6 5V4L8 9zM18 8q3 4 0 8",54),home:icon("M3 12L12 4L21 12M6 10V20H18V10",40),pencil:icon("M4 20l1-5L16 4l4 4L9 19zM14 6l4 4",38),slide:icon("M6 12H18M13 7L18 12L13 17",32)};

/* ---------- What is taught ---------- */
const FIRST=["s","a","t","i","p","n"],{LANDS,SAYS,HEARD,ALIKE}=window.PHONICS;
/* every stop after the first land: the letters shown, the words, and the sound they say */
const STOP={},WORD={},ISLANDS=[{n:"Sunny Hill",sky:"#cdebf7",hill:"#9bd66f",stops:[]}];
const text=u=>{const t=u.map(x=>x.g),k=t.find(g=>g[1]=="_");return t.map(g=>g[1]=="_"?g[0]:g).join("")+(k?k[2]:"")};
LANDS.forEach((l,i)=>{const at=i+1;ISLANDS.push({n:l.n,sky:l.sky,hill:l.hill,more:l.more,say:l.say,stops:[...l.stops.map(([id,show,ws,says])=>{
  const words=ws.split(" ").map(w=>{const u=w.split("-").map(x=>{const[g,s]=x.split(":");return{g,s:s||SAYS[g]||g}}),t=text(u);WORD[t]=WORD[t]||u;return t});
  STOP[id]={id,show,g:show.split(" ")[0],words,says:says||id,more:!!says,land:at};return id}),"g"+(at+1),"r"+(at+1)]})});
const units=w=>WORD[w]||[...w].map(g=>({g,s:g}));
const NEWS=Object.values(STOP).filter(x=>!x.more).map(x=>x.id),SOUNDS=[...FIRST,...NEWS];
const show=id=>STOP[id]?STOP[id].g:id,saysOf=id=>STOP[id]?STOP[id].says:id;
const STARTS={s:["sun","sock","spoon"],a:["apple","ant","arrow"],t:["tent","tap","tin"],i:["igloo","ink"],p:["pan","pin","pig"],n:["nest","nut","nap"]};
const MORE={s:["seal","sandwich"],a:["alligator","astronaut"],t:["tiger","table"],i:["insect","iguana","inchworm"],p:["penguin","parrot"],n:["net","nose"]};
/* pictures for each sound: names that start with it, or, when there are too few, names that have it inside */
const NOTGOOD={c:"queen quilt square box fox axe ink insect",w:"queen quilt square penguin inchworm sandwich",s:"box fox axe",ng:"ink penguin",ar:"bath vase iguana",or:"astronaut",y:"unicorn cube",oo2:"unicorn cube",e:"envelope",ee:"cherry",i:"envelope",th:"",n:""},VAGUE="nap sat sit ink insect inchworm astronaut sandwich alligator iguana quilt wing hook envelope oil beard".split(" ");
const alike=(a,b)=>ALIKE.some(p=>p.includes(a)&&p.includes(b)),apart=l=>l.reduce((o,w)=>o.some(x=>alike(x,w))?o:[...o,w],[]);
const HUNT={};
function hunt(c){if(HUNT[c])return HUNT[c];if(STARTS[c])return HUNT[c]=[...STARTS[c],...MORE[c]].slice(0,5);
  const no=(NOTGOOD[c]||"").split(" "),all=Object.keys(HEARD).filter(w=>P[w]&&HEARD[w].includes(c)&&!no.includes(w)&&!["nap","sat","sit"].includes(w)).reverse(),a=all.filter(w=>HEARD[w][0]==c),l=apart(a.length>=3?a:[...a,...all.filter(w=>!a.includes(w))]);return HUNT[c]=l.slice(0,5)}
const starts=c=>hunt(c).every(w=>HEARD[w][0]==c);
/* pictures that do not have the sound anywhere in their name */
const without=(c,n,near=[])=>{const o=[];for(const w of mix(Object.keys(HEARD).filter(w=>P[w]&&!VAGUE.includes(w)&&!HEARD[w].includes(c)&&(!STOPS||isKnownPic(w))))){if(o.length==n)break;if(![...near,...o].some(x=>alike(x,w)))o.push(w)}return o};
/* early on, use only the first pictures; later, every picture */
const isKnownPic=w=>FIRSTPICS.includes(w)||save.open||save.done.includes("story");
const SKY=["sun","arrow","astronaut","parrot","nest"];
const READ=["sat","sit","pin","pan","tap","nap","tin"],AT=["cat","hat","bat","rat","mat"];
const STORY=[["A","cat","sat."],["A","rat","sat."],["A","cat,","a","rat,"],["a","mat."],["Nap,","cat,","nap!"]];
const CAPS=["A","I","N","P","S","T"],FIRSTGARDEN=["at","it","in","sat","pin","pit","pat","tin","sit"];
ISLANDS[0].stops=[...FIRST,"games","read","garden","at","caps","story"];const STOPS=ISLANDS.flatMap(l=>l.stops),landOf=id=>ISLANDS.findIndex(l=>l.stops.includes(id));
const FIRSTPICS=[...Object.values(STARTS).flat(),...Object.values(MORE).flat(),...AT];
const NAMES={games:"games",read:"I can read",garden:"word garden",at:"at words",caps:"big letters",story:"story"};
ISLANDS.forEach((l,i)=>{if(i){NAMES["g"+(i+1)]="games";NAMES["r"+(i+1)]="I can read"}});

/* ---------- Saved on this device only ---------- */
const KEY="easy-phonics-1";
const fresh=()=>({done:[],log:{},open:false,found:{},garden:[],name:"",sound:true,fx:true,known:{},check:0,fams:{},miss:{},pairs:{},today:"",treasure:[],paths:{},talks:{}});
let save=fresh();
try{save=Object.assign(save,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
/* the last 10 answers for each sound: 1 right first time, 0 needed another try */
let slipped=false;
function mark(c,right){
  if(right&&slipped){slipped=false;return}
  if(!right){if(slipped)return;slipped=true}
  save.log[c]=[...(save.log[c]||[]),right?1:0].slice(-10);store();
}

/* ---------- Sound ---------- */
const player=new Audio();let queue=[],ticket=0,after=null;
const recorded={};
/* each instruction has more than one wording, used in turn */
const TURNS={"p-done":6,"p-read":3,"pip-hello":3},turn={};
"i-path i-hear i-trace i-which i-has i-read i-letters i-join i-find i-build i-story i-match i-miss i-play i-match2 i-snap i-maze i-ljig i-pop i-jig i-pick i-trail i-scene i-scene2 i-caps i-hugs i-garden i-feed i-twin i-colour i-name i-book i-same pip-hop pip-did pip-yum".split(" ").forEach(k=>TURNS[k]=2);
const say1=k=>{if(!TURNS[k])return k;turn[k]=turn[k]==null?Math.random()*TURNS[k]|0:(turn[k]+1)%TURNS[k];return k+"-"+(turn[k]+1)};
const clipOf=k=>`audio/${say1(k)}.mp3`;
function play(...list){ list=list.filter(Boolean);if(!save.sound){hush();list.filter(k=>k.startsWith("w-")).slice(-1).forEach(moveFor);return} // "w-cat" is a clip; "@s" is a recorded letter sound
  queue=list.map(k=>k[0]=="@"?[recorded[saysOf(k.slice(1))],k]:[clipOf(k),k]).filter(x=>x[0]);step(++ticket);
}
const always=(...l)=>{const k=save.sound;save.sound=true;play(...l);save.sound=k}; // for the parent page
function step(t){
  if(t!=ticket)return;const n=queue.shift();if(!n){player.pause();const f=after;after=null;if(f)f();return}const src=n[0];moveFor(n[1]);
  player.onended=player.onerror=()=>step(t);
  player.src=src;const p=player.play();if(p)p.catch(()=>{});
}
const hush=()=>{queue=[];ticket++;player.pause()};
const playThen=(f,...l)=>{after=null;play(...l);after=f}; // f runs when the last clip has ended
/* Small sound effects, made here. They stay quiet, and quieter still while a voice is speaking. */
let actx=null;
function note(from,to,at,len,type,vol){
  const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+at;o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+len+.02);
}
const FX={tap:[[520,620,0,.07,"sine"]],hop:[[260,520,0,.13,"sine"]],snap:[[700,950,0,.06,"triangle"],[950,1200,.06,.08,"triangle"]],soft:[[240,190,0,.16,"sine"]],munch:[[220,120,0,.07,"triangle"],[240,130,.12,.07,"triangle"],[200,110,.24,.09,"triangle"]],
  star:[[523,523,0,.14,"sine"],[659,659,.1,.14,"sine"],[784,784,.2,.14,"sine"],[1047,1047,.3,.3,"sine"]],grow:[[300,900,0,.45,"sine"]],paint:[[330,360,0,.05,"sine"]]};
function fx(k){
  if(!save.sound||!save.fx)return;
  try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state=="suspended")actx.resume();
    const v=(!player.paused&&!player.ended)?.012:.07;FX[k].forEach(n=>note(...n,v))}catch(e){}
}
/* Letter sounds are real recordings only. They are in the sounds folder. */
function findRecordings(){
  const have="a ai air ar b c ch d e ear ee er f g h i ie j l m n ng o oa oi oo oo2 or ou p qu r s sh t th th2 u ue v w x y z".split(" "); // website: the letter sounds that are in the sounds folder
  for(const c of SOUNDS)if(have.includes(c))recorded[c]="sounds/"+c+".wav";
}

/* ---------- Layout: 360-wide design, scaled to any portrait screen ---------- */
let scale=1,redraw=null;
function fit(){
  // some TVs cut off the edges of the picture, so on a TV the buttons stay inside a margin
  const talk=app.classList.contains("talk"),mx=TV&&!talk?Math.round(innerWidth*.0375):0,my=TV&&!talk?Math.round(innerHeight*.039):0,w=innerWidth-2*mx,h=innerHeight-2*my,c=document.documentElement.classList,has=x=>app.classList.contains(x),page=has("page"),roomy=page||has("full")||has("gal"),land=roomy&&w>h,side=!roomy&&!talk&&w>h*1.05;
  // page: home, path, lists. full and gal: colouring. Everything else is a lesson: one column when upright, side bars when the screen lies on its side.
  // talk: the cartoon fills the whole screen and has its own layout.
  scale=talk?Math.max(1,Math.min(w/1280,h/720)):page?land?Math.min(w/620,h/400,1.7):Math.min(w/360,h/620,1.7):roomy?land?Math.min(w/640,h/360,1.3):Math.min(w/360,h/560,1.3):side?Math.min(w/680,h/478):Math.min(w/360,h/690);
  c.toggle("land",land);app.classList.toggle("side",side);
  const aw=roomy||talk||has("town")?w/scale:Math.min(w/scale,side?860:480);
  app.style.width=aw+"px";app.style.height=h/scale+"px";app.style.left=mx+(w-aw*scale)/2+"px";app.style.top=my+"px";app.style.setProperty("--ex",(mx+(w-aw*scale)/2)/scale+"px");app.style.setProperty("--ey",my/scale+"px");app.style.transform=`scale(${scale})`;
}
function dress(c){app.className=c;fit()}
addEventListener("resize",()=>{fit();if(redraw)redraw()});

/* ---------- Helpers ---------- */
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>mix(a).slice(0,n);
function anim(e,c,ms=520){e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c);setTimeout(()=>e.classList.remove(c),ms)}
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const local=(x,y)=>{const a=app.getBoundingClientRect();return[(x-a.left)/scale,(y-a.top)/scale]};
/* Pictures act out their word, and letters bounce, while the voice says them. */
const T=(...k)=>k.map(t=>({transform:t})),STUNTS={
 stretch:[T("none","scale(1.12,.86)","scale(.9,1.16)","scale(1.04,.97)","none"),900],tip:[T("none","translateY(-14%) rotate(-22deg)","translateY(-14%) rotate(-16deg)","none"),900],drip:[T("none","translateY(5%)","none","translateY(5%)","none"),700],
 drive:[T("none","translateX(-10%) rotate(-3deg)","translateX(16%) rotate(2deg)","translateX(4%)","none"),1000],bounce:[T("none","translateY(-26%) scale(.96,1.06)","none","scale(1.1,.88)","translateY(-10%)","none"),950],fly:[T("none","translate(-8%,8%) rotate(4deg)","translate(12%,-20%) rotate(-10deg)","translate(4%,-8%)","none"),1100],
 ring:[T("none","rotate(-18deg)","rotate(16deg)","rotate(-11deg)","rotate(6deg)","none"),900],swim:[T("none","translateX(-9%) rotate(5deg)","translateX(9%) rotate(-5deg)","translateX(-4%) rotate(3deg)","none"),1100],spin:[T("none","rotate(200deg) scale(1.08)","rotate(360deg)"),900],
 shake:[T("none","translateX(-5%) rotate(-4deg)","translateX(5%) rotate(4deg)","translateX(-4%) rotate(-3deg)","translateX(3%)","none"),600],hop:[T("none","scale(1.08,.88)","translateY(-24%) scale(.95,1.08)","none","scale(1.06,.93)","none"),800],glow:[T("none","scale(1.16)","scale(1.02)","scale(1.12)","none"),900],sway:[T("none","rotate(-9deg)","rotate(8deg)","rotate(-4deg)","none"),1000]};
const DOES={};Object.entries({stretch:"cat snake worm inchworm",tip:"hat jug cup mug pan spoon tin wig",drip:"tap ink oil rain cherry",drive:"car bus van train bike boat ship",bounce:"ball apple nut orange egg cheese",fly:"jet bird bee fly parrot bat owl kite astronaut",ring:"bell drum key",swim:"fish shark whale seal bath octopus",spin:"yoyo coin fan ring cube",shake:"rat mouse crab insect ant spider zip",hop:"frog hen rabbit duck sheep goat horse zebra unicorn dog pig penguin foot feet boot shoe sock king queen boy girl",glow:"sun star moon igloo shell heart",sway:"tree leaf corn nest umbrella web vase cloud nap"}).forEach(([k,v])=>v.split(" ").forEach(w=>DOES[w]=k));
function stunt(e,k){if(calm()||!e.animate)return;const[f,d]=STUNTS[k];e.style.transformOrigin="50% 90%";e.animate(f,{duration:d,easing:"cubic-bezier(.4,.1,.3,1)"})}
function moveFor(k){
  if(k.startsWith("w-")){const w=k.slice(2);$$('[data-p="'+w+'"]').forEach(e=>{if(!e.closest(".still"))stunt(e,DOES[w]||"hop")})}
  else if(k[0]=="@"){const t=show(k.slice(1));$$('.main [data-l="'+t+'"]').forEach(e=>{if(!e.closest(".still,.word,.g2"))stunt(e,"hop")})}
}
/* stars fly out from something the child got right */
function burst(el,n=6){
  if(calm())return;const r=el.getBoundingClientRect(),[x,y]=local(r.left+r.width/2,r.top+r.height/2);
  for(let i=0;i<n;i++){const d=document.createElement("div"),a=i/n*6.28+.4;d.className="fly";d.innerHTML=pic("star");d.style.left=x+"px";d.style.top=y+"px";app.append(d);
    const go=d.animate([{transform:"translate(-50%,-50%) scale(.3)",opacity:1},{transform:`translate(${Math.cos(a)*85-15}px,${Math.sin(a)*85-15}px) scale(1) rotate(160deg)`,opacity:0}],{duration:750,easing:"ease-out"});go.onfinish=()=>d.remove()}
}
/* everything reacts: a soft ring wherever the child touches */
document.addEventListener("pointerdown",e=>{
  if(!e.isPrimary)return;if(e.target.closest&&e.target.closest("button"))fx("tap");if(calm())return;
  const[x,y]=local(e.clientX,e.clientY),d=document.createElement("div");d.className="ring";d.style.left=x+"px";d.style.top=y+"px";app.append(d);
  d.animate([{transform:"translate(-50%,-50%) scale(.3)",opacity:.7},{transform:"translate(-50%,-50%) scale(1.3)",opacity:0}],{duration:380}).onfinish=()=>d.remove();
});
let help=[];
function ask(first,line,...rest){help=[line,...rest];play(...(first?[line]:[]),...rest)}
function pose(k){const p=$(".pip");if(p)p.innerHTML=pic("pip-"+k)}
/* Pip has more than one way to be happy */
const DANCES=["hopper","twirl","clap","wobble"];let dance=0;
const cheerPip=p=>{if(p)anim(p,DANCES[dance=(dance+1+(Math.random()*2|0))%4],1000)};
/* Pip blinks and looks where the finger is */
for(const k of ["sit","show"])P["pip-"+k]=P["pip-"+k].replace(/<circle cx="(32|68)" cy="21" r="5" fill="#1f2a5a"\/>/g,'<circle class="pupil" cx="$1" cy="21" r="5" fill="#1f2a5a"/>')+'<g class="lids" fill="#4fb457"><circle cx="30" cy="20" r="10"/><circle cx="70" cy="20" r="10"/></g>';
let looked=0;function look(e){if(e.timeStamp-looked<60)return;looked=e.timeStamp;const p=$(".pip,.pathpip");if(!p)return;const r=p.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height*.2,d=Math.hypot(x,y)||1;p.style.setProperty("--lx",(x/d*3.4).toFixed(1)+"px");p.style.setProperty("--ly",(y/d*3.4).toFixed(1)+"px")}
document.addEventListener("pointermove",look);document.addEventListener("pointerdown",look);
/* Follow a line with a finger. inks: hidden paths that fill in as the finger moves. */
function tracer(svg,inks,o){
  let k=0,pos=0,pts=[],held=false;
  function begin(){
    const p=inks[k],len=p.getTotalLength(),n=Math.max(1,Math.round(len/o.step));pts=[];
    for(let i=0;i<=n;i++){const q=p.getPointAtLength(len*i/n);pts.push([q.x,q.y])}
    pos=0;p.style.strokeDasharray=len+" 9999";p.style.strokeDashoffset=len;o.at(pts[0],0,k);
  }
  function to(i){
    pos=i;const p=inks[k],len=p.getTotalLength();p.setAttribute("visibility","visible");p.style.strokeDashoffset=len*(1-pos/(pts.length-1));o.at(pts[pos],pos,k);
    if(pos>=pts.length-3){p.style.strokeDashoffset=0;if(++k<inks.length){fx("snap");begin()}else{held=false;o.done()}}
  }
  function near(e){
    if(!held||k>=inks.length)return;const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let best=-1,bd=o.tol;for(let i=pos;i<Math.min(pts.length,pos+16);i++){const d=Math.hypot(pts[i][0]-q.x,pts[i][1]-q.y);if(d<bd){bd=d;best=i}}
    if(best>=0)to(best);
  }
  svg.onpointerdown=e=>{held=true;svg.setPointerCapture(e.pointerId);near(e)};
  svg.onpointermove=e=>{const l=e.getCoalescedEvents?e.getCoalescedEvents():[];(l.length?l:[e]).forEach(near)};
  svg.onpointerup=svg.onpointercancel=()=>held=false;
  svg.onkeydown=e=>{if((e.key=="ArrowRight"||TV&&(e.key=="Enter"||e.key=="ArrowDown"))&&k<inks.length){e.preventDefault();to(Math.min(pts.length-1,pos+6))}};
  begin();
}
const inside=(e,el,pad=10)=>{const r=el.getBoundingClientRect();return e.clientX>r.left-pad&&e.clientX<r.right+pad&&e.clientY>r.top-pad&&e.clientY<r.bottom+pad};
/* The browser's own click follows and is ignored, counted from when the new screen is ready, because a slow phone can take a while. */
/* Browsers can drop a tap that comes right after a drag, so taps are taken from the pointer itself. */
let down=null,tapped=0;
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest("button");down=b&&e.isPrimary?[b,e.clientX,e.clientY]:null},true);
document.addEventListener("pointercancel",()=>down=null,true);
document.addEventListener("pointerup",e=>{
  if(!down||!e.isPrimary)return;const[b,x,y]=down;down=null;
  if(Math.hypot(e.clientX-x,e.clientY-y)<=20&&b.isConnected){tapped=Date.now();b.click();tapped=Date.now()}
});
document.addEventListener("click",e=>{if(e.isTrusted&&Date.now()-tapped<700){e.stopImmediatePropagation();e.preventDefault()}},true);
/* tap or drag: drop(event) after a drag, tap() after a tap or key press */
function draggable(b,tap,drop,lift){
  let from=null,moved=false;
  b.onpointerdown=e=>{from=[e.clientX,e.clientY];moved=false;b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{if(!from)return;const x=e.clientX-from[0],y=e.clientY-from[1];if(Math.hypot(x,y)>12&&!moved){moved=true;if(lift)lift()}if(moved){b.classList.add("drag");b.style.transform=`translate(${x/scale}px,${y/scale}px)`}};
  const end=()=>{from=null;$$(".open").forEach(x=>x.classList.contains("bin")&&x.classList.remove("open"));b.classList.remove("drag");b.style.transform=""};
  b.onpointercancel=end;
  b.onpointerup=e=>{if(!from)return;end();if(moved){drop(e);setTimeout(()=>moved=false,0)}};
  b.onclick=()=>{if(!moved)tap()};
}

/* ---------- Lesson runner ---------- */
let goBack=null;
function run(screens,opt){ // opt: exit, finish, book
  let n=0;
  function show(){
    slipped=false;redraw=null;goBack=opt.exit;
    const s=screens[n];dress(s.cls||(s.full?"full":""));
    app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><div class="bar" role="img" aria-label="Screen ${n+1} of ${screens.length}"><i style="width:${n/screens.length*100}%"></i></div>${opt.book?`<button class="round book" aria-label="Workbook">${I.pencil}</button>`:""}</div><h1>${s.title}</h1><div class="main"></div><div class="foot"><button class="pip" aria-label="Pip, say it again">${pic("pip-show")}</button><button class="go" hidden aria-label="Next">${I.next}</button></div>`;
    help=[];$(".pip").onclick=()=>{const p=$(".pip");pose("hop");anim(p,"hopper");fx("hop");setTimeout(()=>pose("show"),500);if(help.length)play(...help)};
    $(".back").onclick=opt.exit;
    if(opt.book)$(".book").onclick=()=>run(workbook(opt.book),{exit:show,finish:()=>endScreen(show,false,"p-done")});
    const go=$(".go");
    go.onclick=()=>{if(++n<screens.length)show();else opt.finish()};
    const first=n==0||screens[n-1].title!=s.title;
    s.draw($(".main"),()=>{if(go.hidden){go.hidden=false;anim(go,"pop");pose("cheer");cheerPip($(".pip"));fx("star")}},first,go);
  }
  show();
}
function endScreen(next,book,clip,title){
  goBack=next;redraw=null;dress("");
  app.innerHTML=`<div class="main">${pic("star","big pop")}<button class="cheer" aria-label="Pip">${pic("pip-cheer")}</button><h1>${title||"Well done!"}</h1></div><div class="foot">${book?`<button class="go wb" aria-label="Workbook">${I.pencil}</button>`:""}<button class="go hm" aria-label="Carry on">${I.next}</button></div>`;
  $(".hm").onclick=next;
  if(book)$(".wb").onclick=()=>run(workbook(book),{exit:next,finish:()=>endScreen(next,false,"p-done")});
  cheerPip($(".cheer"));$(".cheer").onclick=()=>{cheerPip($(".cheer"));burst($(".cheer"));fx("hop")};
  fx("star");setTimeout(()=>{const b=$(".big");if(b)burst(b,9)},250);play(clip);
}

/* ---------- Screens ---------- */
const flower=k=>`<path d="M50 96V52" stroke="#3c9a44" stroke-width="7" stroke-linecap="round"/><path d="M50 84Q30 84 26 68Q46 66 50 84ZM50 78Q70 78 74 62Q54 60 50 78Z" fill="#4fb457"/>${[0,72,144,216,288].map(a=>`<circle cx="50" cy="18" r="13" fill="${k}" transform="rotate(${a} 50 34)"/>`).join("")}<circle cx="50" cy="34" r="11" fill="#ffc93c"/>`;
const hearLetter=c=>({title:"Hear it",draw(m,done,first){
  const ex=saysOf(c)==c?hunt(c)[0]:STOP[c].words.find(w=>P[w]),w=ex||STOP[c].words[0],t=STOP[c]?STOP[c].show:c;
  m.innerHTML=`<button class="white bigl" aria-label="Letters ${t}">${L(t)}</button><button class="white small${ex?"":" wide"}" aria-label="${w}">${ex?pic(ex):`<span class="word k${w.length>4?5:w.length>3?4:3}">${W(w)}</span>`}</button>`;
  const[b,x]=$$("button",m);
  b.onclick=()=>{b.innerHTML=LL(t);b.classList.add("on");anim(b,"hopper");burst(b);play("@"+c,"w-"+w);done()};
  x.onclick=()=>{anim(x,"pop");play("w-"+w)};
  ask(first,"i-hear");
}});
/* a new spelling for a sound the child already knows */
const same=c=>({title:"Same sound",draw(m,done,first){
  const s=STOP[c].says;m.innerHTML=`<div class="row twins"><button class="white bigl" aria-label="Letters ${show(s)}">${L(show(s))}</button><b>=</b><button class="white bigl" aria-label="Letters ${show(c)}">${L(show(c))}</button></div>`;
  const b=$$("button",m),hit=new Set();b.forEach((x,i)=>x.onclick=()=>{x.classList.add("on");anim(x,"hopper");play("@"+(i?c:s));hit.add(i);if(hit.size==2){burst(b[1]);done()}});ask(first,"i-same");
}});
const move=c=>({title:"Move it",draw(m,done){
  m.innerHTML=`<button class="white act" aria-label="Hear the action again">${pic("act-"+c)}</button><button class="white small living" aria-label="Letter ${c}">${L(c)}</button>`;
  const[a,l]=$$("button",m);a.onclick=()=>{anim(a,"pop");play("m-"+c,"@"+c)};l.onclick=()=>{anim(l,"hopper");play("@"+c)};
  ask(true,"m-"+c,"@"+c);done();
}});
/* Pip hops along a trail to warm up the hand */
const TRAILS={s:"M34 210Q66 90 98 210T162 210T226 210T290 210",a:"M34 290Q66 60 98 290Q130 60 162 290Q194 60 226 290Q258 60 290 290",t:"M34 300L85 110L136 300L187 110L238 300L289 120",
 i:"M36 330V260H96V200H156V140H216V80H292",p:"M30 250C130 250 160 90 105 90S70 250 175 250S290 90 235 90S200 250 298 250",n:"M36 320V180A34 34 0 0 1 104 180V260A34 34 0 0 0 172 260V180A34 34 0 0 1 240 180V260A27 27 0 0 0 294 260V120"};
const trail=c=>({title:"Follow the trail",draw(m,done,first){
  const d=TRAILS[c]||Object.values(TRAILS)[STOPS.indexOf(c)%6];
  m.innerHTML=`<svg class="trail" tabindex="0" role="img" aria-label="Help Pip along the trail" viewBox="0 0 328 400"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#fff" stroke-width="46"/><path d="${d}" stroke="#5f9bb5" stroke-width="5" stroke-dasharray=".1 15"/><path class="ink" d="${d}" stroke="#ffc93c" stroke-width="30" visibility="hidden"/></g><g class="goal"><svg width="64" height="64" viewBox="0 0 100 100">${flower("#e2576b")}</svg></g><g class="hopper-pip"><svg x="-42" y="-62" width="84" height="84" viewBox="0 0 100 100">${P["pip-hop"]}</svg></g></svg>`;
  const svg=$(".trail",m),ink=$(".ink",m),pip=$(".hopper-pip",m),end=ink.getPointAtLength(ink.getTotalLength());let hop=0;
  $(".goal",m).setAttribute("transform",`translate(${Math.min(end.x-32,262)} ${end.y-32})`);
  tracer(svg,[ink],{step:4,tol:54,at(p,i){const up=calm()?0:Math.abs(Math.sin(i/5))*12;pip.setAttribute("transform",`translate(${p[0]} ${p[1]-up})`);if(i-hop>=15){hop=i;fx("hop")}},done(){pip.firstChild.innerHTML=P["pip-cheer"];burst(pip,9);play("pip-hop");done()}});
  ask(first,"i-trail");
}});
const COLOURS=["#ffc93c","#6cc4e8","#f58fa0","#8fd06a"];
/* top and bottom of the letters, so that they fill the space */
const span=t=>{let a=99,b=0;for(const c of t){if(c==" "||c=="_")continue;const top=/[A-Zbdfhklt]/.test(c)?2:/[ij]/.test(c)?10:26,end=/[gjpqy]/.test(c)?118:94;a=Math.min(a,top);b=Math.max(b,end)}return[a,b-a]};
function letterSvg(c,cls){
  const[w,s]=glyph(c),[y0,h]=span(c),vw=Math.max(w+12,h*.82);
  return`<svg class="trace ${cls||""}" tabindex="0" role="img" aria-label="Trace ${c}" viewBox="${w/2-vw/2} ${y0} ${vw} ${h}"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${s.join("")}" stroke="#fff" stroke-width="13"/><path d="${s.join("")}" stroke="#5f9bb5" stroke-width="1.6" stroke-dasharray=".1 4"/>${s.map((d,i)=>`<path class="ink" d="${d}" stroke="${COLOURS[i%4]}" stroke-width="10" visibility="hidden"/>`).join("")}</g><g class="face" visibility="hidden">${eyes(c)}</g><circle class="dot" r="5" fill="#23875a" stroke="#fff" stroke-width="1.5"/></svg>`;
}
function traceIn(box,c,then){
  box.innerHTML=letterSvg(c);const svg=$("svg",box),dot=$(".dot",box);
  tracer(svg,$$(".ink",box),{step:1,tol:13*Math.max(1,glyph(c)[0]/110),at(p){dot.setAttribute("cx",p[0]);dot.setAttribute("cy",p[1])},done(){dot.remove();$(".face",box).setAttribute("visibility","visible");svg.classList.add("alive");burst(svg,8);then()}});
}
const trace=(c,id=c)=>({title:/[A-Z]/.test(c)?"Trace the capital":"Trace it",draw(m,done,first){
  traceIn(m,c,()=>{play("@"+id.toLowerCase());done()});ask(first,/[A-Z]/.test(c)?"i-caps":"i-trace");
}});
/* a picture to explore: find the five things that start with the sound */
const BACK=l=>`<rect width="328" height="440" fill="${l.sky}"/><circle cx="272" cy="62" r="34" fill="#fff" opacity=".7"/><g class="drift" fill="#fff" opacity=".9"><ellipse cx="190" cy="44" rx="34" ry="13"/><ellipse cx="206" cy="34" rx="20" ry="13"/></g><path d="M0 150Q82 104 164 146T328 134V440H0Z" fill="${l.hill}" opacity=".55"/><path d="M0 282Q92 232 180 280T328 268V440H0Z" fill="${l.hill}"/>`;
const scene=c=>({title:"Find them all",draw(m,done,first){
  const good=hunt(c),odd=without(c,Math.min(3,7-good.length),good);
  const all=mix([...good,...odd]),sky=all.filter(x=>SKY.includes(x)).slice(0,2),rest=all.filter(x=>!sky.includes(x));
  const slots=[[164,64],[272,64],[60,196],[164,206],[268,196],[62,350],[164,362],[266,350]],where={};
  sky.forEach(x=>where[x]=slots.shift());if(sky.length<2)slots.splice(0,2-sky.length);rest.forEach(x=>where[x]=slots.shift()||[164,64]);
  m.innerHTML=`<div class="scenebox"><svg class="bg" viewBox="0 0 328 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${P["bg-"+c]&&landOf(c)==0?P["bg-"+c]:BACK(ISLANDS[landOf(c)])}</svg><button class="white cue2" aria-label="Letters ${show(c)}, hear it again">${L(show(c))}</button>${all.map((x,i)=>`<button class="thing" data-w="${x}" style="left:${where[x][0]}px;top:${where[x][1]}px" aria-label="${x}"><span class="mv live${i%3}">${pic(x)}</span></button>`).join("")}</div>`;
  $(".cue2",m).onclick=()=>{anim($(".cue2",m),"hopper");play("@"+c)};let left=good.length;
  $$(".thing",m).forEach(b=>b.onclick=()=>{
    const x=b.dataset.w;play("w-"+x);
    if(!good.includes(x)){anim(b,"wig");fx("soft");mark(c,false);return}
    if(b.classList.contains("got"))return;
    b.classList.add("got");burst(b);fx("snap");mark(c,true);const f=save.found[c]=save.found[c]||[];if(!f.includes(x)){f.push(x);store()}
    if(!--left)done();
  });
  ask(first,starts(c)?"i-scene":"i-scene2","@"+c);
}});
const cue=c=>`<button class="white cue" aria-label="Letters ${show(c)}, hear it again">${L(show(c))}</button>`;
const which=c=>({title:"Match the sound",draw(m,done,first){
  const good=pickN(hunt(c),1)[0],set=mix([good,...without(c,2,[good])]);
  m.innerHTML=cue(c)+`<div class="grid">${set.map(x=>`<button class="white pick" aria-label="${x}">${pic(x)}</button>`).join("")}</div>`;
  $(".cue",m).onclick=()=>play("@"+c);let ok=false;
  $$(".pick",m).forEach((b,i)=>b.onclick=()=>{
    play("w-"+set[i]);if(ok)return;
    if(set[i]!=good){anim(b,"wig");fx("soft");mark(c,false);return}
    ok=true;$$(".pick",m).forEach(x=>x.classList.add(x==b?"ok":"dim"));anim(b,"pop");burst(b);mark(c,true);done();
  });
  ask(first,starts(c)?"i-which":"i-has","@"+c);
}});
/* drag each picture to its letter, which eats it */
const feed=(a,b)=>({title:"Feed the letter",draw(m,done,first){
  const only=(x,y)=>pickN(hunt(x).filter(w=>!HEARD[w].includes(y)),2).map(w=>[w,x]),list=mix([...only(a,b),...only(b,a)]);let n=0;
  m.innerHTML=`<div class="hole"></div><div class="bins">${[a,b].map(c=>`<button class="bin" aria-label="Letters ${show(c)}">${L(show(c))}<i class="mouth"></i></button>`).join("")}</div>`;
  const hole=$(".hole",m),bins=$$(".bin",m);
  function put(i){
    if(n>=list.length){anim(bins[i],"hopper");play("@"+[a,b][i]);return}
    const[x,c]=list[n],e=$(".sortpic",m);if(!e||e.dataset.eaten)return;
    if([a,b][i]!=c){anim(e,"wig");fx("soft");mark(c,false);play("w-"+x);return}
    mark(c,true);n++;e.dataset.eaten=1;fx("munch");bins[i].classList.add("munch");burst(bins[i]);play("@"+c,...(n==list.length?["pip-yum"]:[]));
    const A=e.getBoundingClientRect(),B=bins[i].getBoundingClientRect(),dx=(B.left+B.width/2-A.left-A.width/2)/scale,dy=(B.top+B.height*.75-A.top-A.height/2)/scale;
    if(!calm())e.animate([{transform:"none"},{transform:`translate(${dx}px,${dy}px) scale(.12)`}],{duration:320,easing:"ease-in",fill:"forwards"});
    setTimeout(()=>{bins[i].classList.remove("munch");if(!hole.isConnected)return;if(n<list.length)serve(true);else{hole.innerHTML=`<div class="fullstar">${pic("star","pop")}</div>`;done()}},calm()?60:520);
  }
  function serve(q){
    const x=list[n][0];hole.innerHTML=`<button class="white sortpic pop" aria-label="${x}">${pic(x)}</button>`;const e=$("button",hole);
    draggable(e,()=>{anim(e,"hopper");play("w-"+x)},ev=>{bins.forEach(k=>k.classList.remove("open"));const i=bins.findIndex(k=>inside(ev,k,16));if(i>=0)put(i)},()=>bins.forEach(k=>k.classList.add("open")));
    if(q&&!speaking())play("w-"+x);
  }
  bins.forEach((k,i)=>k.onclick=()=>put(i));
  serve();ask(first,"i-feed","w-"+list[0][0]);
}});
const speaking=()=>!player.paused&&!player.ended;
/* the grown-up taps "read it" after the child reads the yellow word */
function reader(m,words,go,done,speak){
  go.hidden=false;go.innerHTML="read it";go.setAttribute("aria-label","Read it");let n=0;const next=go.onclick;
  const paint=()=>words.forEach((e,i)=>{e.classList.toggle("later",i>n);e.classList.toggle("now",i==n)});
  words.forEach((e,i)=>e.onclick=()=>speak(i));
  go.onclick=()=>{anim(words[n],"pop");n++;paint();if(n==words.length){go.innerHTML=I.next;go.setAttribute("aria-label","Next");go.onclick=next;done()}};
  paint();
}
const canRead=(READ,title)=>({title:"I can read",draw(m,done,first,go){
  m.innerHTML=`<div class="reads">${READ.map(w=>`<button class="rw" aria-label="${w}">${W(w)}</button>`).join("")}</div>`;
  reader(m,$$(".rw",m),go,()=>{},i=>play("w-"+READ[i]));ask(title!=1,"i-read");
}});
/* one sentence with its pictures; a word with no clip of its own plays the whole sentence */
const sentence=(l,j)=>({title:"Read it",draw(m,done,first,go){
  const t=ISLANDS[l].say[j],ws=t.split(" "),clean=ws.map(w=>w.replace(/[^a-z]/gi,"").toLowerCase()),art=clean.filter(w=>P[w]&&HEARD[w]&&w!="sat"),k=`s-${l+1}-${j+1}-1`;
  m.innerHTML=`<button class="white duo" aria-label="Hear the sentence">${art.map(w=>pic(w)).join("")}</button><div class="story long">${ws.map((w,i)=>`<button class="sw" aria-label="${w}">${W(w)}</button>`).join("")}</div>`;
  $(".duo",m).onclick=()=>{$$(".duo .p",m).forEach((e,i)=>stunt(e,DOES[art[i]]||"hop"));play(k)};
  reader(m,$$(".sw",m),go,()=>{},i=>play(clean[i]!="a"?"w-"+clean[i]:k));ask(first,"i-story");
}});
const PAGES=[[0],[1],[2,3],[4]];
const story=n=>({title:"Read the story",draw(m,done,first,go){
  const lines=PAGES[n].map(i=>STORY[i]),clean=w=>w.replace(/[^a-z]/gi,"").toLowerCase(),flat=lines.flat().map(clean);
  m.innerHTML=`<button class="scene" aria-label="Hear this page"><svg class="p" viewBox="0 0 300 192" aria-hidden="true">${P["story-"+n]}</svg></button><div class="story">${lines.map(l=>`<div class="ln">${l.map(w=>`<button class="sw" aria-label="${w}">${W(w)}</button>`).join("")}</div>`).join("")}</div>`;
  $(".scene",m).onclick=()=>{$$(".mover",m).forEach(x=>anim(x,"hopper"));fx("hop");play("st-"+n)};
  // "a" is not said alone: a computer voice may say the letter's name, so the whole page plays
  reader(m,$$(".sw",m),go,()=>{},i=>play(flat[i]=="a"?"st-"+n:"w-"+flat[i]));ask(first,"i-story");
}});
const face=w=>P[w]?pic(w):I.ear;
/* the letters of a word as they are written, each with the number of the sound it belongs to */
const written=w=>{const u=units(w),o=u.map((x,i)=>[x.g[1]=="_"?x.g[0]:x.g,i]),k=u.findIndex(x=>x.g[1]=="_");if(k>=0)o.push([u[k].g[2],k]);return o};
const hearWord=w=>({title:"Hear it",draw(m,done,first){
  const u=units(w);m.innerHTML=`<button class="white pic" aria-label="${w}">${face(w)}</button>${P[w]?"":`<div class="word plainw">${W(w)}</div>`}<div class="row n${u.length}">${u.map(x=>`<button class="white tile" aria-label="Letters ${x.g}">${L(x.g)}</button>`).join("")}</div>`;
  $(".pic",m).onclick=()=>play("w-"+w);const t=$$(".tile",m);let ok=false;
  t.forEach((b,i)=>b.onclick=()=>{b.classList.add("on");anim(b,"hopper");const all=!ok&&t.every(x=>x.classList.contains("on"));play("@"+u[i].s,...(all?["w-"+w]:[]));if(all){ok=true;done()}});
  ask(first,"i-letters");
}});
const join=w=>({title:"Join it",draw(m,done,first){
  const u=units(w),wr=written(w);
  m.innerHTML=`<div class="white pic shut">${face(w)}</div><div class="join"><div class="word">${wr.map(x=>L(x[0])).join("")}</div><div class="track"><div class="fill"></div><div class="knob" role="slider" tabindex="0" aria-label="Slide to read the word" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${I.slide}</div></div></div>`;
  const area=$(".join",m),track=$(".track",m),knob=$(".knob",m),gl=$$(".word .g",m);let pos=0,held=false,ok=false,said=-1;
  const at=x=>{const r=track.getBoundingClientRect();return(x-r.left)/r.width};
  function to(p){
    if(ok)return;pos=Math.max(0,Math.min(1,p));knob.style.left=$(".fill",m).style.width=pos*100+"%";knob.setAttribute("aria-valuenow",Math.round(pos*100));
    gl.forEach((g,i)=>{const r=g.getBoundingClientRect(),k=wr[i][1];if(pos>=at(r.left+r.width/2)&&!g.classList.contains("lit")){g.classList.add("lit");stunt(g,"hop");if(k>said){said=k;if(recorded[u[k].s])play("@"+u[k].s)}}});
    if(pos>=.97){ok=true;held=false;const b=$(".pic",m);b.classList.remove("shut");anim(b,"pop");play("@"+u.at(-1).s,"w-"+w);done()}
  }
  area.onpointerdown=e=>{if(!ok&&Math.abs(at(e.clientX)-pos)<.25){held=true;area.setPointerCapture(e.pointerId)}};
  area.onpointermove=e=>{if(held)to(at(e.clientX))};area.onpointerup=area.onpointercancel=()=>held=false;
  knob.onkeydown=e=>{const d={ArrowRight:.1,ArrowLeft:-.1}[e.key];if(d&&!ok){e.preventDefault();to(pos+d)}};
  to(0);ask(first,"i-join");
}});
const find=w=>({title:"Find it",draw(m,done,first){
  const set=mix([w,...pickN(AT.filter(x=>x!=w),2)]);
  m.innerHTML=`<button class="say" aria-label="Hear the word again">${I.ear}</button>${save.sound?"":`<div class="word hintw">${W(w)}</div>`}<div class="grid still">${set.map((x,i)=>`<button class="white pick" aria-label="Picture ${i+1}">${pic(x)}</button>`).join("")}</div>`;
  $(".say",m).onclick=()=>play("w-"+w);let ok=false;
  $$(".pick",m).forEach((b,i)=>b.onclick=()=>{
    play("w-"+w);if(ok)return;
    if(set[i]!=w){anim(b,"wig");fx("soft");mark(w[0],false);return}
    ok=true;$$(".pick",m).forEach(x=>x.classList.add(x==b?"ok":"dim"));anim(b,"pop");burst(b);mark(w[0],true);done();
  });
  ask(first,"i-find","w-"+w);
}});
const build=(w,plain)=>({title:"Build it",draw(m,done,first){
  const u=units(w),n=u.length,right=u.map(x=>x.g).join();plain=plain||!P[w];let tray=mix(u);while(n>1&&tray.map(x=>x.g).join()==right)tray=mix(u);
  m.innerHTML=`${plain?`<button class="white pic wordcue" aria-label="Hear ${w}">${I.ear}<span class="word k${w.length>4?5:w.length>3?4:3}">${W(w)}</span></button>`:`<button class="white pic" aria-label="${w}">${pic(w)}</button>`}<div class="row n${n}">${u.map(()=>`<div class="slot"></div>`).join("")}</div><div class="row n${n}">${tray.map(x=>`<button class="white tile" data-g="${x.g}" aria-label="Letters ${x.g}">${L(x.g)}</button>`).join("")}</div>`;
  $(".pic",m).onclick=()=>play("w-"+w);const slots=$$(".slot",m),full=s=>s.classList.contains("full");
  function put(b,x,i){
    if(i<0||full(slots[i]))return;
    if(u[i].g!=x.g){anim(b,"wig");fx("soft");mark(u[i].s,false);return}
    slots[i].innerHTML=L(x.g);slots[i].classList.add("full");anim(slots[i],"pop");fx("snap");b.classList.add("used");mark(x.s,true);
    const all=slots.every(full);play("@"+x.s,...(all?["w-"+w]:[]));if(all)done();
  }
  $$(".tile",m).forEach((b,k)=>draggable(b,()=>put(b,tray[k],slots.findIndex(s=>!full(s))),e=>put(b,tray[k],slots.findIndex(s=>inside(e,s)))));
  if(plain)help=["i-build","w-"+w],play(first?"i-build":"","w-"+w);else ask(first,"i-build","w-"+w);
}});
const missing=(w,at,known)=>({title:"Missing sound",draw(m,done,first){
  const u=units(w),c=u[at],set=mix([c.g,...pickN([...new Set(known)].filter(x=>x!=c.g&&(SAYS[x]||x)!=c.s&&!w.includes(x)&&!(c.g=="c"&&x=="k")&&!(c.g=="k"&&x=="c")),2)]);
  m.innerHTML=`<button class="white pic" aria-label="${w}">${face(w)}</button><div class="miss">${u.map((x,i)=>i==at?`<div class="gap"></div>`:L(x.g)).join("")}</div><div class="row">${set.map(x=>`<button class="white tile" data-g="${x}" aria-label="Letters ${x}">${L(x)}</button>`).join("")}</div>`;
  $(".pic",m).onclick=()=>play("w-"+w);const gap=$(".gap",m);gap.dataset.g=c.g;let ok=false;
  $$(".tile",m).forEach((b,i)=>b.onclick=()=>{
    if(ok)return;
    if(set[i]!=c.g){anim(b,"wig");fx("soft");mark(c.s,false);play("w-"+w);return}
    ok=true;gap.innerHTML=L(c.g);gap.classList.add("full");anim(gap,"pop");b.classList.add("used");burst(gap);mark(c.s,true);play("@"+c.s,"w-"+w);done();
  });
  ask(first,"i-miss","w-"+w);
}});
const match=words=>({title:"Match them",draw(m,done,first){
  let right=mix(words);while(right.join()==words.join())right=mix(words);
  m.innerHTML=`<div class="match"><svg><line stroke="#d99a00" stroke-width="7" stroke-linecap="round" visibility="hidden"/></svg>${words.map((w,i)=>`<button class="white mt" data-s="0" data-w="${w}" aria-label="Word ${w}"><span class="word k${w.length>4?5:w.length>3?4:3}">${W(w)}</span></button><button class="white mt" data-s="1" data-w="${right[i]}" aria-label="Picture ${right[i]}">${pic(right[i])}</button>`).join("")}</div>`;
  const box=$(".match",m),svg=$("svg",box),live=$("line",box),tiles=$$(".mt",m);let sel=null,down=null,left=words.length;
  const pt=(x,y)=>{const r=box.getBoundingClientRect();return[(x-r.left)/scale,(y-r.top)/scale]};
  const edge=t=>{const r=t.getBoundingClientRect();return pt(t.dataset.s=="0"?r.right:r.left,r.top+r.height/2)};
  const line=(l,a,b)=>{l.setAttribute("x1",a[0]);l.setAttribute("y1",a[1]);l.setAttribute("x2",b[0]);l.setAttribute("y2",b[1])};
  const choose=t=>{tiles.forEach(x=>x.classList.toggle("sel",x==t));sel=t};
  function attempt(a,b){
    if(a.dataset.w==b.dataset.w){
      const l=live.cloneNode();l.setAttribute("stroke","#23875a");l.setAttribute("visibility","visible");line(l,edge(a),edge(b));svg.append(l);
      a.classList.add("ok");b.classList.add("ok");play("w-"+a.dataset.w);mark(units(a.dataset.w)[0].s,true);if(!--left)done();
    }else{anim(a,"wig");fx("soft");anim(b,"wig");fx("soft");mark(units((a.dataset.s=="0"?a:b).dataset.w)[0].s,false)}
    choose(null);
  }
  function press(t){
    if(t.classList.contains("ok")){play("w-"+t.dataset.w);return}
    if(sel&&sel.dataset.s!=t.dataset.s)attempt(sel,t);else{choose(t);if(t.dataset.s=="1")play("w-"+t.dataset.w)}
  }
  let dragged=false;
  tiles.forEach(t=>{
    t.onpointerdown=e=>{down=[t,e.clientX,e.clientY];dragged=false;t.setPointerCapture(e.pointerId)};
    t.onpointermove=e=>{if(!down||t.classList.contains("ok"))return;if(Math.hypot(e.clientX-down[1],e.clientY-down[2])>14)dragged=true;if(dragged){if(sel!=t)choose(t);live.setAttribute("visibility","visible");line(live,edge(t),pt(e.clientX,e.clientY))}};
    t.onpointercancel=()=>{down=null;live.setAttribute("visibility","hidden")};
    t.onpointerup=e=>{live.setAttribute("visibility","hidden");down=null;if(!dragged)return;const o=tiles.find(x=>x.dataset.s!=t.dataset.s&&!x.classList.contains("ok")&&inside(e,x,4));if(o&&!t.classList.contains("ok"))attempt(t,o);else choose(null);setTimeout(()=>dragged=false,0)};
    t.onclick=()=>{if(!dragged)press(t)};
  });
  ask(first,"i-match");
}});

/* ---------- Lessons and workbooks ---------- */
/* ---------- Steps 3 and 4 ---------- */
/* bring each capital to its small letter */
const hugs=set=>({title:"Letter hugs",draw(m,done,first){
  const low=mix(set);m.innerHTML=`<div class="hugs">${set.map(c=>`<button class="white hug" data-c="${c}" aria-label="Big ${c}">${L(c)}</button>`).join("")}</div><div class="row">${low.map(c=>`<button class="white hugger" aria-label="Small ${c.toLowerCase()}">${L(c.toLowerCase())}</button>`).join("")}</div>`;
  const big=$$(".hug",m);let sel=null,left=set.length;
  const choose=i=>{sel=i;$$(".hugger",m).forEach((b,k)=>b.classList.toggle("sel",k===i))};
  function put(k,i){
    const b=$$(".hugger",m)[k],h=big[i];if(!h||h.classList.contains("done"))return;const c=h.dataset.c;
    if(low[k]!=c){anim(b,"wig");fx("soft");mark(low[k].toLowerCase(),false);choose(null);return}
    b.classList.add("used");choose(null);h.classList.add("done");h.innerHTML=`<span class="pair">${L(c)}${L(c.toLowerCase())}</span>${pic("heart","love")}`;anim(h,"hopper");burst(h);fx("snap");mark(c.toLowerCase(),true);play("@"+c.toLowerCase());if(!--left)done();
  }
  $$(".hugger",m).forEach((b,k)=>draggable(b,()=>{choose(k);play("@"+low[k].toLowerCase())},e=>put(k,big.findIndex(h=>inside(e,h,10)))));
  big.forEach((h,i)=>h.onclick=()=>{if(sel!=null)put(sel,i);else{anim(h,"hopper");play("@"+h.dataset.c.toLowerCase())}});
  ask(first,"i-hugs");
}});
/* each word built grows a flower; the garden is saved */
const PETALS=["#e2576b","#f39a3d","#a06cd5","#4a90e2","#f58fa0"];
const garden=(GARDEN=FIRSTGARDEN)=>({title:"Word garden",draw(m,done,first){
  let grown=0;const start=GARDEN.filter(w=>save.garden.includes(w)).length;
  function beds(bloom){
    m.innerHTML=`<div class="beds">${GARDEN.map((w,i)=>{const g=save.garden.includes(w);return`<button class="pot${g?" grown":""}" data-w="${w}" aria-label="${w}${g?", flower":""}"><svg class="fl${w==bloom?" grow":""}" viewBox="0 0 100 100" aria-hidden="true">${g?flower(PETALS[i%5]):'<path d="M50 96V80M50 86Q40 84 38 74M50 86Q60 84 62 74" fill="none" stroke="#4fb457" stroke-width="7" stroke-linecap="round"/>'}</svg><span class="lbl"><span class="word k${w.length>4?5:w.length>3?4:3}">${W(w)}</span></span></button>`}).join("")}</div>`;
    $$(".pot",m).forEach(b=>b.onclick=()=>{const w=b.dataset.w;if(save.garden.includes(w)){anim($(".fl",b),"hopper");play("w-"+w)}else plant(w)});
    if(bloom){fx("grow");const b=$(`[data-w=${bloom}]`,m);setTimeout(()=>b.isConnected&&burst(b),350)}
    if(grown>=Math.min(3,GARDEN.length-start))done();
  }
  function plant(w){
    build(w,true).draw(m,()=>setTimeout(()=>{if(!m.isConnected)return;if(!save.garden.includes(w)){save.garden.push(w);store()}grown++;beds(w)},1300),false);
  }
  beds();ask(first,"i-garden");
}});
/* Colour it in: the picture fills the screen. Tap a shape to fill it, paint, or stamp. There are no wrong answers. Each page is saved on this device. */
const PAINT=[["red","#d0342c"],["orange","#f39a3d"],["yellow","#ffc93c"],["green","#4fb457"],["blue","#4a90e2"],["purple","#a06cd5"],["pink","#f58fa0"],["brown","#9a6234"],["dark red","#8f1f3f"],["peach","#f6c9a4"],["light green","#a8dd7a"],["dark green","#1f7a4d"],["sky blue","#8fd0ee"],["dark blue","#2b3f9e"],["grey","#9aa3b5"],["black","#2a2f45"]];
const STAMPS={star:"M50 5L63 36L96 39L71 61L79 94L50 76L21 94L29 61L4 39L37 36Z",heart:"M50 92C8 58 4 40 8 24C16 4 42 8 50 28C58 8 84 4 92 24C96 40 92 58 50 92Z",flower:"M50 38A17 17 0 1 1 64 44A17 17 0 1 1 58 62A17 17 0 1 1 42 62A17 17 0 1 1 36 44A17 17 0 1 1 50 38Z",moon:"M62 6Q28 14 28 50Q28 86 66 94Q12 100 10 50Q12 4 62 6Z",paw:"M50 48Q74 54 76 76Q74 92 50 86Q26 92 24 76Q26 54 50 48ZM14 44A10 13 0 1 1 34 44A10 13 0 1 1 14 44ZM34 22A10 13 0 1 1 54 22A10 13 0 1 1 34 22ZM56 24A10 13 0 1 1 76 24A10 13 0 1 1 56 24ZM72 46A10 13 0 1 1 92 46A10 13 0 1 1 72 46Z"};
const SCENES=["jungle","zoo","party","dinosaurs","reef","train","rainy","fair","kitchen","camp","farm","sea","garden","park","space","street","castle","beach"],BRUSH=[26,58,104];
const ANIMALS=["lion","elephant","turtle","owl","penguin","pip","butterfly","fish"],THINGS=["truck","cake","robot","plane","icecream","flower","boat"];
const BIG=[...SCENES.slice(0,10),...ANIMALS.slice(0,5),...THINGS.slice(0,5)]; // drawn 160 x 160
const PNAME={dinosaurs:"dinosaurs",reef:"coral reef",rainy:"rainy day",fair:"funfair",plane:"aeroplane",icecream:"ice cream",pip:"Pip"};
/* The older pages are wider than they are tall: a middle (CORE) with more drawings at the sides. The screen always shows all of it. */
const CORE=k=>BIG.includes(k)?[0,0,160,160]:SCENES.includes(k)?[0,0,100,132]:[-4.3,-4.3,108.6,108.6],boxOf=k=>{const[x,y,w,h]=CORE(k);if(BIG.includes(k))return[x,y,w,h];const W=h*1.6;return[x-(W-w)/2,y,W,h]};
/* Some trees, clouds and suns were drawn past the edge of the page. FIT moves them inside: part number -> [right, down, size, middle, foot]; 0 = leave it out. */
const FIT={"jungle":{"0":[0,1.4],"1":[0,1.4],"2":[0,1.4],"3":[0,1.4],"4":[0,1.4],"5":[0,1.4],"6":[0,1.4],"7":[0,1.4],"8":[0,1.4],"11":[11.6,0,0.72,14,112],"12":[-13.7,0,0.72,147,112],"22":[0,-0.7],"23":[5.4,0]},"zoo":{"0":[0,3.4],"1":[0,3.4],"2":[0,3.4],"3":[0,3.4],"4":[0,3.4],"5":[0,3.4],"6":[0,3.4],"7":[0,3.4],"8":[0,3.4],"11":[-3.5,0,0.72,146,92],"12":[4.7,0,0.72,12,94]},"party":{"31":[1.4,0],"32":[-1.4,0]},"dinosaurs":{"1":[0,1.4],"2":[0,1.4],"3":[0,1.4],"4":[0,1.4],"5":[0,1.4],"6":[0,1.4],"7":[0,1.4],"8":[0,1.4],"9":[0,1.4],"14":[12.4,0,0.72,12,92],"15":[-12.1,0,0.72,150,110],"21":[-3.4,0]},"reef":{"3":[4.7,0,0.72,8.4,68.1],"4":[-4.4,0,0.72,150,53]},"train":{"0":[0,1.4],"1":[0,1.4],"2":[0,1.4],"3":[0,1.4],"4":[0,1.4],"5":[0,1.4],"6":[0,1.4],"7":[0,1.4],"8":[0,1.4],"12":[5.8,0],"13":[-5.8,0],"29":0,"30":0,"37":0,"51":[-3.2,0]},"rainy":{"2":[6.1,0,0.72,9.8,40],"3":[-7.7,0,0.72,151.8,42],"18":[3.4,0],"19":[3.4,0],"20":[3.4,0],"21":[-4.7,0,0.72,148,118]},"fair":{"0":[0,2.4],"1":[0,2.4],"2":[0,2.4],"3":[0,2.4],"4":[0,2.4],"5":[0,2.4],"6":[0,2.4],"7":[0,2.4],"8":[0,2.4],"37":[3.4,0],"38":[-2.4,0],"43":[-3.4,0]},"camp":{"8":[1,0],"9":[-2.6,0],"19":[3.2,0]},"lion":{"0":[0,2.4],"1":[0,2.4],"2":[0,2.4],"3":[0,2.4],"4":[0,2.4],"5":[0,2.4],"6":[0,2.4],"7":[0,2.4],"8":[0,2.4],"11":[4.7,0,0.72,12,122],"12":[-14.4,0,0.72,150,124],"34":[1.2,0],"35":[-5.2,0]},"elephant":{"0":[0,2.4],"1":[0,2.4],"2":[0,2.4],"3":[0,2.4],"4":[0,2.4],"5":[0,2.4],"6":[0,2.4],"7":[0,2.4],"8":[0,2.4],"11":[-6.7,0,0.72,150,124],"12":[14.4,0,0.72,10,126],"26":[5.2,0]},"turtle":{"0":[0,0.4],"1":[0,0.4],"2":[0,0.4],"3":[0,0.4],"4":[0,0.4],"5":[0,0.4],"6":[0,0.4],"7":[0,0.4],"8":[0,0.4],"11":[-14.4,0,0.72,150,104],"12":[3.2,0,0.72,14,104]},"owl":{"22":[0,-3.8],"23":[0,-3.8],"24":[0,-1]},"penguin":{"21":[-1.2,0],"22":[0,-0.4]},"truck":{"0":[0,0.4],"1":[0,0.4],"2":[0,0.4],"3":[0,0.4],"4":[0,0.4],"5":[0,0.4],"6":[0,0.4],"7":[0,0.4],"8":[0,0.4],"11":[2.2,0],"12":[-4.2,0],"34":[0,-3.7],"35":[0,-5.7],"36":[0,-3.7]},"robot":{"26":[2.8,0],"27":[-2.8,0]},"plane":{"10":[5.8,0],"11":[-3.4,0]},"icecream":{"10":[-7.4,0],"11":[4.7,0,0.72,9.8,71.4],"28":[0,-1]}},FITTED={},FKEY=k=>KEY+"-fit-"+k;
const fitted=k=>FITTED[k]??=(()=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.innerHTML=P["col-"+k];const top=s.firstElementChild,parts=[...top.children];
  for(const[i,v]of Object.entries(FIT[k])){const e=parts[i];if(!v){e.remove();continue}const g=document.createElementNS(s.namespaceURI,"g"),[x,y,q,cx,by]=v;g.setAttribute("transform",`translate(${x} ${y})`+(q?` translate(${cx} ${by}) scale(${q}) translate(${-cx} ${-by})`:""));e.replaceWith(g);g.append(e)}
  return s.innerHTML})();
/* a picture coloured on the old lines keeps them, so the colours stay inside the shapes */
const oldLines=k=>{try{return!!painted(k)&&!localStorage.getItem(FKEY(k))}catch(e){return false}};
const linesOf=k=>!FIT[k]?P["col-"+k]:(ART.has(k)?ART.get(k).old:oldLines(k))?P["col-"+k]:fitted(k);
/* a painting saved before the pages were widened has the shape of the middle only */
const narrow=(im,k)=>{const c=CORE(k),r=im.naturalWidth/im.naturalHeight;return!BIG.includes(k)&&Math.abs(r-c[2]/c[3])<.05};
/* Paintings. The open page and any page that could not be stored stay in memory, so turning the tablet or a full store never loses them. */
const ART=new Map(),ROOM=3600000; // characters used by paintings at most; the rest is kept free for stars
const PKEY=k=>KEY+"-paint-"+k,painted=k=>{try{return localStorage.getItem(PKEY(k))}catch(e){return null}};
const artKeys=()=>Object.keys(localStorage).filter(x=>x.startsWith(KEY+"-paint-"));
const artSize=()=>{try{return artKeys().reduce((n,x)=>n+localStorage.getItem(x).length,0)}catch(e){return 0}};
const picture=k=>{const a=ART.get(k);return a&&a.full?a.cv.toDataURL("image/webp",.5):painted(k)}; // also the ones that did not fit
const fullNote=()=>`<b>${unsaved()} picture${unsaved()>1?"s are":" is"} not saved, because the space is full.</b> They stay only until the app closes. To make room, open an old picture and press the bin.`;
const unsaved=()=>[...ART].filter(x=>x[1].full).length;
function bank(){
  for(const[k,a]of ART){if(!a.dirty)continue;
    const rest=artSize()-(painted(k)||"").length;a.full=true;
    for(const[q,z]of [[1,.85],[.6,.75],[.4,.6]]){
      let c=a.cv;if(q<1){c=document.createElement("canvas");c.width=a.cv.width*q;c.height=a.cv.height*q;c.getContext("2d").drawImage(a.cv,0,0,c.width,c.height)}
      const u=c.toDataURL("image/webp",z);if(rest+u.length>ROOM)continue;
      try{localStorage.setItem(PKEY(k),u);if(FIT[k]&&!a.old)localStorage.setItem(FKEY(k),1);a.dirty=a.full=false;break}catch(e){}
    }}
}
let banking=0;const bankSoon=()=>{clearTimeout(banking);banking=setTimeout(bank,600)};
addEventListener("pagehide",bank);document.addEventListener("visibilitychange",()=>{if(document.hidden)bank()});
const TOOL={hide:'<path d="M5 16V7Q5 5 7 5H16M32 5H41Q43 5 43 7V16M43 32V41Q43 43 41 43H32M16 43H7Q5 43 5 41V32" fill="none" stroke="#1f2a5a" stroke-width="5" stroke-linecap="round"/>',show:'<path d="M9 39L30 18M27 9L39 21L34 26L22 14Z" fill="none" stroke="#1f2a5a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',rub:'<path d="M8 30L26 12L40 26L24 42H18Z" fill="#f58fa0" stroke="#1f2a5a" stroke-width="3" stroke-linejoin="round"/><path d="M17 21L31 35" stroke="#1f2a5a" stroke-width="3"/>',undo:'<path d="M12 18H30Q40 18 40 28Q40 38 30 38H18M20 8L10 18L20 28" fill="none" stroke="#1f2a5a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',again:'<path d="M12 14H36L33 42H15ZM8 14H40M19 14V8H29V14M21 21V35M27 21V35" fill="none" stroke="#1f2a5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 more:'<circle cx="20" cy="20" r="14" fill="none" stroke="#1f2a5a" stroke-width="4"/><path d="M31 31L42 42M13 20H27M20 13V27" fill="none" stroke="#1f2a5a" stroke-width="4" stroke-linecap="round"/>',less:'<circle cx="20" cy="20" r="14" fill="none" stroke="#1f2a5a" stroke-width="4"/><path d="M31 31L42 42M13 20H27" fill="none" stroke="#1f2a5a" stroke-width="4" stroke-linecap="round"/>',
 pan:'<path d="M24 5V43M5 24H43M18 11L24 5L30 11M18 37L24 43L30 37M11 18L5 24L11 30M37 18L43 24L37 30" fill="none" stroke="#1f2a5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'};
const tool=k=>`<svg class="i" viewBox="0 0 48 48" aria-hidden="true">${TOOL[k]}</svg>`;
const colour=(k,word)=>({title:"Colour it in",full:true,draw(m,done,first,go){
  const vb=boxOf(k),core=CORE(k),big=BIG.includes(k),N=big?1024:SCENES.includes(k)?1280:1024,M=Math.round(N*vb[3]/vb[2]),name=word||(SCENES.includes(k)||ANIMALS.includes(k)||THINGS.includes(k)?PNAME[k]||k:""),clip=word?"w-"+word:name?"n-"+k:"";
  for(const[x,a]of ART)if(x!=k&&!a.dirty)ART.delete(x);
  let a=ART.get(k);const fresh=!a;if(fresh){a={cv:document.createElement("canvas"),undo:[],used:false,old:oldLines(k)};a.cv.width=N;a.cv.height=M;ART.set(k,a)}
  m.innerHTML=`<div class="paper"><div class="sheet"><svg viewBox="${vb.join(" ")}" aria-hidden="true">${linesOf(k)}</svg></div></div><div class="tools"></div><div class="popup" hidden></div><button class="round showt" aria-label="Show the tools" hidden>${tool("show")}</button>`;
  const cv=a.cv,undo=a.undo;cv.setAttribute("role","img");cv.setAttribute("aria-label","Paint here");$(".sheet",m).prepend(cv);
  const top=$(".top"),add=(c,n,t)=>{const b=document.createElement("button");b.className="round "+c;b.setAttribute("aria-label",n);b.innerHTML=tool(t);top.append(b);return b};
  const less=add("less","Smaller","less"),more=add("more","Bigger","more"),again=add("again","Start again","again");
  if(name){const b=document.createElement("button");b.className="white pword";b.setAttribute("aria-label","Hear "+name);b.innerHTML=I.ear+(word?`<span class="word k${word.length>4?5:word.length>3?4:3}">${W(word)}</span>`:`<span class="nm">${name}</span>`);b.onclick=()=>{anim(b,"hopper");play(clip)};top.append(b)}
  top.append(go);
  const box=$(".tools",m),pop=$(".popup",m),paper=$(".paper",m),sheet=$(".sheet",m),showt=$(".showt",m);
  const g=cv.getContext("2d",{willReadFrequently:true});g.lineCap=g.lineJoin="round";
  let ink=PAINT[2][1],recent=[0,2,4,3].map(i=>PAINT[i][1]),mode="paint",size=1,stamp="star",last=null,start=null,far=0,z=1,ox=0,oy=0,pw=0,ph=0,sw=0,sh=0,bare=false;
  // the dark lines, drawn once out of sight, are the walls that a fill stops at
  if(!a.walls){const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=N;c.height=M;const x=c.getContext("2d",{willReadFrequently:true});x.fillStyle="#fff";x.fillRect(0,0,N,M);x.drawImage(im,0,0,N,M);const d=x.getImageData(0,0,N,M).data,w=new Uint8Array(N*M);for(let i=0;i<N*M;i++)w[i]=d[i*4]<165?1:0;a.walls=w;cv.dataset.ready=1};
  im.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${M}" viewBox="${vb.join(" ")}">${linesOf(k)}</svg>`)}
  const old=painted(k);if(old||a.used)done();if(fresh&&old){const o=new Image();o.onload=()=>{if(!a.used){if(narrow(o,k))g.drawImage(o,(core[0]-vb[0])/vb[2]*N,0,core[2]/vb[2]*N,M);else g.drawImage(o,0,0,N,M)}cv.dataset.old=1};o.src=old}
  const keep=()=>{a.dirty=true;bankSoon()};
  const snap=()=>{undo.push(g.getImageData(0,0,N,M));if(undo.length>6)undo.shift()};
  const at=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width*N,(e.clientY-b.top)/b.height*M]};
  const dab=p=>{g.globalCompositeOperation=mode=="rub"?"destination-out":"source-over";g.lineWidth=BRUSH[size]+(mode=="rub"?8:0);g.strokeStyle=ink;g.beginPath();g.moveTo(...last);g.lineTo(p[0]+.1,p[1]);g.stroke();far+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p};
  const press=p=>{const q=[70,120,190][size]/100;g.save();g.globalCompositeOperation="source-over";g.translate(p[0]-50*q,p[1]-50*q);g.scale(q,q);const s=new Path2D(STAMPS[stamp]);g.fillStyle=ink;g.fill(s);g.lineWidth=4;g.strokeStyle="#fff";g.stroke(s);g.restore()};
  const place=()=>{const lim=(o,p,s)=>s*z<=p?(p-s*z)/2:Math.max(p-s*z,Math.min(0,o));ox=lim(ox,pw,sw);oy=lim(oy,ph,sh);sheet.style.transform=`translate(${ox}px,${oy}px) scale(${z})`;less.classList.toggle("off",z==1);more.classList.toggle("off",z==3)};
  const zoom=d=>{const n=Math.max(1,Math.min(3,z+d));if(n==z)return;const cx=pw/2,cy=ph/2;ox=cx-(cx-ox)*n/z;oy=cy-(cy-oy)*n/z;z=n;if(z==1&&mode=="pan")mode="paint";place();tools();linesSoon()};
  // fit the picture between the bars; also runs when the tablet is turned, and the colouring stays as it is
  function lay(){
    const A=app.clientWidth,H=app.clientHeight,land=A>H,two=land?H<560:A<560,nameRow=!land&&A<560&&name?62:0,G=6,t=(two?2:1)*(land?72:66),q=vb[3]/vb[2],wide=([l,u,r,b])=>Math.min(A-l-r-2*G,(H-u-b-2*G)/q),clearOf=r=>(A-2*G-wide(r))/2>=70||(H-2*G-wide(r)*q)/2>=70,none=[0,0,0,0],
      [L0,T0,R0,B0]=!bare?(land?[82,0,t,0]:[0,66+nameRow,0,t]):clearOf(none)?none:[[0,0,76,0],[0,0,0,76]].sort((a,b)=>wide(b)-wide(a))[0];
    app.classList.toggle("bare",bare);app.classList.toggle("two",two);showt.hidden=!bare;app.style.setProperty("--tb",t+"px");
    const SW=A-L0-R0-2*G,SH=H-T0-B0-2*G,cx=(sw*.5-ox)&&sw?(pw/2-ox)/(sw*z):.5,cy=sh?(ph/2-oy)/(sh*z):.5;
    pw=SW;ph=SH;sw=Math.min(SW,SH/q);sh=sw*q;
    paper.style.cssText=`width:${pw}px;height:${ph}px;left:${L0+G+(SW-pw)/2}px;top:${T0+G+(SH-ph)/2}px`;sheet.style.width=sw+"px";sheet.style.height=sh+"px";
    ox=pw/2-cx*sw*z;oy=ph/2-cy*sh*z;place();linesSoon();
  }
  // the lines you see: drawn once for this screen size and zoom, then reused, so painting stays smooth and the lines stay sharp
  let sharp=0,inkT=0;
  function lines(){
    const w=Math.min(2048,Math.round(sw*scale*Math.min(devicePixelRatio||1,2)*z));if(!w||w==sharp)return;sharp=w;const h=Math.round(w*M/N),im=new Image();
    im.onload=()=>{if(sharp!=w||!m.isConnected)return;const c=document.createElement("canvas");c.width=w;c.height=h;c.className="lines";const x=c.getContext("2d",{willReadFrequently:true});x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);
      const d=x.getImageData(0,0,w,h),u=new Uint32Array(d.data.buffer);for(let i=0;i<u.length;i++)u[i]=(Math.min(255,(255-(u[i]&255))*1.139|0)<<24|0x5a2a1f)>>>0;x.putImageData(d,0,0);
      const o=$(".lines",sheet);if(o)o.remove();sheet.append(c);$("svg",sheet).style.display="none"};
    im.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb.join(" ")}">${linesOf(k)}</svg>`);
  }
  const linesSoon=()=>{clearTimeout(inkT);inkT=setTimeout(lines,120)};
  function fill(px,py){
    const walls=a.walls;if(!walls)return;px=Math.max(0,Math.min(N-1,px|0));py=Math.max(0,Math.min(M-1,py|0));
    if(walls[py*N+px]){let b=null;for(let R=2;R<26&&!b;R+=2)for(let i=0;i<12;i++){const x=px+Math.cos(i*.524)*R|0,y=py+Math.sin(i*.524)*R|0;if(x>=0&&y>=0&&x<N&&y<M&&!walls[y*N+x]){b=[x,y];break}}if(!b)return;[px,py]=b}
    const Z=N*M,hit=new Uint8Array(Z),st=new Int32Array(Z);let n=1,edge=[];st[0]=py*N+px;hit[st[0]]=1;
    const near=(i,f)=>{const x=i%N;if(x)f(i-1);if(x<N-1)f(i+1);if(i>=N)f(i-N);if(i<Z-N)f(i+N)};
    const step=j=>{if(hit[j])return;hit[j]=1;if(walls[j])edge.push(j);else st[n++]=j};
    while(n)near(st[--n],step);
    for(let t=0;t<4;t++){const next=[];for(const i of edge)near(i,j=>{if(!hit[j]&&walls[j]){hit[j]=1;next.push(j)}});edge=next} // tuck the colour under the line
    const d=g.getImageData(0,0,N,M),u=new Uint32Array(d.data.buffer),c=[1,3,5].map(q=>parseInt(ink.slice(q,q+2),16)),v=mode=="rub"?0:(255<<24|c[2]<<16|c[1]<<8|c[0])>>>0;
    for(let i=0;i<Z;i++)if(hit[i])u[i]=v;
    g.putImageData(d,0,0);
  }
  let grab=null;
  cv.onpointerdown=e=>{if(!e.isPrimary)return;pop.hidden=true;cv.setPointerCapture(e.pointerId);if(mode=="pan"){grab=[e.clientX,e.clientY,ox,oy];return}start=last=at(e);far=0;snap();a.used=true};
  cv.onpointermove=e=>{if(grab){ox=grab[2]+(e.clientX-grab[0])/scale;oy=grab[3]+(e.clientY-grab[1])/scale;place();return}if(!last||mode=="stamp")return;const l=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const x of l.length?l:[e]){const p=at(x);if(far||Math.hypot(p[0]-start[0],p[1]-start[1])>20/z)dab(p)}};
  cv.onpointerup=e=>{if(grab){grab=null;return}if(!last)return;if(mode=="stamp")press(at(e));else if(!far)fill(...start);last=null;fx(mode=="rub"?"soft":mode=="stamp"?"snap":"paint");keep();done()};
  cv.onpointercancel=()=>{grab=null;if(last&&!far)undo.pop();last=null;if(far)keep()};
  // arrows move a pointer over the picture and Enter colours the shape under it. At the edge of the picture the arrow goes on to the tools.
  const aim=document.createElement("i");aim.className="aim";sheet.append(aim);let ax=N/2,ay=M/2;
  const aimAt=()=>{
    aim.style.left=ax/N*100+"%";aim.style.top=ay/M*100+"%";aim.style.scale=1/z;aim.style.setProperty("--dot",ink);
    if(z>1){const px=ax/N*sw*z,py=ay/M*sh*z,near=(o,p,s)=>Math.max(s*.2-p,Math.min(s*.8-p,o));ox=near(ox,px,pw);oy=near(oy,py,ph);place()}
  };
  cv.tabIndex=0;cv.onfocus=()=>{sheet.classList.toggle("aiming",cv.matches(":focus-visible"));aimAt()};cv.onblur=()=>sheet.classList.remove("aiming");
  cv.onkeydown=e=>{
    const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],q=N/(e.repeat?22:32)/z;
    if(d){const nx=Math.max(N*.01,Math.min(N*.99,ax+d[0]*q)),ny=Math.max(M*.01,Math.min(M*.99,ay+d[1]*q));if(nx==ax&&ny==ay)return;e.preventDefault();sheet.classList.add("aiming");ax=nx;ay=ny;aimAt();return}
    if(e.key!="Enter"&&e.key!=" "||e.repeat||!a.walls)return;
    e.preventDefault();if(mode=="pan")mode="paint";snap();a.used=true;if(mode=="stamp")press([ax,ay]);else fill(ax,ay);fx(mode=="rub"?"soft":mode=="stamp"?"snap":"paint");keep();done();
  };
  const use=c=>{ink=c;if(!recent.includes(c))recent=[c,...recent].slice(0,4);if(mode=="rub"||mode=="pan")mode="paint"};
  const chip=(c,n)=>`<button class="paint${c==ink&&mode!="rub"&&mode!="pan"?" on":""}" data-c="${c}" aria-label="${n}"><i style="background:${c}"></i></button>`,nameOf=c=>PAINT.find(x=>x[1]==c)[0];
  const mark1=k=>`<svg class="i" viewBox="0 0 100 100" aria-hidden="true"><path d="${STAMPS[k]}" fill="${ink}" stroke="#1f2a5a" stroke-width="4"/></svg>`;
  function tools(){
    box.innerHTML=recent.map(c=>chip(c,nameOf(c))).join("")+`<button class="paint pots" aria-label="All colours"><i class="wheel"></i></button><button class="paint size" aria-label="Brush size ${size+1} of 3"><i><b style="width:${[14,28,46][size]}px;height:${[14,28,46][size]}px;background:${ink}"></b></i></button><button class="paint stamps${mode=="stamp"?" on":""}" aria-label="Stamps"><i>${mark1(stamp)}</i></button><button class="paint rub${mode=="rub"?" on":""}" aria-label="Rubber"><i>${tool("rub")}</i></button><button class="paint undo" aria-label="Undo"><i>${tool("undo")}</i></button><button class="paint pan${mode=="pan"?" on":""}${z==1?" off":""}" aria-label="Move the picture"><i>${tool("pan")}</i></button><button class="paint hidet" aria-label="Hide the tools"><i>${tool("hide")}</i></button>`;
    $$("[data-c]",box).forEach(b=>b.onclick=()=>{use(b.dataset.c);pop.hidden=true;tools()});
    $(".pots",box).onclick=()=>open(PAINT.map(([n,c])=>chip(c,n)).join(""),"[data-c]",b=>use(b.dataset.c));
    $(".size",box).onclick=()=>{size=(size+1)%3;tools()};
    $(".stamps",box).onclick=()=>open(Object.keys(STAMPS).map(x=>`<button class="paint" data-s="${x}" aria-label="${x} stamp"><i>${mark1(x)}</i></button>`).join(""),"[data-s]",b=>{stamp=b.dataset.s;mode="stamp"});
    $(".rub",box).onclick=()=>{mode=mode=="rub"?"paint":"rub";pop.hidden=true;tools()};
    $(".pan",box).onclick=()=>{if(z==1){anim(more,"hopper");return}mode=mode=="pan"?"paint":"pan";tools()};
    $(".undo",box).onclick=()=>{const d=undo.pop();if(!d){anim($(".undo",box),"wig");return}g.putImageData(d,0,0);fx("soft");keep()};
    $(".hidet",box).onclick=()=>{pop.hidden=true;bare=true;lay()};
  }
  function open(html,q,pick){if(!pop.hidden&&pop.dataset.q==q){pop.hidden=true;return}pop.dataset.q=q;pop.classList.toggle("five",q=="[data-s]");pop.innerHTML=html;pop.hidden=false;$$(q,pop).forEach(b=>b.onclick=()=>{pick(b);pop.hidden=true;tools()})}
  less.onclick=()=>zoom(-1);more.onclick=()=>zoom(1);showt.onclick=()=>{bare=false;lay()};
  again.onclick=()=>{pop.dataset.q="again";pop.classList.remove("five");pop.innerHTML='<p class="sure"><b>Start this picture again?</b></p><button class="line no">Keep it</button><button class="line red yes">Start again</button>';pop.hidden=false;
    $(".no",pop).onclick=()=>pop.hidden=true;$(".yes",pop).onclick=()=>{snap();g.clearRect(0,0,N,M);a.used=true;a.dirty=a.full=false;try{localStorage.removeItem(PKEY(k))}catch(e){}bank();pop.hidden=true}};
  redraw=lay;lay();tools();ask(first,"i-colour",...(clip?[clip]:[]));
}});
/* finish the second animal so that it matches the first */
const SHAPES={round:'<circle cx="50" cy="50" r="40" fill="#d0342c"/>',square:'<rect x="13" y="13" width="74" height="74" rx="8" fill="#4a90e2"/>',tri:'<path d="M50 10L92 84H8Z" fill="#23875a" stroke="#23875a" stroke-width="6" stroke-linejoin="round"/>'};
const TWINS={fish:[[70,80],[116,80],[162,80]],butterfly:[[56,72],[120,80],[184,72]],tortoise:[[56,88],[106,56],[156,88]]};
const twin=k=>({title:"Make them match",draw(m,done,first){
  const want=mix(Object.keys(SHAPES)),tray=mix(want);
  const draw=()=>`<svg viewBox="0 0 240 150" aria-hidden="true">${P["tw-"+k]}</svg>`,at=([x,y])=>`left:${x}px;top:${y}px`,sh=x=>`<svg viewBox="0 0 100 100" aria-hidden="true">${SHAPES[x]}</svg>`;
  m.innerHTML=`<div class="twin">${draw()}${want.map((x,i)=>`<i class="spot" style="${at(TWINS[k][i])}">${sh(x)}</i>`).join("")}</div><div class="twin">${draw()}${want.map((x,i)=>`<i class="spot empty" style="${at(TWINS[k][i])}"></i>`).join("")}</div><div class="row">${tray.map(x=>`<button class="white shape" aria-label="${{round:"circle",square:"square",tri:"triangle"}[x]}">${sh(x)}</button>`).join("")}</div>`;
  const gaps=$$(".empty",m),full=g=>g.classList.contains("full");
  function put(b,x,i){
    if(i<0||full(gaps[i]))return;if(want[i]!=x){anim(b,"wig");fx("soft");return}
    gaps[i].innerHTML=sh(x);gaps[i].classList.add("full");b.classList.add("used");fx("snap");burst(gaps[i],4);
    if(gaps.every(full)){$$(".twin",m).forEach(t=>anim(t,"hopper"));play("pip-did");done()}
  }
  $$(".shape",m).forEach((b,n)=>draggable(b,()=>put(b,tray[n],gaps.findIndex(g=>!full(g))),e=>put(b,tray[n],gaps.findIndex(g=>inside(e,g,14)))));
  ask(first,"i-twin");
}});
/* the name typed on the parent page; it is never said aloud and never leaves this device */
const myName=()=>({title:"My name",draw(m,done,first){
  const n=[...save.name];let i=0;
  m.innerHTML=`<div class="namerow" style="--h:${Math.min(56,Math.floor(330/n.length*1.5))}px">${n.map(c=>`<span>${L(c)}</span>`).join("")}</div><div class="namebox"></div>`;
  const row=$(".namerow",m),box=$(".namebox",m),g=$$("span",row);
  (function next(){
    g.forEach((x,k)=>x.className=k<i?"did":k==i?"now":"");
    if(i==n.length){box.innerHTML=pic("pip-cheer","cheerbig");burst(box,9);play("pip-did");done();return}
    traceIn(box,n[i],()=>{i++;setTimeout(()=>{if(m.isConnected)next()},750)});
  })();
  ask(first,"i-name");
}});
/* stickers of the pictures the child has found */
/* My scrapbook: the flowers grown so far, and the pictures found for each sound. It opens from Talk with Pip. */
let leaveBook=null;const scrapbook=f=>{leaveBook=f;things()};
function things(){
  hush();goBack=leaveBook;redraw=null;dress("page");const list=SOUNDS.filter(c=>hunt(c).length>1&&(reached(c)||(save.found[c]||[]).length)),grown=save.garden;
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><h1>My scrapbook</h1></div><div class="parent book">${treasures()}${grown.length?`<div class="mygarden">${grown.map((w,i)=>`<button class="pot grown" data-w="${w}" aria-label="${w}, flower"><svg class="fl" viewBox="0 0 100 100" aria-hidden="true">${flower(PETALS[i%PETALS.length])}</svg><span class="lbl"><span class="word k${w.length>4?5:w.length>3?4:3}">${W(w)}</span></span></button>`).join("")}</div>`:""}${list.map(c=>`<div class="leaf"><button class="leafl" data-c="${c}" aria-label="Letters ${show(c)}">${L(show(c))}</button><div class="stickers">${hunt(c).map(x=>(save.found[c]||[]).includes(x)?`<button class="sticker" data-w="${x}" aria-label="${x}">${pic(x)}</button>`:'<i class="blank"></i>').join("")}</div></div>`).join("")}</div>`;
  $(".back").onclick=()=>leaveBook();$$(".grown").forEach(b=>b.onclick=()=>{anim($(".fl",b),"hopper");play("w-"+b.dataset.w)});
  $$(".sticker").forEach(b=>b.onclick=()=>play("w-"+b.dataset.w));$$(".leafl").forEach(b=>b.onclick=()=>{anim(b,"hopper");play("@"+b.dataset.c)});
  play("i-book");
}

/* ---------- Play and Colour ---------- */
/* games use only the letters and words the child has reached */
const reached=id=>save.open||save.done.includes(id)||!!save.known[id]||id==nowStop();
const uniq=a=>[...new Set(a)];
/* oo and th are written the same for two sounds, so games use only one of each */
const letters=()=>uniq([...FIRST.filter(reached),...(reached("at")?["c","h","b","r","m"]:[]),...NEWS.filter(c=>reached(c)&&c!="oo2"&&c!="th2")]);
const hunted=()=>SOUNDS.filter(c=>reached(c)&&hunt(c).length>2);
/* mostly the newest sounds, with some older ones */
const fresher=(l,n)=>{const a=l.slice(-10),o=pickN(a,Math.ceil(n*.7));return mix([...o,...pickN(l.filter(x=>!o.includes(x)),n-o.length)])};
const words=()=>{const l=[...FIRST.filter(reached),...(reached("at")?["c","h","b","r","m"]:[])];return uniq([...[...READ,...AT].filter(w=>[...w].every(c=>l.includes(c))),...Object.values(STOP).filter(x=>reached(x.id)).flatMap(x=>x.words.filter(w=>P[w]&&fits(x,w)))])};
const readWords=()=>uniq([...FIRSTGARDEN.filter(w=>[...w].every(reached)),...Object.values(STOP).filter(x=>reached(x.id)).flatMap(x=>x.words.filter(w=>fits(x,w)))]);
/* when some letters were skipped, a word may still hold one that is new */
const fits=(x,w)=>save.done.includes(x.id)||units(w).every(u=>u.s==x.says||u.s==x.id||taught(u));
/* "sat" shows a cat on a mat, so it is never next to those two */
const wordSet=n=>{let l=apart(fresher(words(),14));if(l.slice(0,n).includes("sat")||l.length<=n)l=l.filter(w=>w!="sat"||!(l.includes("cat")||l.includes("mat")));return l.slice(0,n)};
const snapGame=()=>({title:"Snap",draw(m,done,first){
  const pool=fresher(letters(),8);let a=pickN(pool,1)[0],b,n=0,run=0;
  m.innerHTML='<div class="row"><div class="white scard"></div><button class="white scard deck"></button></div><button class="snapb">snap!</button><div class="dots"></div>';
  const A=$(".scard",m),D=$(".deck",m);
  const next=()=>{const other=pool.filter(x=>x!=a);b=run>=2||Math.random()<.4?a:pickN(other,1)[0];run=b==a?0:run+1;turn()};
  const turn=()=>{A.innerHTML=L(show(a));D.innerHTML=L(show(b));D.dataset.same=a==b?1:0;D.setAttribute("aria-label","Letters "+show(b)+", tap for the next card");$(".dots",m).innerHTML=[0,1,2,3].map(i=>i<n?pic("star"):"<i></i>").join("")};
  D.onclick=()=>{if(a==b){anim(D,"wig");anim($(".snapb",m),"hopper");fx("soft");return}next();anim(D,"pop")};
  $(".snapb",m).onclick=()=>{
    if(a!=b){anim(D,"wig");fx("soft");return}
    play("@"+a);fx("snap");burst(D);n=Math.min(4,n+1);a=pickN(pool.filter(x=>x!=a),1)[0];if(n==4)done();next();
  };
  next();ask(first,"i-snap");
}});
const pairs=n=>({title:"Find the pairs",draw(m,done,first){
  const ws=wordSet(n),cards=mix(ws.flatMap(w=>[[w,0],[w,1]]));let up=[],left=ws.length;
  m.innerHTML=`<div class="mem">${cards.map(([w,k],i)=>`<button class="white mc" data-w="${w}" data-k="${k}" aria-label="Card ${i+1}"></button>`).join("")}</div>`;
  const face=(b,on)=>{const{w,k}=b.dataset;b.classList.toggle("up",on);b.innerHTML=on?(k=="0"?`<span class="word k${w.length>4?5:w.length>3?4:3}">${W(w)}</span>`:pic(w)):pic("pip-sit","back")};
  const all=$$(".mc",m);all.forEach(b=>face(b,false));
  all.forEach(b=>b.onclick=()=>{
    if(b.classList.contains("ok")){play("w-"+b.dataset.w);return}
    if(up.length==2){up.forEach(x=>face(x,false));up=[]} // the last two turn back when the child is ready
    if(up.includes(b))return;
    face(b,true);anim(b,"pop");up.push(b);play("w-"+b.dataset.w);
    if(up.length<2)return;
    if(up[0].dataset.w==up[1].dataset.w){up.forEach(x=>{x.classList.add("ok");burst(x,4)});fx("snap");up=[];if(!--left)done()}else{up.forEach(x=>anim(x,"wig"));fx("soft")}
  });
  ask(first,"i-match2");
}});
const popGame=()=>({title:"Pop the bubble",draw(m,done,first){
  const pool=fresher(letters(),4);let t=pool[0],n=0;const at=[];
  m.innerHTML=`<button class="round cue popcue"></button><div class="bubbles still">${[0,1,2,3,4,5,6,7,8].map(i=>`<button class="bub b${i%3}" style="left:${i%3*110+6}px;top:${(i/3|0)*116+8}px"></button>`).join("")}</div>`;
  const bs=$$(".bub",m),cue=$(".popcue",m);
  const put=(i,c)=>{at[i]=c;bs[i].innerHTML=L(show(c));bs[i].setAttribute("aria-label","Letters "+show(c));bs[i].dataset.c=c};
  const aim=()=>{const quiet=!save.sound||!recorded[t];cue.innerHTML=quiet?L(show(t)):I.ear;cue.dataset.t=t;cue.setAttribute("aria-label",quiet?"Find "+show(t):"Hear the sound again")};
  const spare=()=>{while(at.filter(c=>c==t).length<2){const i=pickN(at.map((c,i)=>c!=t?i:-1).filter(i=>i>=0),1)[0];put(i,t);anim(bs[i],"pop")}};
  bs.forEach((b,i)=>{put(i,pool[i%pool.length]);b.onclick=()=>{
    if(at[i]!=t){anim(b,"wig");fx("soft");mark(t,false);play("@"+t);return}
    burst(b,5);fx("snap");mark(t,true);n++;put(i,pickN(pool,1)[0]);anim(b,"pop");
    if(n==6)done();if(n%2==0&&pool.length>1){t=pickN(pool.filter(c=>c!=t),1)[0];aim()}spare();play("@"+t);
  }});
  mix(bs.map((_,i)=>at[i])).forEach((c,i)=>put(i,c));aim();spare();cue.onclick=()=>play("@"+t);ask(first,"i-pop","@"+t);
}});
/* a picture cut into pieces that click together; art is drawn in a 264 box */
let jigN=0;
function jigsaw(m,cols,rows,art,end){
  const S=264,w=S/cols,h=S/rows,B=26,k=cols*rows==4?.42:.5,id="j"+(++jigN),n=cols*rows;
  // the side between two pieces has one bump, so both pieces share the same line
  const side=(x1,y1,x2,y2,bump)=>{const p=(t,o)=>(x1+(x2-x1)*t+(y1==y2?0:o))+" "+(y1+(y2-y1)*t+(y1==y2?o:0));return bump?`L${p(.38,0)}C${p(.26,bump*30)} ${p(.74,bump*30)} ${p(.62,0)}L${p(1,0)}`:`L${p(1,0)}`};
  const shape=i=>{const c=i%cols,r=i/cols|0,x=c*w,y=r*h,v=q=>(q+r)%2?1:-1,z=q=>(q+c)%2?1:-1;
    return`M${x} ${y}`+side(x,y,x+w,y,r?z(r):0)+side(x+w,y,x+w,y+h,c<cols-1?v(c+1):0)+side(x+w,y+h,x,y+h,r<rows-1?z(r+1):0)+side(x,y+h,x,y,c?v(c):0)+"Z"};
  const piece=(i,kk)=>{const c=i%cols,r=i/cols|0;return`<svg style="width:${(w+2*B)*kk}px;height:${(h+2*B)*kk}px" viewBox="${c*w-B} ${r*h-B} ${w+2*B} ${h+2*B}" aria-hidden="true"><clipPath id="${id}-${i}-${kk==1?1:0}"><path d="${shape(i)}"/></clipPath><g clip-path="url(#${id}-${i}-${kk==1?1:0})"><rect width="264" height="264" fill="#fff"/>${art}</g><path d="${shape(i)}" fill="none" stroke="#fff" stroke-width="3"/><path d="${shape(i)}" fill="none" stroke="#1f2a5a" stroke-width="1.2"/></svg>`};
  let order=mix([...Array(n).keys()]);while(order.every((x,i)=>x==i))order=mix(order);
  m.innerHTML=`<div class="board"><svg class="ghost" viewBox="0 0 264 264" aria-hidden="true">${art}</svg>${[...Array(n).keys()].map(i=>`<button class="cell" data-i="${i}" style="left:${i%cols*w}px;top:${(i/cols|0)*h}px;width:${w}px;height:${h}px" aria-label="Space ${i+1}"></button>`).join("")}</div><div class="bits" style="--up:${1/k}">${order.map(i=>`<button class="bit" data-i="${i}" aria-label="Piece ${i+1}">${piece(i,k)}</button>`).join("")}</div>`;
  const board=$(".board",m),cells=$$(".cell",m),bits=$$(".bit",m);let sel=null,left=n;
  const choose=b=>{sel=b;bits.forEach(x=>x.classList.toggle("sel",x==b))};
  function put(b,i){
    if(i<0||cells[i].classList.contains("full"))return;
    if(+b.dataset.i!=i){anim(b,"wig");fx("soft");choose(null);return}
    const d=document.createElement("div");d.className="set";d.style.left=i%cols*w-B+"px";d.style.top=(i/cols|0)*h-B+"px";d.innerHTML=piece(i,1);board.append(d);
    cells[i].classList.add("full");b.classList.add("used");choose(null);fx("snap");burst(cells[i],4);
    if(!--left){board.innerHTML=`<svg viewBox="0 0 264 264" aria-hidden="true">${art}</svg>`;board.classList.add("whole");anim(board,"hopper");end()}
  }
  bits.forEach(b=>draggable(b,()=>choose(b),e=>{const r=board.getBoundingClientRect(),x=(e.clientX-r.left)/scale,y=(e.clientY-r.top)/scale;if(x<-20||y<-20||x>S+20||y>S+20)return;put(b,Math.max(0,Math.min(cols-1,x/w|0))+cols*Math.max(0,Math.min(rows-1,y/h|0)))}));
  cells.forEach((c,i)=>c.onclick=()=>sel&&put(sel,i));
}
const HUES=["#cdebf7","#ffe9a8","#d6f0c4","#fbd5dc"];
const backdrop=i=>`<rect width="264" height="264" fill="${HUES[i%4]}"/><circle cx="36" cy="36" r="62" fill="#fff" opacity=".55"/><circle cx="236" cy="226" r="74" fill="#fff" opacity=".45"/><path d="M0 214Q66 190 132 214T264 214V264H0Z" fill="${["#8fd06a","#f3b562","#6cc4e8","#a06cd5"][i%4]}"/>`;
const picJig=(w,n)=>({title:"Picture puzzle",draw(m,done,first){
  const i=w.length+w.charCodeAt(0);
  jigsaw(m,n==4?2:3,2,backdrop(i)+`<svg x="26" y="26" width="212" height="212" viewBox="0 0 100 100">${P[w]}</svg>`,()=>{$(".bits",m).innerHTML=`<button class="white pword" aria-label="Hear ${w}">${I.ear}<span class="word k${w.length>4?5:w.length>3?4:3}">${W(w)}</span></button>`;$(".pword",m).onclick=()=>play("w-"+w);play("w-"+w);done()});
  ask(first,"i-jig");
}});
const letterJig=(c,i)=>({title:"Letter puzzle",draw(m,done,first){
  const t=show(c),[gw,st]=glyph(t),[y0,h]=span(t),k=Math.min(2.1,236/gw,236/h);
  jigsaw(m,2,2,backdrop(i)+`<g transform="translate(${132-gw*k/2} ${132-(y0+h/2)*k}) scale(${k})" fill="none" stroke="${/^[aeiou]/.test(t)?"#d0342c":"#1f2a5a"}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"><path d="${st.join("")}"/></g>`,()=>{$(".bits",m).innerHTML=`<button class="white pword living" aria-label="Hear ${t}">${L(t)}</button>`;$(".pword",m).onclick=()=>play("@"+c);play("@"+c);done()});
  ask(first,"i-ljig");
}});
/* lead Pip through the paths to the picture of an everyday word. The child hears the word, and also sees it when they know all its sounds. */
const COMMON="cat dog cow duck fish bird bee horse sheep pig egg apple cake bread cheese ball book cup spoon bed chair hat sock shoe car bus train boat bike sun moon star rain tree house key clock hand foot nose baby bath shirt bag box kite".split(" ");
const NEARLY=["bird duck","sock shoe foot","car bus","cake bread cheese"].map(l=>l.split(" ")),mixup=(a,b)=>alike(a,b)||NEARLY.some(l=>l.includes(a)&&l.includes(b)); // never side by side
const maze=good=>({title:"Finger maze",draw(m,done,first){
  const C=5,R=4,Z=64,T=76,open=new Set(),key=(a,b)=>a<b?a+"-"+b:b+"-"+a,seen=new Set();
  (function dig(i){seen.add(i);const x=i%C,y=i/C|0;for(const j of mix([x?i-1:-1,x<C-1?i+1:-1,y?i-C:-1,y<R-1?i+C:-1]))if(j>=0&&!seen.has(j)){open.add(key(i,j));dig(j)}})(C*R-3);
  const ends=mix(mix(COMMON).reduce((o,w)=>o.length>2||o.some(x=>x==w||mixup(x,w))?o:[...o,w],[good])),door=[0,2,4]; // goals sit above these cells: 100, 102, 104
  door.forEach(x=>open.add(key(x,100+x)));
  const xy=i=>i>=100?[(i-100+.5)*Z,T/2]:[(i%C+.5)*Z,T+((i/C|0)+.5)*Z],line=[...open].map(e=>{const[a,b]=e.split("-").map(Number);return`M${xy(a).join(" ")}L${xy(b).join(" ")}`}).join("");
  m.innerHTML=`<button class="white mcue mword" aria-label="Hear the word again">${I.ear}${!save.sound||words().includes(good)?`<span class="word k${good.length>4?5:good.length>3?4:3}">${written(good).map(x=>L(x[0])).join("")}</span>`:""}</button><div class="maze still"><svg viewBox="0 0 320 332" role="img" tabindex="0" aria-label="Lead Pip along the paths"><rect y="70" width="320" height="262" rx="24" fill="#83c456"/><path d="${line}" fill="none" stroke="#5a9a36" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/><path d="${line}" fill="none" stroke="#f7dfa5" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/><g class="mpip"><svg x="-27" y="-33" width="54" height="54" viewBox="0 0 100 100">${P["pip-hop"]}</svg></g></svg>${ends.map((e,i)=>`<div class="white goal2" data-w="${e}" style="left:${door[i]*Z-6}px">${pic(e)}</div>`).join("")}</div>`;
  const svg=$(".maze svg",m),pip=$(".mpip",m);let at=C*R-3,held=false,won=false,hop=0;
  svg.dataset.open=[...open].join();svg.dataset.goal=door[ends.indexOf(good)];
  const near=i=>[...open].map(e=>e.split("-").map(Number)).filter(e=>e.includes(i)).map(e=>e[0]==i?e[1]:e[0]);
  const set=i=>{at=i;const[x,y]=xy(i);pip.style.transform=`translate(${x}px,${y}px)`;svg.dataset.at=i;if(Date.now()-hop>140){hop=Date.now();fx("hop")}};
  function go(i){ // walk up to 4 open cells towards the finger
    let q=[[at]],been=new Set([at]);
    while(q.length){const p=q.shift(),e=p.at(-1);if(e==i){for(const s of p.slice(1)){
        if(s>=100){const g=$$(".goal2",m)[door.indexOf(s-100)],w=g.dataset.w;play("w-"+w);if(w!=good){anim(g,"wig");fx("soft");held=false;return}
          set(s);won=true;held=false;g.classList.add("ok");burst(g,8);pip.firstChild.innerHTML=P["pip-cheer"];done();return}
        set(s)}return}
      if(p.length<5)near(e).forEach(x=>{if(!been.has(x)){been.add(x);q.push([...p,x])}})}
  }
  const point=e=>{const r=$(".maze",m).getBoundingClientRect(),x=(e.clientX-r.left)/scale,y=(e.clientY-r.top)/scale,cx=Math.max(0,Math.min(C-1,x/Z|0));if(y<T-6){if(cx%2==0)go(100+cx);return}const i=cx+C*Math.max(0,Math.min(R-1,(y-T)/Z|0));if(i!=at)go(i)};
  const box=$(".maze",m);
  box.onpointerdown=e=>{if(won){const g=e.target.closest(".goal2");if(g)play("w-"+g.dataset.w);return}held=true;box.setPointerCapture(e.pointerId);point(e)};box.onpointermove=e=>{if(held&&!won)point(e)};box.onpointerup=box.onpointercancel=()=>held=false;
  // arrows: one step along the path. At the outer edge the arrow leaves the maze, so Back and the letter can be reached.
  svg.onkeydown=e=>{
    const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d||won)return;
    const x=at%C+d[0],y=(at/C|0)+d[1],to=y<0?100+x:x+C*y;if(x<0||x>=C||y>=R||y<0&&!door.includes(x))return;
    e.preventDefault();if(near(at).includes(to))go(to);else if(!e.repeat)fx("soft");
  };
  set(at);$(".mcue",m).onclick=()=>play("w-"+good);ask(first,"i-find","w-"+good);
}});
const GAMES=[
  {n:"Snap",i:()=>`<span class="two2">${L("s")}${L("s")}</span>`,ok:()=>letters().length>1,go:()=>[snapGame()]},
  {n:"Pairs",i:()=>pic("cat"),ok:()=>wordSet(3).length==3,go:()=>[pairs(3),...(wordSet(4).length==4?[pairs(4)]:[])]},
  {n:"Bubbles",i:()=>'<svg class="p" viewBox="0 0 100 100" aria-hidden="true"><circle cx="38" cy="58" r="30" fill="#bfe8f5" stroke="#4a90e2" stroke-width="4"/><circle cx="74" cy="28" r="18" fill="#fbd5dc" stroke="#e2576b" stroke-width="4"/><path d="M22 52Q24 40 36 38M64 26Q66 19 73 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',ok:()=>letters().length>1,go:()=>[popGame()]},
  {n:"Feed the letter",i:()=>`<span class="munchy">${L("a")}<i></i></span>`,ok:()=>hunted().length>1,go:()=>{const l=clear(fresher(hunted(),6));return l.length>3?[feed(l[0],l[1]),feed(l[2],l[3])]:[feed(l[0],l[1])]}},
  {n:"Letter hugs",i:()=>pic("heart"),ok:()=>reached("caps"),go:()=>{const l=mix(CAPS);return[hugs(l.slice(0,3)),hugs(l.slice(3))]}},
  {n:"Picture puzzle",i:()=>pic("puzzle"),ok:()=>words().length>0,go:()=>{const l=fresher(words(),2);return[picJig(l[0],4),picJig(l[1]||l[0],6)]}},
  {n:"Letter puzzle",i:()=>L("s"),ok:()=>true,go:()=>fresher(letters(),2).map(letterJig)},
  {n:"Finger maze",i:()=>pic("pip-hop"),ok:()=>true,go:()=>{const l=words().filter(w=>COMMON.includes(w)),a=pickN(l,1);return mix([...a,...pickN(COMMON.filter(w=>!a.includes(w)),2-a.length)]).map(maze)}}];
/* six big pictures at most on each page */
const ROOMS=[["Letters",()=>L("a"),["Snap","Pairs","Bubbles","Feed the letter","Letter hugs","Finger maze"]],["Puzzles",()=>pic("puzzle"),["Picture puzzle","Letter puzzle","Odd one out","What comes next?","Two baskets","Word ladder"]],["Adventures",()=>pic(LIVE.games?"chest":"drum"),["Treasure hunt","You choose","Word sudoku","Listen well","Practise"]],["Pip's Town",()=>pic("train"),["Word train","Lily pad river","Read and do","Pip's cafe","Sound detective","Talk with Pip"]]];let room=0;
const MOREGAMES=()=>[
  ...(LIVE.games?NEWGAMES:[]),...TOWNGAMES,
  {n:"Listen well",i:()=>`<span class="ear2">${I.ear}</span>`,ok:()=>earPairs().length>2,go:()=>[ear(fresher(earPairs(),4))]},
  {n:"Practise",i:()=>pic("star"),ok:()=>hunted().length>2,go:practise}];
function playroom(){
  hush();goBack=home;redraw=null;dress("page");const all=[...GAMES,...MOREGAMES()],list=ROOMS[room][2].map(n=>all.find(g=>g.n==n)).filter(Boolean);
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><div class="tabs three four">${ROOMS.map((r,i)=>`<button class="tab${i==room?" on":""}" data-r="${i}" aria-label="${r[0]}">${r[1]()}<span>${r[0]}</span></button>`).join("")}</div></div><div class="parent ${room==3?"townmap":"tiles"}">${list.map((g,i)=>`<button class="white tile2${g.ok()?"":" shut"}" data-i="${i}" aria-label="${g.n}${g.ok()?"":", not open yet"}">${g.i()}<span>${g.n}</span></button>`).join("")}</div>`;
  $(".back").onclick=home;$$("[data-r]").forEach(b=>b.onclick=()=>{room=+b.dataset.r;playroom();if(room==3)play("i-town")});
  $$("[data-i]").forEach(b=>b.onclick=()=>{if(b.classList.contains("shut")){anim(b,"wig");fx("soft");return}const g=list[b.dataset.i];g.open?g.open():run(g.go(),{exit:playroom,finish:()=>endScreen(playroom,false,"p-done")})});
}
function gallery(){
  hush();bank();goBack=home;redraw=null;dress("gal");const ws=words(),page=k=>({k,ok:true});
  const groups=[["Scenes",SCENES.map(page)],["Animals",ANIMALS.map(page)],["Things",THINGS.map(page)],["Words",[...READ,...AT].map(w=>({w,k:w,ok:ws.includes(w)})).sort((a,b)=>b.ok-a.ok)]];
  const list=groups.flatMap(x=>x[1]),heads=new Map(groups.map(x=>[x[1][0],x[0]])),pics=list.map(g=>picture(g.k));
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><h1>Colour</h1></div><div class="parent gallery">${unsaved()?`<p class="note fullnote">${fullNote()}</p>`:""}${list.map((g,i)=>`${heads.has(g)?`<h2>${heads.get(g)}</h2>`:""}<button class="white thumb${g.ok?"":" shut"}" data-i="${i}" aria-label="Colour ${g.w||PNAME[g.k]||g.k}${g.ok?"":", not open yet"}${pics[i]?", coloured":""}"><span class="mini">${pics[i]?`<img alt="" src="${pics[i]}">`:""}<svg class="p" preserveAspectRatio="xMidYMid slice" viewBox="${boxOf(g.k).join(" ")}" aria-hidden="true">${linesOf(g.k)}</svg></span>${g.w?`<span class="word">${W(g.w)}</span>`:`<span class="nm">${PNAME[g.k]||g.k}</span>`}${pics[i]?`<i class="did2">${pic("star")}</i>`:""}</button>`).join("")}</div>`;
  $(".back").onclick=home;$$(".mini img").forEach(o=>o.onload=()=>{if(narrow(o,list[o.closest("[data-i]").dataset.i].k))o.style.objectFit="contain"});
  $$("[data-i]").forEach(b=>b.onclick=()=>{const g=list[b.dataset.i];if(b.classList.contains("shut")){anim(b,"wig");fx("soft");return}run([colour(g.k,g.w)],{exit:gallery,finish:gallery})});
}

/* two words for the lesson, a picture word first */
const lessonWords=x=>{const p=x.words.filter(w=>P[w]),l=uniq([...p,...x.words]);return l};
function newLesson(x){
  const[a,b,c]=lessonWords(x),split=x.g[1]=="_",tr=split?[]:x.show.split(" ").map(t=>trace(t,x.id));
  if(x.more)return[same(x.id),...tr,hearWord(a),join(b),build(c||a)];
  return[hearLetter(x.id),...(MOUTHS.includes(x.id)?[mouth(x.id)]:[]),trail(x.id),...tr,...(hunt(x.id).length>1?[scene(x.id)]:[hearWord(c||a)]),join(a),build(b)];
}
const landStops=i=>ISLANDS[i].stops.map(k=>STOP[k]).filter(Boolean);
/* eight words from a land: one from each stop, then more */
const landWords=i=>{const s=landStops(i);return uniq([0,1,2].flatMap(k=>s.map(x=>lessonWords(x)[k]))).filter(Boolean).slice(0,8)};
const spot=(x,w)=>units(w).findIndex(u=>u.g==x.g||x.show.split(" ").includes(u.g));
const gaps=(i,n)=>{const s=landStops(i),known=s.map(x=>x.g);return pickN(s,n).map(x=>{const w=pickN(x.words.filter(w=>spot(x,w)>=0),1)[0];return missing(w,spot(x,w),known)})};
const drawn=i=>apart(mix(uniq(landStops(i).flatMap(x=>x.words)).filter(w=>P[w])));
/* never two that look the same (oo and oo) or sound the same (ai and ay) in one game */
const clear=l=>l.reduce((o,c)=>o.some(x=>show(x)==show(c)||saysOf(x)==saysOf(c))?o:[...o,c],[]);
function landGames(i){
  const s=landStops(i).filter(x=>!x.more&&hunt(x.id).length>2).map(x=>x.id),m=drawn(i).slice(0,3),end=[...(m.length==3?[match(m)]:[]),...gaps(i,3)];
  if(s.length<4)return end;const l=mix(s),f=clear(l);return[...l.slice(0,4).map(which),feed(f[0],f[1]),...(f.length>3?[feed(f[2],f[3])]:[]),...end];
}
function lesson(id){
  if(FIRST.includes(id))return[hearLetter(id),...(MOUTHS.includes(id)?[mouth(id)]:[]),move(id),trail(id),trace(id),scene(id)];
  if(id=="games")return[...mix(FIRST).map(which),feed("s","t"),feed("a","p"),feed("i","n")];
  if(STOP[id])return newLesson(STOP[id]);
  if(/^g\d/.test(id))return landGames(landOf(id));
  if(/^r\d/.test(id)){const i=landOf(id),l=landWords(i);return[canRead(l.slice(0,Math.ceil(l.length/2))),canRead(l.slice(Math.ceil(l.length/2)),1),sentence(i,0),sentence(i,1)]}
  if(FRESH[id])return freshScreens(FRESH[id]);
  if(TALE[id])return taleScreens(TALE[id]);
  if(id=="read")return[canRead(READ)];
  if(id=="garden")return[garden()];
  if(id=="caps")return[...CAPS.map(c=>trace(c)),hugs(["S","A","T"]),hugs(["I","P","N"])];
  if(id=="at")return[hearWord,join,find,build].flatMap(f=>AT.map(w=>f(w)));
  return[0,1,2,3].map(story);
}
function workbook(id){
  const six=FIRST,all=[...FIRST,..."chbrm"];
  const me=save.name?[myName()]:[];
  if(landOf(id)>0){const i=landOf(id),m=drawn(i).slice(0,3),x=STOP[id],known=landStops(i).map(y=>y.g);return[...(m.length==3?[match(m)]:[]),...(x?x.words.filter(w=>spot(x,w)>=0).slice(0,2).map(w=>missing(w,spot(x,w),known)):gaps(i,3)),...me]}
  return{s:()=>[colour("s"),twin("fish")],a:()=>[colour("a"),...me],t:()=>[colour("t"),twin("butterfly")],i:()=>[colour("i"),...me],
    p:()=>[colour("p"),...["sat","sit","tap"].map(w=>missing(w,0,["s","a","t","i","p"]))],
    n:()=>[colour("n"),match(["tap","pin","nap"]),...["pan","pin","nap"].map(w=>missing(w,0,six))],
    games:()=>[match(["pan","tin","tap"]),...["tap","pin","sat"].map(w=>missing(w,2,six))],
    read:()=>[match(["nap","pin","sit"]),missing("tin",0,six),missing("nap",2,six),missing("sit",1,six)],
    garden:()=>[twin("tortoise"),missing("pin",1,six),missing("sat",2,six)],caps:()=>[...me,twin("fish"),match(["sat","tin","pan"])],
    at:()=>[..."chbrm"].map(c=>trace(c)).concat(match(["cat","hat","bat"]),match(["rat","mat","cat"]),missing("cat",0,all),missing("hat",2,all),missing("bat",1,all)),
    story:()=>[match(["cat","rat","mat"]),missing("cat",1,all),missing("rat",0,all),missing("nap",1,all)]}[id]();
}
function start(id,from=path){
  paintSky(landOf(id));run(lesson(id),{exit:from,book:id,finish(){
    if(!save.done.includes(id)){save.done.push(id);store();hopFrom=id}
    endScreen(from,id,["read","at","story"].includes(id)||/^[rt]\d/.test(id)?"p-read":"p-done");
  }});
}

/* ---------- Version 7: sounds the child knows, word families, Today, stories ---------- */
const {LIVE,FAMS,DAYS,SIGHT,FRONT,PAIRS,STORIES,PATHS,NEW,MAGIC}=window.WORDS;
"i-check i-today i-swap i-front i-ear i-mouth p-today i-sight i-shelf i-fams i-odd i-next i-sort i-ladder i-sudoku i-treasure i-chest p-treasure i-choose i-new i-magic".split(" ").forEach(k=>TURNS[k]=2);
const cut=w=>{const u=w.split("-").map(x=>{const[g,s]=x.split(":");return{g,s:s||SAYS[g]||g}}),t=text(u);WORD[t]=WORD[t]||u;return t};
const kw=w=>"k"+(w.length>4?5:w.length>3?4:3),today=()=>new Date().toDateString();
/* a spelling is taught when its lesson is done, or the sound check showed that the child knows it */
const SPELL={};FIRST.forEach(c=>SPELL[c]=[c]);Object.values(STOP).forEach(x=>x.show.split(" ").forEach(g=>(SPELL[g]=SPELL[g]||[]).push(x.id)));
const passed=id=>save.open||save.done.includes(id)||!!save.known[id];
const taught=u=>{const l=(SPELL[u.g]||[]).filter(i=>i==u.s||saysOf(i)==u.s);return(l.length?l:SOUNDS.filter(i=>saysOf(i)==u.s)).some(passed)};
const readable=w=>units(w).every(taught);

/* What do you know? Hear a sound, tap its letter. Each right answer is asked once more, so a lucky tap does not count. No score is shown. */
const CHECK="a t c h b r m s p n i l d e g o f u w v j x y z".split(" "),checkLeft=()=>CHECK.slice(save.check*5).filter(c=>recorded[c]);
const checkUp=group=>({title:"What do you know?",draw(m,done,first){
  const right={},ask1=group.map(c=>[c,1]);let q=[...ask1],n=0;
  function turn(play1){
    if(!q.length){group.forEach(c=>{const k=right[c]==2;if(k)save.known[c]=1;else delete save.known[c];if(!k&&!save.done.includes(c))save.log[c]=[...(save.log[c]||[]),0].slice(-10)});save.check++;store();m.innerHTML=`<div class="fullstar">${pic("star","pop")}</div>`;done();return}
    const[c]=q[0],near={b:"dp",d:"b",p:"b",m:"n",n:"m",c:"k",i:"e",e:"i",f:"v",v:"f",w:"v",u:"o",o:"u"}[c]||"",set=mix([c,...pickN(CHECK.filter(x=>x!=c&&!near.includes(x)&&saysOf(x)!=saysOf(c)),3)]);
    m.innerHTML=`<button class="say" aria-label="Hear the sound again">${I.ear}</button><div class="grid still check">${set.map(x=>`<button class="white pick" data-c="${x}" aria-label="Letter ${x}">${L(x)}</button>`).join("")}</div><div class="dots">${group.map((_,i)=>i<Math.floor(n/2)?pic("star"):"<i></i>").join("")}</div>`;
    m.dataset.t=c;$(".say",m).onclick=()=>play("@"+c);help=["i-check","@"+c];
    $$(".pick",m).forEach(b=>b.onclick=()=>{if(m.dataset.lock)return;m.dataset.lock=1;const ok=b.dataset.c==c,again=q[0][1]==2;q.shift();anim(b,"pop");fx("snap");if(ok){right[c]=(right[c]||0)+1;if(!again)q.push([c,2]);n++}else n+=again?1:2;setTimeout(()=>{delete m.dataset.lock;if(m.isConnected)turn(true)},420)});
    if(play1)play("@"+c);
  }
  turn(false);ask(first,"i-check","@"+q[0][0]);
}});
const runCheck=(exit,after)=>{const g=checkLeft().slice(0,5);if(!g.length){save.check=5;store();return after()}run([checkUp(g)],{exit,finish:()=>endScreen(after,false,"p-done")})};

/* look at the mouth */
const MOUTHS="a e i o u p b f".split(" ");
const mouth=c=>({title:"Look and say",draw(m,done,first){
  m.innerHTML=`<button class="white act" aria-label="Hear the sound ${c}">${pic("mouth-"+c,"lips")}</button><button class="white small living" aria-label="Letter ${c}">${L(c)}</button>`;
  $$("button",m).forEach(b=>b.onclick=()=>{anim($(".lips",m),"clap",900);play("@"+c);done()});ask(first,"i-mouth","@"+c);
}});
/* two words that differ by one sound */
const earPairs=()=>PAIRS.filter(p=>P[p[1]]&&P[p[2]]&&(save.open||p[0]-1<=landOf(nowStop()||STOPS.at(-1))));
const ear=(list,title="Listen well")=>({title,draw(m,done,first){
  let n=0;
  function turn(q){
    const p=list[n],set=mix(p.slice(1)),w=pickN(set,1)[0];let miss=false,ok=false;
    m.innerHTML=`<button class="say" aria-label="Hear the word again">${I.ear}</button>${save.sound?"":`<div class="word hintw">${W(w)}</div>`}<div class="grid still">${set.map((x,i)=>`<button class="white pick" data-w="${x}" aria-label="Picture ${i+1}">${pic(x)}</button>`).join("")}</div><div class="dots">${list.map((_,i)=>i<n?pic("star"):"<i></i>").join("")}</div>`;
    m.dataset.t=w;$(".say",m).onclick=()=>play("w-"+w);help=["i-ear","w-"+w];
    $$(".pick",m).forEach(b=>b.onclick=()=>{
      play("w-"+b.dataset.w);if(ok)return;
      if(b.dataset.w!=w){anim(b,"wig");fx("soft");if(!miss)note2(p,0);miss=true;setTimeout(()=>m.isConnected&&!ok&&play("w-"+w),900);return}
      ok=true;if(!miss)note2(p,1);b.classList.add("ok");burst(b);n++;$(".dots",m).innerHTML=list.map((_,i)=>i<n?pic("star"):"<i></i>").join("");
      if(n==list.length)done();else setTimeout(()=>m.isConnected&&turn(true),1100);
    });
    if(q)play("w-"+w);
  }
  turn(false);ask(first,"i-ear","w-"+m.dataset.t);
}});
const note2=(p,v)=>{const k=p[1]+"|"+p[2];save.pairs[k]=[...(save.pairs[k]||[]),v].slice(-6);store()};
/* the child says the word; the grown-up taps "good" or "again" */
const sayIt=w=>({title:"Say it",draw(m,done){
  m.innerHTML=`<button class="white pic" aria-label="Hear ${w}">${face(w)}</button><div class="word plainw">${W(w)}</div><div class="row"><button class="line sayb again">again</button><button class="line sayb good">good</button></div>`;
  $(".pic",m).onclick=()=>play("w-"+w);$(".again",m).onclick=()=>play(...units(w).map(u=>"@"+u.s),"w-"+w);
  $(".good",m).onclick=()=>{burst($(".pic",m),9);fx("star");done()};help=["w-"+w];play("w-"+w);
}});

/* Word families */
const used={},FAM=FAMS.flatMap((g,group)=>g[2].map(([r,ws,mid])=>{const n=used[r]=(used[r]||0)+1;return{id:r+(n>1?n:""),r,words:ws.split(" ").map(cut),mid:!!mid,group}}));
const FAMOF=id=>FAM.find(f=>f.id==id),TEN=DAYS.map(d=>({...FAMOF(d[0]),card:d[1],f:FAMOF(d[0])}));
const famWords=f=>f.words.filter(readable),famOpen=f=>save.open||famWords(f).length>=Math.min(3,f.words.length);
/* the word with its pattern in red */
const lit=(w,f)=>{const s=new Set();if(!f.mid)for(let i=w.length-f.r.length;i<w.length;i++)s.add(i);else for(const part of f.r.includes(" ")&&f.r!="ie y"?f.r.split(" "):[f.r=="ie y"?(w.includes("ie")?"ie":"y"):f.r]){const i=part=="e"?w.length-1:w.indexOf(part);if(i>=0)for(let k=0;k<part.length;k++)s.add(i+k)}return s};
const FW=(w,f)=>{const s=lit(w,f);return`<span class="word fw ${kw(w)}">${[...w].map((c,i)=>`<span${s.has(i)?' class="end"':""}>${L(c)}</span>`).join("")}</span>`};
/* the pattern on its own, large and red. It speaks when a clip says exactly this pattern. */
const SAIDPAT="at in it ox and ink eat out ate oil".split(" "); // these patterns are words too, with a clip that says them the same way
const patParts=f=>f.r=="ie y"?["ie"," ","y"]:f.r.includes(" ")?f.r.replace(" ","_").split(""):[...f.r];
const patClip=f=>{const w=f.words[0],s=lit(w,f);let at=0;const tail=[];for(const u of units(w)){const len=u.g[1]=="_"?1:u.g.length;if(s.has(at))tail.push(u.s);at+=len}
  if(tail.length==1&&f.r!="ie y")return"@"+tail[0];return SAIDPAT.includes(f.r)?"w-"+f.r:""};
const pattern=f=>`<button class="pat${f.r.length>2?" long":""}" data-c="${patClip(f)}" aria-label="${f.r.replace(" "," and ")}"><span class="end">${patParts(f).map(c=>c=="_"?'<i class="us"></i>':c==" "?'<i style="width:14px"></i>':L(c)).join("")}</span></button>`;
const famRead=(f,line="i-read",list)=>({title:"Read the words",draw(m,done,first){
  const ws=list||famWords(f).slice(0,6);let left=ws.length;
  m.innerHTML=`<div class="famw">${f.r?pattern(f):""}<div class="fcards n${ws.length}">${ws.map(w=>`<button class="white fcard" data-w="${w}" aria-label="${w}"><span class="fpic"></span>${FW(w,f)}</button>`).join("")}</div></div>`;
  if(f.r)$(".pat",m).onclick=e=>{const b=e.currentTarget;anim(b,"pop");if(b.dataset.c)play(b.dataset.c)};
  $$(".fcard",m).forEach(b=>b.onclick=()=>{const w=b.dataset.w;if(!b.classList.contains("on")){b.classList.add("on");$(".fpic",b).innerHTML=P[w]?pic(w):I.ear;burst(b,4);if(!--left)done()}anim(b,"pop");play("w-"+w)});
  ask(first,line);
}});
/* the end stays, the first sound changes */
const onset=(w,f)=>w.slice(0,w.length-f.r.length);
const swapWords=f=>f.mid?[]:famWords(f).filter(w=>onset(w,f)).slice(0,6);
const swap=f=>({title:"Swap the first sound",draw(m,done,first){
  const all=swapWords(f),list=mix(all).sort((a,b)=>!!P[b]-!!P[a]).slice(0,4);let n=0;
  function turn(q){
    const w=list[n],set=mix([w,...pickN(all.filter(x=>x!=w),2)]);let ok=false,miss=false;
    m.innerHTML=`<button class="white pic" aria-label="Hear the word">${face(w)}</button><div class="miss swapw"><div class="gap wide"></div><span class="end">${[...f.r].map(L).join("")}</span></div><div class="row">${set.map(x=>`<button class="white tile" data-w="${x}" aria-label="Letters ${onset(x,f)}">${L(onset(x,f))}</button>`).join("")}</div><div class="dots">${list.map((_,i)=>i<n?pic("star"):"<i></i>").join("")}</div>`;
    m.dataset.t=w;$(".pic",m).onclick=()=>play("w-"+w);help=["i-swap","w-"+w];
    const gap=$(".gap",m);
    $$(".tile",m).forEach(b=>draggable(b,()=>put(b),e=>inside(e,gap,30)&&put(b)));
    function put(b){
      if(ok)return;const x=b.dataset.w,s=units(w)[0].s;
      if(x!=w){anim(b,"wig");fx("soft");play("w-"+x);if(!miss){mark(s,false);save.miss[f.id]=(save.miss[f.id]||0)+1;store()}miss=true;return}
      ok=true;mark(s,true);gap.innerHTML=L(onset(w,f));gap.classList.add("full");b.classList.add("used");anim($(".swapw",m),"pop");burst(gap);fx("snap");play("w-"+w);n++;
      if(n==list.length)done();else setTimeout(()=>m.isConnected&&turn(true),1300);
    }
    if(q)setTimeout(()=>m.isConnected&&!speaking()&&play("w-"+w),250);
  }
  turn(false);ask(first,"i-swap","w-"+m.dataset.t);
}});
/* one more sound at the front: top, stop */
const front=(a,b)=>({title:"Add a sound",draw(m,done,first){
  const add=b.slice(0,b.length-a.length),set=mix([add,...pickN(["b","t","s","p","c","g","f"].filter(c=>c!=add&&!["bl","tr","st","pl","cl","gr","fr","br","sl","sw","sn","sm","sp","cr","gl","fl"].includes(c+a[0])),1)]);let ok=false;
  m.innerHTML=`<div class="row"><button class="white pick one" aria-label="${a}">${face(a)}</button><button class="white pick two3 shutp" aria-label="Hear the new word">${face(b)}</button></div><div class="miss"><div class="gap"></div>${[...a].map(L).join("")}</div><div class="row">${set.map(x=>`<button class="white tile" data-g="${x}" aria-label="Letters ${x}">${L(x)}</button>`).join("")}</div>`;
  m.dataset.t=add;$(".one",m).onclick=()=>play("w-"+a);$(".two3",m).onclick=()=>play("w-"+b);const gap=$(".gap",m);
  $$(".tile",m).forEach(t=>{const put=()=>{if(ok)return;if(t.dataset.g!=add){anim(t,"wig");fx("soft");play("w-"+b);return}
    ok=true;gap.innerHTML=L(add);gap.classList.add("full");t.classList.add("used");$(".two3",m).classList.remove("shutp");burst($(".two3",m));fx("snap");play(...units(b).map(u=>"@"+u.s),"w-"+b);done()};draggable(t,put,e=>inside(e,gap,30)&&put())});
  ask(first,"i-front","w-"+a,"w-"+b);
}});
/* pairs inside one family, such as rim and trim */
const famFront=f=>{const ws=f.mid?[]:famWords(f);for(const b of ws)for(const a of ws)if(a!=b&&b.endsWith(a)&&units(b).length==units(a).length+1)return[a,b];return null};
const famGame=(f,n=0)=>{const ws=famWords(f),d=apart(mix(ws.filter(w=>P[w])));const l=[()=>d.length>2&&match(d.slice(0,3)),()=>build((d[0]||ws[0]))];if(LIVE.games)l.unshift(()=>oddFor(f));return l[n%l.length]()||build(d[0]||ws[0])};
function famLesson(f,line){
  const ws=famWords(f),fr=famFront(f),sw=swapWords(f).length>2;
  return[famRead(f,line),...(sw?[swap(f)]:[missingIn(ws[0],f),missingIn(ws[1]||ws[0],f)]),...(fr?[front(...fr)]:[]),famGame(f,save.fams[f.id]||0)];
}
const missingIn=(w,f)=>{const s=[...lit(w,f)][0]||0;let at=0,n=0;units(w).some((u,i)=>{const len=u.g[1]=="_"?1:u.g.length;at=i;n+=len;return n>s});return missing(w,at,SOUNDS.filter(c=>passed(c)&&!STOP[c]?.more).map(show))};
/* sounds and pairs that needed another try lately */
const weak=()=>SOUNDS.filter(c=>reached(c)&&(save.log[c]||[]).includes(0)&&hunt(c).length>2).map(c=>[c,save.log[c].filter(x=>!x).length/save.log[c].length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
const weakPairs=()=>earPairs().filter(p=>(save.pairs[p[1]+"|"+p[2]]||[]).at(-1)===0);
const review=n=>{const p=weakPairs().slice(0,2),s=weak().slice(0,n-(p.length?1:0));return[...s.map(which),...(p.length?[ear(p)]:[])]};
const practise=()=>{const l=review(5),w=words();return[...(l.length?l:pickN(hunted(),3).map(which)),...(w.length?[sayIt(pickN(w,1)[0])]:[])]};
/* Today's 5 minutes: look back, one word family, one short game */
const dayFams=()=>LIVE.fams=="all"?[...TEN.map(t=>t.f),...FAM.filter(f=>!TEN.some(t=>t.id==f.id))]:TEN.map(t=>t.f);
const todayFam=()=>{const l=dayFams().filter(famOpen);return l.find(f=>!save.fams[f.id])||l.sort((a,b)=>(save.miss[b.id]||0)-(save.miss[a.id]||0)||save.fams[a.id]-save.fams[b.id])[0]};
function runToday(f,from=home){
  run([...review(2),...famLesson(f,"i-today")],{exit:from,finish(){save.fams[f.id]=(save.fams[f.id]||0)+1;save.miss[f.id]=0;save.today=today();store();endScreen(from,false,"p-today",from==home||from==tenCards?"All done for today!":"")}});
}
/* with "Open every lesson" on: all ten days at once */
function tenCards(){
  hush();goBack=home;redraw=null;dress("page");const next=TEN.find(t=>!save.fams[t.id]);
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><h1>Today's 5 minutes</h1></div><div class="parent ten">${TEN.map(t=>`<button class="white tcard${t==next?" now":""}" data-id="${t.id}" aria-label="Words like ${t.card}${save.fams[t.id]?", finished":""}">${pic(t.card)}${FW(t.card,t.f)}${save.fams[t.id]?pic("star","badge"):""}</button>`).join("")}</div>`;
  $(".back").onclick=home;$$(".tcard").forEach(b=>b.onclick=()=>runToday(FAMOF(b.dataset.id),tenCards));play("i-fams");
}
/* every family, easy to hard */
let famSpot=0;
function famRoom(){
  hush();goBack=path;redraw=null;dress("page");
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><div class="jump">${FAMS.map((g,i)=>`<button class="em" data-i="${i}" style="background:#fff" aria-label="Go to ${g[0]}">${pic(g[1])}</button>`).join("")}</div></div><div class="parent way">${FAMS.map((g,i)=>`<section class="ld fl${i%4}" data-l="${i}"><h2>${pic(g[1])}<b>${g[0]}</b><small>${pic("star")} ${FAM.filter(f=>f.group==i&&save.fams[f.id]).length} / ${g[2].length}</small></h2><div class="famgrid">${FAM.filter(f=>f.group==i).map(f=>{const w=f.words.find(x=>P[x])||f.words[0];return`<button class="white famc${famOpen(f)?"":" shut"}" data-id="${f.id}" aria-label="Words like ${w}${famOpen(f)?"":", not open yet"}">${face(w)}${FW(w,f)}${save.fams[f.id]?pic("star","badge"):""}</button>`}).join("")}</div></section>`).join("")}<section class="ld fl1" data-l="s"><h2><b>Tricky words</b></h2><div class="famgrid">${SIGHT.map((l,i)=>`<button class="white famc${sightOpen(i)?"":" shut"}" data-s="${i}" aria-label="Tricky words: ${l.join(", ")}"><span class="word k3">${W(l[0])}</span>${save.fams["sight"+i]?pic("star","badge"):""}</button>`).join("")}</div></section></div>`;
  const way=$(".way");$(".back").onclick=path;way.scrollTop=famSpot;way.onscroll=()=>famSpot=way.scrollTop;
  $$(".em").forEach(b=>b.onclick=()=>{const e=$(`[data-l="${b.dataset.i}"]`);way.scrollTo({top:e.offsetTop-way.offsetTop,behavior:calm()?"auto":"smooth"})});
  const go=(b,screens,id)=>b.classList.contains("shut")?(anim(b,"wig"),fx("soft")):run(screens(),{exit:famRoom,finish(){save.fams[id]=(save.fams[id]||0)+1;store();endScreen(famRoom,false,"p-read")}});
  $$("[data-id]").forEach(b=>b.onclick=()=>go(b,()=>famLesson(FAMOF(b.dataset.id)),b.dataset.id));
  $$("[data-s]").forEach(b=>b.onclick=()=>go(b,()=>[sight(SIGHT[b.dataset.s])],"sight"+b.dataset.s));
}
const sightOpen=i=>save.open||landOf(nowStop()||STOPS.at(-1))>i;
const sight=l=>({title:"Tricky words",draw(m,done,first){
  const hit=new Set();m.innerHTML=`<div class="fcards n4">${l.map(w=>`<button class="white fcard tricky" data-w="${w}" aria-label="${w}"><span class="word ${kw(w)}">${W(w)}</span></button>`).join("")}</div>`;
  $$(".fcard",m).forEach(b=>b.onclick=()=>{b.classList.add("on");anim(b,"pop");play("w-"+b.dataset.w);hit.add(b);if(hit.size==l.length)done()});ask(first,"i-sight");
}});

/* Our own stories: a scene made from the app's pictures, words that light up, and one question */
const NIGHT=["t5","t9"],plain=w=>w.replace(/[^a-z]/gi,"").toLowerCase();
const scenery=(str,land,id)=>{const l=ISLANDS[land-1],dark=NIGHT.includes(id),items=str.split("|").map(x=>x.split(" ")).sort((a,b)=>(a[4]||0)-(b[4]||0));
  return`<svg class="p" viewBox="0 0 300 192" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="192" fill="${dark?"#2f4b8f":l.sky}"/><path d="M0 130Q70 92 150 124T300 112V192H0Z" fill="${l.hill}" opacity=".5"/><path d="M0 160Q90 130 170 154T300 146V192H0Z" fill="${l.hill}"/>${items.map(([k,x,y,s,f])=>`<g class="mover"><svg x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" viewBox="0 0 100 100" overflow="visible">${f?`<g transform="rotate(180 50 50)">${P[k]}</g>`:P[k]}</svg></g>`).join("")}</svg>`};
const lively=(m,k)=>{$$(".mover",m).forEach((x,i)=>setTimeout(()=>x.isConnected&&anim(x,"hopper"),i*140));fx("hop");play(k)};
const sayWord=(w,whole)=>play(w=="a"?whole:"w-"+w);
const tale=(s,i)=>({title:s.title,draw(m,done,first,go){
  const[t,art]=s.pages[i],ws=t.split(" "),k=`sp-${s.id}-${i}`;
  m.innerHTML=`<button class="scene" aria-label="Hear this page">${scenery(art,s.land,s.id)}</button><div class="story long">${ws.map(w=>`<button class="sw" aria-label="${w}">${W(w)}</button>`).join("")}</div>`;
  $(".scene",m).onclick=()=>lively(m,k);
  reader(m,$$(".sw",m),go,()=>lively(m,k),n=>sayWord(plain(ws[n]),k));if(first){help=["tt-"+s.id,"i-story"];play("tt-"+s.id)}else help=["i-story"];
}});
const quiz=s=>({title:"What happened?",draw(m,done){
  const set=mix(s.pick);let ok=false;m.dataset.t=s.pick[0];
  m.innerHTML=`<button class="say" aria-label="Hear the question again">${I.ear}</button><p class="askt">${s.ask}</p><div class="grid">${set.map(x=>`<button class="white pick" data-w="${x}" aria-label="${x.replace(/^pip.*/,"Pip").replace("oiljar","jar of oil")}">${pic(x)}</button>`).join("")}</div>`;
  $(".say",m).onclick=()=>play("sq-"+s.id);
  $$(".pick",m).forEach(b=>b.onclick=()=>{if(ok)return;if(b.dataset.w!=s.pick[0]){anim(b,"wig");fx("soft");play("sq-"+s.id);return}ok=true;$$(".pick",m).forEach(x=>x.classList.add(x==b?"ok":"dim"));burst(b,9);fx("star");done()});
  help=["sq-"+s.id];play("sq-"+s.id);
}});
/* new words in each land, blends, and e at the end */
const PLAIN={r:"",mid:true},FRESH={};if(LIVE.stories=="all")Object.entries(NEW).forEach(([l,ws])=>{const id="n"+l;FRESH[id]={land:+l,ws:ws.split(" ").map(cut)};ISLANDS[l-1].stops.push(id);STOPS.push(id);NAMES[id]="new words"});
const magicE=list=>({title:"Add e",draw(m,done,first){
  rounds(m,list.length,(k,q,next)=>{
    const[a,b]=list[k];let ok=false;m.dataset.t="e";
    m.innerHTML=`<button class="white pic" aria-label="Hear the word">${face(a)}</button><div class="miss">${[...a].map(L).join("")}<div class="gap"></div></div><div class="row"><button class="white tile" data-g="e" aria-label="Letter e">${L("e")}</button></div>${dotsFor(list.length,k)}`;
    const p=$(".pic",m),gap=$(".gap",m),t=$(".tile",m);p.onclick=()=>play("w-"+(ok?b:a));help=["i-magic","w-"+a];
    const put=()=>{if(ok)return;ok=true;gap.innerHTML=L("e");gap.classList.add("full");t.classList.add("used");p.innerHTML=face(b);anim(p,"pop");burst(gap);fx("snap");play("w-"+a,"w-"+b);if(next())done()};
    draggable(t,put,e=>inside(e,gap,30)&&put());if(q)play("w-"+a);else ask(first,"i-magic","w-"+a);
  }).start();
}});
const freshScreens=x=>{const ws=x.ws,cards=ws.length>6?[ws.slice(0,6),ws.slice(6)]:[ws],d=apart(mix(ws.filter(w=>P[w])));
  return[...cards.map(l=>famRead(PLAIN,"i-new",l)),...FRONT.filter(f=>f[0]==x.land).map(f=>front(cut(f[1]),cut(f[2]))),...(x.land==9?[magicE(MAGIC.slice(0,3).map(p=>p.map(cut))),magicE(MAGIC.slice(3).map(p=>p.map(cut)))]:[]),...(d.length>2?[match(d.slice(0,3))]:[]),...pickN(d.length?d:ws,Math.min(2,(d.length?d:ws).length)).map(w=>build(w))]};
const TALE={};STORIES.filter(s=>LIVE.stories=="all"||LIVE.stories.includes(s.id)).forEach(s=>{TALE[s.id]=s;ISLANDS[s.land-1].stops.push(s.id);STOPS.push(s.id);NAMES[s.id]="story"});
STOPS.splice(0,STOPS.length,...ISLANDS.flatMap(l=>l.stops));
const taleScreens=s=>[...s.pages.map((_,i)=>tale(s,i)),quiz(s)];
/* what the big yellow button does now */
function yellow(){
  if(save.open)return{k:"today",say:"Today's 5 minutes",art:pic("cat"),go:tenCards};
  if(save.sound&&save.check<5)return{k:"check",say:"What do you know?",art:`<span class="caps2 ask3">${I.ear}${L("a")}</span>`,go:()=>runCheck(home,home)};
  const f=save.today!=today()&&todayFam();if(f){const w=famWords(f).find(x=>P[x])||famWords(f)[0];return{k:"today",say:"Today's 5 minutes",art:`<span class="tday">${P[w]?pic(w):""}<span class="fw"><span class="end word">${W(f.r.replace(" ","_"))}</span></span></span>`,go:()=>runToday(f)}}
  return null;
}

/* ---------- Puzzles, treasure hunt and choose-a-path stories, all made from the word families ---------- */
const dotsFor=(n,k)=>`<div class="dots">${Array.from({length:n},(_,i)=>i<k?pic("star"):"<i></i>").join("")}</div>`;
const rounds=(m,n,turn)=>{let k=0;const next=()=>{k++;if(k<n)setTimeout(()=>m.isConnected&&turn(k,true,next),1250);return k==n};return{start:()=>turn(0,false,next)}};
const VOW="a e i o u ai ee ie oa ue oo oo2 ou oi ar or er air".split(" "),rime=w=>{const u=units(w).map(x=>x.s),i=u.findLastIndex(s=>VOW.includes(s));return u.slice(Math.max(0,i)).join("-")};
const rhymers=()=>FAM.filter(f=>!f.mid&&!["y","tion"].includes(f.r)&&famOpen(f)).map(f=>({f,ws:apart(famWords(f).filter(w=>P[w]))})).filter(x=>x.ws.length>1);
const newer=(l,n)=>{const a=l.filter(x=>save.fams[x.f.id]),b=mix(a.length>=n+2?a:l);return b.slice(0,n)};
const capt=(w,c)=>`<button class="white ${c}" data-w="${w}" aria-label="${w}">${pic(w)}<span class="word ${kw(w)}">${W(w)}</span></button>`;
/* three rhyme, one does not */
const oddSet=x=>{const good=x.ws.slice(0,3),r=rime(good[0]),bad=mix(rhymers().flatMap(y=>y.ws)).find(w=>rime(w)!=r&&!good.some(g=>alike(g,w)||g==w));return bad&&good.length>1?{good,bad}:null};
const odd=sets=>({title:"Odd one out",draw(m,done,first){
  rounds(m,sets.length,(k,q,next)=>{
    const s=sets[k],all=mix([...s.good,s.bad]);let ok=false;m.dataset.t=s.bad;
    m.innerHTML=`<button class="say" aria-label="Hear the words again">${I.ear}</button><div class="grid">${all.map(w=>capt(w,"pick cap")).join("")}</div>${dotsFor(sets.length,k)}`;
    const hear=all.map(w=>"w-"+w);$(".say",m).onclick=()=>play(...hear);help=["i-odd",...hear];
    $$(".pick",m).forEach(b=>b.onclick=()=>{const w=b.dataset.w;if(ok){play("w-"+w);return}
      if(w!=s.bad){anim(b,"wig");fx("soft");play("w-"+w,"w-"+s.good.find(g=>g!=w));return}
      ok=true;$$(".pick",m).forEach(x=>x.classList.add(x==b?"ok":"dim"));burst(b);fx("snap");play("w-"+w);if(next())done()});
    if(q)play(...hear);else ask(first,"i-odd",...hear);
  }).start();
}});
const oddFor=f=>{const x=rhymers().find(y=>y.f==f),s=x&&oddSet(x);return s&&odd([s])};
/* what comes next in the pattern */
const PATT=[["ABABA","B"],["AABAA","B"],["ABBAB","B"],["ABCAB","C"],["AABBAA","B"],["ABCABC","A"],["ABACAB","A"]];
const nextUp=()=>({title:"What comes next?",draw(m,done,first){
  const pool=words().filter(w=>P[w]),list=[PATT[0],pickN(PATT.slice(1,4),1)[0],pickN(PATT.slice(4),1)[0]];
  rounds(m,3,(k,q,next)=>{
    const[row,e]=list[k],[a,b,c]=apart(mix(pool)),at={A:a,B:b,C:c},w=at[e],set=mix([a,b,c]);let ok=false;m.dataset.t=w;
    m.innerHTML=`<div class="patt">${[...row].map(x=>`<button data-h="${at[x]}" aria-label="${at[x]}">${pic(at[x])}</button>`).join("")}<div class="hole2"></div></div><div class="grid">${set.map(x=>capt(x,"pick cap")).join("")}</div>${dotsFor(3,k)}`;
    $$("[data-h]",m).forEach(b=>b.onclick=()=>play("w-"+b.dataset.h));
    $$(".pick",m).forEach(b=>b.onclick=()=>{const x=b.dataset.w;play("w-"+x);if(ok)return;if(x!=w){anim(b,"wig");fx("soft");return}ok=true;$(".hole2",m).innerHTML=pic(w);anim($(".hole2",m),"pop");burst($(".hole2",m));fx("snap");if(next())done()});
    help=["i-next"];if(!q)ask(first,"i-next");
  }).start();
}});
/* two baskets: listen to the end of each word */
const baskets=(x,y)=>({title:"Two baskets",draw(m,done,first){
  const two=[x,y],list=mix([...x.ws.slice(0,3).map(w=>[w,0]),...y.ws.slice(0,3).map(w=>[w,1])]);let n=0,busy=false;
  m.innerHTML=`<div class="hole"></div><div class="bins">${two.map(z=>`<button class="bin basket" aria-label="Words that end like ${z.ws[0]}"><span class="end">${[...z.f.r].map(L).join("")}</span></button>`).join("")}</div>`;
  const hole=$(".hole",m),bins=$$(".basket",m);
  function put(i){
    if(busy||n>=list.length)return;const[w,j]=list[n],e=$(".sortpic",m);
    if(i!=j){anim(e,"wig");fx("soft");play("w-"+w,"w-"+two[i].ws[0]);save.miss[two[j].f.id]=(save.miss[two[j].f.id]||0)+1;store();return}
    busy=true;n++;fx("snap");burst(bins[i]);anim(bins[i],"hopper");play("w-"+w);e.style.visibility="hidden";
    setTimeout(()=>{busy=false;if(!hole.isConnected)return;if(n<list.length)serve(true);else{hole.innerHTML=`<div class="fullstar">${pic("star","pop")}</div>`;done()}},600);
  }
  function serve(q){const w=list[n][0];hole.innerHTML=capt(w,"sortpic cap pop");const e=$("button",hole);draggable(e,()=>{anim(e,"hopper");play("w-"+w)},ev=>{const i=bins.findIndex(k=>inside(ev,k,16));if(i>=0)put(i)});if(q)setTimeout(()=>hole.isConnected&&!speaking()&&play("w-"+w),500)}
  bins.forEach((b,i)=>b.onclick=()=>put(i));serve();ask(first,"i-sort","w-"+list[0][0]);
}});
/* a word ladder: change one letter each time */
const short3=()=>uniq([...FAM.flatMap(f=>f.words),...READ,...AT]).filter(w=>w.length==3&&P[w]&&w!="sat"&&readable(w)&&units(w).length==3);
const oneOff=(a,b)=>[0,1,2].filter(i=>a[i]!=b[i]).length==1;
function chain(n){const l=short3();for(let t=0;t<60;t++){const c=[pickN(l,1)[0]];while(c[0]&&c.length<n){const o=l.filter(w=>!c.includes(w)&&oneOff(w,c.at(-1))&&!c.some(x=>alike(x,w)));if(!o.length)break;c.push(pickN(o,1)[0])}if(c.length==n)return c}return null}
const ladder=c=>({title:"Word ladder",draw(m,done,first){
  rounds(m,c.length-1,(k,q,next)=>{
    const a=c[k],w=c[k+1],i=[0,1,2].find(i=>a[i]!=w[i]),vowel=/[aeiou]/.test(w[i]),pool=(vowel?[..."aeiou"]:uniq(short3().map(x=>x[i]))).filter(x=>x!=w[i]&&x!=a[i]&&!(/[ck]/.test(x)&&/[ck]/.test(w[i]))),set=mix([w[i],a[i],...pickN(pool,1)]);let ok=false;m.dataset.t=w[i];
    m.innerHTML=`<div class="rungs">${c.slice(0,k+1).map(x=>`<button data-h="${x}" aria-label="${x}"><span class="word">${W(x)}</span></button>`).join("")}</div><button class="white pic" aria-label="Hear ${w}">${pic(w)}</button><div class="miss ladw">${[0,1,2].map(j=>j==i?'<div class="gap"></div>':L(w[j])).join("")}</div><div class="row">${set.map(x=>`<button class="white tile" data-g="${x}" aria-label="Letter ${x}">${L(x)}</button>`).join("")}</div>`;
    $$("[data-h]",m).forEach(b=>b.onclick=()=>play("w-"+b.dataset.h));$(".pic",m).onclick=()=>play("w-"+w);const gap=$(".gap",m);help=["i-ladder","w-"+w];
    $$(".tile",m).forEach(b=>{const put=()=>{if(ok)return;const x=b.dataset.g;if(x!=w[i]){anim(b,"wig");fx("soft");mark(units(w)[i].s,false);play("w-"+w);return}ok=true;mark(units(w)[i].s,true);gap.innerHTML=L(x);gap.classList.add("full");b.classList.add("used");burst(gap);fx("snap");play("w-"+w);if(next())done()};draggable(b,put,e=>inside(e,gap,30)&&put())});
    if(q)play("w-"+w);else ask(first,"i-ladder","w-"+w);
  }).start();
}});
/* sudoku: each word once in every row and column; with four words, once in every corner box too */
function grid(n){
  const ok=(g,p,v)=>{const r=p/n|0,c=p%n;for(let i=0;i<n;i++)if(g[r*n+i]==v||g[i*n+c]==v)return false;if(n==4)for(let i=0;i<16;i++)if(g[i]==v&&(i/8|0)==(p/8|0)&&(i%4>>1)==(c>>1))return false;return true};
  const count=(g,lim=2)=>{const p=g.indexOf(-1);if(p<0)return 1;let k=0;for(let v=0;v<n&&k<lim;v++)if(ok(g,p,v)){g[p]=v;k+=count(g,lim-k);g[p]=-1}return k};
  const fill=g=>{const p=g.indexOf(-1);if(p<0)return true;for(const v of mix([...Array(n).keys()]))if(ok(g,p,v)){g[p]=v;if(fill(g))return true;g[p]=-1}return false};
  const full=Array(n*n).fill(-1);fill(full);const g=[...full];let left=n==3?4:7;for(const p of mix([...g.keys()])){if(!left)break;const v=g[p];g[p]=-1;if(count([...g])==1)left--;else g[p]=v}return[full,g];
}
const sudoku=(n,ws)=>({title:"Word sudoku",draw(m,done,first){
  const[full,g]=grid(n);let sel=g.indexOf(-1);
  m.innerHTML=`<div class="sud n${n}">${g.map((v,i)=>`<button data-i="${i}" class="${n==4&&((i/8|0)+(i%4>>1))%2?"b1":""}" aria-label="${v<0?"empty box":ws[v]}">${v<0?"":pic(ws[v])}</button>`).join("")}</div><div class="wrow">${ws.map((w,i)=>`<button class="white wtile" data-w="${w}" data-v="${i}" aria-label="${w}"><span class="word ${kw(w)}">${W(w)}</span></button>`).join("")}</div>`;
  const cells=$$(".sud button",m),pickCell=i=>{sel=i;cells.forEach((c,k)=>c.classList.toggle("sel2",k==i));if(i>=0)m.dataset.t=ws[full[i]]};
  cells.forEach((c,i)=>c.onclick=()=>{if(g[i]<0)pickCell(i);else play("w-"+ws[g[i]])});
  const put=(b,i)=>{const v=+b.dataset.v;if(i<0||g[i]>=0)return;play("w-"+ws[v]);if(full[i]!=v){anim(b,"wig");fx("soft");const r=i/n|0,c=i%n,box=x=>n==4&&(x/8|0)==(i/8|0)&&(x%4>>1)==(c>>1);g.forEach((x,k)=>{if(x==v&&((k/n|0)==r||k%n==c||box(k)))anim(cells[k],"wig")});return}
    g[i]=v;cells[i].innerHTML=pic(ws[v]);cells[i].classList.add("new");cells[i].setAttribute("aria-label",ws[v]);anim(cells[i],"pop");burst(cells[i],4);fx("snap");pickCell(g.indexOf(-1));if(!g.includes(-1))done()};
  $$(".wtile",m).forEach(b=>draggable(b,()=>put(b,sel),e=>{const i=cells.findIndex(c=>inside(e,c,2));if(i>=0)put(b,i)}));
  pickCell(sel);ask(first,"i-sudoku");
}});
const shortPics=n=>{const l=apart(mix(words().filter(w=>w.length<5&&w!="sat"&&w!="sit"&&w!="nap")));return l.length>=n?l.slice(0,n):null};
/* treasure hunt: read the clue, dig there, collect the letters, build the word, open the chest */
const SPOTS=[[60,62],[166,54],[270,68],[64,166],[176,160],[272,176],[112,250],[226,254]];
function huntWords(){const all=apart(mix(uniq([...words(),...rhymers().flatMap(x=>x.ws)]).filter(w=>P[w]&&!["sat","sit","nap"].includes(w)))),prize=all.find(w=>units(w).length>2&&units(w).length<5&&!units(w).some(u=>u.g[1]=="_")&&!save.treasure.includes(w))||all.find(w=>units(w).length==3&&!units(w).some(u=>u.g[1]=="_"));const u=prize?units(prize).length:9,rest=all.filter(w=>w!=prize);return prize&&rest.length>=u+2?{prize,places:rest.slice(0,Math.min(8,u+3))}:null}
const hunting=h=>({title:"Treasure hunt",draw(m,done,first){
  const u=units(h.prize),clues=pickN(h.places,u.length),bag=mix(u);let n=0,miss=false;
  m.innerHTML=`<button class="white clue"></button><div class="tmap"><svg class="way2" viewBox="0 0 328 300" aria-hidden="true"><path d="M60 62Q120 120 176 160T272 176Q240 240 112 250" fill="none" stroke="#b98a3c" stroke-width="6" stroke-linecap="round" stroke-dasharray=".1 16"/></svg>${h.places.map((w,i)=>`<button class="dig" data-w="${w}" style="left:${SPOTS[i][0]}px;top:${SPOTS[i][1]}px" aria-label="Dig at place ${i+1}">${pic(w)}</button>`).join("")}</div><div class="sack">${u.map(()=>"<i></i>").join("")}</div>`;
  const clue=$(".clue",m),show1=()=>{const w=clues[n];m.dataset.t=w;clue.innerHTML=`${pic("magic","cl")}<span class="word ${kw(w)}">${W(w)}</span>`.replace(/<svg class="p cl".*?<\/svg>/s,I.slide);clue.setAttribute("aria-label","Clue: "+w);clue.onclick=()=>{anim(clue,"pop");play("w-"+w)};help=["i-treasure"];anim(clue,"pop")};
  $$(".dig",m).forEach(b=>b.onclick=()=>{
    if(n>=clues.length)return;const w=b.dataset.w;if(w!=clues[n]){anim(b,"wig");fx("soft");play("w-"+w);return}
    b.classList.add("dug");burst(b,5);fx("munch");const i=$$(".sack i",m)[n];i.innerHTML=L(bag[n].g);i.classList.add("full");anim(i,"pop");play("w-"+w,"@"+bag[n].s);n++;
    if(n<clues.length)setTimeout(()=>m.isConnected&&show1(),500);else done();
  });
  show1();ask(first,"i-treasure");
}});
const chest=h=>({title:"Open the chest",draw(m,done,first){
  const w=h.prize,u=units(w);let tray=mix(u);while(tray.map(x=>x.g).join()==u.map(x=>x.g).join()&&new Set(tray.map(x=>x.g)).size>1)tray=mix(u);
  m.innerHTML=`<button class="white pic" aria-label="Hear the word">${pic("chest")}</button><div class="row n${u.length}">${u.map(()=>'<div class="slot"></div>').join("")}</div><div class="row n${u.length}">${tray.map(x=>`<button class="white tile" data-g="${x.g}" aria-label="Letters ${x.g}">${L(x.g)}</button>`).join("")}</div>`;
  const slots=$$(".slot",m),full=s=>s.classList.contains("full");let open=false;$(".pic",m).onclick=()=>play("w-"+w);
  const put=(b,x,i)=>{if(i<0||full(slots[i]))return;if(u[i].g!=x.g){anim(b,"wig");fx("soft");mark(u[i].s,false);play("w-"+w);return}
    slots[i].innerHTML=L(x.g);slots[i].classList.add("full");anim(slots[i],"pop");fx("snap");b.classList.add("used");mark(x.s,true);
    if(slots.every(full)&&!open){open=true;const p=$(".pic",m);p.innerHTML=pic(w);anim(p,"pop");burst(p,12);fx("star");play("@"+x.s,"w-"+w,"p-treasure");if(!save.treasure.includes(w)){save.treasure.push(w);store()}done()}else play("@"+x.s)};
  $$(".tile",m).forEach((b,k)=>draggable(b,()=>put(b,tray[k],slots.findIndex(s=>!full(s))),e=>put(b,tray[k],slots.findIndex(s=>inside(e,s)))));
  ask(true,"i-chest","w-"+w);
}});
const treasures=()=>save.treasure.length?`<div class="finds"><span class="chestp">${pic("chest")}</span>${save.treasure.map(w=>`<button class="sticker" data-w="${w}" aria-label="${w}">${pic(w)}</button>`).join("")}</div>`:"";
/* a story where the child reads a word to choose what happens */
const pathOpen=s=>save.open||s.land-1<=landOf(nowStop()||STOPS.at(-1))&&reached("r"+s.land);
const choosing=s=>({title:s.title,draw(m,done,first,go){
  const next=go.onclick;
  function page(id,q){
    const[t,art,choice]=s.pages[id],ws=t.split(" "),k=`cp-${s.id}-${id}`;m.dataset.t=id;go.onclick=next;
    m.innerHTML=`<button class="scene" aria-label="Hear this page">${scenery(art,s.land,s.id)}</button><div class="story long">${ws.map(w=>`<button class="sw" aria-label="${w}">${W(w)}</button>`).join("")}</div>${choice?'<div class="choices" hidden></div>':""}`;
    $(".scene",m).onclick=()=>lively(m,k);help=["i-story"];
    reader(m,$$(".sw",m),go,()=>{
      lively(m,k);if(!choice){save.paths[s.id]=1;store();return}
      go.hidden=true;help=["i-choose"];const c=$(".choices",m);c.hidden=false;c.innerHTML=choice.map(([w,to])=>`<button class="choice" data-to="${to}" aria-label="${w}"><span class="word ${kw(w)}">${W(w)}</span></button>`).join("");anim(c,"pop");
      let gone=false;$$(".choice",m).forEach((b,i)=>b.onclick=()=>{if(gone)return;gone=true;anim(b,"hopper");burst(b);play("w-"+choice[i][0]);setTimeout(()=>m.isConnected&&page(b.dataset.to,true),900)});
    },n=>sayWord(plain(ws[n]),k));
    if(q)$(".main").scrollTop=0;
  }
  page("a");play("tt-"+s.id);
}});
function pathRoom(){
  hush();goBack=playroom;redraw=null;dress("page");
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><h1>You choose</h1></div><div class="parent tiles books4">${PATHS.map((s,i)=>`<button class="white bookc${pathOpen(s)?"":" shut"}" data-i="${i}" aria-label="Story: ${s.title}${pathOpen(s)?"":", not open yet"}">${scenery(s.pages.a[1],s.land,s.id)}<span>${s.title}</span>${save.paths[s.id]?pic("star","badge"):""}</button>`).join("")}</div>`;
  $(".back").onclick=playroom;$$("[data-i]").forEach(b=>b.onclick=()=>b.classList.contains("shut")?(anim(b,"wig"),fx("soft")):run([choosing(PATHS[b.dataset.i])],{exit:pathRoom,finish:()=>endScreen(pathRoom,false,"p-read")}));play("i-shelf");
}
const NEWGAMES=[
  {n:"Odd one out",i:()=>`<span class="two2">${["cat","hat","sun"].map(w=>pic(w)).join("")}</span>`,ok:()=>rhymers().length>1,go:()=>{const l=newer(rhymers(),3).map(oddSet).filter(Boolean);return[odd(l)]}},
  {n:"What comes next?",i:()=>`<span class="two2">${["ball","star","ball"].map(w=>pic(w)).join("")}</span>`,ok:()=>apart(words().filter(w=>P[w])).length>2,go:()=>[nextUp()]},
  {n:"Two baskets",i:()=>`<span class="basket mini2"></span>`,ok:()=>rhymers().length>1,go:()=>{const l=newer(rhymers(),9),a=l[0],b=[...l,...rhymers()].find(x=>rime(x.ws[0])!=rime(a.ws[0])&&x.f.r!=a.f.r);return[baskets(a,b)]}},
  {n:"Word ladder",i:()=>`<svg class="p" viewBox="0 0 100 100" aria-hidden="true"><path d="M30 6V96M70 6V96M30 22H70M30 42H70M30 62H70M30 82H70" fill="none" stroke="#c98a45" stroke-width="9" stroke-linecap="round"/></svg>`,ok:()=>!!chain(4),go:()=>[ladder(chain(5)||chain(4))]},
  {n:"Word sudoku",i:()=>`<svg class="p" viewBox="0 0 100 100" aria-hidden="true"><rect x="8" y="8" width="84" height="84" rx="10" fill="#fff" stroke="#5f9bb5" stroke-width="5"/><path d="M36 8V92M64 8V92M8 36H92M8 64H92" stroke="#5f9bb5" stroke-width="4"/><circle cx="22" cy="22" r="8" fill="#d0342c"/><circle cx="50" cy="50" r="8" fill="#d0342c"/><circle cx="78" cy="22" r="8" fill="#4a90e2"/><circle cx="22" cy="78" r="8" fill="#4a90e2"/><circle cx="50" cy="22" r="8" fill="#ffc93c"/></svg>`,ok:()=>!!shortPics(4),go:()=>[sudoku(3,shortPics(3)),sudoku(4,shortPics(4))]},
  {n:"Treasure hunt",i:()=>pic("chest"),ok:()=>!!huntWords(),go:()=>{const h=huntWords();return[hunting(h),chest(h)]}},
  {n:"You choose",i:()=>pic("vik"),ok:()=>PATHS.some(pathOpen),open:pathRoom}];

/* Pip's Town: five games in town.js, which use these helpers */
const TOWNGAMES=window.TOWN({app,P,$,$$,I,L,W,pic,units,WORD,READ,AT,FAM,HEARD,SOUNDS,VAGUE,uniq,mix,pickN,apart,alike,anim,burst,calm,fx,play,playThen,ask,mark,draggable,inside,local,fresher,words,readWords,famWords,readable,letters,reached,sightOpen,show,saysOf,without,isKnownPic,save:()=>save,redraw:f=>redraw=f});
/* the sixth place: Talk with Pip, in talk.js. It also has its own door at home. */
const TALKS=window.TALK({app,P,I,pic,play,scrapbook,clipOf,mix,scenery,STORIES,readStory:s=>reached(s.id),glyph,shape,passed,anim,fx,dress,endScreen,playroom,hush,store,save:()=>save,scale:()=>scale,back:f=>{goBack=f;redraw=null}});TOWNGAMES.push(TALKS);

/* ---------- Home and the path ---------- */
let greeted=false,hopFrom=null;
const EMBLEM=["sun","hen","frog","snail","king","shell","star","kite","moon"];
const nowStop=()=>STOPS.find(s=>!save.done.includes(s)&&!save.known[s]),landStars=i=>ISLANDS[i].stops.filter(s=>save.done.includes(s)).length;
const paintSky=i=>{const r=document.documentElement.style;r.setProperty("--sky",ISLANDS[i].sky);r.setProperty("--hill",ISLANDS[i].hill)};
const SPK=()=>'<svg class="i" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 18V30H15L26 40V8L15 18Z" fill="#1f2a5a"/><path d="M32 17Q38 24 32 31M37 11Q48 24 37 37" fill="none" stroke="#1f2a5a" stroke-width="4" stroke-linecap="round"/></svg>';
const badge=s=>FRESH[s]?pic(FRESH[s].ws.find(w=>P[w])||"book"):STOP[s]?L(STOP[s].g):FIRST.includes(s)?L(s):s=="garden"?`<svg class="p" viewBox="0 0 100 100" aria-hidden="true">${flower("#e2576b")}</svg>`:s=="caps"?`<span class="caps2">${L("A")}${L("a")}</span>`:pic({games:"games",read:"book",at:"cat",story:"book"}[s]||(s[0]=="g"?"games":"book"));
const called=s=>NAMES[s]||"Letters "+(STOP[s]?STOP[s].show:s);
/* home: one big button for the next lesson, and four doors; the bright one is Talk with Pip */
function home(){
  hush();goBack=null;redraw=null;dress("page");const now=nowStop(),next=now||mix(STOPS)[0],y=yellow();paintSky(landOf(next));
  const doors=[["learn","Learn",`<svg class="p" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 84Q86 80 62 52T78 18" fill="none" stroke="#e5b964" stroke-width="13" stroke-linecap="round"/><circle cx="20" cy="82" r="14" fill="#4fb457"/><circle cx="66" cy="55" r="14" fill="#4a90e2"/><circle cx="78" cy="18" r="14" fill="#d0342c"/></svg>`,path],["play","Play",pic("play"),()=>{playroom();play("i-play")}],["hue","Colour",pic("palette"),()=>{gallery();play("i-pick")}],["chat","Talk with Pip",TALKS.i(),()=>TALKS.open(home)]];
  app.innerHTML=`<div class="view" aria-hidden="true"><i class="puff a"></i><svg class="hills" viewBox="0 0 360 200" preserveAspectRatio="none"><path d="M0 70Q90 10 190 62T360 40V200H0Z" opacity=".5"/><path d="M0 120Q110 70 200 112T360 96V200H0Z"/></svg></div><div class="front"><div class="lead"><button class="carry" data-k="${y?y.k:"next"}" aria-label="${y?y.say:(now?"Carry on":"Play again")+": "+called(next)}">${y?y.art:badge(next)}<span class="arrow">${I.next}</span></button><button class="pathpip" aria-label="Pip">${pic("pip-sit")}</button></div><div class="doors">${doors.map(([k,n,i])=>`<button class="white door ${k}" aria-label="${n}">${i}<span>${n}</span></button>`).join("")}</div></div><button class="hold"><i></i><span>Parents: hold for 3 seconds</span></button><a class="sitelink site-app" href="android.html">Android app</a><a class="sitelink site-about" href="about.html">About</a>`;
  $(".carry").onclick=y?y.go:()=>start(next,home);doors.forEach(([k,,,go])=>$("."+k).onclick=go);
  const pip=$(".pathpip");pip.onclick=()=>{pip.innerHTML=pic("pip-cheer");anim(pip,"hopper");fx("hop");play("pip-hello")};
  const hold=$(".hold");let timer=0;
  const on=()=>{if(timer)return;hold.classList.add("held");timer=setTimeout(parent,3000)},off=()=>{clearTimeout(timer);timer=0;hold.classList.remove("held")};
  hold.onpointerdown=e=>{hold.setPointerCapture(e.pointerId);on()};hold.onpointerup=hold.onpointercancel=hold.onblur=off;
  hold.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();on()}};hold.onkeyup=off;hold.oncontextmenu=e=>e.preventDefault();
  if(!greeted){greeted=true;play("i-path")}
}
/* Learn: every land on one long path that scrolls, so any lesson is two taps from home */
function path(){
  hush();goBack=home;dress("page");const now=nowStop(),cur=landOf(now||STOPS[0]);paintSky(cur);
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><div class="jump">${ISLANDS.map((l,i)=>`<button class="em${i==cur?" on":""}" data-i="${i}" style="background:${l.sky}" aria-label="Go to ${l.n}">${pic(EMBLEM[i])}</button>`).join("")}</div></div><div class="parent way"></div>`;
  $(".back").onclick=home;const way=$(".way");
  const lay=()=>{
    const w=parseFloat(app.style.width)-32,n=Math.max(3,Math.min(7,w/112|0)),cw=w/n,rh=132;
    const at=i=>{const r=i/n|0,c=i%n;return[(r%2?n-1-c:c)*cw+cw/2,r*rh+80]};
    way.innerHTML=(LIVE.fams=="all"?`<button class="white famdoor" aria-label="Word families">${pic("cat")}${pic("hat")}${pic("bat")}<span>Word families</span></button>`:"")+ISLANDS.map((l,i)=>{const t=l.stops,rows=Math.ceil(t.length/n),pts=t.map((_,k)=>at(k));
      return`<section class="ld" data-l="${i}" style="background:${l.sky}"><h2>${pic(EMBLEM[i])}<b>${l.n}</b><small>${pic("star")} ${landStars(i)} / ${t.length}</small></h2><div class="trip" style="height:${rows*rh+18}px"><svg class="road" width="${w}" height="${rows*rh}" aria-hidden="true"><path d="M${pts.map(p=>p.join(" ")).join("L")}" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></svg>${t.map((s,k)=>{const d=save.done.includes(s),open=reached(s);
        return`<button class="stop${s==now?" now":open?"":" shut"}" data-id="${s}" ${open?"":'aria-disabled="true"'} style="left:${pts[k][0]}px;top:${pts[k][1]}px" aria-label="${called(s)}${d?", finished":s==now?", next":open?"":", not open yet"}">${badge(s)}${d?pic("star","badge"):save.known[s]?'<i class="tick">✓</i>':""}</button>${NAMES[s]?`<span class="lab" style="left:${pts[k][0]}px;top:${pts[k][1]+52}px">${NAMES[s]}</span>`:""}`}).join("")}</div></section>`}).join("");
    if($(".famdoor"))$(".famdoor").onclick=famRoom;
    $$(".stop").forEach(b=>b.onclick=()=>b.classList.contains("shut")?(anim(b,"wig"),fx("soft")):start(b.dataset.id));
    const here=$(".stop.now")||$(`[data-id="${hopFrom}"]`);
    if(here){const p=document.createElement("span");p.className="walker";p.innerHTML=pic("pip-sit");p.style.left=here.style.left;p.style.top=here.style.top;here.parentNode.append(p);here.scrollIntoView({block:"center"});
      const o=hopFrom&&$(`[data-id="${hopFrom}"]`);if(o&&o!=here&&o.parentNode==here.parentNode&&!calm()){const x=parseFloat(o.style.left)-parseFloat(here.style.left),y=parseFloat(o.style.top)-parseFloat(here.style.top);p.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${x/2}px,${y/2-40}px)`},{transform:"none"}],{duration:700,easing:"ease-in-out"});fx("hop")}}
    hopFrom=null;
  };
  const go=(i,how)=>{const e=$(`[data-l="${i}"]`);way.scrollTo({top:e.offsetTop-way.offsetTop,behavior:how})};
  $$(".em").forEach(b=>b.onclick=()=>go(b.dataset.i,calm()?"auto":"smooth"));
  way.onscroll=()=>{const y=way.scrollTop+way.offsetTop+way.clientHeight/3,l=$$(".ld").filter(e=>e.offsetTop<=y).at(-1);if(!l)return;$$(".em").forEach(b=>{const on=b.dataset.i==l.dataset.l;if(on&&!b.classList.contains("on")){const j=$(".jump");j.scrollLeft=b.offsetLeft-j.offsetLeft-j.clientWidth/2+30}b.classList.toggle("on",on)})};
  redraw=lay;lay();
}

/* ---------- Parent page ---------- */
function status(c){
  const l=save.log[c]||[],bad=l.filter(x=>!x).length;
  if(!l.length)return[3,"Not started",""];
  const t=`${bad} of the last ${l.length} needed another try`;
  return bad>=3&&bad/l.length>=.4?[0,"Needs practice",t]:bad?[1,l.length<3?"Just started":"Nearly there",t]:l.length<3?[2,"Good start","No extra tries yet"]:[2,"Going well","No extra tries lately"];
}
const DOUBT="h f v b y g qu".split(" "),EXTRA=" <b>oo</b> comes twice: first as in book, then as in moon. <b>th</b> comes twice: first as in this, then as in thin.";
function parent(){
  hush();goBack=home;redraw=null;
  dress("page");const list=SOUNDS.filter(c=>reached(c)||save.log[c]).map(c=>[c,...status(c)]).sort((a,b)=>a[1]-b[1]),need=list.filter(x=>x[1]==0).map(x=>x[0]),none=SOUNDS.filter(c=>!recorded[c]);
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><h1>For parents</h1></div><div class="parent">
<div class="note">${need.length?`<b>Practise next:</b> ${need.map(show).join(", ")}. Play those stops again together.`:"Sounds that need practice will show here as your child plays."}</div>
${none.length?`<div class="note"><b>Letter sounds missing:</b> ${none.map(show).join(" ")}<br>Those letters stay silent.</div>`:""}
${none.length<SOUNDS.length?`<div class="note"><b>Listen to every letter sound before your child plays.</b> They were cut from free recordings, and nobody has checked them by ear.</div><div class="chk">${SOUNDS.map(c=>`<button data-k="${c}" class="${recorded[c]?DOUBT.includes(c)?"doubt":"":"gone"}" aria-label="Hear ${show(c)}">${L(show(c))}${DOUBT.includes(c)&&recorded[c]&&/wav$/.test(recorded[c])?"<em>?</em>":""}</button>`).join("")}</div><button class="line all">Listen to all sounds</button><div class="note">A <b>?</b> marks the sounds I am least sure of.${EXTRA}</div>`:""}
${list.map(([c,,a,b])=>`<div class="r">${L(show(c))}<div><b>${a}</b>${recorded[c]?/wav$/.test(recorded[c])?"":"<small>Your own recording</small>":none.length==SOUNDS.length?"":`<small>Sound missing</small>`}${b?`<small>${b}</small>`:""}</div>${recorded[c]?`<button class="hearit" data-c="${c}" aria-label="Hear the sound ${c}">${SPK(true)}</button>`:""}</div>`).join("")}
<div class="note"><b>Sounds your child knows.</b> The sound check fills this in. Tap a letter to change it. Its lesson can then be skipped, and words with it can be used.</div><div class="chk knows">${CHECK.map(c=>`<button data-n="${c}" class="${save.known[c]?"yes2":""}" aria-pressed="${!!save.known[c]}" aria-label="Knows ${c}">${L(c)}</button>`).join("")}</div><button class="line recheck">Do the sound check ${save.check?"again":"now"}</button>${save.check<5?'<button class="line skipcheck">Skip the sound check</button>':""}
<label class="note namein"><b>Your child's name</b> to trace in the workbook<input maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="Your child's name"><small></small></label>
<button class="line sw1" aria-pressed="${save.sound}">Voice and sounds: <b>${save.sound?"on":"off"}</b></button>
<button class="line sw2" aria-pressed="${save.fx}">Sound effects: <b>${save.fx?"on":"off"}</b></button>
<button class="line open" aria-pressed="${save.open}">Open every lesson: <b>${save.open?"on":"off"}</b></button><div class="note">With this on, the yellow button shows all ten days of word families at once.</div>
<p class="note space">Colouring space used: ${Math.min(100,Math.round(artSize()/ROOM*100))}%.${unsaved()?" "+fullNote():""}</p><div class="reset"><button class="line ask">Clear all stars, stickers, paintings and notes</button></div>
<div class="note">Everything, including the name, is saved only on this device.</div>
<div class="note"><b>Feedback.</b> Something not working, or an idea to share? <a href="feedback.html">Send feedback</a>.</div>
<div class="note"><b>Credits.</b> Letter sounds: cut from recordings by Vealhurl on Wikimedia Commons (Lingua Libre). Each was cut, faded and volume-matched. Licences: CC BY-SA 4.0 (the cut clips are shared under it too), CC BY 4.0 and CC0; see creativecommons.org/licenses. The words and links are on the <a href="credits.html">Credits page</a>. The spoken voices are made by AI, not recorded from a person. Sentences: Chatterbox by Resemble AI (MIT). Single words and short phrases: Kokoro (Apache 2.0). Talk with Pip: Qwen3-TTS by the Qwen team (Apache 2.0).</div></div>`;
  $(".back").onclick=home;
  $(".open").onclick=()=>{save.open=!save.open;store();$(".open b").textContent=save.open?"on":"off";$(".open").setAttribute("aria-pressed",save.open)};
  const flip=(q,k)=>$(q).onclick=()=>{save[k]=!save[k];store();if(!save.sound)hush();$(q+" b").textContent=save[k]?"on":"off";$(q).setAttribute("aria-pressed",save[k])};flip(".sw1","sound");flip(".sw2","fx");
  $$(".chk button").forEach(b=>b.onclick=()=>always("@"+b.dataset.k));$$(".hearit").forEach(b=>b.onclick=()=>always("@"+b.dataset.c));if($(".all"))$(".all").onclick=()=>always(...SOUNDS.map(c=>"@"+c));
  $$(".knows button").forEach(b=>b.onclick=()=>{const c=b.dataset.n;if(save.known[c])delete save.known[c];else save.known[c]=1;store();b.classList.toggle("yes2");b.setAttribute("aria-pressed",!!save.known[c])});
  $(".recheck").onclick=()=>{save.check=0;store();const go=()=>save.check<5?runCheck(parent,go):parent();go()};if($(".skipcheck"))$(".skipcheck").onclick=()=>{save.check=5;store();$(".skipcheck").remove()};
  const inp=$(".namein input"),say=$(".namein small");inp.value=save.name;
  inp.oninput=()=>{save.name=inp.value.normalize("NFD").replace(/[^A-Za-z]/g,"").slice(0,12);store();say.textContent=inp.value&&save.name!=inp.value?(save.name?"Will show as: "+save.name:"Please use the letters a to z."):""};
  $(".ask").onclick=()=>{
    $(".reset").innerHTML=`<p style="padding:4px 4px 8px"><b>Clear everything?</b> This can't be undone.</p><div class="two"><button class="line no">Keep</button><button class="line red yes">Clear</button></div>`;
    $(".reset").scrollIntoView({block:"nearest"});
    $(".no").onclick=parent;$(".yes").onclick=()=>{save=Object.assign(fresh(),{open:save.open,name:save.name,sound:save.sound,fx:save.fx});store();ART.clear();try{artKeys().forEach(x=>localStorage.removeItem(x))}catch(e){}parent()};
  };
}

/* The Android back button calls this. It returns false on the home screen. */
window.appBack=()=>{if(!goBack)return false;goBack();return true};
document.addEventListener("visibilitychange",()=>{if(document.hidden)hush()});
document.addEventListener("contextmenu",e=>e.preventDefault());
fit();home();findRecordings();
})();

"use strict";
/* Talk with Pip: cartoon talks between Pip and a friend, in which the child reads a reply and the friend answers it.
   app.js calls TALK once, with its own helpers, and gets the bench for Pip's Town. The voices are in the talks folder, one clip for each line. */
window.TALK=k=>{
const{app,P,I,pic,glyph,shape,passed,anim,fx,dress,endScreen}=k;
/* names in this file are short; on the page they all begin with t- */
const q=s=>s.replace(/([.#])([a-z])/g,"$1t-$2"),$=s=>app.querySelector(q(s)),$$=s=>[...app.querySelectorAll(q(s))];

/* ---------- The friends, with a mouth that talks ---------- */
const one=(s,a,b)=>{if(!s.includes(a))throw Error("talk.js: picture has changed");return s.replace(a,()=>b)},line='fill="none" stroke="#1f2a5a" stroke-linecap="round" stroke-width="3.5"';
const open=(x,y,a,b)=>`<ellipse class="t-open" cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#1f2a5a"/>`,lids=(c,r,...e)=>`<g class="t-lids" fill="${c}">${e.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
const mouth=(s,re,more)=>{const m=s.match(re);if(!m)throw Error("talk.js: no mouth");return one(s,m[0],`<g class="t-smile">${m[0]}</g>${more}`)};
const frog=s=>mouth(s.replace(/<g class="lids".*?<\/g>/,""),/<path d="M32 47Q50 62 68 47"[^>]*\/>/,open(50,52,11,8)+lids("#4fb457",9.6,[30,20],[70,20]));
const ART={pip:frog(P["pip-sit"]),pipshow:frog(P["pip-show"]),pipcheer:P["pip-cheer"],
  tam:mouth(P.tam,/<path d="M20 54Q26 60 32 54"[^>]*\/>/,`<path class="t-sad" d="M20 58Q26 51 32 58" ${line}/><path class="t-sad t-brow" d="M15 37L23 34M39 37L31 34" ${line}/>${open(26,56,6,5)}${lids("#e2b98c",5,[21,42],[33,42])}`),
  joan:mouth(P.joan,/<path d="M12 54Q18 60 24 54"[^>]*\/>/,`${open(18,56,6,5)}<g class="t-lids" fill="#f2c48d"><circle cx="8" cy="18" r="5.6"/><circle cx="26" cy="14" r="5.6"/></g>`),
  /* the other games show only Vik's head, so here he gets a body */
  vik:`<path d="M70 84Q100 86 94 56Q82 60 74 74Z" fill="#e8752a"/><path d="M94 56Q86 58 82 64L92 70Z" fill="#fff"/><path d="M50 50Q76 56 74 94H26Q24 56 50 50Z" fill="#e8752a"/><path d="M50 60Q64 68 62 94H38Q36 68 50 60Z" fill="#fff"/><ellipse cx="34" cy="94" rx="11" ry="5" fill="#a84d15"/><ellipse cx="66" cy="94" rx="11" ry="5" fill="#a84d15"/><g transform="translate(12 -5) scale(.76)">${P.vik}<path class="t-smile" d="M42 79Q50 86 58 79" ${line}/>${open(50,82,7,5)}${lids("#e8752a",5.6,[36,44],[64,44])}</g>`,
  lost:P.redhat,toothbrush:`<rect x="8" y="46" width="84" height="13" rx="6.5" fill="#4a90e2"/><path d="M10 47V30H40V47Z" fill="#fff" stroke="#9cc9dc" stroke-width="3"/><path d="M18 31V45M25 31V45M32 31V45" stroke="#9cc9dc" stroke-width="3"/>`,
  boots:[34,90].map(x=>`<g transform="translate(${x} 62) scale(-.36 .36)">${P.boot}</g>`).join("")};
const svg=(n,c="")=>`<svg viewBox="0 0 100 100" class="${c}" aria-hidden="true">${ART[n]||P[n]}</svg>`;
const letters=w=>[...w].map(c=>`<svg class="${/[aeiou]/i.test(c)?"t-v":""}" viewBox="0 0 ${glyph(c)[0]} 120" aria-hidden="true"><path d="${shape(c)}"/></svg>`).join("");
const words=t=>t.split(" ").map(w=>`<span class="t-w">${letters(w)}</span>`).join("");
const EAR='<svg viewBox="0 0 24 24" fill="none" stroke="#1f2a5a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5V14.5H8L13 19V5L8 9.5Z" fill="#1f2a5a"/><path d="M16.5 9Q18.5 12 16.5 15M19.5 6.5Q23 12 19.5 17.5"/></svg>';

/* ---------- The words ---------- */
/* who says it (p is Pip, f is the friend, nothing is the child), and the words. The clip has the same name: talks/t1.mp3 */
const LINES={t1:["f","Hello, Pip!"],p1:["p","Hello, Tam! How are you?"],t2:["f","I am sad. I lost my hat."],p2:["p","Oh no! What can we say to Tam?"],r1:["","I can help"],r2:["","a hug"],t3:["f","Oh, thank you!"],t4:["f","That is a big hug!"],p3:["p","Look! Where is the hat?"],r3:["","in the bag"],r4:["","on the log"],t5:["f","No hat in the bag! Look again."],t6:["f","My hat! Thank you!"],p4:["p","Your turn! Say it with me. Thank you!"],p5:["p","Well done! You helped Tam."],t7:["f","Bye bye!"],
j1:["f","Hello, Pip! Do you want a snack?"],a1:["p","Yes, please! What can we have?"],a2:["f","I have jam, and I have pie."],a3:["p","You pick! What shall we ask for?"],b1:["","jam"],b2:["","pie"],j2:["f","Here is the jam!"],j3:["f","Here is the pie!"],a4:["p","Yum yum! Say it with me. Thank you, Joan!"],j4:["f","Oh! Who is on my log?"],b3:["","a goat"],b4:["","a bee"],j5:["f","No, not a goat! Look again."],j6:["f","Yes! It is a bee. Hello, bee!"],a5:["p","Well done! You read it."],j7:["f","See you soon!"],
v1:["f","Hello, Pip! Look at my kite."],k1:["p","Wow! Can I play too?"],k2:["f","Hmm. What can I say to Pip?"],c1:["","we can play"],c2:["","take my kite"],k3:["p","Hooray! This is fun!"],k4:["p","Oh, thank you, Vik!"],v2:["f","Oh no! Where did the kite go?"],c3:["","in the pool"],c4:["","in the tree"],v3:["f","No, not in the pool! Look again."],v4:["f","There it is! Now we can take turns."],k5:["p","Say it with me. Your turn!"],k6:["p","Well done! You helped us play."],v5:["f","That was fun! Bye bye!"],
n1:["f","Hello, Pip. I am sleepy."],g1:["p","It is late, Tam. The moon is up."],g2:["p","What can we say to Tam?"],d1:["","good night"],d2:["","sleep well"],n2:["f","Good night, Pip!"],n3:["f","Thank you. You sleep well too!"],n4:["f","I need my lamp. Where is it?"],d3:["","on the bed"],d4:["","on the mat"],n5:["f","No, not on the mat! Look again."],n6:["f","My lamp! Thank you."],g3:["p","Say it with me. See you soon!"],g4:["p","Well done! Tam can sleep now."],
/* getting up */
ma:["p","Good morning, Tam! Wake up!"],mb:["f","Mmm. Just five more minutes."],mc:["p","Oh, Tam! What can we say to wake Tam up?"],md:["","get up, Tam"],me:["","the sun is up"],mf:["f","Get up? Oh, all right. But it is still dark!"],mg:["f","The sun is up? I can not see it!"],mh:["p","Let's help the sun. Tap, tap, tap!"],mi:["f","Oh, what a lovely sunny day! I am awake now."],mj:["f","I need to get dressed. What do I put on?"],mk:["","a jug"],ml:["","a shirt"],mm:["f","A jug? On my tummy? You are so silly! Look again."],mn:["f","My shirt! Now I look smart. Thank you!"],mo:["p","Say it with me. Good morning!"],mp:["p","Well done! What a lovely start to the day."],mq:["f","Good morning, everyone!"],
/* brushing teeth */
ua:["f","Hello, Pip! I had jam, and cake, and more jam."],ub:["p","Oh, Vik! Your teeth are all sticky!"],uc:["p","What can we say to Vik?"],ud:["","brush your teeth"],ue:["","can I help?"],uf:["f","Good idea! I want clean teeth."],ug:["f","Yes, please! Will you help me brush?"],uh:["f","But where is my toothbrush?"],ui:["","in the bin"],uj:["","in the cup"],uk:["f","In the bin? Yuck! No, no! Look again."],ul:["f","There it is! Thank you."],um:["p","Let's brush Vik's teeth. Tap, tap, tap!"],un:["f","That tickles!"],uo:["f","All clean! Look at my big smile."],up:["p","Say it with me. All clean!"],uq:["p","Well done! Will you brush your teeth too?"],ur:["f","Bye bye! Keep smiling!"],
/* at the shop */
sa:["f","Hello! Welcome to my shop. How can I help you?"],sb:["p","Hello, Vik! We want to make tea for Tam."],sc:["p","What shall we ask for?"],sd:["","an egg, please"],se:["","a cake, please"],sf:["f","An egg! Here you are. Hold it gently."],sg:["f","A cake! Mmm, good choice. Here you are."],sh:["p","Thank you! How much is it?"],si:["f","Three coins, please. Can you count them for me?"],sj:["f","Three coins! That is just right. Thank you."],sk:["p","Oh! Where did I put my bag?"],sl:["","in the cart"],sm:["","on the box"],sn:["f","Not in the cart! Look again."],so:["p","There it is! Thank you for helping me."],sp:["p","Say it with me. Thank you, Vik!"],sq:["f","You are welcome! Come back soon."],sr:["p","Well done! You are a good helper."],
/* dinner time */
ea:["f","Dinner is ready! Come and sit with me."],eb:["p","Mmm, that smells good! I am so hungry."],ec:["f","I made stew, and I made corn. What would you like?"],ed:["","hot stew"],ee:["","sweet corn"],ef:["f","Here is your stew. Blow on it. It is hot!"],eg:["f","Here is your corn. It is nice and sweet!"],eh:["p","Yum! Help me eat it all up. Tap, tap, tap!"],ei:["p","All gone! That was so good."],ej:["f","Do you want a bit more, Pip?"],ek:["","yes, a bit"],el:["","no, I am full"],em:["f","Here you are! I am so glad you like it."],en:["f","That is fine. You ate so well!"],eo:["p","Let me help tidy up. Where does the plate go?"],ep:["","in the sink"],eq:["","on the hat"],er:["f","On the hat? Ha ha! No! Look again."],es:["f","In the sink! What a kind helper."],et:["p","Say it with me. That was good!"],eu:["p","Well done! Dinner is more fun with you."],ev:["f","Good night, my dears!"],
/* a rainy day */
xa:["f","Listen, Pip! It is raining. Can we go out and play?"],xb:["p","Yes! But we will get wet. What do we need?"],xc:["","my boots"],xd:["","my hat"],xe:["f","Good idea! Boots keep my feet dry."],xf:["f","Good idea! My hat keeps my head dry."],xg:["p","Look at that mud! Let's jump. Tap, tap, tap!"],xh:["f","Oh no! There is mud all over me."],xi:["p","Oh dear. I splashed Tam. What can I say?"],xj:["","I am sorry"],xk:["","are you OK?"],xl:["f","That is all right, Pip. You said sorry. That is kind."],xm:["f","Yes, I am OK. Thank you for asking."],xn:["f","And now it is my turn to jump! Tap, tap, tap!"],xo:["p","Ha ha! Now we are both muddy!"],xp:["p","Say it with me. I am sorry!"],xq:["p","Well done! Kind words make friends feel better."],xr:["f","Let's go in and get warm. Bye bye!"],
/* said on a tap, with no bubble */
one:["p","One!"],two:["p","Two!"],three:["p","Three!"],splash:["p","Splash!"],big:["p","Big splash!"],yum:["p","Yum!"],munch:["p","Munch, munch!"],scrub:["p","Brush, brush!"],shine:["p","Up, up, up!"]};

/* ---------- The talks ---------- */
/* f: the friend. need: the sounds in the replies the child reads; the talk opens when all of them have been taught.
   left, right, prop: the pictures beside the friends. at: where the prop starts. */
const TALKS=[
{n:"Tam's lost hat",need:"c a n h e l p u g i b o",f:"tam",left:"bag",right:"log",prop:"lost",async go(){
  await say("t1");await wait(250);await pip("p1");dots(1);mood("issad",true);await say("t2");await wait(300);await say("p2");
  if(await ask(["r1","r2"])=="r2"){near(true);await wait(750);hearts();mood("issad",false);await say("t4");near(false);await wait(700)}else{mood("issad",false);await happy("t3")}
  dots(2);await pip("p3");await find(["r3","r4"],"r4","t5");put("head");await wait(1000);dots(3);await happy("t6");await wait(300);await say("p4");await aloud("thank you!");dots(4);await cheer("p5");await say("t7")}},
{n:"Joan's snacks",need:"j a m p ie g oa t b ee",f:"joan",left:"jam",right:"pie",async go(){
  await say("j1");await pip("a1");dots(1);await say("a2");await wait(200);await say("a3");
  const k=await ask(["b1","b2"]),jam=k=="b1";$(jam?"#left":"#right").innerHTML="";show(jam?"jam":"pie","pip");await say(jam?"j2":"j3");dots(2);await say("a4");await aloud("thank you!");dots(3);
  $("#left").innerHTML="";$("#right").innerHTML=svg("log");show("bee","");await say("j4");await find(["b4","b3"],"b4","j5");await happy("j6");dots(4);await cheer("a5");await say("j7")}},
{n:"Splash!",need:"m b oo2 t s h a",f:"tam",left:"boot",right:"hat",icon:"rain",rain:true,async go(){
  await say("xa");await pip("xb");dots(1);const boots=await ask(["xc","xd"])=="xc";$(boots?"#left":"#right").innerHTML="";show(boots?"boots":"hat",boots?"feet":"head");await happy(boots?"xe":"xf");
  $("#left").innerHTML=$("#right").innerHTML="";const mud=async(who,w)=>act("mud","Jump!",w,i=>{const m=$(who);m.classList.remove("t-jump");void m.offsetWidth;m.classList.add("t-jump");bits("mud",who,i==w?9:4);tapped(i==w?"big":"splash",0)});
  await say("xg");await mud("#pip",5);dots(2);mood("issad",true);spots("#friend");await say("xh");await say("xi");const k=await ask(["xk","xj"]);near(true);await wait(700);mood("issad",false);hearts();await say(k=="xj"?"xl":"xm");near(false);dots(3);
  await say("xn");await mud("#friend",3);spots("#pip");await say("xo");await say("xp");await aloud("I am sorry!");dots(4);await say("xq");await say("xr")}},
{n:"Brush, brush, brush",need:"b r sh t ee th c a n h e l p i u",f:"vik",left:"bin",right:"cup",prop:"toothbrush",async go(){
  await say("ua");await pip("ub");dots(1);await say("uc");await say(await ask(["ue","ud"])=="ud"?"uf":"ug");
  await say("uh");await find(["ui","uj"],"uj","uk");put("face");await wait(900);dots(2);await say("ul");near(true);await say("um");
  await act("toothbrush","Brush!",6,async i=>{const p=$("#prop");p.classList.remove("t-scrub");void p.offsetWidth;p.classList.add("t-scrub");bits("foam","#friend",3);tapped(i==3?"un":"scrub",1)});
  $("#prop").innerHTML="";near(false);hearts();dots(3);await happy("uo");await say("up");await aloud("all clean!");dots(4);await cheer("uq");await say("ur")}},
{n:"Vik's kite",need:"w ee c a n p l ay t a_e i_e oo2",f:"vik",left:"pool",right:"tree",prop:"kite",at:"frd",async go(){
  await say("v1");await pip("k1");dots(1);await say("k2");
  if(await ask(["c1","c2"])=="c1"){put("mid");await cheer("k3")}else{put("pip");await cheer("k4")}
  dots(2);put("");await wait(900);await say("v2");await find(["c3","c4"],"c4","v3");put("mid");await wait(900);dots(3);await happy("v4");await say("k5");await aloud("your turn!");dots(4);await cheer("k6");await say("v5")}},
{n:"Good night, Tam",need:"g oo d n igh t s l ee p w e ll o b m a",f:"tam",left:"mat",right:"bed",prop:"lamp",night:true,async go(){
  await say("n1");await say("g1");dots(1);await wait(200);await say("g2");await say(await ask(["d1","d2"])=="d1"?"n2":"n3");dots(2);
  await say("n4");await find(["d3","d4"],"d3","n5");put("mid");await wait(900);dots(3);await happy("n6");await say("g3");await aloud("see you soon!");dots(4);await say("g4");mood("sleepy",true);show("zzz","zz");await wait(1800)}},
{n:"At the shop",need:"a n e g ea c a_e i ar t o b x",f:"vik",left:"cart",right:"box",prop:"bag",icon:"shop",async go(){
  await say("sa");await pip("sb");dots(1);await say("sc");const egg=await ask(["sd","se"])=="sd",b=$("#prop").innerHTML;show(egg?"egg":"cake","frd");await say(egg?"sf":"sg");put("pip");await wait(800);
  await pip("sh");await say("si");await act("coin","Pay",3,i=>{bits("coin","#pip",1,"#friend");tapped(["one","two","three"][i-1],0)});dots(2);await happy("sj");
  $("#prop").innerHTML=b;put("");await say("sk");await find(["sm","sl"],"sm","sn");put("pip");await wait(800);dots(3);await cheer("so");await say("sp");await aloud("thank you, Vik!");dots(4);await say("sq");await cheer("sr")}},
{n:"Good morning, Tam",need:"g e t u p s n j sh ir",f:"tam",left:"jug",right:"shirt",night:true,icon:"sun",async go(){
  mood("sleepy",true);show("zzz","zz");await pip("ma");await say("mb");dots(1);await say("mc");await say(await ask(["md","me"])=="md"?"mf":"mg");
  await say("mh");await act("sun","Up!",4,i=>{$("#sun").style.setProperty("--up",i/4);tapped("shine",0);if(i==2)$("#moon").hidden=true;if(i==3)$("#game").classList.remove("t-night")});
  $("#prop").innerHTML="";mood("sleepy",false);dots(2);await happy("mi");await say("mj");await find(["ml","mk"],"ml","mm");$("#right").innerHTML="";show("shirt","body");dots(3);await wait(500);await happy("mn");await say("mo");await aloud("good morning!");dots(4);await cheer("mp");await say("mq")}},
{n:"Dinner with Joan",need:"h o t s ew w ee c or n y e b i f u ll ng a",f:"joan",left:"hat",right:"sink",icon:"stew",async go(){
  await say("ea");await pip("eb");dots(1);await say("ec");const stew=await ask(["ee","ed"])=="ed",food=stew?"stew":"corn";show(food,"eat");await say(stew?"ef":"eg");
  const eat=n=>act(food,"Eat!",n,i=>{$("#prop svg").style.cssText="transition:transform .3s;transform-origin:50% 100%;transform:scale("+(1-i/n)+")";bits("crumb","#prop",3);tapped(i%2?"munch":"yum",0)});
  await say("eh");await eat(5);dots(2);await cheer("ei");await say("ej");if(await ask(["ek","el"])=="ek"){show(food,"eat");await say("em");await eat(2)}else await say("en");
  show("plate","eat");dots(3);await say("eo");await find(["eq","ep"],"ep","er");put("");await wait(900);await happy("es");await say("et");await aloud("that was good!");dots(4);await cheer("eu");await say("ev")}}];

/* ---------- How a talk runs ---------- */
const NAME={tam:"Tam",joan:"Joan",vik:"Vik"},FACE={tam:.27,joan:.18,vik:.5};let T=null,run=0,audio=null,stopNow=null,last=null,busy=0;
/* leaving a talk stops everything that was still to come */
class Gone extends Error{}
const guard=id=>{if(id!=run)throw new Gone};
const wait=async ms=>{const id=run;await new Promise(r=>setTimeout(r,ms));guard(id)};
const hush=()=>{if(audio)audio.pause();if(stopNow)stopNow();audio=stopNow=null};
document.addEventListener("visibilitychange",()=>{if(document.hidden&&audio)audio.pause()});
/* play a clip, and light each word in time with it. With the sound off, or a clip missing, the words still light up */
function sound(n,spans){hush();const on=k.save().sound,a=on?audio=new Audio(n.includes("-")?k.clipOf(n):`talks/${n}.mp3`):{},len=spans.map(s=>+s.dataset.n),sum=len.reduce((x,y)=>x+y,0);
  return new Promise(done=>{let over=false,held=document.hidden,t0=performance.now(),seen=t0;const guess=600+sum*85;
    const end=()=>{if(over)return;over=true;clearInterval(tick);spans.forEach(s=>s.classList.remove("t-lit"));done()};stopNow=end;
    const start=()=>{if(on)a.play().catch(()=>{if(!document.hidden)setTimeout(end,Math.max(0,guess-performance.now()+t0))})};
    const tick=setInterval(()=>{const t=performance.now();if(document.hidden){held=true;t0+=t-seen;seen=t;return}seen=t;if(held){held=false;start()}
      const d=a.duration||0,f=a.error||!d?(t-t0)/guess:a.currentTime/d;let x=0;spans.forEach((s,i)=>{const from=x/sum;x+=len[i];s.classList.toggle("t-lit",f>=from&&f<x/sum)});if(t-t0>(on&&!a.error?Math.max(guess,d*1000)+1500:guess))end()},50);
    a.onended=end;if(!held)start()})}
const timed=(box,t)=>{const s=[...box.querySelectorAll(".t-w")];t.split(" ").forEach((w,i)=>s[i].dataset.n=w.length+1+(/[.!?,]$/.test(w)?4:0));return s};
async function say(n,again){const id=run,[who,t]=LINES[n],b=$("#bubble"),me=$(who=="p"?"#pip":"#friend");if(!again)last=n;
  $$(".who").forEach(x=>x.classList.remove("t-talk","t-lift"));b.hidden=true;b.innerHTML=words(t);b.setAttribute("aria-label",t);void b.offsetWidth;b.hidden=false;
  const r=b.getBoundingClientRect(),m=me.getBoundingClientRect(),z=k.scale();b.style.setProperty("--tail",Math.max(20,Math.min(r.width/z-44,(m.left+m.width*(who=="f"?FACE[T.f]:.5)-r.left)/z-12))+"px");
  me.classList.add("t-talk","t-lift");await sound(n,timed(b,t));me.classList.remove("t-talk","t-lift");guard(id)}
const dots=n=>$("#dots").innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<n?"t-on":""}"></i>`).join("");
/* with the TV remote, the highlight goes to what the child should press */
const focus=e=>{if(window.TV)e.focus({preventScroll:true})};
const clear=()=>{$("#panel").innerHTML="";$("#panel").onclick=null};
/* two replies: the child reads, may tap the ear, then picks */
function ask(ks){const id=run,p=$("#panel");p.innerHTML=ks.map(n=>`<div class="t-choice"><button class="t-card" data-k="${n}" aria-label="${LINES[n][1]}">${words(LINES[n][1])}</button><button class="t-round t-ear" data-k="${n}" aria-label="Hear: ${LINES[n][1]}">${EAR}</button></div>`).join("");
  $$(".card").forEach(c=>timed(c,LINES[c.dataset.k][1]));focus($(".card"));
  return new Promise(ok=>p.onclick=async e=>{const b=e.target.closest("button");if(!b||id!=run)return;const n=b.dataset.k,c=$$(".card").find(x=>x.dataset.k==n);
    if(b.matches(".t-ear")){sound(n,[...c.children]);return}
    p.onclick=null;c.classList.add("t-picked");$$(".card").forEach(x=>x!=c&&x.classList.add("t-dim"));await sound(n,[...c.children]);if(id==run){clear();ok(n)}})}
function hearts(){for(let i=0;i<5;i++){const h=document.createElement("div");h.className="t-heart";h.innerHTML=svg("heart");h.style.left=`calc(50cqw + ${(i-2)*34}px)`;h.style.animationDelay=i*.12+"s";$("#scene").append(h);setTimeout(()=>h.remove(),1900)}}
/* the small steps that every talk is made from */
const face=n=>$("#pip").innerHTML=svg(n),mood=(c,on)=>$("#friend").classList.toggle("t-"+c,on),near=on=>$("#pip").classList.toggle("t-near",on);
const put=at=>$("#prop").className="t-thing"+(at?" t-"+at:""),show=(n,at)=>{put(at);$("#prop").innerHTML=svg(n)};
const pip=async n=>{face("pipshow");await say(n);face("pip")};
const happy=async n=>{mood("hop",true);await say(n);mood("hop",false)};
const cheer=async n=>{face("pipcheer");$("#pip").classList.add("t-hop");await say(n);$("#pip").classList.remove("t-hop");face("pip")};
async function find(ks,right,wrong){while(await ask(ks)!=right){clear();if($("#left").innerHTML){$("#left").classList.add("t-wob");await wait(1000);$("#left").classList.remove("t-wob")}await say(wrong);$("#right").classList.add("t-glow");$("#prop").classList.add("t-glow")}
  clear();$$(".thing").forEach(x=>x.classList.remove("t-glow"))}
/* tap to help: a big button, pressed n times, and each press does something */
async function act(n,word,times,on){const id=run,p=$("#panel");p.innerHTML=`<button class="t-act t-beat" id="t-act" aria-label="${word}">${svg(n)}<span>${word}<b>${"<i></i>".repeat(times)}</b></span></button>`;const b=$("#act");focus(b);let i=0,t=0;
  await new Promise(ok=>b.onclick=()=>{if(id!=run||i>=times||performance.now()-t<250)return;t=performance.now();i++;$$("#act i").forEach((x,j)=>x.classList.toggle("t-on",j<i));on(i);if(i==times){b.classList.remove("t-beat");ok()}});await wait(1100);clear()}
/* a short word on each tap; a longer one is not cut off */
const tapped=(n,keep)=>{if(performance.now()<busy)return;if(keep&&LINES[n][0]=="f")busy=performance.now()+1300;sound(n,[])};
/* little pictures that fly out from someone, or over to someone */
function bits(n,from,count,to){const z=k.scale(),s=$("#scene").getBoundingClientRect(),mid=e=>{const r=$(e).getBoundingClientRect();return[(r.left+r.width/2-s.left)/z-23,(r.top+r.height*.55-s.top)/z-23]},[x,y]=mid(from);
  for(let i=0;i<count;i++){const d=document.createElement("div"),a=to?mid(to).map((v,j)=>v-[x,y][j]):[(i-(count-1)/2)*44,-60-Math.random()*70];d.className="t-bit";d.innerHTML=svg(n);d.style.cssText=`left:${x}px;top:${y}px;--dx:${a[0]}px;--dy:${a[1]}px`;$("#scene").append(d);setTimeout(()=>d.remove(),900)}}
const spots=who=>$(who).insertAdjacentHTML("beforeend",[[30,62],[58,50],[70,72]].map(([x,y])=>`<span style="position:absolute;left:${x}%;top:${y}%;width:20%;height:20%">${svg("mud")}</span>`).join(""));
async function aloud(t){const id=run,p=$("#panel");p.innerHTML=`<div class="t-say"><span class="t-phrase">${words(t)}</span><button class="t-yes" id="t-said">${svg("smile")}I said it</button></div>`;const b=$("#said");focus(b);await new Promise(r=>b.onclick=r);guard(id);clear()}

const LAND='<svg id="t-land" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true"><rect class="t-sky" width="400" height="400" fill="#cdebf7"/><path class="t-h1" d="M0 205Q90 135 210 195T400 165V400H0Z" fill="#a9dfb4"/><path class="t-h2" d="M0 235Q130 195 260 228T400 215V400H0Z" fill="#8bd3a0"/><path class="t-h3" d="M0 330Q200 292 400 326V400H0Z" fill="#6fc78a"/></svg>';
const leave=()=>{run++;hush()};
async function talk(t){
  k.hush();leave();const id=run;T=t;last=null;busy=0;k.back(()=>{leave();bench()});dress("talk");
  app.innerHTML=`<div class="main t-game${t.night?" t-night":""}${t.rain?" t-wet":""}" id="t-game"><div id="t-scene">${LAND}<div id="t-moon"${t.night?"":" hidden"}>${svg("moon")}</div><div id="t-sun">${svg("sun")}</div><div class="t-thing" id="t-left">${svg(t.left)}</div><div class="t-thing" id="t-right">${svg(t.right)}</div><div class="t-thing" id="t-prop">${t.prop?svg(t.prop):""}</div><button class="t-who" id="t-pip" aria-label="Pip. Hear it again">${svg("pip")}</button><button class="t-who t-away" id="t-friend" aria-label="${NAME[t.f]}. Hear it again">${svg(t.f)}</button><div id="t-rain"${t.rain?"":" hidden"}></div><div id="t-bubble" hidden></div></div><div id="t-panel" aria-live="polite"></div><div id="t-top"><button class="t-round back" aria-label="Back">${I.back}</button><div id="t-dots" role="img" aria-label="Progress"></div></div></div>`;
  put(t.at||"");dots(0);app.querySelector(".back").onclick=()=>{leave();bench()};
  /* while a question is waiting, tapping a friend says the last line again */
  $$(".who").forEach(b=>b.onclick=()=>{if(last&&$("#panel").childElementCount&&!$(".picked"))say(last,true).catch(()=>{})});
  try{await wait(400);mood("away",false);await wait(1100);await t.go();dots(5);k.save().talks[t.n]=1;k.store();await wait(500);endScreen(bench,false,"p-done")}
  catch(e){if(!(e instanceof Gone))throw e}
}

/* ---------- Read a story with Pip ---------- */
/* The app's own stories. Pip reads each page while its words light up, then the child reads it too and turns the page.
   Every story can be opened, because Pip does the reading; the child is asked to read only the stories whose sounds they have reached.
   The clips are the app's: tt- title, sp- page, sq- question, w- one word. To give Pip his own voice here, only the names in this part need to change. */
const plain=w=>w.replace(/[^a-z]/gi,"").toLowerCase(),starred=s=>"story "+s.id;
function books(){
  leave();k.hush();k.back(bench);dress("page");
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><h1>Stories with Pip</h1></div><div class="parent tiles books4">${k.STORIES.map((s,i)=>`<button class="white bookc" data-i="${i}" aria-label="Story: ${s.title}">${k.scenery(s.pages[0][1],s.land,s.id)}<span>${s.title}</span>${k.save().talks[starred(s)]?pic("star","badge"):""}</button>`).join("")}</div>`;
  app.querySelector(".back").onclick=()=>bench();app.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>tell(k.STORIES[b.dataset.i]));k.play("i-shelf");
}
async function tell(s){
  k.hush();leave();const id=run,own=k.readStory(s);last=null;k.back(books);dress("talk");
  app.innerHTML=`<div class="main t-game t-book" id="t-game"><div id="t-pic"></div><div id="t-side"><div id="t-read"><button id="t-teller" aria-label="Pip. Hear it again">${svg("pipshow")}</button><div id="t-text"></div></div><div id="t-panel" aria-live="polite"></div></div><div id="t-top"><button class="t-round back" aria-label="Back">${I.back}</button><div id="t-dots" role="img" aria-label="Progress"></div></div></div>`;
  app.querySelector(".back").onclick=books;dots(0);
  const pip=$("#teller"),box=$("#text"),p=$("#panel"),pages=[[s.title,s.pages[0][1],"tt-"+s.id],...s.pages.map(([t,art],i)=>[t,art,"sp-"+s.id+"-"+i])];
  const read=async(clip,t)=>{pip.classList.add("t-talk","t-lift");await sound(clip,t?timed(box,t):[]);pip.classList.remove("t-talk","t-lift");guard(id)};
  try{
    for(let n=0;n<pages.length;n++){const[t,art,clip]=pages[n];
      $("#pic").innerHTML=k.scenery(art,s.land,s.id);box.innerHTML=t.split(" ").map(w=>`<button class="t-w" aria-label="${plain(w)}">${letters(w)}</button>`).join("");clear();await wait(350);await read(clip,t);
      if(!n){await wait(500);continue}
      p.innerHTML=`<button class="t-round t-ear" aria-label="Hear this page again">${EAR}</button><button class="t-yes" id="t-said" aria-label="${own?"I read it too":"Next page"}">${own?svg("smile")+"I read it too!":I.next+"Next page"}</button>`;
      const again=()=>read(clip,t).catch(()=>{});pip.onclick=p.querySelector(".t-ear").onclick=again;
      /* one word at a time; "a" is not said alone, so the whole page is read */
      [...box.children].forEach(b=>b.onclick=()=>plain(b.textContent||b.getAttribute("aria-label"))=="a"?again():(b.dataset.n=1,sound("w-"+b.getAttribute("aria-label"),[b])));
      focus($("#said"));await new Promise(r=>$("#said").onclick=r);guard(id);pip.onclick=null;dots(n);
    }
    /* one question about the story */
    const q="sq-"+s.id,right=s.pick[0];clear();$("#pic").innerHTML=`<div class="t-picks">${k.mix(s.pick).map(x=>`<button data-w="${x}" aria-label="${x.replace(/^pip.*/,"Pip").replace("oiljar","jar of oil")}">${svg(x)}</button>`).join("")}</div>`;
    box.innerHTML=s.ask.split(" ").map(w=>`<span class="t-w">${letters(w)}</span>`).join("");p.innerHTML=`<button class="t-round t-ear" aria-label="Hear the question again">${EAR}</button>`;
    const ask=()=>read(q,s.ask).catch(()=>{});pip.onclick=p.querySelector(".t-ear").onclick=ask;const picks=[...$("#pic").querySelectorAll("button")];focus(picks[0]);
    const chosen=new Promise(ok=>picks.forEach(b=>b.onclick=()=>{if(b.dataset.w==right){picks.forEach(x=>{x.onclick=null;x.classList.add(x==b?"t-picked":"t-dim")});ok()}else{anim(b,"wig");fx("soft");ask()}}));
    ask();await chosen;guard(id);hush();pip.onclick=null;fx("star");pip.innerHTML=svg("pipcheer");pip.classList.add("t-hop");k.save().talks[starred(s)]=1;k.store();await wait(1300);endScreen(books,false,"p-done")
  }catch(e){if(!(e instanceof Gone))throw e}
}

/* ---------- The bench: one card for each talk ---------- */
/* the first talk is always open, so that the door at home never leads to a page of closed cards: every reply can be heard as well as read */
let from=k.playroom; // where Back goes: home or Pip's Town
const isOpen=t=>t==TALKS[0]||t.need.split(" ").every(passed);
function bench(){
  k.hush();k.back(from);dress("page");
  app.innerHTML=`<div class="top"><button class="round back" aria-label="Back">${I.back}</button><h1>Talk with Pip</h1></div><div class="parent tiles">${TALKS.map((t,i)=>`<button class="white tile2 t-tile${isOpen(t)?"":" shut"}" data-i="${i}" aria-label="${t.n}${isOpen(t)?"":", not open yet"}"><span class="t-two">${svg(t.f,"p")}${svg(t.icon||t.prop||t.right,"p")}</span><span>${t.n}</span>${k.save().talks[t.n]?pic("star","badge"):""}</button>`).join("")}<button class="white tile2 t-tile t-scrap" aria-label="My scrapbook"><span class="t-two">${svg("book","p")}</span><span>My scrapbook</span></button></div><button class="t-tostory" aria-label="Read a story with Pip"><span class="t-two">${svg("pipshow","p")}${svg("book","p")}</span><span>Read a story with Pip</span></button>`;
  app.querySelector(".back").onclick=()=>from();$(".tostory").onclick=books;$(".scrap").onclick=()=>k.scrapbook(bench);app.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>b.classList.contains("shut")?(anim(b,"wig"),fx("soft")):talk(TALKS[b.dataset.i]));
}
const PLACE=()=>`<svg class="p place" viewBox="0 0 120 100" aria-hidden="true"><path d="M6 60H114V70H6ZM6 40H114V50H6Z" fill="#c98a45"/><path d="M18 36V94M102 36V94" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M42 4H78Q88 4 88 13T78 22H66L58 31L56 22H42Q32 22 32 13T42 4Z" fill="#fff" stroke="#1f2a5a" stroke-width="2.5"/><svg x="12" y="28" width="46" height="46" viewBox="0 0 100 100">${P["pip-sit"]}</svg><svg x="62" y="26" width="46" height="46" viewBox="0 0 100 100">${P.tam}</svg></svg>`;
return{n:"Talk with Pip",i:PLACE,ok:()=>true,open:(f=k.playroom)=>{from=f;bench()}};
};

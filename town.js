"use strict";
/* Pip's Town: five games in which the child changes a scene and the scene answers back.
   app.js calls TOWN once, with its own helpers, and gets the five games for the Play page. */
window.TOWN=k=>{
const{P,$,$$,I,L,W,pic,units,uniq,mix,pickN,apart,alike,anim,burst,calm,fx,play,playThen,ask,mark,draggable,inside,local,fresher}=k;
const sound=()=>k.save().sound,wait=ms=>new Promise(r=>setTimeout(r,ms));
/* place something on the stage: [across, down] in % for a screen on its side, then for an upright one */
const at=(html,[x,y],[px,py],c="")=>`<div class="at ${c}" style="--l:${x}%;--t:${y}%;--pl:${px}%;--pt:${py}%">${html}</div>`;
const bg=d=>`<svg class="tbg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${d}</svg>`;
const stage=(name,back,html)=>`<div class="stage ${name}">${bg(back)}${html}</div>`;
const label=(w,c="")=>`<span class="word k${w.length>4?5:w.length>3?4:3} ${c}">${W(w)}</span>`;
const dots=(n,i)=>`<div class="tdots" aria-hidden="true">${Array.from({length:n},(_,j)=>j<i?pic("star"):"<i></i>").join("")}</div>`;
/* say some clips, then go on; also goes on when the sound is off or a clip is missing */
function sayThen(el,list,then,quiet=900){
  let gone=false;const go=()=>{if(gone)return;gone=true;if(el.isConnected)then()};list=list.filter(Boolean);
  if(sound()){playThen(go,...list);setTimeout(go,1300*list.length+1500)}else{play(...list);setTimeout(go,quiet)}
}
const later=(el,ms,f)=>setTimeout(()=>el.isConnected&&f(),ms);
/* move something and wait until it is there */
const glide=(e,frames,ms,easing="ease-in-out")=>{const a=e.animate(frames,{duration:calm()?1:ms,easing,fill:"forwards"});return Promise.race([new Promise(r=>a.onfinish=r),wait(ms+300)]).then(()=>a)};
const famAll=()=>k.FAM.flatMap(k.famWords),readList=()=>uniq([...k.readWords(),...famAll()]);
const drawnWords=()=>uniq([...k.words(),...famAll()]).filter(w=>P[w]&&!["sat","sit","nap"].includes(w));

/* ---------- 1. Word train ---------- */
const spell=w=>units(w).map(u=>u.g).join("-"),whole=w=>!units(w).some(u=>u.g[1]=="_");
let BY=null;const wordOf=load=>{if(!BY){BY={};uniq([...Object.keys(k.WORD),...k.READ,...k.AT]).filter(whole).forEach(w=>BY[spell(w)]=w)}return BY[load.map(u=>u.g).join("-")]};
/* three words that share most of their sounds, so a few tiles make them all */
function trainSet(n,used=[]){
  const pool=drawnWords().filter(w=>units(w).length==n&&whole(w)&&!used.includes(w)),near=(a,b)=>units(a).filter((u,i)=>u.g==units(b)[i].g).length>=n-(n>3?2:1);
  for(let t=0;t<120&&pool.length>2;t++){
    const l=[pickN(pool,1)[0]];while(l.length<3){const o=pool.filter(w=>!l.includes(w)&&l.some(x=>near(x,w))&&!l.some(x=>alike(x,w)));if(!o.length)break;l.push(pickN(o,1)[0])}
    if(l.length<3)continue;const say={};let same=true;l.flatMap(units).forEach(u=>{if(say[u.g]&&say[u.g]!=u.s)same=false;say[u.g]=u.s});
    if(same&&Object.keys(say).length<7)return{words:mix(l),tiles:mix(Object.entries(say).map(([g,s])=>({g,s})))};
  }
  return null;
}
const wheel=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#1f2a5a"/><circle cx="${x}" cy="${y}" r="${r*.45}" fill="#ffc93c"/>`;
const ENGINE=`<svg class="engine" viewBox="0 0 190 165" aria-hidden="true"><path d="M0 128H16" stroke="#1f2a5a" stroke-width="7"/><path d="M12 34H82V140H12Z" fill="#d0342c"/><rect x="24" y="52" width="46" height="38" rx="6" fill="#cdebf7"/><path d="M4 34H90V22Q47 8 4 22Z" fill="#8f1f3f"/><path d="M82 72H156Q176 72 176 92V140H82Z" fill="#d0342c"/><path d="M126 72V40H120V30H154V40H148V72Z" fill="#1f2a5a"/><circle cx="168" cy="102" r="11" fill="#ffc93c"/><path d="M174 124L190 142H168Z" fill="#1f2a5a"/>${wheel(46,140,22)}${wheel(108,144,17)}${wheel(154,144,17)}</svg>`;
const CARS=["#4a90e2","#f39a3d","#4fb457","#a06cd5","#e2576b"];
const train=set=>({title:"Word train",cls:"town",draw(m,done,first){
  const{words:ws,tiles}=set,n=units(ws[0]).length,load=Array(n).fill(null),been=new Set();let busy=false;
  m.innerHTML=stage("station",'<path d="M0 0H100V60H0Z" fill="#cdebf7"/><path d="M0 34Q25 22 50 32T100 28V100H0Z" fill="#9bd66f"/><path d="M0 64Q30 58 60 62T100 60V100H0Z" fill="#7cc65a"/>',
    ws.map((w,i)=>at(`<button class="white stn" data-w="${w}" aria-label="${w}">${pic(w)}</button>`,[26+i*24,22],[18+i*32,21])).join("")+
    `<div class="rail far"><div class="mtrain">${"<i></i>".repeat(n)}${ENGINE}</div></div><div class="rail near"></div>`+
    at(`<div class="ltrain n${n}">${load.map((_,i)=>`<button class="car" data-i="${i}" style="--c:${CARS[i%5]}" aria-label="Wagon ${i+1}"><span></span></button>`).join("")}${ENGINE}</div>`,[50,59],[50,56],"rolls")+
    at(`<div class="ttray still t${tiles.length}">${tiles.map((t,i)=>`<button class="white ttile" data-i="${i}" data-g="${t.g}" aria-label="Letters ${t.g}">${L(t.g)}</button>`).join("")}</div>`,[44,85],[40,78])+
    at(`<button class="lever" aria-label="Pull the lever"><svg viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="68" width="68" height="28" rx="12" fill="#8a5a2b"/><g class="arm"><path d="M50 78V24" stroke="#1f2a5a" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="18" r="15" fill="#d0342c"/></g></svg></button>`,[80,82],[86,78]));
  const st=$(".stage",m),cars=$$(".car",m),big=$(".rolls",m),mini=$(".mtrain",m),lever=$(".lever",m);
  const hint=()=>{const full=load.every(Boolean);lever.classList.toggle("ready",full&&!busy);if(been.size||load.some(Boolean))$$(".ttile",m).forEach(b=>b.classList.remove("nudge"))};
  const put=(i,t)=>{if(busy||i<0)return;load[i]=t;$("span",cars[i]).innerHTML=t?L(t.g):"";cars[i].setAttribute("aria-label",`Wagon ${i+1}${t?", letters "+t.g:""}`);if(t){anim(cars[i],"pop");fx("snap");play("@"+t.s)}else fx("soft");hint()};
  $$(".ttile",m).forEach((b,i)=>draggable(b,()=>{const e=load.findIndex(x=>!x);if(e<0){if(!busy)anim(lever,"wig")}else put(e,tiles[i])},e=>put(cars.findIndex(c=>inside(e,c,6)),tiles[i])));
  cars.forEach((c,i)=>c.onclick=()=>load[i]&&put(i,null));
  $$(".stn",m).forEach(b=>b.onclick=()=>{if(!busy)play("w-"+b.dataset.w)});
  const puff=()=>{if(calm())return;const e=document.createElement("i");e.className="smoke";$(".engine",big).before(e);e.animate([{transform:"scale(.4)",opacity:.9},{transform:"translate(-26px,-60px) scale(1.7)",opacity:0}],{duration:900}).onfinish=()=>e.remove()};
  const empty=()=>{busy=false;load.fill(null);cars.forEach((c,i)=>{$("span",c).innerHTML="";c.setAttribute("aria-label",`Wagon ${i+1}`)});lever.classList.remove("pulled");hint()};
  async function drive(w){
    let stop=$$(".stn",m).find(b=>b.dataset.w==w);const extra=!stop;
    fx("grow");const off=await glide(big,[{transform:"none"},{transform:"translateX(-10px)",offset:.15},{transform:`translateX(${st.clientWidth}px)`}],1100,"ease-in");if(!st.isConnected)return;
    if(extra){st.insertAdjacentHTML("beforeend",at(`<div class="white stn surprise">${P[w]?pic(w):label(w)}</div>`,[50,22],[50,21],"fore"));stop=$(".surprise",m)}
    const to=stop.closest(".at").offsetLeft-mini.offsetWidth/2,w0=-mini.offsetWidth-10;mini.style.visibility="visible";
    const come=await glide(mini,[{transform:`translateX(${w0}px)`},{transform:`translateX(${to}px)`}],1300,"ease-out");if(!st.isConnected)return;
    anim(stop,"hopper");burst(stop,extra?5:8);fx(extra?"snap":"star");play("w-"+w);
    if(!extra){been.add(w);stop.classList.add("ok")}
    await wait(1100);if(!st.isConnected)return;
    const go=await glide(mini,[{transform:`translateX(${to}px)`},{transform:`translateX(${st.clientWidth+20}px)`}],700,"ease-in");mini.style.visibility="";[come,go].forEach(a=>a.cancel());
    if(!st.isConnected)return;if(extra)stop.closest(".at").remove();
    empty();const back=await glide(big,[{transform:`translateX(${-st.clientWidth}px)`},{transform:"none"}],900,"ease-out");[off,back].forEach(a=>a.cancel());
    if(been.size==ws.length)done();
  }
  lever.onclick=()=>{
    if(busy)return;if(!load.every(Boolean)){cars.forEach((c,i)=>load[i]||anim(c,"wig"));fx("soft");return}
    busy=true;lever.classList.add("pulled");lever.classList.remove("ready");puff();later(st,400,puff);const w=wordOf(load);m.dataset.last=w||"";
    sayThen(st,[...load.map(t=>"@"+t.s),w&&"w-"+w],()=>{if(w)drive(w);else{puff();anim(big.firstElementChild,"wig");fx("soft");later(st,700,empty)}},700);
  };
  $$(".ttile",m)[0].classList.add("nudge");ask(first,"i-train");
}});

/* ---------- 2. Lily pad river ---------- */
/* x and qu hide other sounds, so their words are never used as "wrong" ones for those sounds */
const HIDES={c:/x|qu/,s:/x/,w:/qu/};
function riverSets(n){
  const all=readList().filter(w=>w.length>1&&w.length<6),out=[];
  for(const c of uniq([...fresher(k.letters(),6),...mix(k.letters())])){
    const g=k.show(c),s=k.saysOf(c),good=mix(all.filter(w=>units(w).some(u=>u.g==g&&u.s==s))),bad=mix(all.filter(w=>!w.includes(g)&&!units(w).some(u=>u.s==s)&&!(HIDES[s]&&HIDES[s].test(w))));
    if(good.length>3&&bad.length>3)out.push({c,good,bad});if(out.length==n)break;
  }
  return out;
}
let two=false;
const PAD='<svg viewBox="0 0 200 120" aria-hidden="true"><ellipse cx="100" cy="70" rx="96" ry="44" fill="#1f7a4d"/><path d="M100 62L188 40A96 44 0 1 1 164 28Z" fill="#4fb457"/></svg>';
const river=set=>({title:"Lily pad river",cls:"town",draw(m,done,first){
  const{c,good,bad}=set,can2=good.length>7,rows=4;
  function lay(){
    const pair=two&&can2,who=pair?["pip-sit","tam"]:["pip-sit"],per=pair?3:2,G=mix(good),B=mix(bad);let row=0,turn=0,over=false;
    const pads=[...Array(rows).keys()].flatMap(r=>mix([...G.splice(0,per-1).map(w=>[w,1]),[B.pop(),0]]).map(([w,ok],i)=>{const a=per==2?[34,70][i]+(r%2?5:-3):[25,52,79][i],b=per==2?[27,73][i]+(r%2?4:-4):[18,50,82][i];
      return at(`<button class="pad" data-w="${w}" data-r="${r}" data-ok="${ok}" aria-label="${w}">${PAD}${label(w)}</button>`,[25+r*16.5,a],[b,74-r*14],"padat")})).join("");
    m.innerHTML=stage("river"+(pair?" pairs":""),'<rect width="100" height="100" fill="#7cc8e6"/><g class="ripple" fill="none" stroke="#fff" stroke-width=".7" opacity=".7"><path d="M20 40Q26 37 32 40M60 34Q66 31 72 34M34 66Q40 63 46 66M66 78Q72 75 78 78M46 50Q52 47 58 50"/></g>',
      '<i class="bank b0"></i><i class="bank b1"></i>'+pads+at(`<button class="white tsign" aria-label="Letters ${k.show(c)}, hear it again">${L(k.show(c))}</button>`,[50,9],[50,12])+
      who.map((w,i)=>at(pic(w),[9,pair?[42,68][i]:55],[pair?[32,68][i]:50,86],"hopp h"+i)).join("")+
      (can2?at(`<button class="white twob" aria-label="${pair?"Play alone":"Two players"}">${pic("pip-sit")}${pair?"":pic("tam")}</button>`,[90,12],[86,12]):""));
    const st=$(".stage",m),h=$$(".hopp",m),show=()=>{$$(".pad",m).forEach(b=>b.classList.toggle("next",+b.dataset.r==row&&!b.classList.contains("taken")));h.forEach((x,i)=>x.classList.toggle("turn",pair&&i==turn&&!over))};
    const jump=(x,to)=>{["--l","--t","--pl","--pt"].forEach(v=>x.style.setProperty(v,to[v]));anim($(".p",x),"hopper");fx("hop")};
    $$(".pad",m).forEach(b=>b.onclick=()=>{
      const w=b.dataset.w;if(over||+b.dataset.r!=row||b.classList.contains("taken")){play("w-"+w);return}
      if(b.dataset.ok!="1"){anim(b,"wig");fx("soft");mark(c,false);play("w-"+w,"@"+c);return}
      mark(c,true);b.classList.add("taken");const p=b.closest(".at").style,to={};["--l","--t","--pl","--pt"].forEach(v=>to[v]=p.getPropertyValue(v));
      if(pair)["--t","--pt"].forEach(v=>to[v]=parseFloat(to[v])-0+"%");jump(h[turn],to);play("w-"+w);
      turn=(turn+1)%who.length;if(!turn)row++;
      if(row==rows){over=true;later(st,900,()=>{h.forEach((x,i)=>{jump(x,{"--l":"92%","--t":(pair?[40,64][i]:52)+"%","--pl":(pair?[32,68][i]:28)+"%","--pt":"19%"});if(!i)$(".p",x).outerHTML=pic("pip-cheer")});later(st,500,()=>{burst(h[0],9);h.forEach(x=>anim($(".p",x),"twirl",900));done()})})}
      show();
    });
    $(".tsign",m).onclick=()=>{anim($(".tsign",m),"pop");play("@"+c)};if(can2)$(".twob",m).onclick=()=>{two=!two;lay();play("@"+c)};show();
  }
  lay();ask(first,"i-river","@"+c);if(!first)play("@"+c);
}});

/* ---------- 3. Read and do ---------- */
const THINGS="hat cat rat hen dog bug ball cup egg fish duck frog pig bag cap bat fox sock pan pin jug crab bird sheep boot".split(" "),ANIMALS="cat rat hen dog bug fish duck frog pig bat fox crab bird sheep".split(" ");
/* where things land on each place: how far its top (or its opening) is above its middle, as a part of its size */
const ON={mat:.1,bed:.12,log:.2,rug:.2,cat:.36,dog:.36,pig:.36,chair:.0,table:.28},IN={box:.27,tub:.27,bag:.12,cup:.2,jug:.26,boot:.36,tin:.34};
const relOf=y=>IN[y]?"in":"on";
function roomSet(){
  const ok=w=>P[w]&&k.readable(w),places=mix([...Object.keys(ON),...["box","tub","tin"]].filter(w=>ok(w)&&k.readable(relOf(w)))),spots=[];
  for(const w of places)if(spots.length<3&&!spots.some(x=>alike(x,w))&&spots.filter(x=>relOf(x)==relOf(w)).length<2)spots.push(w);
  const things=apart(mix(THINGS.filter(w=>ok(w)&&!spots.includes(w)&&!spots.some(x=>alike(x,w))))).slice(0,4);
  return spots.length>1&&things.length>2?{spots,things}:null;
}
const room=set=>({title:"Read and do",cls:"town",draw(m,done,first){
  const long=k.sightOpen(0),SP=[[[24,53],[23,47]],[[76,53],[76,47]],[[50,50],[50,63]]],TH=[[[28,84],[17,66]],[[43,87],[83,66]],[[58,87],[36,81]],[[73,84],[66,81]]];
  const o={},add=(w,p,size,place)=>o[w]={w,p,size,place,on:null};set.spots.forEach((w,i)=>add(w,SP[i],i==2?112:124,true));set.things.forEach((w,i)=>add(w,TH[i],78,false));
  m.innerHTML=stage("room",'<rect width="100" height="100" fill="#ffe9c9"/><path d="M0 58H100V100H0Z" fill="#e0b271"/><path d="M0 58H100" stroke="#b9803f" stroke-width="1"/><path d="M0 72H100M0 86H100" stroke="#cf9f5c" stroke-width=".5"/>',
    `<div class="window" aria-hidden="true"></div><div class="sent"></div>${dots(3,0)}`+Object.values(o).map(x=>`<button class="obj${x.place?" spot2":""}" data-w="${x.w}" style="width:${x.size}px;height:${x.size}px" aria-label="${x.w}">${pic(x.w)}</button>`).join(""));
  const st=$(".stage",m),el={};$$(".obj",m).forEach(b=>el[b.dataset.w]=b);let now=null,n=0,sel=null,z=20;
  const upright=()=>!k.app.classList.contains("side"),size=()=>[st.clientWidth,st.clientHeight];
  function spotOf(x){
    if(!x.on){const[w,h]=size(),p=x.p[upright()?1:0];return[p[0]/100*w,p[1]/100*h]}
    const y=o[x.on],[a,b]=spotOf(y);return relOf(y.w)=="in"?[a,b-y.size*IN[y.w]-x.size*.14]:[a,b-y.size*(ON[y.w]??.32)-x.size*.36];
  }
  const depth=x=>x.on?depth(o[x.on])+(relOf(x.on)=="in"?-1:1):x.z||10;
  const lay=()=>Object.values(o).forEach(x=>{const[a,b]=spotOf(x);el[x.w].style.left=a+"px";el[x.w].style.top=b+"px";el[x.w].style.zIndex=depth(x);el[x.w].style.scale=x.on&&relOf(x.on)=="in"&&!o[x.on].place?.62:1});
  const under=(x,y)=>{for(let t=y;t;t=t.on&&o[t.on])if(t==x)return true;return false};
  const float=(e,html)=>{if(calm())return;const d=document.createElement("div");d.className="floaty";d.innerHTML=html;d.style.left=e.style.left;d.style.top=e.style.top;st.append(d);d.animate([{transform:"translate(-50%,-80%) scale(.5)",opacity:0},{opacity:1,offset:.25},{transform:"translate(-20%,-230%) scale(1.1)",opacity:0}],{duration:1500}).onfinish=()=>d.remove()};
  function react(x,y){
    const a=el[x.w],b=el[y.w];
    if(y.w=="tub"){fx("munch");float(a,pic("splash"));anim(a,"wobble",950)}
    else if(y.w=="bed"&&ANIMALS.includes(x.w)){fx("soft");float(a,pic("zzz"))}
    else if(ANIMALS.includes(y.w)&&["egg","fish"].includes(x.w)){fx("munch");anim(b,"clap",900)}
    else if(x.w=="ball"){fx("hop");anim(a,"hopper");later(st,450,()=>anim(a,"hopper"))}
    else{fx("snap");anim(a,"hopper");anim(b,ANIMALS.includes(y.w)?"wobble":"clap",950)}
  }
  const tell=(x,y)=>["w-"+x.w,"w-"+relOf(y.w),"w-"+y.w],isTrue=(a,b)=>o[a].on==b;
  /* the sentence stays until the child has made it true; anything else they make is said back to them */
  function next(){
    const l=[];for(const a of set.things)for(const b of set.spots)if(!isTrue(a,b)&&(!now||now[0]!=a&&now[1]!=b))l.push([a,b]);
    now=pickN(l.length?l:set.things.flatMap(a=>set.spots.filter(b=>!isTrue(a,b)).map(b=>[a,b])),1)[0];m.dataset.t=now.join();
    const[a,b]=now,ws=long?["the",a,"is",relOf(b),"the",b]:[a,relOf(b),b];
    $(".sent",m).innerHTML=ws.map(w=>`<button class="tw" data-w="${w}" aria-label="${w}">${label(w)}</button>`).join("");anim($(".sent",m),"pop");
    $$(".tw",m).forEach(e=>e.onclick=()=>{anim(e,"pop");play("w-"+e.dataset.w)});
  }
  function put(x,y){
    x.on=y.w;sel=null;$$(".sel",m).forEach(e=>e.classList.remove("sel"));lay();react(x,y);
    if(!now||!isTrue(...now)){play(...tell(x,y));return}
    const s=$(".sent",m);now=null;n++;s.classList.add("ok");burst(el[x.w],9);fx("star");$(".tdots",m).outerHTML=dots(3,n);
    $$(".tw",m).forEach((e,i)=>later(st,i*260,()=>anim(e,"hopper")));
    sayThen(st,$$(".tw",m).map(e=>"w-"+e.dataset.w),()=>later(st,500,()=>{s.classList.remove("ok");if(n<3)next();else{s.hidden=true;done();play("i-dofree")}}),1700);
  }
  Object.values(o).forEach(x=>{const b=el[x.w];draggable(b,()=>{
      if(sel&&sel!=x&&!under(sel,x)){put(sel,x);return}
      const was=sel==x;$$(".sel",m).forEach(e=>e.classList.remove("sel"));sel=was||x.place?null:x;if(sel)b.classList.add("sel");play("w-"+x.w)},
    e=>{
      const[a,c]=local(e.clientX,e.clientY),[w,h]=size(),near=Object.values(o).filter(y=>!under(x,y)).map(y=>{const[p,q]=spotOf(y);return[Math.hypot(p-a,q-c)/(y.size/2+x.size*.3),y]}).filter(t=>t[0]<1).sort((s,t)=>s[0]-t[0])[0];
      if(near&&!x.place){put(x,near[1]);return}
      x.on=null;x.z=z++;const p=[Math.max(8,Math.min(92,a/w*100)),Math.max(34,Math.min(88,c/h*100))];x.p=[p,p];lay();fx("soft");
    })});
  k.redraw(lay);lay();next();ask(first,"i-do");
}});

/* ---------- 4. Pip's cafe ---------- */
const ORDERS="jam on toast|egg on toast|fish and chips|jam on bread|ham on bread|ham and egg|egg and chips|pie and chips|cake and jam|corn and ham|corn and fish|ham in bun|fish in bun|egg in bun|nut and fig|pear and nut|cheese on toast|bun and jam".split("|").map(x=>x.split(" "));
const MENU=uniq(ORDERS.flatMap(x=>[x[0],x[2]])),FRIENDS=["goat","tam","vik","king","queen","joan"];
const orders=()=>mix(ORDERS.filter(x=>x.every(k.readable)&&P[x[0]]&&P[x[2]]));
const dishes=()=>MENU.filter(w=>P[w]&&k.readable(w));
const FACE={ask:'<circle cx="50" cy="50" r="46" fill="#ffc93c"/><circle cx="34" cy="42" r="6"/><circle cx="66" cy="42" r="6"/><circle cx="50" cy="68" r="9"/>',yum:'<circle cx="50" cy="50" r="46" fill="#ffc93c"/><path d="M24 44Q34 32 42 44M58 44Q66 32 76 44" fill="none" stroke="#1f2a5a" stroke-width="7" stroke-linecap="round"/><path d="M26 58H74Q70 84 50 84T26 58Z" fill="#8a2f3b"/><path d="M38 78Q50 66 62 78Q50 88 38 78Z" fill="#f58fa0"/>',odd:'<circle cx="50" cy="50" r="46" fill="#a8d86f"/><circle cx="34" cy="40" r="10" fill="#fff"/><circle cx="34" cy="40" r="5"/><path d="M58 42H76" stroke="#1f2a5a" stroke-width="7" stroke-linecap="round"/><path d="M26 66Q34 56 42 66T58 66T74 66" fill="none" stroke="#1f2a5a" stroke-width="7" stroke-linecap="round"/><path d="M52 68Q52 88 62 88T72 68Z" fill="#e2576b"/>'};
const cafe=list=>({title:"Pip's cafe",cls:"town",draw(m,done,first){
  const pals=mix(FRIENDS);let n=0;
  function serve(q){
    const o=list[n],want=[o[0],o[2]],more=[];for(const w of mix(dishes()))if(more.length<3&&![...want,...more].some(x=>x==w||alike(x,w)))more.push(w);
    const food=mix([...want,...more]),plate=[];let busy=false,miss=0;m.dataset.t=want.join();
    m.innerHTML=stage("cafe",'<rect width="100" height="100" fill="#d5f3e3"/><path d="M0 62H100V100H0Z" fill="#c98a45"/><path d="M0 62H100V66H0Z" fill="#8a5a2b"/>',
      '<div class="awning" aria-hidden="true"></div>'+dots(list.length,n)+at(`<button class="pal" aria-label="Your friend">${pic(pals[n%6])}<svg class="mood" viewBox="0 0 100 100" aria-hidden="true">${FACE.ask}</svg></button>`,[19,42],[23,39],"palat")+
      at(`<div class="bubble2">${o.map(w=>`<button class="tw" data-w="${w}" aria-label="${w}">${label(w)}</button>`).join("")}</div>`,[52,24],[56,20],"bubat")+
      at('<div class="plate" aria-label="Plate"></div>',[52,56],[62,53])+
      at(`<div class="menu">${food.map(w=>`<button class="white dish" data-w="${w}" aria-label="${w}">${pic(w)}</button>`).join("")}</div>`,[50,84],[50,74]));
    const st=$(".stage",m),pal=$(".pal",m),dish=$(".plate",m),mood=f=>{$(".mood",m).innerHTML=FACE[f];anim($(".mood",m),"pop")};
    const paint=()=>{dish.innerHTML=plate.map((w,i)=>`<button class="on2 o${i}${plate.length>1?" both":""}" data-w="${w}" aria-label="${w}, take it off">${pic(w)}</button>`).join("");$$(".dish",m).forEach(b=>b.classList.toggle("used",plate.includes(b.dataset.w)));$$(".on2",m).forEach(b=>b.onclick=()=>{if(busy)return;plate.splice(plate.indexOf(b.dataset.w),1);fx("soft");paint()})};
    function add(w){
      if(busy||plate.length>1||plate.includes(w))return;plate.push(w);if(plate.length>1&&plate[0]==o[0]&&o[1]=="on")plate.reverse(); /* what goes on top is drawn last */
      paint();fx("snap");anim($$(".on2",m).find(b=>b.dataset.w==w),"pop");
      if(plate.length<2){play("w-"+w);return}busy=true;sayThen(st,["w-"+w],()=>later(st,250,taste),500);
    }
    function taste(){
      const right=want.every(w=>plate.includes(w));fx("munch");anim(pal,"clap",900);$$(".on2",m).forEach(b=>b.animate([{transform:"none"},{transform:"scale(.15)"}],{duration:calm()?1:600,fill:"forwards"}));
      later(st,700,()=>{
        plate.length=0;
        if(right){mood("yum");n++;$(".tdots",m).outerHTML=dots(list.length,n);burst(pal,9);fx("star");anim(pal,"hopper");dish.innerHTML="";
          sayThen(st,["pip-yum"],()=>{if(n<list.length)glide($(".palat",m),[{transform:"none"},{transform:`translateX(${-st.clientWidth/2}px)`}],600,"ease-in").then(()=>st.isConnected&&serve(true));else done()},1100)}
        else{miss++;mood("odd");anim(pal,"wobble",950);sayThen(st,["cafe-oops"],()=>{busy=false;mood("ask");paint();anim($(".bubble2",m),"pop");if(miss>1)$$(".dish",m).forEach(b=>b.classList.toggle("nudge",want.includes(b.dataset.w)))},1400)}
      });
    }
    $$(".dish",m).forEach(b=>draggable(b,()=>add(b.dataset.w),e=>{if(inside(e,dish,24))add(b.dataset.w);else if(inside(e,pal,0)){anim(pal,"wobble",950);fx("soft")}}));
    $$(".tw",m).forEach(e=>e.onclick=()=>{anim(e,"pop");play("w-"+e.dataset.w)});pal.onclick=()=>{anim(pal,"hopper");fx("hop")};
    if(q){glide($(".palat",m),[{transform:`translateX(${-st.clientWidth/2}px)`},{transform:"none"}],600,"ease-out").then(a=>a.cancel());play("")}
  }
  serve();ask(first,"i-cafe");
}});

/* ---------- 5. Sound detective ---------- */
const {HEARD}=k,WHERE={first:h=>h[0],last:h=>h.at(-1),mid:h=>h.length==3?h[1]:null};
function torchSet(pos){
  const all=Object.keys(HEARD).filter(w=>P[w]&&!k.VAGUE.includes(w)&&!["sat","sit"].includes(w)&&k.isKnownPic(w)),ids=pos=="mid"?k.SOUNDS.filter(c=>k.reached(c)&&"a e i o u ai ee ie oa oo2 or er".split(" ").includes(c)):k.SOUNDS.filter(k.reached);
  for(const c of uniq([...fresher(ids,6),...mix(ids)])){
    const good=apart(mix(all.filter(w=>WHERE[pos](HEARD[w])==c))).slice(0,4);if(good.length<3)continue;
    const bad=k.without(c,7-good.length+1,good);if(bad.length>2)return{pos,c,good,bad};
  }
  return null;
}
const SPOT=[[[17,34],[18,30]],[[36,28],[50,27]],[[55,34],[82,31]],[[74,28],[33,44]],[[27,64],[67,45]],[[45,64],[18,60]],[[63,60],[50,62]],[[84,56],[82,60]]];
const torch=set=>({title:"Sound detective",cls:"town",draw(m,done,first){
  const{pos,c,good,bad}=set,all=mix([...good,...bad]),line="i-torch-"+pos;let found=0,over=false;m.dataset.t=good.join();
  m.innerHTML=stage("dark",'<rect width="100" height="100" fill="#8fa3d9"/><path d="M0 74H100V100H0Z" fill="#6b5a8e"/><path d="M0 74H100" stroke="#4f4270" stroke-width="1"/>',
    '<div class="window night" aria-hidden="true"></div>'+all.map((w,i)=>at(`<button class="lost" data-w="${w}" aria-label="Something in the dark">${pic(w)}</button>`,...SPOT[i])).join("")+'<div class="gloom"></div>'+dots(good.length,0)+
    at(`<button class="white tsign where" aria-label="Letters ${k.show(c)}, ${{first:"at the start",last:"at the end",mid:"in the middle"}[pos]}. Hear it again">${L(k.show(c))}<span class="tri ${pos}"><i></i><i></i><i></i></span></button>`,[50,89],[45,85],"fore"));
  const st=$(".stage",m),gloom=$(".gloom",m),R=66;let x=0,y=0;
  const aim=(a,b)=>{x=a;y=b;st.style.setProperty("--x",a+"px");st.style.setProperty("--y",b+"px")},mid=e=>{const p=e.closest(".at");return[p.offsetLeft,p.offsetTop]},lit=e=>{const[a,b]=mid(e);return Math.hypot(a-x,b-y)<R};
  const point=e=>{if(!over)aim(...local(e.clientX,e.clientY))};let seen=[x,y];
  st.addEventListener("pointerdown",e=>{seen=[x,y];point(e)},true);st.addEventListener("pointermove",point);
  $$(".lost",m).forEach(b=>{b.onfocus=()=>{if(!over&&b.matches(":focus-visible"))aim(...mid(b))};b.onclick=()=>{
    const w=b.dataset.w;if(b.classList.contains("found")||over){play("w-"+w);anim(b,"hopper");return}
    if(!lit(b))aim(...mid(b));
    /* the first touch in the dark only shows the thing; a touch on something that is already lit chooses it */
    if(!b.classList.contains("shown")){b.classList.add("shown");b.setAttribute("aria-label",w);play("w-"+w);return}
    if(!good.includes(w)){anim(b,"wig");fx("soft");mark(c,false);play("w-"+w,"@"+c);return}
    mark(c,true);b.classList.add("found");b.closest(".at").classList.add("lifted");found++;burst(b);fx("snap");anim(b,"hopper");$(".tdots",m).outerHTML=dots(good.length,found);
    if(found<good.length){play("w-"+w);return}
    over=true;sayThen(st,["w-"+w],()=>{st.classList.add("lights");fx("star");$$(".found",m).forEach((e,i)=>later(st,i*180,()=>anim(e,"twirl",900)));done()});
  }});
  $(".tsign",m).onclick=()=>{anim($(".tsign",m),"pop");play(line,"@"+c)};
  k.redraw(()=>aim(st.clientWidth/2,st.clientHeight*.45));aim(st.clientWidth/2,st.clientHeight*.45);
  if(first)ask(true,line,"@"+c);else play(line,"@"+c);
}});
const torches=()=>["first","last","mid"].map(torchSet).filter(Boolean);

/* ---------- The five places in the town ---------- */
const art=d=>`<svg class="p place" viewBox="0 0 120 100" aria-hidden="true">${d}</svg>`;
const inArt=(key,x,y,s)=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100">${P[key]}</svg>`;
return[
  {n:"Word train",i:()=>art('<path d="M8 90V46H112V90Z" fill="#ffe9a8"/><path d="M0 48L20 22H100L120 48Z" fill="#d0342c"/><rect x="46" y="28" width="28" height="16" rx="8" fill="#fff"/><path d="M60 31V36L64 38" stroke="#1f2a5a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 94H120" stroke="#8a5a2b" stroke-width="6"/>'+inArt("train",32,44,54)),ok:()=>!!trainSet(3),go:()=>{const a=trainSet(3),b=trainSet(4)||trainSet(3,a.words);return[train(a),...(b?[train(b)]:[])]}},
  {n:"Lily pad river",i:()=>art('<path d="M4 66Q30 50 60 60T116 54V92Q90 100 60 94T4 96Z" fill="#7cc8e6"/><ellipse cx="60" cy="80" rx="38" ry="12" fill="#1f7a4d"/><ellipse cx="60" cy="77" rx="38" ry="12" fill="#4fb457"/>'+inArt("pip-sit",30,14,60)),ok:()=>riverSets(1).length>0,go:()=>riverSets(2).map(river)},
  {n:"Read and do",i:()=>art('<path d="M10 92V44H110V92Z" fill="#f58fa0"/><path d="M2 46L60 8L118 46Z" fill="#a06cd5"/><rect x="20" y="52" width="80" height="40" rx="6" fill="#ffe9c9"/>'+inArt("cat",38,54,40)+inArt("hat",42,34,32)),ok:()=>!!roomSet(),go:()=>[room(roomSet())]},
  {n:"Pip's cafe",i:()=>art('<path d="M10 92V38H110V92Z" fill="#d5f3e3"/><path d="M4 40L14 16H106L116 40Q102 52 88 40Q74 52 60 40Q46 52 32 40Q18 52 4 40Z" fill="#e2576b"/><rect x="18" y="56" width="50" height="26" rx="5" fill="#fff"/><rect x="78" y="52" width="24" height="40" rx="4" fill="#8a5a2b"/>'+inArt("cake",26,48,36)),ok:()=>orders().length>2&&dishes().length>4,go:()=>{const l=orders(),o=[];l.forEach(x=>{if(o.length<4&&!o.some(y=>y[0]==x[0]&&y[2]==x[2]))o.push(x)});return[cafe(o)]}},
  {n:"Sound detective",i:()=>art('<path d="M14 92V40H106V92Z" fill="#3b4a86"/><path d="M4 42L60 6L116 42Z" fill="#1f2a5a"/><rect x="26" y="52" width="24" height="22" rx="3" fill="#ffc93c"/><rect x="74" y="54" width="20" height="38" rx="3" fill="#1f2a5a"/><path d="M50 52L92 34V88L50 74Z" fill="#ffe9a8" opacity=".75"/>'),ok:()=>!!torchSet("first"),go:()=>torches().map(torch)}];
};

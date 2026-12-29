// GSAP enrichit les transitions lorsque la bibliothèque est disponible.
const gsapScript=document.createElement("script");
gsapScript.src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js";
gsapScript.async=true;
document.head.appendChild(gsapScript);
function animateTransition(){
  if(window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    const panel=document.querySelector(".panel");
    if(panel) window.gsap.fromTo(panel,{opacity:0,y:12},{opacity:1,y:0,duration:.45,clearProps:"transform,opacity"});
  }
}
new MutationObserver(animateTransition).observe(document.getElementById("stage"),{childList:true});

const sky=document.getElementById("sky");
for(let i=0;i<48;i++){
  const star=document.createElement("span");
  star.className="sky-star"+(i%9===0?" cross":"");
  star.style.left=Math.random()*100+"%";
  star.style.top=Math.random()*100+"%";
  star.style.setProperty("--size",(1+Math.random()*2.5)+"px");
  star.style.setProperty("--speed",(2+Math.random()*4)+"s");
  star.style.setProperty("--delay",(-Math.random()*6)+"s");
  sky.appendChild(star);
}
for(let i=0;i<3;i++){
  const streak=document.createElement("span");
  streak.className="shooting-star";
  streak.style.left=(55+Math.random()*40)+"%";
  streak.style.top=(5+Math.random()*40)+"%";
  streak.style.setProperty("--delay",(-i*3.7)+"s");
  sky.appendChild(streak);
}
const motionPreference=matchMedia("(prefers-reduced-motion: reduce)");
const finePointer=matchMedia("(pointer: fine) and (hover: hover)");
let skyFrame=0,skyX=0,skyY=0;
window.addEventListener("pointermove",event=>{
  if(motionPreference.matches || !finePointer.matches) return;
  skyX=(event.clientX/innerWidth-.5)*18;
  skyY=(event.clientY/innerHeight-.5)*14;
  if(!skyFrame) skyFrame=requestAnimationFrame(()=>{
    sky.style.setProperty("--sky-x",skyX+"px");
    sky.style.setProperty("--sky-y",skyY+"px");
    skyFrame=0;
  });
},{passive:true});
document.documentElement.addEventListener("pointerleave",()=>{
  sky.style.setProperty("--sky-x","0px");
  sky.style.setProperty("--sky-y","0px");
});

function playHeartOpening(done){
  const heart=document.getElementById("start");
  if(!heart || heart.classList.contains("opening")) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){done();return;}
  heart.classList.add("opening");
  heart.disabled=true;
  for(let i=0;i<32;i++){
    const spark=document.createElement("span");
    const angle=i*Math.PI*2/32;
    const radius=110+Math.random()*85;
    spark.className="heart-spark";
    spark.textContent=i%3===0?"♥":i%3===1?"✦":"·";
    spark.style.setProperty("--x",Math.cos(angle)*radius+"px");
    spark.style.setProperty("--y",Math.sin(angle)*radius+"px");
    spark.style.setProperty("--delay",(i%4)*20+"ms");
    heart.appendChild(spark);
  }
  setTimeout(done,650);
}

"use client";
import {useEffect, useRef} from "react";
import Link from "next/link";
import Image from "next/image";

const base="/jly/motion/";
const scenes=[
 {name:"Matcha",line:"Sesendok ketenangan.",desc:"Rasa matcha dengan topping yang menemani setiap suapan.",bowl:"matcha",tool:"preparation/matcha-sieve-hand",items:["ingredients/red-beans","ingredients/matcha-powder"],side:"left",tone:"cream"},
 {name:"Mangga",line:"Segarnya mangga.",desc:"Potongan mangga yang juicy, lembut dalam satu mangkuk.",bowl:"mango",items:["ingredients/mango-chunk","ingredients/mango-slice"],side:"right",tone:"beige"},
 {name:"Cokelat",line:"Manis yang memanjakan.",desc:"Nikmati rasa cokelat dengan tekstur topping yang menyenangkan.",bowl:"chocolate",tool:"preparation/chocolate-sprinkle-hand",items:["ingredients/cocoa-shavings","ingredients/pearls"],side:"left",tone:"taupe"},
 {name:"Es Krim",line:"Lembut, lalu renyah.",desc:"Es krim yang creamy dengan cornflakes dan mutiara.",bowl:"vanilla",tool:"preparation/icecream-scoop-hand",items:["ingredients/cornflakes","ingredients/pearls"],side:"right",tone:"cream"},
 {name:"Salad",line:"Jeda yang menyegarkan.",desc:"Buah, tekstur lembut, dan taburan keju.",bowl:"salad",items:["ingredients/kiwi","preparation/longan"],side:"left",tone:"beige"},
];
const clamp=n=>Math.max(0,Math.min(1,n));
const ease=n=>{const t=clamp(n);return t*t*(3-2*t);};

// Each visible band has independent progress. There is no pinned viewport or scene switching.
export function bandProgress(top,height,viewport){
 return clamp((viewport-top)/(viewport+height));
}
function paint(el,progress){
 // Keep the bowl and utensil on one coordinate system throughout the scroll.
 const lift=(1-ease(progress/.38))*14;
 const drift=(progress-.5)*2;
 el.style.setProperty("--lift",lift.toFixed(2)+"px");
 el.style.setProperty("--drift",drift.toFixed(3));
}
export default function FoodMotion(){
 const root=useRef(null);
 useEffect(()=>{
  const container=root.current;if(!container)return;
  const bands=Array.from(container.querySelectorAll(".food-band-art"));
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible=new Set(),frame=0,io=null,enabled=false;
  function draw(){
   frame=0;if(!enabled)return;
   const vh=window.innerHeight;
   visible.forEach(el=>{const rect=el.getBoundingClientRect();paint(el,bandProgress(rect.top,rect.height,vh));});
  }
  function schedule(){if(enabled&&!frame&&visible.size)frame=requestAnimationFrame(draw);}
  function sync(){
   enabled=!media.matches;
   io?.disconnect();visible.clear();
   if(!enabled){container.dataset.motion="off";bands.forEach(el=>el.removeAttribute("style"));return;}
   container.dataset.motion="on";
   if("IntersectionObserver" in window){
    io=new IntersectionObserver(entries=>{
     for(const entry of entries){
      if(entry.isIntersecting){visible.add(entry.target);const r=entry.target.getBoundingClientRect();paint(entry.target,bandProgress(r.top,r.height,window.innerHeight));}
      else{visible.delete(entry.target);entry.target.removeAttribute("style");}
     }
     schedule();
    },{rootMargin:"100px 0px"});
    bands.forEach(el=>io.observe(el));
   }else{visible=new Set(bands);schedule();}
  }
  sync();media.addEventListener("change",sync);
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);
  return()=>{cancelAnimationFrame(frame);io?.disconnect();media.removeEventListener("change",sync);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
 },[]);
 return <div className="food-flow" ref={root} id="rasa" data-motion="off">
  {scenes.map(s=><section key={s.bowl} id={"rasa-"+s.bowl} className="food-band" data-food-band data-side={s.side} data-tone={s.tone} aria-labelledby={"heading-"+s.bowl}>
   <div className="shell food-band-inner">
    <div className="food-band-copy">
     <p className="eyebrow">{s.name}</p><h2 id={"heading-"+s.bowl}>{s.line}</h2><p>{s.desc}</p><Link href={s.bowl==="salad"?"/menu/?category=Salad":"/menu/?category=Dessert"} className="btn btn-dark">Jelajahi menu</Link>
    </div>
    <div className="food-band-art">
     <Image className="flow-bowl" src={base+"bowls/"+s.bowl+".webp"} alt={"Visual konsep dessert "+s.name+" JLy yang dibawa tangan"} width={512} height={512} sizes="(max-width:760px) 95vw, 55vw" loading="lazy"/>
     {s.tool&&<Image className="flow-tool" src={base+s.tool+".webp"} alt="" width={512} height={512} loading="lazy"/>}
     {s.items.map((item,j)=><Image key={item} className={"flow-accent accent-"+j} src={base+item+".webp"} alt="" width={362} height={362} loading="lazy"/>)}
    </div>
   </div>
  </section>)}
 </div>;
}

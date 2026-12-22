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
// Rotate around the wrist, with a separate depth plane for each garnish.
function paint(el,progress){
 const arrival=1-ease(progress/.43);
 const drift=progress*2-1;
 el.style.setProperty("--arrival",arrival.toFixed(3));
 el.style.setProperty("--drift",drift.toFixed(3));
}

export default function FoodMotion(){
 const root=useRef(null);
 useEffect(()=>{
  const hero=document.querySelector(".hero-bowl-wrap");
  const art=[hero,...root.current.querySelectorAll(".food-band-art")].filter(Boolean);
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  const visible=new Set();
  let frame=0, observer;
  function draw(){
   frame=0;
   if(media.matches)return;
   const vh=window.innerHeight;
   const positions=Array.from(visible,el=>[el,el.getBoundingClientRect()]);
   for(const [el,r] of positions)paint(el,bandProgress(r.top,r.height,vh));
  }
  function schedule(){if(!frame&&visible.size&&!media.matches)frame=requestAnimationFrame(draw);}
  function reset(el){
   el.style.removeProperty("--px");
   el.style.removeProperty("--py");
  }
  function point(event){
   const el=event.currentTarget;
   if(media.matches||event.type==="pointerdown"&&event.pointerType==="mouse")return;
   const r=el.getBoundingClientRect();
   const direction=el.closest('[data-side="left"]')?-1:1;
   el.style.setProperty("--px",direction*(2*clamp((event.clientX-r.left)/r.width)-1));
   el.style.setProperty("--py",2*clamp((event.clientY-r.top)/r.height)-1);
  }
  function release(event){
   if(event.type!=="pointerup"||event.pointerType!=="mouse")reset(event.currentTarget);
  }
  function sync(){
   observer?.disconnect();
   visible.clear();
   for(const el of art){
    el.classList.remove("in-view");
    el.removeAttribute("style");
   }
   if(media.matches)return;
   if("IntersectionObserver" in window){
    observer=new IntersectionObserver(entries=>{
     for(const {target,isIntersecting} of entries){
      target.classList.toggle("in-view",isIntersecting);
      if(isIntersecting)visible.add(target);
      else{visible.delete(target);reset(target);}
     }
     schedule();
    });
    art.forEach(el=>observer.observe(el));
   }else{art.forEach(el=>visible.add(el));schedule();}
  }
  const events={pointermove:point,pointerdown:point,pointerleave:release,pointercancel:release,pointerup:release};
  for(const el of art)for(const [type,fn] of Object.entries(events))el.addEventListener(type,fn,{passive:true});
  sync();
  media.addEventListener("change",sync);
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  return()=>{
   cancelAnimationFrame(frame);observer?.disconnect();
   for(const el of art)for(const [type,fn] of Object.entries(events))el.removeEventListener(type,fn);
   media.removeEventListener("change",sync);
   window.removeEventListener("scroll",schedule);
   window.removeEventListener("resize",schedule);
  };
 },[]);
 return <div className="food-flow" ref={root} id="rasa">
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

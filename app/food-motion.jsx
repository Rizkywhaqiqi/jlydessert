"use client";
import {useEffect, useRef} from "react";
import Link from "next/link";
import Image from "next/image";

const base="/jly/motion/";
const scenes=[
 {name:"Matcha",line:"Sesendok ketenangan.",desc:"Rasa matcha dengan topping yang menemani setiap suapan.",bowl:"matcha",tool:"preparation/matcha-sieve-hand",items:["ingredients/matcha-powder","ingredients/matcha-scoop","ingredients/red-beans","ingredients/pearls"],side:"left",tone:"cream"},
 {name:"Mangga",line:"Segarnya mangga.",desc:"Potongan mangga yang juicy, lembut dalam satu mangkuk.",bowl:"mango",items:["ingredients/mango-cube","ingredients/mango-chunk","ingredients/mango-slice","ingredients/mango-arc"],side:"right",tone:"beige"},
 {name:"Cokelat",line:"Manis yang memanjakan.",desc:"Nikmati rasa cokelat dengan tekstur topping yang menyenangkan.",bowl:"chocolate",tool:"preparation/chocolate-sprinkle-hand",items:["preparation/cocoa-fall","ingredients/cocoa-shavings","ingredients/pearls"],side:"left",tone:"taupe"},
 {name:"Es Krim",line:"Lembut, lalu renyah.",desc:"Es krim yang creamy dengan cornflakes dan mutiara.",bowl:"vanilla",tool:"preparation/icecream-scoop-hand",items:["ingredients/vanilla-scoop","ingredients/cornflakes","ingredients/pearls"],side:"right",tone:"cream"},
 {name:"Salad",line:"Jeda yang menyegarkan.",desc:"Buah, tekstur lembut, dan taburan keju.",bowl:"salad",items:["ingredients/kiwi","preparation/longan","preparation/cheese-shreds"],side:"left",tone:"beige"},
];
const clamp=n=>Math.max(0,Math.min(1,n));
const ease=n=>{const t=clamp(n);return t*t*(3-2*t);};

// Each visible band has independent progress. There is no pinned viewport or scene switching.
export function bandProgress(top,height,viewport){
 return clamp((viewport-top)/(viewport+height));
}
function paint(el,progress){
 const sign=el.dataset.side==="left"?-1:1;
 const enter=ease((progress-.05)/.31);
 const sprinkle=ease((progress-.19)/.48);
 const opacity=ease((progress-.13)/.17)*(1-ease((progress-.65)/.16));
 const tool=ease((progress-.10)/.21);
 const leave=ease((progress-.62)/.20);
 el.style.setProperty("--bowl-x",sign*(1-enter)*88+"%");
 el.style.setProperty("--bowl-opacity",String(.15+.85*enter));
 el.style.setProperty("--tool-x",sign*((1-tool)*65+leave*78)+"%");
 el.style.setProperty("--tool-opacity",String(tool*(1-leave)));
 el.style.setProperty("--fall",String(sprinkle));
 el.style.setProperty("--fall-opacity",String(opacity));
 el.style.setProperty("--copy-y",((1-ease(progress/.25))*18)+"px");
}
export default function FoodMotion(){
 const root=useRef(null);
 useEffect(()=>{
  const container=root.current;if(!container)return;
  const bands=Array.from(container.querySelectorAll("[data-food-band]"));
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
     {s.items.map((item,j)=><Image key={item} className={"flow-particle"+(item.includes("powder")||item.includes("fall")?" flow-dust":"")} src={base+item+".webp"} alt="" width={362} height={362} loading="lazy" style={{"--n":j}}/>)}
    </div>
   </div>
  </section>)}
 </div>;
}

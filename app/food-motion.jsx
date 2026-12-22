"use client";
import {useEffect, useRef, useState} from "react";
import Link from "next/link";
import Image from "next/image";

const base = "/jly/motion/";
const scenes=[
 {name:"Mangga", line:"Segarnya mangga.", desc:"Potongan mangga yang juicy, lembut dalam satu mangkuk.", bowl:"mango", items:["ingredients/mango-cube","ingredients/mango-chunk","ingredients/mango-slice","ingredients/mango-arc"]},
 {name:"Matcha", line:"Sesendok ketenangan.", desc:"Rasa matcha dengan topping yang menemani setiap suapan.", bowl:"matcha", tool:"preparation/matcha-sieve-hand", items:["ingredients/matcha-powder","ingredients/matcha-scoop","ingredients/red-beans","ingredients/pearls"]},
 {name:"Es Krim", line:"Lembut, lalu renyah.", desc:"Es krim yang creamy dengan cornflakes dan mutiara.", bowl:"vanilla", tool:"preparation/icecream-scoop-hand",items:["ingredients/vanilla-scoop","ingredients/cornflakes","ingredients/pearls"]},
 {name:"Cokelat", line:"Manis yang memanjakan.", desc:"Nikmati rasa cokelat dengan tekstur topping yang menyenangkan.", bowl:"chocolate",tool:"preparation/chocolate-sprinkle-hand",items:["preparation/cocoa-fall","ingredients/cocoa-shavings","ingredients/pearls"]},
 {name:"Salad", line:"Jeda yang menyegarkan.", desc:"Buah, tekstur lembut, dan taburan keju.", bowl:"salad",items:["ingredients/kiwi","preparation/longan","preparation/cheese-shreds"]},
];
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
const smooth=n=>{const p=clamp(n);return p*p*(3-2*p);};
export function sceneAt(progress) {
 const scaled=clamp(progress)*scenes.length;
 const index=Math.min(scenes.length-1,Math.floor(scaled));
 return {index, phase: Math.min(1,scaled-index)};
}

export default function FoodMotion(){
 const root=useRef(null),stage=useRef(null),indexRef=useRef(0),enabled=useRef(false),[active,setActive]=useState(0);
 useEffect(()=>{
  const el=root.current, view=stage.current;
  if(!el||!view) return;
  const media=window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 650px)");
  let frame=0,near=true;
  const setIndex=i=>{if(indexRef.current!==i){indexRef.current=i;setActive(i);}};
  const draw=()=>{
   frame=0;
   if(!enabled.current||!near)return;
   const height=el.offsetHeight-view.offsetHeight;
   const progress=height>0?clamp((view.getBoundingClientRect().top-el.getBoundingClientRect().top)/height):0;
   const {index,phase}=sceneAt(progress);
   setIndex(index);
   const enter=smooth(phase/.24);
   const leave=index===scenes.length-1?0:smooth((phase-.82)/.18);
   const fall=smooth((phase-.19)/.54);
   const slight=phase<.24?1-enter:0;
   view.style.setProperty("--bowl-x",((1-enter)*75-leave*65)+"%");
   view.style.setProperty("--bowl-opacity",String(Math.max(.12,enter*(1-leave))));
   view.style.setProperty("--tool-x",((1-smooth((phase-.13)/.2))*50+smooth((phase-.67)/.2)*70)+"%");
   view.style.setProperty("--tool-opacity",String(smooth((phase-.12)/.18)*(1-smooth((phase-.67)/.18))));
   view.style.setProperty("--fall",String(fall));
   view.style.setProperty("--fall-opacity",String(smooth((phase-.13)/.15)*(1-smooth((phase-.68)/.17))));
   view.style.setProperty("--tilt",(slight*5-leave*3)+"deg");
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw);};
  const sync=()=>{
   enabled.current=!media.matches;
   el.dataset.motion=enabled.current?"on":"off";
   if(!enabled.current){view.removeAttribute("style");}else schedule();
  };
  const io=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(([entry])=>{near=entry.isIntersecting;if(near)schedule();},{rootMargin:"160px"}):null;
  io?.observe(el);sync();
  media.addEventListener("change",sync);
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);
  return()=>{cancelAnimationFrame(frame);io?.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",sync);};
 },[]);
 function choose(i){
  if(!enabled.current){indexRef.current=i;setActive(i);return;}
  const el=root.current,view=stage.current;
  const top=el.getBoundingClientRect().top+window.scrollY-parseFloat(getComputedStyle(view).top||"0");
  const range=el.offsetHeight-view.offsetHeight;
  window.scrollTo({top:Math.max(0,top+range*(i+.57)/scenes.length),behavior:"smooth"});
 }
 const scene=scenes[active];
 return <section ref={root} className="food-experience" id="rasa" aria-label="Jelajahi rasa JLy" data-motion="off">
  <div className="food-stage" ref={stage}>
   <div className="shell food-inner">
    <div className="food-top"><p className="eyebrow">SWEET MOMENTS</p><a href="#menu" className="text-link food-skip">Lewati animasi</a></div>
    <div className="food-main">
     <div className="food-copy">
      <p className="food-kicker">{scene.name}</p><h2>{scene.line}</h2><p>{scene.desc}</p><Link href={active===4?"/menu/?category=Salad":"/menu/?category=Dessert"} className="btn btn-dark">Jelajahi menu</Link>
     </div>
     <div className="food-art" role="img" aria-label={scene.name+" dalam mangkuk hitam JLy"}>
      {scenes.map((s,i)=><div key={s.bowl} className="food-scene" data-current={active===i} aria-hidden="true">
       <Image className="food-bowl" src={base+"bowls/"+s.bowl+".webp"} alt="" width={512} height={512} sizes="(max-width:760px) 91vw, 52vw" loading="lazy"/>
       {s.tool&&<Image className="food-tool" src={base+s.tool+".webp"} alt="" width={512} height={512} loading="lazy"/>}
       {s.items.map((item,j)=><Image key={item} className={"food-particle particle-"+j+(item.includes("powder")||item.includes("fall")?" food-dust":"")} src={base+item+".webp"} alt="" width={362} height={362} loading="lazy" style={{"--n":j}}/>)}
      </div>)}
     </div>
    </div>
    <div className="food-controls" role="group" aria-label="Pilih rasa">{scenes.map((s,i)=><button key={s.bowl} type="button" aria-pressed={active===i} onClick={()=>choose(i)}>{s.name}</button>)}</div>
   </div>
  </div>
 </section>
}

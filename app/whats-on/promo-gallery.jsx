"use client";
import {useRef,useState} from "react";
import Image from "next/image";
import {askJly,image} from "../data";
import {posters} from "./posters";

const entries=posters.filter(p=>p.published);
function queryLink(title){
 return askJly(title?"Halo JLy, saya tertarik dengan "+title+". Apakah masih tersedia dan bagaimana cara memesannya?":"Halo JLy, apakah ada promo yang sedang tersedia?");
}
function EmptyPoster(){
 return <article className="promo-card" data-reveal>
  <div className="promo-cover promo-cover-placeholder">
   <div className="promo-cover-copy"><h2>Manis bersama.</h2></div>
   <Image src={image("motion/bowls/mango.webp")} alt="" width={512} height={512} sizes="(max-width:760px) 85vw, 500px"/>
   <span className="promo-cover-note">Nantikan poster resmi</span>
  </div>
  <div className="promo-card-caption"><div><h3>Promo JLy</h3><p>Poster promo resmi menyusul.</p></div><a href={queryLink()} target="_blank" rel="noopener noreferrer" className="text-link">Tanya JLy</a></div>
 </article>;
}
export default function PromoGallery(){
 const [selected,setSelected]=useState(null);
 const dialog=useRef(null);
 function open(item){setSelected(item);dialog.current?.showModal();}
 function close(){dialog.current?.close();}
 return <>
  <div className={"promo-gallery"+(entries.length<=1?" promo-gallery-single":"")}>
   {entries.length===0?<EmptyPoster/>:entries.map(item=><article className="promo-card" key={item.id} data-reveal>
    <button type="button" className="promo-cover promo-poster-button" onClick={()=>open(item)} aria-label={"Lihat poster "+item.title}><Image src={item.poster} alt={"Poster "+item.title} fill sizes="(max-width:760px) 90vw, 40vw"/></button>
    <div className="promo-card-caption"><div><h3>{item.title}</h3>{item.period&&<p>{item.period}</p>}</div><button type="button" className="text-link promo-text-button" onClick={()=>open(item)}>Lihat poster</button></div>
   </article>)}
  </div>
  <dialog className="poster-dialog" ref={dialog} aria-label={selected?"Poster "+selected.title:"Poster JLy"} onClick={event=>{if(event.target===dialog.current)close()}}>
   {selected&&<div className="poster-dialog-inner"><button type="button" aria-label="Tutup poster" className="order-close" onClick={close}>×</button><div className="poster-full"><Image src={selected.poster} alt={"Poster "+selected.title} fill sizes="(max-width:760px) 90vw, 55vw"/></div><div className="poster-info"><h2>{selected.title}</h2>{selected.period&&<p>{selected.period}</p>}{selected.description&&<p>{selected.description}</p>}{selected.terms&&<p>{selected.terms}</p>}<a className="btn btn-dark" href={queryLink(selected.title)} target="_blank" rel="noopener noreferrer">Tanya & pesan</a></div></div>}
  </dialog>
 </>;
}

"use client";
import {useRef,useState} from "react";
import Image from "next/image";
import {askJly,image} from "../data";
import {posters} from "./posters";

const categories=["Semua","Promo","Bundling"];
const categoryData={
 Promo:{title:"Promo JLy.",caption:"Poster promo resmi menyusul.",photo:"motion/bowls/mango.webp"},
 Bundling:{title:"Manis bersama.",caption:"Poster paket bundling resmi menyusul.",photo:"motion/bowls/matcha.webp"}
};
const entries=posters.filter(p=>p.published&&["Promo","Bundling"].includes(p.category));
function queryLink(category,title){
 return askJly(title?"Halo JLy, saya tertarik dengan "+title+". Apakah masih tersedia dan bagaimana cara memesannya?":"Halo JLy, apakah ada "+category.toLowerCase()+" yang sedang tersedia?");
}
function EmptyPoster({category}){
 const item=categoryData[category];
 return <article className="promo-card" data-reveal>
  <div className={"promo-cover promo-cover-placeholder "+(category==="Bundling"?"promo-cover-bundle":"")}>
   <div className="promo-cover-copy"><p className="eyebrow">{category}</p><h2>{item.title}</h2></div>
   <Image src={image(item.photo)} alt="" width={512} height={512} sizes="(max-width:760px) 85vw, 38vw"/>
   <span className="promo-cover-note">Nantikan poster resmi</span>
  </div>
  <div className="promo-card-caption"><div><h3>{category} JLy</h3><p>{item.caption}</p></div><a href={queryLink(category)} target="_blank" rel="noopener noreferrer" className="text-link">Tanya JLy</a></div>
 </article>;
}
export default function PromoGallery(){
 const [filter,setFilter]=useState("Semua");
 const [selected,setSelected]=useState(null);
 const dialog=useRef(null);
 const shown=filter==="Semua"?categories.slice(1):[filter];
 const list=shown.flatMap(category=>{
  const items=entries.filter(item=>item.category===category);
  return items.length?items:[{id:"empty-"+category,category,empty:true}];
 });
 function open(item){setSelected(item);dialog.current?.showModal();}
 function close(){dialog.current?.close();}
 return <>
  <div className="promo-filter-row">
   <div className="filters" role="group" aria-label="Kategori poster">{categories.map(category=><button key={category} type="button" aria-pressed={category===filter} onClick={()=>setFilter(category)}>{category}</button>)}</div>
   <span className="promo-filter-note" aria-live="polite">{entries.filter(item=>filter==="Semua"||item.category===filter).length ? "Poster penawaran JLy" : "Poster resmi akan segera tersedia"}</span>
  </div>
  <div className="promo-gallery">
   {list.map(item=>item.empty?<EmptyPoster key={item.id} category={item.category}/>:<article className="promo-card" key={item.id} data-reveal>
    <button type="button" className="promo-cover promo-poster-button" onClick={()=>open(item)} aria-label={"Lihat poster "+item.title}><Image src={item.poster} alt={"Poster "+item.title} fill sizes="(max-width:760px) 90vw, 40vw"/></button>
    <div className="promo-card-caption"><div><p className="eyebrow">{item.category}</p><h3>{item.title}</h3>{item.period&&<p>{item.period}</p>}</div><button type="button" className="text-link promo-text-button" onClick={()=>open(item)}>Lihat poster</button></div>
   </article>)}
  </div>
  <dialog className="poster-dialog" ref={dialog} aria-label={selected?"Poster "+selected.title:"Poster JLy"} onClick={event=>{if(event.target===dialog.current)close()}}>
   {selected&&<div className="poster-dialog-inner"><button type="button" aria-label="Tutup poster" className="order-close" onClick={close}>×</button><div className="poster-full"><Image src={selected.poster} alt={"Poster "+selected.title} fill sizes="(max-width:760px) 90vw, 55vw"/></div><div className="poster-info"><p className="eyebrow">{selected.category}</p><h2>{selected.title}</h2>{selected.period&&<p>{selected.period}</p>}{selected.description&&<p>{selected.description}</p>}{selected.terms&&<p>{selected.terms}</p>}<a className="btn btn-dark" href={queryLink(selected.category,selected.title)} target="_blank" rel="noopener noreferrer">Tanya & pesan</a></div></div>}
  </dialog>
 </>;
}

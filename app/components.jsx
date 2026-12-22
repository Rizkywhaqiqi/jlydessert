"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {OrderButton} from "./order";
import { image, mapsUrl, menu, whatsappUrl, menuUrl, channels, instagramUrl, bestSellerIds } from "./data";

const nav = [{label:"Beranda",href:"/"},{label:"Menu",href:"/menu"},{label:"Tentang JLy",href:"/about"},{label:"What’s On",href:"/whats-on"},{label:"Outlet",href:"/outlets"},{label:"Kontak",href:"/contact"}];

export function Logo({light=false}) {
  return <Link className={"brand"+(light?" brand-light":"")} href="/" aria-label="JLy Dessert beranda"><Image src={image("logo.png")} alt="JLy Dessert" width={86} height={67} priority /></Link>;
}
export function Header() {
  const path=usePathname().replace(/\/$/,"") || "/";
  const [open,setOpen]=useState(false);
  return <header className="header"><div className="shell header-grid"><Logo/><nav className="desktop-nav" aria-label="Navigasi utama">{nav.map(item=><Link key={item.href} href={item.href} aria-current={path===item.href?"page":undefined}>{item.label}</Link>)}</nav><OrderButton className="btn btn-dark nav-order">Pesan</OrderButton><button type="button" className="mobile-toggle" aria-label={open?"Tutup navigasi":"Buka navigasi"} aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(!open)}>{open?"Tutup":"Menu"}</button></div>{open&&<nav className="mobile-nav shell" id="mobile-nav" aria-label="Navigasi mobile">{nav.map(item=><Link onClick={()=>setOpen(false)} key={item.href} href={item.href} aria-current={path===item.href?"page":undefined}>{item.label}</Link>)}</nav>}</header>;
}
export function Footer() {
  return <footer className="footer"><div className="shell footer-grid"><div className="footer-brand"><Logo light/><p>Manisnya bikin happy.</p><span>Family. Moment. Sweetness.</span></div><nav aria-label="Navigasi footer"><h3>Jelajahi JLy</h3>{nav.map(item=><Link href={item.href} key={item.href}>{item.label}</Link>)}</nav><nav aria-label="Kunjungi JLy"><h3>Kunjungi Kami</h3><p>Pontianak, Kalimantan Barat</p><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Cari JLy di Google Maps</a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp JLy</a><a href={menuUrl} target="_blank" rel="noopener noreferrer">Menu Daranante</a><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram JLy</a><h3 className="footer-order-heading">Pesan Online</h3>{channels.map(([name,url])=><a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>)}</nav><div className="copyright">© {new Date().getFullYear()} JLy Dessert. All rights reserved.</div></div></footer>;
}

export function Motion() {
  const path=usePathname();
  useEffect(()=>{
    if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const observed=new WeakSet();
    const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.dataset.visible="true";io.unobserve(entry.target);}}),{threshold:.08});
    function observe(){document.querySelectorAll("[data-reveal]").forEach(el=>{if(!observed.has(el)){observed.add(el);io.observe(el);}});}
    observe();
    const main=document.getElementById("main");
    const mutation=new MutationObserver(observe);
    if(main)mutation.observe(main,{childList:true,subtree:true});
    return()=>{io.disconnect();mutation.disconnect();};
  },[path]);
  return null;
}

export function ProductCard({item}) {
  return <article className="product-card" data-reveal><div className={"product-photo "+(item.image.startsWith("motion/")?"product-photo-cutout":item.category==="Dessert"?"":"product-photo-small")}><Image src={image(item.image)} alt={item.name} fill sizes="(max-width:630px) 85vw, (max-width:1000px) 44vw, 28vw" style={{objectPosition:item.position}}/></div><div className="product-copy"><span className="eyebrow">{item.category}</span><h3>{item.name}</h3><p>{item.description}</p><OrderButton className="text-link card-order" product={item.name}>Pesan</OrderButton></div></article>;
}
export function MenuExplorer() {
  const [category,setCategory]=useState("Semua");
  const [query,setQuery]=useState("");
  useEffect(()=>{const c=new URLSearchParams(window.location.search).get("category");if(["Best Sellers","Dessert","Savory","Salad"].includes(c))setCategory(c);},[]);
  const items=menu.filter(item=>(category==="Semua"||category==="Best Sellers"&&(bestSellerIds.length===0||bestSellerIds.includes(item.id))||item.category===category)&&((item.name+" "+item.description).toLowerCase().includes(query.toLowerCase().trim())));
  return <div className="menu-explorer"><div className="menu-controls"><div className="filters" aria-label="Kategori menu">{["Semua","Best Sellers","Dessert","Savory","Salad"].map(name=><button type="button" key={name} aria-pressed={category===name} onClick={()=>setCategory(name)}>{name}</button>)}</div><label className="search"><span className="sr-only">Cari menu</span><input type="search" value={query} placeholder="Cari menu..." onChange={event=>setQuery(event.target.value)}/></label></div>{category==="Best Sellers"&&bestSellerIds.length===0&&<p className="menu-note favorite-note">Pilihan JLy untuk dicoba. Daftar menu terlaris resmi belum tersedia.</p>}<div className="products-grid">{items.map(item=><ProductCard item={item} key={item.id}/>)}</div>{items.length===0&&<p role="status" className="empty">Belum ada menu yang sesuai. Coba kata kunci lain.</p>}<p className="menu-note">Harga dan ketersediaan bisa berbeda di setiap cabang dan layanan pemesanan.</p></div>;
}


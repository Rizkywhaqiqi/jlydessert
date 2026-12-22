"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {image,instagramUrl,askJly,mapsUrl,reviewStories} from "./data";
const moments=[
 ["Me time","Waktu untuk diri sendiri.","Rehat sejenak bersama rasa matcha yang lembut.","matcha-moment.webp"],
 ["Bareng teman","Obrolan yang lebih manis.","Berbagi dessert dan cerita hari ini.","chocolate-moment.webp"],
 ["Waktu keluarga","Satu meja, banyak cerita.","Pilihan manis dan gurih untuk dinikmati bersama.","sharing.webp"]
];
export function Moments(){
 const [selected,setSelected]=useState(0);const m=moments[selected];
 return <section className="shell section" id="moments"><div className="moment-layout"><div className="moment-copy"><p className="eyebrow">Hari ini, momen apa?</p><h2>Manisnya punya <em>banyak cerita.</em></h2><div className="filters moment-options" role="group" aria-label="Pilih suasana">{moments.map((item,i)=><button key={item[0]} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{item[0]}</button>)}</div><div className="moment-result" aria-live="polite"><h3>{m[1]}</h3><p>{m[2]}</p><Link href="/menu" className="text-link">Temukan pilihan menu</Link></div></div><div className="moment-photo"><Image key={m[3]} src={image(m[3])} alt={m[1]} fill sizes="(max-width:760px) 90vw, 45vw"/></div></div></section>
}

function External({href,children,className="text-link"}) {
 return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
export function WhatsNew(){
 return <section className="shell section home-news" id="whats-new"><div className="home-news-inner" data-reveal><div className="home-news-copy"><p className="eyebrow">WHAT'S NEW</p><h2>Selalu ada <em>rasa baru.</em></h2><p>Temukan cerita, menu terbaru, dan kabar seasonal langsung dari JLy.</p><External className="btn btn-dark" href={instagramUrl}>Lihat kabar terbaru</External></div><div className="home-news-image"><Image src={image("sharing.webp")} alt="Sajian dessert JLy" fill sizes="(max-width:760px) 90vw, 40vw"/></div></div></section>;
}
export function Offers(){
 return <section className="home-offers" id="special-offers"><div className="shell home-offers-inner"><div data-reveal><p className="eyebrow">SPECIAL OFFERS</p><h2>Lebih manis <em>bersama.</em></h2><p>Tanyakan promo dan bundling yang sedang tersedia untuk dinikmati bersama.</p><External className="btn btn-dark" href={askJly("Halo JLy, apakah ada promo atau bundling yang sedang tersedia?")}>Cek promo & bundling</External></div><div className="offer-bowls" data-reveal><Image src={image("motion/bowls/mango.webp")} alt="Ilustrasi dessert mangga" width={512} height={512}/><Image src={image("motion/bowls/matcha.webp")} alt="Ilustrasi dessert matcha" width={512} height={512}/></div></div></section>;
}
export function Occasions(){
 return <section className="shell section home-occasions" id="special-occasions"><div className="occasion-layout" data-reveal><div><p className="eyebrow">SPECIAL OCCASIONS</p><h2>Manisnya <em>hari istimewa.</em></h2></div><div><p>Ulang tahun, kumpul keluarga, atau ingin berbagi hampers? Ceritakan rencanamu dan tanyakan pilihan pesanan yang tersedia.</p><External className="btn btn-dark" href={askJly("Halo JLy, saya ingin bertanya tentang pesanan acara atau hampers.")}>Tanya pesanan spesial</External></div></div></section>;
}
export function Reviews(){
 return <section className="review-band" id="customer-reviews"><div className="shell"><div className="section-heading" data-reveal><div><p className="eyebrow">CERITA PELANGGAN</p><h2>Apa kata <em>mereka?</em></h2></div><External href={mapsUrl}>Baca & tulis ulasan</External></div><div className="customer-review-grid">{reviewStories.map(r=><article key={r.name} data-reveal><p className="review-story-text">{r.text}</p><div className="customer-review-meta"><div><strong>{r.name}</strong><span>{r.outlet}</span></div><External href={r.source}>Sumber ulasan</External></div></article>)}</div><p className="review-source-note">Ringkasan ulasan Google yang dipublikasikan melalui Restaurant Guru.</p></div></section>;
}
const questions=[
 ["Bagaimana cara memesan JLy?","Pilih tombol Pesan, lalu pilih ESB, GoFood, GrabFood, ShopeeFood atau WhatsApp."],
 ["Di mana saya bisa melihat menu dan harga?","Buka halaman Menu untuk melihat pilihan JLy. Harga dan ketersediaan dapat diperiksa melalui layanan pemesanan."],
 ["Di mana cabang JLy terdekat?","Buka halaman Outlet dan gunakan Google Maps untuk memeriksa lokasi dan jam operasional cabang."],
 ["Apakah bisa pesan untuk acara atau hampers?","Hubungi JLy via WhatsApp untuk menanyakan pilihan, jumlah dan ketersediaan pesanan."],
 ["Bagaimana mengetahui promo terbaru?","Ikuti Instagram JLy atau tanyakan langsung kepada JLy melalui WhatsApp."]
];
export function FAQ(){
 return <section className="shell section home-faq" id="faq"><div data-reveal><p className="eyebrow">FAQ</p><h2>Yang ingin <em>kamu tahu.</em></h2></div><div className="faq-list" data-reveal>{questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>;
}

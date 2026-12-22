import Image from "next/image";
import Link from "next/link";
import { image, menu, mapsUrl } from "./data";
import { ProductCard } from "./components";
import FoodMotion from "./food-motion";
import {Moments} from "./home-extras";

export default function Home() {
 return <>
  <section className="home-hero" aria-labelledby="hero-heading">
   <div className="shell hero hero-food">
    <div className="hero-copy"><p className="eyebrow hero-entrance">JLY DESSERT · PONTIANAK</p><h1 id="hero-heading"><span>Manisnya</span><span><em>bikin happy.</em></span></h1><p className="hero-lead">Dessert yang lembut, rasa yang menyegarkan, dan waktu untuk orang tersayang.</p><div className="actions"><Link className="btn btn-dark" href="/menu">Jelajahi Menu</Link><Link className="btn btn-outline" href="/outlets">Temukan Outlet</Link></div><div className="hero-signature"><span></span> Made for sweet moments worth sharing.</div></div>
    <div className="hero-bowl-wrap"><Image className="hero-bowl" src="/jly/motion/bowls/mango.webp" alt="Visual konsep dessert mangga JLy dalam mangkuk yang dibawa tangan" width={512} height={512} priority sizes="(max-width:760px) 100vw, 54vw"/><Image className="hero-fruit fruit-one" src="/jly/motion/ingredients/mango-cube.webp" width={362} height={362} alt="" priority/><Image className="hero-fruit fruit-two" src="/jly/motion/ingredients/mango-slice.webp" width={362} height={362} alt="" priority/><span className="hero-food-caption">Mango dessert</span></div>
   </div>
  </section>
  <div className="shell quick-menu"><Link href="/menu/?category=Dessert"><b>Dessert</b><span>Manis dan lembut</span></Link><Link href="/menu/?category=Salad"><b>Salad</b><span>Segarnya buah</span></Link><Link href="/menu/?category=Savory"><b>Savory</b><span>Pilihan gurih</span></Link><Link href="/outlets"><b>Outlet JLy</b><span>Temukan yang terdekat</span></Link></div>
  <FoodMotion/>
  <section className="section shell" id="menu"><div className="section-heading" data-reveal><div><p className="eyebrow">PILIHAN JLY</p><h2>Temukan <em>rasa favoritmu.</em></h2></div><Link className="text-link" href="/menu">Lihat semua menu</Link></div><div className="products-grid">{menu.map(item=><ProductCard key={item.id} item={item}/>)}</div></section>
  <Moments/>
  <section className="section shell story-grid"><div className="story-photo" data-reveal><Image src={image("chocolate-moment.webp")} fill sizes="(max-width:760px) 90vw, 50vw" alt="Menikmati dessert JLy pada waktu santai"/></div><div className="story-copy" data-reveal><p className="eyebrow">CERITA JLY</p><h2>Satu meja, <em>dua sendok.</em></h2><p>Dari Pontianak, JLy hadir untuk menemani momen sederhana dan istimewa. Dari me time sampai kumpul keluarga, selalu ada waktu untuk berbagi rasa manis.</p><Link href="/about" className="text-link">Kenali JLy lebih dekat</Link></div></section>
  <section className="review-band"><div className="shell review-layout"><div><p className="eyebrow">CERITA PELANGGAN</p><h2>Apa kata <em>mereka?</em></h2></div><div><p>Sudah pernah berbagi momen manis di JLy? Baca pengalaman pengunjung atau ceritakan kunjunganmu melalui Google Maps.</p><a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Baca &amp; tulis ulasan</a></div></div></section>
  <section className="visit-section"><div className="shell visit-inner" data-reveal><div><p className="eyebrow">KUNJUNGI KAMI</p><h2>Ketemu <em>di JLy?</em></h2><p>Temukan outlet JLy Dessert di Pontianak dan nikmati momen manis bersama.</p></div><Link className="btn btn-dark" href="/outlets">Temukan Outlet</Link></div></section>
 </>;
}

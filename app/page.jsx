import Image from "next/image";
import Link from "next/link";
import { image, menu } from "./data";
import { ProductCard } from "./components";

export default function Home() {
  return <>
    <section className="hero shell" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow hero-entrance">DESSERT &amp; SWEET MOMENTS · PONTIANAK</p>
        <h1 id="hero-heading"><span>Manisnya</span><span><em>bikin happy.</em></span></h1>
        <p className="hero-lead">Satu suapan yang menyenangkan, satu momen yang layak diingat. Nikmati rasa favoritmu bersama orang tersayang.</p>
        <div className="actions"><Link className="btn btn-dark" href="/menu">Jelajahi Menu</Link><Link className="btn btn-outline" href="/outlets">Temukan Outlet</Link></div>
        <div className="hero-signature"><span></span> Made for sweet moments worth sharing.</div>
      </div>
      <div className="hero-art">
        <Image className="hero-image" src={image("matcha-moment.webp")} alt="Dessert matcha dengan aneka topping, dinikmati di meja JLy" fill sizes="(max-width: 760px) 92vw, 55vw" priority />
        <div className="hero-caption"><span>Sweeten your day</span><small>JLy Dessert</small></div>
      </div>
    </section>
    <section className="promise" aria-label="Nilai JLy"><div className="shell promise-inner"><span>Family</span><i></i><span>Moment</span><i></i><span>Sweetness</span></div></section>
    <section className="section shell" id="menu">
      <div className="section-heading" data-reveal><div><p className="eyebrow">PILIHAN DESSERT</p><h2>Temukan <em>rasa favoritmu.</em></h2></div><Link className="text-link" href="/menu">Lihat semua menu</Link></div>
      <div className="products-grid">{menu.slice(0,3).map(item=><ProductCard key={item.id} item={item}/>)}</div>
    </section>
    <section className="savory section"><div className="shell savory-grid"><div data-reveal><p className="eyebrow">BUKAN CUMA MANIS</p><h2>Ada rasa lain yang <em>menanti.</em></h2><p>Lengkapi waktu makanmu dengan pilihan gurih dan segar, lalu akhiri dengan dessert favorit.</p><Link className="btn btn-dark" href="/menu">Lihat Pilihan Menu</Link></div><div className="savory-cards">{menu.slice(3).map(item=><ProductCard key={item.id} item={item}/>)}</div></div></section>
    <section className="section shell story-grid" id="moments">
      <div className="story-photo" data-reveal><Image src={image("chocolate-moment.webp")} fill sizes="(max-width:760px) 90vw, 50vw" alt="Menikmati dessert JLy pada waktu santai" /></div>
      <div className="story-copy" data-reveal><p className="eyebrow">MOMEN BERSAMA JLY</p><h2>Hal kecil yang terasa <em>istimewa.</em></h2><p>Dari me time sampai kumpul keluarga, JLy hadir untuk menjadikan setiap momen sedikit lebih manis.</p><Link href="/about" className="text-link">Kenali JLy lebih dekat</Link></div>
    </section>
    <section className="visit-section"><div className="shell visit-inner" data-reveal><div><p className="eyebrow">KUNJUNGI KAMI</p><h2>Let's make <em>sweet memories.</em></h2><p>Temukan JLy Dessert di Pontianak dan nikmati momen manis bersama.</p></div><Link className="btn btn-dark" href="/outlets">Temukan Outlet</Link></div></section>
  </>;
}

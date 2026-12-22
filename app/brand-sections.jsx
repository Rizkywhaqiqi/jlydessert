'use client';
import {useState} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {products,brandContent,featuredMenu,customerStories,mapsUrl,instagramUrl,menuUrl,whatsappUrl} from './data';

const channels=brandContent.orderLinks;
const categories=['All Menu','Best Sellers','Dessert','Salad','Savory'];
const photo=f=>'/jly/'+f;
const orderUrl=channels.find(c=>c.label.includes('ESB')).url;
const ask=text=>whatsappUrl+'&text='+encodeURIComponent(text);
function External({href,children,className='editorial-link'}){return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>}
function Picture({file,alt,className=''}){return <img className={className} src={photo(file)} alt={alt} loading="lazy" decoding="async"/>}
function OrderLinks(){return <div className="order-links">{channels.map(c=><External className="btn secondary" key={c.label} href={c.url}>{c.label}</External>)}</div>}
export function MenuList({search=null,onProduct}) {
 const [filter,setFilter]=useState('All Menu');
 const items=featuredMenu.filter(p=>search!==null?p.name.toLowerCase().includes(search.toLowerCase()):filter==='All Menu'||filter==='Best Sellers'||p.category===filter);
 return <>
 {search===null&&<div className="menu-filters" role="group" aria-label="Kategori menu">{categories.map(c=><button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}</div>}
 {filter==='Best Sellers'&&search===null&&<p className="menu-disclaimer">Pilihan JLy untuk dicoba; urutan best seller resmi belum tersedia.</p>}
 {items.map(p=><div className="menu-product" key={p.name}><Picture file={p.photo} alt={p.name}/><div><strong>{p.name}</strong><small>{p.category}</small></div><External href={orderUrl} className="btn secondary">Pesan</External></div>)}
 {search!==null&&products.map((p,i)=>({p,i})).filter(({p})=>p.name.join(' ').toLowerCase().includes(search.toLowerCase())).map(({p,i})=><button key={i} className="result" onClick={()=>onProduct(i)}>{p.name.join(' ')}<span>Lihat</span></button>)}
 {items.length===0&&search!==null&&!products.some(p=>p.name.join(' ').toLowerCase().includes(search.toLowerCase()))&&<p role="status">Tidak ada hasil.</p>}
 <div className="menu-end"><External href={menuUrl}>Lihat dokumen menu</External><External href={orderUrl} className="btn primary">Menu & pesan online</External></div>
 </>;
}
function Reveal({children,className='',id}) {
 const reduced=useReducedMotion();
 return <motion.section id={id} className={'brand-section '+className} initial={reduced?false:{opacity:.85,y:18}} whileInView={reduced?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.58,ease:[.22,1,.36,1]}}>{children}</motion.section>;
}
function Heading({label,title,children}){return <div className="editorial-heading"><div><p className="section-label">{label}</p><h2>{title}</h2></div>{children}</div>}
const questions=[
 ['Bagaimana cara memesan JLy?','Pilih Order Online (ESB), GoFood, GrabFood, ShopeeFood atau WhatsApp. Menu, harga dan ketersediaan mengikuti platform yang dipilih.'],
 ['Di mana saya bisa melihat menu?','Buka Menu pada navigasi, atau gunakan tautan dokumen menu dan kanal pemesanan untuk informasi terbaru.'],
 ['Di mana outlet JLy terdekat?','Gunakan Google Maps pada bagian Find Your JLy untuk memilih lokasi dan memeriksa jam operasional.'],
 ['Bisa memesan untuk acara atau hampers?','Tanyakan pilihan, jumlah, waktu dan ketersediaan kepada JLy melalui WhatsApp sebelum memesan.'],
 ['Di mana saya bisa melihat promo terbaru?','Cek Instagram resmi JLy atau tanyakan langsung melalui WhatsApp.']
];
export default function BrandSections({inactive,onMenu,onOutlets}) {
 return <div className="brand-content" inert={inactive?true:undefined}>
  <Reveal id="best-sellers" className="favorites-section">
   <Heading label="Best sellers" title={<>Temukan <em>favoritmu.</em></>}><button className="editorial-link" onClick={onMenu}>Lihat menu lengkap</button></Heading>
   <p className="section-intro">Pilihan JLy untuk dicoba, dari dessert hingga sajian gurih.</p>
   <div className="favorite-grid">{featuredMenu.map(p=><article className="favorite" key={p.name}><div className="favorite-photo"><Picture file={p.photo} alt={p.name}/></div><div className="favorite-copy"><p className="section-label">{p.category}</p><h3>{p.name}</h3><p>{p.description}</p><External href={orderUrl}>Pesan online</External></div></article>)}</div>
  </Reveal>
  <Reveal id="whats-new" className="news-section">
   <div className="news-photo"><Picture file="sharing.webp" alt="Sajian dessert JLy"/></div><div className="news-copy"><p className="section-label">What's new</p><h2>Selalu ada <em>cerita baru.</em></h2><p>Temukan menu terbaru, inspirasi rasa, dan kabar seasonal langsung dari JLy.</p><External href={instagramUrl} className="btn primary">Lihat kabar terbaru</External></div>
  </Reveal>
  <Reveal id="jly-story" className="story-section">
   <div className="story-copy"><p className="section-label">The JLy story</p><h2>Manisnya<br/><em>bikin happy.</em></h2><p>Dari Pontianak, JLy hadir untuk menemani momen sederhana dan istimewa. Dari me time hingga kumpul keluarga, selalu ada waktu untuk berbagi rasa manis.</p><button className="btn primary" onClick={onMenu}>Jelajahi menu JLy</button></div>
   <div className="story-art"><Picture file="matcha-moment.webp" alt="Menikmati dessert matcha JLy"/></div>
  </Reveal>
  <Reveal id="jly-offers" className="offers-section">
    <div className="offer-copy"><p className="section-label">Special offers</p><h2>Lebih seru <em>bersama.</em></h2><p>Tanyakan promo dan pilihan bundling yang sedang tersedia. Pilih menu untuk dinikmati bersama orang tersayang.</p><External className="btn primary" href={ask('Halo JLy, apakah ada promo atau bundling yang sedang tersedia?')}>Cek promo & bundling</External></div>
    <div className="offer-art"><Picture file="motion/bowls/mango.webp" alt="Ilustrasi sajian dessert mangga"/><Picture file="motion/bowls/matcha.webp" alt="Ilustrasi sajian dessert matcha"/></div>
  </Reveal>
  <Reveal id="jly-moments" className="moments-section">
   <Heading label="JLy moments" title={<>Momen manis, <em>milik kita.</em></>}><External href={instagramUrl}>Ikuti cerita JLy</External></Heading>
   <div className="moment-gallery">{[['chocolate-moment.webp','Waktu untuk diri sendiri'],['matcha-moment.webp','Nikmati setiap sendok'],['sharing.webp','Berbagi rasa manis']].map(([file,caption])=><figure key={file}><Picture file={file} alt={caption}/><figcaption>{caption}</figcaption></figure>)}</div>
  </Reveal>
  <Reveal id="special-occasions" className="occasion-section">
   <div className="occasion-photo"><Picture file="mango.webp" alt="Dessert mangga JLy untuk dinikmati bersama"/></div><div><p className="section-label">Special occasions</p><h2>Rayakan <em>dengan manis.</em></h2><p>Ulang tahun, kumpul keluarga, atau ingin mengirim hampers? Ceritakan rencanamu kepada kami dan tanyakan pilihan pesanan yang tersedia.</p><External href={ask('Halo JLy, saya ingin bertanya tentang pesanan untuk acara atau hampers.')} className="btn primary">Tanya pesanan spesial</External></div>
  </Reveal>
  <Reveal id="jly-reviews" className="reviews-section">
   <Heading label="Customer reviews" title={<>Kata <em>mereka.</em></>}><External href={mapsUrl}>Baca ulasan di Google Maps</External></Heading>
   <div className="review-grid">{customerStories.map(r=><article key={r.name}><p className="review-text">{r.text}</p><div className="review-bottom"><div><strong>{r.name}</strong><small>{r.location}</small></div><External href={r.url}>Sumber ulasan</External></div></article>)}</div><p className="review-note">Ringkasan ulasan Google yang dipublikasikan melalui Restaurant Guru.</p>
  </Reveal>
  <Reveal id="jly-outlets" className="outlet-section">
    <div><p className="section-label">Find your JLy</p><h2>Ketemu <em>di JLy?</em></h2><p>Temukan cabang di Pontianak, cek lokasi dan jam operasional, atau pesan dari rumah.</p><External className="btn primary" href={mapsUrl}>Buka Google Maps</External></div>
    <div className="outlet-order"><h3>Pesan sesuai caramu.</h3><p>Pilih platform pemesanan yang kamu gunakan.</p><OrderLinks/><External href={menuUrl}>Lihat dokumen menu</External></div>
  </Reveal>
  <Reveal id="jly-faq" className="faq-section"><div><p className="section-label">FAQ</p><h2>Yang ingin <em>kamu tahu.</em></h2></div><div>{questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></Reveal>
  <footer className="brand-footer"><div><img src="/logo-jly.png" alt="JLy Dessert" loading="lazy"/><p>Manisnya Bikin Happy.</p><p>Pontianak, Indonesia</p></div><div><h3>Jelajahi JLy</h3><a href="#home">Home</a><button onClick={onMenu}>Menu</button><a href="#jly-story">Our story</a><a href="#jly-outlets">Outlets</a><a href="#jly-faq">FAQ</a></div><div><h3>Hubungi kami</h3><External href={instagramUrl}>Instagram</External><External href={whatsappUrl}>WhatsApp</External><External href={mapsUrl}>Google Maps</External></div><div><h3>Pesan online</h3>{channels.filter(c=>c.label!=='WhatsApp').map(c=><External key={c.label} href={c.url}>{c.label}</External>)}</div><p className="brand-copyright">© JLy Dessert · Pontianak, Indonesia</p></footer>
 </div>
}

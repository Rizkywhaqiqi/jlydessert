'use client';
import {useState} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {products,brandContent} from './data';

const name = p => p.name.join(' ');
const channels = brandContent.orderLinks;
const categories = ['All Menu','Best Sellers','New Arrivals','Dessert','Salad','Savory'];
const match = (p, filter) => filter === 'All Menu' ||
  (filter === 'Best Sellers' ? p.bestSeller === true :
   filter === 'New Arrivals' ? p.isNew === true : (p.category || 'Dessert') === filter);

export function MenuList({search=null,onProduct}) {
  const [filter,setFilter] = useState('All Menu');
  const items=products.map((p,i)=>({p,i})).filter(({p}) =>
    search!==null ? name(p).toLowerCase().includes(search.toLowerCase()) : match(p,filter));
  return <>
    {search===null && <div className="menu-filters" role="group" aria-label="Kategori menu">
      {categories.map(c=><button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}
    </div>}
    {items.length ? items.map(({p,i})=><button className="result menu-result" key={i} onClick={()=>onProduct(i)}>
      <span>{name(p)} <small>{p.label}</small></span><span aria-hidden="true">→</span>
    </button>) : <p role="status">{search!==null?'Tidak ada hasil.':'Informasi kategori ini belum tersedia. Lihat All Menu atau hubungi JLy.'}</p>}
    <p className="menu-disclaimer">Menu pada showcase masih berupa ilustrasi. Konfirmasi pilihan dan ketersediaan melalui kanal pemesanan.</p>
  </>;
}

const questions=[
  ['Bagaimana cara memesan JLy?','Pilih WhatsApp, ESB, GoFood, atau GrabFood melalui bagian Order JLy.'],
  ['Di mana saya bisa melihat menu?','Buka Menu untuk menjelajahi pilihan pada website atau cek platform pemesanan untuk menu terkini.'],
  ['Bagaimana cara menemukan cabang JLy?','Buka Find an outlet. Untuk memastikan lokasi dan jam operasional, hubungi JLy melalui WhatsApp.'],
  ['Bisakah saya bertanya tentang pesanan untuk acara?','Hubungi JLy melalui WhatsApp untuk memastikan pilihan, jumlah, dan ketersediaan sebelum memesan.']
];

function Reveal({children,className='',id}) {
  const reduced=useReducedMotion();
  return <motion.section id={id} className={'brand-section '+className} initial={reduced?false:{opacity:.92,y:12}}
    whileInView={reduced?undefined:{opacity:1,y:0}} viewport={{once:true,amount:0.15}}
    transition={{duration:.5,ease:'easeOut'}}>{children}</motion.section>;
}
function OrderLinks(){return <div className="order-links">{channels.map(c=>
  <a className="btn secondary" key={c.label} href={c.url} target="_blank" rel="noopener noreferrer">{c.label}<span aria-hidden="true">↗</span></a>
)}</div>}
function ContentCards({items,title,id}){return items.length>0&&<Reveal id={id}><h2>{title}</h2><div className="editorial-grid">{items.map((item,i)=><article key={i}>{item.image&&<img src={item.image} alt={item.alt||''} loading="lazy" decoding="async"/>}<h3>{item.title}</h3><p>{item.description}</p>{item.url&&<a className="text-link" href={item.url}>Lihat selengkapnya →</a>}</article>)}</div></Reveal>}

export default function BrandSections({inactive,onMenu,onOutlets,onProduct}){
  const arrivals=products.map((p,i)=>({p,i})).filter(({p})=>p.isNew===true);
  return <div className="brand-content" inert={inactive?true:undefined}>
    {arrivals.length>0&&<Reveal id="whats-new"><h2>What's new.</h2><div className="editorial-grid">{arrivals.map(({p,i})=><button className="arrival" key={i} onClick={()=>onProduct(i)}><h3>{name(p)}</h3><p>{p.label}</p><span>Explore →</span></button>)}</div></Reveal>}
    <Reveal id="jly-story" className="story-section">
      <div className="story-art"><img src="/logo-jly.png" alt="JLy Dessert" loading="lazy" decoding="async"/></div>
      <div className="story-copy"><p className="section-label">Our story</p><h2>Manisnya<br/>Bikin Happy.</h2><p>JLy Dessert, dari Pontianak. Teman untuk momen santai, cerita bersama, dan waktu yang ingin kamu nikmati dengan sedikit rasa manis.</p><button className="btn primary" onClick={onMenu}>Explore menu <span aria-hidden="true">→</span></button></div>
    </Reveal>
    <ContentCards items={brandContent.news} title="What's new." id="jly-news"/>
    <ContentCards items={brandContent.offers} title="Special offers." id="jly-offers"/>
    <Reveal id="jly-moments" className="moments-section">
      <div><p className="section-label">JLy moments</p><h2>Good days.<br/>Sweet moments.</h2></div>
      <div className="moment-notes"><p>Untuk waktu sendiri.</p><p>Untuk cerita bersama.</p><p>Untuk hari yang istimewa.</p></div>
    </Reveal>
    <ContentCards items={brandContent.moments} title="Moments with JLy." id="jly-gallery"/>
    <Reveal id="special-occasions" className="occasion-section"><div><h2>Make it a sweet occasion.</h2><p>Merencanakan ulang tahun, kumpul bersama, atau acara spesial? Tanyakan pilihan pesanan dan ketersediaannya langsung ke JLy.</p></div><a className="btn primary" href={channels[0].url} target="_blank" rel="noopener noreferrer">Tanya via WhatsApp ↗</a></Reveal>
    <ContentCards items={brandContent.reviews} title="Customer love." id="jly-reviews"/>
    <Reveal id="jly-outlets" className="outlet-section"><div><p className="section-label">Pontianak, Indonesia</p><h2>Find your JLy.</h2><p>Cari informasi cabang dan konfirmasi jam operasional sebelum berkunjung.</p><button className="btn primary" onClick={onOutlets}>Find an outlet →</button></div><div className="outlet-order"><h3>Order JLy</h3><p>Pilih kanal pemesanan favoritmu.</p><OrderLinks/></div></Reveal>
    <Reveal id="jly-faq" className="faq-section"><h2>Frequently asked.</h2><div>{questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></Reveal>
    <footer className="brand-footer"><div><img src="/logo-jly.png" alt="JLy Dessert" loading="lazy"/><p>Manisnya Bikin Happy.</p></div><div><h3>Explore</h3><a href="#home">Home</a><button onClick={onMenu}>Menu</button><a href="#jly-story">Our story</a><button onClick={onOutlets}>Outlets</button></div><div><h3>Order & contact</h3>{channels.map(c=><a key={c.label} href={c.url} target="_blank" rel="noopener noreferrer">{c.label} ↗</a>)}</div><p className="brand-copyright">© JLy Dessert · Pontianak, Indonesia</p></footer>
  </div>
}

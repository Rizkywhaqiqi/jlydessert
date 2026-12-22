import Link from "next/link";
import {whatsappUrl} from "../data";
export const metadata={title:"Kontak"};
export default function Contact(){return <section className="shell section inner-page"><div className="inner-heading"><p className="eyebrow">KONTAK JLY</p><h1>Mari <em>terhubung.</em></h1><p>Tanya menu, harga, atau jam buka cabang lewat WhatsApp JLy di 0811 5100 2122.</p><div className="actions"><a className="btn btn-dark" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a><Link className="btn btn-outline" href="/menu">Lihat menu</Link></div></div></section>;}

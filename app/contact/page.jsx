import Link from "next/link";
import {mapsUrl} from "../data";
export const metadata={title:"Kontak"};
export default function Contact(){return <section className="shell section inner-page"><div className="inner-heading"><p className="eyebrow">KONTAK JLY</p><h1>Mari <em>terhubung.</em></h1><p>Untuk pertanyaan menu, harga, jam operasional, atau pemesanan, temukan informasi kontak tiap cabang JLy melalui Google Maps.</p><div className="actions"><a className="btn btn-dark" href={mapsUrl} target="_blank" rel="noopener noreferrer">Cari kontak outlet</a><Link className="btn btn-outline" href="/menu">Lihat menu</Link></div></div></section>;}

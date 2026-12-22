import Link from "next/link";
import Image from "next/image";
import {image} from "../data";
export const metadata={title:"What's On"};
export default function WhatsOn(){return <section className="shell section inner-page"><div className="inner-heading"><p className="eyebrow">WHAT'S ON</p><h1>Lebih banyak <em>momen manis.</em></h1><p>Temukan inspirasi untuk menikmati JLy. Informasi promo dan event terbaru dapat dikonfirmasi langsung di outlet.</p></div><div className="moment-layout"><div className="moment-copy"><h2>Waktu untuk berbagi.</h2><p>Temani obrolan bersama orang tersayang dengan dessert favorit.</p><Link className="btn btn-dark" href="/menu">Jelajahi menu</Link></div><div className="moment-photo"><Image src={image("sharing.webp")} alt="Dessert JLy untuk dinikmati bersama" fill sizes="(max-width:760px) 90vw, 50vw"/></div></div></section>;}

"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {image} from "./data";
const moments=[
 ["Me time","Waktu untuk diri sendiri.","Rehat sejenak bersama rasa matcha yang lembut.","matcha-moment.webp"],
 ["Bareng teman","Obrolan yang lebih manis.","Berbagi dessert dan cerita hari ini.","chocolate-moment.webp"],
 ["Waktu keluarga","Satu meja, banyak cerita.","Pilihan manis dan gurih untuk dinikmati bersama.","sharing.webp"]
];
export function Moments(){
 const [selected,setSelected]=useState(0);const m=moments[selected];
 return <section className="shell section" id="moments"><div className="moment-layout"><div className="moment-copy"><p className="eyebrow">Hari ini, momen apa?</p><h2>Manisnya punya <em>banyak cerita.</em></h2><div className="filters moment-options" role="group" aria-label="Pilih suasana">{moments.map((item,i)=><button key={item[0]} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{item[0]}</button>)}</div><div className="moment-result" aria-live="polite"><h3>{m[1]}</h3><p>{m[2]}</p><Link href="/menu" className="text-link">Temukan pilihan menu</Link></div></div><div className="moment-photo"><Image key={m[3]} src={image(m[3])} alt={m[1]} fill sizes="(max-width:760px) 90vw, 45vw"/></div></div></section>
}

import {menuUrl} from "../data";
import {OrderButton} from "../order";
import Link from "next/link";
import {MenuExplorer} from "../components";
export const metadata={title:"Menu"};
export default function MenuPage(){return <section className="shell section inner-page"><div className="inner-heading hero-entrance"><p className="eyebrow">JLY DESSERT MENU</p><h1>Rasa yang bikin <em>happy.</em></h1><p>Temukan pilihan dessert, sajian gurih, dan salad untuk setiap suasana.</p><div className="actions"><OrderButton/><a className="btn btn-outline" href={menuUrl} target="_blank" rel="noopener noreferrer">Menu Daranante</a></div></div><MenuExplorer/><div className="menu-bottom"><p>Ingin menikmati langsung di JLy?</p><Link className="btn btn-dark" href="/outlets">Temukan Outlet</Link></div></section>;}


import "./globals.css";
import {OrderProvider} from "./order";
import { Header, Footer, Motion } from "./components";
export const metadata={title:{default:"JLy Dessert — Manisnya Bikin Happy",template:"%s | JLy Dessert"},description:"Nikmati dessert, sajian gurih, dan momen manis bersama orang tersayang di JLy Dessert, Pontianak."};
export default function RootLayout({children}) {return <html lang="id"><body><a className="skip" href="#main">Lewati ke konten</a><OrderProvider><Header/><main id="main">{children}</main><Footer/><Motion/></OrderProvider></body></html>;}


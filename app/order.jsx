"use client";

import {createContext, useContext, useRef, useState} from "react";
import {channels, whatsappUrl} from "./data";

const OpenOrder = createContext(null);

export function OrderButton({product, className="btn btn-dark", children="Pesan sekarang"}) {
  const open = useContext(OpenOrder);
  return <button type="button" className={className} aria-haspopup="dialog"
    aria-label={product ? "Pesan "+product : undefined}
    onClick={()=>open(product)}>{children}</button>;
}

export function OrderProvider({children}) {
  const dialog = useRef(null);
  const [product,setProduct] = useState("");
  function open(name="") {
    setProduct(name);
    dialog.current.showModal();
  }
  const wa = product ? whatsappUrl.replace("&text&","&text="+encodeURIComponent(
    "Halo JLy, apakah "+product+" tersedia? Boleh tahu harga dan cara pesannya?"
  )+"&") : whatsappUrl;

  return <OpenOrder.Provider value={open}>
    {children}
    <dialog ref={dialog} className="order-dialog" aria-labelledby="order-heading" aria-describedby="order-info"
      onClick={event=>{if(event.target===dialog.current)dialog.current.close();}}>
      <div className="order-content">
        <button type="button" aria-label="Tutup pilihan pemesanan" className="order-close" onClick={()=>dialog.current.close()}>×</button>
        <p className="eyebrow">{product || "JLy Dessert"}</p>
        <h2 id="order-heading">Mau pesan lewat apa?</h2>
        <p id="order-info">Pilih layanan, lalu cek cabang, menu, dan harga di aplikasi tujuan.</p>
        <div className="order-links">
          {channels.map(([name,url])=><a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>)}
        </div>
        <a className="order-help" href={wa} target="_blank" rel="noopener noreferrer">Tanya JLy via WhatsApp</a>
      </div>
    </dialog>
  </OpenOrder.Provider>;
}

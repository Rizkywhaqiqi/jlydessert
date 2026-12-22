import PromoGallery from "./promo-gallery";
export const metadata = {
 title: "Promo & Bundling",
 description: "Lihat poster promo dan bundling JLy Dessert, serta cara memesan penawaran yang tersedia."
};
export default function WhatsOn(){
 return <section className="shell section inner-page promo-page">
  <div className="promo-page-heading">
   <p className="eyebrow">SPECIAL OFFERS</p>
   <h1>Promo & <em>bundling.</em></h1>
   <p>Temukan penawaran JLy untuk momen manismu.</p>
  </div>
  <PromoGallery/>
 </section>;
}

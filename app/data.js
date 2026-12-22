// Illustrative menu from supplied prototype; verify names and descriptions before launch.
export const products=[
{name:['MANGO','BINGSU'],label:'Tropical & fresh',colors:['#F6C453','#FFE9B0'],arcs:['#EBE3D5','#F3D9B4'],overview:'Lembut, creamy, dan menyegarkan. Pas banget buat menemani momen manis bersama orang tersayang.',taste:'Mangga manis, salju susu yang lembut, dan scoop vanila.',image:'https://images.pexels.com/photos/18237485/pexels-photo-18237485.jpeg?auto=compress&cs=tinysrgb&w=1000',video:null},
{name:['CHOCO MALT','SNOW'],label:'Rich & creamy',colors:['#8A5A44','#D9B8A0'],arcs:['#E4D6C6','#E9CDBB'],overview:'Cokelat malt yang hangat dan lembut. Cocok dibagi bersama.',taste:'Salju cokelat malt dengan taburan renyah.',image:'https://images.pexels.com/photos/1343504/pexels-photo-1343504.jpeg?auto=compress&cs=tinysrgb&w=1000',video:null},
{name:['MATCHA','MOCHI BOWL'],label:'Earthy & soft',colors:['#9DAA6B','#DDE4C0'],arcs:['#E3E3D0','#D9DDB9'],overview:'Matcha yang pekat tapi lembut, dengan mochi kenyal.',taste:'Es matcha, mochi kenyal, dan kacang merah.',image:'https://images.pexels.com/photos/28935533/pexels-photo-28935533.jpeg?auto=compress&cs=tinysrgb&w=1000',video:null},
{name:['CARAMEL TOAST','& GELATO'],label:'Warm & cold',colors:['#C98F4F','#F0D3A6'],arcs:['#EADCC6','#EFD0A8'],overview:'Roti panggang hangat bertemu gelato dingin.',taste:'Toast renyah berlapis karamel, gelato creamy, dan saus karamel hangat.',image:'https://images.pexels.com/photos/5461567/pexels-photo-5461567.jpeg?auto=compress&cs=tinysrgb&w=1000',video:null},
{name:['STRAWBERRY','CREAM SNOW'],label:'Fresh & light',colors:['#E88C9A','#FBD6DC'],arcs:['#EFDCD6','#F4CFCD'],overview:'Stroberi segar dengan salju krim yang ringan.',taste:'Stroberi segar, krim susu, dan saus stroberi.',image:'https://images.pexels.com/photos/32344628/pexels-photo-32344628.jpeg?auto=compress&cs=tinysrgb&w=1000',video:null}];
export const outlets=Array.from({length:7},(_,i)=>({name:'Cabang Pontianak '+(i+1),url:null}));

// Populate only with verified marketing content. Product flags: bestSeller, isNew.
// category can be Dessert, Salad or Savory. Existing names/photos remain illustrative.
export const brandContent = {
  offers: [],
  moments: [],
  reviews: [],
  news: [],
  orderLinks: [
    { label: 'WhatsApp', url: 'https://api.whatsapp.com/send/?phone=6281151002122' },
    { label: 'Order Online (ESB)', url: 'https://esborder.qs.esb.co.id/JLY' },
    { label: 'GoFood', url: 'https://gofood.link/u/zGm39' },
    { label: 'GrabFood', url: 'https://r.grab.com/g/6-20260121_094749_3f720a39e945441191c6d1aae7f46922_MEXMPS-6-C2BBGRAHC3K1HE' }
  ]
};

export const mapsUrl = 'https://www.google.com/maps/search/jly+dessert/@-0.046872,109.3683849,12.09z?entry=ttu';
export const instagramUrl = 'https://www.instagram.com/jlydessert/';
export const menuUrl = 'https://drive.google.com/file/d/16274GyFzW1fMMdzhReYDDdil9QrrWwTv/view?usp=drivesdk';
export const whatsappUrl = 'https://api.whatsapp.com/send/?phone=6281151002122';
brandContent.orderLinks.push({label:'ShopeeFood',url:'https://shopee.co.id/universal-link/now-food/shop/20149905?deep_and_deferred=1&shareChannel=copy_info'});

// Product photography supplied in the JLy brand materials. No unverified prices or sales rankings.
export const featuredMenu = [
 {name:'Dessert Mangga',category:'Dessert',photo:'mango.webp',description:'Mangga segar dan sajian dessert lembut.'},
 {name:'Dessert Matcha',category:'Dessert',photo:'matcha.webp',description:'Matcha dengan aneka topping.'},
 {name:'Salad Bowl',category:'Salad',photo:'salad.webp',description:'Pilihan buah untuk jeda yang menyegarkan.',reviewMention:true},
 {name:'Spicy Tuna Mentai',category:'Savory',photo:'mentai.webp',description:'Pilihan gurih untuk teman makan.'}
];
export const customerStories = [
 {name:'Angelina L.',location:'JLy Diponegoro',text:'Pelanggan ini bercerita bahwa ia kembali membeli dessert JLy karena rasanya membuat hati senang.',url:'https://restaurantguru.com/Jly-dessert-Pontianak-8'},
 {name:'Devi R.',location:'JLy Putri Dara Nante',text:'Ia menyukai suasana santai dan salad bowl JLy, serta menyempatkan mampir setiap kembali ke Pontianak.',url:'https://restaurantguru.com/Jly-dessert-Pontianak-2'}
];

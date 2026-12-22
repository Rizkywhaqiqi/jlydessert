// Foto bersumber dari brand guideline JLy 2026 dan unggahan Instagram yang diberikan.
export const image = (name) => "/jly/" + name;
export const mapsUrl = "https://www.google.com/maps/search/jly+dessert/@-0.046872,109.3683849,12.09z?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";
export const menu = [
  { id:"matcha", category:"Dessert", name:"Dessert Matcha", image:"matcha.webp", description:"Rasa matcha dengan aneka topping dan tekstur yang menyenangkan.", position:"center 15%" },
  { id:"mango", category:"Dessert", name:"Dessert Mangga", image:"mango.webp", description:"Mangga yang segar, dipadukan dengan sajian dessert yang lembut.", position:"center 47%" },
  { id:"classic", category:"Dessert", name:"Dessert dengan Topping", image:"sharing.webp", description:"Perpaduan lembut dan renyah untuk momen manismu.", position:"center 47%" },
  { id:"chocolate", category:"Dessert", name:"Dessert Cokelat", image:"motion/bowls/chocolate.webp", description:"Rasa cokelat dengan topping untuk menemani momen manismu.", position:"center" },
  { id:"salad", category:"Salad", name:"Salad Bowl", image:"salad.webp", description:"Pilihan buah dengan tampilan segar dan topping melimpah.", position:"center" },
  { id:"mentai", category:"Savory", name:"Spicy Tuna Mentai", image:"mentai.webp", description:"Pilihan gurih untuk dinikmati sebelum dessert.", position:"center" },
];


export const whatsappUrl = "https://api.whatsapp.com/send/?phone=6281151002122&text&type=phone_number&app_absent=0";
export const menuUrl = "https://drive.google.com/file/d/16274GyFzW1fMMdzhReYDDdil9QrrWwTv/view?usp=drivesdk";
export const channels = [
  ["ESB Order","https://esborder.qs.esb.co.id/JLY"],
  ["GoFood","https://gofood.link/u/zGm39"],
  ["GrabFood","https://r.grab.com/g/6-20260121_094749_3f720a39e945441191c6d1aae7f46922_MEXMPS-6-C2BBGRAHC3K1HE"],
  ["ShopeeFood","https://shopee.co.id/universal-link/now-food/shop/20149905?deep_and_deferred=1&shareChannel=copy_info"],
];

// Kanal resmi dan ringkasan ulasan publik; tidak menyatakan promo aktif atau peringkat penjualan.
export const instagramUrl = "https://www.instagram.com/jlydessert/";
export const bestSellerIds = []; // Isi setelah data penjualan disetujui JLy.
export const reviewStories = [
 {name:"Angelina L.",outlet:"JLy Diponegoro",text:"Ia kembali membeli dessert JLy karena rasanya membuat hati senang.",source:"https://restaurantguru.com/Jly-dessert-Pontianak-8"},
 {name:"Devi R.",outlet:"JLy Putri Dara Nante",text:"Ia menyukai suasana santai dan salad bowl JLy, serta menyempatkan mampir saat kembali ke Pontianak.",source:"https://restaurantguru.com/Jly-dessert-Pontianak-2"}
];
export const askJly = (message) => whatsappUrl.replace("&text&","&text="+encodeURIComponent(message)+"&");

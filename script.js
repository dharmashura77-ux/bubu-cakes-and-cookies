/* =====================================================================
   1) YOUR BUSINESS DETAILS: edit these first
   ===================================================================== */
const CONFIG = {
  businessName: "Bubu Cakes & Cookies",
  whatsapp: "60123456789",          // country code + number, no "+" or spaces
  phone: "+60 12-345 6789",         // placeholder
  email: "tvboxalan123@gmail.com",       // placeholder
  address: "Your bakery address, City, Malaysia", // placeholder
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/"
};

/* =====================================================================
   2) PRODUCTS: to add a product, copy one block and change it.
   cat: "cakes" or "cookies" | price in RM | badge: "best", "new" or ""
   emoji: shown until you add your own photo in "img" (e.g. "images/choc-cake.jpg")
   name / desc: add every language. Missing ones fall back to English.
   ===================================================================== */
const PRODUCTS = [
 {id:"choc-cake",cat:"cakes",price:65,badge:"best",emoji:"🍫",img:"images/chocolate_cake.jpg",
  name:{en:"Chocolate Cake",ms:"Kek Coklat",zh:"巧克力蛋糕",ta:"சாக்லேட் கேக்"},
  desc:{en:"Rich, moist chocolate layers with silky ganache.",ms:"Lapisan coklat pekat dan lembap dengan ganache licin.",zh:"浓郁湿润的巧克力蛋糕层,配丝滑甘纳许。",ta:"மென்மையான கனாஷுடன் செறிவான சாக்லேட் அடுக்குகள்."}},
 {id:"straw-cake",cat:"cakes",price:70,badge:"",emoji:"🍓",img:"images/strawberry_cake.jpg",
  name:{en:"Strawberry Cake",ms:"Kek Strawberi",zh:"草莓蛋糕",ta:"ஸ்ட்ராபெரி கேக்"},desc:{en:"Light sponge with fresh strawberries and cream."}},
 {id:"van-cake",cat:"cakes",price:60,badge:"",emoji:"🎂",img:"images/vanilla_butter_cake.jpg",
  name:{en:"Vanilla Butter Cake",ms:"Kek Mentega Vanila",zh:"香草奶油蛋糕",ta:"வெனிலா பட்டர் கேக்"},desc:{en:"Classic buttery vanilla, soft and fragrant."}},
 {id:"rv-cake",cat:"cakes",price:75,badge:"new",emoji:"❤️",img:"images/red_velvet_cake.jpg",
  name:{en:"Red Velvet Cake",ms:"Kek Red Velvet",zh:"红丝绒蛋糕",ta:"ரெட் வெல்வெட் கேக்"},desc:{en:"Velvety red sponge with cream cheese frosting."}},
 {id:"cheese",cat:"cakes",price:68,badge:"",emoji:"🧀",img:"images/cheesecake.jpg",
  name:{en:"Cheesecake",ms:"Kek Keju",zh:"芝士蛋糕",ta:"சீஸ் கேக்"},desc:{en:"Creamy baked cheesecake on a buttery biscuit base."}},
 {id:"cc-cookie",cat:"cookies",price:18,badge:"best",emoji:"🍪",img:"images/chocolate_chip_cookies.jpg",
  name:{en:"Chocolate Chip Cookies",ms:"Biskut Cip Coklat",zh:"巧克力豆曲奇",ta:"சாக்லேட் சிப் குக்கீஸ்"},desc:{en:"Crisp edges, chewy centres, plenty of chocolate."}},
 {id:"dc-cookie",cat:"cookies",price:20,badge:"",emoji:"🍪",img:"images/double_chocolate_cookies.jpg",
  name:{en:"Double Chocolate Cookies",ms:"Biskut Coklat Berganda",zh:"双重巧克力曲奇",ta:"டபுள் சாக்லேட் குக்கீஸ்"},desc:{en:"Cocoa dough packed with chocolate chunks."}},
 {id:"al-cookie",cat:"cookies",price:22,badge:"new",emoji:"🌰",img:"images/almond_cookies.jpg",
  name:{en:"Almond Cookies",ms:"Biskut Badam",zh:"杏仁饼",ta:"பாதாம் குக்கீஸ்"},desc:{en:"Crunchy, nutty and lightly sweet."}},
 {id:"bu-cookie",cat:"cookies",price:16,badge:"",emoji:"🧈",img:"images/butter_cookies.jpg",
  name:{en:"Butter Cookies",ms:"Biskut Mentega",zh:"牛油曲奇",ta:"பட்டர் குக்கீஸ்"},desc:{en:"Melt-in-the-mouth butter cookies."}},
 {id:"oat-cookie",cat:"cookies",price:17,badge:"",emoji:"🌾",img:"images/oatmeal_cookies.jpg",
  name:{en:"Oatmeal Cookies",ms:"Biskut Oat",zh:"燕麦曲奇",ta:"ஓட்மீல் குக்கீஸ்"},desc:{en:"Hearty oats with a touch of cinnamon."}}
];

/* GALLERY: "key" is a translation key. Add "img" with a photo path to replace the emoji. */
const GALLERY = [
 {e:"🎂",key:"g1",bg:"#F7B7C9",img:"images/celebration_cake.jpg"},{e:"🍪",key:"g2",bg:"#FFE7A3",img:"images/fresh_cookies.jpg"},{e:"👩‍🍳",key:"g3",bg:"#FFD6BE",img:"images/baking_time.jpg"},
 {e:"🧁",key:"g4",bg:"#F7B7C9",img:"images/cake_decorating.jpg"},{e:"🎁",key:"g5",bg:"#FFE7A3",img:"/images/gift_box.jpg"},{e:"🥳",key:"g6",bg:"#FFD6BE",img:"images/special_occasions.jpg"}
];

/* =====================================================================
   3) TRANSLATIONS: one key, four languages. Missing text falls back to English.
   ===================================================================== */
const TR = {
en:{"nav.home":"Home","nav.about":"About Us","nav.products":"Products","nav.gallery":"Our Gallery","nav.contact":"Contact Us",
"hero.title":"Freshly Baked Happiness, Just for You!","hero.text":"Discover the sweetness of homemade cakes and cookies, freshly prepared with love and the finest ingredients.","hero.explore":"Explore Our Products","hero.order":"Order Now",
"about.title":"Made with Love, Baked with Happiness","about.text":"Bubu Cakes & Cookies is built on a simple idea: cakes and cookies should taste like home. Every order is baked fresh with carefully chosen ingredients, and every box is packed with care.","about.text2":"Freshness and quality always come first. That is our promise to you.",
"prod.title":"Our Products","prod.all":"All Products","prod.cakes":"Cakes","prod.cookies":"Cookies","prod.add":"Add to Cart","prod.best":"Bestseller","prod.new":"New",
"gal.title":"Our Gallery","g1":"Celebration Cakes","g2":"Fresh Cookies","g3":"Baking Time","g4":"Cake Decorating","g5":"Gift Boxes","g6":"Special Occasions",
"why.title":"Why Choose Us","w1.t":"Freshly Baked","w1.d":"Prepared fresh with care.","w2.t":"Quality Ingredients","w2.d":"Made with carefully selected ingredients.","w3.t":"Made with Love","w3.d":"Every product is prepared with passion.","w4.t":"Customer Satisfaction","w4.d":"Our customers are our priority.",
"test.title":"What Our Customers Say","test.sample":"Sample reviews. Replace with real customer reviews.","t1":"The chocolate cake was moist and not too sweet. Everyone at our gathering asked for more!","t2":"The almond cookies are crisp and fragrant. The packaging is lovely too.","t3":"Our birthday cake arrived on time and tasted wonderful.",
"contact.title":"Get in Touch","c.name":"Your Name","c.email":"Email Address","c.phone":"Phone Number","c.msg":"Message","c.send":"Send Message","c.wa":"Chat on WhatsApp",
"c.e.name":"Please enter your name.","c.e.email":"Please enter a valid email address.","c.e.phone":"Please enter a valid phone number.","c.e.msg":"Please write a short message.",
"c.ok":"Thank you! Your details look good. This form is not connected to a server yet, so please message us on WhatsApp to order.",
"cart.title":"Your Cart","cart.empty":"Your cart is empty. Add something sweet!","cart.sub":"Subtotal","cart.total":"Total","cart.checkout":"Order via WhatsApp","cart.rm":"Remove","cart.msg":"Hello! I would like to order:","toast.added":"Added to cart",
"foot.desc":"Freshly baked cakes and cookies, made with love.","foot.links":"Quick Links","foot.contact":"Contact","foot.rights":"All rights reserved."},
ms:{"nav.home":"Utama","nav.about":"Tentang Kami","nav.products":"Produk","nav.gallery":"Galeri Kami","nav.contact":"Hubungi Kami",
"hero.title":"Kebahagiaan Segar Dibakar, Khas Untuk Anda!","hero.text":"Temui kemanisan kek dan biskut buatan sendiri, disediakan segar dengan penuh kasih dan bahan terbaik.","hero.explore":"Terokai Produk Kami","hero.order":"Tempah Sekarang",
"about.title":"Dibuat dengan Kasih, Dibakar dengan Gembira","about.text":"Bubu Cakes & Cookies bermula dengan idea mudah: kek dan biskut seharusnya terasa seperti di rumah. Setiap tempahan dibakar segar dengan bahan pilihan, dan setiap kotak dibungkus dengan teliti.","about.text2":"Kesegaran dan kualiti sentiasa diutamakan. Itulah janji kami kepada anda.",
"prod.title":"Produk Kami","prod.all":"Semua Produk","prod.cakes":"Kek","prod.cookies":"Biskut","prod.add":"Tambah ke Troli","prod.best":"Terlaris","prod.new":"Baharu",
"gal.title":"Galeri Kami","g1":"Kek Perayaan","g2":"Biskut Segar","g3":"Masa Membakar","g4":"Hiasan Kek","g5":"Kotak Hadiah","g6":"Majlis Istimewa",
"why.title":"Mengapa Pilih Kami","w1.t":"Dibakar Segar","w1.d":"Disediakan segar dengan penuh teliti.","w2.t":"Bahan Berkualiti","w2.d":"Dibuat daripada bahan yang dipilih dengan teliti.","w3.t":"Dibuat dengan Kasih","w3.d":"Setiap produk disediakan dengan penuh semangat.","w4.t":"Kepuasan Pelanggan","w4.d":"Pelanggan adalah keutamaan kami.",
"test.title":"Kata Pelanggan Kami","test.sample":"Ulasan contoh. Gantikan dengan ulasan sebenar pelanggan.","t1":"Kek coklatnya lembap dan tidak terlalu manis. Semua orang di majlis kami minta lagi!","t2":"Biskut badamnya rangup dan wangi. Pembungkusannya pun cantik.","t3":"Kek hari jadi kami sampai tepat pada masanya dan rasanya sangat sedap.",
"contact.title":"Hubungi Kami","c.name":"Nama Anda","c.email":"Alamat E-mel","c.phone":"Nombor Telefon","c.msg":"Mesej","c.send":"Hantar Mesej","c.wa":"Berbual di WhatsApp",
"c.e.name":"Sila masukkan nama anda.","c.e.email":"Sila masukkan alamat e-mel yang sah.","c.e.phone":"Sila masukkan nombor telefon yang sah.","c.e.msg":"Sila tulis mesej ringkas.",
"c.ok":"Terima kasih! Maklumat anda kelihatan betul. Borang ini belum disambungkan ke pelayan, jadi sila hubungi kami di WhatsApp untuk menempah.",
"cart.title":"Troli Anda","cart.empty":"Troli anda kosong. Tambah sesuatu yang manis!","cart.sub":"Subjumlah","cart.total":"Jumlah","cart.checkout":"Tempah melalui WhatsApp","cart.rm":"Buang","cart.msg":"Helo! Saya ingin membuat tempahan:","toast.added":"Ditambah ke troli",
"foot.desc":"Kek dan biskut segar, dibuat dengan kasih.","foot.links":"Pautan Pantas","foot.contact":"Hubungi","foot.rights":"Hak cipta terpelihara."},
zh:{"nav.home":"首页","nav.about":"关于我们","nav.products":"产品","nav.gallery":"精选图集","nav.contact":"联系我们",
"hero.title":"新鲜出炉的幸福,只为你!","hero.text":"用心与优质食材,为你带来新鲜现做的自制蛋糕与曲奇的甜蜜滋味。","hero.explore":"探索我们的产品","hero.order":"立即订购",
"about.title":"用爱制作,以快乐烘焙","about.text":"Bubu Cakes & Cookies 源于一个简单的想法:蛋糕和曲奇就应该有家的味道。每份订单都用精选食材新鲜烘焙,每个盒子都细心包装。","about.text2":"新鲜与品质永远是第一位,这是我们对你的承诺。",
"prod.title":"我们的产品","prod.all":"全部产品","prod.cakes":"蛋糕","prod.cookies":"曲奇","prod.add":"加入购物车","prod.best":"热卖","prod.new":"新品",
"gal.title":"精选图集","g1":"庆典蛋糕","g2":"新鲜曲奇","g3":"烘焙时光","g4":"蛋糕装饰","g5":"礼盒包装","g6":"特别场合",
"why.title":"为什么选择我们","w1.t":"新鲜烘焙","w1.d":"用心现做,新鲜出炉。","w2.t":"优质原料","w2.d":"精心挑选的食材。","w3.t":"用爱制作","w3.d":"每件产品都倾注热情。","w4.t":"顾客满意","w4.d":"顾客是我们的首要考虑。",
"test.title":"顾客评价","test.sample":"示例评价,请替换为真实顾客评论。","t1":"巧克力蛋糕湿润又不会太甜,聚会上的每个人都想再来一块!","t2":"杏仁饼香脆可口,包装也很漂亮。","t3":"生日蛋糕准时送达,味道非常棒。",
"contact.title":"联系我们","c.name":"您的姓名","c.email":"电子邮箱","c.phone":"电话号码","c.msg":"留言","c.send":"发送留言","c.wa":"通过 WhatsApp 联系",
"c.e.name":"请输入您的姓名。","c.e.email":"请输入有效的电子邮箱。","c.e.phone":"请输入有效的电话号码。","c.e.msg":"请写一条简短的留言。",
"c.ok":"谢谢!您的信息格式正确。此表单尚未连接服务器,请通过 WhatsApp 联系我们下单。",
"cart.title":"您的购物车","cart.empty":"购物车是空的,来点甜品吧!","cart.sub":"小计","cart.total":"合计","cart.checkout":"通过 WhatsApp 下单","cart.rm":"移除","cart.msg":"你好!我想订购:","toast.added":"已加入购物车",
"foot.desc":"新鲜烘焙的蛋糕与曲奇,用爱制作。","foot.links":"快速链接","foot.contact":"联系方式","foot.rights":"版权所有。"},
ta:{"nav.home":"முகப்பு","nav.about":"எங்களைப் பற்றி","nav.products":"தயாரிப்புகள்","nav.gallery":"எங்கள் படங்கள்","nav.contact":"தொடர்புக்கு",
"hero.title":"புதிதாகச் சுடப்பட்ட மகிழ்ச்சி, உங்களுக்காக!","hero.text":"அன்புடனும் சிறந்த பொருட்களுடனும் புதிதாகத் தயாரிக்கப்பட்ட வீட்டு கேக்குகள் மற்றும் குக்கீகளின் இனிமையை அனுபவியுங்கள்.","hero.explore":"எங்கள் தயாரிப்புகளைப் பாருங்கள்","hero.order":"இப்போதே ஆர்டர் செய்யுங்கள்",
"about.title":"அன்புடன் செய்யப்பட்டது, மகிழ்ச்சியுடன் சுடப்பட்டது","about.text":"Bubu Cakes & Cookies ஒரு எளிய எண்ணத்தில் உருவானது: கேக்கும் குக்கீயும் வீட்டின் சுவையுடன் இருக்க வேண்டும். ஒவ்வொரு ஆர்டரும் தேர்ந்தெடுத்த பொருட்களால் புதிதாகச் சுடப்பட்டு, கவனமாகப் பேக் செய்யப்படுகிறது.","about.text2":"புத்துணர்ச்சியும் தரமும் எப்போதும் முதலிடம். இது உங்களுக்கான எங்கள் வாக்குறுதி.",
"prod.title":"எங்கள் தயாரிப்புகள்","prod.all":"அனைத்து தயாரிப்புகள்","prod.cakes":"கேக்குகள்","prod.cookies":"குக்கீஸ்","prod.add":"கார்ட்டில் சேர்","prod.best":"அதிகம் விற்பனை","prod.new":"புதியது",
"gal.title":"எங்கள் படங்கள்","g1":"விழா கேக்குகள்","g2":"புதிய குக்கீஸ்","g3":"பேக்கிங் நேரம்","g4":"கேக் அலங்காரம்","g5":"பரிசுப் பெட்டிகள்","g6":"சிறப்பு நிகழ்வுகள்",
"why.title":"ஏன் எங்களைத் தேர்வு செய்ய வேண்டும்","w1.t":"புதிதாகச் சுடப்பட்டது","w1.d":"அக்கறையுடன் புதிதாகத் தயாரிக்கப்படுகிறது.","w2.t":"தரமான பொருட்கள்","w2.d":"கவனமாகத் தேர்ந்தெடுத்த பொருட்களால் செய்யப்படுகிறது.","w3.t":"அன்புடன் செய்யப்பட்டது","w3.d":"ஒவ்வொரு தயாரிப்பும் ஆர்வத்துடன் தயாரிக்கப்படுகிறது.","w4.t":"வாடிக்கையாளர் திருப்தி","w4.d":"எங்கள் வாடிக்கையாளர்களே எங்கள் முன்னுரிமை.",
"test.title":"வாடிக்கையாளர்கள் சொல்வது","test.sample":"மாதிரி மதிப்புரைகள். உண்மையான மதிப்புரைகளால் மாற்றவும்.","t1":"சாக்லேட் கேக் மென்மையாகவும் அதிக இனிப்பில்லாமலும் இருந்தது. எங்கள் நிகழ்வில் எல்லோரும் மீண்டும் கேட்டார்கள்!","t2":"பாதாம் குக்கீஸ் மொறுமொறுப்பாகவும் மணமாகவும் இருந்தன. பேக்கிங்கும் அழகு.","t3":"பிறந்தநாள் கேக் சரியான நேரத்தில் வந்தது, சுவையும் அருமை.",
"contact.title":"தொடர்புக்கு","c.name":"உங்கள் பெயர்","c.email":"மின்னஞ்சல் முகவரி","c.phone":"தொலைபேசி எண்","c.msg":"செய்தி","c.send":"செய்தி அனுப்பு","c.wa":"WhatsApp-இல் பேசுங்கள்",
"c.e.name":"உங்கள் பெயரை உள்ளிடவும்.","c.e.email":"சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.","c.e.phone":"சரியான தொலைபேசி எண்ணை உள்ளிடவும்.","c.e.msg":"ஒரு சிறிய செய்தியை எழுதவும்.",
"c.ok":"நன்றி! உங்கள் விவரங்கள் சரியாக உள்ளன. இந்தப் படிவம் இன்னும் சேவையகத்துடன் இணைக்கப்படவில்லை, எனவே ஆர்டர் செய்ய WhatsApp-இல் எங்களைத் தொடர்புகொள்ளவும்.",
"cart.title":"உங்கள் கார்ட்","cart.empty":"உங்கள் கார்ட் காலியாக உள்ளது. இனிப்பு ஏதாவது சேர்க்கவும்!","cart.sub":"துணைத் தொகை","cart.total":"மொத்தம்","cart.checkout":"WhatsApp மூலம் ஆர்டர் செய்","cart.rm":"நீக்கு","cart.msg":"வணக்கம்! நான் ஆர்டர் செய்ய விரும்புகிறேன்:","toast.added":"கார்ட்டில் சேர்க்கப்பட்டது",
"foot.desc":"புதிதாகச் சுடப்பட்ட கேக்குகள் மற்றும் குக்கீஸ், அன்புடன் தயாரிக்கப்பட்டவை.","foot.links":"விரைவு இணைப்புகள்","foot.contact":"தொடர்புக்கு","foot.rights":"அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."}
};

/* =====================================================================
   4) ENGINE: you normally do not need to edit below this line
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let lang = store.get("bubuLang"); if (!TR[lang]) lang = "en";
let filter = "all";
let cart = {}; try { cart = JSON.parse(store.get("bubuCart")) || {}; } catch (e) { cart = {}; }

/* The ONE translation function. Falls back to English, never to blank. */
const t = key => (TR[lang] && TR[lang][key]) || TR.en[key] || key;
const pick = obj => (obj && (obj[lang] || obj.en)) || "";
const rm = n => "RM" + n.toFixed(2);
const art = (e, img, alt) => img ? `<img src="${img}" alt="${alt}" loading="lazy">` : `<span role="img" aria-label="${alt}">${e}</span>`;

function renderStatic() {
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-cfg]").forEach(el => el.textContent = CONFIG[el.dataset.cfg]);
  $$("[data-cfg-link]").forEach(el => el.href = CONFIG[el.dataset.cfgLink]);
  $("#waBtn").href = "https://wa.me/" + CONFIG.whatsapp;
  $("#year").textContent = new Date().getFullYear();
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
}
function renderFilters() {
  const f = [["all","prod.all"],["cakes","prod.cakes"],["cookies","prod.cookies"]];
  $("#filters").innerHTML = f.map(([k,l]) => `<button data-f="${k}" class="${filter===k?"on":""}" aria-pressed="${filter===k}">${t(l)}</button>`).join("");
}
function renderProducts() {
  $("#productGrid").innerHTML = PRODUCTS.filter(p => filter === "all" || p.cat === filter).map(p => `
    <article class="card">
      ${p.badge ? `<span class="badge">${t("prod." + p.badge)}</span>` : ""}
      <div class="pimg">${art(p.emoji, p.img, pick(p.name))}</div>
      <div class="pbody"><h3>${pick(p.name)}</h3><p>${pick(p.desc)}</p>
      <span class="price">${rm(p.price)}</span>
      <button class="add" data-add="${p.id}">${t("prod.add")}</button></div>
    </article>`).join("");
}
function renderGallery() {
  $("#galleryGrid").innerHTML = GALLERY.map((g,i) => `
    <button class="tile" data-g="${i}" style="background:${g.bg}">${art(g.e, g.img, t(g.key))}<span class="cap">${t(g.key)}</span></button>`).join("");
}
function saveCart() { store.set("bubuCart", JSON.stringify(cart)); }
function renderCart() {
  const rows = Object.keys(cart).map(id => ({p: PRODUCTS.find(x => x.id === id), q: cart[id]})).filter(r => r.p);
  const total = rows.reduce((s, r) => s + r.p.price * r.q, 0);
  const n = rows.reduce((s, r) => s + r.q, 0);
  $("#count").textContent = n;
  $("#cartItems").innerHTML = rows.length ? rows.map(({p,q}) => `
    <div class="line"><span class="e">${p.emoji}</span>
      <div><strong>${pick(p.name)}</strong><br>${rm(p.price)}
        <div class="qty"><button data-dec="${p.id}" aria-label="-">−</button><span>${q}</span><button data-inc="${p.id}" aria-label="+">+</button>
        <button class="rm" data-del="${p.id}">${t("cart.rm")}</button></div></div>
      <strong>${rm(p.price * q)}</strong></div>`).join("") : `<p>${t("cart.empty")}</p>`;
  $("#cartTotals").innerHTML = `<div><span>${t("cart.sub")}</span><span>${rm(total)}</span></div><div class="t"><span>${t("cart.total")}</span><span>${rm(total)}</span></div>`;
  $("#checkout").disabled = !rows.length;
}
const renderAll = () => { renderStatic(); renderFilters(); renderProducts(); renderGallery(); renderCart(); };

function setLang(l) { lang = l; store.set("bubuLang", l); $("#lang").value = l; renderAll(); }
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast.id); toast.id = setTimeout(() => el.classList.remove("show"), 2200); }
function openCart(open) { $("#cart").classList.toggle("open", open); $("#overlay").classList.toggle("on", open); $("#cart").setAttribute("aria-hidden", !open); }

/* Clicks: cart buttons, filters, gallery (event delegation works for re-rendered content) */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-add],[data-inc],[data-dec],[data-del],[data-f],[data-g]"); if (!b) return;
  const d = b.dataset;
  if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; toast(t("toast.added") + ": " + pick(PRODUCTS.find(p => p.id === d.add).name)); const c = $("#count"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  if (d.inc) cart[d.inc]++;
  if (d.dec) { cart[d.dec]--; if (cart[d.dec] < 1) delete cart[d.dec]; }
  if (d.del) delete cart[d.del];
  if (d.f) { filter = d.f; renderFilters(); renderProducts(); return; }
  if (d.g) { const g = GALLERY[d.g]; $("#lbBody").innerHTML = `<div class="big" style="background:${g.bg}">${art(g.e, g.img, t(g.key))}</div><p>${t(g.key)}</p>`; $("#lightbox").hidden = false; $("#closeLb").focus(); return; }
  saveCart(); renderCart();
});
$("#lang").addEventListener("change", e => setLang(e.target.value));
$("#cartBtn").onclick = () => openCart(true);
$("#closeCart").onclick = $("#overlay").onclick = () => openCart(false);
$("#closeLb").onclick = () => $("#lightbox").hidden = true;
$("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") e.currentTarget.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") { $("#lightbox").hidden = true; openCart(false); } });
$("#checkout").onclick = () => {   // opens WhatsApp with the order in the visitor's language. No payment is taken.
  const lines = Object.keys(cart).map(id => { const p = PRODUCTS.find(x => x.id === id); return p ? `${cart[id]} x ${pick(p.name)} - ${rm(p.price * cart[id])}` : ""; }).filter(Boolean);
  const total = Object.keys(cart).reduce((s, id) => s + (PRODUCTS.find(x => x.id === id)?.price || 0) * cart[id], 0);
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(t("cart.msg") + "\n" + lines.join("\n") + "\n" + t("cart.total") + ": " + rm(total)), "_blank", "noopener");
};

/* Mobile menu, back-to-top, active link */
const menu = $("#menu");
$("#burger").onclick = () => { const o = menu.classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); };
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); $("#burger").setAttribute("aria-expanded", false); } });
$("#toTop").onclick = () => window.scrollTo({top: 0, behavior: "smooth"});
addEventListener("scroll", () => $("#toTop").classList.toggle("show", scrollY > 500), {passive: true});
const secObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)); }), {rootMargin: "-45% 0px -50% 0px"});
$$("main section[id]").forEach(s => secObs.observe(s));
const revObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); } }), {threshold: .12});
$$("main section:not(.hero)").forEach(s => { s.classList.add("reveal"); revObs.observe(s); });

/* Testimonial slider */
let si = 0; const slides = $$(".slide");
const show = i => { si = (i + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle("on", k === si)); };
$("#prev").onclick = () => show(si - 1); $("#next").onclick = () => show(si + 1);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => show(si + 1), 7000);

/* Contact form validation (messages are translated). Nothing is sent anywhere yet. */
$("#form").addEventListener("submit", e => {
  e.preventDefault(); const f = e.target; let ok = true;
  const rules = {name: v => v.trim().length > 1, email: v => /^\S+@\S+\.\S+$/.test(v), phone: v => /^[+\d][\d\s-]{7,}$/.test(v.trim()), msg: v => v.trim().length > 4};
  Object.keys(rules).forEach(k => { const el = f.elements[k]; const good = rules[k](el.value); el.nextElementSibling.textContent = good ? "" : t("c.e." + k); if (!good) ok = false; });
  $("#formOk").textContent = ok ? t("c.ok") : "";
});

setLang(lang);

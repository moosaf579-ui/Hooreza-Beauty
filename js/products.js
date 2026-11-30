/* ===== SITE SETTINGS — edit these ===== */
const SITE = {
  name: "Hooreza Beauty",
  url: "https://hoorezabeauty.shop",   // change to your real domain
  currency: "PKR",
  whatsapp: "923112476330",               // country code + number, no + or spaces
  email: "hello@hoorezabeauty.com",
  phone: "+92 311 2476330",
  freeShippingOver: 3000,
  shippingFee: 250,
  web3formsKey: ""   // optional: free key from web3forms.com — emails you every order automatically
};

/* ===== PRODUCTS — copy one block, change values, add a comma to add a new product =====
   image: leave "" to show the bottle drawing, or use e.g. "images/hair-oil.jpg"  */
const PRODUCTS = [
  {
    id: "hooreza-hair-oil",
    name: "Hooreza Oil – Herbal Hair Oil",
    category: "Hair Care",
    price: 1499,
    oldPrice: 1799,
    size: "100 ml",
    tag: "Bestseller",
    rating: 4.9,
    reviews: 128,
    image: "images/hooreza-oil.jpg",
    short: "Hooreza Herbal Hair Oil helps reduce hair fall, promotes hair growth, adds natural shine and nourishes the scalp.",
    description: "Hooreza Oil is a natural herbal hair oil made for stronger, shinier, healthier hair. Healthy hair... beautiful you.",
    benefits: ["Reduces hair fall","Promotes hair growth","Adds natural shine","Nourishes scalp"],
    ingredients: "Add your ingredient list here (e.g. Coconut oil, Castor oil, Argan oil, Rosemary, Amla).",
    howToUse: "Warm 1–2 teaspoons in your palm. Massage into the scalp for 5 minutes, then spread through the lengths. Leave for 1–2 hours or overnight, then wash with a mild shampoo. Use 2–3 times a week."
  }
  // , { id:"next-product", name:"...", category:"Skin Care", price:0, ... }
];

# Hooreza Beauty — website

Open the folder in VS Code and run with the "Live Server" extension (or double-click index.html).

## Files
- `index.html, shop.html, product.html, cart.html, about.html, contact.html, faq.html, ...` — pages
- `css/styles.css` — all design (colors are at the top in `:root`)
- `js/products.js` — **site settings and all products** (edit here to add products/change phone, prices)
- `js/script.js` — header, footer, cart, WhatsApp checkout
- `images/` — put product photos here, then set `image: "images/yourfile.jpg"` in products.js
- `robots.txt`, `sitemap.xml` — SEO

## Add a product
Open `js/products.js`, copy the product block, add a comma, change the values. It shows automatically on Home, Shop, and gets its own page `product.html?id=YOUR-ID`.

## Before going live
1. Replace `https://www.hoorezabeauty.com` with your real domain (search in all files).
2. Change WhatsApp number/email in `products.js` and `contact.html`.
3. Add `images/og-image.jpg` (1200x630) for social sharing, and real product photos.
4. Replace sample reviews, ingredients, and policy text.

## Automatic order delivery
A website cannot send a WhatsApp message by itself (WhatsApp requires the customer to press Send, unless you pay for the WhatsApp Business API with a server). To receive every order automatically:
1. Go to web3forms.com, enter your email, and copy your free Access Key.
2. Paste it in `js/products.js` -> `web3formsKey: "your-key"`.
Now every order arrives in your email instantly, and the customer's WhatsApp opens with the order ready to send.

## GitHub Pages hosting (hoorezabeauty.shop)
- Upload the CONTENTS of this folder to the ROOT of your GitHub repo (index.html must be at the top level, not inside a sub-folder).
- `CNAME` = custom domain file, `.nojekyll` = tells GitHub to publish files as-is. Do not delete them.
- Settings -> Pages -> Source: "Deploy from a branch" -> main / (root). Custom domain: hoorezabeauty.shop. Tick "Enforce HTTPS".
- DNS records are listed in DEPLOY-GUIDE.txt.

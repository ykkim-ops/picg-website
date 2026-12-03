# picg.in — PICG corporate & ARIH product website

Static site (HTML/CSS/JS, no build step). Hosted free on GitHub Pages with the custom domain `picg.in`.

## Structure
```
index.html            Home: hero, featured products, where to buy, about, partners, contact
products.html         Full ARIH catalogue (rendered from assets/js/products.js)
404.html              Not-found page
assets/css/style.css  All styles (colours at the top in :root)
assets/js/products.js PRODUCT DATA — edit this to add/change products
assets/js/main.js     Renders product cards, mobile menu
assets/img/           Images (add official pack shots under assets/img/products/)
CNAME                 Custom domain for GitHub Pages (picg.in)
robots.txt, sitemap.xml
```

## Common updates
- **Add a product**: copy one block in `assets/js/products.js`, change `id`, `name`, `tagline`, `weight`, `mrp`, `status`.
- **Use a real pack shot**: upload the PNG to `assets/img/products/` and set `image: "assets/img/products/<file>.png"`.
- **Launch a product**: change `status: "coming"` → `"available"`; set `featured: true` to show it on the home page.
- **Add a page** (e.g. careers, recipes): copy `products.html`, replace the `<main>` content, add a link in the header/footer and in `sitemap.xml`.

## Hosting / DNS (GoDaddy)
Only website records are added; Google Workspace MX/TXT records for @picg.in mail are left untouched.

| Type  | Name | Value                  |
|-------|------|------------------------|
| A     | @    | 185.199.108.153        |
| A     | @    | 185.199.109.153        |
| A     | @    | 185.199.110.153        |
| A     | @    | 185.199.111.153        |
| CNAME | www  | `<github-username>.github.io` |

Remove GoDaddy's parked/forwarding A record for `@` before adding these. Then in the GitHub repo: Settings → Pages → Custom domain `picg.in` → Enforce HTTPS.

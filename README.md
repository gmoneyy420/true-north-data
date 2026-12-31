# True North Contractor Intelligence

Static storefront for True North Contractor Intelligence, published on GitHub Pages at https://truenorthdata.pro.

The three ready-to-buy packs link to the live Stripe Payment Links. Contact, invoice, custom-quote, and broker inquiries open a prefilled email to sales@truenorthdata.pro and offer a Copy Inquiry Details fallback. The static host has no server API or database.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static export is written to `out/`, including `CNAME` (`truenorthdata.pro`) and `.nojekyll`.

The built `out/` directory is published on the `gh-pages` branch, which GitHub Pages serves. After editing the source on `main`, rebuild and push `out/` to `gh-pages` to update the live site.

## DNS

Point the apex domain `truenorthdata.pro` at GitHub Pages with four A records:

- Host: `@`
- Type: `A`
- Values: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

Optionally add a `www` CNAME record pointing to `gmoneyy420.github.io.`

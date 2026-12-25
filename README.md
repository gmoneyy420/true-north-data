# True North Data Services

Static storefront for True North Data Services, published on GitHub Pages at https://data.truenorthpm.xyz.

The three ready-to-buy packs link to the live Stripe Payment Links. Contact, invoice, custom-quote, and broker inquiries open a prefilled email to info@truenorthpm.xyz and offer a Copy Inquiry Details fallback. The static host has no server API or database.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static export is written to `out/`, including `CNAME` (`data.truenorthpm.xyz`) and `.nojekyll`.

The built `out/` directory is published on the `gh-pages` branch, which GitHub Pages serves. After editing the source on `main`, rebuild and push `out/` to `gh-pages` to update the live site.

## DNS

Point `data.truenorthpm.xyz` at GitHub Pages with a CNAME record:

- Host: `data`
- Type: `CNAME`
- Value: `gmoneyy420.github.io.`

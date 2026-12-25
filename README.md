# Moonlight Crochet

A React, TypeScript, and Vite storefront for [Moonlight Crochet](https://www.instagram.com/moonlight_crochetart/), based in Egypt.

## Development

```sh
npm install
npm run dev
npm run build
npm run lint
```

## Showcase and orders

Featured pieces in `src/data/catalog.ts` have individual slides in the shop carousel and link to the studio’s public Instagram posts. Supplied photos are served with the site. The sword tapestry uses a lazy-loaded Instagram embed until its own photo is supplied; Instagram may receive visitor data when it loads.

Prices in EGP are maintained alongside each piece in `src/data/catalog.ts`. All orders go through Instagram DM. The storefront does not accept orders, payments, or uploads directly.

The hero features the studio's supplied logo artwork. Storefront copy is lowercase apart from the original artwork, currency code, and Instagram's embedded content. The yarn cursor and magnetic button labels are decorative and only run with a fine mouse pointer when reduced motion is off.

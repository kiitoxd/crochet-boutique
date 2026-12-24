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

Featured pieces in `src/data/catalog.ts` link to the studio’s public Instagram posts. The site loads an official Instagram embed the first time a piece is selected and keeps it available while the page stays open. It also offers a larger preview. Instagram may receive visitor data when an embed loads. Direct post links remain available if an embed is blocked or removed.

Prices in EGP are maintained alongside each piece in `src/data/catalog.ts`; pieces without a listed price remain available for enquiries. Orders go through Instagram DM. Visitors should mention the piece name and confirm pricing and availability with the studio. The site has no inventory or checkout backend.

The hero features the studio's supplied logo artwork. Storefront copy is lowercase apart from the original artwork, currency code, and Instagram's embedded content. The yarn cursor and magnetic button labels are decorative and only run with a fine mouse pointer when reduced motion is off.

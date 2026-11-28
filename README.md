# Hats for Hope – charity shop

A small Vite + React storefront for selling hats and merchandise in aid of a charity.
Browse, filter, sort, and add to a cart (saved in the browser). No payments yet.

## Run locally
    npm install
    npm run dev        # http://localhost:5173  (also on your LAN)

## Production build served locally
    npm run build
    npm run preview

## Customise
- `src/config.js`        shop name, charity, copy, currency, `checkoutUrl`
- `src/data/products.js` products, prices, donation per item (add `image` for real photos)
- `src/styles.css`       colours are CSS variables at the top

All names and copy are placeholders.

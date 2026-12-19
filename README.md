# RizzDev Studio Website (`rfaturriza.my.id`)

Hybrid personal engineering portfolio of **Rizky Faturriza** and official web storefront for **RizzDev Studio** — developer tools, multi-tenant web SaaS, and iOS/Android mobile apps & puzzle games.

## Live URLs

- **Studio Portfolio:** https://rfaturriza.my.id/
- **NEXV CLI & Cloud Relay Pricing:** https://nexv.rfaturriza.my.id/pricing/
- **Pricing Directory:** https://rfaturriza.my.id/pricing
- **Terms of Service:** https://rfaturriza.my.id/terms
- **Privacy Policy:** https://rfaturriza.my.id/privacy
- **Refund Policy (14-Day Guarantee):** https://rfaturriza.my.id/refund
- **Contact:** https://rfaturriza.my.id/contact
- **AdMob App-Ads:** https://rfaturriza.my.id/app-ads.txt

## Development & Cloudflare Deployment

Built with static **Astro** (`output: 'static'`), custom Dual Dark/Light theme tokens, and deployed via **Cloudflare CLI (`cf`)** using Workers Static Assets.

```bash
npm install
npm run dev      # Local development server
npm run build    # Static build into ./dist
npx cf deploy ./dist
```

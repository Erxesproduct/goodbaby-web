# GOODBABY Mongolia — e-Commerce Storefront

Official GB (Goodbaby) & HD (Happy Dino) Mongolia e-Commerce storefront built with Next.js 15, Tailwind CSS 4, and erxes 3.0 integration readiness.

## Environment Variables

Copy `.env.example` to `.env.local` and configure your erxes 3.0 instance:

- `NEXT_PUBLIC_ERXES_API_URL` — erxes 3.0 GraphQL / gateway endpoint
- `NEXT_PUBLIC_ERXES_POS_TOKEN` — erxes POS / storefront token
- `NEXT_PUBLIC_ERXES_QPAY_PAYMENT_ID` — configured QPay payment provider ID in erxes
- `NEXT_PUBLIC_ERXES_EBARIMT_ENABLED` — enable/disable eBarimt receipt generation (`true`/`false`)

## Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

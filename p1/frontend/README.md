# Customs Declaration Sandbox — Frontend

Public, five-section shipping-documents form (Delivery Order, Bill of Lading, Commercial Invoice, Packing List, Certificate of Origin) with repeating rows and full validation. No sign-in and no backend: nothing is sent anywhere.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

All fields are specified in `src/constants/documentsData.ts`.

## Scripts

| Script                   | Purpose          |
| ------------------------ | ---------------- |
| `npm run dev`            | Dev server       |
| `npm run build`          | Production build |
| `npm run typecheck`      | TypeScript check |
| `npm run lint`           | ESLint           |
| `npm run prettier:check` | Formatting check |

See `CLAUDE.md` for how the code is organised.

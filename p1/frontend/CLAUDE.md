# customs-declaration-frontend

Next.js 16 (App Router) + React 19 sandbox of a five-section shipping-documents form (Delivery Order, Bill of Lading, Commercial Invoice, Packing List, Certificate of Origin), used as a realistic target for the browser-automation plugin in this repository. It is public (no sign-in) and has no backend: everything runs in the browser and nothing is sent anywhere.

`/` (`src/app/page.tsx`) holds one Formik instance for all five sections plus the stepper; only the section on screen is validated. Submitting shows the data as JSON in the same shape as the source documents (numbers converted back to numbers).

## Where things live

- `src/constants/documentsData.ts`: the field spec for every section (`SECTIONS`). Field names are the JSON keys, so a control's `id` is its Formik path, e.g. `delivery_order.do_number` or `delivery_order.bols.0.quantity`. Add or rename fields here only.
- `src/utils/documents.ts`: initial values, Yup schema built from the spec (every field required, numeric fields must be numbers), and `toPayload`.
- `src/components/documents/`: `documentStep.tsx` renders a section and its repeating lists (BOLs, containers, goods, items) with Add/Remove; `stepper.tsx`; `submissionResult.tsx`.
- `src/components/ui/`: portal-styled controls (`FieldRow`, `FormInput`, `FormSelect`, `SectionCard`, `PortalButton`); they accept Formik paths.
- Types: `src/types/documents.ts` (domain) and `src/types/ui.ts` (component props).
- Colours are `@theme` tokens in `src/app/globals.css` (`portal-navy`, `portal-red`, `portal-orange`, `portal-ink`, `portal-line`, `portal-label`, `portal-page`).

Keep fields automation-friendly: every control has an `id` equal to its Formik path and a `<label htmlFor>`.

## Commands

- `npm run dev`: dev server (from the repo root the preview config runs it on port 3005)
- `npm run typecheck` / `npm run lint` / `npm run prettier:check` / `npm run build`: run all four before finishing a change

## Skills

`.claude/skills/frontend-ui-pages-forms` still applies (Formik + Yup, Tailwind v4, path aliases, Prettier). The api-layer, redux and new-feature skills describe the expense app this was copied from; there is no BFF, redux store or auth here.

# PashaCommerce website

Next.js (App Router), Tailwind CSS v4, Motion and Lenis.

## Run it

```bash
corepack pnpm install
corepack pnpm dev        # http://localhost:3000
corepack pnpm build && corepack pnpm start
```

`corepack` ships with Node. If you have pnpm installed, you can drop the word `corepack`.

## Change things

| What                                  | Where                                                                                                                                                                                                            |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand colour                          | `--brand-primary` in `src/app/globals.css`. Hover, glow, text and dark-mode shades follow it.                                                                                                                    |
| Text, numbers, links, contact details | `src/config/site.ts`                                                                                                                                                                                             |
| Photos                                | `src/config/media.ts` (swap `src`, `alt` and `credit`)                                                                                                                                                           |
| Logo                                  | `src/components/ui/logo.tsx`, plus the files in `public/brand` and `src/app/icon.svg`                                                                                                                            |
| Services section                      | `SERVICES_LAYOUT` in `src/config/site.ts`: `"spiral"` (3D), `"cards"` (stacking cards) or `"both"`. Spiral artwork: `public/services/`. Motion: constants at the top of `src/components/three/spiral-scene.tsx`. |
| Liquid buttons                        | Colours: the `liquid-*` classes in `globals.css`. Motion: `src/lib/liquid.ts`. Add `data-liquid` and `<LiquidLabel>` to make a new one.                                                                          |
| Animation speed and easing            | `src/lib/motion.ts` and the motion tokens in `globals.css`                                                                                                                                                       |

The logo has its own colours (`--logo-from`, `--logo-to`), so it does not change with the brand colour.
The social share image (`src/app/opengraph-image.tsx`) cannot read CSS variables. Update its colours by hand.

## Before launch

- **Connect the contact form.** `src/app/actions/contact.ts` only writes to the server log. Nobody is notified yet.
- The hero money counter is an animation, not real sales data. Its on-page note is `COUNTER.note` in `site.ts`.

## Checks

```bash
corepack pnpm typecheck
corepack pnpm lint
```

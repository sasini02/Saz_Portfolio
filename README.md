# sasini.

Personal portfolio of **Sasini Namodya** — full-stack developer and BSc (Hons) Computing undergraduate at NIBM Galle, Sri Lanka.

Built with Next.js (App Router), React and TypeScript. Plain CSS, no UI library, fully static.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build + type check
npm start        # serve the production build
```

## Editing content

All text, links and lists live in [`data/portfolio.ts`](data/portfolio.ts). Components only render it.
Wrap words in `**double stars**` to highlight them.

Images go in `public/assets/`:

| Path | What |
| --- | --- |
| `public/assets/projects/solar-pulse.jpg` | Solar Pulse screenshot (1280×800) |
| `public/assets/projects/glowjar.jpg` | Glowjar screenshot (1280×800) |
| `public/assets/designs/` | Illustrator exports for the design gallery |
| `public/assets/` | About photo and CV PDF |

Until a project screenshot exists, the featured card shows its gradient and emoji instead.

## Structure

```
app/          layout, page, globals.css
components/   one component per section + small shared pieces
data/         portfolio.ts (all site content)
public/       images and CV
```

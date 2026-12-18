# App icon sources

The SVG masters for the installable-app icons and favicons, moved here from the EkklesiaIO
Design System. They are drawn from the mark in `navy-900` (`#0B2341`), `gold-500` (`#F2B544`) and
`white`. The app ships PNG exports of them; this folder is under `docs/`, so none of it goes
into the Docker image.

| Master | Export the app ships | Use |
| --- | --- | --- |
| `icon-any.svg` | `apps/members/public/icons/icon-512.png`, `icon-192.png` | Manifest `purpose: "any"`. Navy tile with 22% corners; the mark at 49.5% of the tile height. |
| `icon-maskable.svg` | `icon-maskable-512.png`, `icon-maskable-192.png` | Manifest `purpose: "maskable"`. Full-bleed navy, the mark at 40% so every Android crop stays clear of it. |
| `icon-monochrome.svg` | `icon-monochrome-512.png` | Manifest `purpose: "monochrome"` (Android themed icons). One color on transparent; the cross is cut out of the roof with a gap so it reads without gold. |
| `apple-touch-icon.svg` | `apps/members/app/apple-icon.png` (180 px, no transparency) | iOS home screen. Full bleed; iOS rounds the corners itself. |
| `favicon.svg` | 32 and 48 px frames of `apps/members/app/favicon.ico` | Small cut for 24–48 px: heavier roof and cross, the side figures reduced to heads. |
| `favicon-micro.svg` | 16 px frame of `favicon.ico` | Roof, cross and one figure, the only version that stays legible at 16 px. |

Rules:

- Never shrink the full mark below 48 px. Use `favicon.svg` from 24 to 48 px and `favicon-micro.svg`
  at 16 px.
- The small cuts are for icons only. Everywhere else use the full mark (`EkklesiaioMark`, or the
  landing repo's `public/brand/` files).
- The manifest's `theme_color` and `background_color` are `navy-900`, so the install splash is the
  mark on navy.

To re-export after a change, render the SVG to a folder outside the repo, so no PNG lands here,
resize it to the size in the table and replace the PNG the app ships:

```sh
node docs/design/brand/render-png.mjs docs/design/brand/icons /tmp/icons
```

This folder keeps only the SVG masters.

# Social media images

Profile picture, covers and launch posts for the EkklesiaIO pages on Facebook, LinkedIn and X,
moved here from the landing page canvas and redrawn with the **EkklesiaIO** logo (Newsreader
wordmark). Each `.svg` is the master; the `.png` beside it is the file to upload. This folder is
under `docs/`, so none of it goes into the Docker image.

| File | Size | Where it goes |
| --- | --- | --- |
| `avatar` | 400 × 400 | Profile picture on every network (the networks crop it to a circle). |
| `facebook-cover-es` | 851 × 315 | Facebook page cover, Spanish. Text is centered so the phone crop keeps it. |
| `linkedin-banner-en` | 1128 × 376 | LinkedIn company page banner. Text starts at x 400, clear of the logo overlap. |
| `x-header-en` | 1500 × 500 | X profile header. Text starts at x 520, clear of the profile picture. |
| `post-en`, `post-es` | 1080 × 1080 | Launch post for Facebook, Instagram and LinkedIn. |
| `post-x-en` | 1200 × 675 | Launch post for X. |

The copy follows the landing page (`messages/en.json` and `es.json` in the landing repo): the
"In use at pilot churches" badge, the hero headline, the tagline and the waitlist button, with
*tú* in Spanish. When the landing copy changes, change these too.

To edit: change the text in the `.svg`, then export the PNGs from `web/` (after `pnpm install`):

```sh
node docs/design/brand/render-png.mjs docs/design/brand/social
```

The text is live SVG text, so the export uses the fonts installed on your machine. Install
Figtree and Newsreader first (the landing repo has them in `assets/fonts/`), or the PNGs fall back
to the system fonts. Check each PNG before you upload it.

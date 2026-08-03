# Assets — Lemondrop Studio

**Status: all 22 generated and wired in.** Files live in `assets/img/`, prompts are
archived in `assets/prompts.json`, and every `<img class="ph …">` in `index.html`
points at its final file.

## Locked art direction

Warm editorial photography. 35mm film, soft large-softbox daylight, plain seamless
bone / putty backdrops, slightly overexposed, fine grain, shallow depth of field.
Palette: cream, bone and warm grey with accents of coral, lavender, cornflower,
chartreuse and soft pink. Candid and playful-premium — never corporate stock.

Two rules applied across the whole set:

- **No readable lettering.** Every mockup, label and screen was specified as
  abstract blocked-out colour fields. Generated text is where these models fail
  worst, so the set avoids it almost entirely (one exception, noted below).
- **Faces turned, cropped or looking away** wherever possible — lower artifact
  risk, and it matches the reference's candid framing.

## The set

| # | File | Ratio | Section |
|---|---|---|---|
| 1 | `01-hero-portrait` | 3:4 | Hero — clipped by the `#blobCloud` scallop mask |
| 2 | `02-about-portrait` | 4:5 | About — under the pink sticker + fact card |
| 3 | `03-svc-branding` | 4:3 | Services — Branding (lavender card) |
| 4 | `04-svc-bundle` | 4:3 | Services — Brand/Web/Collateral (coral card) |
| 5 | `05-svc-vipday` | 4:3 | Services — VIP Day (cornflower card) |
| 6 | `06-quote-salt` | 1:1 | Testimonial — Maya Okonkwo, Salt & Sorrel |
| 7 | `07-quote-halfmoon` | 1:1 | Testimonial — Daniel Reyes, Halfmoon Goods |
| 8 | `08-quote-fieldnote` | 1:1 | Testimonial — Tess Lindqvist, Fieldnote |
| 9–13 | `09…13-work-*` | 4:5 | Portfolio rail — one dominant colour each (olive, cornflower, bone, coral, yellow) so the row reads as a sequence |
| 14 | `14-course-collage` | 4:3 | Brand School course |
| 15 | `15-journal-boundaries` | 3:2 | Journal — client boundaries |
| 16 | `16-journal-process` | 3:2 | Journal — branding process |
| 17 | `17-journal-refresh` | 3:2 | Journal — outgrown branding |
| 18 | `18-podcast-cover` | 1:1 | Podcast — mic in lower third, centre left clear for the play button |
| 19–22 | `19…22-shop-*` | 1:1 | Shop — lavender / chartreuse / pink / cornflower |

## Identity consistency

Assets 1, 2 and 15 are all the same person (the studio founder). 2 and 15 were
generated with asset 1 passed as an image reference, so the face carries across.
Any future shot of her must do the same, or she changes person mid-page.

## Known issues

- **`21-shop-proposal`** is the only asset with readable lettering — it rendered
  "PROPOSAL DOCUMENT / A. J. M. CONSULTANCY" cleanly (not garbled), but that
  invented consultancy name has nothing to do with this site. Illegible at its
  276px display size. Regenerate if it bothers you.
- **`01-hero-portrait`** has the edge of a softbox visible top-left, which reads
  as a pale wedge inside the scallop mask.
- **File weight: 33 MB of PNG** across 22 images (~1.5 MB each). Fine locally,
  too heavy to ship. Convert to WebP/AVIF before launch — expect roughly a 10×
  reduction with no visible loss at these display sizes.

## Font substitutions (unchanged)

The reference uses **Platform** (Commercial Type) and **Garamond Corporate /
freight-text-pro** (Adobe), all licensed. Swapped for **Schibsted Grotesk** and
**EB Garamond**. If licences are bought, change `--f-sans` / `--f-serif` in
`css/styles.css` and nothing else moves.

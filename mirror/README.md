# Mirror of himon.framer.website

Run `npm run dev` and open http://localhost:4173.

Pages: `/`, `/about-us`, `/services`, `/investors`, `/career`, `/contact`, `/blog`.
Blog posts and legal pages are not included.

These pages run Framer's own scripts. The files in `content/` are **content files, not React
components**: they change the text that those scripts show.

## Change text
Each page has a file in `content/`, grouped by section. `content/shared.json` holds the header,
footer and text used on more than one page. Edit the value on the right and keep the key on the
left as it is. Save, then refresh.

    "Request a Consultation": "Get a quote"

An edit applies everywhere that exact string is used. Blog card text comes from binary data files
and cannot be edited here. Text split into single letters for animation may show the old wording
for a moment.

## Deploy to Vercel
Import the Git repository in Vercel; `vercel.json` holds the settings. To try the same build locally: `npm run build ## Change images## Change images npm run preview`.

## Change images
Photos in `site/_fr/images/` are WebP, each with smaller copies named `-512`, `-1024` and `-2048`. Replace a photo and its copies with your own, using the same file names and a similar shape.

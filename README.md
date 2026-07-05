# Portfolio — Gunnam Sai Sri Vasthav

A single-page portfolio site: dark, terminal/IDE-inspired, built around your actual
AI/ML + web dev work (CNN disease detector, Flask apps, Salesforce project).

## Files
- `index.html` — all page content
- `style.css` — design system (colors, type, layout)
- `script.js` — terminal typing effect, skills diagram, background animation, contact form
- `assets/resume.pdf` — your résumé (linked for preview + download)

## Before you host it — 3 things to update

1. **GitHub / LinkedIn links** — currently placeholders (`github.com/`, `linkedin.com/`).
   Find and replace with your real profile URLs in `index.html` (search for `github.com/`
   and `linkedin.com/` — they appear in the hero, footer contact section, and coding
   profiles).
2. **LeetCode / HackerRank links** — same idea, currently point to the homepage instead
   of your profile. Update the `href` on the two `.profile-link` anchors.
3. **Testimonials** — the two testimonial cards are placeholders. Swap in real quotes
   from a professor, mentor, or teammate if you have any — or delete the section
   entirely if not (just remove the `<section id="testimonials">...</section>` block).

## Contact form note
Since this is a static site (no backend), the contact form opens the visitor's email
client with a pre-filled message (via `mailto:`) rather than sending silently. If you'd
rather have it send without opening mail apps, sign up free at
[formspree.io](https://formspree.io), and swap the form's behavior to POST to your
Formspree endpoint instead — happy to wire that up if you want it later.

## How to host it (free options)

### Option A: GitHub Pages (recommended, free, your own domain later if you want)
1. Create a new GitHub repo, e.g. `portfolio`.
2. Upload these files (`index.html`, `style.css`, `script.js`, `assets/`) to the repo root.
3. Go to repo **Settings → Pages**.
4. Under "Source", pick the `main` branch and `/ (root)` folder → Save.
5. GitHub gives you a live URL like `https://yourusername.github.io/portfolio/` within a
   minute or two.

### Option B: Netlify (drag-and-drop, fastest)
1. Go to [netlify.com](https://netlify.com) → sign up free.
2. Drag the whole project folder onto the Netlify dashboard ("Deploy manually").
3. You get a live URL instantly (e.g. `random-name.netlify.app`) — you can rename it in
   site settings.

### Option C: Vercel
1. Go to [vercel.com](https://vercel.com) → sign up free.
2. Import the project (from GitHub, or drag the folder using their CLI: `npx vercel`).
3. Deploys instantly with a live URL.

Any of these are genuinely free and reliable for a portfolio site. GitHub Pages is the
most common choice for developer portfolios since recruiters recognize the URL pattern
and it's tied to your GitHub profile.

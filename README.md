# ichelr.org

Website for the Islamic Center for Human Excellence (ICHE), Little Rock, built with [Astro](https://astro.build). It is a static site: fast and cheap to host, with nothing to patch. All giving goes through Zeffy, so the site never handles card data.

## Pages

| Page | File |
| --- | --- |
| Home | `src/pages/index.astro` |
| The New Masjid | `src/pages/new-masjid.astro` |
| Engraved Bricks | `src/pages/bricks.astro` |
| Fundraising Dinner | `src/pages/dinner.astro` |
| About Us | `src/pages/about.astro` |
| Services | `src/pages/services.astro` |
| Prayer & Visit (with contact form) | `src/pages/visit.astro` |
| Message sent | `src/pages/thanks.astro` |
| Page not found | `src/pages/404.astro` |

## Updating the site

Most updates are one line in **`src/data/site.ts`**:

- **Amount raised:** `fund.raised`, `fund.raisedLabel`, `fund.remainingLabel`, `fund.updated` and `fund.headline` (the homepage headline, now "One third of the way up"). The progress bar follows `fund.raised`.
- **Prayer times:** start times update daily by themselves (ISNA method, `src/data/prayer-times.ts`). Iqamah follows by the minutes set in `prayer.iqamahAfter`.
- **Phone number:** `org.phone`. It appears in the footer and on Prayer & Visit once set.
- **Dinner details:** venue, parking, seats per table, program, dress code, installments.
- **Bricks details:** engraving limits, brick size, multiple bricks, install date.

Anything set to `null` stays hidden on the live site. Services that ICHE has not confirmed are marked `confirmed: false` in `src/pages/services.astro` and also stay hidden.

## Homepage opening

The opening is the 3D section `src/components/Hero3D.astro`. Its settings (Spline scene, 3D model, tabs) are in `hero3d` in `src/data/site.ts`.

## Homepage drawing (not in use)

The earlier opening is `src/components/DrawingHero.astro`. To bring it back, change `Hero3D` to `DrawingHero` in `src/pages/index.astro`. Its lines (`src/data/masjid-drawing.ts`) are traced over `src/assets/rendering-front.jpg`, so if that picture is replaced the lines must be traced again.

## Commands

```bash
npm install            # once
npm run dev            # local site at http://localhost:4321
npm run build          # live build into dist/ (unconfirmed items hidden)
npm run build:preview  # review build: unconfirmed items show "ICHE to confirm"
```

## Hosting on Netlify (recommended)

1. Put this folder in a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and pick the repository. `netlify.toml` already sets the build.
3. The contact form works with no setup: Netlify Forms picks it up from `visit.astro`. In Netlify, open **Forms → Form notifications** and add an email notification to icheonline@gmail.com.
4. Connect the domain: **Domain management → Add domain → ichelr.org**, then update DNS where ichelr.org is registered as Netlify shows.

Other hosts (Cloudflare Pages, Vercel) also work for the pages. The contact form then needs a form service such as Formspree; change the form's `action` in `visit.astro`.

## Analytics and donation tracking

- Set the environment variable `PUBLIC_PLAUSIBLE_DOMAIN=ichelr.org` to turn on Plausible analytics.
- Every click on a Zeffy link is recorded as the event **"Giving link click"**, with the type (donate, bricks or dinner), where on the page it was clicked, and the page. Google Analytics (`gtag`) and Google Tag Manager (`dataLayer`) receive the same event if either is added.
- Completed donations are counted in Zeffy, not on the site. Clicks and completed gifts are kept separate on purpose.

## Before launch

- [x] Add iqamah times from ICHE's schedule.
- [ ] Add the phone number.
- [x] Imam reviews the Qur'an 9:18 Arabic and English on the homepage.
- [ ] Imam answers whether Zakat can go to the building fund (Common questions on The New Masjid).
- [ ] Confirm dinner and brick details (run `npm run build:preview` to see every open spot).
- [ ] Add a privacy page if analytics are turned on.
- [ ] Turn on Netlify form notifications and connect ichelr.org.

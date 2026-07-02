# In The Moment ATL — SEO Strategy & Playbook

Companion to the SEO implemented in code on 2026-07-02. Everything in **Part 1 is already live in the codebase**; Parts 2–6 are actions for you.

---

## Part 1 — What's Already Implemented (in this codebase)

| Item | Where |
|---|---|
| Per-page titles, meta descriptions, canonical URLs, Open Graph & Twitter cards | `src/components/Seo.tsx` on every page |
| LocalBusiness schema (service-area business, 30 cities) | `index.html` |
| Service schema + FAQ schema per landing page | `src/pages/ServiceLanding.tsx` |
| FAQ schema (14 questions) | `src/pages/Contact.tsx` |
| BlogPosting schema | `src/pages/BlogArticle.tsx` |
| 5 keyword landing pages | `/360-photo-booth-rental-atlanta`, `/selfie-photo-booth-rental-atlanta`, `/dslr-photo-booth-rental-atlanta`, `/wedding-photo-booth-atlanta`, `/corporate-photo-booth-atlanta` |
| XML sitemap + robots.txt | `public/sitemap.xml`, `public/robots.txt` |
| Keyword-optimized H1s, internal links, footer NAP + service areas | Home, Services, Footer |
| Central config (change domain/phone/cities in ONE place) | `src/lib/seo.ts` |

**After you deploy:** go to [Google Search Console](https://search.google.com/search-console) (you're already verified) → Sitemaps → submit `https://www.inmomentphoto.com/sitemap.xml`.

---

## Part 2 — Google Business Profile (HIGH IMPACT — do this first)

For "photo booth near me" and map-pack rankings, your GBP matters **more than your website**.

1. **Claim/verify** at business.google.com as "In The Moment ATL" — service-area business, hide address, set service area to Atlanta + your 29 surrounding cities (Google caps at 20 areas; prioritize where you actually book).
2. **Category:** Primary = "Photo booth rental service". Secondary = "Party equipment rental service", "Event planner".
3. **Match NAP exactly** to the website: In The Moment ATL, (404) 200-5677, inmomentphoto.com.
4. **Add all services** as GBP services (360 booth, selfie booth, DSLR booth, wedding, corporate, etc.) with descriptions and starting prices.
5. **Photos weekly:** real event photos beat stock. Geotagged phone photos from Atlanta venues are ideal. Aim for 100+ photos over time.
6. **Reviews are the #1 local ranking factor:**
   - After every event, text the client a direct review link (GBP gives you a short link).
   - Ask them to mention the service and city: "the 360 booth at our Decatur wedding" — those keywords rank you.
   - Reply to every review within 48 hours, mentioning the event type naturally.
   - Target: 2–4 new reviews/month, minimum 25 total to compete.
7. **Google Posts:** post 1×/week (event recaps, offers). Posts expire after 7 days.
8. **Q&A:** seed your own GBP Q&A with your top 5 FAQs (you can ask AND answer as the owner).

---

## Part 3 — Off-Site: Citations & Backlinks (HIGH IMPACT)

### Citations (consistent NAP everywhere)
Create/claim listings — same name, phone, website on all:
- Yelp, Bing Places, Apple Business Connect, Nextdoor
- The Knot, WeddingWire, Zola, PartySlate (wedding-critical — competitors live here)
- Thumbtack, Bash (formerly GigSalad), The Bash, PeerSpace
- Atlanta-specific: Atlanta Wedding Vendors directories, Georgia Bridal Show exhibitor lists

### Backlink strategy (what actually works for local)
1. **Venue partnerships** — the highest-value links you can get. Email every venue you've worked at and ask to be added to their "preferred vendors" page. Offer the same on your site (a future "Venues We Love" page).
2. **Wedding blogs** — submit real weddings (with the couple's permission) to Atlanta wedding blogs; they link to every vendor.
3. **Local press** — Atlanta event/business roundups ("best photo booth rentals in Atlanta" listicles). Find the authors and pitch.
4. **Chamber of Commerce** / Black-owned business directories (if applicable) — legitimate, local, authoritative links.
5. **Your e-book angle** — you sell a "start a photo booth business" e-book; pitch guest posts to small-business and side-hustle blogs. Those links boost the whole domain.

---

## Part 4 — Content Plan

### Next landing pages to add (in priority order)
Add each to `src/data/landingPages.ts` — the template does the rest (route, schema, sitemap entry needs one `<url>` added):
1. `/birthday-photo-booth-atlanta` — Birthday & Sweet 16 Photo Booth
2. `/graduation-photo-booth-atlanta` — Graduation Party Photo Booth
3. `/quinceanera-photo-booth-atlanta` — Quinceañera Photo Booth
4. `/prom-photo-booth-atlanta` — Prom & School Event Photo Booth
5. `/holiday-party-photo-booth-atlanta` — Holiday Party Photo Booth
6. `/church-event-photo-booth-atlanta` — Church Event Photo Booth
7. `/baby-shower-photo-booth-atlanta` — Baby Shower Photo Booth
8. `/atlanta-event-rentals` — throne chairs, balloon garlands, marquee letters (targets "Atlanta party rentals")

**Do NOT** create thin per-city pages ("photo booth Marietta", "photo booth Smyrna") with copy-pasted content — Google treats these as doorway pages. Only build a city page when you have real content for it (photos from events there, venue mentions, testimonials).

### 16 more FAQs (beyond the 14 live on /contact)
Use these on landing pages or a dedicated FAQ page:
1. Do photo booths print physical photos?
2. What's the difference between a 360 booth and a photo booth?
3. Are photo booths worth it for a wedding?
4. Can the 360 booth be used indoors and outdoors?
5. Do you offer black-and-white "glam booth" filters?
6. How long should I rent a photo booth for?
7. Can guests download all the photos after the event?
8. Do you offer photo booth rentals for school dances and proms?
9. What happens if the equipment fails during my event?
10. Is a deposit required to book?
11. Do you carry liability insurance for venues that require it?
12. Can we choose the music for our 360 booth videos?
13. Do you offer discounts for nonprofits or churches?
14. Can I add a photo booth to my booking after I've already booked?
15. What areas outside Atlanta do you travel to?
16. Do you offer photo booth + balloon garland packages?

### 50 blog ideas (long-tail keywords in parentheses)
**Venue/local content (strongest for local SEO):**
1. 15 Best Wedding Venues in Atlanta for a Photo Booth (atlanta wedding venues photo booth)
2. Best Buckhead Event Venues We've Worked At (buckhead event venues)
3. Top 10 Corporate Event Venues in Downtown Atlanta (corporate event venues atlanta)
4. Where to Host a Sweet 16 in Atlanta (sweet 16 venues atlanta)
5. Best Outdoor Wedding Venues in Metro Atlanta (outdoor wedding venues georgia)
6. Marietta & Cobb County Event Spaces That Fit a 360 Booth (marietta event venues)
7. Best Quinceañera Venues in the Atlanta Area (quinceanera venues atlanta)
8. Decatur Event Spaces Perfect for Milestone Birthdays (decatur event venues)

**Cost/decision content (high commercial intent):**
9. How Much Does a Photo Booth Rental Cost in Atlanta? (photo booth rental cost atlanta) ← write this one FIRST
10. 360 Photo Booth Rental Prices: What to Expect in 2026 (360 photo booth rental price)
11. Photo Booth vs. Photographer: Do You Need Both? (photo booth vs photographer wedding)
12. Selfie Booth vs. DSLR Booth: Which Is Right for Your Event? (selfie booth vs dslr booth)
13. Is a 360 Photo Booth Worth It? An Honest Breakdown (is a 360 photo booth worth it)
14. How Many Hours Should You Rent a Photo Booth? (how long to rent photo booth)
15. What to Look for in an Atlanta Photo Booth Company (best photo booth company atlanta)
16. Photo Booth Rental Checklist: 10 Questions to Ask Before Booking (questions to ask photo booth vendor)

**Event-type content:**
17. 25 Atlanta Birthday Party Ideas Your Guests Will Remember (birthday party ideas atlanta)
18. Wedding Reception Timeline: When to Open the Photo Booth (wedding photo booth timeline)
19. Corporate Holiday Party Ideas for Atlanta Companies (corporate holiday party ideas atlanta)
20. Graduation Party Ideas for Atlanta Families (graduation party ideas atlanta)
21. Baby Shower Themes That Pair Perfectly with a Photo Booth (baby shower photo booth ideas)
22. How to Plan a Quinceañera in Atlanta: Complete Guide (quinceanera planning atlanta)
23. Prom Send-Off Party Ideas Parents Love (prom send off party ideas)
24. Church Anniversary & Family Fun Day Event Ideas (church event ideas)
25. Sweet 16 Party Themes for 2026 (sweet 16 themes)
26. NYE Party Ideas in Atlanta: Make Midnight Memorable (new years eve party atlanta)
27. Juneteenth Celebration Event Ideas for Atlanta Organizations (juneteenth event ideas atlanta)
28. Trade Show Booth Ideas That Actually Draw a Crowd (trade show booth ideas)
29. Brand Activation Ideas: How a 360 Booth Drives UGC (brand activation photo booth)
30. Family Reunion Ideas in Georgia: Games, Food & Photos (family reunion ideas georgia)

**How-to/inspiration content:**
31. 30 Photo Booth Backdrop Ideas for Every Event Theme (photo booth backdrop ideas)
32. DIY vs. Professional Photo Booth: The Real Cost Comparison (diy photo booth vs rental)
33. Best Photo Booth Props for Weddings (wedding photo booth props)
34. How to Style a Balloon Garland Around Your Photo Booth (balloon garland photo booth)
35. Photo Booth Placement: Where to Put the Booth at Your Venue (photo booth placement)
36. How 360 Booth Videos Go Viral on TikTok & Instagram (360 booth video ideas)
37. Custom Photo Overlay Ideas: Logos, Monograms & More (custom photo booth overlay)
38. Glam Booth Guide: The Kardashian-Style B&W Photo Trend (glam photo booth atlanta)
39. Marquee Letters & Numbers: Styling Ideas for Events (marquee letters rental atlanta)
40. Throne Chair Photoshoot Ideas for Birthdays & Baby Showers (throne chair rental atlanta)
41. How to Announce Your Photo Booth So Guests Actually Use It (photo booth signage ideas)
42. Photo Booth Guest Book Ideas for Weddings (photo booth guest book)
43. Choosing Music for Your 360 Booth Videos (360 booth songs)
44. Event Lighting 101: Why Your Photos Look Better with LED (event lighting photos)
45. What to Wear for 360 Booth Videos (photo booth outfit tips)

**Seasonal (publish 6–8 weeks ahead):**
46. Atlanta Holiday Party Planning Guide (November) (holiday party planning atlanta)
47. Valentine's Day Party & Proposal Ideas in Atlanta (January) (valentines event ideas atlanta)
48. Graduation Season in Atlanta: Book Your Party Early (March) (graduation party atlanta 2026)
49. Summer Cookout & Block Party Ideas (May) (summer party ideas atlanta)
50. Homecoming & Fall Event Ideas for Atlanta Schools (August) (homecoming event ideas)

**Cadence:** 2 posts/month minimum. Every post links to at least one landing page and the Book Now page.

### Internal linking map
- **Home** → all 5 landing pages (done via service cards), Gallery, Book Now, Contact
- **Landing pages** → Book Now (2×), Gallery, phone link (done)
- **Services** → all landing pages via "Learn More" (done), Book Now, Contact
- **Blog posts** → relevant landing page + Book Now (do this in every new post)
- **Footer** → all landing pages + main pages sitewide (done)
- **About** → Services, Book Now (done)

---

## Part 5 — Technical Improvements (for a future session)

1. **Prerendering (HIGH for social sharing, MEDIUM for Google).** The site is client-side rendered; Google renders it fine, but Facebook/iMessage link previews only see `index.html`, so all shared links show the same generic card. Fix by prerendering routes at build time (e.g., `vite-plugin-prerender` or migrating to Astro/Next). Ask Claude Code to do this when ready.
2. **Image compression (HIGH for Core Web Vitals).** `banner.png` and the service PNGs are multi-MB. Convert to WebP at ~80% quality, resize to max display size (1920px for banner). This alone can cut load time by seconds. `corporate-2.mp4` is 28 MB — it autoplays in the gallery; give videos `preload="none"` + poster images.
3. **Lazy loading.** Below-the-fold `<img>` tags should get `loading="lazy"` (products page already has it).
4. **`www` vs non-`www`.** Everything is configured for `https://www.inmomentphoto.com`. In Vercel, make sure the non-www version 301-redirects to www (Vercel does this automatically when www is set as primary). If your primary is actually non-www, change `SITE.url` in `src/lib/seo.ts` and search-replace in `index.html`, `sitemap.xml`, `robots.txt`.
5. **Review schema.** Once you have Google reviews, add `aggregateRating` to the LocalBusiness schema — only with real review data (fake ratings risk a manual penalty).
6. **Email.** Consider a domain email (hello@inmomentphoto.com) — more professional and better for EEAT than a gmail address. Update Contact page + `src/lib/seo.ts` when done.

---

## Part 6 — Competitor Playbook & Priorities

### What top-ranking Atlanta photo booth companies do (and your counter)
- **They have 50–200+ Google reviews.** → Your #1 gap. Systematize the post-event review ask (Part 2).
- **They have dedicated pages per booth type and per event type.** → 5 live now, 8 more queued (Part 4).
- **They're on The Knot/WeddingWire with reviews.** → Claim profiles, port your happy clients there.
- **They publish real event photos with venue names.** → Your gallery is good; start captioning with venue + city ("360 booth at The Estate, Buckhead").
- **They show pricing or "starting at" ranges.** → You say $300–$800 in FAQs; consider a simple packages section on Services — pages with pricing convert and rank better for "photo booth prices atlanta".

### Priorities
**HIGH IMPACT (this month):**
1. Deploy this code + submit sitemap in Search Console
2. Google Business Profile setup + review system (Part 2)
3. Compress images to WebP (Part 5.2)
4. Claim The Knot, WeddingWire, Yelp, Thumbtack listings
5. Write blog post #9 (cost guide) — the single highest-intent keyword you can own

**MEDIUM IMPACT (next 60 days):**
6. Add the next 4 landing pages (birthday, graduation, quinceañera, holiday)
7. Venue partnership outreach for backlinks
8. Prerendering for social share cards
9. 2 blog posts/month cadence
10. Add pricing/packages section to Services

**LOW IMPACT (nice to have):**
11. Remaining landing pages + FAQ page
12. Domain email address
13. Review schema once reviews exist
14. Per-city pages (only with real unique content)

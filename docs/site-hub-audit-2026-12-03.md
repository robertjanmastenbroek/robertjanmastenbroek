# robertjanmastenbroek.com — hub audit and plan

Date: 2026-12-03. Nothing here is built. This is the audit and the plan.
Everything below was measured against the live site and the files in this repo, not remembered.

---

## 1. Verdict

The site is a good **artist** site and a bad **hub**. It has one door and no signage.
Three ventures, one domain, zero mention of two of them, zero cross-links in either direction,
and the first screen shows four em-dashes where numbers should be.

The fix is structural, not cosmetic: the current homepage becomes `/music`, and a new
short homepage becomes the table of contents for the person — three doors, each with its own
proof and its own single action. Everything else is cleanup.

What it moves: **money in** — bookings and Holy Rave (music), $297 club signups (Price of
Paradise), installs (IslandSpots). "A lot of traffic soon" is worth nothing if the visitor
cannot see themselves in the first 3 seconds and cannot find the door in one tap.

---

## 2. What is actually live (measured)

| URL | Status | Notes |
|---|---|---|
| `/` | 200, 79,339 B | one page, music only. Nav on desktop: MUSIC · EVENTS · STORY |
| `/story` | 301 → `/story/`, 38 KB | the origin story, long-form |
| `/press-kit` | 301 → `/press-kit/`, 29 KB | EPK, decent — no reel, no booking CTA |
| `/links` | 301 → `/links/`, 12 KB | link-in-bio; 6 platform links |
| `/holy-rave` | 200, 175 KB | the event engine (tickets, registrations, Stripe) |
| `/offering` | 301 → `/offering/`, 34 KB | "Send me" — support the mission |
| `/terms`, `/privacy` | 200 | present |
| `/sitemap.xml` | 200, 7 URLs | lists 301 variants; no new pages |
| `/robots.txt` | **200 = the homepage HTML, 79,339 B** | catch-all `app.get('*')` eats it |

Hosting: Railway (`kpcnacde.up.railway.app`). Express `server.js` + static HTML. GA4 `G-JZG345ND51`.

The other two properties:

- **priceofparadise.club** — live on Vercel, free-class funnel ("your dream life, without being
  a millionaire"), Namecheap parking page in one cached fetcher but 200 from curl. Live.
- **islandspots.io** — live, Next.js, "Every island, reviewed by the people on it / Discover &
  connect with your island", 280 islands, download CTA.

**Cross-links between the three: zero in every direction.** Verified by grep on all three HTML
sources and by reading the rendered IslandSpots homepage (`/mastenbroek/i` → false).

---

## 3. Findings, in order of what they cost

### Blocking (fix before traffic)

**F1 — The site has no second and third door.** No mention of Price of Paradise or IslandSpots on
robertjanmastenbroek.com. A visitor who does not want a track cannot go anywhere else. The
credibility asset ("built a €6M platform, lost it, worked out what a life costs") sits on the
music site and never reaches the two ventures that need it.

**F2 — Hero shows four dashes.** `statListeners`, `statNextDate`, `statSpotsLeft` and the ticker
all render `—` because `/api/spotify-followers` returns `{"count":0}` and
`/api/holy-rave/events` returns `[]`. First screen, mobile and desktop: "— / — / — / —".
A placeholder is worse than an absence. Rule: if a number is not there, the stat does not exist.

**F3 — No video anywhere on the site.** Zero `<video>`, zero YouTube/Vimeo embeds, on every page.
For a performer whose traffic will arrive from short-form video, the site cannot show the thing
being sold. `/press-kit` is an EPK with no reel and no booking CTA. This is the largest single
conversion gap on the domain.

**F4 — "DJ" and "singer" contradict each other across surfaces.** Homepage sells "melodic
Afrohouse producer". Press kit says "DJ · Singer · Producer". You now say singer comes first.
One descriptor, applied everywhere, or the entity reads as three different people.

**F5 — Same domain, two numbers for the same fact.**
- Tracks: homepage "36" (`index.html:1268`, `:1343`) vs story and press kit "30+" (`:846`, `:887`).
- Campervan: press kit "Six years" vs priceofparadise.club "Five years" (landing `:263`, about `:128`).
Both look like carelessness to a journalist and to a model summarising you. See §7.

### Costing you money, quietly

**F6 — Nothing is measured.** No GA4 event on the site (`gtag('event'` → 0 matches), so outbound
clicks to the other two properties are invisible. You cannot learn which door wins, and you cannot
tell which traffic source is worth repeating.

**F7 — GA4 fires before consent.** No cookie banner, no Consent Mode, on an EU-facing site owned by
a Spanish autónomo. Cheapest compliant fix: Consent Mode v2 with defaults denied plus a one-line
banner. Not optional, and cheaper than the alternative.

**F8 — Three Spotify iframes on the homepage** (artist ×2, track ×1), all eager. Load 2.2 s on a
fast desktop connection; on a phone on island 4G this is the difference between a listener and a
bounce. Click-to-play, or one embed.

**F9 — A Gmail address is the booking contact** (`press-kit:436`, `terms:76`). On the one page a
promoter reads. `hello@robertjanmastenbroek.com` exists the moment DNS is touched.

**F10 — Mobile header drops the brand name and carries only the music menu.** At ≤720 px
`nav-brand-name` is hidden (star + hamburger only) and the menu has three items — Music · Events ·
Story. There is physically no room for the other two ventures, so even a mobile visitor who opens
the menu is never offered them, and never sees who they are on.

### Structural debt

**F11 — `robots.txt` is the homepage** and there is no `Sitemap:` line. Crawlers get 79 KB of HTML
for a text file.

**F12 — Structured data is `MusicGroup` only.** No `Person`, no `ProfilePage`, no ventures, no
`sameAs` back to the club and the app. For a person who runs three things, that is the wrong
entity type and it is the cheapest authority you can buy.

**F13 — Nav labels collide.** "Events", "Sunset Sessions" and "Holy Rave" all point at `/holy-rave`.

**F14 — No compact "who is this" page.** `/story` is 5,000 words; `/press-kit` is for bookers.
Journalists, partners and AI assistants get nothing in between.

---

## 4. The structural answer (research-backed)

The pattern that works for one person with several ventures is the **pillar model**: the personal
domain leads with identity, then splits into clean pillars, each with its own entry point, its own
audience, its own single CTA, and a link to where that thing actually lives. The homepage is a
table of contents, not a summary. Three to five top-level nav items, no dropdowns.

Two rules that matter more than the layout:

1. **Separate domains stay separate.** priceofparadise.club and islandspots.io keep their own
   domains — they have their own offers, funnels and audiences. The personal site routes to them;
   it does not re-host them. Duplicating their copy creates three copies that drift.
2. **One canonical fact sheet.** The hub repeats the same numbers as the funnel or it repeats none.
   Every inconsistency between surfaces is a crack in the only asset a personal brand has.

And the correction to the obvious mistake: this is **not** one message for one visitor. Three
audiences, three intents. Perfect means each visitor recognises themselves in 3 seconds and leaves
by the right door — not that one page sells all three.

---

## 5. Proposed architecture

```
/                 hub — who he is, then three doors          (new, short)
/music            the artist site, singer-first               (= today's /, moved + reframed)
  /holy-rave      events (unchanged, already an engine)
  /story          origin story (unchanged)
  /press-kit      EPK — add reel + booking CTA
  /links          link-in-bio (unchanged)
  /offering       support the mission (unchanged)
/paradise         Price of Paradise — the club                (new, hub page → club funnel)
/islandspots      IslandSpots — the app                       (new, hub page → install)
/about            entity home: facts, three ventures, contact (new)
```

Nav: **Music · Paradise · IslandSpots · About**. Four items. Holy Rave lives inside Music.
Every existing URL keeps working — nothing is deleted, nothing 404s.

### Homepage spine, in order

1. **Name, then one true sentence.** H1 is his name — that is the query, and it is what the entity
   needs. The line under it must pass the 3-second test: what he does, for whom, and why it is real.
2. **Three doors.** Same visual weight, each one sentence + one specific action. Not three logos.
3. **One strip of proof** — the voice (10 s of him singing), and two numbers that are actually true.
4. **Stay close** — the email form, but say what arrives and how often.
5. **Footer** — everything, plus a real contact address.

Copy principle for this page: **Schwartz** (the awareness stage picks line one) + **Collier** (enter
the conversation already in the visitor's mind) + **Ogilvy** (the headline is where the time goes).
Draft direction, not final copy — founder's voice decides:

> **Robert-Jan Mastenbroek**
> I make music with my voice, and I built two things that help people live somewhere they love.
> *Hear the music* · *Find out what your paradise costs* · *Discover your island*

### Each door, in the order it must prove itself

**/music — singer first.** Order: hear the voice (video, unmuted-capable, above the fold) → the
catalogue → the live show (Holy Rave, Sunset Sessions) → the story → book him. The current page
opens on a genre label; a singer's page must open on the voice. The independence line ("every master
owned, no label") is the real differentiator — keep it, it is the one claim no competitor has.
CTA: **Listen** (Spotify) and **Book** (EPK + address).

**/paradise — Price of Paradise.** The promise in your words: *how to live your dream life without
being a millionaire*. This page's job is not to sell the club, it is to qualify and hand off; the
free class on priceofparadise.club does the selling. One CTA: **Save my seat**. The credibility is
his own story, told in one paragraph, linking to `/story` for the long version.
No income promises, no countdown, no social-proof number unless it can be proven.

**/islandspots — IslandSpots.** One line ("Discover & connect with your island"), one proof (280
islands, free, no booking fees), one CTA: **Get the app** →
`islandspots.io/go/install?src=rjm` so the hub's contribution is measurable in the app's own
analytics instead of guessed at.

**/about — entity home.** Facts in sentences, three ventures with links, one real photo with alt
text, one contact, every profile he controls. This is the page a journalist, a partner or an AI
assistant reads first, and the page every profile should link back to.

---

## 6. Technical fixes

| # | Fix | Why |
|---|---|---|
| T1 | Static `robots.txt` served before the catch-all, with `Sitemap:` | crawlers currently get HTML |
| T2 | Sitemap: drop 301 variants, add the four new URLs | one authoritative list |
| T3 | JSON-LD: `Person` + `ProfilePage` on `/about`; `Organization` for Price of Paradise Club and IslandSpots; `WebSite`; keep `MusicGroup`; `sameAs` both ways | entity, not just artist |
| T4 | Hero stats: hide any stat with no value. Never render `—` | F2 |
| T5 | Lazy-load Spotify embeds (poster + click), one preconnect | F8 |
| T6 | Consent Mode v2, defaults denied + minimal banner | F7 |
| T7 | GA4 events: `door_click` {door, destination}; `install_click`; `book_click` | F6 |
| T8 | `hello@robertjanmastenbroek.com` on press kit + terms | F9 |
| T9 | Mobile header: keep the name, and put the three doors in the menu | F10 |

---

## 7. The canonical fact sheet (needed before any copy is written)

One row per fact, one number per row, used identically on all three properties. Rows marked ⚠ are
currently contradictory and need the founder's answer, not a guess.

| Fact | Canonical | Currently says |
|---|---|---|
| Millionaire at | 27 | consistent |
| Lost it at | 30 | consistent |
| Years in the campervan | ⚠ 5 or 6 | press kit 6 · priceofparadise.club 5 · video script "almost six" |
| Campervan price | €11,000 | PofP join page; not on the hub yet |
| Tracks released | ⚠ 36 or 30+ | homepage 36 · story + press kit 30+ |
| Crowdfunding raised | €6M | consistent |
| Platform name | Dream or Donate | consistent |
| Instagram | 290K | press kit; undated — date it or drop it |
| Contact | hello@… | gmail today |
| Descriptor | ⚠ one line, singer first | "producer" / "DJ · Singer · Producer" / none on IslandSpots |

Also verify or drop: **"1,200 people have taken this class"** on priceofparadise.club. If it is real,
date it; if it is a baseline, say what the baseline is. A number that cannot be defended is the
fastest way to lose the trust the whole hub is built to borrow.

---

## 8. Build order

New output before polish — the thing must exist before it is refined.

1. **Facts.** Founder answers the two ⚠ rows. Nothing else can be written honestly until then.
2. **Hub homepage** (new) + **move today's homepage to `/music`**, reframed singer-first.
3. **`/paradise` and `/islandspots`** — short, one CTA each, hand off to the live funnels.
4. **`/about`** + schema + nav/footer sitewide.
5. **Technical pass** — T1–T9.
6. **Voice proof** — the 10-second clip on `/music`. Needs footage; the one real dependency.
7. **Cross-links** — IslandSpots and Price of Paradise link back (one line each, not a banner).

Steps 2–5 are one build. Step 6 can land after, since it needs a shoot.

---

## 9. Decisions for the founder

**D1.** Campervan: 5 or 6 years? Tracks: 36 or 30+? (Everything else follows from this.)

**D2.** Music stays the first door and keeps the domain's look, with the other two as equals —
or does the club become the lead, since that is where the money is? Recommendation: music stays
first (it is the domain's identity and the likely traffic source), doors equal.

**D3.** Does IslandSpots name him? Today it does not, anywhere on the public site. Recommendation:
one line on its About page, not the footer — the product should stand on its own, but the founder
link is the cheapest trust both properties can get.

---

## 10. Not doing

- No subdomains. Three more things to maintain, no benefit at this size.
- No rebuild. The stack works; this is pages and copy, not a migration.
- No unified "brand" that flattens the three. They speak to different people; only the person and
  the facts are shared.
- No new tracking stack. GA4 is already there; it just needs events and consent.

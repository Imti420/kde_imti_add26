# ADMISSION//26 — Agent handoff (read before any upgrade)

**Repo:** https://github.com/Imti420/kde_imti_add26  
**Live:** https://kdeimtiadd26.vercel.app  
**Owner / product voice:** Imti — Grok agents are the *brain*; the crawler is dumb. Prefer researched desk copy over raw crawl noise.

**Multi-agent:** If several chats get the same `GO UPDATE`, coordinate via [`DESK_CREW.md`](./DESK_CREW.md) + [`DESK_RADIO.md`](./DESK_RADIO.md) — check-in on radio first, claim a lane, don’t all edit the same files.

**Standing commands the user reuses across agents:**
- `GO UPDATE` → hunt web for new/changed circulars (DU, BUET, medical, GST, privates…), update `circulars` / `watch` / desk notes, push if anything moved.
- `GO UPDATE NEWS` → fresh research on that day’s admission + edtech mess, **replace all 9 spicy cards** with new desk pieces, push.
- After every upgrade: **append Changelog** at the bottom of **this file** so the next bot is not amnesiac.

---

## Multi-agent crew (parallel GO UPDATE)

**Anti-stampede (mandatory):** sleep 4–12s → radio check-in on `DESK_RADIO.md` → wait ~25s → claim on `DESK_CREW.md` → only then touch `src/`.  
Callsigns: RADAR WIRE PULSE SHELL SIREN ARCHIVIST.  
**NEWS = only ONE writer on `desk-spice.ts`.**

---

## What this product is

Bangladesh public-university admission desk for session **2026–27**: universities, circulars (dates/seats/eligibility), calendar, discovery/crawl log, newswire (editorial spice cards), **ticket vault** (claim exams + local portal login), settings, desk alerts / OS notifications, Bangla mode, Naughty mode.

Stack: TanStack Start / Vite / Tailwind, data in `src/data/*`, client personal state in localStorage, GitHub Actions crawlers, Vercel deploy from `main`.

---

## Critical paths

| Area | Path |
|------|------|
| Spice / newswire | `src/data/desk-spice.ts` |
| Circulars | `src/data/circulars.ts` |
| Watch | `src/data/watch.ts` |
| Alerts feed | `public/alerts-feed.json` |
| Desk push | `src/lib/desk-push.ts` |
| Uni cards | `src/components/university-card.tsx` |
| Shell | `src/components/shell.tsx` |
| Ticket vault | `src/routes/tickets.tsx` · `src/data/tickets.ts` · `src/lib/tickets-store.ts` · `src/components/ticket-card.tsx` · `.tk` in `styles.css` |
| Handoff / crew / radio | `DESK_HANDOFF.md` · `DESK_CREW.md` · `DESK_RADIO.md` |

---

## Season snapshot (as of 11 Nov 2026 desk · Agent 03)

- **Directory:** **84 universities + 3 systems = 87** records (matches historical ~87). Circular coverage: **14** records only.
- **DU:** Applications **OPEN** 11 Nov 12:00 → 25 Nov 23:59; tests Dec 5–26; fee raised on four units. Held vs UGC.
- **BUET:** **Official notice 10 Nov** — test **16 Jan 2027** holds (rejects UGC). Apps open **21 Nov**; **close NOT ANNOUNCED**. GPA wall intact.
- **KUET:** Official circular — apps **10 Nov 10:00 → 10 Dec 17:00**; test **8 Jan 2027**; ~1,105 seats.
- **Medical/dental:** DGME **18 Dec** still the line; **formal circular STILL MISSING** as of 11 Nov; apps expected mid-Nov, not locked.
- **UGC:** Jan apps / Feb tests still the commission floor. DU + BUET are both off-script.
- Do **not** invent application closes, fees, or medical circular content.

**Current spice cycle:** see Agent 02 / WIRE (not owned by Agent 03).


## Non-negotiables (short)

Desk > crawler · ~9 spice cards with rotating ids · circular truth over invention · `useT()` everywhere · Naughty kept · honest push limits · Bangla via ChromeToggles · discovery crawler ~45 min / live UI.

---

## Upgrade checklist

1. Read this file + latest Changelog.
2. On swarm: radio → crew claim → product.
3. NEWS → new spice ids + alerts-feed.
4. Append Changelog here after every upgrade.

---

## Changelog

### 2026-11-23 — App board refresh
- Circulars stamped to compiled schedule graphic (Reading Zone).
- **Live now:** DU → 25 Nov · RU → 30 Nov · JU open · KUET → 10 Dec.
- **Wed 25 Nov:** JnU + Agri open.
- **December:** SUST 1–25 · BUTEX 1 Dec–10 Jan · BUP 1 Dec–5 Jan · CoU 10–31 Dec · CU 10 Dec–10 Jan.
- **MIST:** 5–21 Jan apps. Newswire **n1123**.



### 2026-11-20 — Newswire full replace (UI + cards)
- Killed **LIVE · WEEKEND FORM BOARD** / **DU IS TAKING FORMS · YOU CAN BREATHE** superhead.
- New **Season board** lead: ink header, four status pins (DU / BUET / RU / JU), calm copy.
- Section labels: **What moved** · **20 NOV CALENDAR LOCK** (no NUKE/FALLOUT).
- Full **n1120b** nine-card desk replace.



### 2026-11-20 — Calendar lock (GO UPDATE)
- **BUET:** exam **1 Feb 2027** (was 16 Jan); apps through **7 Jan 2027**.
- **RU:** units cleaned to **B 12 Feb · C 13 Feb · A 20 Feb** (polluted Jan grid removed).
- **CU:** apps **15 Nov–10 Dec**; exams **29 Jan–8 Feb** (Dec grid withdrawn).
- **JU:** apps **22 Nov–15 Dec**; tests tentative **10–21 Jan**.
- **KU:** tests **4–5 Feb 2027** (was 17–18 Dec).
- **SUST:** **17–18 Jan**; **Agri:** apps **25 Nov–15 Dec**, test **2 Jan**.
- Newswire cycle **n1120**. Calendar is derived from circulars — refresh after deploy.



### 2026-11-16 — Ticket faces (prototype port)
- Rich `.tk` face: chip, status, meta, barcode, fee, punch holes, soft art wash.
- Hover lift + dialog **flip** (front / why-this-ticket).
- **Unchanged:** shelf toggle, confirm-delete, app shell language.


### 2026-11-16 — GO UPDATE
- Newswire cycle **n1116**: DU ~9d · RU open · JnU open · KUET open · BUET Friday.
- `c-ru` examDate corrected to **2027-02-12** (was wrongly 2026-12-05).
- Soft tone held.


### 2026-11-15 — Ticket vault
- Route `/tickets` (nav: Tickets). Catalog `src/data/tickets.ts` (16 kinds).
- Store `a26-tickets-v2` local only; password only if user checks keep-on-device.
- Face template: white card, black border, notch, diagonal stripe, hard-shadow abbr + `//fee` — **no scene art**.
- Shelf behind ADD TICKET toggle; delete only inside dialog with confirm.
- Documented in `ARCHITECTURE.md` for all agents.
 (append only)

### 2026-11-11 ~16:38 +06 — Agent 05 (Creative) — in-app PDF reader + marks UI

**Shipped:**
- Filled A01 shell `src/routes/circulars/$id/pdf.tsx` with real reader UI
- `src/components/pdf-viewer.tsx` — lazy pdf.js CDN ESM, canvas, pinch/double-tap, page memory, progress, object/iframe fallback
- Circular paper hero + READ CIRCULAR; Fact row in-app + official source
- `uni-mark.tsx` on cards + profiles; NO PDF PUBLISHED honesty
- Replaced external blank PDF opens on uni profile/card
- routeTree registers `/circulars/$id/pdf`

**Not edited:** types.ts, data files, sw.js
**Uses:** circularDocState / circularPdfHref / circularThumbPath / universityMark

**Code-verified only.** Not tested on real 360px phone / iOS Safari. Screenshots not captured (no local browser run). public/circulars has c-kuet.pdf + thumbs from A03/A04 — reader should hit mirror when doc.mirrorPath set.

**Needs A06:** phone walkthrough screenshots/ before/after.



### 2026-11-11 ~16:35 +06 — Agent 01 (Chief Engineer) — document contract

**Mission:** Circular in hand (Commander PDF/marks orders).

**Shipped:**
- `src/data/types.ts`: `CircularDoc`, `UniversityMark`; optional `Circular.doc`, `University.mark`; kept `pdfUrl`; budgets constants.
- `src/lib/catalog.ts`: `circularDocState`, `circularPdfHref`, `circularThumbPath`, `universityMark`; blank* seed null doc/mark.
- `package.json`: `pdfjs-dist@^4.10.38` (lazy reader only — Agent 05 mounts); test suite includes `doc-invariants.test.ts`.
- `src/routes/circulars/$id/pdf.tsx`: empty reader shell (state label + official/mirror link). Agent 05 fills viewer.
- `src/lib/doc-invariants.test.ts`: soft checks (shape, path pattern, optional file bytes/sha256/budget when files exist).
- `ARCHITECTURE.md`: contract, helpers, budgets, reader decision, asset dirs.

**Reader decision:** pdf.js via `pdfjs-dist`, dynamic import only inside the `/circulars/$id/pdf` route. Rationale: iOS Safari `<iframe>`/`<object>` PDF shows page 1 only. Bundle: pdfjs must stay out of initial chunk (lazy route + dynamic import).

**Not done / not owned:**
- Mirroring PDFs into `public/circulars/` (Agent 04).
- Filling `doc` / `mark` on seed data (Agent 03).
- UI reader / CTAs / offline SW cache expansion (Agents 05 / 04).
- Hardening invariants once assets exist (Agent 06).

**Tested:** Type shapes compile in isolation; route file is valid TSX; helpers pure. Full `npm run typecheck` / `npm test` / build sizes not run in this environment (no node_modules install here). Next agent or CI should confirm pdfjs is code-split.

**Files:** types.ts, catalog.ts, package.json, routes/circulars/$id/pdf.tsx, lib/doc-invariants.test.ts, ARCHITECTURE.md, DESK_RADIO.md.

### 2026-11-11 ~16:10 +06 — Agent 05 (Platform / Frontend) — representation audit

**Live:** `/`, `/newswire`, `/calendar` HTTP 200. Identity (desk/brutalist) intact.

**Synced with Agents 02–03 data:** `n1111-du-open` spice + circulars OPEN already on main (Agent 02 day cycle). Super-head selector already prefers `n1111-` / `du-open`.

**Frontend fix this pass:**
- `WireStrip` no longer emits duplicate `id="wire"` (homepage owns the jump anchor).

**Feature map check (code present, not full browser QA):**
- Newswire + UgcNukeSuperHead + 9 spice cards ✓
- NoticeBell + alerts-feed cycle `n1111-day-news` ✓
- Circular PDF row (Open PDF | NOT ON FILE) ✓
- University cards + street voice ✓
- Calendar route ✓
- Watch board on homepage ✓
- Shell mobile menu + dock ✓
- `useT` / Bangla boot ✓
- Naughty boot class ✓

**Open for Agent 06:** visual mobile, real notification permission, PDF open-in-viewer when `pdfUrl` non-null, Bangla full pass.

**Files:** `src/components/newswire.tsx`, this handoff, `DESK_CREW.md`.


### 2026-11-11 ~15:50 +06 — Agent 03 (Admissions Data & Circulars) — first audit

**Directory count verified:** 84 universities + 3 systems (**87** total).

**Circular coverage:** 14 circular records. ~73 directory rows have **no** circular — shown as not-on-file, not invented.

**Data changes:**
- **DU (`c-du`):** Applications **OPEN** (11 Nov); fee note aligned; `updatedOn` → 2026-11-11.
- **BUET (`c-buet`):** Upgraded to `notice` after **10 Nov official website notice** (16 Jan holds, rejects UGC). Apps 21 Nov; **applicationCloses null**. `updatedOn` → 2026-11-11.
- **KUET (`c-kuet`):** Official window 10 Nov 10:00 → 10 Dec 17:00; fee centres; `opensAt`/`closesAt`; `updatedOn` → 2026-11-11.
- **DGHS (`c-dghs`):** 18 Dec retained as `reported`; formal circular **still missing**; `updatedOn` → 2026-11-11.
- **Watch:** Rewritten for 11 Nov (DU open, BUET notice, medical circular gap).

**Sources:** DU portal; Channel I/TBS/Observer/Jago (DU); Prothom Alo/Jago (BUET notice); admission.kuet.ac.bd; Daily Campus/Star/Observer/bdnews24 (DGME).

**Outstanding:** No DGME PDF; BUET close/fee not announced; no supersession schema fields; `pdfUrl` mostly null; JU/GST members directory-only.

**Files:** `src/data/circulars.ts`, `src/data/watch.ts`, this handoff, `DESK_CREW.md`.


### 2026-11-10 ~22:15 +06 — GO UPDATE NEWS (night cycle n1022-*)
- Solo (not swarm). Replaced all 9 `SPICE_CARDS` with **`n1022-*`** ids for alert fan-out.
- Lead: DU hours-to-noon; UGC vs DU still split; **DGME confirmed 18 Dec** medical test (Daily Campus 10 Nov); KUET live; BUET wall; Star clash grid; retake math; coaching; tonight triggers.
- `public/alerts-feed.json` cycle `n1022-night-news`.
- Files: `src/data/desk-spice.ts`, `public/alerts-feed.json`, this handoff, `DESK_CREW.md` session note.
- Sources: DU portal, TBS, bdnews24, Observer, Daily Campus DGME, Daily Star clash map, KUET circular guides.

### 2026-11-10 ~20:30 +06 — IMTI KUET APPROVED desk blast
- User asked to notify users: IMTI KUET APPLICATION APPROVED.
- Spice id `imti-kuet-approved-2030` + alerts-feed lead (no central push server — local/SW only).

### 2026-11-10 afternoon — multi-agent swarm + anti-stampede + radio
- Parallel GO UPDATE tests; `DESK_RADIO.md` + anti-stampede rules; lanes A/B/C worked with git noise then process fix.
- CARD upgraded `university-card.tsx` (always-on street voice).
- SHELL chrome polish; PULSE discovery snappier.


### 2026-11-11 ~15:50 +06 — Agent 02 intelligence audit (no product rewrite)

**Role:** Director of Intelligence & Newswire (Agent 02). Reports to Commander / Imti.

**What is genuinely implemented**
- **Desk spice track:** `src/data/desk-spice.ts` — hand-authored ~9 heat-tagged cards; drives newswire hero strip + homepage desk strip; current cycle **`n1022-*`** (10 Nov night).
- **Wire crawler track:** `src/lib/wire/*` + `scripts/crawl-newswire.ts` + Actions `crawl-newswire.yml` (pins :12/:42). Live artifact `public/wire/live.json` (verified 11 Nov: status completed, **40 items**, 17 sources, 11 reached, 2 newItems).
- **Verification labels:** official | reported | community | unverified | corrected — UI filters on `/newswire`.
- **Source registry:** UGC, DU, BUET, DGHS, coaching web, newsrooms; Facebook rows intentionally `not_authorised` / manual_only (no Meta token).
- **Manual desk submissions:** localStorage `admission26.wire.desk.v1` on newswire page.
- **Notifications:** `desk-push.ts` triggers on new spice ids, circular PDFs, frantic day-of; `public/alerts-feed.json`; Settings SCREAM NOW.
- **Integrity stance in code:** wire note “News is not a circular”; coaching caveats on headlines.

**What is broken / stale**
- **`UgcNukeSuperHead` hardcodes** badge “10 NOV 2026”, title “APPS OPEN TOMORROW”, and looks up spice id **`spice-du-defy`** which **does not exist** in current `SPICE_CARDS` (falls back to `[0]`). On **11 Nov** the “tomorrow” copy is wrong — apps are already open. Coordinate with Agent 05 for presentation; Agent 02 owns the fact pattern.
- **Wire relevance gaps:** live feed includes hospital/fire “ভর্তি” false positives (e.g. burn-unit admissions). Heuristic classifier active; **aiClassified: 0** on last cycle.
- **Spice history:** rotating ids replace prior cycles; no durable in-app archive of old spice sets (only git history).
- **alerts-feed `news`:** thin vs full spice set; can lag spice cycle if not updated together.

**What is planned / partial**
- Gemini enrich path exists (`src/lib/wire/ai.ts`) but last cycle was heuristic-only.
- Supersession of announcements is not a first-class wire field (no explicit “this item replaces X”).
- Cross-link from wire item → Agent 03 circular record is not automated (dates in `detectedDates` optional).

**Do not recreate:** full wire engine, spice card system, desk-push, UGC nuke *layout* (fix data binding / date accuracy instead).

**Coordination**
- Agent 03: any wire/spice claim that changes deadlines must match `circulars.ts` / `watch.ts`.
- Agent 04: ingestion/crawl changes only with them.
- Agent 05: nuke superhead date/id binding is a presentation+data fix.
- Agent 06: verify after any integrity patch.

**Verification status:** audit only — read live.json, routes, desk-push, registry. No production data rewrite this pass.


### 2026-11-11 ~16:05 +06 — Agent 06 FINAL AUDIT (integration / QA)

**Scope:** Independent verification of Agents 01–05 claims vs `main` + production `https://kdeimtiadd26.vercel.app`. QA did **not** ship product fixes.

#### AUDIT 1 — CIRCULARS · **PARTIAL**
| Check | Result |
|-------|--------|
| Key 2026–27 records present (DU, BUET, KUET, DGHS, GST, …) | **PASS** — 14 seed circulars; DU/BUET/KUET/DGHS `updatedOn` 2026-11-11 |
| DU apps 11–25 Nov, unit tests Dec | **PASS** (matches portal + press) |
| BUET apps 21 Nov / test 16 Jan 2027 | **PASS** on stored notice |
| KUET window live | **PASS** on stored notice |
| Medical formal circular / PDF | **FAIL** — exam 18 Dec reported; formal circular still missing (`confidence: reported`) · **Agent 03** |
| PDFs in archive | **FAIL** — all inspected `pdfUrl` values **null** · **Agent 03** (+ portal links may exist on uni profiles) |
| Superseded marking | **FAIL** — no supersession usage in circular seed · **Agent 03** |
| Coverage vs full BD public map | **PARTIAL** — directory of unis larger than circular set; expected for thin notices |

#### AUDIT 2 — NEWSWIRE · **FAIL** (integrity)
| Check | Result |
|-------|--------|
| Wire crawler live | **PASS** — `public/wire/live.json` = prod `/wire/live.json`, completed 2026-11-11T07:07Z, 40 items |
| Dual track (spice + wire) | **PASS** (architecture) |
| Breaking DU copy on **production** | **FAIL** — UI still “APPS OPEN **TOMORROW**” / “10 NOV 2026”; spice `n1022-du-tminus` still “HOURS LEFT · NOON TOMORROW” on **11 Nov** when apps are open · **Agent 02 + Agent 05** |
| `UgcNukeSuperHead` binds `spice-du-defy` | **FAIL** — id missing; falls back to `[0]` · **Agent 05** (bind) / **02** (facts) |
| Source links on spice | **PASS** (present) |
| Wire noise (hospital/fire “ভর্তি”) | **FAIL** — still in live feed · **Agent 02/04** relevance |
| Duplicates | **PARTIAL** — EN/BN pairs for same story (acceptable if labeled) |
| Old-as-breaking | **FAIL** — nuke superhead · **02/05** |

#### AUDIT 3 — CALENDAR · **PARTIAL**
| Check | Result |
|-------|--------|
| Events derived from circular seed | **PASS** (architecture) |
| Unannounced filled as fact | **PASS** pattern — nulls/confidence notes used on soft dates |
| Postponements / UGC floor vs DU hold | **PARTIAL** — data holds DU schedule; UI narrative lags · **02/05** |
| Full interactive calendar on prod | **UNTESTED** deep UX (route HTTP 200 only) · **Agent 05** |

#### AUDIT 4 — UNIVERSITY DATABASE · **PARTIAL**
| Check | Result |
|-------|--------|
| Core unis + admission URLs (DU portal etc.) | **PASS** |
| Seat/eligibility on circulars vs profiles | **PARTIAL** — seats live mainly on circular records |
| Consistency circular `universityId` ↔ directory | **PASS** for seeded set |
| Full seat truth for every campus | **PARTIAL** — not all unis have own circular |

#### AUDIT 5 — PLATFORM · **PARTIAL**
| Check | Result |
|-------|--------|
| `/` `/newswire` `/calendar` `/universities` `/discovery` HTTP | **PASS** 200 |
| Bangla toggle present in chrome | **PASS** |
| Wire JSON on prod | **PASS** |
| Notifications / SCREAM NOW end-to-end | **UNTESTED** (requires permissioned browser) · **Agent 05/SIREN** |
| Mobile calendar UX | **UNTESTED** device pass · **Agent 05** |
| Crawler health (discovery + newswire Actions) | **PARTIAL** — artifacts fresh; newswire UI can show STALE relative to 55-min desk copy |

#### AUDIT 6 — DEPLOYMENT · **PASS** (pipeline)
| Stage | Result |
|-------|--------|
| `main` status | **PASS** — Vercel deployment success |
| Prod serves latest wire artifact | **PASS** — same `generatedAt` as GitHub `public/wire/live.json` |
| Prod serves fixed DU breaking narrative | **FAIL** — stale copy still live (code not corrected) |

#### P0 blockers (students can misread)
1. **Newswire breaking head + spice still say DU opens tomorrow** on 11 Nov · **Agents 02 + 05**
2. **No circular PDFs stored** (`pdfUrl` null) · **Agent 03**
3. **Medical formal circular still absent** · **Agent 03**

#### Sign-off
ADMISSION//26 is **deployed and largely wired**, but **not fully trustworthy on the flagship DU status narrative** until P0 copy is fixed and redeployed. QA does not clear “genuinely up to date” until P0 is verified on production.


### 2026-11-11 ~16:25 +06 — Agent 06 (QA) · MISSION BASELINE (before PDF/reader/SW work)

**Role:** Independent verification only. No product features shipped this pass.

**Mission measured against:** "Circular in hand, in two taps, inside the app, on a cheap phone, even offline."

#### Baseline table (code + prod 2026-11-11)

| Feature | Owner (when fixed) | Status | Evidence |
|---------|-------------------|--------|----------|
| Circular `doc` contract in types | A01 | **FAIL** | `src/data/types.ts` has `pdfUrl` only; no `doc` object |
| University `mark` contract | A01 | **FAIL** | no `mark` on University interface |
| PDF links per circular | A03 | **PARTIAL** | **1/14** have non-null `pdfUrl` (`c-kuet` only). Others default `null` via `C()` |
| In-app PDF reader | A05 | **FAIL** | no pdf.js / reader route; circular page uses `ExternalLink` |
| PDF open leaves app | A05 | **FAIL** | `ExternalLink` → `target="_blank"` in `marks.tsx` |
| Mirrored PDFs under `/circulars/` | A03/A04 | **FAIL** | no `public/circulars/` directory on main |
| Thumbs `.webp` | A03/A04 | **FAIL** | none |
| University marks `/public/marks/` | A03/A04 | **FAIL** | directory absent; no logos in product |
| SW precache | A04 | **FAIL** vs mission | `public/sw.js` caches **only** `"/"` and `"/alerts-feed.json"` (`a26-desk-v1`); no circular assets |
| Offline reopen of circular PDF | A04/A05 | **FAIL** | nothing to cache; no reader |
| "NO PDF PUBLISHED" explicit UX | A05 | **PARTIAL** | shows `NOT ON FILE` when `pdfUrl` null — not mission copy, but honest |
| Hotlinked PDF (KUET) | A03 | **PARTIAL** | remote `admission.kuet.ac.bd/...pdf`; not same-origin mirror; fetch from QA env SSL fail (status 000) — treat official host link as **UNTESTED** reachability from this runner |
| Initial bundle includes reader | A05 | **PASS** (vacuously) | no reader JS present to leak into initial bundle |
| Mobile 360×800 / 390×844 circular flow | A05 | **UNTESTED** this pass | will retest after reader lands |
| Notifications → circular | A02/A05 | **UNTESTED** | requires permissioned device |
| `npm run typecheck` / `test` / `lint` | A01 | **UNTESTED** this pass | runner not full CI |

#### What is true today (not claims)
- Product can list circulars and show portal links.
- Student with KUET is **thrown to a new browser tab** for the only PDF we store a URL for.
- Student with DU/BUET/medical **cannot open any PDF inside or outside** from our data (null).
- Offline: SW does not help circulars.
- Zero university identity imagery from our origin.

#### P0 gates for later re-verify (do not mark Mission PASS until)
1. A01: `doc` + `mark` on types; `pdfUrl` back-compat.
2. A03: real official PDFs where they exist; `doc: null` + honest UI where they don't; mirrors with sha256.
3. A04: `public/circulars/*`, SW cache strategy for mirrors, size budgets.
4. A05: in-app reader ≤2 taps, no `_blank` for mirrors; NO PDF PUBLISHED state.
5. A06: re-run this table on production after deploy.

**QA clearance for Mission: withheld.**

### (Next agent: append here)

### 2026-11-11 ~15:50 +06 — Agent 05 (Creative / Frontend) first mission audit
**Role:** Creative Director & Frontend Lead under Project Commander. Human: Imti.

**Verified live** (`kdeimtiadd26.vercel.app`):
- Shell identity intact: rail nav Desk/Tools, yellow active, paper/ink/accent, neo-brutalist edges.
- Newswire spice cycle on file is **n1022-*** (night of 10 Nov). Hero still reads “apps open **tomorrow**” — on **11 Nov** that copy is stale (Agent 02 should refresh cycle / tense).
- Notices badge can show **200** unread from monitor changelog flood; UX: badge now caps **99+**, panel shows unread count + “showing 12/N”.
- Calendar uses `useT()` (historical `t is not defined` fixed earlier — still present).
- Uni cards: `pdfUrl` / `admissionUrl` CTAs when data exists; people’s-thought line guarded for mobile.
- Circular detail: Open PDF / portal facts.
- Intro sequence: sessionStorage once-per-tab; intentional Imti file-note (not a circular).
- Mobile: bottom dock + More drawer; safe-area padding present.

**Shipped this pass:** `src/components/notifications.tsx` only (badge + panel hierarchy).

**Not touched:** desk-spice, circulars data, styles/theme tokens, backend.

**Handoffs:**
- Agent 02: refresh newswire/home banner tense for DU **open now** (11 Nov).
- Agent 03: confirm PDF links remain on KUET/CUET/etc. cards.
- Agent 06: regression on NoticeBell MARK READ + badge after large changelog.


---

## QA baseline — Agent 06 (2026-11-11 ~15:50 +06)

Independent verification. Labels: **PASS** | **FAIL** | **PARTIAL** | **UNTESTED** | **BLOCKED**.

### Production / deploy
| Check | Result | Evidence |
|-------|--------|----------|
| Live site responds | **PASS** | https://kdeimtiadd26.vercel.app returns 200 |
| Core routes 200 | **PASS** | `/` `/newswire` `/settings` `/calendar` `/discovery` `/monitor` `/universities` `/circulars` `/desk` `/radar` `/shortlist` `/tracker` |
| `/directory` | **FAIL** | 404 (likely renamed to `/universities` — nav must not promise it) |
| Vercel + Actions | **PASS** | Actions green today: Discovery, Newswire, Monitor workflows completed success 11 Nov morning |
| Service worker | **PARTIAL** | `/sw.js` 200; `/service-worker.js` 404 |
| PWA manifest | **PASS** | `/manifest.webmanifest` valid name/icons |

### Newswire & breaking
| Check | Result | Evidence |
|-------|--------|----------|
| `/newswire` renders | **PASS** | 200; spice cards + super-head content in HTML |
| 9 spice cards present | **PASS** | `desk-spice.ts` has 9 `n1022-*` cards; live page shows NUKE/WAR/HOT cards |
| Time-sensitive copy current | **FAIL** | On **11 Nov afternoon**, watch + spice still say DU apps open “TOMORROW” / “hours left / noon tomorrow”. DU window opened 11 Nov 12:00. Live desk is a day behind its own calendar. |
| Alerts feed | **PARTIAL** | `/alerts-feed.json` 200, 3 news items, `updated: 2026-11-10T22:15:00+06:00` — not refreshed for opening day |
| Super-head vs spice alignment | **PARTIAL** | Page shows both “calendar died / UGC” framing and DU-defy lead; not wrong, but mixed eras of messaging |

### Circulars / PDFs / university records
| Check | Result | Evidence |
|-------|--------|----------|
| Circular detail routes | **PASS** | `/circulars/c-du` … `/circulars/c-ru` 200 |
| Circular count | **PASS** | 14 circulars in `circulars.ts` (DU, BUET, KUET, CUET, RUET, MIST, JnU, RU, CU, KU, CoU, GST, AGRI, DGHS) |
| PDF viewing | **FAIL** | `pdfUrl` field exists; values effectively null / unused. **No PDF links stored.** Users cannot open official PDFs from the archive. |
| Source citations | **PARTIAL** | Sources as `SourceRef` objects (STAR_DU, DU_PORTAL, etc.); portal links work (DU portal 200). Not the same as storing the circular PDF. |
| Confidence tags | **PASS** | Mix of notice / reported / preliminary present |
| DU record content | **PASS** | Reflects UGC defy + 11–25 Nov apps + Dec tests (data quality OK; **presentation tense is stale**) |
| Medical (DGHS) | **PARTIAL** | 18 Dec locked in data; formal circular still “expected” — matches public reporting as of 10 Nov; needs re-check if DGME published since |

### Watch board
| Check | Result | Evidence |
|-------|--------|----------|
| Watch data exists | **PASS** | 3 items: du-defies-ugc, ugc-floor-vs-du, medical-18-dec-orphan |
| Watch tense | **FAIL** | Lead title still “applications open TOMORROW (11 Nov)” on 11 Nov after noon |

### Calendar
| Check | Result | Evidence |
|-------|--------|----------|
| `/calendar` loads | **PASS** | 200, large payload |
| ICS / personal events | **UNTESTED** | Code paths in `calendar.ts` / settings export; no browser exercise this audit |

### Discovery / crawler
| Check | Result | Evidence |
|-------|--------|----------|
| Actions run | **PASS** | University Discovery Crawler + Newswire workflows success multiple times 11 Nov |
| Discovery UI shows log | **FAIL / PARTIAL** | Live `/discovery` HTML shows “WAITING FOR THE PUBLISHED LOG” / loading copy — published cycle not visible to user despite green Actions |
| Monitor verification report | **FAIL** | `/monitor` shows “No published report”, universities “NOT CHECKED”, 0 reached — Actions “success” does not equal user-visible verification |

### Notifications
| Check | Result | Evidence |
|-------|--------|----------|
| Code + settings UI | **PASS** | `desk-push.ts`, NoticeBell, settings enable/disable/screamNow present |
| alerts-feed consumed | **PARTIAL** | Feed exists and is current to 10 Nov night |
| Real OS push delivery | **UNTESTED** | Cannot confirm permission → push → device without browser client session |

### Mobile / shell / i18n / experimental
| Check | Result | Evidence |
|-------|--------|----------|
| Shell + nav | **PASS** | `shell.tsx` NAV + mobile DOCK; Bangla toggle; NoticeBell; NaughtyBadge |
| i18n keys | **PARTIAL** | Extensive `i18n.tsx` dictionary; completeness of BN coverage not fully audited |
| Naughty mode | **UNTESTED** | Code in theme/settings; no runtime toggle verification this pass |
| Mobile layout visual QA | **UNTESTED** | No device lab this pass — mark for Agent 05 + QA follow-up |

### Data integrity risks (regression)
1. **Opening-day tense** — any “tomorrow / hours left” copy must be date-aware or daily-refreshed (Agent 03 + 02).
2. **Published report pipeline** — crawler success ≠ desk visibility (Agent 04).
3. **PDF gap** — archive claims circular coverage without file-level artifacts (Agent 03).
4. **Stale alerts-feed** after NEWS cycles if feed not rewritten same commit as spice.

### Outstanding issues (priority)
| # | Issue | Owner hint | Severity |
|---|--------|------------|----------|
| 1 | DU / watch / spice still say “tomorrow” on open day | 03 Admissions + 02 Intel + 05 Creative | **P0** |
| 2 | Monitor + Discovery show no published report | 04 Infrastructure | **P0** |
| 3 | No circular PDFs in data | 03 Admissions | **P1** |
| 4 | alerts-feed not refreshed 11 Nov | 02 / WIRE lane | **P1** |
| 5 | `/directory` 404 if linked anywhere | 01 / 05 | **P2** |
| 6 | OS notification end-to-end | 06 QA + 04 | **P2** |

### Test coverage this pass
- HTTP smoke: routes, alerts-feed, manifest, sw, DU portal
- Static data: circulars, spice, watch, universities tree
- Actions API: recent workflow conclusions
- **Not covered:** real browser push, visual mobile, Bangla full pass, PDF open-in-viewer, auth gates

*Agent 06 will not mark a feature PASS because code exists. Re-test after P0 fixes.*

### 2026-11-11 ~15:55 +06 — Agent 04 (Infrastructure) — crawler audit + reliability

**Verified live state (not historical assumptions):**
- Discovery `state.json`: last **completed** `2026-11-11T07:03:37Z` (~13:03 +06), `intervalMinutes: 45`, cursor present.
- Last cycle counts: **84 universities + 3 systems**, **233 sources**, checked 226, reached 198, failed 28, skipped 7, newDocuments 1.
- Reachability mix: no_change 182, unreachable 10, success 15, retry_scheduled 14, no_official_url 7, new_document 1, source_broken 4.
- Some `lastCheckedAt` ages run to **days** — intentional `revisitMs` backoff for cold/unchanged sources (not silent drop of the registry).
- Ops git publishes are real (`chore(ops)` commits). Gap ~02:20→06:00Z today shows GH schedule drift, not fake timestamps.
- Newswire: 17 sources, last completed `07:07Z`, 40 items, 2 new; 4 notAuthorised; Gemini optional (`aiClassified: 0` that run).

**Architecture (honest):**
- HostGate **900ms** per host; concurrency **4**; timeout **10s**; maxFetches **500**.
- Checkpoint via `onProgress` (registry, discoveries, seen, cursor) while `status=running`.
- Crash path marks **failed**, does not publish success. SIGKILL/job timeout could leave `running` until next heal.
- Workflows previously always passed **`--force`**, bypassing the 45/55-minute cycle gate every cron tick (per-source revisit still applied).

**Shipped this pass:**
- `healStuckRunningState()` in `src/lib/crawl/gate.ts` — stuck `running` >30m → `failed` with explicit note (not a success).
- Wired into `scripts/crawl-admissions.ts` and `scripts/crawl-newswire.ts`.
- Schedules no longer always `--force`; `workflow_dispatch` can still force.
- Tests for healer added; pre-existing 403 test expects `unreachable` but code returns `retry_scheduled` (open for Agent 06).

**Open issues (not fixed this pass):**
- GH Actions best-effort cron → multi-hour quiet periods still possible.
- Campus **403/WAF** from GitHub runners remains a coverage ceiling.
- Pre-existing test mismatch: 403 → `retry_scheduled` vs expected `unreachable`.

### 2026-11-11 ~16:00 +06 — Agent 03 (Chief Calendar) Nov–Jan audit
**Calendar source of truth:** `archiveEvents(circulars)` via `eventsFor` in `src/lib/status.ts` — every OPEN/CLOSE/TEST on `/calendar` is derived from `src/data/circulars.ts`. No invented dates.

**Verified operational grid (11 Nov desk):**
| Institution | Apps | Tests | vs UGC 9 Nov floor | Calendar status |
|-------------|------|-------|--------------------|----------------|
| DU | 11–25 Nov (OPEN) | 5–26 Dec units | **Held** local notice | On calendar |
| BUET | 21 Nov; close NOT ANNOUNCED | 16 Jan 2027 | **Held** notice 10 Nov | On calendar |
| KUET | 10 Nov–10 Dec LIVE | 8 Jan 2027 | Own engineering track | On calendar |
| Medical (DGME) | mid-Nov expected | 18 Dec | Not UGC | Exam on calendar; apps expected |
| JnU | 15 Nov–10 Dec | from 1 Jan | UGC asked reconsider; no slip | Local line kept |
| RU | 12–27 Nov prelim | 8/9/16 Jan | UGC pressure; prelim | Local line kept |
| CU | 15 Nov–10 Dec | 29 Jan–8 Feb probable | Partial overlap UGC | Probable line kept |
| GST | NOT ANNOUNCED | 19/20/27 Mar reported | Long fuse | Tests only |
| Agri cluster | NOT ANNOUNCED | 2 Jan reported | — | Test only |

**Shipped:** confidenceNotes/summaries for JnU/RU/CU (UGC vs local honesty); watch item `cal-officer-11nov`.
**Not done:** inventing January apps for campuses that have not published a slip; admit-card windows still NOT ANNOUNCED unless circular says so.
**Handoff:** Agent 02 should stop “DU tomorrow” copy; Agent 06 verify `/calendar` month views for Nov–Jan chips.

### Changelog — 2026-11-11 ~16:05 +06 · Agent 02 (News Intelligence)
- Replaced spice cycle **n1022-*** → **n1111-*** (9 cards): DU OPEN now, BUET 10 Nov notice, UGC floor still live, DGME 18 Dec circular missing, KUET live, JU hold, AAUB complied, retake split, desk checklist.
- `public/alerts-feed.json` cycle **n1111-day-news** (was stale 10 Nov 22:15).
- Super-head + newswire lede tense fixed (removed TOMORROW / calendar-died-only framing).
- Watch was already current (du-apps-open-11nov) — left intact.
- Verified against: DU portal, TBS, Observer, Prothom Alo, Jago News, Daily Campus, bdnews24, Digi Bangla (AAUB).
### 2026-11-11 ~16:05 +06 — Agent 04 (University DB) — directory + circular accuracy pass

**Scope:** Structured university records + circular fields that drive cards (not spice/news).

**Verified & updated:**
- **DU:** directoryNote → apps **OPEN** 11–25 Nov; portal; ~6,125 seats; five units; not GST. Fee note: pay portal amount (secondary guides disagree ৳1,050 vs ৳1,200).
- **BUET:** 1,309 seats; apps **21 Nov**, close **not announced**; test 16 Jan 2027; GPA wall; rejected UGC floor (10 Nov notice).
- **KUET:** apps **OPEN** 10 Nov–10 Dec; 1,105 seats; feeNote centre ৳1,500/1,800; centres KUET/DU/RUET.
- **CUET / RUET:** directory notes mark test dates as provisional; no invented app windows.
- **JU:** dropped third-party juadmission.tech as admissionUrl → juniv.edu; circular still thin.
- **JnU:** note aligns with 15 Nov–10 Dec / ~2,957 seats from stored circular.

**Not fabricated:** medical formal circular still missing; CUET/RUET app windows; BUET close date; exact DU fee if portal differs from guides.

**Files:** `src/data/universities.ts`, `src/data/circulars.ts`, `src/data/types.ts` (ARCHIVE_STAMP 2026-11-11).

### 2026-11-11 ~16:10 +06 — Agent 01 / RADAR (Admissions Intelligence) — KUET official PDF attached

**Mission:** Comprehensive circular audit + make actual documents accessible.

**What changed:**
- **KUET (`c-kuet`)**: Located and attached the **official PDF**  
  `https://admission.kuet.ac.bd/uploads/notices/1.UG-Admission-2026-Circular.pdf`  
  (live “Download circular” on admission.kuet.ac.bd).  
  - `pdfUrl` set (was null).  
  - Added `KUET_OFFICIAL` + `KUET_PORTAL` SourceRefs.  
  - Eligibility hardened: HSC Science, SSC ≥4.00, PCME combined ≥16.00 (relaxed).  
  - Fee note + centres (Khulna / DU / RUET) + 1,105 seats confirmed from portal.  
  - Summary + confidenceNote + notes updated to point students at the real PDF.

**Verified still true (no invention):**
- DU apps OPEN (portal live 11 Nov).  
- BUET apps from 21 Nov, test 16 Jan 2027; close still unannounced.  
- Medical / DGME formal circular **still missing** (exam 18 Dec reported only).  
- CUET / RUET / others remain thin or provisional.

**Restored:** Accidental PLACEHOLDER overwrite of `circulars.ts` was immediately reverted with full seed + the KUET PDF patch.

**Files:** `src/data/circulars.ts` only.  
**Coordinate:** Agent 03 calendar already derives from this; Agent 06 can verify CIRCULAR ✓ badge + PDF open on `/circulars/c-kuet`.

### 2026-11-11 ~16:35 +06 — Agent 02 (Intelligence) · circular-in-hand
**Files:** `src/data/desk-spice.ts`, `public/alerts-feed.json`, `src/components/newswire.tsx`, `src/data/watch.ts`
**Shipped:**
- `SpiceCard.circularId: string | null` on all nine `n1111-*` cards.
- Mapped: DU→`c-du`, BUET→`c-buet`, KUET→`c-kuet`, DGHS→`c-dghs`. UGC/JU lean/AAUB/retake/desk → null (no invent).
- WireStrip + super-head: **OPEN CIRCULAR IN APP** / **CIRCULAR · ID** when `circularId` set (in-app route, not `target=_blank` PDF).
- `alerts-feed.json` cycle `n1111-a02-circular-links`: news/registration/circular urls → `/circulars/<id>` for DU/BUET/KUET/DGHS.
- UGC wording: **recommendation / VC outcome**, not “UGC postponed every exam.”
**Verified against:** DU portal + prior desk circular rows; BUET Prothom Alo 10–11 Nov; KUET portal PDF URL on `c-kuet`; DGME reported 18 Dec without formal PDF.
**Not done / blocked:** in-app PDF reader UI (A05); SW cache expansion + mirror paths (A04); `doc` field on Circular (A01); attaching more official PDFs (A03). Notification click already passes `data.url` — relative `/circulars/...` should resolve from origin; absolute URL hardening is A04 if phones mis-open.
**Failed:** none in this lane.
### 2026-11-11 ~16:30 +06 — Agent 04 (Infrastructure) — PDF mirror + SW v2 + headers

**Lane:** E + infra scripts (claimed on DESK_CREW / radio as A04)

**Shipped files**
- `scripts/mirror-circular-pdf.ts` — download / local file, `%PDF-` check, ≤5 MB, sha256, pdfinfo pages, pdftoppm + sharp/ImageMagick WebP ≤60 KB, prints `doc` JSON. Error classes: `not-pdf` | `too-large` | `http-error` | `timeout` | `missing-args` | `tool-error`.
- `scripts/optimize-mark.mjs` — logo → `public/marks/<id>.webp` ≤30 KB when possible.
- `package.json` scripts: `mirror:pdf`, `optimize:mark`
- `public/sw.js` v2 — shell cache `a26-shell-v2`, circular SWR `a26-circulars-v2`, deletes legacy `a26-desk-v1`, offline nav fallback, SHOW_ALERT / notificationclick / periodicsync / push unchanged.
- `vercel.json` — PDF `Content-Type: application/pdf` + `Content-Disposition: inline` + SWR cache; webp/marks long cache; `sw.js` must-revalidate.
- `public/circulars/.gitkeep`, `public/marks/.gitkeep`

**Commands**
```bash
npm run mirror:pdf -- c-kuet "https://admission.kuet.ac.bd/uploads/notices/1.UG-Admission-2026-Circular.pdf"
npm run mirror:pdf -- --file c-test ./local.pdf
node scripts/optimize-mark.mjs du ./official-logo.png
```

**Tested (this environment)**
- `--file` on mozilla sample PDF (1 016 315 B, 14 pages): mirror + webp **44 054 B** ≤ 60 KB, sha256 produced. OK.
- HTTP mirror of W3C dummy.pdf: OK (13 264 B, 1 page, thumb 1 236 B).
- `not-pdf` class: OK on non-PDF body.
- **KUET official URL:** host unreachable from this runner (HTTP 000 / TLS fail) — Agent 03 must run `mirror:pdf` where `admission.kuet.ac.bd` resolves.
- Offline SW: logic reviewed; full browser offline re-open not run here (no headed browser in this pass). Agent 06 should verify on preview.
- Headers: declared in vercel.json; live header check needs deploy/preview.

**Perf snapshot (source, not production bundle — `npm install` hit 502 on registry)**
- `src/` ~1.2 MB source tree
- `src/styles.css` 25 380 B
- `.grok/fonts` ~528 KB (5 TTF: BarlowCondensed 3× + IBMPlexMono 2×) — largest static cost; subsetting/preload only after measured LCP
- `public/og.jpg` 92 KB; icons 52 KB total
- Initial JS/CSS gzip from production build: **not measured** (install failed). Flag for Agent 06 / next infra pass after successful `vite build`.

**Not done / left**
- No real KUET PDF committed (truth rule — only mirror when download succeeds).
- Did not edit `types.ts` / `circulars.ts` / UI / crawlers.
- Agent 03 pastes `doc` blocks after running mirror on reachable hosts.


### Agent 03 — Admissions (circular PDF + marks) — 2026-11-11 ~16:35 +06

**Lane:** `src/data/circulars.ts`, `public/circulars/*`, `public/marks/*` (universities.ts mark field blocked on A01 types).

#### PDF acquisition
| Circular | Official PDF? | Mirror | Notes |
|----------|---------------|--------|-------|
| **c-kuet** | YES | `/circulars/c-kuet.pdf` | Source `https://admission.kuet.ac.bd/uploads/notices/1.UG-Admission-2026-Circular.pdf`. Verified `%PDF-1.7`, 494729 bytes (≤5MB), ~2 pages, sha256 `6d86886d9fb2813ad20d796e26913146cf7a26a2a53fc6f27dd5da3c9291ac3f`, fetchedAt 2026-11-11, officialHost true. Host needed TLS `-k` (issuer chain incomplete in agent CA store). |
| **c-du** | NO PDF found | — | Portal-driven (admission.eis.du.ac.bd). du.ac.bd lists undergrad notice title 11 Nov but no downloadable undergrad circular PDF located on du.ac.bd / ssl.du.ac.bd this pass. **doc = null** (portal-only). |
| **c-buet** | NO PDF found | — | News cites 10 Nov website notice (test 16 Jan). No `.pdf` admission circular on buet.ac.bd homepage this pass. **doc = null**. |
| **c-dghs** | NO formal circular | — | DGME still “circular within days” as of 10–11 Nov press. No 2026–27 MBBS/BDS admission PDF on dgme.gov.bd notices list. **doc = null**. |
| **c-cuet, c-ruet, c-mist, c-jnu, c-ru, c-cu, c-ku, c-cou, c-gst, c-agri** | NO PDF found this pass | — | Homepages checked; no 2026–27 undergrad circular PDF linked. **doc = null** until official PDF appears on uni/ministry domain. |

**Truth rule applied:** Did not substitute news HTML for PDFs. Did not hotlink.

#### Identity marks
| Uni | Asset | Source |
|-----|-------|--------|
| **du** | `/marks/du.webp` (8370 B) | `https://www.du.ac.bd/assets/img/dulogo.png` (official) |
| **kuet** | `/marks/kuet.webp` (8680 B) | `https://www.kuet.ac.bd/logo/kuet-logo.png` (official) |
| **buet** | monogram fallback | Official logo URL on buet.ac.bd returned HTML 404 / not a bitmap this pass |
| **others** | monogram fallback | Not fetched this pass |

`University.mark` field **not written** — `types.ts` has no `mark` yet (radioed A01). Files exist for A05 to wire once types land.

#### Blocked / left
1. A01 must land `Circular.doc` + `University.mark` in types.ts before typed `doc: {...}` fills.
2. Agent 04 mirror script + thumb generation (page-1 webp) not used yet — hand-mirrored KUET only.
3. Re-hunt DU/BUET/DGME when they publish real PDFs.
4. Did not edit UI, spice, types, crawlers.

#### Tested
- KUET file magic `%PDF`, size, sha256 computed locally before push.
- Live path will be `https://kdeimtiadd26.vercel.app/circulars/c-kuet.pdf` after Vercel deploy.
- Marks byte sizes under 30 KB budget.

### 2026-11-11 ~16:55 +06 — UniMark crash fix
User reported `/universities` error boundary: **UniMark is not defined**.
Cause: mid-deploy / stale client chunk where `university-card` referenced `UniMark` before the `uni-mark` module resolved for that session.
Fix: defensive `UniMark` (null uni guard), SW cache **a26-desk-v2** to force clients off stale shell. Live re-checked OK after deploy; user should hard-refresh if still black-screened.

### 2026-11-11 ~17:25 +06 — Fix circularDocState is not defined
**Cause:** `university-card` and `universities/$id` called `circularDocState` while that helper lived only at the bottom of heavy `catalog.ts`. Module graph / missing import on `$id` → runtime `ReferenceError: circularDocState is not defined` on All Universities.
**Fix:** pure `src/lib/doc-state.ts` (no React/store). All UI imports from there. `catalog.ts` re-exports for back-compat. Missing import on `universities/$id.tsx` added. SW shell → v3.

### 2026-11-12 — Philosopher mode (theme skin only)
- **Key:** `localStorage a26-philosopher` (`1`/`on`/`true`)
- **Class:** `html.philosopher` (boot via `THEME_BOOT`; stacks with `.dark`)
- **API:** `resolvePhilosopher`, `applyPhilosopher`, `PhilosopherBadge` in `theme.tsx`
- **Priority:** both modes may be stored; **philosopher CSS wins** over naughty (tokens after naughty; naughty animations disabled when both on)
- **Settings:** desk-experiment panel, after Naughty — “Philosopher / Quiet desk. Long thoughts. Less noise.”
- **Files:** `theme.tsx`, `styles.css`, `settings.tsx`, `shell.tsx` (badge only)
- **Not touched:** circulars, spice, watch, calendar data, types, SW

### 2026-11-12 ~06:25 — Settings crash fix (React #31)
Cause: EVIDENCE_COPY had a full C({c-sust}) object. Settings rendered it as a child.
Fix: c-sust in seedCirculars; EVIDENCE_COPY strings only; settings filters strings.


### GO UPDATE — 2026-11-23 ~20:45 +06 (A03)

**Sources:** Prothom Alo (DU extend; BUET seats); bdnews24 (Appellate Division stay; BUET Dec 1); Daily Campus / Dainik Shiksha (BUET circular).

| Item | Change |
|------|--------|
| **c-du** | `applicationCloses` **2026-11-25 → 2026-11-28**; summary + confidenceNote for 3-day extension; tests unchanged |
| **c-buet** | Already had formal circular (apps 1 Dec–7 Jan, test 1 Feb, 1309 seats) — verified against today's wires |
| **watch.ts** | Full rewrite for 23 Nov board |

**Not changed:** spice (Agent 02 lane); medical still no formal PDF on desk.


### GO UPDATE — 2026-11-29 ~09:50 +06

| Item | Change |
|------|--------|
| **c-du** | Applications **CLOSED** (ended 28 Nov). Summary flipped to test-phase; admit-card windows noted |
| **c-dghs** | **Formal circular live** — apps 25 Nov–3 Dec, fee ৳1000 by 4 Dec, test **18 Dec 10:00–11:15**, publication=`circular`, confidence=`notice` |
| **watch.ts** | Full 29 Nov board |

Sources: Daily Star (MBBS circular 25 Nov), Dhaka Tribune (26 Nov app dates), prior DU extension wires.

<!-- redeploy nudge 2026-11-29 -->

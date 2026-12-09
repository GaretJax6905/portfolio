# Portfolio record — Thomas Moylan

## Status

- Stage: Final Product (Dec 9, 2026). Every case study has its own page for the final submissions, with the real peer issue, the fix and the retry: [RPS Chaos](https://garetjax6905.github.io/portfolio/#/case/rps-chaos) (issue #11), [Group Customer Studio](https://garetjax6905.github.io/portfolio/#/case/group-studio) (Bench & Bolt, issue #3, now working) and [this portfolio](https://garetjax6905.github.io/portfolio/#/case/portfolio) (issue #3).
- Live: https://garetjax6905.github.io/portfolio/
- Stack: Vite + React + TypeScript, deployed to GitHub Pages. Built with a coding
  agent; I review and test what it produces.

## Direction

- Main: AI-augmented front-end/full-stack development.
- Also exploring: applied AI / forward-deployed work.

## Reader

Compared:

- **A.** A hiring manager at a small product team that hires AI-native developers from
  their GitHub and side projects.
- **B.** A large-company new-grad recruiter.

Chosen: **A**, because those are the roles I can realistically land this spring.

**Promise:** "For a small-team hiring manager, this portfolio makes it easy to see what
I built, how I used AI to build it, and how I checked it, then reach my GitHub and
résumé."

Assumption to check: these readers try a demo before reading a case study.

## Brand

- Voice: practical, curious, honest. Character: Builder.
- **A · Grid & evidence:** two-column layout with a sticky intro (reference:
  brittanychiang.com).
- **B · Build log:** each project shown like a commit and CI history (reference:
  the GitHub Actions run page).
- Both use the same intro, projects and "View résumé" action. Choose after a peer test.
- Honest persuasion: each case study shows the AI's draft, what I caught, and the test
  that proved the fix. No invented metrics or testimonials.

## Case studies (planned)

1. **RPS Chaos** — accounts, saved runs and tests; what the coding agent got wrong and
   how I caught it. Plan: [SPEC.md](https://github.com/GaretJax6905/rps-chaos/blob/final-project-plan/SPEC.md)
2. **Group project** — Bench & Bolt repair queue; my slice clearly labeled.
3. **Lab setup automation** — a setup script I wrote for work (license keys, serials and
   hostnames removed).

## Stories

| Story | Check |
|---|---|
| As a hiring manager, I want to try something I built. | RPS Chaos demo, repo and latest test run open from its card. |
| As a hiring manager, I want to see how I work with AI. | Each case study has an "AI draft → what I checked → fix" section linking the commit. |
| As a reviewer, I want to know my part of the group project. | Case study names my slice, my teammate's, AI help and one limit. |
| As a reviewer on a phone, I want my résumé fast. | Résumé, GitHub and LinkedIn within two clicks; works at 375px and by keyboard. |

## AI use

AI helped find and summarize job postings; I read each posting myself. The site will
be built with a coding agent, and I will check accessibility and links myself.

## 2 · First working slice

**New behavior:** one Vite + React + TypeScript site with both presentation options built from the
same content file ([`src/content.ts`](src/content.ts)):

- **A · Grid & evidence** (`#/`): sticky intro on the left, case-study cards on the right.
  Adapted from brittanychiang.com (sticky intro column beside scrolling work).
- **B · Build log** (`#/b`): each project reads like a CI run: problem → decide → my part → AI draft →
  review → checks → limits. Adapted from the GitHub Actions run page (numbered job steps).
- **Résumé draft** (`#/resume`), printable to PDF.
- **Case studies:** RPS Chaos (working), Bench & Bolt group project (in progress, labelled), lab setup
  script (work; code not public). Plus links to MoodWave, Plaque Attack, Neon Swarm and the IS218 calculator.
- **Contact** section and an "About this draft" note in both layouts (promise, voice, both references,
  strengths/risks, persuasion choices and their limits).

**Leaning:** A for scannability, keeping B's "AI draft → review → checks" order inside A's cards.
Decide after the Nov 18 peer test.

### Pattern experiment: shared content + components vs. two separate pages

- **Problem:** the brief wants two presentation options with the *same* content, without building two portfolios.
- **Alternative:** two hand-written pages (copy the text into each). Simple at first, but every edit
  has to be made twice and the two drafts drift apart, so the comparison stops being fair.
- **Attempted:** one typed content module (`content.ts`) and shared components (`Intro`, `ProfileLinks`,
  `CheckLine`, `StatusBadge`, `LinkOut`, `Contact`, `CompareNote`). Each layout file
  (`src/layouts/LayoutA.tsx`, `LayoutB.tsx`) only decides arrangement.
- **Test:** `shows the same projects as the other layout` renders both layouts and asserts the same
  case-study titles in the same order; every story test runs against both layouts (`describe.each`).
- **Cost:** a layout can't easily show one-off content; adding a field means touching the type.
  **Keep for now**; revisit after choosing A or B, when one layout file may be removed.

### Stories and their checks

| Story | Acceptance check | Result (Nov 11) |
|---|---|---|
| 1. As a hiring manager, I want to try something I built. | RPS Chaos demo, repo and latest checks open from its card. | passed (both layouts) |
| 2. As a hiring manager, I want to see how I work with AI. | Every case study shows "AI draft → what I checked → result". | passed |
| 3. As a reviewer, I want to know my part of the group project. | Group case study has "My part" and is labelled in progress. | passed, but my slice still says "to confirm" |
| 4. As a reviewer on a phone, I want my résumé fast. | Résumé, GitHub and LinkedIn on the first screen; works at 375px and by keyboard. | partly: links, 375px and keyboard pass; LinkedIn URL not added yet |

### Checks run (Nov 11, 2026)

| Check | Result |
|---|---|
| `npm test`: 20 tests — stories 1–4 in both layouts, same projects in both, no empty links, contact + comparison present, keyboard skip link, résumé sections | passed |
| axe-core accessibility scan of Layout A, Layout B and résumé (contrast excluded; jsdom) | passed, 0 violations |
| `npm run build` (type-check + build) | passed |
| Headless Chromium at 1280px and 375px: no sideways scroll on A, B or résumé | passed |
| Text contrast, both themes (WCAG AA 4.5:1), computed from the CSS colours | passed after fix (see below) |
| RPS Chaos suite referenced on the site: 115 unit/API tests | passed |
| `npm run check:links` (every external link returns < 400) | passed: 14 of 14 links OK in [Actions run 43050370974](https://github.com/GaretJax6905/portfolio/actions/runs/43050370974); LinkedIn not added yet |
| Screen reader pass | not run yet |
| Peer task | not run yet (Nov 18; use the "Peer review observation" issue template) |

**AI output, my inspection, result:** a coding agent wrote the components and tests from my plan.
The screenshot check caught a real bug in its Layout B: the dark theme's colours were set on the page
wrapper but the text colour was still inherited from the light theme, so the run cards were nearly
unreadable. Fixed by applying `color`/`background` on `.site`; re-checked by screenshot and contrast
ratios. The agent's first Story 4 test also broke once a Contact section repeated the profile links;
I changed it to check the first-screen copy, which is what the story is about.

**Still incomplete (labelled on the site):** public contact email, the
résumé, my exact slice in the group project, and a cleaned public version of the lab script.

**Peer observation:** pending. On Nov 18 a classmate gets this task, without coaching: "Find my individual
project, tell me what I did in the group project, then find my code, résumé and professional profiles."
Record it with the **Peer review observation** issue template, make one change, and retest.

### Update (Nov 20, 2026): visual identity for Layout A and current RPS Chaos facts

- **Decision:** Layout A gets an "arcade terminal" identity (dark navy, cyan/magenta neon, monospace
  section labels, numbered sections, an "evidence at a glance" strip). It matches the retro neon games I build
  and makes A distinct from B's GitHub-style build log. Compared against a peer's research site
  (moo29-sketch/ml-engineer-career-research), which reads as a designed product; mine read as a plain document.
- **Kept readable on purpose:** body text 1.05rem, labels at least 0.85rem, all accent colours well above
  WCAG AA on the dark background. (Small 9–10px labels were the main issue I reported on the peer's site.)
- **Evidence strip is computed from `content.ts`**, so its numbers can't drift from the case studies.
- **RPS Chaos case study updated** to the shipped accounts slice: 124 tests, the account-journey check,
  pull request #6, and new limits (saved runs reset on redeploy; no account maintenance or CSRF yet).
- **LinkedIn link added** (Nov 20). The link checker skips LinkedIn's bot-block status (999), so it is checked by hand.
- **Checked:** `npm test` 20/20 passed; `tsc` passed; production build passed; headless Chromium
  screenshots at 1280px and 375px with no sideways scroll. **Not run:** axe contrast in a real browser,
  screen reader pass.

## 3 · Integrated build

- **Site:** https://garetjax6905.github.io/portfolio/ · **Repo:** https://github.com/GaretJax6905/portfolio
- **Change:** [pull request #1](https://github.com/GaretJax6905/portfolio/pull/1): what changed, what
  was checked, and what's next.

### Layout decision: A · Grid & evidence

**Chosen: A.** My reader is a small-team hiring manager who hires from GitHub and side projects. They
scan for a demo and code before reading a case study. A fits that reader because:

- the sticky left column keeps my name, résumé, GitHub, LinkedIn and email on screen while they scroll;
- each card puts **Play the demo / Repository / Latest checks** directly under the title;
- the "evidence at a glance" strip is counted from the case studies, so the numbers can't drift.

From B, I kept the **"AI draft → what I checked → result"** order inside every A card, because how I
check AI work is my main promise. B is still reachable from "About this layout", labelled
**not chosen**, so the comparison stays visible. The top bar is now just **Work · Résumé**.

**Wording for this reader:** short, practical sentences; status badges that say *working*, *planned*
or *not run yet* instead of hiding gaps; every claim on a card links to a demo, code or check.

### What the site now shows

| Required | Where | Status |
|---|---|---|
| Creative case study (RPS Chaos) | First card | Updated Dec 1: account settings, password change signs out other devices, CSRF, persistent disk, 140 tests, PR #7, live redeploy check |
| Group case study | Second card | **Honest status: not started.** No team or customer as of Dec 1, 2026; labelled *planned*. The made-up "Bench & Bolt" placeholder was removed. |
| What I personally built | "My part" on every card | RPS Chaos solo; lab script mine; group slice not assigned yet |
| Résumé | `#/resume`, linked from the first screen | Work bullets confirmed accurate by me (Dec 1); printable |
| GitHub and LinkedIn | Left column and Contact | Both live links |
| Email | Left column and Contact | `tm572@njit.edu` (NJIT), alongside LinkedIn |
| Working project links | RPS Chaos card + "Other work" | Link checker runs in CI on every push |
| Work case study: campus internet slowdown | Fourth card + résumé bullet | **In progress.** Added Dec 1: measuring and stopping background update downloads on lab PCs. Security-sensitive details (firewall vendor, IP addresses, account findings) left out because the site is public. |

### Claims I can support

Every RPS Chaos claim links to its evidence: the test files, PR #7 with its passing Actions run, and
SPEC.md section 3 for the hand check. Removed claims that were no longer true ("saved runs reset on
redeploy", "account maintenance and CSRF not built"). No metrics, testimonials or endorsements.

### Checks

| Check | Result |
|---|---|
| `npm test`: 22 tests (stories 1–4 in both layouts, same projects in both, A is the main site, B labelled not chosen, NJIT email + LinkedIn in Contact, keyboard skip link → nav, résumé sections, no empty links) | passed (Dec 1, local) |
| axe-core accessibility scan of A, B and résumé (jsdom) | passed, 0 violations |
| `npm run typecheck` and `npm run build` | passed |
| `npm run check:links` in GitHub Actions | see PR #1's checks |
| **On my phone:** open the site and tap the profile links | passed with a note (Dec 1): the links open. LinkedIn and GitHub showed their own sign-in prompts on mobile; that is the sites' login wall, not a broken link (the same URLs return 200 without login in the CI link check). No sideways scroll: swiping left and right on my phone did not move the page (Dec 1). |
| **Keyboard only:** Tab from the top through the skip link, navigation, profile links and project links | passed (Dec 1): reached and opened every link by keyboard with no problems |
| **Open the links by hand** (laptop): demo, repo, PR #7, SPEC.md, LinkedIn | passed (Dec 1), during the keyboard check |
| Screen reader pass | not run yet |

### Still to do (labelled honestly)

- **Peer task:** not run yet. Planned for Review 4 with the "Peer review observation" issue template:
  "Find my individual project, tell me what I did in the group project, then find my code, résumé and
  professional profiles."
- **Group project:** form the team, choose the customer and stories, then replace the placeholder card.
- **Phone follow-up:** LinkedIn and GitHub ask phone visitors to sign in. Consider a short "View on
  GitHub (no login needed on desktop)" hint, or a résumé PDF so a phone reader never hits a login wall.
- **Lab script:** a cleaned public version (no keys, serials or hostnames) is still planned.
- The full career reflection stays private in Canvas, not on this site.

## 4 · Improve and hand off

- **Site:** https://garetjax6905.github.io/portfolio/ · **Repo:** https://github.com/GaretJax6905/portfolio
  · **CI:** [Pages build and link check](https://github.com/GaretJax6905/portfolio/actions)

### Peer task (reviewer: Mo, IS218 classmate)

**Status: complete (Dec 6, 2026).** Mo's issue says the first pass was an *"AI-assisted walkthrough
on Mo's behalf"*, so it is recorded as that. **Mo did the retry himself, by hand.**

Task given, without coaching:

> Open https://garetjax6905.github.io/portfolio/. Without asking me: (1) find the part of the
> group project that I personally built and open my code for it; (2) open my résumé, GitHub and
> LinkedIn. Open a GitHub issue (the "Peer review observation" template) with what you found,
> where you got stuck and anything confusing.

- **Reviewer's issue:** [#3](https://github.com/GaretJax6905/portfolio/issues/3). Task 1 worked: the
  Bench & Bolt card was found, and *My intake code (validation.py)* opened the right file. Résumé and
  GitHub opened. **Friction:** (1) the résumé page told readers to use *Print → Save as PDF*, with no
  file to download; (2) LinkedIn showed a sign-in prompt with no warning.
- **Meaningful change made from it:**
  - A real PDF, `public/Thomas-Moylan-Resume.pdf`, generated from the résumé page's print stylesheet
    (`scripts/resume_pdf.py`, 2 pages, Letter). The résumé page now leads with **Download résumé (PDF)**,
    and the first-screen profile links include **Résumé (PDF)**. Both use the `download` attribute.
    The "Print → Save as PDF" note is gone.
  - Next to LinkedIn: *"(LinkedIn may ask you to sign in)"*. It's hidden when printing.
  - Also corrected while I was there: the résumé's RPS Chaos test count (115 → 150, including 10
    real-browser journeys, as of Dec 6).
- **Checks for the change (Dec 6):** new `src/test/peer-review-fixes.test.tsx` (the PDF link is labeled,
  has `download`, the "Save as PDF" text is gone, the file is in `public/`, and the LinkedIn note is
  shown). Story 4's LinkedIn check now targets the link itself. `npm test` **25/25**,
  `npm run typecheck` and `npm run build` pass, and `dist/` contains the PDF. I extracted the PDF text
  and confirmed it matches the résumé page.
- **Reviewer's retry result (Dec 6, by hand, Mo):** *"I retried this by hand and was able to download the
  resume with no issues and easily save the PDF"* ([comment on #3](https://github.com/GaretJax6905/portfolio/issues/3)).
  Resolved.

### Change made before the review (Dec 6): group case study updated

The group card said *planned, nothing built* as of Dec 1. The team now exists, so it shows the real
project, **Bench & Bolt** (with Mo, simulated customer, synthetic data). It says *in progress* and names
**my part** (the intake slice and the acceptance tests I wrote for Mo's slice). It links straight to my
code (`validation.py`) and tests, and lists Mo's slice and the classmate review as *not run yet*.
This is a self-made update to keep the case study accurate, **not** the peer-review change.

### Checks run (Dec 6, 2026, local)

| Check | Result |
|---|---|
| `npm test`: 22 tests; Story 3 now checks that the group card says *in progress*, names my slice and links my intake code | passed |
| After the #3 fix: `npm test` 25 tests (3 new for the PDF and LinkedIn note), typecheck, build | passed |
| `npm run typecheck` and `npm run build` | passed |
| Link check in GitHub Actions on push | see the Actions run for this commit |

### Still to test (labeled)

- Regenerate the PDF whenever the résumé changes (`scripts/resume_pdf.py`).
- Screen-reader pass (not run yet).
- Update the group card again as Mo's slice and the team's peer review land.
- The full career reflection stays private in Canvas.


## Final Product (Dec 9, 2026)

- **New:** each case study has its own page at `#/case/<id>` (linked from its card), so a final
  submission can point at one article instead of the homepage. A shared `CaseCard` renders the card
  in the list and the standalone page, and each article now has a **Peer review → what changed →
  retry** section.
- **Content brought up to date:** RPS Chaos now records issue #11 (fix 3e6b6e9, Mo's hand retry).
  The group case study is **working**: 40 tests, 13/13 browser journey across a restart, 10/10
  keyboard and phone checks, my review of Mo's PR #2, and the classmate's issue #3 → 57eea39 → retry.
  Added a case study for this portfolio itself (issue #3 → ca467db → retry).
- **Checks:** `npm test`, 35 passed (10 new: every case page renders one article with its peer
  review, fix, retry, try-it and code links); `npm run build` passed; headless Chrome at 1280 px and
  375 px showed no sideways scroll on the new pages. Also fixed focus on route change so the page no
  longer scrolls under the sticky top bar.
- **Still not run:** screen reader pass.

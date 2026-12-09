// Single source of content. Both layouts (A and B) render from this file only,
// so they always show the same intro, projects and main action.
// Anything marked TODO still needs Tom's real value before it goes public.

export type Status = 'working' | 'in progress' | 'planned';
export type CheckResult = 'passed' | 'failed' | 'not run yet';

export interface Link {
  label: string;
  href: string;
}

export interface Check {
  name: string;
  result: CheckResult;
  date?: string;
  href?: string;
}

export interface CaseStudy {
  id: string;
  kind: 'Individual project' | 'Group project' | 'Work project';
  title: string;
  status: Status;
  summary: string;
  problem: string;
  decisions: string[];
  myPart: string;
  aiUse: { draft: string; checked: string; result: string };
  checks: Check[];
  limits: string[];
  learned: string;
  links: Link[];
  /** Real peer review: the classmate's issue, what we changed, and what happened on their retry. */
  peerReview?: {
    issue: Link;
    reviewer: string;
    found: string;
    changed: string;
    fix: Link;
    retry: string;
  };
}

const GITHUB = 'https://github.com/GaretJax6905';

export const profile = {
  name: 'Thomas Moylan',
  role: 'Front-end developer building with AI',
  intro:
    'I build browser apps with a coding agent, and I check what it gives me with tests I can explain. ' +
    'I am finishing a BS in Information Technology (MIS) at NJIT in Spring 2027, and I work in academic ' +
    'computing at Essex County College, where I turn faculty and staff requests into working lab setups.',
  next: 'Looking for an entry-level front-end or full-stack role on a small product team, starting summer 2027.',
  links: {
    github: { label: 'GitHub', href: GITHUB },
    repo: { label: 'This site’s code', href: `${GITHUB}/portfolio` },
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thomas-moylan-7b7b10258/' },
  },
  email: 'tm572@njit.edu',
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'rps-chaos',
    kind: 'Individual project',
    title: 'RPS Chaos',
    status: 'working',
    summary:
      'Rock Paper Scissors as a boss-rush arcade game: five bosses, a pattern-learning final boss (ORACLE), online rooms, and accounts that save every finished run to your private dashboard.',
    problem:
      'Turn a small class lab into a game people replay, with an AI opponent that is fair: it must not be able to see your move.',
    decisions: [
      'The server keeps the game state and both players’ moves, so the browser cannot cheat and Peek is honest.',
      'ORACLE votes on your next move from simple, testable pattern counts instead of a black-box model.',
      'Vanilla JavaScript front end on a Flask JSON API, so every rule lives in Python where it is easy to test.',
    ],
    myPart: 'Solo project. I designed the game, directed the coding agent, reviewed its changes and wrote the plan.',
    aiUse: {
      draft:
        'A coding agent wrote most of the first versions of the bosses, rooms and front end, the accounts slice, and the account settings page.',
      checked:
        'I check each change against automated tests and by playing it. I predicted the agent would miss two things: saving a finished run only once, and signing out other devices after a password change. I also caught that the agent had left one branch committed but never pushed, and that free hosting wiped saved runs on every redeploy.',
      result:
        'My prediction was wrong on both: each is now a passing test. I rebuilt and pushed the missing branch, moved hosting to a paid instance with a persistent disk, and confirmed by hand that a saved run survives a redeploy.',
    },
    checks: [
      {
        name: '140 unit, API and account tests (pytest)',
        result: 'passed',
        date: 'Dec 1, 2026',
        href: `${GITHUB}/rps-chaos/tree/main/tests`,
      },
      {
        name: 'Wrong password, second user’s access, expired session and repeated save',
        result: 'passed',
        date: 'Dec 1, 2026',
        href: `${GITHUB}/rps-chaos/blob/main/tests/test_account_maintenance.py`,
      },
      {
        name: 'GitHub Actions on pull request #7 (includes 9 Playwright browser journeys)',
        result: 'passed',
        date: 'Dec 1, 2026',
        href: `${GITHUB}/rps-chaos/pull/7`,
      },
      {
        name: 'By hand on the live site: sign out, reopen in incognito, redeploy, sign in, saved run still there',
        result: 'passed',
        date: 'Dec 1, 2026',
        href: `${GITHUB}/rps-chaos/blob/main/SPEC.md#3--integrated-build`,
      },
      {
        name: 'Classmate review (issue #11): finished a run, signed out and back in, changed the display name; retried by hand after the fix',
        result: 'passed',
        date: 'Dec 6, 2026',
        href: `${GITHUB}/rps-chaos/issues/11`,
      },
    ],
    limits: [
      'Only Boss Ladder runs are saved. Endless, same-device and online games still work but are not scored to your account.',
      'No password recovery or email: if you forget your password, the account cannot be recovered yet.',
      'One server with a SQLite file on a persistent disk: fine for a class demo, not built to scale.',
    ],
    learned:
      'Putting the rules on the server made the agent’s mistakes easy to catch, because the tests talk to one API instead of the UI.',
    links: [
      { label: 'Play the demo', href: 'https://rps-chaos.onrender.com' },
      { label: 'Repository', href: `${GITHUB}/rps-chaos` },
      { label: 'Latest checks', href: `${GITHUB}/rps-chaos/actions/workflows/python.yml` },
      { label: 'Project record (SPEC.md)', href: `${GITHUB}/rps-chaos/blob/main/SPEC.md` },
      { label: 'Account settings pull request #7', href: `${GITHUB}/rps-chaos/pull/7` },
      { label: 'Classmate review (issue #11)', href: `${GITHUB}/rps-chaos/issues/11` },
    ],
    peerReview: {
      issue: { label: 'Issue #11', href: `${GITHUB}/rps-chaos/issues/11` },
      reviewer:
        'Mo, an IS218 classmate. His first pass was an AI-assisted walkthrough on his behalf (the issue says so); he did the retry himself, by hand.',
      found:
        'The save worked: after signing out and back in, the same run was on the dashboard, and the new display name showed with it. The friction was the Game over screen: it only offered Try again and Menu, so there was no way to tell the run had been saved without going Menu → My runs.',
      changed:
        'The Game over and Champion screens now show the server’s save result: “Saved to My runs” with a My runs button, or “Not saved: sign in to keep your runs” with a Sign in button when signed out. A new browser test covers it.',
      fix: { label: 'Commit 3e6b6e9', href: `${GITHUB}/rps-chaos/commit/3e6b6e9` },
      retry:
        'Mo redid the same task by hand: the end screen said “Saved to My runs”, and the button took him to the dashboard with the run he had just played. Issue closed as resolved.',
    },
  },
  {
    id: 'group-studio',
    kind: 'Group project',
    title: 'IS218 Group Customer Studio',
    status: 'working',
    summary:
      'Bench & Bolt: a repair-inquiry queue for a simulated bike-shop customer, built with a teammate (Mo) in Flask + SQLite. Fictional customer, synthetic data.',
    problem:
      'Repair requests arrive on paper scraps and in messages and get lost. The shop coordinator needs one queue with an honest status: Pending review, Accepted, Declined, Completed.',
    decisions: [
      'Chose staff intake (Option A) over a public rider form: it fixes lost requests fastest and avoids building sign-in and permissions. Agreed with the simulated customer.',
      'Four stories: capture, decide, complete (enforced on the server), and the same status everywhere after a restart.',
      'Status rules live on the server and in the database: only lowercase canonical statuses are stored, and a skipped step is rejected without changing the record.',
    ],
    myPart:
      'I own the intake slice: the request form, validation (a small validator-strategy list), the receipt page and saving to SQLite, plus the tests. I wrote the acceptance tests for my teammate Mo’s status-change slice before his code existed, then reviewed and merged his pull request #2 (accept / decline / complete, the ALLOWED_TRANSITIONS rules and status history). I also made the fixes from our classmate’s review.',
    aiUse: {
      draft: 'A coding agent drafted the intake code, tests and spec from the course’s customer kit.',
      checked:
        'I reviewed the spec and asked for changes: agree the route contract first, canonical lowercase statuses, a shared next-step helper, an inline error banner for rejected changes, and a documented sort order.',
      result:
        'Integrated and handed off: 40 tests pass in CI, a 13-step browser journey passes across a real restart, and 10 keyboard and phone-width checks pass. A real classmate tried it, we fixed what confused him, and his retry passed.',
    },
    checks: [
      { name: '40 intake, status-rule and restart tests (pytest, CI)', result: 'passed', date: 'Dec 8, 2026', href: `${GITHUB}/bench-and-bolt-studio/actions` },
      { name: 'Skipping a step (Pending review → Completed) is rejected with 409 and the record is unchanged', result: 'passed', date: 'Dec 8, 2026', href: `${GITHUB}/bench-and-bolt-studio/blob/main/tests/test_transitions.py` },
      { name: 'Browser journey in Chrome: one request to Completed, a rejected skip, then a real app restart (13/13)', result: 'passed', date: 'Dec 8, 2026', href: `${GITHUB}/bench-and-bolt-studio/blob/main/checks/integrated_journey.py` },
      { name: 'Keyboard and 375 px phone checks (10/10, Playwright)', result: 'passed', date: 'Dec 8, 2026', href: `${GITHUB}/bench-and-bolt-studio/blob/main/checks/a11y_check.py` },
      { name: 'My review of Mo’s status-change pull request #2', result: 'passed', date: 'Dec 6, 2026', href: `${GITHUB}/bench-and-bolt-studio/pull/2` },
      { name: 'Real classmate review and retest (issue #3)', result: 'passed', date: 'Dec 8, 2026', href: `${GITHUB}/bench-and-bolt-studio/issues/3` },
    ],
    limits: [
      'Runs locally for one trusted coordinator; it has no sign-in, so it must not be hosted publicly as is.',
      'The customer is a course simulation, not a real client. Its acceptance of the four stories is conditional: stay on the shop computer until real sign-in exists.',
      'Deferred: the customer’s “Needs follow-up” flag (asked for in the finishing week), a status filter, and riders submitting their own requests.',
    ],
    learned:
      'Writing my teammate’s acceptance tests before his code exists made us pin down the route contract early instead of discovering mismatches at integration.',
    links: [
      { label: 'Try it (setup + 10-minute task)', href: `${GITHUB}/bench-and-bolt-studio#try-this-task` },
      { label: 'Repository', href: `${GITHUB}/bench-and-bolt-studio` },
      { label: 'Project record', href: 'https://garetjax6905.github.io/bench-and-bolt-studio/' },
      { label: 'My intake code (validation.py)', href: `${GITHUB}/bench-and-bolt-studio/blob/main/benchbolt/validation.py` },
      { label: 'My tests (test_intake.py)', href: `${GITHUB}/bench-and-bolt-studio/blob/main/tests/test_intake.py` },
      { label: 'Spec and team plan', href: `${GITHUB}/bench-and-bolt-studio/blob/main/SPEC.md` },
      { label: 'Mo’s pull request #2 (I reviewed)', href: `${GITHUB}/bench-and-bolt-studio/pull/2` },
      { label: 'Classmate review (issue #3)', href: `${GITHUB}/bench-and-bolt-studio/issues/3` },
    ],
    peerReview: {
      issue: { label: 'Issue #3', href: `${GITHUB}/bench-and-bolt-studio/issues/3` },
      reviewer: 'A classmate outside our team (Jefferson2036-droid), by hand, following the README.',
      found:
        'Accept, Complete and the status history all worked. What confused him: what the “Rider label” field was for, whether he was the customer or shop staff on the form, and why he suddenly switched to a coordinator queue with nothing explaining it. He also noticed the README’s task didn’t match the one he was sent.',
      changed:
        'Each page now says at the top who it is for (shop staff on the form, the coordinator on the queue). “Rider label” became “Customer reference”, with a hint saying what it is for. Saving now says “Saved. A coordinator will see this in the coordinator queue” with a link. The README task matches. A new test covers it, and on a phone the queue table now scrolls inside its own box instead of running off the screen.',
      fix: { label: 'Commit 57eea39', href: `${GITHUB}/bench-and-bolt-studio/commit/57eea39` },
      retry:
        'He pulled the fix and redid the same task: roles were clear, “Customer reference” made sense, the saved message and buttons worked, and the history showed both changes. Nothing confusing the second time. Issue closed as resolved.',
    },
  },
  {
    id: 'portfolio',
    kind: 'Individual project',
    title: 'This portfolio',
    status: 'working',
    summary:
      'The site you are on: a Vite + React + TypeScript portfolio on GitHub Pages, written for a small-team hiring manager who wants to see what I built, how I used AI, and how I checked it.',
    problem:
      'My target reader hires entry-level front-end and full-stack developers for a small product team, mostly from GitHub and side projects. They scan for a demo and code before reading anything, and they may be on a phone. The site has to get them to proof quickly: a demo, the code, the checks, my résumé.',
    decisions: [
      'Built two layouts from one content file and compared them. Chose A (grid and evidence): the sticky left column keeps my résumé, GitHub, LinkedIn and email on screen while the reader scrolls, and each card puts the demo, repository and latest checks right under the title. Layout B is still reachable, labeled “not chosen”.',
      'Every case study uses the same order: problem, decisions, my part, AI draft → what I checked → result, checks, limits. How I check AI work is the main thing I am promising.',
      'Honest status badges (working, in progress, not run yet) instead of hiding gaps, and an “evidence at a glance” strip counted from the case studies so the numbers can’t drift.',
      'Each case study also has its own page, so it can be linked directly.',
    ],
    myPart:
      'Solo project. I chose the reader, the promise and the layout, wrote and fact-checked the content, and directed the coding agent that built the components and tests.',
    aiUse: {
      draft:
        'AI helped me find and summarize job postings for my target role (I read each posting myself). A coding agent built both layouts, the résumé page and the tests from my plan.',
      checked:
        'I ran automated tests, an accessibility scan and a link check, then checked by hand on my phone and with only a keyboard. A screenshot check caught a real bug in Layout B, where the dark theme made text unreadable. I also removed claims that were no longer true as the projects changed.',
      result:
        'The tests, accessibility scan and link check pass in CI. The classmate review below found two problems my checks didn’t catch, and both are fixed.',
    },
    checks: [
      { name: 'Story, layout, keyboard and résumé tests (Vitest)', result: 'passed', date: 'Dec 9, 2026', href: `${GITHUB}/portfolio/tree/main/src/test` },
      { name: 'axe-core accessibility scan of the main site, Layout B and the résumé: 0 violations', result: 'passed', date: 'Dec 9, 2026', href: `${GITHUB}/portfolio/blob/main/src/test/a11y.test.tsx` },
      { name: 'Every external link responds (link check in GitHub Actions)', result: 'passed', href: `${GITHUB}/portfolio/actions` },
      { name: 'By hand on my phone: profile links open, no sideways scroll', result: 'passed', date: 'Dec 1, 2026', href: `${GITHUB}/portfolio/blob/main/PORTFOLIO.md#checks` },
      { name: 'Keyboard only: skip link, navigation, profile and project links', result: 'passed', date: 'Dec 1, 2026', href: `${GITHUB}/portfolio/blob/main/PORTFOLIO.md#checks` },
      { name: 'Classmate review and retry (issue #3)', result: 'passed', date: 'Dec 6, 2026', href: `${GITHUB}/portfolio/issues/3` },
      { name: 'Screen reader pass', result: 'not run yet' },
    ],
    limits: [
      'No screen reader pass yet; the accessibility scan runs in jsdom and skips colour contrast, which I checked separately.',
      'LinkedIn and GitHub can show their own sign-in walls on a phone. The site warns about LinkedIn and offers the résumé as a PDF instead.',
      'My work projects at Essex County College run on college systems, so their scripts are not public.',
    ],
    learned:
      'My automated checks said every link worked, and they did. A real person still got stuck: there was no résumé file to download, and LinkedIn asked him to sign in. A passing test only shows the thing I thought to check.',
    links: [
      { label: 'Visit the site', href: 'https://garetjax6905.github.io/portfolio/' },
      { label: 'Repository', href: `${GITHUB}/portfolio` },
      { label: 'Project record (PORTFOLIO.md)', href: `${GITHUB}/portfolio/blob/main/PORTFOLIO.md` },
      { label: 'Latest checks', href: `${GITHUB}/portfolio/actions` },
      { label: 'Classmate review (issue #3)', href: `${GITHUB}/portfolio/issues/3` },
    ],
    peerReview: {
      issue: { label: 'Issue #3', href: `${GITHUB}/portfolio/issues/3` },
      reviewer:
        'Mo, an IS218 classmate, given the task without coaching. His first pass was an AI-assisted walkthrough on his behalf (the issue says so); he did the retry himself, by hand.',
      found:
        'He found my part of the group project and opened my code for it, and the résumé and GitHub opened. Two problems: the résumé page told readers to use Print → Save as PDF, with no file to download, and LinkedIn asked for a sign-in with no warning.',
      changed:
        'Added a real two-page résumé PDF, generated from the résumé page’s print styles: “Download résumé (PDF)” on the résumé page and “Résumé (PDF)” in the first-screen links. Added a note that LinkedIn may ask you to sign in. Tests cover both.',
      fix: { label: 'Commit ca467db', href: `${GITHUB}/portfolio/commit/ca467db` },
      retry: 'Mo retried by hand and downloaded the PDF directly with no problems. Issue closed as resolved.',
    },
  },
  {
    id: 'lab-setup',
    kind: 'Work project',
    title: 'Lab computer setup script',
    status: 'working',
    summary:
      'A Windows batch script I use at Essex County College to configure lab computers in one pass: BitLocker, Windows Update, first-run setup and power settings.',
    problem: 'Setting up each lab machine by hand was slow and easy to get slightly wrong.',
    decisions: [
      'Numbered sections, so a technician can see where a run stopped and rerun one part.',
      'Lockdown so standard users cannot install software without admin approval.',
    ],
    myPart: 'I wrote and maintain the script, with AI help drafting sections that I then tested on lab machines.',
    aiUse: {
      draft: 'AI drafted individual sections of the script.',
      checked: 'I ran each section on a test machine before using it on the lab fleet.',
      result: 'In use on lab computers.',
    },
    checks: [{ name: 'Manual run on a test lab machine', result: 'passed' }],
    limits: [
      'The script is not public: it runs on college systems. A cleaned version (no keys, serials or hostnames) is planned.',
    ],
    learned: 'Small, rerunnable sections are easier to trust than one long script.',
    links: [],
  },
  {
    id: 'network-slowdown',
    kind: 'Work project',
    title: 'Campus internet slowdown: stopping background update downloads',
    status: 'in progress',
    summary:
      'Since early November 2026, campus internet dropped from about 800 Mbps to 7–10 Mbps whenever classes started. I traced most of it to lab computers downloading Windows updates in the background, and built a USB toolkit to measure and stop it.',
    problem:
      'Lab computers run Deep Freeze, which wipes every change on reboot. Each time a class started, hundreds of PCs began the same multi-gigabyte update downloads again, because the progress from the last session had been erased.',
    decisions: [
      'Measure before changing anything: speed tests through the day, firewall logs, and a read-only report on each PC showing what it was downloading and from where.',
      'Fix each PC in a fixed order: unfreeze it, fully update it (Windows, Dell, apps), pause automatic and background updates, record its IP and MAC address, then refreeze it.',
      'Stop the other background downloaders too (Edge, Microsoft Store, Dell Command | Update), not just Windows Update.',
      'Small single-purpose batch files on a USB, each saving its report back to the USB, so any technician can run them room by room.',
    ],
    myPart:
      'I ran the speed tests, collected the per-PC reports, update and patch the lab PCs room by room, and directed the scripts. I work with two IT colleagues on the network side.',
    aiUse: {
      draft:
        'AI wrote the batch scripts from my requirements: a pause script (automatic updates off by policy, pause date pushed out to 2035), a script that stops Edge, Store and Dell auto-downloads, and read-only scripts that report pending updates and active downloads.',
      checked:
        'I ran them on lab PCs and compared the reports before and after. The data overturned an early assumption: browser downloads were a small share, and about 90% came from Windows Update payloads of roughly 4.5 GB that restarted on every boot.',
      result:
        'Background downloads are stopped on the PCs I have finished. Most of room 4101 is done; the rest of the labs are in progress.',
    },
    checks: [
      { name: 'Per-PC download reports from two labs (12 and 25 PCs) analyzed', result: 'passed', date: 'Nov 2026' },
      { name: 'Edge, Store and Dell auto-downloads stopped after the script', result: 'passed', date: 'Nov 2026' },
      { name: 'Class-start internet speed back to normal across campus', result: 'not run yet' },
    ],
    limits: [
      'Scripts and logs are not public: they run on college systems.',
      'Work in progress: about six PCs per weekend, so the campus-wide before-and-after measurement is still to come.',
    ],
    learned:
      'Measure first. The fix I would have guessed (blocking browser updates) was a small part of the problem; the per-PC reports showed where the traffic really came from.',
    links: [],
  },
];

export const otherWork: Link[] = [
  { label: 'MoodWave — binaural mood synth with a neon visualizer', href: `${GITHUB}/moodwave` },
  { label: 'Plaque Attack — retro dental education game', href: `${GITHUB}/plaque-attack` },
  { label: 'Neon Swarm — graphics-heavy browser game', href: `${GITHUB}/neon-swarm` },
  { label: 'IS218 calculator — tested Python CLI', href: `${GITHUB}/is218_calculator` },
];

export const resume = {
  // Checked by Tom, Dec 1, 2026.
  experience: [
    {
      title: 'Technical Support Specialist, Academic Computing',
      org: 'Essex County College, Newark, NJ',
      dates: 'July 2021 – present',
      bullets: [
        'Deploy and maintain software on student lab computers, including Autodesk, Office LTSC, developer tools and virtual machines on new Dell all-in-ones.',
        'Joined lab computers to the college lab domain and moved the labs from SmartShield to Deep Freeze Enterprise.',
        'Locked down Windows 11 lab machines so standard users cannot install software without admin approval.',
        'Traced class-start campus internet slowdowns (about 800 Mbps down to 7–10 Mbps) to background update downloads on lab PCs, and built a USB script toolkit to measure them and pause automatic updates room by room.',
        'Resolve help desk tickets, run the loaner device program and redeploy computers across campus.',
        'Supervised part-time lab staff and co-write the monthly IT operations report.',
      ],
    },
  ],
  education: [
    {
      title: 'BS, Information Technology (MIS specialization)',
      org: 'New Jersey Institute of Technology',
      dates: 'Expected May 2027',
    },
  ],
  skills: [
    'Python (Flask, pytest, Playwright)',
    'JavaScript, HTML, CSS',
    'React + TypeScript (learning; this site)',
    'Git, GitHub Actions',
    'SQL, MS Access',
    'Java, C++, Rust (coursework)',
    'Windows administration, Linux, Docker',
  ],
};

/** The two presentation options being compared (Stage 4 of the brief). Same content, different treatment. */
export const directions = {
  promise:
    'For a small-team hiring manager, this portfolio makes it easy to see what I built, how I used AI to build it, and how I checked it, then reach my GitHub and résumé.',
  voice: ['practical', 'curious', 'honest'],
  character: 'Builder',
  options: [
    {
      id: 'a',
      name: 'A · Grid & evidence',
      href: '#/',
      reference: { label: 'brittanychiang.com', href: 'https://brittanychiang.com' },
      adapted: 'A sticky intro column beside a scrolling list of work, so name, links and résumé never leave the screen on desktop.',
      strength: 'Fast to scan; evidence sits right next to each claim.',
      risk: 'Can feel like a familiar template.',
    },
    {
      id: 'b',
      name: 'B · Build log',
      href: '#/b',
      reference: { label: 'GitHub Actions run page', href: 'https://docs.github.com/en/actions/monitoring-and-troubleshooting-workflows/monitoring-workflows/using-workflow-run-logs' },
      adapted: 'Each project as numbered steps (problem → decide → AI draft → review → checks), like a CI job, to show how I work.',
      strength: 'Shows process and checking, which is what my promise is about.',
      risk: 'Longer to read; monospace text is harder to skim on a phone.',
    },
  ],
  leaning:
    'Chosen: A. My reader is a small-team hiring manager who scans for a demo and code first. A keeps my name, résumé, GitHub, LinkedIn and email in view while they scroll, and each card puts its demo link right under the title. I kept B’s “AI draft → what I checked → result” order inside A’s cards, because how I check AI work is my main promise. B stays linked here as the option I did not choose.',
  persuasion: [
    'Evidence before claims: every project card links a demo, code or check result. Limit: a link only helps if the reader clicks it.',
    'Honest status badges (working / in progress / planned). Limit: “in progress” items can read as weaker, so they stay short.',
  ],
};

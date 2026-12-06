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
      { name: 'Peer review by a classmate', result: 'not run yet' },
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
    ],
  },
  {
    id: 'group-studio',
    kind: 'Group project',
    title: 'IS218 Group Customer Studio',
    status: 'in progress',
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
      'I own the intake slice: the request form, validation (a small validator-strategy list), the receipt page and saving to SQLite, plus the tests. I also wrote the acceptance tests for my teammate Mo’s status-change slice as his reviewer. Mo owns accept / decline / complete.',
    aiUse: {
      draft: 'A coding agent drafted the intake code, tests and spec from the course’s customer kit.',
      checked:
        'I reviewed the spec and asked for changes: agree the route contract first, canonical lowercase statuses, a shared next-step helper, an inline error banner for rejected changes, and a documented sort order.',
      result:
        'Intake slice working: 27 tests pass in CI and 10 keyboard and phone-width checks pass. Mo’s slice and the real classmate review are still in progress.',
    },
    checks: [
      { name: 'Intake and restart tests (pytest, CI)', result: 'passed', date: 'Dec 6, 2026', href: `${GITHUB}/bench-and-bolt-studio/actions` },
      { name: 'Keyboard and 375 px phone checks (Playwright)', result: 'passed', date: 'Dec 6, 2026', href: `${GITHUB}/bench-and-bolt-studio/blob/main/checks/a11y_check.py` },
      { name: 'Status-change rules (Mo’s slice)', result: 'not run yet' },
      { name: 'Real classmate review and retest', result: 'not run yet' },
    ],
    limits: [
      'Runs locally for one trusted coordinator; it has no sign-in, so it must not be hosted publicly as is.',
      'The customer is a course simulation, not a real client.',
    ],
    learned:
      'Writing my teammate’s acceptance tests before his code exists made us pin down the route contract early instead of discovering mismatches at integration.',
    links: [
      { label: 'Repository', href: `${GITHUB}/bench-and-bolt-studio` },
      { label: 'Project record', href: 'https://garetjax6905.github.io/bench-and-bolt-studio/' },
      { label: 'My intake code (validation.py)', href: `${GITHUB}/bench-and-bolt-studio/blob/main/benchbolt/validation.py` },
      { label: 'My tests (test_intake.py)', href: `${GITHUB}/bench-and-bolt-studio/blob/main/tests/test_intake.py` },
      { label: 'Spec and team plan', href: `${GITHUB}/bench-and-bolt-studio/blob/main/SPEC.md` },
    ],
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

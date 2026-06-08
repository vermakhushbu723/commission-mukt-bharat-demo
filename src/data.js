// All site content lives here so sections stay tidy.

export const NAV = [
  { label: 'Vision', href: '#vision' },
  { label: 'Manifesto', href: '#demands' },
  { label: 'Articles', href: '#articles' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Members', href: '#members' },
  { label: 'Issues', href: '#issues' },
  { label: 'Tracker', href: '#tracker' },
  { label: 'Contact', href: '#contact' },
]

export const STATS = [
  { value: '21,535', label: 'Registered members' },
  { value: '5', label: 'Non-negotiable demands' },
  { value: '0', label: 'Corporate donors' },
  { value: '∞', label: 'Patience remaining' },
]

export const TICKER = [
  'BREAKING: Rally turnout exceeds the number of replies on the official apology tweet.',
  'EXIT POLLS: Projected to win every group chat by a landslide.',
  '#CommissionMuktBharat trends for the fourth night in a row.',
  'Survey finds 9 in 10 members "tired but technically optimistic".',
  'Opposition confirms they have, in fact, seen the memes.',
]

// Language options for the navbar dropdown (full names)
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी (Hindi)' },
  { code: 'bn', name: 'বাংলা (Bengali)' },
  { code: 'te', name: 'తెలుగు (Telugu)' },
  { code: 'mr', name: 'मराठी (Marathi)' },
  { code: 'ta', name: 'தமிழ் (Tamil)' },
  { code: 'gu', name: 'ગુજરાતી (Gujarati)' },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', name: 'മലയാളം (Malayalam)' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'or', name: 'ଓଡ଼ିଆ (Odia)' },
  { code: 'ur', name: 'اردو (Urdu)' },
]

// Big bold slogan band that scrolls below the hero
export const SLOGANS = [
  'Commission-Mukt Bharat',
  'Towards a Corruption-Free India',
  'Voice of the Burnt-Out Youth',
  'No Corporate Donors',
  'Power to the People',
]

// Decorative strip that scrolls above the navbar
export const ANNOUNCE = [
  'Party Launch · Volume 1, Edition 1',
  'Filed under: General Disgruntlement',
  'Sponsored by no one. Funded by nothing.',
  'HQ: Wherever the wifi works',
  'Now accepting rants, retweets, and resentment',
  'Towards a corruption-free India',
]

// Issues the movement is fighting (cards on #issues)
export const ISSUES = [
  { tag: 'Corruption', title: 'Commission Raj', body: 'A cut at every counter, a “processing fee” for things you already paid for. We want receipts, not rates.' },
  { tag: 'Jobs', title: 'Degrees, No Callbacks', body: 'Three certificates, zero interviews. An economy that trains people and then ghosts them.' },
  { tag: 'Prices', title: 'Fuel & Inflation', body: 'Salary comes, EMI takes, UPI finishes the rest. The maths stopped working a while ago.' },
  { tag: 'Health', title: 'Crumbling Healthcare', body: 'Public hospitals on life support and private bills that need their own loan.' },
  { tag: 'Education', title: 'Education for Sale', body: 'Coaching mafias, capitation fees, and exams leaked before the syllabus is finished.' },
  { tag: 'Rights', title: 'Vanishing Privacy', body: 'Your data sold, your DMs scanned, your consent assumed. We did not agree to any of this.' },
]

// Promise tracker rows on #tracker — status: 'Broken' | 'Pending' | 'In progress' | 'Kept'
export const TRACKER = [
  { promise: 'Corruption gone in 100 days', who: 'Every party, every election', status: 'Broken' },
  { promise: '2 crore jobs a year', who: 'The last big manifesto', status: 'Pending' },
  { promise: 'Petrol under ₹70 a litre', who: 'Pre-poll season classic', status: 'Broken' },
  { promise: 'Transparent electoral funding', who: 'Promised, then sealed', status: 'Pending' },
  { promise: 'Faster courts, time-bound trials', who: 'Reform committee #47', status: 'In progress' },
  { promise: 'Free wifi at the HQ', who: 'Commission-Mukt Bharat', status: 'Kept' },
]

export const DEMANDS = [
  {
    n: '01',
    title: 'Courts that move faster than a buffering video.',
    body: 'Time-bound hearings, public dashboards, and a justice system that does not outlive the people waiting for it.',
  },
  {
    n: '02',
    title: 'Elections you can actually audit.',
    body: 'Verifiable paper trails, transparent counting, and zero tolerance for "trust us, it worked" as a security model.',
  },
  {
    n: '03',
    title: 'Real seats, not photo-ops, for women.',
    body: 'Guaranteed representation in legislatures — measured in decisions made, not garlands received.',
  },
  {
    n: '04',
    title: 'Break the media monopoly.',
    body: 'Ownership transparency, anti-concentration limits, and newsrooms accountable to readers instead of shareholders.',
  },
  {
    n: '05',
    title: 'End the defection circus.',
    body: 'If you switch the team that voters picked, you go back and ask them first. Loyalty to the mandate, not the highest bidder.',
  },
]

export const FAQS = [
  {
    q: 'Is this a real movement or an elaborate joke?',
    a: 'Both, deliberately. The frustration is sincere; the wit is here so you keep reading long enough to feel it.',
  },
  {
    q: 'Why the name Commission-Mukt Bharat?',
    a: 'Because the everyday tax is the “commission” — the cut at every counter, the fee for things you already paid for. We want it gone.',
  },
  {
    q: 'Does it cost anything to join?',
    a: 'Nothing. We have zero corporate donors and intend to keep that number exactly where it is.',
  },
  {
    q: 'Who can become a member?',
    a: 'Anyone over-educated, under-employed, and quietly furious about it. Citizenship and a working internet connection help.',
  },
  {
    q: 'What do members actually do?',
    a: 'Raise issues, track promises, show up, and refuse to be bored into silence. Mostly the last one.',
  },
  {
    q: 'Are you affiliated with any existing party?',
    a: 'No. That is sort of the whole point.',
  },
  {
    q: 'Is the satire hiding a serious agenda?',
    a: 'The satire is the wrapper. The five demands are the agenda, and we mean every word of them.',
  },
  {
    q: 'How do I raise an issue?',
    a: 'Click "Raise an issue" anywhere on this page. It goes to a human, not a void.',
  },
]

export const ARTICLES = [
  {
    title: 'Why a raised fist became our symbol',
    date: 'May 28, 2026',
    read: '6 min read',
    excerpt: 'The symbolism of the unbought, the unbribed, and the hand that refuses to pay a commission.',
  },
  {
    title: 'A generation raised on low-battery warnings',
    date: 'May 14, 2026',
    read: '8 min read',
    excerpt: 'On promises, push notifications, and the quiet economics of being perpetually almost-fine.',
  },
  {
    title: 'The five demands, in plain language',
    date: 'Apr 30, 2026',
    read: '5 min read',
    excerpt: 'No jargon, no spin — what we want and why it is not actually radical to ask for it.',
  },
]

export const MEMBER_TRAITS = [
  { title: 'Overqualified', sub: 'Two degrees, one inbox full of rejections.' },
  { title: 'Politically frustrated', sub: 'Has muted the news and still cannot look away.' },
  { title: 'Quietly angry', sub: 'Civic rage, kept at a socially acceptable simmer.' },
  { title: 'Financially confused', sub: 'Employed, exhausted, and somehow still broke.' },
]

export const FOOTER = {
  party: [
    { label: 'Vision', href: '#vision' },
    { label: 'Manifesto', href: '#demands' },
    { label: 'Members', href: '#members' },
    { label: 'Revolutionaries', href: '#gallery' },
  ],
  topics: [
    { label: 'Articles', href: '#articles' },
    { label: 'Issues', href: '#issues' },
    { label: 'Tracker', href: '#tracker' },
    { label: 'FAQ', href: '#faq' },
  ],
  involved: [
    { label: 'Join the party', href: '#join' },
    { label: 'Raise an issue', href: '#issues' },
    { label: 'Newsletter', href: '#newsletter' },
    { label: 'Contact', href: '#contact' },
  ],
  legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Satire disclaimer', href: '#' },
  ],
}

export const SOCIALS = ['X', 'Instagram', 'Reddit', 'Discord', 'Facebook', 'WhatsApp', 'Telegram']

// crescent-data.js — mock data for Crescent One
window.DATA = {
  user: {
    name: 'Aisha Rahman',
    first: 'Aisha',
    initials: 'AR',
    city: 'Kuala Lumpur',
    member: 'Sapphire member',
    avatar: 'linear-gradient(150deg,#2BB89D,#0E5A4F)',
  },

  // Main no-riba account
  account: {
    label: 'Everyday — Wadiah',
    type: 'No-interest current account',
    number: '•• 4827',
    balance: 28450.75,
    currency: 'RM',
  },

  pots: [
    { id: 'hajj', name: 'Hajj Fund', icon: 'mosque', balance: 18200, goal: 32000, color: '#0E5A4F' },
    { id: 'emerg', name: 'Emergency', icon: 'shield', balance: 9500, goal: 15000, color: '#3E8FC4' },
    { id: 'qurban', name: 'Qurban', icon: 'gift', balance: 1240, goal: 2800, color: '#BF9636' },
  ],

  cards: [
    {
      id: 'plat', name: 'Crescent Platinum', type: 'Debit • Visa', number: '4827',
      full: '4912  ••••  ••••  4827', exp: '09/29', holder: 'AISHA RAHMAN',
      grad: 'linear-gradient(145deg,#0E5A4F,#06302B)', frozen: false,
      contactless: true, spendMonth: 3420.50, limit: null,
    },
    {
      id: 'gold', name: 'Murabaha Gold', type: 'Charge • Sharia financing', number: '1190',
      full: '5388  ••••  ••••  1190', exp: '03/28', holder: 'AISHA RAHMAN',
      grad: 'linear-gradient(145deg,#D6B45A,#9C7A24)', frozen: false,
      contactless: true, spendMonth: 1180.00, limit: 12000,
    },
  ],

  contacts: [
    { id: 1, name: 'Yusuf Idris', sub: 'CIMB •• 2201', initials: 'YI', color: '#3E8FC4' },
    { id: 2, name: 'Fatimah Z.', sub: 'Crescent •• 7745', initials: 'FZ', color: '#C75C5C' },
    { id: 3, name: 'Bilal Hassan', sub: 'Maybank •• 0098', initials: 'BH', color: '#6E5AA6' },
    { id: 4, name: 'Khadijah', sub: 'Crescent •• 5519', initials: 'KH', color: '#11725F' },
    { id: 5, name: 'Omar Farooq', sub: 'BSN •• 3320', initials: 'OF', color: '#BF9636' },
  ],

  transactions: [
    { id: 1, name: 'Village Grocer', cat: 'Groceries', icon: 'leaf', amt: -86.40, when: 'Today, 14:20', halal: true, color: '#1C8F6B' },
    { id: 2, name: 'Salary — Petronas', cat: 'Income', icon: 'arrowDown', amt: 9800.00, when: 'Today, 09:01', color: '#1C8F6B' },
    { id: 3, name: 'Surau Al-Hidayah', cat: 'Sadaqah', icon: 'give', amt: -50.00, when: 'Yesterday', sadaqah: true, color: '#BF9636' },
    { id: 4, name: 'Grab', cat: 'Transport', icon: 'compass', amt: -18.20, when: 'Yesterday', color: '#3E8FC4' },
    { id: 5, name: 'To Yusuf Idris', cat: 'Transfer', icon: 'send', amt: -300.00, when: 'Mon 9 Jun', color: '#6E5AA6' },
    { id: 6, name: 'Shopee', cat: 'Shopping', icon: 'card', amt: -142.90, when: 'Mon 9 Jun', color: '#C75C5C' },
    { id: 7, name: 'Mudarabah profit', cat: 'Investment', icon: 'grow', amt: 64.18, when: 'Sun 8 Jun', halal: true, color: '#1C8F6B' },
    { id: 8, name: 'Telekom bill', cat: 'Bills', icon: 'bill', amt: -129.00, when: 'Sat 7 Jun', color: '#43544E' },
    { id: 9, name: 'Tealive', cat: 'Food', icon: 'leaf', amt: -12.50, when: 'Sat 7 Jun', color: '#1C8F6B' },
    { id: 10, name: 'Zakat — auto', cat: 'Zakat', icon: 'zakat', amt: -220.00, when: 'Fri 6 Jun', sadaqah: true, color: '#0E5A4F' },
  ],

  // Mudarabah savings (profit-sharing, not interest)
  savings: {
    name: 'Mudarabah Savings',
    balance: 42680.00,
    ratio: '70:30',         // customer : bank profit share
    profitYtd: 1284.60,
    rate: 4.1,              // indicative profit rate %
    history: [40200, 40850, 41320, 41600, 42010, 42680],
  },

  // Halal investment portfolio
  invest: {
    total: 16240.30,
    change: 312.80,
    changePct: 1.96,
    holdings: [
      { id: 1, name: 'Wahed FTSE Shariah', tic: 'Global equity', val: 6820.10, chg: 2.4, halal: true, color: '#0E5A4F' },
      { id: 2, name: 'Sukuk Income Fund', tic: 'Islamic bonds', val: 4500.00, chg: 0.6, halal: true, color: '#3E8FC4' },
      { id: 3, name: 'Gold (physical)', tic: 'Commodity', val: 3120.20, chg: 1.1, halal: true, color: '#BF9636' },
      { id: 4, name: 'KL Syariah Index', tic: 'MY equity', val: 1800.00, chg: -0.8, halal: true, color: '#6E5AA6' },
    ],
    // screened-out examples for the Halal filter explainer
    excluded: ['Conventional banks', 'Alcohol & gambling', 'Interest-bearing bonds', 'Pork & non-halal F&B'],
  },

  // Zakat
  zakat: {
    nisabValue: 25400,     // current nisab (85g gold) in RM
    zakatableAssets: 71370.05,
    due: 1784.25,          // 2.5%
    paidYtd: 660.00,
    haulProgress: 0.78,    // through the lunar year
    auto: true,
    causes: [
      { id: 1, name: 'Local Surau & Masjid', desc: 'Maintenance & utilities', icon: 'mosque', color: '#0E5A4F' },
      { id: 2, name: 'Orphan Sponsorship', desc: 'Yayasan Anak Yatim', icon: 'give', color: '#C75C5C' },
      { id: 3, name: 'Clean Water — Gaza', desc: 'Islamic Relief MY', icon: 'globe', color: '#3E8FC4' },
      { id: 4, name: 'Iftar Programme', desc: 'Feed 100 families', icon: 'leaf', color: '#BF9636' },
    ],
  },

  // Prayer times (KL) + Hijri date
  prayer: {
    hijri: '24 Dhul-Hijjah 1447',
    greg: '11 June 2026',
    city: 'Kuala Lumpur',
    times: [
      { name: 'Fajr', time: '05:48' },
      { name: 'Syuruk', time: '07:05' },
      { name: 'Dhuhr', time: '13:14' },
      { name: 'Asr', time: '16:38' },
      { name: 'Maghrib', time: '19:24' },
      { name: 'Isha', time: '20:38' },
    ],
    next: 'Asr',
    countdown: '1h 12m',
  },
};

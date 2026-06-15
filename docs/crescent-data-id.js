// crescent-data-id.js — mock data for Crescent One Indonesia
window.DATA = {
  user: {
    name: 'Nur Aisyah Putri',
    first: 'Aisyah',
    initials: 'AP',
    city: 'Jakarta',
    member: 'Anggota Safir',
    avatar: 'linear-gradient(150deg,#D4455A,#710E1F)',
  },

  account: {
    label: 'Harian — Wadiah',
    type: 'Tabungan tanpa bunga',
    number: '•• 5274',
    balance: 65420500,
    currency: 'Rp',
  },

  pots: [
    { id: 'hajj',  name: 'Dana Haji',     icon: 'mosque', balance: 28500000, goal: 75000000, color: '#710E1F' },
    { id: 'emerg', name: 'Dana Darurat',  icon: 'shield', balance: 14200000, goal: 25000000, color: '#3E8FC4' },
    { id: 'qurban',name: 'Qurban',        icon: 'gift',   balance:  2150000, goal:  4500000, color: '#BF9636' },
  ],

  cards: [
    {
      id: 'plat', name: 'Crescent Platinum',
      type: 'Debit • Visa', number: '5274',
      full: '4916  ••••  ••••  5274', exp: '08/30', holder: 'NUR AISYAH PUTRI',
      grad: 'linear-gradient(145deg,#710E1F,#380711)', frozen: false,
      contactless: true, spendMonth: 8420500, limit: null,
    },
    {
      id: 'gold', name: 'Murabahah Emas',
      type: 'Kartu Belanja • Pembiayaan Syariah', number: '2283',
      full: '5388  ••••  ••••  2283', exp: '05/29', holder: 'NUR AISYAH PUTRI',
      grad: 'linear-gradient(145deg,#D6B45A,#9C7A24)', frozen: false,
      contactless: true, spendMonth: 4180000, limit: 50000000,
    },
  ],

  contacts: [
    { id: 1, name: 'Ahmad Fauzi',     sub: 'BCA •• 8812',      initials: 'AF', color: '#3E8FC4' },
    { id: 2, name: 'Siti Aminah',     sub: 'Crescent •• 3341', initials: 'SA', color: '#C75C5C' },
    { id: 3, name: 'Rizky Pratama',   sub: 'Mandiri •• 0745',  initials: 'RP', color: '#6E5AA6' },
    { id: 4, name: 'Khadijah Harahap',sub: 'Crescent •• 9902', initials: 'KH', color: '#710E1F' },
    { id: 5, name: 'Bagas Santoso',   sub: 'BNI •• 5507',      initials: 'BS', color: '#BF9636' },
  ],

  transactions: [
    { id: 1,  name: 'Indomaret',           cat: 'Belanja',    icon: 'leaf',     amt:    -345600, when: 'Hari ini, 14:20', halal: true,  color: '#1C8F6B' },
    { id: 2,  name: 'Gaji — Pertamina',    cat: 'Pemasukan',  icon: 'arrowDown',amt:  28500000,  when: 'Hari ini, 09:01',               color: '#1C8F6B' },
    { id: 3,  name: 'Masjid Al-Azhar',     cat: 'Shadaqah',   icon: 'give',     amt:    -250000, when: 'Kemarin',         sadaqah: true, color: '#BF9636' },
    { id: 4,  name: 'Gojek',               cat: 'Transportasi',icon: 'compass', amt:     -85000, when: 'Kemarin',                        color: '#3E8FC4' },
    { id: 5,  name: 'Ke Ahmad Fauzi',      cat: 'Transfer',   icon: 'send',     amt:   -1500000, when: 'Sen 9 Jun',                      color: '#6E5AA6' },
    { id: 6,  name: 'Tokopedia',           cat: 'Belanja',    icon: 'card',     amt:    -685000, when: 'Sen 9 Jun',                      color: '#C75C5C' },
    { id: 7,  name: 'Bagi hasil Mudarabah',cat: 'Investasi',  icon: 'grow',     amt:     285400, when: 'Min 8 Jun',       halal: true,  color: '#1C8F6B' },
    { id: 8,  name: 'Token PLN',           cat: 'Tagihan',    icon: 'bill',     amt:    -500000, when: 'Sab 7 Jun',                      color: '#43544E' },
    { id: 9,  name: 'Kopi Kenangan',       cat: 'Makanan',    icon: 'leaf',     amt:     -65000, when: 'Sab 7 Jun',                      color: '#1C8F6B' },
    { id: 10, name: 'Zakat — otomatis',    cat: 'Zakat',      icon: 'zakat',    amt:   -1020000, when: 'Jum 6 Jun',       sadaqah: true, color: '#710E1F' },
  ],

  savings: {
    name: 'Tabungan Mudarabah',
    balance: 185200000,
    ratio: '70:30',
    profitYtd: 6240000,
    rate: 4.5,
    history: [175000000, 177500000, 179800000, 181200000, 183500000, 185200000],
  },

  invest: {
    total: 75840300,
    change: 1842000,
    changePct: 2.49,
    holdings: [
      { id: 1, name: 'Reksa Dana Syariah', tic: 'Saham global',      val: 32500000, chg:  2.8, halal: true, color: '#710E1F' },
      { id: 2, name: 'Sukuk Ritel ORI',    tic: 'Obligasi syariah',  val: 25000000, chg:  0.7, halal: true, color: '#3E8FC4' },
      { id: 3, name: 'Emas Fisik',         tic: 'Komoditas',         val: 14240300, chg:  1.3, halal: true, color: '#BF9636' },
      { id: 4, name: 'Saham Syariah JII',  tic: 'Saham Indonesia',   val:  4100000, chg: -0.5, halal: true, color: '#6E5AA6' },
    ],
    excluded: ['Bank konvensional', 'Alkohol & perjudian', 'Obligasi berbunga', 'Makanan non-halal'],
  },

  zakat: {
    nisabValue: 102000000,
    zakatableAssets: 326460300,
    due: 8161507,
    paidYtd: 3060000,
    haulProgress: 0.78,
    auto: true,
    causes: [
      { id: 1, name: 'Masjid & Musholla',    desc: 'Perawatan & operasional', icon: 'mosque', color: '#710E1F' },
      { id: 2, name: 'Santunan Anak Yatim',  desc: 'LAZISNU Indonesia',       icon: 'give',   color: '#C75C5C' },
      { id: 3, name: 'Air Bersih — Palestina',desc:'Aksi Cepat Tanggap',      icon: 'globe',  color: '#3E8FC4' },
      { id: 4, name: 'Program Buka Puasa',   desc: 'Beri makan 100 keluarga', icon: 'leaf',   color: '#BF9636' },
    ],
  },

  prayer: {
    hijri: '24 Dzulhijjah 1447',
    greg: '12 Juni 2026',
    city: 'Jakarta',
    times: [
      { name: 'Subuh',   time: '04:38' },
      { name: 'Syuruq',  time: '05:53' },
      { name: 'Dzuhur',  time: '11:54' },
      { name: 'Ashar',   time: '15:14' },
      { name: 'Maghrib', time: '17:53' },
      { name: 'Isya',    time: '19:05' },
    ],
    next: 'Ashar',
    countdown: '1j 12m',
  },
};

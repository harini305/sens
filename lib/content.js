// All facts come from docs/source-audit/03-content-inventory.md. Nothing invented.
export const contact = {
  address: 'Jl. Sukma Kesuma No.1, Banjar Tebesaya, Peliatan, Ubud, Gianyar, Bali 80571',
  phone: '+62 361 849 3328', tel: '+623618493328',
  email: 'reservations.ubud@senshotelsresorts.com',
  wa: '6282123470980', waLabel: '+62 821 2347 0980',
  map: 'https://www.google.com/maps/search/?api=1&query=-8.509668,115.268943',
  ig: 'https://www.instagram.com/senshotelubud/', fb: 'https://www.facebook.com/SenS.Ubud/',
};

export const heroSlides = [
  { src: '/img/h-facade', alt: 'The SenS Hotel facade at dusk, two carved towers either side of the entrance', pos: '50% 55%' },
  { src: '/img/h-pool', alt: 'The courtyard pool ringed by four floors of balconies', pos: '50% 60%' },
  { src: '/img/h-lobby', alt: 'The carved gold entrance of the lobby', pos: '50% 50%' },
  { src: '/img/h-wed', alt: 'A wedding reception set in the Peliatan Ballroom', pos: '50% 45%' },
];

export const pillars = [
  { id: 'rest', label: 'Rest', a: '/img/r-prem.webp', b: '/img/r-bath.webp' },
  { id: 'dine', label: 'Dine', a: '/img/y-1.webp', b: '/img/chef.webp' },
  { id: 'relax', label: 'Relax', a: '/img/spa-2.webp', b: '/img/pool.webp' },
  { id: 'meet', label: 'Meet', a: '/img/m-theatre.webp', b: '/img/m-food.webp' },
  { id: 'celebrate', label: 'Celebrate', a: '/img/w-1.webp', b: '/img/w-2.webp' },
];

export const rooms = [
  { name: 'Superior Room', img: '/img/r-sup.webp', line: 'About 22 m², king or twin beds, for two adults.',
    facts: ['22 m² · king or twin', 'Up to 2 adults · non-smoking', 'Work desk and pillow menu', 'SenS yukata bathrobes', 'High-speed Wi-Fi, cable TV, mini fridge'] },
  { name: 'Superior Plus Room', img: '/img/r-plus.webp', line: 'About 24 m² with a French-style divan daybed.',
    facts: ['24 m² · king or twin + daybed', 'Up to 3 adults', 'Ideal for small families and friends', 'Tea and coffee makers, safe', 'Room service and pillow menu'] },
  { name: 'Premium Room', img: '/img/r-prem.webp', line: 'A private balcony over the courtyard and pool.',
    facts: ['King bed · up to 2 adults', 'Private balcony', 'Free-standing bathtub', 'Day bed and yukata bathrobes', 'Premium bathroom amenities'] },
];

export const venues = [
  { id: 'yonne', name: 'Yonne Cafe & Bar', imgs: ['/img/y-1.webp', '/img/y-2.webp', '/img/y-3.webp'],
    text: 'Our signature restaurant cooks Balinese, Indonesian and international dishes in an open show kitchen. Dine in air-conditioned comfort or al fresco beside the pool, with pastries from our pastry chef.',
    hours: [['Breakfast', '07.00 – 11.00'], ['Lunch', '12.00 – 14.00'], ['Dinner', '18.00 – 23.00']] },
  { id: 'pool', name: 'Poolside', imgs: ['/img/pool-dine.webp', '/img/pool-dine2.webp', '/img/y-4.webp'],
    text: 'Simple, healthy alfresco dining and fun snacks by the water. Sip freshly squeezed juices, smoothies, iced teas and coffees as you relax and soak in the sun.',
    hours: [['Light bites', 'through the day'], ['Juices and smoothies', 'by the pool'], ['Pool', '07.00 – 21.00']] },
  { id: 'lobby', name: 'Lobby Lounge', imgs: ['/img/lobby-dine.webp', '/img/lounge.webp', '/img/menu-cover.webp'],
    text: 'A welcome drink on arrival or cocktails before dinner. The lounge is a cosy place to share the day’s adventures with friends and plan the evening ahead.',
    hours: [['Welcome drinks', 'on arrival'], ['Pre-dinner', 'cocktails'], ['Setting', 'carved lobby']] },
  { id: 'room', name: 'Room service', imgs: ['/img/room-svc.webp', '/img/r-sup.webp', '/img/y-3.webp'],
    text: 'When you would rather stay in, room service brings the flavours of our kitchen to your door, from a quiet breakfast to a late-night feast.',
    hours: [['Every day', '07.00 – 23.00'], ['Menu', 'all-day dining'], ['Where', 'your room']] },
];

export const plates = [
  { name: 'Peking in Ubud', price: 'IDR 525,000++', note: '4-course set for 2–4 persons',
    back: ['Roasted duck skin slices', 'Sautéed duck with vegetables', 'Duck fried rice, shrimps and scallops', 'Lychee jelly pudding', 'Wine pairing IDR 165,000++ a glass'] },
  { name: 'Live seafood', price: 'from IDR 115,000++', note: 'per 100 g, picked from the tank',
    back: ['Vannamei prawns IDR 115,000++', 'Barramundi IDR 115,000++', 'Grouper IDR 115,000++', 'Crab IDR 195,000++', 'Pan-seared, fried, steamed or in sauce'] },
];

export const menus = [
  ['All-day dining menu', '/menus/yonne-food.pdf'], ['Beverage menu', '/menus/yonne-beverages.pdf'],
  ['BBQ dinner', '/menus/yonne-bbq.pdf'], ['Spa price list', '/menus/spa-price-list.pdf'],
];

export const relax = [
  { id: 'spa', name: 'SenS Spa', img: '/img/spa-1.webp', small: ['/img/spa-2.webp', '/img/spa-3.webp'],
    text: 'A calm retreat with one couples treatment suite, two single suites and three foot reflexology stations. Open until 9 pm, it is the soothing end to a day of work or play in Ubud.',
    facts: [['Open', '09.00 – 21.00'], ['Merry & Milk', '120 min · IDR 750,000++']] },
  { id: 'pool', name: 'Pool', img: '/img/pool2.webp', small: ['/img/pool.webp', '/img/h-pool.webp'],
    text: 'An urban oasis in the courtyard, framed by the hotel’s balconies. Swim before breakfast, or spend the afternoon on a lounger with a fresh juice from poolside dining.',
    facts: [['Open', '07.00 – 21.00'], ['Poolside', 'juices and light bites']] },
  { id: 'gym', name: 'Gym', img: '/img/gym.webp', small: ['/img/pool.webp', '/img/courtyard.webp'],
    text: 'Keep your routine on the road with a morning run on the treadmill and a full set of machines. Because you work hard and play hard, the gym keeps the same hours as the pool.',
    facts: [['Open', '07.00 – 21.00'], ['Included', 'for every guest']] },
];

export const weddings = [
  { name: 'Balinese Wedding Blessing', price: 'IDR 18,500,000++', img: '/img/w-2.webp',
    inc: 'A Pemangku-led blessing, procession, Rindik gamelan, flower shower, bouquet and boutonniere.' },
  { name: 'Romantic Wedding Blessing', price: 'IDR 24,000,000++', img: '/img/w-4.webp',
    inc: 'Poolside ceremony under an arch, two nights in a Premium Room, romantic dinner, sparkling wine, 60-min massage.' },
  { name: 'The Intimate Celebration', price: 'IDR 32,000,000++', img: '/img/w-3.webp',
    inc: 'Poolside ceremony, two nights in a Premium Room, set dinner for 10, ten Tiffany chairs, sparkling wine.' },
  { name: 'Exquisite Wedding Reception', price: 'IDR 40,000,000++', img: '/img/w-1.webp',
    inc: 'Peliatan Ballroom with decorations, buffet for 30 guests, two-tier cake, two nights in a Premium Room.' },
];

export const offers = [
  { name: 'Season of Surprises', price: '350 door prizes', until: '2026-12-31', img: '/img/h-lobby.webp',
    inc: 'Check in 7–31 December 2026 and draw a festive prize: room stays, spa treatments or Yonne dining vouchers.' },
  { name: 'Joyful Christmas stay', price: 'IDR 4,578,000 net', until: '2026-12-24', img: '/img/r-sup.webp',
    inc: 'Two nights in a Superior Room, 24–25 December 2026, breakfast and Christmas Eve dinner with carols.' },
  { name: 'Christmas Eve dinner & carols', price: 'IDR 395,000++', until: '2026-12-24', img: '/img/y-2.webp',
    inc: 'Thursday 24 December, 7.00–9.30 PM. Festive set menu; children under 12 IDR 195,000++.' },
  { name: 'Vibrant New Year stay', price: 'IDR 4,809,000 net', until: '2026-12-31', img: '/img/r-prem.webp',
    inc: 'Two nights in a Superior Room from 31 December 2026, New Year’s Eve dinner for two and the countdown.' },
  { name: 'New Year’s Eve BBQ', price: 'IDR 420,000++', until: '2026-12-31', img: '/img/pool-dine2.webp',
    inc: 'Yonne Café, 31 December, 7.00 PM–12.30 AM. Grilled favourites and the countdown; kids IDR 225,000++.' },
  { name: 'SenSational Stay & Dine', price: 'IDR 2,789,000 net', until: '2099-12-31', img: '/img/chef.webp',
    inc: 'Two nights in a Superior Room, daily breakfast for two, a Peking Duck dinner and 25% off SenS Spa.' },
];

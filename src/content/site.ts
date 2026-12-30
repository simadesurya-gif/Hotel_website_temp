import { l } from './helpers';
import type { AboutContent, HomeContent, LocationContent, SiteSettings } from './types';

export const settings: SiteSettings = {
  name: 'Aranya Ubud',
  legalName: 'PT Aranya Ubud Hospitality',
  tagline: l(
    'Resort butik & spa di jantung Tegallalang',
    'A boutique resort & spa in the heart of Tegallalang',
  ),
  description: l(
    'Aranya Ubud adalah resort butik dengan 27 suite dan vila pribadi di Tegallalang, Ubud — infinity pool menghadap lembah, restoran farm-to-table, spa, dan paviliun yoga di tepi sungai.',
    'Aranya Ubud is a boutique resort of 27 private suites and villas in Tegallalang, Ubud — a valley-facing infinity pool, farm-to-table restaurant, spa, and riverside yoga pavilion.',
  ),
  starRating: 5,
  address: {
    line1: 'Jl. Raya Tegallalang, Banjar Sapat',
    line2: 'Tegallalang',
    city: 'Ubud',
    region: 'Bali',
    postalCode: '80561',
    country: 'Indonesia',
  },
  coordinates: { lat: -8.4352, lng: 115.2792 },
  phone: '+62 361 900 1234',
  whatsapp: '6281234567890',
  email: 'hello@aranyaubud.com',
  reservationsEmail: 'reservations@aranyaubud.com',
  checkIn: '14:00',
  checkOut: '12:00',
  socials: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    tripadvisor: 'https://www.tripadvisor.com/',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Tegallalang%2C%20Ubud%2C%20Bali&t=&z=13&ie=UTF8&iwloc=&output=embed',
};

export const home: HomeContent = {
  hero: {
    kicker: l('Ubud, Bali — Resort butik & spa', 'Ubud, Bali — Boutique resort & spa'),
    title: l('Hening yang hidup di jantung Ubud.', 'Where the jungle breathes with you.'),
    subtitle: l(
      'Dua puluh tujuh suite dan vila pribadi di antara sawah Tegallalang dan lembah Sungai Petanu — tempat pagi dimulai dengan yoga, dan malam ditutup dengan gemericik air.',
      'Twenty-seven private suites and villas between the rice terraces of Tegallalang and the Petanu river valley — where mornings begin with yoga and evenings end with the sound of water.',
    ),
    image: '/images/hero.jpg',
    alt: l(
      'Kolam infinity Aranya Ubud menghadap hutan tropis di lembah Tegallalang',
      'The infinity pool at Aranya Ubud overlooking the tropical forest of the Tegallalang valley',
    ),
  },
  intro: {
    kicker: l('Selamat datang di Aranya', 'Welcome to Aranya'),
    title: l(
      'Sebuah tempat berlindung di antara sawah dan lembah sungai.',
      'A sanctuary between the rice terraces and the river valley.',
    ),
    body: l(
      "Aranya berarti 'hutan' dalam bahasa Sanskerta. Di atas lahan dua hektar yang menuruni lembah Sungai Petanu, kami membangun tempat yang tidak berusaha mengalahkan alam — melainkan menyatu dengannya.\n\nSetiap suite dan vila dirancang dengan batu paras lokal, kayu jati daur ulang, dan sentuhan tangan pengrajin Desa Tegallalang. Pagi hari diisi kabut yang perlahan naik dari lembah; sore hari milik cahaya keemasan di atas sawah.",
      "Aranya means 'forest' in Sanskrit. On two hectares sloping down to the Petanu river valley, we built a place that does not try to outshine nature — it settles into it.\n\nEvery suite and villa is shaped by local paras stone, reclaimed teak, and the hands of craftspeople from Tegallalang village. Mornings belong to the mist rising from the valley; afternoons to the golden light across the rice fields.",
    ),
    image: {
      src: '/images/about.jpg',
      alt: l(
        'Arsitektur resort Aranya dengan batu dan kayu di tengah pepohonan tropis',
        'Aranya’s stone-and-timber architecture nestled among tropical trees',
      ),
    },
    accentImage: {
      src: '/images/pool.jpg',
      alt: l(
        'Kolam renang tanpa tepi dengan payung dan kursi santai',
        'An infinity pool edge lined with loungers and parasols',
      ),
    },
    bulletPoints: [
      l('Sarapan lokal farm-to-table setiap hari', 'Daily farm-to-table breakfast'),
      l('Antar-jemput gratis ke pusat Ubud', 'Complimentary shuttle to central Ubud'),
      l('Wi-Fi serat optik di seluruh area', 'Fibre-optic Wi-Fi throughout the resort'),
      l('Concierge 24 jam untuk merancang hari Anda', '24-hour concierge to shape your days'),
    ],
  },
  stats: [
    { value: '27', label: l('Suite & vila pribadi', 'Private suites & villas') },
    { value: '2 ha', label: l('Taman tropis di tepi lembah', 'Tropical gardens above the valley') },
    { value: '5′', label: l('Jalan kaki ke sawah Tegallalang', 'Walk to Tegallalang terraces') },
    { value: '4.9', label: l('Rating tamu dari 1.240 ulasan', 'Guest rating from 1,240 reviews') },
  ],
  pillars: {
    kicker: l('Lebih dari sekadar menginap', 'More than a place to stay'),
    title: l('Tiga cara untuk merasakan Aranya.', 'Three ways to feel Aranya.'),
    items: [
      {
        icon: 'flower',
        title: l('Spa & Kebugaran', 'Spa & Wellness'),
        text: l(
          'Paviliun spa di tepi sungai, yoga saat matahari terbit, dan kolam infinity yang menyatu dengan cakrawala hutan.',
          'Riverside spa pavilions, sunrise yoga, and an infinity pool that dissolves into the forest horizon.',
        ),
        image: '/images/spa.jpg',
        href: '/facilities',
      },
      {
        icon: 'utensils',
        title: l('Kuliner Nusantara', 'Nusantara Dining'),
        text: l(
          'Dari pasar pagi Tegallalang ke piring Anda — masakan Indonesia yang jujur, dengan 80% bahan dari petani dalam radius 10 km.',
          'From the morning market of Tegallalang to your plate — honest Indonesian cooking, with 80% of ingredients from farmers within 10 km.',
        ),
        image: '/images/dining.jpg',
        href: '/dining',
      },
      {
        icon: 'compass',
        title: l('Perjalanan Lokal', 'Local Journeys'),
        text: l(
          'Berjalan menyusuri sawah sebelum desa terbangun, belajar memasak bersama Chef Wayan, atau mengunjungi pura air yang sakral.',
          'Walk the terraces before the village wakes, cook with Chef Wayan, or visit sacred water temples with our guide.',
        ),
        image: '/images/experiences-rice.jpg',
        href: '/experiences',
      },
    ],
  },
  roomsSection: {
    kicker: l('Tempat tinggal Anda', 'Your stay'),
    title: l('Suite & vila yang membuka diri pada alam.', 'Suites and villas that open to the wild.'),
    body: l(
      'Setiap kamar memiliki teras pribadi, perlengkapan mandi buatan lokal, dan pemandangan yang berubah mengikuti kabut pagi.',
      'Every room has a private terrace, locally made bath rituals, and a view that shifts with the morning mist.',
    ),
  },
  diningTeaser: {
    kicker: l('Makan malam di Sarwa', 'Dinner at Sarwa'),
    title: l('Rasa Indonesia yang tumbuh di halaman sendiri.', 'Indonesian flavours grown in our own backyard.'),
    body: l(
      'Sarwa mengambil bahan dari kebun dapur kami dan petani Tegallalang, lalu memasaknya dengan teknik tradisional dan sentuhan modern. Duduk di teras kayu saat senja, dan biarkan lampu kuning menyala satu per satu.',
      'Sarwa sources from our kitchen garden and Tegallalang farmers, then cooks with traditional technique and a modern hand. Sit on the timber terrace at dusk and watch the amber lamps come on one by one.',
    ),
    image: {
      src: '/images/dining-breakfast.jpg',
      alt: l(
        'Sarapan mengambang di kolam vila dengan pemandangan hijau',
        'A floating breakfast in a villa pool surrounded by greenery',
      ),
    },
    hours: l('Sarapan 07.00–10.30 · Makan malam 18.00–22.30', 'Breakfast 7:00–10:30 am · Dinner 6:00–10:30 pm'),
  },
  journalTeaser: {
    kicker: l('Jurnal', 'Journal'),
    title: l('Catatan dari Ubud.', 'Notes from Ubud.'),
  },
  cta: {
    kicker: l('Pesan langsung, dapatkan harga terbaik', 'Book direct for our best rate'),
    title: l('Surga kecil Anda menanti.', 'Your small paradise is waiting.'),
    body: l(
      'Harga terbaik dijamin saat memesan melalui situs resmi kami. Tim reservasi siap membantu merancang perjalanan Anda.',
      'Best rate guaranteed when you book through our official website. Our reservations team is happy to help shape your journey.',
    ),
    image: '/images/hero-2.jpg',
  },
};

export const about: AboutContent = {
  intro: {
    kicker: l('Tentang kami', 'About us'),
    title: l('Kami membangun Aranya untuk menjadi tempat kembali.', 'We built Aranya to be a place to return to.'),
    body: l(
      'Berdiri di atas bekas kebun keluarga di Tegallalang, Aranya dibuka pada 2019 dengan satu keyakinan sederhana: kemewahan sejati adalah ruang untuk bernapas.',
      'Set on a former family garden in Tegallalang, Aranya opened in 2019 with one simple belief: true luxury is room to breathe.',
    ),
  },
  story: {
    title: l('Dari kebun keluarga menjadi tempat berlindung', 'From a family garden to a sanctuary'),
    body: l(
      'Ibu Wayan Arini menanam padi, kopi, dan frangipani di tanah keluarga ini selama lebih dari tiga puluh tahun. Ketika putranya, Gede, kembali dari Melbourne dengan ide membangun penginapan kecil, ia mengajukan satu syarat: tidak ada pohon dewasa yang ditebang, dan setiap bangunan harus menghadap lembah, bukan menghalanginya.\n\nAranya tumbuh perlahan — dua vila pada tahun pertama, lalu suite, kolam, dan paviliun spa. Hingga hari ini, dapur kami masih mengambil hasil dari kebun yang sama, dan sebagian besar tim kami adalah tetangga yang tumbuh bersama tanah ini.\n\nKami percaya bahwa keramahan Bali bukan sebuah layanan, melainkan cara hidup. Itulah yang ingin kami bagikan kepada setiap tamu yang melewati gerbang kami.',
      'Ibu Wayan Arini grew rice, coffee, and frangipani on this family land for more than thirty years. When her son Gede returned from Melbourne with the idea of building a small guesthouse, she set one condition: no mature tree would be felled, and every building would face the valley rather than block it.\n\nAranya grew slowly — two villas in the first year, then suites, the pool, and the spa pavilion. To this day our kitchen still draws from the same garden, and most of our team are neighbours who grew up with this land.\n\nWe believe Balinese hospitality is not a service but a way of living. That is what we hope to share with every guest who passes through our gate.',
    ),
  },
  values: [
    {
      icon: 'leaf',
      title: l('Berakar pada tempat ini', 'Rooted here'),
      text: l(
        'Tujuh puluh persen tim kami berasal dari Tegallalang, dan hampir semua material bangunan dibeli dari pengrajin di Gianyar.',
        'Seventy percent of our team comes from Tegallalang, and nearly every building material was bought from artisans in Gianyar.',
      ),
    },
    {
      icon: 'heart',
      title: l('Keramahan yang tulus', 'Genuine care'),
      text: l(
        'Kami mengingat nama Anda, cara Anda minum kopi, dan sudut kolam favorit Anda saat matahari terbenam.',
        'We remember your name, how you take your coffee, and your favourite corner of the pool at sunset.',
      ),
    },
    {
      icon: 'sprout',
      title: l('Bertumbuh dengan lembut', 'Growing gently'),
      text: l(
        'Kompos dari dapur, stasiun isi ulang air, dan kebijakan tanpa plastik sekali pakai di seluruh area resort.',
        'Kitchen compost, filtered water refill stations, and a no-single-use-plastic policy across the resort.',
      ),
    },
    {
      icon: 'sparkles',
      title: l('Keindahan dalam kesederhanaan', 'Beauty in simplicity'),
      text: l(
        'Kami merancang dengan batu, kayu, dan cahaya alami — tidak lebih dari yang dibutuhkan untuk membuat Anda merasa pulang.',
        'We design with stone, timber, and natural light — nothing more than what it takes to make you feel at home.',
      ),
    },
  ],
  image: {
    src: '/images/about.jpg',
    alt: l(
      'Bangunan resort Aranya Ubud dengan batu dan kayu di antara pohon tropis',
      'Aranya Ubud’s stone and timber buildings among tropical trees',
    ),
  },
  imageSecondary: {
    src: '/images/room-garden-deluxe-2.jpg',
    alt: l('Interior kamar Garden Deluxe dengan cahaya hangat', 'The warm interior of a Garden Deluxe room'),
  },
};

export const location: LocationContent = {
  intro: {
    kicker: l('Lokasi', 'Location'),
    title: l('Tersembunyi, tetapi mudah dijangkau.', 'Hidden, yet easy to reach.'),
    body: l(
      'Aranya berada di Jalan Raya Tegallalang, sekitar 20 menit dari pusat Ubud dan 75 menit dari Bandara Internasional I Gusti Ngurah Rai. Kami menyediakan antar-jemput gratis ke pusat Ubud setiap hari.',
      'Aranya sits on Jalan Raya Tegallalang, about 20 minutes from central Ubud and 75 minutes from I Gusti Ngurah Rai International Airport. We run a complimentary shuttle to central Ubud every day.',
    ),
  },
  distanceNotes: [
    { label: l('Dari Bandara Ngurah Rai', 'From Ngurah Rai Airport'), value: l('± 75 menit', 'approx. 75 min') },
    { label: l('Dari pusat Ubud', 'From central Ubud'), value: l('± 20 menit', 'approx. 20 min') },
    { label: l('Ke sawah Tegallalang', 'To Tegallalang terraces'), value: l('± 5 menit jalan kaki', 'approx. 5 min walk') },
    { label: l('Ke Pelabuhan Sanur', 'To Sanur Harbour'), value: l('± 60 menit', 'approx. 60 min') },
  ],
  nearby: [
    {
      name: l('Sawah Bertingkat Tegallalang', 'Tegallalang Rice Terrace'),
      category: l('Alam', 'Nature'),
      distance: '2,5 km',
      travel: l('5 menit berkendara', '5 min drive'),
    },
    {
      name: l('Pura Tirta Empul', 'Tirta Empul Water Temple'),
      category: l('Budaya', 'Culture'),
      distance: '8 km',
      travel: l('20 menit berkendara', '20 min drive'),
    },
    {
      name: l('Pasar Seni Ubud', 'Ubud Art Market'),
      category: l('Belanja', 'Shopping'),
      distance: '9 km',
      travel: l('25 menit berkendara', '25 min drive'),
    },
    {
      name: l('Mandala Suci Wenara Wana', 'Sacred Monkey Forest Sanctuary'),
      category: l('Alam', 'Nature'),
      distance: '10 km',
      travel: l('25 menit berkendara', '25 min drive'),
    },
    {
      name: l('Campuhan Ridge Walk', 'Campuhan Ridge Walk'),
      category: l('Alam', 'Nature'),
      distance: '11 km',
      travel: l('30 menit berkendara', '30 min drive'),
    },
    {
      name: l('Air Terjun Tegenungan', 'Tegenungan Waterfall'),
      category: l('Alam', 'Nature'),
      distance: '16 km',
      travel: l('35 menit berkendara', '35 min drive'),
    },
    {
      name: l('Desa Penglipuran', 'Penglipuran Village'),
      category: l('Budaya', 'Culture'),
      distance: '30 km',
      travel: l('55 menit berkendara', '55 min drive'),
    },
    {
      name: l('Tirta Gangga', 'Tirta Gangga'),
      category: l('Budaya', 'Culture'),
      distance: '38 km',
      travel: l('70 menit berkendara', '70 min drive'),
    },
  ],
  transport: [
    {
      icon: 'car',
      title: l('Antar-jemput bandara', 'Airport transfer'),
      text: l(
        'Mobil pribadi dengan sopir berbahasa Inggris dan air mineral. Rp 650.000 per jalan untuk maksimal 4 tamu; hubungi kami untuk minibus.',
        'A private car with an English-speaking driver and bottled water. IDR 650,000 each way for up to 4 guests; contact us for a minibus.',
      ),
    },
    {
      icon: 'shuttle',
      title: l('Shuttle ke pusat Ubud', 'Ubud shuttle'),
      text: l(
        'Berangkat setiap hari pukul 09.00, 12.00, dan 16.00, kembali pukul 13.00, 17.00, dan 21.00. Gratis untuk tamu yang menginap.',
        'Departs daily at 9:00 am, 12:00 noon, and 4:00 pm; returns at 1:00 pm, 5:00 pm, and 9:00 pm. Complimentary for in-house guests.',
      ),
    },
    {
      icon: 'compass',
      title: l('Sopir pribadi seharian', 'Private driver for a day'),
      text: l(
        'Rancang rute Anda sendiri bersama sopir kami. Rp 950.000 untuk 10 jam, termasuk bahan bakar dan parkir.',
        'Design your own route with one of our drivers. IDR 950,000 for 10 hours, including fuel and parking.',
      ),
    },
  ],
};

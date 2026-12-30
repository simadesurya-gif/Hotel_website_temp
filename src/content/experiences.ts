import { l } from './helpers';
import type { Experience } from './types';

export const experiences: Experience[] = [
  {
    slug: 'rice-terrace-walk',
    name: l('Jalan Pagi di Sawah Tegallalang', 'Tegallalang Rice Terrace Walk'),
    summary: l(
      'Berjalanlah bersama pemandu lokal sebelum desa terbangun, saat kabut masih menggantung di pematang sawah.',
      'Walk with a local guide before the village wakes, while mist still hangs over the terrace ridges.',
    ),
    description: l(
      'Kami berangkat pukul 06.30 dari lobi, saat udara masih sejuk dan suara katak belum tergantikan oleh mesin. Pemandu kami, salah satu petani di Banjar Sapat, akan menjelaskan sistem irigasi subak yang telah menjaga sawah ini selama berabad-abad.\n\nPerjalanan sekitar dua jam melewati pematang sempit, kebun kelapa, dan warung kecil tempat kami berhenti untuk kopi Bali dan pisang goreng. Jalan menanjak ringan; sandal gunung disarankan.',
      'We leave the lobby at 6:30 am, while the air is still cool and the frogs have not yet given way to engines. Our guide, one of the farmers of Banjar Sapat, explains the subak irrigation system that has cared for these terraces for centuries.\n\nThe two-hour route follows narrow ridges, coconut groves, and a tiny warung where we stop for Balinese coffee and fried banana. The walk is gently uphill; walking sandals are recommended.',
    ),
    duration: l('2 jam · berangkat 06.30', '2 hours · departs 6:30 am'),
    price: l('Gratis untuk tamu yang menginap', 'Complimentary for in-house guests'),
    image: '/images/experiences-rice.jpg',
    imageAlt: l('Sawah bertingkat Tegallalang di pagi hari', 'The Tegallalang rice terraces in the morning'),
    highlights: [
      l('Didampingi petani lokal', 'Led by a local farmer'),
      l('Maksimal 8 tamu per kelompok', 'Maximum 8 guests per group'),
      l('Termasuk kopi Bali di warung', 'Includes Balinese coffee at a warung'),
      l('Tersedia setiap hari, cuaca cerah', 'Available daily, weather permitting'),
    ],
  },
  {
    slug: 'cooking-masterclass',
    name: l('Kelas Memasak Bali bersama Chef Wayan', 'Balinese Cooking Masterclass with Chef Wayan'),
    summary: l(
      'Dari pasar pagi Tegallalang ke dapur terbuka Sarwa: belanja, menumbuk sambal, dan makan siang hasil masakan Anda sendiri.',
      'From the morning market of Tegallalang to Sarwa’s open kitchen: shop, pound sambal, and enjoy the lunch you cooked yourself.',
    ),
    description: l(
      'Hari dimulai dengan berbelanja di pasar pagi bersama Chef Wayan, memilih sayuran, rempah, dan ikan segar sambil belajar menawar dengan bahasa Bali yang sopan. Kembali di dapur terbuka Sarwa, Anda akan menumbuk bumbu di cobek batu, membungkus pepes di daun pisang, dan memanggang sate lilit di atas arang.\n\nKelas berakhir dengan makan siang bersama di teras, lengkap dengan resep untuk dibawa pulang. Tersedia pilihan menu vegetarian dan bebas gluten.',
      'The day begins with a market visit alongside Chef Wayan, choosing vegetables, spices, and fresh fish while learning to bargain in polite Balinese. Back in Sarwa’s open kitchen, you will pound spices in a stone mortar, wrap pepes in banana leaf, and grill sate lilit over charcoal.\n\nThe class ends with a shared lunch on the terrace and a recipe booklet to take home. Vegetarian and gluten-free menus are available.',
    ),
    duration: l('4 jam · pukul 08.00–12.00', '4 hours · 8:00 am–12:00 noon'),
    price: l('Mulai Rp 750.000 per orang', 'From IDR 750,000 per person'),
    image: '/images/experiences-cooking.jpg',
    imageAlt: l('Kelas memasak Bali dengan rempah dan cobek tradisional', 'A Balinese cooking class with spices and a traditional mortar'),
    highlights: [
      l('Belanja di pasar pagi Tegallalang', 'Morning market visit in Tegallalang'),
      l('Maksimal 6 peserta', 'Maximum 6 participants'),
      l('Makan siang & buku resep', 'Lunch & recipe booklet included'),
      l('Pilihan vegetarian & bebas gluten', 'Vegetarian & gluten-free options'),
    ],
  },
  {
    slug: 'water-temple-journey',
    name: l('Ziarah Pura Air & Penyamabhyan', 'Sacred Water Temple Journey'),
    summary: l(
      'Setengah hari menyusuri Pura Tirta Empul dan Gunung Kawi bersama pemandu yang memahami adat dan sejarahnya.',
      'A half-day journey through Tirta Empul and Gunung Kawi with a guide who knows their ritual and history.',
    ),
    description: l(
      'Perjalanan dimulai setelah sarapan menuju Pura Tirta Empul, tempat umat Hindu Bali melakukan melukat — penyucian diri di bawah empat belas pancuran air suci. Pemandu kami akan memandu Anda berpakaian sarung dan kamen, menjelaskan tata cara, serta memberi ruang untuk berdoa atau sekadar merenung.\n\nLanjut ke Gunung Kawi Sebatu, kompleks pura air yang lebih tenang dengan kolam ikan koi dan taman anggrek. Perjalanan kembali ke Aranya sekitar pukul 13.00.',
      'The journey starts after breakfast at Tirta Empul, where Balinese Hindus perform melukat — purification beneath fourteen spouts of holy water. Our guide helps you into a sarong and kamen, explains the etiquette, and leaves room for prayer or quiet reflection.\n\nWe continue to Gunung Kawi Sebatu, a quieter water temple with koi ponds and an orchid garden, returning to Aranya around 1:00 pm.',
    ),
    duration: l('5 jam · pukul 08.00–13.00', '5 hours · 8:00 am–1:00 pm'),
    price: l('Mulai Rp 650.000 per orang', 'From IDR 650,000 per person'),
    image: '/images/experiences-temple.jpg',
    imageAlt: l('Pura Bali dengan arsitektur batu dan payung tradisional', 'A Balinese temple with stone architecture and traditional umbrellas'),
    highlights: [
      l('Pemandu berbahasa Inggris & Jepang', 'English- & Japanese-speaking guide'),
      l('Sarung & kamen dipinjamkan', 'Sarong & kamen provided'),
      l('Maksimal 6 tamu', 'Maximum 6 guests'),
      l('Termasuk air minum & tiket masuk', 'Includes water & entrance fees'),
    ],
  },
  {
    slug: 'waterfall-trek',
    name: l('Trekking Air Terjun Tibumana & Tegenungan', 'Tibumana & Tegenungan Waterfall Trek'),
    summary: l(
      'Hari penuh air, batu, dan hutan: dua air terjun, satu pura tersembunyi, dan makan siang di tepi sungai.',
      'A day of water, stone, and forest: two waterfalls, one hidden temple, and lunch beside the river.',
    ),
    description: l(
      'Air Terjun Tibumana adalah rahasia yang paling kami sukai — tirai air setinggi dua puluh meter yang jatuh ke kolam hijau jernih, dapat dicapai melalui jalan setapak di antara pohon kelapa. Setelah berenang, kami melanjutkan ke Air Terjun Tegenungan yang lebih besar dan ramai, lalu makan siang di warung tepi sungai yang dikelola keluarga setempat.\n\nTrekking melibatkan tangga dan jalan berbatu; sepatu yang nyaman wajib. Bawa baju ganti dan kantong plastik untuk pakaian basah.',
      'Tibumana Waterfall is our favourite secret — a twenty-metre curtain falling into a clear green pool, reached by a footpath through coconut palms. After a swim, we move on to the bigger, livelier Tegenungan Waterfall, then lunch at a family-run riverside warung.\n\nThe trek involves stairs and rocky paths; sturdy shoes are essential. Bring a change of clothes and a bag for wet items.',
    ),
    duration: l('7 jam · pukul 08.30–15.30', '7 hours · 8:30 am–3:30 pm'),
    price: l('Mulai Rp 800.000 per orang', 'From IDR 800,000 per person'),
    image: '/images/experiences-waterfall.jpg',
    imageAlt: l('Air terjun di tengah hutan tropis Bali', 'A waterfall in the middle of a Balinese tropical forest'),
    highlights: [
      l('Mobil pribadi dengan AC', 'Private air-conditioned car'),
      l('Tiket masuk & makan siang', 'Entrance fees & lunch included'),
      l('Maksimal 4 tamu per mobil', 'Maximum 4 guests per car'),
      l('Jalan kaki ringan–sedang', 'Easy-to-moderate walking'),
    ],
  },
  {
    slug: 'sunrise-yoga-jamu',
    name: l('Yoga Matahari Terbit & Cicip Jamu', 'Sunrise Yoga & Jamu Tasting'),
    summary: l(
      'Satu setengah jam untuk memulai hari dengan lembut: pernapasan, gerakan, dan segelas jamu hangat di tepi sungai.',
      'Ninety minutes to start the day gently: breath, movement, and a glass of warm jamu beside the river.',
    ),
    description: l(
      'Saat matahari pertama menyentuh puncak pohon di seberang Sungai Petanu, kami berkumpul di paviliun bambu untuk sesi yoga yang lambat dan membumi. Guru kami menyesuaikan gerakan untuk semua tingkat, termasuk pemula dan tamu yang baru tiba setelah penerbangan panjang.\n\nSetelah savasana, kami mencicipi tiga jenis jamu — kunyit asam, beras kencur, dan temulawak — sambil berbincang tentang manfaatnya dalam tradisi Bali.',
      'As the first sun touches the treetops across the Petanu River, we gather in the bamboo pavilion for a slow, grounding yoga session. Our teacher adapts the practice for every level, including beginners and guests who have just stepped off a long flight.\n\nAfter savasana, we taste three jamu — turmeric tamarind, rice kencur, and temulawak — and talk about their place in Balinese tradition.',
    ),
    duration: l('90 menit · setiap hari pukul 07.00', '90 minutes · daily at 7:00 am'),
    price: l('Gratis untuk tamu yang menginap', 'Complimentary for in-house guests'),
    image: '/images/yoga.jpg',
    imageAlt: l('Paviliun yoga terbuka saat pagi hari', 'An open-air yoga pavilion in the morning'),
    highlights: [
      l('Cocok untuk pemula', 'Suitable for beginners'),
      l('Matras & perlengkapan disediakan', 'Mats & props provided'),
      l('Cicip tiga jenis jamu', 'Tasting of three jamu'),
      l('Sesi privat tersedia — Rp 450.000', 'Private session available — IDR 450,000'),
    ],
  },
];

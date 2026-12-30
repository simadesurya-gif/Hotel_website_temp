import { l } from './helpers';
import type { Facility } from './types';

export const facilities: Facility[] = [
  {
    slug: 'infinity-pool',
    name: l('Infinity Pool', 'Infinity Pool'),
    category: 'leisure',
    icon: 'pool',
    description: l(
      'Kolam tanpa tepi sepanjang 28 meter yang tampak menyatu dengan cakrawala hutan. Airnya dihangatkan setiap pagi, dan dari sisi barat Anda bisa menyaksikan matahari terbenam di balik lembah.\n\nDua gazebo menghadap lembah dapat dipesan untuk siang hari, lengkap dengan handuk, air minum isi ulang, dan pelayan yang datang saat Anda melambaikan tangan.',
      'A 28-metre infinity pool that seems to pour into the forest horizon. The water is warmed each morning, and from the western edge you can watch the sun set behind the valley.\n\nTwo valley-facing gazebos can be reserved for the day, complete with towels, refillable water, and an attendant who appears when you raise a hand.',
    ),
    hours: l('Setiap hari, 07.00–19.00', 'Daily, 7:00 am–7:00 pm'),
    image: '/images/pool.jpg',
    imageAlt: l('Kolam infinity dengan kursi santai dan pepohonan tropis', 'Infinity pool with sun loungers and tropical trees'),
    features: [
      l('Panjang 28 meter dengan kedalaman 1,2–1,6 m', '28 metres long, 1.2–1.6 m deep'),
      l('Gazebo lembah untuk dipesan (gratis)', 'Valley gazebos to reserve (complimentary)'),
      l('Handuk & air minum isi ulang', 'Towels & refillable water'),
      l('Ramah anak dengan area dangkal', 'Family-friendly with a shallow section'),
    ],
  },
  {
    slug: 'aranya-spa',
    name: l('Aranya Spa', 'Aranya Spa'),
    category: 'wellness',
    icon: 'flower',
    description: l(
      'Empat paviliun perawatan di tepi sungai, dibangun dari batu paras dan kayu ulin, tempat tubuh Anda perlahan melupakan perjalanan. Terapis kami dilatih dalam teknik Bali tradisional dan menggunakan ramuan dari Kebun Jamu Aranya.\n\nSetiap perawatan dimulai dengan rendaman kaki air hangat dan teh rosella, lalu berlanjut ke pijat, lulur, atau terapi batu hangat. Reservasi disarankan 24 jam sebelumnya, terutama pada sore hari.',
      'Four riverside treatment pavilions of paras stone and ironwood, where the body slowly forgets the journey. Our therapists are trained in traditional Balinese technique and work with botanicals from Aranya’s Jamu Garden.\n\nEvery treatment begins with a warm foot soak and rosella tea, then moves into massage, exfoliation, or warm-stone therapy. Booking 24 hours ahead is recommended, especially for late afternoons.',
    ),
    hours: l('Setiap hari, 09.00–21.00', 'Daily, 9:00 am–9:00 pm'),
    image: '/images/spa.jpg',
    imageAlt: l('Perawatan spa Bali dengan kain dan bunga tropis', 'A Balinese spa treatment with fabrics and tropical flowers'),
    features: [
      l('Pijat khas Aranya 90 menit — Rp 1.150.000', 'Signature Aranya massage, 90 min — IDR 1,150,000'),
      l('Lulur & mandi bunga 60 menit — Rp 950.000', 'Body scrub & flower bath, 60 min — IDR 950,000'),
      l('Terapi untuk dua orang di paviliun lembah', 'Couples therapy in a valley pavilion'),
      l('Ramuan dari Kebun Jamu kami sendiri', 'Botanicals from our own Jamu Garden'),
    ],
  },
  {
    slug: 'riverside-yoga',
    name: l('Riverside Yoga Pavilion', 'Riverside Yoga Pavilion'),
    category: 'wellness',
    icon: 'sunrise',
    description: l(
      'Paviliun bambu terbuka di atas bebatuan Sungai Petanu, tempat suara air menjadi musik latar. Sesi pagi difokuskan pada pernapasan dan peregangan lembut, sementara sesi sore lebih pelan — yin, yoga nidra, dan sound healing dengan singing bowl.\n\nMatras, bantal, dan selimut tersedia. Semua tamu yang menginap dipersilakan bergabung; tidak perlu pengalaman sebelumnya.',
      'An open bamboo pavilion above the rocks of the Petanu River, where the sound of water becomes the backing track. Morning sessions focus on breath and gentle movement, while afternoons slow down — yin, yoga nidra, and sound healing with singing bowls.\n\nMats, bolsters, and blankets are provided. All in-house guests are welcome; no prior experience is needed.',
    ),
    hours: l('Setiap hari, 07.00 & 17.00', 'Daily, 7:00 am & 5:00 pm'),
    image: '/images/yoga.jpg',
    imageAlt: l('Paviliun yoga terbuka di tengah pepohonan hijau', 'An open-air yoga pavilion surrounded by greenery'),
    features: [
      l('Sesi pagi 60 menit — gratis untuk tamu', '60-minute morning class — complimentary for guests'),
      l('Sound healing setiap Selasa & Jumat', 'Sound healing every Tuesday & Friday'),
      l('Kelas privat dapat diatur', 'Private classes can be arranged'),
      l('Matras & perlengkapan tersedia', 'Mats & props provided'),
    ],
  },
  {
    slug: 'fitness-pavilion',
    name: l('Fitness Pavilion', 'Fitness Pavilion'),
    category: 'wellness',
    icon: 'dumbbell',
    description: l(
      'Ruang kebugaran beratap terbuka dengan peralatan kayu dan besi tempa buatan lokal, menghadap taman. Cukup untuk latihan pagi yang lengkap: treadmill, sepeda statis, barbel, kettlebell, dan area fungsional untuk yoga atau pilates.\n\nAkses menggunakan kartu kamar Anda, 24 jam sehari. Handuk dan air minum tersedia di stasiun isi ulang.',
      'An open-sided fitness pavilion with locally made timber and iron equipment, overlooking the garden. Enough for a complete morning session: treadmill, stationary bike, free weights, kettlebells, and a functional area for yoga or pilates.\n\nAccess with your room key, 24 hours a day. Towels and drinking water are available at the refill station.',
    ),
    hours: l('Buka 24 jam dengan kartu kamar', 'Open 24 hours with your room key'),
    image: '/images/facility-fitness.jpg',
    imageAlt: l('Peralatan kebugaran di paviliun fitness terbuka', 'Fitness equipment in an open-air pavilion'),
    features: [
      l('Treadmill, sepeda statis, dan free weights', 'Treadmill, stationary bike, and free weights'),
      l('Kettlebell 4–24 kg', 'Kettlebells from 4–24 kg'),
      l('Area fungsional untuk yoga & pilates', 'Functional area for yoga & pilates'),
      l('Handuk & air minum isi ulang', 'Towels & refillable water'),
    ],
  },
  {
    slug: 'library-lounge',
    name: l('Library & Lounge', 'Library & Lounge'),
    category: 'leisure',
    icon: 'book',
    description: l(
      'Ruang baca beratap tinggi dengan rak kayu berisi buku tentang Bali, arsitektur, botani, dan sastra Indonesia — sebagian bisa dipinjam selama Anda menginap. Kopi, teh, dan kue kecil tersedia sepanjang hari tanpa biaya.\n\nPada sore hari, lounge menjadi tempat favorit untuk bermain catur, menulis kartu pos, atau sekadar berbincang dengan tamu lain di depan perapian.',
      'A double-height reading room with timber shelves of books on Bali, architecture, botany, and Indonesian literature — some of which you may borrow during your stay. Coffee, tea, and small cakes are available all day at no charge.\n\nIn the late afternoon, the lounge becomes the favourite spot for chess, postcards, or a conversation by the fireplace.',
    ),
    hours: l('Setiap hari, 07.00–23.00', 'Daily, 7:00 am–11:00 pm'),
    image: '/images/facility-library.jpg',
    imageAlt: l('Ruang baca yang nyaman dengan rak buku kayu dan kursi empuk', 'A cosy reading room with timber bookshelves and soft chairs'),
    features: [
      l('Buku tentang Bali, seni, dan sastra', 'Books on Bali, art, and literature'),
      l('Kopi, teh, dan kue sepanjang hari', 'Coffee, tea, and cakes all day'),
      l('Papan catur & permainan meja', 'Chess & board games'),
      l('Perapian di malam yang sejuk', 'Fireplace on cool evenings'),
    ],
  },
  {
    slug: 'resort-shuttle',
    name: l('Shuttle & Concierge', 'Shuttle & Concierge'),
    category: 'services',
    icon: 'shuttle',
    description: l(
      'Tim concierge kami hadir 24 jam di lobi untuk membantu apa pun: memesan meja makan, mengatur sopir, mengambil paket, mencetak papan naik, hingga merencanakan pernikahan kecil di tepi lembah.\n\nShuttle gratis berangkat ke pusat Ubud tiga kali sehari, dan antar-jemput bandara dapat dipesan dengan mobil pribadi.',
      'Our concierge team is in the lobby around the clock: reserving dinner tables, arranging drivers, receiving parcels, printing boarding passes, or planning a small valley-side wedding.\n\nA complimentary shuttle leaves for central Ubud three times a day, and airport transfers can be booked in a private car.',
    ),
    hours: l('Concierge 24 jam · Shuttle 09.00, 12.00, 16.00', 'Concierge 24 hours · Shuttle 9:00 am, 12:00 noon, 4:00 pm'),
    image: '/images/hero-2.jpg',
    imageAlt: l('Mobil tamu resort terparkir di antara pohon palm', 'Resort guest car parked among palm trees'),
    features: [
      l('Shuttle gratis ke pusat Ubud', 'Complimentary shuttle to central Ubud'),
      l('Antar-jemput bandara dengan mobil pribadi', 'Private-car airport transfers'),
      l('Penitipan bagasi & check-in awal', 'Luggage storage & early check-in when available'),
      l('Concierge berbahasa Indonesia, Inggris, dan Jepang', 'Concierge in Indonesian, English, and Japanese'),
    ],
  },
];

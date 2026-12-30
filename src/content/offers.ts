import { l } from './helpers';
import type { Offer } from './types';

export const offers: Offer[] = [
  {
    slug: 'romantic-escape',
    title: l('Romantic Escape', 'Romantic Escape'),
    summary: l(
      'Dua malam di Jungle Suite, makan malam berdua di gazebo lembah, dan sarapan mengambang di kolam pribadi.',
      'Two nights in a Jungle Suite, dinner for two in a valley gazebo, and a floating breakfast in a private pool.',
    ),
    description: l(
      'Untuk pasangan yang ingin merayakan sesuatu — atau tidak merayakan apa pun selain kebersamaan. Paket ini mencakup dua malam di Jungle Suite, makan malam lima hidangan berdua di gazebo tepi lembah, pijat Bali 60 menit untuk dua orang, dan sarapan mengambang di kolam vila pada pagi terakhir.\n\nKami juga menyiapkan kejutan kecil: bunga di kamar saat kedatangan, kue cokelat untuk merayakan momen Anda, dan check-out lebih lambat hingga pukul 14.00 bila kamar tersedia.',
      'For couples celebrating something — or celebrating nothing but each other. This package includes two nights in a Jungle Suite, a five-course dinner for two in a valley gazebo, a 60-minute Balinese massage for two, and a floating breakfast in a villa pool on your final morning.\n\nWe also add a few quiet touches: flowers in the room on arrival, a chocolate cake to mark your occasion, and a 2:00 pm late check-out when the room allows.',
    ),
    badge: l('Hemat 20%', 'Save 20%'),
    image: '/images/offer-romance.jpg',
    imageAlt: l('Makan malam romantis di tepi kolam saat matahari terbenam', 'A romantic dinner beside the pool at sunset'),
    priceFrom: 11_500_000,
    priceNote: l('untuk 2 orang · 2 malam', 'for 2 guests · 2 nights'),
    validUntil: '2027-06-30',
    promoCode: 'ROMANCE20',
    includes: [
      l('2 malam di Jungle Suite', '2 nights in a Jungle Suite'),
      l('Makan malam 5 hidangan berdua di gazebo lembah', 'Five-course dinner for two in a valley gazebo'),
      l('Pijat Bali 60 menit untuk dua orang', '60-minute Balinese massage for two'),
      l('Sarapan mengambang di kolam vila', 'Floating breakfast in a villa pool'),
      l('Check-out lambat hingga pukul 14.00', 'Late check-out until 2:00 pm'),
    ],
    terms: [
      l('Harga per kamar untuk 2 orang, termasuk pajak & service.', 'Price per room for 2 guests, including tax & service.'),
      l('Berlaku untuk menginap hingga 30 Juni 2027.', 'Valid for stays until 30 June 2027.'),
      l('Bergantung pada ketersediaan; tidak dapat digabung dengan promo lain.', 'Subject to availability; not combinable with other offers.'),
    ],
    featured: true,
  },
  {
    slug: 'wellness-reset',
    title: l('Wellness Reset', 'Wellness Reset'),
    summary: l(
      'Tiga malam untuk mengembalikan ritme tubuh: yoga harian, tiga perawatan spa, dan menu nabati dari dapur Sarwa.',
      'Three nights to restore your rhythm: daily yoga, three spa treatments, and a plant-forward menu from the Sarwa kitchen.',
    ),
    description: l(
      'Dirancang bersama terapis senior kami, Wellness Reset adalah jeda tiga malam yang menggabungkan gerakan, sentuhan, dan makanan yang baik. Setiap pagi dimulai dengan yoga di tepi sungai, dilanjutkan dengan salah satu dari tiga perawatan pilihan: pijat khas Aranya, lulur rempah, atau terapi batu hangat.\n\nAnda juga akan bertemu dengan konsultan nutrisi kami untuk sesi 45 menit, mencicipi jamu harian, dan menikmati makan malam degustasi nabati di Sarwa. Paket tersedia di Garden Deluxe atau Jungle Suite; upgrade ke Private Pool Villa dengan biaya tambahan.',
      'Designed with our senior therapists, Wellness Reset is a three-night pause that brings together movement, touch, and good food. Each morning begins with riverside yoga, followed by one of three treatments of your choice: the Aranya signature massage, a spice body scrub, or warm-stone therapy.\n\nYou will also meet our nutrition consultant for a 45-minute session, taste a daily jamu, and enjoy a plant-based tasting dinner at Sarwa. Available in a Garden Deluxe Room or Jungle Suite; upgrade to a Private Pool Villa for a supplement.',
    ),
    badge: l('Paket 3 malam', '3-night package'),
    image: '/images/offer-wellness.jpg',
    imageAlt: l('Suasana tenang untuk program wellness di resort', 'A calm setting for a wellness programme at the resort'),
    priceFrom: 13_800_000,
    priceNote: l('per orang · 3 malam, kamar berdua', 'per person · 3 nights, twin share'),
    validUntil: '2027-03-31',
    promoCode: 'RESET15',
    includes: [
      l('3 malam di Garden Deluxe atau Jungle Suite', '3 nights in a Garden Deluxe Room or Jungle Suite'),
      l('Yoga pagi harian & satu sesi privat', 'Daily morning yoga & one private session'),
      l('3 perawatan spa 60–90 menit', '3 spa treatments of 60–90 minutes'),
      l('Konsultasi nutrisi 45 menit', '45-minute nutrition consultation'),
      l('Makan malam degustasi nabati untuk dua orang', 'Plant-based tasting dinner for two'),
      l('Perlengkapan wellness & jamu harian', 'Wellness kit & daily jamu'),
    ],
    terms: [
      l('Harga per orang untuk dua orang berbagi kamar.', 'Price per person based on two sharing a room.'),
      l('Berlaku untuk menginap hingga 31 Maret 2027.', 'Valid for stays until 31 March 2027.'),
      l('Perawatan tambahan dapat dipesan terpisah.', 'Additional treatments can be booked separately.'),
    ],
    featured: true,
  },
  {
    slug: 'long-stay-escape',
    title: l('Long Stay Jungle Escape', 'Long Stay Jungle Escape'),
    summary: l(
      'Menginap empat malam atau lebih dan nikmati diskon 25%, antar-jemput bandara, serta sarapan setiap pagi.',
      'Stay four nights or more and enjoy 25% off, airport transfers, and breakfast every morning.',
    ),
    description: l(
      'Semakin lama Anda tinggal, semakin dalam Anda merasakan Ubud. Untuk menginap empat malam atau lebih di semua tipe kamar, kami memberikan diskon 25% dari harga terbaik, antar-jemput bandara pulang-pergi, dan sarapan setiap pagi di Sarwa atau di kamar Anda.\n\nTamu long-stay juga mendapatkan satu sesi yoga privat, satu kali laundry (hingga 10 potong), dan akses ke semua sesi yoga harian. Cocok untuk pekerja jarak jauh — meja kerja di setiap kamar dan Wi-Fi serat optik di seluruh area.',
      'The longer you stay, the deeper Ubud settles in. For stays of four nights or more in any room type, we offer 25% off our best available rate, return airport transfers, and daily breakfast at Sarwa or in your room.\n\nLong-stay guests also receive one private yoga session, one laundry service (up to 10 items), and access to all daily yoga classes. Good for remote workers too — every room has a writing desk and the whole resort runs on fibre-optic Wi-Fi.',
    ),
    badge: l('Hemat 25%', 'Save 25%'),
    image: '/images/offer-escape.jpg',
    imageAlt: l('Kolam renang resort dan kursi santai di bawah pohon', 'The resort pool and sun loungers beneath the trees'),
    priceFrom: 2_400_000,
    priceNote: l('per malam · minimal 4 malam', 'per night · minimum 4 nights'),
    validUntil: '2027-12-20',
    promoCode: 'STAY4',
    includes: [
      l('Diskon 25% dari harga terbaik', '25% off our best available rate'),
      l('Antar-jemput bandara pulang-pergi', 'Return airport transfers'),
      l('Sarapan harian untuk dua orang', 'Daily breakfast for two'),
      l('Satu sesi yoga privat', 'One private yoga session'),
      l('Satu kali laundry (maks. 10 potong)', 'One laundry service (up to 10 items)'),
    ],
    terms: [
      l('Minimal menginap 4 malam berturut-turut.', 'Minimum stay of 4 consecutive nights.'),
      l('Berlaku untuk semua tipe kamar, hingga 20 Desember 2027.', 'Valid in all room types until 20 December 2027.'),
      l('Tidak berlaku pada 20 Desember 2027–5 Januari 2028.', 'Not valid for stays between 20 December 2027 and 5 January 2028.'),
    ],
    featured: true,
  },
];

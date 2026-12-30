import { l } from './helpers';
import type { Amenity, RoomType } from './types';

const wifi: Amenity = { icon: 'wifi', label: l('Wi-Fi serat optik', 'Fibre-optic Wi-Fi') };
const ac: Amenity = { icon: 'ac', label: l('AC & kipas langit-langit', 'Air conditioning & ceiling fan') };
const breakfast: Amenity = { icon: 'breakfast', label: l('Sarapan untuk dua orang', 'Breakfast for two') };
const tv: Amenity = { icon: 'tv', label: l('Smart TV 55 inci', '55-inch smart TV') };
const minibar: Amenity = { icon: 'minibar', label: l('Minibar & mesin espresso', 'Minibar & espresso machine') };
const coffee: Amenity = { icon: 'coffee', label: l('Teh & kopi Kintamani', 'Kintamani tea & coffee') };
const safe: Amenity = { icon: 'safe', label: l('Brankas dalam kamar', 'In-room safe') };
const bath: Amenity = { icon: 'bath', label: l('Bak mandi batu', 'Stone bathtub') };
const shower: Amenity = { icon: 'shower', label: l('Rain shower', 'Rain shower') };
const terrace: Amenity = { icon: 'balcony', label: l('Teras pribadi', 'Private terrace') };
const pool: Amenity = { icon: 'pool', label: l('Kolam renang pribadi', 'Private pool') };
const butler: Amenity = { icon: 'butler', label: l('Layanan butler 24 jam', '24-hour butler service') };
const garden: Amenity = { icon: 'garden', label: l('Taman pribadi', 'Private garden') };
const kids: Amenity = { icon: 'kids', label: l('Kamar anak terpisah', 'Separate children’s bedroom') };
const sofa: Amenity = { icon: 'sofa', label: l('Ruang tamu terpisah', 'Separate living area') };
const robes: Amenity = { icon: 'robes', label: l('Jubah mandi & sandal', 'Bathrobes & slippers') };

export const rooms: RoomType[] = [
  {
    slug: 'garden-deluxe',
    name: l('Kamar Garden Deluxe', 'Garden Deluxe Room'),
    shortDescription: l(
      'Kamar tenang menghadap taman tropis, dengan teras batu dan daybed untuk sore yang panjang.',
      'A quiet room facing the tropical garden, with a stone terrace and a daybed for long afternoons.',
    ),
    description: l(
      'Kamar Garden Deluxe adalah pintu masuk paling lembut ke Aranya. Jendela kayu besar membingkai taman pakis dan bunga kamboja, sementara tempat tidur berlapis katun organik mengundang Anda untuk tidak bangun terlalu pagi.\n\nDi teras batu pribadi, dua kursi anyaman menunggu untuk kopi Kintamani dan buku yang belum selesai. Kamar mandi memiliki rain shower dan bak mandi batu yang cukup besar untuk dua orang.',
      'The Garden Deluxe Room is the gentlest introduction to Aranya. Wide timber windows frame a garden of ferns and frangipani, while a bed dressed in organic cotton invites you not to wake too early.\n\nOn your private stone terrace, two woven chairs wait for Kintamani coffee and an unfinished book. The bathroom pairs a rain shower with a stone bathtub generous enough for two.',
    ),
    size: 48,
    maxAdults: 2,
    maxChildren: 1,
    beds: l('King bed (2 m) atau twin bed', 'King bed (2 m) or twin beds'),
    view: l('Taman tropis', 'Tropical garden'),
    priceFrom: 3_200_000,
    images: [
      {
        src: '/images/room-garden-deluxe-1.jpg',
        alt: l('Tempat tidur king di kamar Garden Deluxe dengan jendela taman', 'King bed in the Garden Deluxe Room with garden windows'),
      },
      {
        src: '/images/room-garden-deluxe-2.jpg',
        alt: l('Interior kamar Garden Deluxe dengan cahaya hangat dan kayu alami', 'Warm, timber-lined interior of the Garden Deluxe Room'),
      },
      {
        src: '/images/room-garden-deluxe-3.jpg',
        alt: l('Bak mandi putih di kamar mandi Garden Deluxe', 'A white bathtub in the Garden Deluxe bathroom'),
      },
    ],
    amenities: [wifi, ac, breakfast, tv, minibar, safe, coffee, shower, terrace, robes],
    highlights: [
      l('Teras batu pribadi menghadap taman', 'Private stone terrace facing the garden'),
      l('Bak mandi batu & rain shower', 'Stone bathtub & rain shower'),
      l('Menu bantal pilihan', 'Pillow menu on request'),
      l('Tidak tersambung langsung ke kamar lain', 'Not directly connected to any other room'),
    ],
    featured: true,
  },
  {
    slug: 'jungle-suite',
    name: l('Jungle Suite', 'Jungle Suite'),
    shortDescription: l(
      'Suite sudut dengan jendela selebar ruangan, bak mandi batu di tepi jendela, dan suara sungai dari kejauhan.',
      'A corner suite with a room-wide window, a stone tub beside it, and the distant sound of the river.',
    ),
    description: l(
      'Jungle Suite adalah kamar yang paling dicari di Aranya. Berada di sudut lantai atas, suite ini memiliki jendela panorama selebar ruangan yang membingkai kanopi hutan dan lembah Sungai Petanu — dan bak mandi batu yang diletakkan tepat di tepinya.\n\nDi sisi lain, ruang tamu kecil dengan daybed dan meja tulis kayu jati menjadi tempat favorit untuk menulis, membaca, atau sekadar mendengarkan hujan. Teras pribadi menghadap ke bawah, ke arah sawah yang berubah keemasan saat panen.',
      'The Jungle Suite is the most requested room at Aranya. Perched on an upper corner, it has a room-wide panorama window framing the forest canopy and the Petanu valley — and a stone bathtub placed right beside it.\n\nOn the other side, a small sitting area with a daybed and a teak writing desk becomes the favourite spot for writing, reading, or simply listening to the rain. Your private terrace looks down toward the rice fields as they turn gold at harvest.',
    ),
    size: 72,
    maxAdults: 2,
    maxChildren: 1,
    beds: l('King bed (2 m) + daybed', 'King bed (2 m) + daybed'),
    view: l('Lembah & hutan tropis', 'Valley & tropical forest'),
    priceFrom: 4_800_000,
    images: [
      {
        src: '/images/room-jungle-suite-1.jpg',
        alt: l('Tempat tidur berkelambu di Jungle Suite dengan jendela hutan', 'Canopy bed in the Jungle Suite beside a forest-facing window'),
      },
      {
        src: '/images/room-jungle-suite-2.jpg',
        alt: l('Balkon Jungle Suite menghadap hutan tropis', 'The Jungle Suite balcony overlooking the tropical forest'),
      },
      {
        src: '/images/room-jungle-suite-3.jpg',
        alt: l('Bak mandi batu dan wastafel di kamar mandi Jungle Suite', 'Stone bathtub and vanity in the Jungle Suite bathroom'),
      },
    ],
    amenities: [wifi, ac, breakfast, bath, shower, terrace, minibar, coffee, tv, safe, robes],
    highlights: [
      l('Jendela panorama selebar ruangan', 'Room-wide panorama window'),
      l('Bak mandi batu menghadap hutan', 'Stone bathtub facing the forest'),
      l('Ruang tamu dengan daybed', 'Sitting area with daybed'),
      l('Lantai atas, jauh dari area publik', 'Upper floor, away from public areas'),
    ],
    featured: true,
  },
  {
    slug: 'pool-villa',
    name: l('Private Pool Villa', 'Private Pool Villa'),
    shortDescription: l(
      'Vila satu kamar dengan kolam renang pribadi, taman berpagar, dan butler yang siap merancang hari Anda.',
      'A one-bedroom villa with a private pool, walled garden, and a butler ready to shape your day.',
    ),
    description: l(
      'Di balik pintu kayu tua, Private Pool Villa menawarkan dunia kecil Anda sendiri: kolam renang pribadi sepanjang tujuh meter, teras kayu dengan dua kursi santai, dan taman berpagar yang dipenuhi bunga sepatu dan pohon mangga.\n\nDi dalam, ruang tidur terbuka ke kolam melalui pintu lipat kaca, sementara kamar mandi semi-terbuka memiliki rain shower di bawah langit terbuka. Butler Anda akan menyiapkan sarapan mengambang, memesan meja makan malam, atau mengatur mobil jika Anda ingin pergi seharian.',
      'Behind an old timber door, the Private Pool Villa offers a small world of your own: a seven-metre private pool, a timber deck with two loungers, and a walled garden filled with hibiscus and a mango tree.\n\nInside, the bedroom opens onto the pool through folding glass doors, while the semi-open bathroom has a rain shower under the sky. Your butler can arrange a floating breakfast, book your dinner table, or have the car ready for a day out.',
    ),
    size: 120,
    maxAdults: 2,
    maxChildren: 1,
    beds: l('King bed (2 m) + outdoor daybed', 'King bed (2 m) + outdoor daybed'),
    view: l('Kolam pribadi & lembah', 'Private pool & valley'),
    priceFrom: 7_500_000,
    images: [
      {
        src: '/images/room-pool-villa-1.jpg',
        alt: l('Kamar tidur Private Pool Villa dengan pintu kaca menghadap kolam', 'The Private Pool Villa bedroom with glass doors opening to the pool'),
      },
      {
        src: '/images/room-pool-villa-2.jpg',
        alt: l('Kolam renang pribadi villa dikelilingi tanaman tropis', 'The villa’s private pool surrounded by tropical planting'),
      },
      {
        src: '/images/room-pool-villa-3.jpg',
        alt: l('Kamar mandi semi-terbuka dengan shower di bawah langit', 'Semi-open bathroom with an open-air shower'),
      },
    ],
    amenities: [wifi, ac, breakfast, pool, butler, bath, shower, minibar, coffee, garden, safe, robes],
    highlights: [
      l('Kolam renang pribadi 7 meter', 'Seven-metre private pool'),
      l('Taman berpagar & teras kayu', 'Walled garden & timber deck'),
      l('Kamar mandi semi-terbuka', 'Semi-open-air bathroom'),
      l('Sarapan mengambang sesuai permintaan', 'Floating breakfast on request'),
    ],
    featured: true,
  },
  {
    slug: 'family-loft',
    name: l('Family Loft', 'Family Loft'),
    shortDescription: l(
      'Dua kamar tidur, ruang keluarga yang luas, dan teras menghadap lembah — dirancang untuk keluarga yang ingin tetap dekat.',
      'Two bedrooms, a generous living room, and a valley-facing terrace — made for families who want to stay close.',
    ),
    description: l(
      'Family Loft menempati lantai atas paviliun utara, dengan dua kamar tidur terpisah yang berbagi ruang keluarga luas dan dapur kecil untuk camilan tengah malam. Kamar utama memiliki king bed dan akses ke teras lembah; kamar kedua berisi twin bed dengan tempat tidur tambahan yang dapat disiapkan untuk anak ketiga.\n\nAnak-anak biasanya langsung merebut daybed di dekat jendela, sementara orang tua mengambil alih ayunan di teras. Kami menyediakan perlengkapan ramah anak — boks bayi, kursi tinggi, dan menu anak dari dapur Sarwa — tanpa biaya tambahan.',
      'The Family Loft occupies the upper floor of the north pavilion, with two separate bedrooms sharing a generous living room and a kitchenette for midnight snacks. The main bedroom has a king bed and access to the valley terrace; the second holds twin beds and an extra bed that can be prepared for a third child.\n\nChildren usually claim the window daybed at once, while parents take over the terrace swing. We provide family essentials — cot, high chair, and a children’s menu from the Sarwa kitchen — at no extra charge.',
    ),
    size: 140,
    maxAdults: 4,
    maxChildren: 2,
    beds: l('King bed + 2 twin bed + sofa bed', 'King bed + 2 twin beds + sofa bed'),
    view: l('Taman & lembah', 'Garden & valley'),
    priceFrom: 8_900_000,
    images: [
      {
        src: '/images/room-family-loft-1.jpg',
        alt: l('Ruang keluarga Family Loft dengan sofa dan cahaya alami', 'The Family Loft living room with sofa and natural light'),
      },
      {
        src: '/images/room-family-loft-2.jpg',
        alt: l('Area bersantai Family Loft dengan sofa menghadap taman', 'Family Loft sitting area with a sofa facing the garden'),
      },
      {
        src: '/images/room-family-loft-3.jpg',
        alt: l('Kamar anak di Family Loft dengan tempat tidur terpisah', 'The children’s bedroom in the Family Loft with separate beds'),
      },
    ],
    amenities: [wifi, ac, breakfast, kids, sofa, bath, shower, tv, minibar, safe, robes],
    highlights: [
      l('Dua kamar tidur terpisah', 'Two separate bedrooms'),
      l('Ruang keluarga & dapur kecil', 'Living room & kitchenette'),
      l('Perlengkapan bayi gratis', 'Complimentary baby essentials'),
      l('Menu anak dari dapur Sarwa', 'Children’s menu from the Sarwa kitchen'),
    ],
    featured: false,
  },
];

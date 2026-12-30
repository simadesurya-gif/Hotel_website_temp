import { l } from './helpers';
import type { DiningVenue } from './types';

export const dining: DiningVenue[] = [
  {
    slug: 'sarwa-restaurant',
    name: l('Sarwa Restaurant', 'Sarwa Restaurant'),
    type: l('Restoran farm-to-table Indonesia', 'Indonesian farm-to-table restaurant'),
    description: l(
      'Sarwa adalah jantung kuliner Aranya. Nama kami diambil dari kata Sanskerta yang berarti "segala sesuatu" — karena di dapur ini, hampir segalanya berasal dari tempat yang bisa kami sebut namanya: kebun sayur di belakang restoran, petani di Banjar Sapat, nelayan di pesisir Gianyar.\n\nMenu kami menghormati resep keluarga dan teknik tradisional — sambal yang ditumbuk di cobek, rendang yang dimasak dua belas jam, ikan yang dibakar di atas sabut kelapa — lalu menyajikannya dengan kejernihan modern. Teras kayu menghadap sawah adalah tempat terbaik untuk makan malam saat senja.',
      'Sarwa is the culinary heart of Aranya. Our name comes from the Sanskrit word for "everything" — because in this kitchen, almost everything comes from somewhere we can name: the vegetable garden behind the restaurant, farmers in Banjar Sapat, fishermen on the Gianyar coast.\n\nOur menu honours family recipes and traditional technique — sambal pounded in a stone mortar, rendang cooked for twelve hours, fish grilled over coconut husk — then serves them with modern clarity. The timber terrace facing the rice fields is the best seat in the house at dusk.',
    ),
    hours: l('Sarapan 07.00–10.30 · Makan malam 18.00–22.30', 'Breakfast 7:00–10:30 am · Dinner 6:00–10:30 pm'),
    dressCode: l('Smart casual', 'Smart casual'),
    image: '/images/dining.jpg',
    imageAlt: l('Meja makan malam dengan lilin di restoran resort', 'A candlelit dinner table at the resort restaurant'),
    highlights: [
      l('80% bahan dari petani dalam radius 10 km', '80% of ingredients from farmers within 10 km'),
      l('Menu degustasi 5 hidangan — Rp 850.000/orang', 'Five-course tasting menu — IDR 850,000 per person'),
      l('Pilihan vegetarian & vegan lengkap', 'Full vegetarian & vegan options'),
      l('Koktail rempah dan jamu buatan sendiri', 'House spice cocktails and jamu'),
    ],
    menu: [
      {
        name: l('Nasi Campur Aranya', 'Nasi Campur Aranya'),
        description: l(
          'Nasi merah, ayam betutu, sate lilit, lawar, sambal matah, telur pindang, dan kerupuk singkong.',
          'Red rice, betutu chicken, sate lilit, lawar, sambal matah, pindang egg, and cassava crackers.',
        ),
        price: 240_000,
      },
      {
        name: l('Gado-Gado Kebun', 'Garden Gado-Gado'),
        description: l('Sayuran musiman dari kebun kami, tahu tempe, dan saus kacang sangrai.', 'Seasonal vegetables from our garden, tofu and tempeh, with roasted peanut sauce.'),
        price: 180_000,
      },
      {
        name: l('Rendang Sapi 12 Jam', '12-Hour Beef Rendang'),
        description: l('Rendang sapi Angus, nasi kuning, daun singkong, dan acar kuning.', 'Angus beef rendang, turmeric rice, cassava leaves, and yellow pickles.'),
        price: 380_000,
      },
      {
        name: l('Kakap Bakar Sabut Kelapa', 'Coconut-Husk Grilled Snapper'),
        description: l('Kakap segar dari Gianyar, sambal dabu-dabu, dan urap kacang panjang.', 'Fresh snapper from Gianyar, dabu-dabu sambal, and long-bean urap.'),
        price: 420_000,
      },
      {
        name: l('Pisang Goreng & Es Krim Kelapa', 'Fried Banana & Coconut Ice Cream'),
        description: l('Pisang raja goreng, es krim kelapa bakar, dan karamel gula aren.', 'Fried plantain, toasted-coconut ice cream, and palm-sugar caramel.'),
        price: 140_000,
      },
    ],
  },
  {
    slug: 'frangipani-bar',
    name: l('The Frangipani Bar', 'The Frangipani Bar'),
    type: l('Bar koktail & jamu', 'Cocktail & jamu bar'),
    description: l(
      'Bar kayu terbuka di tepi kolam, beratap jerami, dengan lampu tembaga yang menyala saat senja. Bartender kami, Made, menyusun menu di sekitar rempah Nusantara dan buah-buahan yang matang di kebun — dari negroni dengan infusi biji kopi Kintamani hingga jamu kunyit yang dihidangkan dingin dengan soda.\n\nSetiap pukul 17.00–18.00 adalah jam emas: koktail signature setengah harga sambil menikmati matahari terbenam dari gazebo kolam.',
      'An open timber bar at the edge of the pool, thatched overhead, with copper lamps that glow at dusk. Our bartender Made builds his menu around Nusantara spices and fruit ripening in the garden — from a negroni infused with Kintamani coffee beans to a cold turmeric jamu lifted with soda.\n\nEvery day from 5:00 to 6:00 pm is golden hour: signature cocktails at half price while the sun drops behind the valley.',
    ),
    hours: l('Setiap hari, 11.00–23.00', 'Daily, 11:00 am–11:00 pm'),
    dressCode: l('Kasual resort', 'Resort casual'),
    image: '/images/dining-bar.jpg',
    imageAlt: l('Koktail tropis di bar kayu terbuka', 'A tropical cocktail at the open-air timber bar'),
    highlights: [
      l('Jam emas 17.00–18.00 setiap hari', 'Golden hour 5:00–6:00 pm daily'),
      l('Koktail dengan rempah & jamu buatan sendiri', 'Cocktails with house spices & jamu'),
      l('Live acoustic setiap Kamis & Sabtu', 'Live acoustic sets every Thursday & Saturday'),
      l('Area merokok terpisah di teras', 'Separate smoking terrace'),
    ],
    menu: [
      {
        name: l('Aranya Negroni', 'Aranya Negroni'),
        description: l('Gin infusi kopi Kintamani, campari, vermouth merah, dan kulit jeruk bali.', 'Kintamani coffee-infused gin, campari, red vermouth, and pomelo peel.'),
        price: 220_000,
      },
      {
        name: l('Jamu Sunrise', 'Jamu Sunrise'),
        description: l('Kunyit, jahe merah, asam jawa, madu, dan soda — tanpa alkohol.', 'Turmeric, red ginger, tamarind, honey, and soda — alcohol-free.'),
        price: 150_000,
      },
      {
        name: l('Frangipani Spritz', 'Frangipani Spritz'),
        description: l('Aperol, sparkling wine, dan sirup kamboja buatan sendiri.', 'Aperol, sparkling wine, and house frangipani syrup.'),
        price: 190_000,
      },
      {
        name: l('Kelapa Tua', 'Young Coconut'),
        description: l('Kelapa muda utuh dari kebun, disajikan dingin dengan sedotan bilah bambu.', 'A whole young coconut from the garden, served chilled with a bamboo straw.'),
        price: 120_000,
      },
    ],
  },
  {
    slug: 'private-dining',
    name: l('Floating Breakfast & Private Dining', 'Floating Breakfast & Private Dining'),
    type: l('Pengalaman bersantap pribadi', 'Private dining experiences'),
    description: l(
      'Beberapa momen paling berkesan di Aranya tidak terjadi di restoran. Sarapan mengambang di kolam vila Anda, makan malam berdua di gazebo tepi sungai dengan lilin dan menu degustasi, atau piknik keranjang di antara sawah — semuanya disiapkan oleh tim kami dan hanya untuk Anda.\n\nSemua pengalaman pribadi memerlukan pemesanan minimal satu hari sebelumnya, dan dapat disesuaikan untuk diet khusus, ulang tahun, atau lamaran.',
      'Some of the most memorable moments at Aranya do not happen in the restaurant. A floating breakfast in your villa pool, dinner for two in a riverside gazebo with candles and a tasting menu, or a picnic basket among the rice fields — all prepared by our team, just for you.\n\nAll private experiences require at least one day’s notice and can be tailored for special diets, birthdays, or proposals.',
    ),
    hours: l('Sarapan 06.30–10.30 · Makan malam 18.00–22.00', 'Breakfast 6:30–10:30 am · Dinner 6:00–10:00 pm'),
    dressCode: l('Sesuai suasana', 'As the mood takes you'),
    image: '/images/dining-breakfast.jpg',
    imageAlt: l('Sarapan mengambang di kolam vila dengan bunga dan buah', 'A floating breakfast in a villa pool with flowers and fruit'),
    highlights: [
      l('Sarapan mengambang untuk tamu vila', 'Floating breakfast for villa guests'),
      l('Makan malam lilin di gazebo lembah', 'Candlelit dinner in a valley gazebo'),
      l('Piknik sawah dengan keranjang', 'Rice-field picnic with a hamper'),
      l('Pesan minimal 1 hari sebelumnya', 'Please book at least one day ahead'),
    ],
    menu: [
      {
        name: l('Floating Breakfast', 'Floating Breakfast'),
        description: l('Keranjang roti, buah tropis, jus segar, telur pilihan, dan kopi — untuk dua orang.', 'Bread basket, tropical fruit, fresh juice, eggs your way, and coffee — for two.'),
        price: 450_000,
      },
      {
        name: l('Candlelit Dinner by the Valley', 'Candlelit Dinner by the Valley'),
        description: l('Menu degustasi lima hidangan berdua di gazebo pribadi, termasuk sebotol sampanye.', 'Five-course tasting menu for two in a private gazebo, including a bottle of champagne.'),
        price: 3_600_000,
      },
      {
        name: l('Riverside Picnic', 'Riverside Picnic'),
        description: l('Keranjang piknik berisi keju lokal, buah, roti, dan jus dingin di tepi Sungai Petanu.', 'A picnic hamper of local cheeses, fruit, bread, and chilled juice beside the Petanu River.'),
        price: 950_000,
      },
    ],
  },
];

import { l } from './helpers';
import type { FaqItem } from './types';

export const faqs: FaqItem[] = [
  {
    id: 'best-rate',
    category: 'booking',
    question: l('Apakah memesan langsung selalu memberi harga terbaik?', 'Does booking direct always give the best rate?'),
    answer: l(
      'Ya. Kami menjamin harga terbaik saat Anda memesan melalui situs resmi atau menghubungi tim reservasi kami. Jika Anda menemukan harga lebih rendah untuk kamar dan tanggal yang sama di situs lain, kirimkan tautannya kepada kami dan kami akan menyamakannya, ditambah diskon tambahan 5%.',
      'Yes. We guarantee our best rate when you book through our official website or contact our reservations team. If you find a lower price for the same room and dates on another site, send us the link and we will match it, plus an extra 5% off.',
    ),
  },
  {
    id: 'payment',
    category: 'booking',
    question: l('Bagaimana cara membayar dan kapan pemesanan dikonfirmasi?', 'How do I pay and when is my booking confirmed?'),
    answer: l(
      'Setelah memilih kamar di booking engine kami, Anda dapat membayar dengan kartu kredit/debit (Visa, Mastercard, JCB, Amex), transfer bank, atau e-wallet melalui payment gateway mitra kami. Pemesanan langsung dikonfirmasi melalui email begitu pembayaran berhasil. Untuk tarif tertentu, Anda dapat memilih pembayaran di properti.',
      'Once you select a room in our booking engine, you can pay by credit or debit card (Visa, Mastercard, JCB, Amex), bank transfer, or e-wallet through our payment partner. Your booking is confirmed by email as soon as payment succeeds. Some rates also allow you to pay at the property.',
    ),
  },
  {
    id: 'cancellation',
    category: 'booking',
    question: l('Bagaimana kebijakan pembatalan?', 'What is your cancellation policy?'),
    answer: l(
      'Kebijakan pembatalan bergantung pada tarif yang Anda pilih dan tercantum jelas sebelum Anda menyelesaikan pemesanan. Tarif fleksibel dapat dibatalkan gratis hingga 7 hari sebelum kedatangan; tarif dengan diskon lebih dalam umumnya tidak dapat dikembalikan. Paket promo memiliki ketentuan masing-masing yang tercantum di halaman penawaran.',
      'The cancellation policy depends on the rate you choose and is shown clearly before you complete your booking. Flexible rates can be cancelled free of charge up to 7 days before arrival; deeper discounted rates are generally non-refundable. Promotional packages carry their own terms, listed on the offer page.',
    ),
  },
  {
    id: 'check-in-out',
    category: 'stay',
    question: l('Jam berapa check-in dan check-out?', 'What are the check-in and check-out times?'),
    answer: l(
      'Check-in mulai pukul 14.00 dan check-out pukul 12.00. Jika Anda tiba lebih awal atau ingin berangkat lebih lambat, beri tahu kami dan kami akan berusaha menyesuaikan berdasarkan ketersediaan kamar. Check-out lambat hingga pukul 18.00 dikenakan 50% dari tarif malam.',
      'Check-in is from 2:00 pm and check-out is at 12:00 noon. If you arrive early or wish to leave later, let us know and we will do our best to accommodate you based on availability. Late check-out until 6:00 pm is charged at 50% of the nightly rate.',
    ),
  },
  {
    id: 'children',
    category: 'stay',
    question: l('Apakah anak-anak diperbolehkan? Berapa biaya tambahan untuk tempat tidur ekstra?', 'Are children welcome? What is the extra bed charge?'),
    answer: l(
      'Tentu. Anak di bawah 6 tahun menginap gratis jika menggunakan tempat tidur yang sudah ada. Tempat tidur ekstra atau boks bayi tersedia dengan biaya Rp 450.000 per malam (termasuk sarapan) untuk anak hingga 12 tahun. Family Loft dapat menampung hingga 4 orang dewasa dan 2 anak.',
      'Absolutely. Children under 6 stay free when using existing bedding. An extra bed or cot is available for IDR 450,000 per night (breakfast included) for children up to 12 years old. The Family Loft can sleep up to 4 adults and 2 children.',
    ),
  },
  {
    id: 'pets',
    category: 'policy',
    question: l('Apakah hewan peliharaan diizinkan?', 'Are pets allowed?'),
    answer: l(
      'Kami menerima anjing kecil (di bawah 10 kg) di kamar Garden Deluxe tertentu dengan biaya pembersihan Rp 500.000 per masa inap. Hewan peliharaan tidak diperbolehkan masuk ke area restoran, kolam, atau spa, dan harus selalu ditemani di area publik. Silakan hubungi kami sebelum memesan.',
      'We welcome small dogs (under 10 kg) in selected Garden Deluxe rooms for a cleaning fee of IDR 500,000 per stay. Pets are not permitted in the restaurant, pool, or spa areas and must be accompanied at all times in public areas. Please contact us before booking.',
    ),
  },
  {
    id: 'breakfast',
    category: 'dining',
    question: l('Apakah sarapan sudah termasuk dalam harga kamar?', 'Is breakfast included in the room rate?'),
    answer: l(
      'Semua tarif kamar langsung sudah termasuk sarapan untuk dua orang di Sarwa Restaurant, disajikan setiap hari pukul 07.00–10.30. Pilihan mencakup hidangan Indonesia, kontinental, dan menu nabati. Tamu dengan kebutuhan diet khusus dapat memberi tahu kami sebelumnya.',
      'All direct room rates include breakfast for two at Sarwa Restaurant, served daily from 7:00 to 10:30 am. The selection covers Indonesian dishes, continental options, and a plant-based menu. Guests with special dietary needs are welcome to let us know in advance.',
    ),
  },
  {
    id: 'dietary',
    category: 'dining',
    question: l('Apakah restoran dapat mengakomodasi alergi dan preferensi diet?', 'Can the restaurant accommodate allergies and dietary preferences?'),
    answer: l(
      'Ya. Dapur Sarwa menangani alergi kacang, seafood, gluten, dan produk susu, serta menyediakan pilihan vegetarian dan vegan. Mohon informasikan alergi Anda saat memesan atau saat check-in agar tim kami dapat menyiapkan menu yang sesuai. Untuk alergi berat, kami sarankan konfirmasi ulang dengan staf restoran.',
      'Yes. The Sarwa kitchen handles nut, seafood, gluten, and dairy allergies and offers vegetarian and vegan options. Please tell us about allergies when booking or at check-in so the team can prepare accordingly. For severe allergies, we recommend reconfirming with restaurant staff.',
    ),
  },
  {
    id: 'airport-transfer',
    category: 'transport',
    question: l('Berapa lama perjalanan dari bandara dan apakah Anda menyediakan antar-jemput?', 'How far is the airport and do you provide transfers?'),
    answer: l(
      'Bandara Internasional I Gusti Ngurah Rai berjarak sekitar 45 km, atau 75–90 menit tergantung lalu lintas. Antar-jemput bandara dengan mobil pribadi tersedia dengan tarif Rp 650.000 per jalan untuk maksimal 4 tamu, atau gratis untuk paket Long Stay. Kami akan memantau penerbangan Anda dan menunggu di gerbang kedatangan dengan papan nama.',
      'I Gusti Ngurah Rai International Airport is about 45 km away, or 75–90 minutes depending on traffic. Private-car airport transfers are available at IDR 650,000 each way for up to 4 guests, or complimentary with the Long Stay package. We track your flight and wait at the arrivals gate with a name board.',
    ),
  },
  {
    id: 'wifi-workspace',
    category: 'stay',
    question: l('Apakah Wi-Fi cukup cepat untuk bekerja jarak jauh?', 'Is the Wi-Fi fast enough for remote work?'),
    answer: l(
      'Ya. Seluruh area resort terhubung ke koneksi serat optik simetris, dan setiap kamar memiliki meja kerja. Kami juga menyediakan ruang Library & Lounge yang tenang untuk panggilan video. Jika Anda memerlukan monitor eksternal atau kursi ergonomis, beri tahu kami sebelum kedatangan.',
      'Yes. The whole resort is connected to a symmetrical fibre-optic line, and every room has a writing desk. We also have the quiet Library & Lounge for video calls. If you need an external monitor or an ergonomic chair, let us know before you arrive.',
    ),
  },
];

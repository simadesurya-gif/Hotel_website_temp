import { l } from './helpers';
import type { Testimonial } from './types';

export const testimonials: Testimonial[] = [
  {
    id: 'sophie-laurent',
    name: 'Sophie & Laurent',
    origin: l('Prancis', 'France'),
    rating: 5,
    quote: l(
      'Kami memesan paket Romantic Escape untuk bulan madu, dan tidak ada satu pun yang mengecewakan. Makan malam di gazebo lembah adalah momen yang akan kami ceritakan bertahun-tahun kemudian. Staf mengingat nama kami sejak hari pertama.',
      'We booked the Romantic Escape for our honeymoon and nothing disappointed. Dinner in the valley gazebo is a moment we will talk about for years. The staff remembered our names from the first day.',
    ),
    source: 'Google',
    date: '2026-10-14',
  },
  {
    id: 'made-wirawan',
    name: 'Made Wirawan',
    origin: l('Jakarta, Indonesia', 'Jakarta, Indonesia'),
    rating: 5,
    quote: l(
      'Pelarian akhir pekan dari Jakarta yang sempurna. Kolamnya luar biasa di pagi hari, sarapannya jujur dan lezat, dan suasananya membuat saya benar-benar berhenti membuka email. Pasti kembali bersama keluarga.',
      'A perfect weekend escape from Jakarta. The pool is extraordinary in the morning, the breakfast is honest and delicious, and the atmosphere made me truly stop checking email. I will be back with my family.',
    ),
    source: 'Google',
    date: '2026-09-02',
  },
  {
    id: 'emily-carter',
    name: 'Emily Carter',
    origin: l('Australia', 'Australia'),
    rating: 5,
    quote: l(
      'Kami menginap di Family Loft bersama dua anak dan semuanya mudah: menu anak, boks bayi yang sudah disiapkan, kolam yang dangkal, dan staf yang sabar dengan pertanyaan kami. Anak-anak masih bertanya kapan kami akan kembali ke “hutan ajaib”.',
      'We stayed in the Family Loft with two children and everything was easy: the kids’ menu, the cot already set up, the shallow pool, and staff who were patient with all our questions. The children still ask when we are going back to the “magic forest”.',
    ),
    source: 'Tripadvisor',
    date: '2026-08-21',
  },
  {
    id: 'hiroshi-tanaka',
    name: 'Hiroshi Tanaka',
    origin: l('Jepang', 'Japan'),
    rating: 5,
    quote: l(
      'Wellness Reset adalah tiga hari paling tenang dalam beberapa tahun terakhir. Terapisnya sangat terampil, dan sesi yoga pagi di tepi sungai sungguh istimewa. Concierge berbicara bahasa Jepang dengan sangat baik.',
      'The Wellness Reset was the calmest three days I have had in years. The therapists are highly skilled, and the morning yoga by the river is truly special. The concierge speaks Japanese very well.',
    ),
    source: 'Booking.com',
    date: '2026-07-30',
  },
  {
    id: 'charlotte-dubois',
    name: 'Charlotte Dubois',
    origin: l('Belgia', 'Belgium'),
    rating: 5,
    quote: l(
      'Saya datang untuk menulis dan tinggal sepuluh hari. Internetnya cepat, meja di kamar menghadap taman, kopinya enak, dan tidak ada yang mengganggu. Sarwa mungkin restoran terbaik yang pernah saya coba di Bali.',
      'I came to write and stayed ten days. The internet is fast, the desk in my room faces the garden, the coffee is good, and nothing disturbs you. Sarwa might be the best restaurant I have tried in Bali.',
    ),
    source: 'Google',
    date: '2026-06-11',
  },
  {
    id: 'rizky-nadia',
    name: 'Rizky & Nadia',
    origin: l('Bandung, Indonesia', 'Bandung, Indonesia'),
    rating: 5,
    quote: l(
      'Kami merayakan ulang tahun pernikahan di Private Pool Villa. Tim Aranya membantu menyiapkan kejutan kecil tanpa diminta, dan sarapan mengambangnya benar-benar seperti di foto. Terima kasih untuk keramahan yang tulus.',
      'We celebrated our wedding anniversary in the Private Pool Villa. The Aranya team helped set up a small surprise without being asked, and the floating breakfast looks exactly like the photos. Thank you for the genuine warmth.',
    ),
    source: 'Google',
    date: '2026-05-19',
  },
];

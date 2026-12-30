import { l } from './helpers';
import type { EventsContent } from './types';

export const events: EventsContent = {
  intro: l(
    'Dari pernikahan intim di tepi lembah hingga rapat dewan direksi di ruang kaca menghadap hutan, tim event kami membantu merancang setiap detail — tata letak, menu, dekorasi, dan alur acara — di empat ruang yang berbeda suasana.',
    'From an intimate valley-side wedding to a board meeting in a glass room above the forest, our events team helps shape every detail — layout, menu, décor, and flow — across four spaces, each with its own mood.',
  ),
  spaces: [
    {
      slug: 'garden-pavilion',
      name: l('Aranya Garden Pavilion', 'Aranya Garden Pavilion'),
      description: l(
        'Paviliun kayu terbuka di tengah taman frangipani, dengan panggung kecil dan area rumput untuk resepsi. Sanggup menampung hingga 180 tamu untuk resepsi berdiri, atau 120 tamu dengan meja bundar.',
        'An open timber pavilion in the middle of the frangipani garden, with a small stage and lawn for receptions. Hosts up to 180 guests standing, or 120 at round tables.',
      ),
      image: '/images/events-wedding.jpg',
      imageAlt: l('Dekorasi pernikahan taman dengan bunga tropis dan lampu', 'A garden wedding setting with tropical flowers and lights'),
      capacities: [
        { layout: l('Resepsi berdiri', 'Standing reception'), count: 180 },
        { layout: l('Meja bundar', 'Round tables'), count: 100 },
        { layout: l('Teater', 'Theatre'), count: 120 },
      ],
      features: [
        l('Panggung kayu 6 × 4 m', '6 × 4 m timber stage'),
        l('Sistem suara & pencahayaan dasar', 'Sound system & basic lighting'),
        l('Dapur lapangan di belakang paviliun', 'Back-of-house catering kitchen'),
        l('Area parkir valet untuk 60 mobil', 'Valet parking for 60 cars'),
      ],
    },
    {
      slug: 'valley-glasshouse',
      name: l('Valley Glasshouse', 'Valley Glasshouse'),
      description: l(
        'Ruang kaca beratap tinggi yang menggantung di atas lembah, dengan lantai kayu ulin dan pemandangan hutan di tiga sisi. Ideal untuk makan malam gala kecil, peluncuran produk, atau pernikahan siang yang diterangi cahaya alami.',
        'A double-height glass room suspended above the valley, with ironwood floors and forest views on three sides. Ideal for small gala dinners, product launches, or a daytime wedding lit by natural light.',
      ),
      image: '/images/dining.jpg',
      imageAlt: l('Ruang makan kaca dengan meja panjang dan pemandangan hijau', 'A glass dining room with a long table and green views'),
      capacities: [
        { layout: l('Meja bundar', 'Round tables'), count: 60 },
        { layout: l('Meja panjang', 'Long table'), count: 48 },
        { layout: l('Teater', 'Theatre'), count: 70 },
      ],
      features: [
        l('Dinding kaca setinggi 7 meter', 'Seven-metre glass walls'),
        l('Pendingin udara & pemanas tersembunyi', 'Discreet air conditioning & heating'),
        l('Dapur terbuka untuk chef station', 'Open kitchen for chef stations'),
        l('Teras cocktail di luar ruangan', 'Outdoor cocktail terrace'),
      ],
    },
    {
      slug: 'saraswati-meeting-room',
      name: l('Saraswati Meeting Room', 'Saraswati Meeting Room'),
      description: l(
        'Ruang rapat tertutup dengan meja kayu panjang, layar 85 inci, dan jendela yang menghadap taman. Dirancang untuk rapat direksi, retret tim, atau sesi lokakarya satu hari dengan kopi dan camilan yang tidak pernah habis.',
        'A private meeting room with a long timber table, an 85-inch screen, and garden-facing windows. Made for board meetings, team retreats, or single-day workshops with coffee and snacks that never run out.',
      ),
      image: '/images/events-meeting.jpg',
      imageAlt: l('Ruang rapat elegan dengan meja panjang dan kursi', 'An elegant meeting room with a long table and chairs'),
      capacities: [
        { layout: l('Meja bundar', 'Boardroom'), count: 24 },
        { layout: l('Teater', 'Theatre'), count: 40 },
        { layout: l('Huruf U', 'U-shape'), count: 28 },
      ],
      features: [
        l('Layar 85 inci & konferensi video', '85-inch screen & video conferencing'),
        l('Wi-Fi simetris 1 Gbps', 'Symmetrical 1 Gbps Wi-Fi'),
        l('Papan tulis & perlengkapan rapat', 'Whiteboard & meeting supplies'),
        l('Paket makan siang & dua coffee break', 'Lunch & two coffee breaks included'),
      ],
    },
    {
      slug: 'riverside-deck',
      name: l('Riverside Deck', 'Riverside Deck'),
      description: l(
        'Dek kayu di tepi Sungai Petanu, dapat dicapai dengan tangga batu melewati taman. Tempat yang sempurna untuk upacara pernikahan yang tenang, sesi yoga kelompok, atau makan malam di bawah bintang-bintang.',
        'A timber deck on the edge of the Petanu River, reached by stone steps through the gardens. Perfect for a quiet wedding ceremony, a group yoga session, or dinner beneath the stars.',
      ),
      image: '/images/hero-3.jpg',
      imageAlt: l('Dek kayu resort di tepi lembah hijau', 'A timber resort deck at the edge of a green valley'),
      capacities: [
        { layout: l('Upacara berdiri', 'Ceremony, standing'), count: 60 },
        { layout: l('Meja bundar', 'Round tables'), count: 32 },
        { layout: l('Teater', 'Theatre'), count: 40 },
      ],
      features: [
        l('Pemandangan sungai & lembah', 'River & valley views'),
        l('Cocok untuk upacara pernikahan', 'Ideal for wedding ceremonies'),
        l('Pencahayaan lampion malam hari', 'Lantern lighting after dark'),
        l('Akses tangga batu — tidak ramah kursi roda', 'Stone-step access — not wheelchair accessible'),
      ],
    },
  ],
  packages: [
    {
      slug: 'intimate-wedding',
      name: l('Intimate Wedding', 'Intimate Wedding'),
      description: l(
        'Untuk hingga 50 tamu: upacara di Riverside Deck, resepsi di Garden Pavilion, dekorasi bunga tropis, makan malam empat hidangan, dan kamar pengantin selama dua malam.',
        'For up to 50 guests: ceremony on the Riverside Deck, reception in the Garden Pavilion, tropical floral styling, a four-course dinner, and two nights in the bridal suite.',
      ),
      priceFrom: 65_000_000,
      priceNote: l('hingga 50 tamu', 'up to 50 guests'),
      includes: [
        l('Sewa Riverside Deck & Garden Pavilion', 'Riverside Deck & Garden Pavilion hire'),
        l('Dekorasi bunga & pencahayaan', 'Floral styling & lighting'),
        l('Makan malam 4 hidangan untuk 50 tamu', 'Four-course dinner for 50 guests'),
        l('Kamar pengantin 2 malam di Pool Villa', 'Two nights in the Pool Villa for the couple'),
        l('Koordinator acara di hari-H', 'On-the-day event coordinator'),
      ],
    },
    {
      slug: 'half-day-meeting',
      name: l('Half-Day Meeting', 'Half-Day Meeting'),
      description: l(
        'Rapat pagi atau sore di Saraswati Meeting Room atau Valley Glasshouse, lengkap dengan proyektor, coffee break, dan makan siang prasmanan dari dapur Sarwa.',
        'A morning or afternoon meeting in the Saraswati Meeting Room or Valley Glasshouse, complete with projector, coffee break, and a buffet lunch from the Sarwa kitchen.',
      ),
      priceFrom: 650_000,
      priceNote: l('per peserta · minimal 10 orang', 'per participant · minimum 10 guests'),
      includes: [
        l('Sewa ruang 5 jam', 'Five-hour room hire'),
        l('Proyektor, layar & flipchart', 'Projector, screen & flipchart'),
        l('Dua coffee break & makan siang', 'Two coffee breaks & lunch'),
        l('Air mineral & Wi-Fi', 'Mineral water & Wi-Fi'),
      ],
    },
    {
      slug: 'private-celebration',
      name: l('Private Celebration', 'Private Celebration'),
      description: l(
        'Ulang tahun, lamaran, atau reuni keluarga di Valley Glasshouse dengan menu degustasi yang dirancang khusus oleh Chef Wayan untuk Anda.',
        'A birthday, proposal, or family reunion in the Valley Glasshouse with a bespoke tasting menu designed for you by Chef Wayan.',
      ),
      priceFrom: 950_000,
      priceNote: l('per tamu · minimal 12 tamu', 'per guest · minimum 12 guests'),
      includes: [
        l('Sewa Valley Glasshouse 4 jam', 'Four-hour Valley Glasshouse hire'),
        l('Menu degustasi 4 hidangan', 'Four-course tasting menu'),
        l('Dekorasi meja & kue perayaan', 'Table styling & celebration cake'),
        l('Sommelier untuk pairing wine', 'Sommelier for wine pairing'),
      ],
    },
  ],
};

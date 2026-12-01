/* Presentation-only translations: form values, IDs and booking payloads stay canonical. */
(() => {
  'use strict';
  const catalog = {
    'NusaWing | Perjalanan Domestik Berkelas': 'NusaWing | Domestic travel, thoughtfully',
    'NusaWing adalah platform pemesanan penerbangan domestik dengan pengalaman premium dan harga transparan.': 'Thoughtful domestic flight booking with a premium experience and transparent fares.',
    'Langsung ke pencarian': 'Skip to flight search',
    'NusaWing, beranda': 'NusaWing, home',
    'Domestik': 'Domestic', 'Penerbangan': 'Flights', 'Promo': 'Offers',
    'Pesanan Saya (': 'My bookings (', 'Pesanan (': 'Bookings (', 'Pesanan Saya': 'My bookings',
    'Pusat Bantuan 24/7': '24/7 help centre', 'Bantuan': 'Help', 'Daftar / Login': 'Sign up / Log in',
    'Cari': 'Search', 'Bahasa': 'Language', 'Gunakan bahasa Inggris': 'Use English', 'Gunakan bahasa Indonesia': 'Use Indonesian',
    'NUSAWING · PERJALANAN DOMESTIK': 'NUSAWING · DOMESTIC JOURNEYS',
    'Indonesia,': 'Indonesia,', 'dari sudut baru.': 'a fresh perspective.',
    'Rute yang terasa dekat, detail yang terasa tenang. Temukan penerbangan yang pas untuk ritmemu.': 'Familiar routes. Thoughtful details. Find a flight that moves to your rhythm.',
    'Temukan perjalananmu': 'Find your next journey',
    'Pesawat NusaWing interaktif': 'Interactive NusaWing aircraft',
    'Model pesawat NusaWing tiga dimensi': 'NusaWing 3D aircraft',
    'Ribuan pulau.': 'Thousands of islands.', 'Satu keinginan untuk menjelajah.': 'One wish to explore.',
    'Sekali Jalan': 'One-way', 'Pulang-Pergi': 'Round-trip', 'Rute Populer:': 'Popular routes:',
    'Kota Asal': 'From', 'Tukar Rute': 'Swap airports', 'Kota Tujuan': 'To',
    'Tanggal Pergi': 'Departure date', 'Tanggal Pulang': 'Return date',
    'Penumpang & Kelas': 'Passengers & cabin', 'Penumpang dan kelas kabin': 'Passengers and cabin class',
    'Jumlah Penumpang': 'Passengers', 'Dewasa': 'Adult', 'Anak': 'Child', 'Bayi': 'Infant',
    'Usia 12+ tahun': 'Ages 12 and over', 'Usia 2–11 tahun': 'Ages 2–11', 'Di bawah 2 tahun': 'Under 2 years',
    'Kurangi penumpang dewasa': 'Remove an adult', 'Tambah penumpang dewasa': 'Add an adult',
    'Kurangi penumpang anak': 'Remove a child', 'Tambah penumpang anak': 'Add a child',
    'Kurangi penumpang bayi': 'Remove an infant', 'Tambah penumpang bayi': 'Add an infant',
    'Kelas Kabin': 'Cabin class', 'Ekonomi': 'Economy', 'Bisnis': 'Business', 'First Class': 'First Class',
    'Selesai': 'Done', 'Cari penerbangan': 'Search flights', 'Alat perjalanan': 'Travel tools',
    'RUTE TERAKHIR': 'RECENT ROUTES', 'Mulai lagi dari': 'Pick up where', 'tempat terakhir.': 'you left off.',
    'DESTINASI TERSIMPAN': 'SAVED DESTINATIONS', 'Daftar kecil untuk': 'A little list for', 'perjalanan besar.': 'big journeys.',
    'PILIHAN TENANG': 'TAKE YOUR TIME',
    'Bandingkan hingga dua penerbangan sebelum memutuskan. Semua harga di sini adalah simulasi akademik.': 'Compare up to two flights before deciding. All fares shown are academic simulations.',
    'Lihat jadwal': 'Explore flights', 'CATATAN PERJALANAN': 'TRAVEL NOTES',
    'Ke mana hatimu ingin pergi?': 'Where will curiosity take you?',
    'Sedikit inspirasi untuk perjalanan': 'A little inspiration for a journey', 'yang akan lama kamu ingat.': 'you will long remember.',
    'Cari penerbangan Jakarta ke Bali': 'Search flights from Jakarta to Bali', 'Pemandangan alam Bali': 'Bali landscape',
    'LEBIH DARI SEKADAR PULAU': 'MORE THAN AN ISLAND', 'Temukan ritmemu': 'Find your rhythm', 'di Bali.': 'in Bali.', 'Jelajahi Bali': 'Explore Bali',
    'Cari penerbangan Jakarta ke Labuan Bajo': 'Search flights from Jakarta to Labuan Bajo',
    'Perbukitan dan laut di Labuan Bajo': 'The hills and sea of Labuan Bajo',
    'DI UJUNG HARI, DI TEPI LAUT': 'AT DAY’S END, BY THE SEA', 'Keajaiban ada': 'Wonder awaits', 'di timur.': 'in the east.',
    'Jelajahi Labuan Bajo': 'Explore Labuan Bajo',
    'Cari penerbangan Jakarta ke Sorong, gerbang Raja Ampat': 'Search flights from Jakarta to Sorong, gateway to Raja Ampat',
    'Gugusan pulau di Raja Ampat': 'The islands of Raja Ampat', 'JAUH DARI BIASA': 'FAR FROM ORDINARY',
    'Seribu alasan': 'A thousand reasons', 'untuk terpukau.': 'to be amazed.', 'Terbang ke Sorong': 'Fly to Sorong',
    'Harga yang terbuka.': 'Fares, made clear.', 'Rincian biaya sebelum kamu memesan.': 'See every cost before you book.',
    'Perjalanan versimu.': 'Travel your way.', 'Pilih kabin, kursi, dan bagasi.': 'Choose your cabin, seat and baggage.',
    'Semua dalam genggaman.': 'Everything, together.', 'Kelola jadwal dan e-ticket di satu tempat.': 'Manage flights and e-tickets in one place.',
    'PILIH PERJALANANMU': 'CHOOSE YOUR JOURNEY', 'Langit baru menantimu.': 'New skies await.',
    'Jadwal dan tarif simulasi. Pilih yang paling pas untukmu.': 'Simulated schedules and fares. Find the flight that suits you.',
    'Memuat jadwal penerbangan terbaik...': 'Finding your flights…', 'Urutkan:': 'Sort by:',
    'Termurah': 'Lowest price', 'Paling Awal': 'Earliest departure', 'Tercepat': 'Shortest journey',
    'Filter Jadwal': 'Filter flights', 'Maskapai': 'Airlines', 'Jumlah Transit': 'Stops',
    'Langsung (Direct)': 'Non-stop', '1 Transit': '1 stop', 'Waktu Keberangkatan': 'Departure time',
    'Pagi': 'Morning', 'Siang': 'Afternoon', 'Malam': 'Evening',
    'Hasil pencarian penerbangan': 'Flight search results', 'Bandingkan penerbangan': 'Compare flights',
    'Penawaran Terbatas NusaWing': 'NusaWing limited offers', 'Promo Tiket Pesawat & Kode Voucher': 'Flight offers & voucher codes',
    'Salin kode promo di bawah ini dan gunakan saat proses pembayaran tiket Anda.': 'Copy an offer code below and apply it at checkout.',
    'Pesanan & E-Ticket Saya': 'My bookings & e-tickets',
    'Kelola tiket aktif, lihat E-Ticket digital, ubah jadwal (Reschedule), atau batalkan pemesanan.': 'Manage active tickets, view digital e-tickets, reschedule or cancel a booking.',
    'Pesan Tiket Baru': 'Book another flight', '• Platform Pemesanan Tiket Pesawat Indonesia': '• Domestic flight booking in Indonesia',
    'Syarat Promo': 'Offer terms', 'Akun Member': 'Member account',
    'Detail penerbangan': 'Flight details', 'Detail Penerbangan & Fasilitas': 'Flight details & amenities',
    'Tutup dialog': 'Close dialog', 'Pemesanan tiket': 'Flight booking', 'Pemesanan Tiket Penerbangan': 'Book your flight',
    'Data Penumpang': 'Passenger details', 'Pilih Kursi & Add-on': 'Seats & extras', 'Pembayaran': 'Payment',
    'E-ticket simulasi': 'Simulated e-ticket', 'E-Ticket Simulasi NusaWing': 'NusaWing simulated e-ticket', 'Cetak / PDF': 'Print / PDF',
    'Akun NusaWing': 'NusaWing account', 'Masuk ke Akun NusaWing': 'Log in to NusaWing',
    'Simpan riwayat tiket & nikmati promo member': 'Keep your booking history & enjoy member offers',
    'Login': 'Log in', 'Daftar Baru': 'Create account', 'Nama Lengkap': 'Full name', 'Contoh: Budi Santoso': 'Example: Budi Santoso',
    'Alamat Email': 'Email address', 'nama@email.com': 'name@email.com', 'Kata Sandi': 'Password', 'Nomor WhatsApp': 'WhatsApp number',
    'Minimal 6 karakter': 'At least 6 characters', 'Masuk Sekarang': 'Log in',
    'Pusat bantuan': 'Help centre', 'Pusat Bantuan NusaWing 24/7': 'NusaWing 24/7 help centre',
    'Pertanyaan umum & layanan pelanggan langsung': 'Common questions & customer support',
    'Pertanyaan Populer (FAQ)': 'Frequently asked questions',
    'Bagaimana cara melakukan Reschedule jadwal penerbangan?': 'How do I reschedule a flight?',
    'Buka menu': 'Open', 'di navigasi atas, pilih tiket aktif Anda, lalu klik tombol': 'in the navigation, choose an active ticket, then select',
    'untuk mengganti tanggal keberangkatan secara instan.': 'to change your departure date.',
    'Apakah harga tiket sudah termasuk bagasi kabin?': 'Is cabin baggage included?',
    'Ya! Seluruh maskapai di NusaWing sudah mencakup bagasi kabin 7 kg gratis. Maskapai full-service (Garuda Indonesia, Batik Air, Pelita Air) juga termasuk bagasi tercatat 20 kg.': 'Yes. Every airline shown includes 7 kg of cabin baggage. Garuda Indonesia, Batik Air and Pelita Air also include 20 kg of checked baggage.',
    'Bagaimana cara memakai kode voucher promo?': 'How do I use an offer code?',
    'Salin kode promo dari tab': 'Copy a code from', 'Promo Spesial': 'Special offers', '(contoh:': '(for example:',
    '), lalu tempelkan pada langkah ke-3 saat pembayaran.': '), then enter it at payment in step 3.',
    'Kirim Pesan ke Tim Support': 'Contact support', 'Kode booking, opsional': 'Booking code, optional',
    'Kode Booking (Opsional, misal: NW-8821)': 'Booking code (optional, e.g. NW-8821)',
    'Pesan bantuan': 'Support message', 'Tuliskan kendala atau pertanyaan Anda...': 'Describe your question or issue…',
    'Kirim Tiket Bantuan': 'Send support request', 'Ubah jadwal': 'Reschedule', 'Ubah Jadwal Penerbangan': 'Reschedule your flight',
    'Ritme pulau': 'Island rhythm', 'Timur yang tenang': 'The quiet east', 'Gerbang Sorong': 'Gateway: Sorong',
    'Belum ada rute tersimpan. Cari penerbangan untuk memulainya.': 'No recent routes yet. Search for a flight to get started.',
    'Destinasi disimpan ke daftar favorit.': 'Destination saved to your shortlist.',
    'Destinasi dihapus dari daftar favorit.': 'Destination removed from your shortlist.',
    'Jumlah bayi tidak boleh melebihi penumpang dewasa': 'There cannot be more infants than adults.',
    'Jumlah dewasa tidak boleh kurang dari jumlah bayi.': 'There must be at least one adult for each infant.',
    'Filter jadwal direset': 'Flight filters reset', 'Bandingkan maksimal dua penerbangan.': 'Compare up to two flights.',
    'Perbandingan dua penerbangan simulasi': 'Comparison of two simulated flights', 'Detail': 'Details',
    'Rute': 'Route', 'Waktu': 'Time', 'Durasi': 'Duration', 'Transit': 'Stops', 'Harga simulasi': 'Simulated fare',
    'Pilih satu penerbangan lagi untuk melihat perbandingan berdampingan.': 'Choose one more flight for a side-by-side comparison.',
    'Bersihkan': 'Clear', 'Kembali ke jadwal': 'Back to flights',
    'Tidak Ada Jadwal yang Cocok': 'No matching flights',
    'Coba ubah filter maskapai, waktu terbang, atau jumlah transit.': 'Try changing the airline, departure time or stop filters.',
    'Reset Semua Filter': 'Reset all filters', 'Dipilih': 'Selected', 'Bandingkan': 'Compare', 'Pilih': 'Select',
    'Langsung': 'Non-stop', '/ org (PP)': '/ person (return)', '/ org': '/ person',
    'Bagasi': 'Baggage', 'Hidangan': 'Meals', 'Termasuk Makanan': 'Meal included', 'Tersedia Dibeli': 'Available to buy',
    '20 kg + Kabin 7 kg': '20 kg + 7 kg cabin baggage', '15 kg + Kabin 7 kg': '15 kg + 7 kg cabin baggage', 'Kabin 7 kg': '7 kg cabin baggage',
    'Lanjut Pesan Tiket Ini': 'Continue with this flight', 'Silakan masuk sebelum melanjutkan pemesanan.': 'Please log in before booking.',
    'Data Pemesan': 'Contact details', 'Nama Pemesan': 'Contact name', 'Email Aktif': 'Email address', 'Nomor HP / WA': 'Phone / WhatsApp',
    'Tuan (Mr.)': 'Mr.', 'Nyonya (Mrs.)': 'Mrs.', 'Nona (Ms.)': 'Ms.', 'Tuan': 'Mr.', 'Nyonya': 'Mrs.', 'Nona': 'Ms.', 'Ananda': 'Child',
    'Nama Sesuai KTP / Paspor': 'Name as shown on ID / passport', 'NIK / Nomor Identitas': 'ID / passport number',
    'Nama Lengkap Tanpa Gelar': 'Full name without title', '16 Digit NIK / Paspor': '16-digit NIK / passport number',
    'Lanjut Pilih Kursi': 'Continue to seats', 'Tersedia': 'Available', 'Terisi': 'Occupied',
    'Geser denah untuk melihat seluruh kursi.': 'Scroll the seat map to see every seat.', 'Denah kursi, dapat digeser': 'Scrollable seat map', 'Kokpit / Depan Pesawat': 'Cockpit / front of aircraft',
    'Layanan Tambahan (Add-On)': 'Optional extras', 'Bagasi Ekstra +15 kg': 'Extra baggage +15 kg',
    'Tambahan kapasitas bagasi tercatat pulang/pergi.': 'Additional checked baggage for your journey.',
    'Asuransi Perjalanan NusaSafe': 'NusaSafe travel insurance',
    'Perlindungan keterlambatan pesawat & bagasi hilang.': 'Protection for flight delays and lost baggage.',
    'Kursi Terpilih:': 'Selected seats:', 'Belum dipilih (Otomatis saat check-in)': 'Not selected (assigned at check-in)',
    'Kembali': 'Back', 'Lanjut Pembayaran': 'Continue to payment', 'Pilih Metode Pembayaran': 'Choose a payment method',
    'QRIS Instan': 'Instant QRIS', 'Kartu Kredit / Debit': 'Credit / debit card', 'Punya Kode Voucher Promo?': 'Have an offer code?',
    'Terapkan': 'Apply', 'Ringkasan Pembayaran': 'Payment summary', 'Masukkan kode (misal: NUSAWING50)': 'Enter a code (e.g. NUSAWING50)',
    'Pajak & Biaya Layanan Bandara': 'Taxes & airport service fees', 'Add-on Bagasi / Asuransi': 'Baggage / insurance extras',
    'Total Bayar': 'Total', 'Simulasikan & Terbitkan E-Ticket': 'Simulate payment & issue e-ticket',
    '← Kembali ke Pemilihan Kursi': '← Back to seat selection',
    'Kode promo tidak valid atau sudah kedaluwarsa': 'This offer code is invalid or has expired.',
    'Promo ini hanya berlaku ke Ambon, Makassar, atau Jayapura.': 'This offer is only available for Ambon, Makassar or Jayapura.',
    'Kode Booking / PNR': 'Booking code / PNR', 'Daftar Penumpang & Nomor Kursi': 'Passengers & seats',
    'Belum Ada Riwayat Pemesanan': 'No bookings yet', 'Mulai cari jadwal penerbangan dan terbitkan E-Ticket pertama Anda.': 'Find a flight and create your first e-ticket.',
    'Cari Tiket Sekarang': 'Find a flight', 'DIBATALKAN': 'CANCELLED', 'AKTIF • E-TICKET TERBIT': 'ACTIVE • E-TICKET ISSUED',
    'Lihat E-Ticket': 'View e-ticket', 'Batalkan': 'Cancel',
    'Simulasi pembatalan selesai · Tidak ada transaksi dana': 'Simulated cancellation complete · No funds were transferred',
    'Jadwal saat ini:': 'Current departure:', 'Pilih Tanggal Keberangkatan Baru': 'Choose a new departure date',
    'Simpan Perubahan Jadwal': 'Save new departure date', 'Salin Kode': 'Copy code',
    'Daftar Member NusaWing': 'Create a NusaWing account', 'Daftar & Masuk Sekarang': 'Create account & log in',
    'Keluar Akun': 'Log out', 'Anda telah keluar dari akun': 'You have been logged out.',
    'Pesan bantuan tersimpan untuk simulasi layanan pelanggan.': 'Your support request was saved for this service simulation.',
    'Diskon Langsung Rp 150.000': 'Save Rp 150.000 instantly',
    'Berlaku untuk semua rute domestik dengan minimum transaksi Rp 1.000.000.': 'Available on every domestic route with a minimum spend of Rp 1.000.000.',
    'TERLARIS': 'POPULAR', 'Potongan 12% Rute Timur Indonesia': '12% off eastern Indonesia routes',
    'Eksplorasi Ambon, Makassar, dan Jayapura lebih hemat hingga Rp 300.000.': 'Explore Ambon, Makassar and Jayapura and save up to Rp 300.000.',
    'RUTE TIMUR': 'EASTERN ROUTES', 'Cashback Potongan Rp 85.000': 'Save Rp 85.000',
    'Tanpa minimum pembelian khusus pemesanan penerbangan kelas Ekonomi & Bisnis.': 'No minimum spend on Economy and Business cabin bookings.', 'SEMUA RUTE': 'ALL ROUTES',
    'Asal permintaan tidak diizinkan.': 'This request origin is not allowed.',
    'Silakan masuk untuk mengakses pesanan.': 'Please log in to access your bookings.',
    'Nama, email, dan kata sandi minimal 6 karakter wajib diisi.': 'Enter your name, email and a password of at least 6 characters.',
    'Email sudah terdaftar.': 'This email is already registered.', 'Registrasi gagal.': 'Registration failed.',
    'Data login tidak valid.': 'The login details are invalid.', 'Email atau kata sandi tidak sesuai.': 'The email or password is incorrect.',
    'Data booking belum lengkap atau tidak valid.': 'The booking details are incomplete or invalid.',
    'Kode booking sudah digunakan.': 'This booking code has already been used.', 'Booking gagal disimpan.': 'The booking could not be saved.',
    'Booking tidak ditemukan.': 'Booking not found.', 'Pesanan yang dibatalkan tidak dapat diubah.': 'Cancelled bookings cannot be changed.',
    'Perubahan pesanan tidak valid.': 'The booking changes are invalid.', 'Tanggal keberangkatan tidak valid.': 'The departure date is invalid.',
    'Pesan bantuan wajib diisi.': 'Enter a support message.', 'Endpoint tidak ditemukan.': 'Endpoint not found.',
    'Tidak ditemukan.': 'Not found.', 'JSON tidak valid.': 'The request contains invalid JSON.',
    'Permintaan tidak dapat diproses.': 'The request could not be processed.',
    'Server tidak dapat memproses permintaan.': 'The server could not process the request.',
    'Tidak dapat terhubung. Silakan coba lagi.': 'Unable to connect. Please try again.',
    'Kolom ini wajib diisi.': 'Please complete this field.', 'Masukkan alamat email yang valid.': 'Enter a valid email address.',
    'Periksa nilai yang dimasukkan.': 'Check the value entered.'
  };
  let language = 'en';
  try { if (window.localStorage.getItem('nusawing_language') === 'id') language = 'id'; } catch { /* Optional preference. */ }
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const validationMessages = new WeakMap();
  const reverse = new Map();
  for (const [id, en] of Object.entries(catalog)) if (!reverse.has(en)) reverse.set(en, id);
  const aliases = new Map([
    ['Failed to fetch', 'Tidak dapat terhubung. Silakan coba lagi.'],
    ['NetworkError when attempting to fetch resource.', 'Tidak dapat terhubung. Silakan coba lagi.'],
    ['Load failed', 'Tidak dapat terhubung. Silakan coba lagi.'],
    ['Please fill out this field.', 'Kolom ini wajib diisi.']
  ]);
  const terms = { 'Penumpang': 'Passenger', 'Orang': 'people', 'Kelas': 'Class', 'Bisnis': 'Business', 'Ekonomi': 'Economy', 'Dewasa': 'Adult', 'Anak': 'Child', 'Bayi': 'Infant', 'Kabin': 'Cabin', 'Kursi': 'Seat', 'terpilih': 'selected', 'terisi': 'occupied', 'Status Simulasi': 'Simulation status', 'SIMULASI': 'SIMULATION' };
  const escapeRE = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const dateMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const englishMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const locale = () => language === 'id' ? 'id-ID' : 'en-GB';

  function formatDates(value) {
    return value.replace(/\b(?:Sen|Sel|Rab|Kam|Jum|Sab|Min|Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s+(\d{1,2})\s+([A-Za-z]{3,4})\s+(\d{4})\b/g, (whole, day, month, year) => {
      if (month === 'Sept') month = 'Sep';
      const index = Math.max(dateMonths.indexOf(month), englishMonths.indexOf(month));
      if (index < 0) return whole;
      const date = new Date(Date.UTC(Number(year), index, Number(day)));
      return new Intl.DateTimeFormat(locale(), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
    });
  }

  function translate(value) {
    const input = String(value ?? '');
    const text = input.replace(/\s+/g, ' ').trim();
    if (!text) return input;
    const surround = result => input.match(/^\s*/)[0] + result + input.match(/\s*$/)[0];
    const canonical = aliases.get(text) || (Object.hasOwn(catalog, text) ? text : reverse.get(text) || text);
    const welcome = canonical.match(/^Selamat datang, (.+)!$/);
    if (welcome) return surround(language === 'id' ? canonical : `Welcome, ${welcome[1]}!`);
    if (language === 'id') {
      const result = canonical.replace(/^(Booking belum tersimpan|Perubahan jadwal gagal|Pembatalan gagal|Pesan belum terkirim): (.+)$/, (_, prefix, error) => `${prefix}: ${translate(error)}`);
      return surround(formatDates(result).replace(/\b(\d+)h (\d+)m\b/g, '$1j $2m'));
    }
    let result = Object.hasOwn(catalog, canonical) ? catalog[canonical] : undefined;
    if (result === undefined) {
      const patterns = [
        [/^Hapus (.+) dari perbandingan$/, (_, flight) => `Remove ${flight} from comparison`],
        [/^Kursi ([A-Z0-9]+)(, terisi)?$/, (_, seat, occupied) => `Seat ${seat}${occupied ? ', occupied' : ''}`],
        [/^(\d+) kursi$/, (_, count) => `${count} ${count === '1' ? 'seat' : 'seats'}`],
        [/^Status Simulasi \((.+)\)$/, (_, payment) => `Simulation status (${translate(payment)})`],
        [/^(\d+) Penumpang$/, (_, count) => `${count} ${count === '1' ? 'passenger' : 'passengers'}`],
        [/^Kelas (.+)$/, (_, cabin) => `${translate(cabin)} class`],
        [/^Rute diperbarui: (.+)$/, (_, route) => `Route updated: ${route}`],
        [/^Rincian Penumpang \((\d+) Orang\)$/, (_, count) => `Passenger details (${count} ${count === '1' ? 'person' : 'people'})`],
        [/^Denah Kursi Kabin \((.+)\)$/, (_, aircraft) => `Cabin seat map (${aircraft})`],
        [/^BANDINGKAN PENERBANGAN · (\d)\/2$/, (_, count) => `COMPARE FLIGHTS · ${count}/2`],
        [/^Armada: (.+) • Kelas (.+)$/, (_, aircraft, cabin) => `Aircraft: ${aircraft} • Cabin: ${translate(cabin)}`],
        [/^Transit 1x di (.+) \(durasi transit ±1 jam 15 menit\)$/, (_, city) => `1 stop in ${city} (approximately 1h 15m)`],
        [/^1 Transit \((.+)\)$/, (_, city) => `1 stop (${city})`],
        [/^Promo berhasil! Hemat (.+)$/, (_, amount) => `Offer applied! Save ${amount}`],
        [/^Tiket Dasar \((\d+) Penumpang\)$/, (_, count) => `Base fare (${count} ${count === '1' ? 'passenger' : 'passengers'})`],
        [/^Diskon Promo \((.+)\)$/, (_, code) => `Offer discount (${code})`],
        [/^Minimal transaksi (.+) untuk kode ini$/, (_, amount) => `Minimum spend ${amount} for this code`],
        [/^Kode (.+) berhasil diterapkan!$/, (_, code) => `Code ${code} applied!`],
        [/^Booking belum tersimpan: (.+)$/, (_, error) => `Booking not saved: ${translate(error)}`],
        [/^Simulasi pemesanan berhasil\. Kode: (.+)$/, (_, code) => `Simulated booking created. Code: ${code}`],
        [/^Perubahan jadwal gagal: (.+)$/, (_, error) => `Reschedule failed: ${translate(error)}`],
        [/^Jadwal (.+) berhasil diubah ke (.+)$/, (_, code, date) => `Booking ${code} moved to ${formatDates(date)}`],
        [/^Pembatalan gagal: (.+)$/, (_, error) => `Cancellation failed: ${translate(error)}`],
        [/^Pesanan (.+) berhasil dibatalkan$/, (_, code) => `Booking ${code} cancelled`],
        [/^Salin kode (.+) untuk digunakan saat pembayaran\.$/, (_, code) => `Copy code ${code} to use at payment.`],
        [/^Kode promo (.+) disalin! Gunakan saat pembayaran\.$/, (_, code) => `Offer code ${code} copied! Use it at payment.`],
        [/^Clipboard tidak tersedia\. Salin kode (.+) secara manual\.$/, (_, code) => `Clipboard unavailable. Copy code ${code} manually.`],
        [/^Pesan belum terkirim: (.+)$/, (_, error) => `Message not sent: ${translate(error)}`],
        [/^(.+) • (\d+) Penumpang • Kelas (.+)$/, (_, date, count, cabin) => `${formatDates(date)} • ${count} ${count === '1' ? 'passenger' : 'passengers'} • ${translate(cabin)}`]
      ];
      const matched = patterns.find(([pattern]) => pattern.test(canonical));
      result = matched ? canonical.replace(matched[0], matched[1]) : canonical;
      if (!matched) {
        for (const [id, en] of Object.entries(terms)) result = result.replace(new RegExp(`\\b${escapeRE(id)}\\b`, 'g'), en);
        result = result.replace(/\bLangsung\b/g, 'Non-stop').replace(/\b1 transit\b/g, '1 stop');
      }
    }
    result = formatDates(result).replace(/\b(\d+)j\s+(\d+)m\b/g, '$1h $2m');
    result = result.replace(/\bRp\s*(\d(?:[\d.,]*\d)?)/g, (_, amount) => `Rp ${Number(amount.replace(/[.,]/g, '')).toLocaleString('en-GB')}`);
    return surround(result);
  }

  const attributes = ['aria-label', 'aria-description', 'aria-valuetext', 'title', 'placeholder', 'alt'];
  function excluded(node) {
    for (let parent = node.nodeType === 1 ? node : node.parentElement; parent; parent = parent.parentElement) {
      if (parent.hasAttribute?.('data-i18n-ignore') || ['SCRIPT', 'STYLE', 'CODE', 'NOSCRIPT'].includes(parent.tagName)) return true;
    }
    return false;
  }
  function update(holder, key, current, write) {
    const previous = holder.get(key);
    const source = previous?.output === current ? previous.source : current;
    const output = translate(source);
    holder.set(key, { source, output });
    if (current !== output) write(output);
  }
  function apply(root = document.documentElement) {
    if (!root || excluded(root)) return;
    if (root.nodeType === 3) {
      update(originalText, root, root.nodeValue, value => { root.nodeValue = value; });
      return;
    }
    if (root.nodeType === 1) {
      let saved = originalAttributes.get(root);
      if (!saved) { saved = new Map(); originalAttributes.set(root, saved); }
      for (const name of attributes) {
        const value = root.getAttribute(name);
        if (value !== null) update(saved, name, value, next => root.setAttribute(name, next));
      }
      if (root.tagName === 'META' && root.getAttribute('name') === 'description') {
        const value = root.getAttribute('content');
        if (value !== null) update(saved, 'content', value, next => root.setAttribute('content', next));
      }
      if (['INPUT', 'TEXTAREA', 'SVG'].includes(root.tagName?.toUpperCase())) return;
    }
    for (const child of root.childNodes || []) apply(child);
  }
  function syncControls() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.getAttribute('data-language') === language)));
  }
  function setLanguage(next) {
    if (!['en', 'id'].includes(next)) return false;
    language = next;
    try { window.localStorage.setItem('nusawing_language', next); } catch { /* Search and booking remain usable. */ }
    syncControls();
    apply();
    document.querySelectorAll('input, select, textarea').forEach(input => {
      const saved = validationMessages.get(input);
      if (saved && input.validationMessage === saved.output) {
        saved.output = translate(saved.source);
        input.setCustomValidity(saved.output);
      }
    });
    window.dispatchEvent(new CustomEvent('nusawing:languagechange', { detail: { language } }));
    return true;
  }
  window.NusaWingLocale = { get language() { return language; }, translate, apply, setLanguage, get locale() { return locale(); } };
  syncControls();
  const observer = new MutationObserver(records => {
    const roots = new Set();
    records.forEach(record => {
      if (record.type === 'childList') record.addedNodes.forEach(node => roots.add(node));
      else roots.add(record.target);
    });
    roots.forEach(root => apply(root));
  });
  observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attributes });
  document.addEventListener('DOMContentLoaded', () => { syncControls(); apply(); });
  document.addEventListener('invalid', event => {
    const input = event.target;
    if (!input.setCustomValidity || !input.validity) return;
    const message = input.validity.valueMissing ? 'Kolom ini wajib diisi.' : input.validity.typeMismatch ? 'Masukkan alamat email yang valid.' : 'Periksa nilai yang dimasukkan.';
    const output = translate(message);
    validationMessages.set(input, { source: message, output });
    input.setCustomValidity(output);
  }, true);
  document.addEventListener('input', event => {
    validationMessages.delete(event.target);
    event.target.setCustomValidity?.('');
  }, true);
  apply();
})();

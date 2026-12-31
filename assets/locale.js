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
    'Indonesia,': 'Indonesia,', 'dari sudut baru.': 'a fresh perspective.',
    'tanpa batas.': 'without limits.',
    'Penerbangan domestik lintas Nusantara dengan harga terbuka, peta kursi 2D yang presisi, dan e-ticket dalam satu tempat.': 'Domestic flights across the archipelago with open fares, a clear 2D seat map, and e-tickets in one place.',
    '11 bandara domestik · 6 maskapai': '11 domestic airports · 6 airlines',
    'Jaringan domestik NusaWing': 'NusaWing domestic network',
    'BANDARA': 'AIRPORTS',
    '6 MASKAPAI': '6 AIRLINES',
    'TERBANG': 'FLY',
    'MELINTASI': 'ACROSS',
    'NUSANTARA.': 'NUSANTARA.',
    'Harga terbuka · Denah kursi 2D': 'Open fares · 2D seat map',
    'Pesawat 2D NusaWing Airbus A320': 'NusaWing 2D Airbus A320 aircraft',
    'Profil rute 2D': '2D route profile',
    'Menu utama pemesanan': 'Primary booking menu',
    'Cari Penerbangan': 'Book flights',
    'Promo & Voucher': 'Offers & Vouchers',
    'Temukan ritme pulau': 'Find your island rhythm',
    'Tepi laut di timur': 'Where the sea meets the east',
    'Gugusan pulau murni': 'Clear waters in West Papua',
    'Nama lengkap': 'Full name',
    'DESTINASI PILIHAN': 'FEATURED DESTINATIONS',
    'Ke mana rute berikutnya?': 'Where to next?',
    'Tiga rute domestik ikonik yang menghubungkan Jawa, Kepulauan Sunda Kecil, dan Papua Barat.': 'Three iconic domestic routes connecting Java, the Lesser Sundas, and West Papua.',
    'Gugusan pulau murni di Papua Barat.': 'Clear island waters in West Papua.',
    'PERBANDINGAN': 'COMPARISON',
    'Daftar singkat tujuan pilihanmu.': 'A shortlist of saved destinations.',
    'Bandingkan hingga dua penerbangan sebelum memutuskan.': 'Compare up to two flights before deciding.',
    'JADWAL & TARIF': 'SCHEDULES & FARES',
    'PENAWARAN NUSAWING': 'NUSAWING OFFERS',
    'RIWAYAT PERJALANAN': 'TRIP HISTORY',
    'Pilih kabin, kursi 2D, dan bagasi.': 'Choose your cabin, 2D seat and baggage.',
    'Usia 2-11 tahun': 'Ages 2-11',
    'Rute aktif': 'Active route',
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
    'Mulai lagi dari tempat terakhir.': 'Pick up where you left off.',
    'DESTINASI TERSIMPAN': 'SAVED DESTINATIONS', 'Daftar kecil untuk': 'A little list for', 'perjalanan besar.': 'big journeys.',
    'PILIHAN TENANG': 'TAKE YOUR TIME',
    'Bandingkan hingga dua penerbangan sebelum memutuskan.': 'Compare up to two flights before deciding.',
    'Lihat jadwal': 'Explore flights',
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
    'Langit baru menantimu.': 'New skies await.',
    'Bandingkan waktu terbang dan harga tiket.': 'Compare flight times and fares.',
    'Memuat jadwal penerbangan terbaik...': 'Finding your flights…', 'Urutkan:': 'Sort by:',
    'Termurah': 'Lowest price', 'Paling Awal': 'Earliest departure', 'Tercepat': 'Shortest journey',
    'Filter Jadwal': 'Filter flights', 'Maskapai': 'Airlines', 'Jumlah Transit': 'Stops',
    'Langsung (Direct)': 'Non-stop', '1 Transit': '1 stop', 'Waktu Keberangkatan': 'Departure time',
    'Pagi': 'Morning', 'Siang': 'Afternoon', 'Malam': 'Evening',
    'Hasil pencarian penerbangan': 'Flight search results', 'Bandingkan penerbangan': 'Compare flights',
    'Penawaran Terbatas NusaWing': 'NusaWing limited offers', 'Promo Tiket Pesawat & Kode Voucher': 'Flight offers & voucher codes',
    'Salin kode promo di bawah ini dan gunakan saat proses pembayaran tiket Anda.': 'Copy an offer code below and apply it at checkout.',
    'Pesanan & Rencana Perjalanan': 'My bookings & itineraries',
    'Lihat rencana perjalanan, ubah jadwal, atau batalkan pesanan Anda.': 'View itineraries, change dates or cancel a booking.',
    'Pesan Tiket Baru': 'Book another flight', '• Platform Pemesanan Tiket Pesawat Indonesia': '• Domestic flight booking in Indonesia',
    'Syarat Promo': 'Offer terms', 'Akun Member': 'Member account',
    'Detail penerbangan': 'Flight details', 'Detail Penerbangan & Fasilitas': 'Flight details & amenities',
    'Tutup dialog': 'Close dialog', 'Pemesanan tiket': 'Flight booking', 'Pemesanan Tiket Penerbangan': 'Book your flight',
    'Alur pemesanan': 'Booking progress',
    'Data Penumpang': 'Passenger details', 'Pilih Kursi & Add-on': 'Seats & extras', 'Pembayaran': 'Payment',
    'Rencana perjalanan': 'Itinerary', 'Rencana Perjalanan NusaWing': 'NusaWing itinerary', 'Cetak / PDF': 'Print / PDF',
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
    'Perbandingan dua penerbangan': 'Comparison of two flights', 'Detail': 'Details',
    'Rute': 'Route', 'Waktu': 'Time', 'Durasi': 'Duration', 'Transit': 'Stops', 'Tarif penerbangan': 'Flight fare',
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
    'Terapkan': 'Apply', 'Rincian Biaya': 'Cost breakdown', 'Masukkan kode (misal: NUSAWING50)': 'Enter a code (e.g. NUSAWING50)',
    'Pajak & Biaya Layanan Bandara': 'Taxes & airport service fees', 'Add-on Bagasi / Asuransi': 'Baggage / insurance extras',
    'Total Bayar': 'Total', 'Simpan pesanan': 'Save booking',
    '← Kembali ke Pemilihan Kursi': '← Back to seat selection',
    'Kode promo tidak valid atau sudah kedaluwarsa': 'This offer code is invalid or has expired.',
    'Promo ini hanya berlaku ke Ambon, Makassar, atau Jayapura.': 'This offer is only available for Ambon, Makassar or Jayapura.',
    'Referensi NusaWing': 'NusaWing reference', 'Daftar Penumpang & Nomor Kursi': 'Passengers & seats',
    'Belum Ada Riwayat Pemesanan': 'No bookings yet', 'Mulai cari jadwal penerbangan dan terbitkan E-Ticket pertama Anda.': 'Find a flight and create your first e-ticket.',
    'Cari Tiket Sekarang': 'Find a flight', 'DIBATALKAN': 'CANCELLED', 'AKTIF • E-TICKET TERBIT': 'ACTIVE • E-TICKET ISSUED',
    'Lihat perjalanan': 'View itinerary', 'Batalkan': 'Cancel',
    'Pesanan telah dibatalkan.': 'Booking cancelled.',
    'Jadwal saat ini:': 'Current departure:', 'Pilih Tanggal Keberangkatan Baru': 'Choose a new departure date',
    'Simpan Perubahan Jadwal': 'Save new departure date', 'Salin Kode': 'Copy code',
    'Daftar Member NusaWing': 'Create a NusaWing account', 'Daftar & Masuk Sekarang': 'Create account & log in',
    'Keluar Akun': 'Log out', 'Anda telah keluar dari akun': 'You have been logged out.',
    'Terima kasih. Pesan Anda telah disimpan.': 'Thank you. Your message has been saved.',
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
    'Periksa nilai yang dimasukkan.': 'Check the value entered.',

    'Virtual Account Mandiri': 'Mandiri virtual account',
    'Virtual Account BCA': 'BCA virtual account',
    'GoPay / E-Wallet': 'GoPay / e-wallet',
    // Cinematic discovery and complete task/recovery copy. Source strings may be EN or ID.
    "NusaWing | Sudut baru dimulai di sini": "NusaWing | A new view starts here",
    "Jelajahi Indonesia bersama NusaWing. Bandingkan tarif, pilih kursi, dan simpan rencana perjalanan Anda.": "Explore Indonesia with NusaWing. Compare fares, choose seats and save your itinerary.",
    "Navigasi utama": "Main navigation",
    "INDONESIA, DARI SUDUT BARU": "INDONESIA, A FRESH PERSPECTIVE",
    "Sudut baru, cerita baru.": "A new view, a new story.",
    "Temukan penerbangan di Indonesia. Sisakan ruang untuk cerita baru.": "Find flights across Indonesia. Leave room for a new story.",
    "Tiga teluk. Ritme yang berbeda.": "Three bays. A different rhythm.",
    "Tempat berikutnya, pilihanmu.": "Your next destination, your choice.",
    "Sudut baru,": "A new view,",
    "cerita baru.": "a new story.",
    "Temukan penerbangan di Indonesia.": "Find flights across Indonesia.",
    "Sisakan ruang untuk cerita baru.": "Leave room for a new story.",
    "Nusantara menunggu": "The Archipelago awaits",
    "Tiga teluk.": "Three bays.",
    "Ritme yang berbeda.": "A different rhythm.",
    "Pulau Padar, melalui Labuan Bajo · LBJ": "Padar Island, via Labuan Bajo · LBJ",
    "Jelajahi rute ini": "Explore this route",
    "PERJALANAN BERIKUTNYA": "YOUR NEXT JOURNEY",
    "Ubah pencarian": "Edit search",
    "Jenis perjalanan": "Trip type",
    "Utama": "First",
    "Pulang-pergi menggunakan estimasi tarif, tanpa pemilihan penerbangan pulang terpisah.": "Round-trip fares are estimates; a separate return flight is not selected.",
    "SIMPAN RENCANAMU": "KEEP YOUR PLANS",
    "Tempat berikutnya,": "Your next destination,",
    "pilihanmu.": "your choice.",
    "Atur ulang": "Reset",
    "Informasi": "Information",
    "Tampilan solid": "Solid surfaces",
    "Navigasi seluler": "Mobile navigation",
    "Pesanan": "Bookings",
    "Kursi & Tambahan": "Seats & extras",
    "Tinjau & Simpan": "Review & save",
    "Pusat Bantuan NusaWing": "NusaWing help centre",
    "Tentang NusaWing & pusat bantuan": "About NusaWing & help centre",
    "Periksa jatah bagasi di bagian Fasilitas pada detail penerbangan Anda.": "Check your baggage allowance under Amenities in the flight details.",
    "Hemat Rp 85.000": "Save Rp 85.000",
    "Tanpa minimum transaksi. Berlaku setiap hari untuk semua kelas kabin.": "No minimum spend and no day or cabin restrictions.",
    "Layanan penuh": "Full Service",
    "Layanan menengah": "Medium Service",
    "Bertarif rendah · Smart": "Smart LCC",
    "Bertarif rendah · Value": "Value LCC",
    "Respons akun tidak valid.": "The account response is invalid.",
    "Respons pesanan tidak valid.": "The bookings response is invalid.",
    "Respons simpan tidak valid.": "The save response is invalid.",
    "Respons perubahan tidak valid. Periksa riwayat pesanan.": "The change response is invalid. Check your booking history.",
    "Fasilitas": "Amenities",
    "Periksa status pemesanan sebelumnya sebelum membuat pesanan baru.": "Check the status of your previous booking attempt before creating another booking.",
    "Lengkapi nama, email, dan nomor telepon pemesan.": "Enter the contact person's name, email and phone number.",
    "Lengkapi nama dan identitas setiap penumpang.": "Enter every passenger's name and identification details.",
    "Rincian perjalanan": "Itinerary details",
    "Maskapai & penerbangan": "Airline & flight",
    "Berangkat": "Departure",
    "Tiba": "Arrival",
    "Periksa status tersimpan": "Check saved status",
    "Daftar terbaru belum memuat pesanan ini. Permintaan awal masih mungkin selesai; mencoba lagi dapat membuat pesanan ganda.": "This booking is not in the latest list yet. The original request may still complete; trying again could create a duplicate booking.",
    "Periksa lagi": "Check again",
    "Coba lagi dengan risiko duplikat": "Retry with duplicate risk",
    "Lihat pesanan tersimpan": "View saved bookings",
    "Ringkasan pemesanan": "Booking summary",
    "Bagasi ekstra": "Extra baggage",
    "NusaSafe": "NusaSafe",
    "Diskon Promo": "Offer discount",
    "Estimasi total": "Estimated total",
    "Menyimpan pesanan…": "Saving booking…",
    "Memeriksa status…": "Checking status…",
    "Pesanan tersimpan": "Booking saved",
    "Geser denah atau gunakan daftar pilihan kursi di bawahnya. Kursi yang belum dipilih akan diisi otomatis sebelum tinjauan.": "Scroll the map or use the seat selection lists below. Unselected seats will be assigned automatically before review.",
    "○ Tersedia": "○ Available",
    "✓ Dipilih": "✓ Selected",
    "× Terisi": "× Occupied",
    "Pilih kursi melalui daftar": "Choose seats from a list",
    "Otomatis sebelum tinjauan": "Assign automatically before review",
    "Biaya tambahan per pesanan.": "Extra charge per booking.",
    "Tambahkan biaya asuransi ke estimasi perjalanan.": "Include insurance in your trip estimate.",
    "Tinjau pemesanan": "Review booking",
    "Tinjau Data Pemesan": "Review contact details",
    "Kursi": "Seat",
    "Bayi tanpa kursi terpisah": "Infant without a separate seat",
    "Metode pilihan disimpan bersama pesanan. Jangan masukkan data pembayaran.": "Your preference is saved with your booking. Do not enter payment details.",
    "Promo yang diterapkan:": "Applied offer:",
    "Tidak memenuhi syarat untuk total saat ini; potongan Rp 0.": "Not eligible at the current total; discount Rp 0.",
    "Kode promo tidak valid.": "This offer code is invalid.",
    "Menyimpan pesanan. Jangan kirim ulang; status akan diperiksa bila respons terputus.": "Saving your booking. Do not submit again; the status will be checked if the response is interrupted.",
    "Akun berubah. Masuk kembali sebelum menyimpan.": "The account has changed. Log in again before saving.",
    "Beberapa pesanan cocok dengan percobaan ini. Periksa riwayat; penyimpanan ulang diblokir.": "Several bookings match this attempt. Check your history; saving again is blocked.",
    "Respons penyimpanan terputus. Pesanan mungkin sudah tersimpan; status akan diperiksa sebelum mencoba lagi.": "The save response was interrupted. Your booking may already be saved; its status will be checked before any retry.",
    "Memeriksa pesanan tersimpan. Tidak mengirim pemesanan baru.": "Checking saved bookings. No new booking is being submitted.",
    "Akun berubah. Masuk kembali untuk memeriksa pesanan.": "The account has changed. Log in again to check your bookings.",
    "Pemeriksaan selesai: belum ada pesanan baru yang cocok.": "Check complete: no matching new booking was found yet.",
    "Rencana perjalanan tidak tersedia untuk pesanan ini.": "An itinerary is not available for this booking.",
    "NusaWing · Rencana perjalanan": "NusaWing · Itinerary",
    "Total estimasi biaya": "Estimated trip cost",
    "Memeriksa akun…": "Checking account…",
    "Riwayat akan dimuat setelah sesi akun diperiksa.": "Your history will load after the account session has been checked.",
    "Akun belum dapat diperiksa": "Unable to check your account",
    "Coba lagi": "Try again",
    "Masuk untuk melihat pesanan": "Log in to view your bookings",
    "Riwayat pemesanan tersimpan di akun, bukan di perangkat ini.": "Booking history is saved to your account, not on this device.",
    "Memuat pesanan…": "Loading bookings…",
    "Mengambil riwayat pesanan dari akun Anda.": "Retrieving booking history from your account.",
    "Pesanan belum dapat dimuat": "Unable to load bookings",
    "Muat ulang pesanan": "Reload bookings",
    "Riwayat belum dimuat": "History not loaded yet",
    "Muat riwayat untuk memeriksa pesanan tersimpan.": "Load your history to check saved bookings.",
    "Muat pesanan": "Load bookings",
    "Cari penerbangan dan simpan pesanan pertama Anda.": "Find a flight and save your first booking.",
    "Perbarui riwayat": "Refresh history",
    "PESANAN TERSIMPAN": "SAVED BOOKING",
    "Konfirmasi pembatalan": "Confirm cancellation",
    "Batalkan pesanan ini?": "Cancel this booking?",
    "Pesanan yang dibatalkan tidak dapat dipulihkan.": "Cancellation cannot be undone.",
    "Tidak ada transaksi dana atau pengembalian uang.": "No money is charged or refunded.",
    "Pertahankan pesanan": "Keep booking",
    "Menyimpan pembatalan…": "Saving cancellation…",
    "Ya, batalkan pesanan": "Yes, cancel booking",
    "Jadwal saat ini": "Current departure",
    "Hanya tanggal keberangkatan yang diubah. Jadwal penerbangan, kursi, tarif, dan tanggal pulang tetap.": "Only the departure date changes. Flight times, seats, fares and the return date stay the same.",
    "Menyimpan perubahan jadwal…": "Saving departure date change…",
    "Tanggal keberangkatan harus valid dan tidak melewati tanggal pulang.": "Enter a valid departure date no later than the return date.",
    "Memproses…": "Processing…",
    "Pesan bantuan wajib diisi, maksimal 5.000 karakter.": "Enter a support message of up to 5,000 characters.",
    "Menyimpan pesan…": "Saving message…",
    "Pesan bantuan tersimpan.": "Your support message was saved.",

    // Compact gallery/explore additions follow the preserved original catalog.
    "Foto sebelumnya": "Previous photo",
    "Foto berikutnya": "Next photo",
    "Jelajahi": "Explore",
    "Galeri perjalanan": "Trip gallery",
    "Buka galeri perjalanan": "Open trip gallery",
    "Jelajahi NusaWing": "Explore NusaWing",
    "Simpan destinasi": "Save destination",
    "Pilih foto destinasi": "Choose destination photo",
    "NUSANTARA, DALAM BINGKAI": "THE ISLANDS, IN FOCUS",
    "DALAM SATU TEMPAT": "EVERYTHING, IN ONE PLACE",
    "Unsplash · foto destinasi": "Unsplash · destination photography",
    "Tentang NusaWing": "About NusaWing",
    "Ruang untuk ritme pulau.": "Make room for island time.",
    "Gugusan pulau, sejauh mata memandang.": "Islands, as far as the eye can see.",

    // Floating account and return-to-discovery copy follows the discovery catalog.
    "RUANG PERJALANAN": "YOUR TRAVEL SPACE",
    "Akun saya": "My account",
    "Informasi akun": "Account information",
    "Email": "Email address",
    "Telepon": "Phone",
    "Belum tersedia": "Not available",
    "Nama belum tersedia": "Name not available",
    "Menu akun": "Account menu",
    "Pesanan & perjalanan": "Bookings & trips",
    "Destinasi tersimpan": "Saved destinations",
    "Preferensi akun": "Account preferences",
    "Keluar": "Log out",
    "Memeriksa sesi akun…": "Checking your account session…",
    "Sesi belum dapat diperiksa. Buka pesanan untuk mencoba lagi.": "Your session could not be checked. Open bookings to try again.",
    "Memuat riwayat pesanan…": "Loading booking history…",
    "Riwayat belum dapat dimuat. Buka pesanan untuk mencoba lagi.": "Booking history could not be loaded. Open bookings to try again.",
    "Riwayat belum dimuat. Buka pesanan untuk memuatnya.": "Booking history has not loaded. Open bookings to load it.",
    "Sedang keluar…": "Signing out…",
    "Keluar akun belum dapat dipastikan. Coba lagi.": "Sign-out could not be confirmed. Try again.",
    "Menu ini belum tersedia. Tutup lalu coba lagi.": "This menu is not available yet. Close it and try again.",
    "Pilihan bahasa belum tersedia. Tutup lalu coba lagi.": "Language options are not available yet. Close this menu and try again.",
    "Kembali ke pencarian": "Back to search",
    "Terlalu banyak percobaan. Coba lagi nanti.": "Too many attempts. Please try again later.",
    "Layanan NusaWing sementara tidak tersedia. Coba lagi nanti.": "NusaWing is temporarily unavailable. Please try again later.",
    "Alamat email tidak valid.": "The email address is not valid.",
    "Kode booking tidak valid.": "The booking code is not valid.",
    "Lepaskan satu kursi atau ubah pilihan di daftar penumpang.": "Deselect a seat or change it in the passenger list.",
    "Langsung ke konten utama": "Skip to main content",
    "Ubah tanggal pulang": "Change return date",
    "Penerbangan ini tiba keesokan harinya. Pilih tanggal pulang pada atau setelah tanggal tiba.": "This flight arrives the next day. Choose a return date on or after arrival.",
    "Pilih tanggal keberangkatan yang memungkinkan Anda tiba sebelum atau pada tanggal pulang.": "Choose a departure date that lets you arrive on or before the return date.",
    "Edit profil": "Edit profile",
    "Tutup editor profil": "Close profile editor",
    "Simpan profil": "Save profile",
    "Sedang menyimpan perubahan…": "Saving changes…",
    "Profil berhasil diperbarui.": "Profile updated.",
    "Profil belum dapat diperbarui. Coba lagi.": "Could not update your profile. Try again.",
    "Periksa nama dan nomor telepon.": "Check the name and phone number.",
    "Browser ini tidak menyediakan kriptografi aman untuk melindungi pemesanan. Muat ulang halaman pada koneksi tepercaya lalu coba lagi.": "This browser cannot create a secure booking key. Reload this page over a trusted connection and try again.",
    "Navigasi foto": "Photo navigation",
    "Destinasi pilihan": "Featured destinations",
    "Gunung Rinjani dan lanskap Lombok": "Mount Rinjani and the Lombok landscape",
    "Lanskap vulkanik di kaki Rinjani.": "Volcanic landscapes at the foot of Rinjani.",
    "Pantai dan batu granit di Belitung": "Beaches and granite boulders in Belitung",
    "Pantai tenang dan batu granit.": "Quiet beaches and granite boulders.",
    "Kawah Ijen di Banyuwangi": "Ijen Crater in Banyuwangi",
    "Gerbang menuju birunya Kawah Ijen.": "A gateway to the blue of Ijen Crater.",
    "Pulau vulkanik di Ternate": "The volcanic island of Ternate",
    "Jejak kepulauan rempah.": "Traces of the Spice Islands.",
    "Perairan jernih Kepulauan Wakatobi": "The clear waters of the Wakatobi Islands",
    "Kepulauan di jantung segitiga karang.": "Islands at the heart of the Coral Triangle.",
    "Atap gonjong rumah adat Minangkabau": "The sweeping roof of a traditional Minangkabau house",
    "Dari Padang, telusuri dataran tinggi Minangkabau.": "From Padang, head into the Minangkabau highlands.",
    "Penyu hijau di atas terumbu karang Bunaken": "A green sea turtle above the reef at Bunaken",
    "Berenang bersama penyu di Bunaken.": "Swim with sea turtles at Bunaken.",
    "Puncak Gunung Bromo di atas kabut pagi": "Mount Bromo rising above the morning mist",
    "Saksikan fajar di atas lautan pasir Bromo.": "Watch dawn break over the sea of sand at Bromo.",
    "Jembatan Ampera melintasi Sungai Musi": "Ampera Bridge across the Musi River",
    "Susuri Sungai Musi di bawah Jembatan Ampera.": "Cruise beneath Ampera Bridge on the Musi River.",
    "Menara kembar Lawang Sewu di Semarang": "The twin towers of Lawang Sewu in Semarang",
    "Jelajahi lorong-lorong panjang Lawang Sewu.": "Wander the long galleries of Lawang Sewu.",
    "Di kaki Rinjani": "At the foot of Rinjani",
    "Pantai batu granit": "Granite shores",
    "Gerbang menuju Ijen": "Gateway to Ijen",
    "Kepulauan rempah": "The Spice Islands",
    "Taman laut Sulawesi": "Sulawesi's marine park",
    "Dataran tinggi Minangkabau": "Minangkabau highlands",
    "Terumbu Bunaken": "Bunaken reefs",
    "Fajar di Bromo": "Dawn at Bromo",
    "Tepian Musi": "Musi riverfront",
    "Menara Lawang Sewu": "Lawang Sewu towers",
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
  const terms = { 'Penumpang': 'Passenger', 'Orang': 'people', 'Kelas': 'Class', 'Bisnis': 'Business', 'Ekonomi': 'Economy', 'Dewasa': 'Adult', 'Anak': 'Child', 'Bayi': 'Infant', 'Kabin': 'Cabin', 'Kursi': 'Seat', 'terpilih': 'selected', 'terisi': 'occupied' };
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
      if (date.getUTCDate() !== Number(day)) return whole;
      return new Intl.DateTimeFormat(locale(), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
    });
  }
  function formatDisplay(value) {
    const duration = language === 'id'
      ? value.replace(/\b(\d+)h\s+(\d+)m\b/g, '$1j $2m')
      : value.replace(/\b(\d+)j\s+(\d+)m\b/g, '$1h $2m');
    return formatDates(duration).replace(/\bRp\s*(\d(?:[\d.,]*\d)?)/g, (_, amount) => `Rp ${Number(amount.replace(/[.,]/g, '')).toLocaleString(locale())}`);
  }

  // Anchored pairs also handle English-first/recreated nodes. Captured identities/codes
  // are opaque; only known presentation labels and nested error prose are translated.
  // Keep the original 30 message families alongside the cinematic additions.
  const patterns = [
    [/^Hapus (.+) dari perbandingan$/, /^Remove (.+) from comparison$/, flight => `Hapus ${flight} dari perbandingan`, flight => `Remove ${flight} from comparison`],
    [/^Kursi ([A-Z0-9]+)(, terisi)?$/, /^Seat ([A-Z0-9]+)(, occupied)?$/, (seat, occupied) => `Kursi ${seat}${occupied ? ', terisi' : ''}`, (seat, occupied) => `Seat ${seat}${occupied ? ', occupied' : ''}`],
    [/^(\d+) kursi$/, /^(\d+) seats?$/, count => `${count} kursi`, count => `${count} ${count === '1' ? 'seat' : 'seats'}`],
    [/^Preferensi pembayaran \((.+)\)$/, /^Payment preference \((.+)\)$/, payment => `Preferensi pembayaran (${translate(payment)})`, payment => `Payment preference (${translate(payment)})`],
    [/^(\d+) Penumpang$/, /^(\d+) passengers?$/, count => `${count} Penumpang`, count => `${count} ${count === '1' ? 'passenger' : 'passengers'}`],
    [/^Kelas (.+)$/, /^(.+) (?:class|cabin)$/, cabin => `Kelas ${translate(cabin)}`, cabin => `${translate(cabin)} ${cabin === 'First Class' ? 'cabin' : 'class'}`],
    [/^Rute diperbarui: (.+)$/, /^Route updated: (.+)$/, route => `Rute diperbarui: ${route}`, route => `Route updated: ${route}`],
    [/^(\d+)\s+MASKAPAI$/, /^(\d+) AIRLINES$/, count => `${count} MASKAPAI`, count => `${count} AIRLINES`],
    [/^Rincian Penumpang \((\d+) Orang\)$/, /^Passenger details \((\d+) (?:person|people)\)$/, count => `Rincian Penumpang (${count} Orang)`, count => `Passenger details (${count} ${count === '1' ? 'person' : 'people'})`],
    [/^Denah Kursi Kabin \((.+)\)$/, /^Cabin seat map \((.+)\)$/, aircraft => `Denah Kursi Kabin (${aircraft})`, aircraft => `Cabin seat map (${aircraft})`],
    [/^BANDINGKAN PENERBANGAN · (\d)\/2$/, /^COMPARE FLIGHTS · (\d)\/2$/, count => `BANDINGKAN PENERBANGAN · ${count}/2`, count => `COMPARE FLIGHTS · ${count}/2`],
    [/^Armada: (.+) • Kelas (.+)$/, /^Aircraft: (.+) • Cabin: (.+)$/, (aircraft, cabin) => `Armada: ${aircraft} • Kelas ${translate(cabin)}`, (aircraft, cabin) => `Aircraft: ${aircraft} • Cabin: ${translate(cabin)}`],
    [/^Transit 1x di (.+) \(durasi transit ±1 jam 15 menit\)$/, /^1 stop in (.+) \(approximately 1h 15m\)$/, city => `Transit 1x di ${city} (durasi transit ±1 jam 15 menit)`, city => `1 stop in ${city} (approximately 1h 15m)`],
    [/^1 Transit \((.+)\)$/, /^1 stop \((.+)\)$/, city => `1 Transit (${city})`, city => `1 stop (${city})`],
    [/^Promo berhasil! Hemat (.+)$/, /^Offer applied! Save (.+)$/, amount => `Promo berhasil! Hemat ${amount}`, amount => `Offer applied! Save ${amount}`],
    [/^Tiket Dasar \((\d+) Penumpang\)$/, /^Base fare \((\d+) passengers?\)$/, count => `Tiket Dasar (${count} Penumpang)`, count => `Base fare (${count} ${count === '1' ? 'passenger' : 'passengers'})`],
    [/^Diskon Promo \((.+)\)$/, /^Offer discount \((.+)\)$/, code => `Diskon Promo (${code})`, code => `Offer discount (${code})`],
    [/^Minimal transaksi (.+) untuk kode ini$/, /^Minimum spend (.+) for this code$/, amount => `Minimal transaksi ${amount} untuk kode ini`, amount => `Minimum spend ${amount} for this code`],
    [/^Kode (.+) berhasil diterapkan!$/, /^Code (.+) applied!$/, code => `Kode ${code} berhasil diterapkan!`, code => `Code ${code} applied!`],
    [/^Booking belum tersimpan: (.+)$/, /^Booking not saved: (.+)$/, error => `Booking belum tersimpan: ${translate(error)}`, error => `Booking not saved: ${translate(error)}`],
    [/^Pemesanan berhasil disimpan\. Kode: (.+)$/, /^Booking saved to your account\. Code: (.+)$/, code => `Pemesanan berhasil disimpan. Kode: ${code}`, code => `Booking saved to your account. Code: ${code}`],
    [/^Perubahan jadwal gagal: (.+)$/, /^Reschedule failed: (.+)$/, error => `Perubahan jadwal gagal: ${translate(error)}`, error => `Reschedule failed: ${translate(error)}`],
    [/^Jadwal (.+) berhasil diubah ke (.+)$/, /^Booking (.+) moved to (.+)$/, (code, date) => `Jadwal ${code} berhasil diubah ke ${date}`, (code, date) => `Booking ${code} moved to ${date}`],
    [/^Pembatalan gagal: (.+)$/, /^Cancellation failed: (.+)$/, error => `Pembatalan gagal: ${translate(error)}`, error => `Cancellation failed: ${translate(error)}`],
    [/^Pesanan (.+) berhasil dibatalkan$/, /^Booking (.+) cancelled$/, code => `Pesanan ${code} berhasil dibatalkan`, code => `Booking ${code} cancelled`],
    [/^Salin kode (.+) untuk digunakan saat pembayaran\.$/, /^Copy code (.+) to use at payment\.$/, code => `Salin kode ${code} untuk digunakan saat pembayaran.`, code => `Copy code ${code} to use at payment.`],
    [/^Kode promo (.+) disalin! Gunakan saat pembayaran\.$/, /^Offer code (.+) copied! Use it at payment\.$/, code => `Kode promo ${code} disalin! Gunakan saat pembayaran.`, code => `Offer code ${code} copied! Use it at payment.`],
    [/^Clipboard tidak tersedia\. Salin kode (.+) secara manual\.$/, /^Clipboard unavailable\. Copy code (.+) manually\.$/, code => `Clipboard tidak tersedia. Salin kode ${code} secara manual.`, code => `Clipboard unavailable. Copy code ${code} manually.`],
    [/^Pesan belum terkirim: (.+)$/, /^Message not sent: (.+)$/, error => `Pesan belum terkirim: ${translate(error)}`, error => `Message not sent: ${translate(error)}`],
    [/^(.+) • (\d+) Penumpang • Kelas (.+)$/, /^(.+) • (\d+) passengers? • (.+)$/, (date, count, cabin) => `${date} • ${count} Penumpang • Kelas ${translate(cabin)}`, (date, count, cabin) => `${date} • ${count} ${count === '1' ? 'passenger' : 'passengers'} • ${translate(cabin)}`],
    [/^Penumpang (\d+) \((Dewasa|Anak|Bayi)\)$/, /^Passenger (\d+) \((Adult|Child|Infant)\)$/, (count, type) => `Penumpang ${count} (${translate(type)})`, (count, type) => `Passenger ${count} (${translate(type)})`],
    [/^(\d+)\/(\d+) kursi terpilih$/, /^(\d+) of (\d+) seats? selected$/, (selected, count) => `${selected}/${count} kursi terpilih`, (selected, count) => `${selected} of ${count} ${count === '1' ? 'seat' : 'seats'} selected`],
    [/^Kursi penumpang (\d+)$/, /^Passenger (\d+) seat$/, count => `Kursi penumpang ${count}`, count => `Passenger ${count} seat`],
    [/^Kursi: ([A-Z0-9—-]+)$/, /^Seat: ([A-Z0-9—-]+)$/, code => `Kursi: ${code}`, code => `Seat: ${code}`],
    [/^Tanggal Pulang: (.+)$/, /^Return date: (.+)$/, date => `Tanggal Pulang: ${date}`, date => `Return date: ${date}`],
    [/^(\d+) Penumpang ·$/, /^(\d+) passengers? ·$/, count => `${count} Penumpang ·`, count => `${count} ${count === '1' ? 'passenger' : 'passengers'} ·`],
    [/^Potongan saat ini: (.+)$/, /^Current discount: (.+)$/, amount => `Potongan saat ini: ${amount}`, amount => `Current discount: ${amount}`],
    [/^Pemesanan tersimpan\. Kode: (.+)$/, /^Booking saved\. Code: (.+)$/, code => `Pemesanan tersimpan. Kode: ${code}`, code => `Booking saved. Code: ${code}`],
    [/^Penyimpanan belum dimulai atau ditolak: (.+)$/, /^Save not started or rejected: (.+)$/, error => `Penyimpanan belum dimulai atau ditolak: ${translate(error)}`, error => `Save not started or rejected: ${translate(error)}`],
    [/^Status belum dapat dipastikan: (.+)$/, /^Status is still uncertain: (.+)$/, error => `Status belum dapat dipastikan: ${translate(error)}`, error => `Status is still uncertain: ${translate(error)}`],
    [/^Status perubahan belum tersimpan atau belum pasti: (.+)$/, /^The change has not been saved or its status is uncertain: (.+)$/, error => `Status perubahan belum tersimpan atau belum pasti: ${translate(error)}`, error => `The change has not been saved or its status is uncertain: ${translate(error)}`],
    [/^Status pembatalan belum pasti\. Perbarui riwayat sebelum mencoba lagi: (.+)$/, /^Cancellation status is uncertain\. Refresh your bookings before trying again: (.+)$/, error => `Status pembatalan belum pasti. Perbarui riwayat sebelum mencoba lagi: ${translate(error)}`, error => `Cancellation status is uncertain. Refresh your bookings before trying again: ${translate(error)}`],
    [/^Status pesan belum pasti: (.+)$/, /^Message status is uncertain: (.+)$/, error => `Status pesan belum pasti: ${translate(error)}`, error => `Message status is uncertain: ${translate(error)}`]
  ];

  function translate(value) {
    const input = String(value ?? '');
    const text = input.replace(/\s+/g, ' ').trim();
    if (!text) return input;
    const surround = result => input.match(/^\s*/)[0] + result + input.match(/\s*$/)[0];
    const canonical = aliases.get(text) || (Object.hasOwn(catalog, text) ? text : reverse.get(text) || text);
    // A personal name can equal a catalog label, currency, date or error. Never
    // recursively translate/format it, in either source language.
    const welcome = canonical.match(/^(?:Selamat datang, |Welcome, )(.*)!$/);
    if (welcome) return surround(language === 'id' ? `Selamat datang, ${welcome[1]}!` : `Welcome, ${welcome[1]}!`);
    let result = Object.hasOwn(catalog, canonical) ? (language === 'id' ? canonical : catalog[canonical]) : undefined;
    if (result === undefined) {
      for (const [idPattern, enPattern, idText, enText] of patterns) {
        const matched = idPattern.exec(canonical) || enPattern.exec(canonical);
        if (matched) { result = (language === 'id' ? idText : enText)(...matched.slice(1)); break; }
      }
      if (result === undefined) {
        result = canonical;
        if (language === 'en') {
          for (const [id, en] of Object.entries(terms)) result = result.replace(new RegExp(`\\b${escapeRE(id)}\\b`, 'g'), en);
          result = result.replace(/\bLangsung\b/g, 'Non-stop').replace(/\b1 transit\b/g, '1 stop');
        } else result = result.replace(/\b1 stop\b/g, '1 transit');
      }
    }
    return surround(formatDisplay(result));
  }

  const attributes = ['aria-label', 'aria-description', 'aria-valuetext', 'title', 'placeholder', 'alt'];
  const excludedTags = ['SCRIPT', 'STYLE', 'CODE', 'NOSCRIPT'];
  const opaqueDescendants = ['INPUT', 'TEXTAREA', 'SVG'];
  function excluded(node) {
    for (let parent = node.nodeType === 1 ? node : node.parentElement; parent; parent = parent.parentElement) {
      const tag = parent.tagName?.toUpperCase();
      if (parent.hasAttribute?.('data-i18n-ignore') || excludedTags.includes(tag)) return true;
      // Skip descendants consistently even when an observer receives one directly.
      // The control/SVG root's own accessible attributes remain translatable.
      if (parent !== node && opaqueDescendants.includes(tag)) return true;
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
      if (root.tagName?.toUpperCase() === 'META' && root.getAttribute('name') === 'description') {
        const value = root.getAttribute('content');
        if (value !== null) update(saved, 'content', value, next => root.setAttribute('content', next));
      }
      if (opaqueDescendants.includes(root.tagName?.toUpperCase())) return;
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
  observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: [...attributes, 'content'] });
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

// ==========================================
// 1. KUMPULAN SVG ICON
// ==========================================
const icons = {
  laptop: `<svg viewBox="0 0 24 24"><path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/></svg>`,
  rocket: `<svg viewBox="0 0 24 24"><path d="M12 2.5c2.7 0 5 2.2 5 5 0 2.3-1.5 4.2-3.5 4.8V15h-3v-2.7C8.5 11.7 7 9.8 7 7.5c0-2.8 2.2-5 5-5zm-2.5 13h5v2h-5v-2zm0 3h5v2h-5v-2zM4.5 13.5c1.2 0 2.2 1 2.2 2.2h-4.4c0-1.2 1-2.2 2.2-2.2zm15 0c1.2 0 2.2 1 2.2 2.2h-4.4c0-1.2 1-2.2 2.2-2.2z"/></svg>`,
  coding: `<svg viewBox="0 0 24 24"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>`,
  history: `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.1.8-1.3-4.5-2.6V7z"/></svg>`,
  physics: `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`,
  math: `<svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 14H9v-4H5v-2h4V7h2v4h4v2h-4v4zm4-8h-2V7h2v2zm4 0h-2V7h2v2z"/></svg>`,
  astro: `<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  weather: `<svg viewBox="0 0 24 24"><path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z"/></svg>`,
  science: `<svg viewBox="0 0 24 24"><path d="M19.8 18.4L14 10.67V6.5l1.35-1.69c.26-.33.03-.81-.39-.81H9.04c-.42 0-.65.48-.39.81L10 6.5v4.17L4.2 18.4c-.49.66-.02 1.6.8 1.6h14c.82 0 1.29-.94.8-1.6z"/></svg>`,
  social: `<svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`,
  scientist: `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2c1.85 0 3.55.63 4.9 1.69L13 9.5V7.28l-2.21-2.21C10.81 4.2 11.38 4 12 4zm-6.69 2.1l3.7 3.7L7.28 11H4C4 8.61 4.94 6.42 5.31 6.1zM4 13h8l-4 4H4v-4zm8.5 7c-1.22 0-2.37-.3-3.38-.83L12 16.28l2.88 2.88C14.19 19.87 13.13 20 12 20zm5.69-2.6L13.98 13.7 17 12.5v-2.5h-1.94l-2.6-2.6L14 5.77c3.5 1.25 6 4.67 6 8.73 0 2.05-.68 3.93-1.81 5.4l.5 1.5h-2.5v-2zM8 20c-1.4 0-2.7-.43-3.77-1.16L8 15.07V20z"/></svg>`,
  stone: `<svg viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 4.8L18.5 19h-13L12 6.8z"/></svg>`,
  gear: `<svg viewBox="0 0 24 24"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>`,
  brain: `<svg viewBox="0 0 24 24"><path d="M13 3c-3.9 0-7 3.1-7 7H4c-1.1 0-2 .9-2 2s.9 2 2 2h2v3c0 1.1.9 2 2 2h1v-6h2v-7h2V3h-2zm4 0h-2v6h2v7h2v6h1c1.1 0 2-.9 2-2v-3h2c1.1 0 2-.9 2-2s-.9-2-2-2h-2c0-3.9-3.1-7-7-7z"/></svg>`,
  robot: `<svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zM5 11c0 2.76 1.19 5.26 3.08 7H15.92c1.89-1.74 3.08-4.24 3.08-7h-2c0 3.31-2.69 6-6 6s-6-2.69-6-6H5zm14 8v-2H5v2c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2z"/></svg>`
};

// ==========================================
// 2. DATA KONTEN
// ==========================================
const data = {
  teknologi: { icon: icons.rocket, title: "Teknologi Masa ke Masa", desc: "Evolusi peradaban dari batu hingga AI.", items: [
    { icon: icons.stone, title: "Zaman Batu", text: "Zaman Batu adalah periode prasejarah yang berlangsung sekitar 3,4 juta tahun lalu hingga 2.000 SM. Ini adalah era di mana manusia purba mulai membuat alat-alat dari batu, kayu, dan tulang untuk bertahan hidup. Penemuan terpenting pada masa ini adalah penguasaan api, yang memungkinkan manusia memasak makanan, menghangatkan tubuh, dan melindungi diri dari hewan buas. Kehidupan manusia pada Zaman Batu berangsur-angsur berubah dari pemburu-pengumpul nomaden menjadi komunitas penetap ketika revolusi pertanian dimulai pada Zaman Neolitikum." },
    { icon: icons.gear, title: "Revolusi Industri", text: "Revolusi Industri yang dimulai pada abad ke-18 di Inggris merupakan salah satu titik balik paling penting dalam sejarah umat manusia. Ditandai dengan penemuan mesin uap oleh James Watt, era ini mengubah cara manusia bekerja secara fundamental. Tenaga otot manusia dan hewan perlahan digantikan oleh tenaga mesin yang jauh lebih efisien. Munculnya pabrik-pabrik besar, jalur kereta api, dan kapal uap merevolusi sistem transportasi dan ekonomi global menjadi sistem kapitalisme modern." },
    { icon: icons.laptop, title: "Era Komputer", text: "Era Komputer dimulai pada pertengahan abad ke-20 dengan penemuan transistor dan mikroprosesor. Sebelumnya, komputer berukuran sebesar ruangan dan hanya bisa digunakan oleh militer. Namun, penemuan sirkuit terpadu membuat ukuran komputer semakin kecil, cepat, dan murah. Era ini mengubah cara manusia menghitung, menyimpan data, dan memproses informasi. Komputer tidak lagi sekadar alat hitung, melainkan menjadi otak dari berbagai inovasi seperti navigasi pesawat dan eksplorasi luar angkasa." },
    { icon: icons.globe, title: "Era Internet", text: "1990-an menandai kelahiran World Wide Web yang ditemukan oleh Tim Berners-Lee. Era Internet menghubungkan miliaran orang di seluruh dunia dalam hitungan detik. Informasi yang dulunya terbatas di perpustakaan kini bisa diakses dari genggaman tangan. Internet melahirkan ekonomi digital yang masif, menciptakan raksasa teknologi seperti Google dan Amazon. Media sosial mengubah cara manusia bersosialisasi dan berbagi informasi. E-commerce merevolusi cara kita berbelanja dan bekerja." },
    { icon: icons.scientist, title: "Smartphone", text: "Peluncuran iPhone pertama pada tahun 2007 oleh Steve Jobs menjadi momen revolusioner yang mengubah peradaban manusia. Smartphone menggabungkan fungsi telepon, kamera, GPS, pemutar musik, dan komputer pribadi ke dalam satu perangkat genggam. Kita kini memiliki akses ke seluruh pengetahuan umat manusia hanya dengan sekali sentuh. Smartphone mengubah cara kita memesan transportasi, makanan, dan mencari informasi. Namun, era ini juga membawa tantangan baru seperti kecanduan layar dan privasi data." },
    { icon: icons.robot, title: "Era AI & Robotika", text: "Kecerdasan Buatan (Artificial Intelligence) dan robotika adalah puncak dari revolusi teknologi saat ini. AI seperti ChatGPT dan Gemini sedang merevolusi cara kita bekerja, belajar, dan berkarya seni. Mobil otonom mulai dikembangkan, dan robot pintar mulai menggantikan pekerjaan manusia di lini perakitan hingga bedah medis presisi. Tantangan terbesarnya bukan lagi soal teknologi, melainkan bagaimana manusia dapat beradaptasi dan memastikan etika dalam penggunaannya agar bermanfaat bagi seluruh umat manusia." }
  ]},
  coding: { icon: icons.coding, title: "Dunia Coding", desc: "Teknologi yang menggerakkan dunia digital.", items: [
    { icon: icons.coding, title: "Python", text: "Python adalah bahasa pemrograman tingkat tinggi yang dirancang agar mudah dibaca dan ditulis. Dibuat oleh Guido van Rossum pada tahun 1991, Python kini menjadi salah satu bahasa paling populer. Filosofinya adalah 'Simple is better than complex'. Python sangat kuat di bidang Kecerdasan Buatan (AI), Data Science, dan pengembangan web. Berkat sintaksnya yang bersih dan komunitas yang besar, Python menjadi bahasa wajib bagi para pemula yang ingin memulai karir di dunia teknologi." },
    { icon: icons.coding, title: "JavaScript", text: "JavaScript adalah tulang punggung interaktivitas di web modern. Hampir semua situs web yang kamu kunjungi menggunakan JavaScript untuk membuat elemen bergerak, memvalidasi form, atau mengambil data dari server. Dibuat tahun 1995, kini JavaScript tidak hanya berjalan di browser, tetapi juga di server melalui Node.js. Framework populer seperti React, Vue, dan Angular membuat pembuatan aplikasi web kompleks menjadi jauh lebih terstruktur dan efisien." },
    { icon: icons.laptop, title: "Algoritma", text: "Algoritma adalah urutan langkah logis dan sistematis untuk menyelesaikan suatu masalah. Dalam ilmu komputer, algoritma adalah fondasi dari semua program. Bayangkan algoritma seperti resep masakan: ada input (bahan), proses (langkah memasak), dan output (hidangan). Efisiensi algoritma diukur dengan notasi Big O. Algoritma yang baik dapat memproses data miliaran baris dalam hitungan detik, sementara algoritma yang buruk bisa membuat komputer membeku meskipun datanya sedikit." }
  ]},
  sejarah: { icon: icons.history, title: "Sejarah Dunia", desc: "Perjalanan panjang peradaban manusia.", items: [
    { icon: icons.history, title: "Mesir Kuno", text: "Peradaban Mesir Kuno berkembang di sepanjang Sungai Nil sekitar 3100 SM. Sungai Nil adalah nadi kehidupan mereka, karena banjir tahunannya menyuburkan tanah gurun di sekitarnya. Mesir terkenal dengan piramida raksasa yang dibangun untuk para Firaun, yang dianggap sebagai dewa hidup. Mereka juga mengembangkan sistem tulisan hieroglif, matematika geometri, dan kalender 365 hari yang menjadi dasar penanggalan modern. Kepercayaan mereka akan kehidupan setelah mati mendorong lahirnya seni mumifikasi yang canggih." },
    { icon: icons.history, title: "Yunani Kuno", text: "Yunani Kuno adalah fondasi dari peradaban Barat modern. Di kota Athena, lahirlah demokrasi pertama di dunia sekitar 508 SM, di mana warga pria bebas bisa memilih pemimpin mereka. Yunani melahirkan filsuf besar seperti Socrates, Plato, dan Aristoteles yang meletakkan dasar logika, etika, dan ilmu pengetahuan. Olimpiade pertama diadakan tahun 776 SM. Karya sastra epik Homer, Iliad dan Odyssey, masih dibaca hingga kini. Seni patung dan arsitektur Yunani menjadi standar keindahan selama ribuan tahun." },
    { icon: icons.history, title: "Kekaisaran Romawi", text: "Kekaisaran Romawi adalah salah satu kekaisaran terbesar dalam sejarah, mencapai puncak kejayaan pada abad ke-2 M dengan wilayah membentang dari Britania di utara hingga Mesir di selatan. Sistem hukum Romawi menjadi dasar hukum modern di banyak negara. Mereka membangun jalan sepanjang 400.000 km, akuaduk raksasa, Colosseum, dan sistem sanitasi canggih. Kekaisaran runtuh tahun 476 M di Barat, namun pengaruhnya terhadap bahasa (Latin), hukum, arsitektur, dan agama abadi hingga kini." }
  ]},
  fisika: { icon: icons.physics, title: "Fisika", desc: "Hukum alam yang mengatur alam semesta.", items: [
    { icon: icons.physics, title: "Gravitasi", text: "Gravitasi adalah gaya tarik-menarik antara semua benda bermassa di alam semesta. Isaac Newton merumuskannya pada 1687 dalam Hukum Gravitasi Universal, menjelaskan mengapa apel jatuh ke tanah dan planet mengorbit Matahari. Namun pada 1915, Albert Einstein merevolusi pemahaman kita melalui Teori Relativitas Umum: gravitasi bukan gaya, melainkan kelengkungan ruang-waktu akibat massa. Benda masif seperti Matahari melengkungkan ruang di sekitarnya, dan planet mengikuti lengkungan tersebut. Bahkan waktu berjalan lebih lambat di dekat gravitasi kuat." },
    { icon: icons.physics, title: "Listrik", text: "Listrik adalah aliran muatan listrik, terutama elektron, melalui suatu konduktor. Fenomena ini ditemukan oleh ilmuwan seperti Benjamin Franklin, Alessandro Volta (penemu baterai, 1800), dan Michael Faraday (induksi elektromagnetik, 1831). Hukum Ohm menjelaskan hubungan antara tegangan, arus, dan hambatan. Listrik menjadi fondasi peradaban modern: dari lampu pijar Edison hingga chip komputer yang berisi miliaran transistor. Pembangkit listrik mengubah energi dari berbagai sumber menjadi energi listrik yang menggerakkan rumah, pabrik, dan kota." },
    { icon: icons.physics, title: "Cahaya", text: "Cahaya adalah gelombang elektromagnetik yang bisa dilihat mata manusia, dengan panjang gelombang 400-700 nanometer. Cahaya bergerak dengan kecepatan 299.792.458 meter per detik di ruang hampa, konstanta tercepat di alam semesta menurut relativitas. Cahaya bersifat dualisme: sebagai gelombang dan sebagai partikel (foton). Einstein (1905) menyatukan keduanya. Pelangi terbentuk karena pembiasan cahaya dalam tetesan air. Cahaya memungkinkan penglihatan, fotosintesis, dan menjadi dasar komunikasi modern melalui serat optik." }
  ]},
  matematika: { icon: icons.math, title: "Matematika", desc: "Bahasa universal alam semesta.", items: [
    { icon: icons.math, title: "Bilangan Pi (π)", text: "Pi (π) adalah konstanta matematika yang menyatakan rasio keliling lingkaran terhadap diameternya, bernilai sekitar 3,14159265358979... Bilangan ini irasional — desimalnya tidak pernah berulang dan tak berujung. Pi telah dikenal sejak peradaban Babilonia dan Mesir Kuno, namun Archimedes yang menghitungnya secara akurat pertama kali. Matematikawan sepanjang sejarah berlomba menghitung digit Pi hingga triliunan digit dengan superkomputer modern. Pi muncul di mana-mana dalam matematika dan fisika: rumus luas lingkaran, volume bola, gelombang, dan statistik." },
    { icon: icons.math, title: "Teorema Pythagoras", text: "Teorema Pythagoras menyatakan bahwa dalam segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat dua sisi lainnya: a² + b² = c². Teorema ini dinamai filsuf Yunani Pythagoras, meski bukti penggunaannya telah ditemukan pada tablet Babilonia 1000 tahun sebelumnya. Ini adalah salah satu teorema paling fundamental dalam geometri, dengan lebih dari 370 bukti berbeda. Aplikasinya sangat luas: dari menghitung jarak antar titik di peta, mendesain bangunan, hingga dasar trigonometri dan kalkulus vektor." },
    { icon: icons.math, title: "Infinity (∞)", text: "Infinity atau tak hingga bukanlah angka biasa, melainkan konsep tentang sesuatu yang tidak memiliki batas. Dalam matematika, ada banyak 'jenis' tak hingga yang berbeda ukurannya. Georg Cantor (1874) membuktikan bahwa tak hingga bilangan real lebih besar dari tak hingga bilangan asli. Simbol ∞ diperkenalkan oleh John Wallis pada 1655. Konsep tak hingga muncul dalam limit kalkulus, deret tak hingga, dan geometri proyektif. Dalam fisika, tak hingga muncul sebagai singularitas lubang hitam dan ukuran alam semesta yang mungkin tak terbatas." }
  ]},
  astronomi: { icon: icons.astro, title: "Astronomi", desc: "Menjelajahi luar angkasa.", items: [
    { icon: icons.astro, title: "Matahari", text: "Matahari adalah bintang pusat tata surya kita, sebuah bola gas raksasa yang terdiri dari 73% hidrogen dan 25% helium. Usianya sekitar 4,6 miliar tahun. Setiap detik, Matahari mengubah 600 juta ton hidrogen menjadi helium melalui fusi nuklir, melepaskan energi yang luar biasa. Suhu intinya mencapai 15 juta °C, sementara permukaannya sekitar 5.500°C. Energi ini membutuhkan waktu 8 menit 20 detik untuk mencapai Bumi, dan merupakan sumber semua kehidupan. Matahari memiliki diameter 1,4 juta km, 109 kali Bumi." },
    { icon: icons.astro, title: "Bulan", text: "Bulan adalah satu-satunya satelit alami Bumi dan objek paling terang di langit malam. Jaraknya sekitar 384.400 km dari Bumi, dan selalu menampilkan sisi yang sama karena terkunci gravitasi. Bulan terbentuk sekitar 4,5 miliar tahun lalu, kemungkinan dari puing-puing tabrakan Bumi dengan objek seukuran Mars bernama Theia. Gravitasi Bulan menyebabkan pasang surut air laut dan menstabilkan kemiringan sumbu Bumi. Manusia pertama kali menginjakkan kaki di Bulan pada 20 Juli 1969 melalui misi Apollo 11." },
    { icon: icons.astro, title: "Saturnus", text: "Saturnus adalah planet keenam dari Matahari dan planet terbesar kedua di tata surya. Yang paling ikonik adalah sistem cincinnya yang indah, terdiri dari miliaran partikel es dan batuan. Cincin ini membentang 282.000 km tapi hanya setebal 10-100 meter. Saturnus adalah raksasa gas dengan kepadatan sangat rendah — jika ada bak air raksasa, Saturnus akan mengapung! Planet ini memiliki 146 bulan, dengan Titan sebagai bulan terbesar yang memiliki atmosfer tebal dan danau metana cair." }
  ]},
  cuaca: { icon: icons.weather, title: "Cuaca & Iklim", desc: "Fenomena atmosfer Bumi.", items: [
    { icon: icons.weather, title: "Awan", text: "Awan adalah kumpulan tetesan air atau kristal es yang melayang di atmosfer. Terbentuk ketika uap air dari permukaan Bumi naik, mendingin, dan mengembun pada partikel debu kecil. Ada banyak jenis awan: Cumulus (awan kapas yang cerah), Stratus (awan berlapis yang mendung), Cirrus (awan tipis tinggi dari es), dan Cumulonimbus (awan badai raksasa). Awan memainkan peran penting dalam siklus air dan mengatur suhu Bumi dengan memantulkan sinar matahari kembali ke angkasa atau menjebak panas." },
    { icon: icons.weather, title: "Hujan", text: "Hujan terjadi ketika tetesan air di awan bergabung menjadi tetesan yang lebih besar dan berat, sehingga jatuh ke Bumi karena gravitasi. Proses ini adalah bagian dari siklus air yang vital: air menguap dari laut, menjadi awan, jatuh sebagai hujan, dan mengalir kembali ke laut melalui sungai. Hujan menyediakan air tawar yang penting untuk pertanian, ekosistem, dan kehidupan manusia. Di beberapa tempat, hujan asam bisa terjadi akibat polusi udara yang bercampur dengan uap air." },
    { icon: icons.weather, title: "Petir", text: "Petir adalah pelepasan listrik statis yang sangat besar yang terjadi di atmosfer, biasanya saat badai petir. Di dalam awan Cumulonimbus, partikel es dan air bertabrakan dan menciptakan muatan listrik. Ketika perbedaan muatan antara awan dan bumi terlalu besar, listrik melompat dalam bentuk petir. Suhu saluran petir bisa mencapai 30.000°C, lima kali lebih panas dari permukaan Matahari! Udara di sekitarnya memanas dan mengembang dengan ledakan, menciptakan suara guntur." }
  ]},
  benua: { icon: icons.globe, title: "Benua Dunia", desc: "Daratan besar planet Bumi.", items: [
    { icon: icons.globe, title: "Asia", text: "Asia adalah benua terluas dan terpadat di dunia, mencakup sekitar 30% daratan Bumi dan dihuni oleh 60% populasi manusia. Membentang dari pegunungan Ural di barat hingga Samudra Pasifik di timur, Asia adalah rumah bagi keragaman budaya, bahasa, dan agama yang luar biasa. Di sini terdapat titik tertinggi di Bumi (Gunung Everest, 8.848 mdpl) dan titik terendah di daratan (Laut Mati). Asia juga merupakan pusat peradaban kuno seperti Tiongkok, India, dan Mesopotamia." },
    { icon: icons.globe, title: "Afrika", text: "Afrika adalah benua terbesar kedua di dunia dan yang terpadat kedua setelah Asia. Benua ini dikenal sebagai 'tempat kelahiran manusia' karena fosil hominid tertua ditemukan di sini, khususnya di Ethiopia dan Kenya. Afrika memiliki lanskap yang sangat beragam: dari Gurun Sahara yang panas dan luas di utara, hingga hutan hujan tropis di Kongo, serta savana luas di timur dan selatan yang menjadi rumah bagi satwa liar ikonik seperti singa, gajah, dan jerapah." },
    { icon: icons.globe, title: "Australia", text: "Australia adalah benua terkecil dan sekaligus negara terbesar keenam di dunia. Terletak di belahan bumi selatan, Australia dikenal dengan satwa liarnya yang unik, seperti kanguru, koala, dan platipus, yang hanya ditemukan di sini karena isolasi geografisnya selama jutaan tahun. Sebagian besar wilayah Australia adalah gurun dan semi-gurun yang dikenal sebagai 'Outback'. Kota-kota utamanya seperti Sydney dan Melbourne terletak di pesisir. Australia juga memiliki Great Barrier Reef, terumbu karang terbesar di dunia." }
  ]},
  ipa: { icon: icons.science, title: "IPA (Sains)", desc: "Ilmu Pengetahuan Alam.", items: [
    { icon: icons.science, title: "Sel", text: "Sel adalah unit struktural dan fungsional terkecil dari makhluk hidup. Semua organisme, dari bakteri hingga manusia, tersusun dari sel. Ada dua jenis sel: prokariotik (tanpa inti sel, seperti bakteri) dan eukariotik (dengan inti sel, seperti sel hewan dan tumbuhan). Di dalam sel terdapat organel-organel yang menjalankan fungsi spesifik, seperti mitokondria (penghasil energi), ribosom (sintesis protein), dan inti sel (pusat kendali DNA). Sel ditemukan pertama kali oleh Robert Hooke pada 1665." },
    { icon: icons.science, title: "DNA", text: "DNA (Deoxyribonucleic Acid) adalah molekul yang membawa instruksi genetik untuk perkembangan, fungsi, pertumbuhan, dan reproduksi semua makhluk hidup. Bentuknya seperti tangga berpilin ganda (double helix) yang ditemukan oleh James Watson dan Francis Crick pada 1953. DNA terdiri dari empat basa nitrogen: Adenin (A), Timin (T), Guanin (G), dan Sitosin (C). Urutan basa ini menentukan sifat-sifat kita, dari warna mata hingga kerentanan terhadap penyakit." },
    { icon: icons.science, title: "Atom", text: "Atom adalah unit terkecil dari materi yang masih memiliki sifat unsur kimia. Atom terdiri dari inti atom (proton dan neutron) yang dikelilingi oleh elektron. Jumlah proton menentukan jenis unsur, misalnya hidrogen (1 proton), karbon (6 proton), dan oksigen (8 proton). Teori atom modern dikembangkan oleh Niels Bohr dan Erwin Schrödinger, di mana elektron tidak mengorbit seperti planet, melainkan berada dalam orbital probabilistik. Atom sangat kecil, namun membentuk semua materi di alam semesta." }
  ]},
  ips: { icon: icons.social, title: "IPS (Sosial)", desc: "Ilmu Pengetahuan Sosial.", items: [
    { icon: icons.social, title: "Ekonomi", text: "Ekonomi adalah ilmu yang mempelajari bagaimana masyarakat mengalokasikan sumber daya yang terbatas untuk memenuhi kebutuhan yang tidak terbatas. Konsep dasar ekonomi meliputi penawaran dan permintaan, inflasi, pengangguran, dan pertumbuhan ekonomi. Ada dua cabang utama: mikroekonomi (perilaku individu dan perusahaan) dan makroekonomi (ekonomi secara keseluruhan). Memahami ekonomi membantu kita mengambil keputusan keuangan yang lebih baik dan memahami kebijakan pemerintah." },
    { icon: icons.social, title: "Geografi", text: "Geografi adalah studi tentang tempat, ruang, dan hubungan antara manusia dengan lingkungannya. Geografi tidak hanya mempelajari peta dan lokasi, tetapi juga interaksi antara manusia dan alam, seperti bagaimana bentuk lahan memengaruhi pola pemukiman atau bagaimana aktivitas manusia mengubah iklim. Geografi terbagi menjadi geografi fisik (iklim, tanah, bentuk lahan) dan geografi manusia (populasi, budaya, ekonomi). Dengan memahami geografi, kita dapat menghadapi tantangan seperti bencana alam." },
    { icon: icons.social, title: "Sosiologi", text: "Sosiologi adalah ilmu yang mempelajari masyarakat, perilaku sosial, dan interaksi antarmanusia. Sosiologi berusaha memahami bagaimana kelompok sosial terbentuk, bagaimana norma dan nilai diteruskan, serta bagaimana perubahan sosial terjadi. Topik yang dipelajari meliputi keluarga, pendidikan, agama, stratifikasi sosial, dan gerakan sosial. Sosiolog menggunakan berbagai metode penelitian, dari survei hingga observasi partisipatif, untuk memahami pola-pola dalam masyarakat dan akar dari masalah sosial." }
  ]},
  ilmuwan: { icon: icons.scientist, title: "Ilmuwan Terkenal", desc: "Tokoh pengubah dunia.", items: [
    { icon: icons.scientist, title: "Isaac Newton", text: "Sir Isaac Newton (1643-1727) adalah fisikawan, matematikawan, dan astronom Inggris yang meletakkan dasar mekanika klasik. Karyanya yang paling terkenal, Principia Mathematica (1687), merumuskan hukum gerak dan hukum gravitasi universal. Newton juga mengembangkan kalkulus (bersama Leibniz) dan teori warna. Legenda apel yang jatuh di kepalanya menjadi simbol penemuan gravitasi, meskipun kisah ini mungkin dilebih-lebihkan. Pemikiran Newton mendominasi ilmu fisika selama lebih dari 200 tahun." },
    { icon: icons.scientist, title: "Albert Einstein", text: "Albert Einstein (1879-1955) adalah fisikawan teoretis yang mengembangkan teori relativitas, salah satu pencapaian terbesar dalam fisika abad ke-20. Pada 1905, tahun yang dijuluki 'annus mirabilis', ia menerbitkan empat makalah revolusioner, termasuk teori relativitas khusus (E=mc²) dan efek fotolistrik yang membuatnya meraih Nobel Fisika 1921. Teori relativitas umumnya (1915) mengubah pemahaman kita tentang gravitasi dan ruang-waktu. Einstein menjadi ikon kejeniusan di seluruh dunia." },
    { icon: icons.scientist, title: "Charles Darwin", text: "Charles Darwin (1809-1882) adalah naturalis Inggris yang mengemukakan teori evolusi melalui seleksi alam, yang menjadi fondasi biologi modern. Pelayaran lima tahunnya dengan kapal HMS Beagle memberinya kesempatan untuk mengamati flora, fauna, dan fosil di berbagai belahan dunia, terutama di Kepulauan Galapagos. Buku monumentalnya, On the Origin of Species (1859), menjelaskan bagaimana spesies berevolusi melalui seleksi alam. Teori ini kontroversial saat itu, tetapi kini menjadi prinsip dasar biologi." }
  ]}
};

// ==========================================
// 3. LOGIKA INTRO + MUSIK OPENING MP3
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const introScreen = document.getElementById('intro-screen');
  const mainApp = document.getElementById('main-app');
  const enterBtn = document.getElementById('enter-btn');
  const openingAudio = document.getElementById('opening-audio');

  // Musik opening: autoplay dicoba, lalu dicoba lagi saat interaksi pertama.
  // Browser Android sering memblokir autoplay bersuara sampai pengguna menyentuh layar.
  if (openingAudio) {
    openingAudio.loop = true;
    openingAudio.volume = 0.55;
    openingAudio.muted = false;
    openingAudio.load();
  }

  const playOpeningAudio = () => {
    if (!openingAudio || !openingAudio.paused) return;
    openingAudio.volume = 0.55;
    const playPromise = openingAudio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Jika masih diblokir browser, percobaan berikutnya dilakukan saat tap berikutnya.
      });
    }
  };

  // Autoplay dicoba saat halaman siap.
  playOpeningAudio();

  // Interaksi pertama pada opening biasanya membuka izin audio di browser HP.
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((eventName) => {
    introScreen.addEventListener(eventName, playOpeningAudio);
  });

  enterBtn.addEventListener('click', () => {
    // Hentikan musik dengan fade-out ketika masuk ke halaman utama.
    if (openingAudio && !openingAudio.paused) {
      const fadeSteps = 12;
      const startingVolume = openingAudio.volume;
      let step = 0;
      const fadeTimer = setInterval(() => {
        step += 1;
        openingAudio.volume = Math.max(0, startingVolume * (1 - step / fadeSteps));
        if (step >= fadeSteps) {
          clearInterval(fadeTimer);
          openingAudio.pause();
          openingAudio.currentTime = 0;
          openingAudio.volume = startingVolume;
        }
      }, 70);
    }

    ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((eventName) => {
      introScreen.removeEventListener(eventName, playOpeningAudio);
    });
    introScreen.classList.add('fade-out');
    mainApp.classList.remove('hidden');
    setTimeout(() => { introScreen.style.display = 'none'; }, 1000);
  });
});

// ==========================================
// 4. LOGIKA MENU & KONTEN UTAMA
// ==========================================
let currentTab = 'teknologi';
let searchQuery = '';

function renderDropdown() {
  const dropdownMenu = document.getElementById('dropdownMenu');
  dropdownMenu.innerHTML = '';
  Object.keys(data).forEach(key => {
    const btn = document.createElement('button');
    btn.className = key === currentTab ? 'active' : '';
    btn.innerHTML = `${data[key].icon} ${data[key].title}`;
    btn.onclick = () => {
      currentTab = key; 
      searchQuery = ''; 
      document.getElementById('search').value = '';
      dropdownMenu.classList.remove('show');
      renderDropdown(); 
      renderContent();
    };
    dropdownMenu.appendChild(btn);
  });

  // Bagian Contacts Owner ditambahkan tanpa mengubah gaya menu burger yang sudah ada.
  const ownerDivider = document.createElement('div');
  ownerDivider.className = 'dropdown-divider';
  dropdownMenu.appendChild(ownerDivider);

  const ownerBox = document.createElement('div');
  ownerBox.className = 'owner-contact-menu';
  ownerBox.innerHTML = `
    <div class="owner-contact-title">Contacts Owner</div>
    <div class="owner-contact-note">Hubungi pemilik aplikasi melalui WhatsApp</div>
    <a class="owner-action whatsapp-action" href="https://wa.me/6283153748409" target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp owner">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.6 0 .28 5.32.28 11.86c0 2.09.55 4.13 1.6 5.93L.18 24l6.37-1.67a11.8 11.8 0 0 0 5.58 1.42h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.48-8.41ZM12.14 21.7a9.8 9.8 0 0 1-4.99-1.36l-.36-.21-3.78.99 1.01-3.68-.23-.38a9.8 9.8 0 0 1-1.5-5.2c0-5.42 4.42-9.84 9.85-9.84a9.77 9.77 0 0 1 6.96 2.89 9.77 9.77 0 0 1 2.88 6.97c0 5.43-4.42 9.85-9.84 9.85Zm5.4-7.37c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34Z"/></svg>
      <span>WhatsApp: 083153748409</span>
    </a>
  `;
  dropdownMenu.appendChild(ownerBox);

  // Donasi sukarela melalui DANA.
  const donationDivider = document.createElement('div');
  donationDivider.className = 'dropdown-divider';
  dropdownMenu.appendChild(donationDivider);

  const donationBox = document.createElement('div');
  donationBox.className = 'donation-menu';
  donationBox.innerHTML = `
    <div class="donation-heading">
      <img class="dana-logo" src="https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg" alt="Logo resmi DANA" loading="lazy">
      <span class="donation-title">Dukung MII</span>
    </div>
    <div class="donation-note">Donasi seikhlasnya untuk menyemangati pengembangan website ini. Terima kasih!</div>
    <div class="donation-number">DANA: <strong>083153748409</strong></div>
    <a class="owner-action dana-action" href="https://www.dana.id/" target="_blank" rel="noopener noreferrer">
      <span>Buka DANA untuk donasi</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
    <button type="button" class="copy-dana-btn" id="copyDanaNumber">Salin nomor DANA</button>
    <div class="donation-thanks">Seikhlasnya saja — dukunganmu berarti banget 💙</div>
  `;
  dropdownMenu.appendChild(donationBox);

  const copyDanaButton = donationBox.querySelector('#copyDanaNumber');
  copyDanaButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('083153748409');
      copyDanaButton.textContent = 'Nomor DANA tersalin!';
    } catch (error) {
      copyDanaButton.textContent = 'Nomor: 083153748409';
    }
  });

  // Ucapan terima kasih menggantokan fitur rating.
  const thanksDivider = document.createElement('div');
  thanksDivider.className = 'dropdown-divider';
  dropdownMenu.appendChild(thanksDivider);

  const thanksBox = document.createElement('div');
  thanksBox.className = 'thanks-menu';
  thanksBox.innerHTML = `
    <div class="thanks-title">Special Thanks</div>
    <div class="thanks-note">Terima kasih sebesar-besarnya untuk teman-teman, Fahmi, Mama, dan Ayah yang selalu mendukung.</div>
    <div class="thanks-note thanks-prayer">Dan tentunya, segala puji dan syukur kepada Allah SWT.</div>
    <div class="thanks-footer">Dukungan kalian berarti banget untuk MII 💙</div>
  `;
  dropdownMenu.appendChild(thanksBox);
}

function renderContent() {
  const contentContainer = document.getElementById('content');
  contentContainer.innerHTML = '';

  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase();
    let found = false;
    
    Object.keys(data).forEach(key => {
      const cat = data[key];
      const matchingItems = cat.items.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.text.toLowerCase().includes(query)
      );
      
      if (matchingItems.length > 0) {
        found = true;
        const section = document.createElement('div');
        section.className = 'category active';
        section.innerHTML = `
          <div class="cat-header">
            <h2>${cat.icon} ${cat.title}</h2>
            <p>Hasil pencarian di kategori ini</p>
          </div>
          <div class="grid"></div>
        `;
        const grid = section.querySelector('.grid');
        matchingItems.forEach(item => addCard(grid, item));
        contentContainer.appendChild(section);
      }
    });
    
    if (!found) {
      contentContainer.innerHTML = `<div class="no-result">😔 Tidak ada hasil untuk "${searchQuery}"</div>`;
    }
    return;
  }

  const cat = data[currentTab];
  const section = document.createElement('div');
  section.className = 'category active';
  section.innerHTML = `
    <div class="cat-header">
      <h2>${cat.icon} ${cat.title}</h2>
      <p>${cat.desc}</p>
    </div>
    <div class="grid"></div>
  `;
  const grid = section.querySelector('.grid');
  cat.items.forEach(item => addCard(grid, item));
  contentContainer.appendChild(section);
}

function addCard(container, item) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="icon-box">${item.icon}</div>
    <h3>${item.title}</h3>
    <p>${item.text}</p>
  `;
  container.appendChild(card);
}

// Inisialisasi Awal & Event Listener
document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.getElementById('burgerBtn');
  const dropdownMenu = document.getElementById('dropdownMenu');
  const searchInput = document.getElementById('search');

  renderDropdown();
  renderContent();

  burgerBtn.addEventListener('click', () => {
    dropdownMenu.classList.toggle('show');
  });

  document.addEventListener('click', (e) => {
    if (!burgerBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.remove('show');
    }
  });

  searchInput.addEventListener('input', (e) => { 
    searchQuery = e.target.value; 
    renderContent(); 
  });
});

function showTab(key) { 
  currentTab = key; 
  searchQuery = ''; 
  document.getElementById('search').value = ''; 
  renderDropdown(); 
  renderContent(); 
}
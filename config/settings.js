/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "0422";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Nuril";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "Penjaga Hati",             // ← GANTI JUDUL LAGU
    artist: "Nadif",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "One smile from you can fix my whole day." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "You're the reason my heart feels so full." },
  { file: "img3.jpeg", caption: "Every second with you is my favorite." },
  { file: "img4.jpeg", caption: "Some people search for happiness, I found mine in you." },
  { file: "img5.jpeg", caption: "You turned my ordinary life into something beautiful." },
  { file: "img6.jpeg", caption: "My heart feels safest when it's with you." },
  { file: "img7.jpeg", caption: "If I could relive a moment, I'd choose us every time." },
  { file: "img8.jpeg", caption: "Still my favorite person, always. " },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "Terima kasih sudah menjadi laki-laki yang begitu sabar dan pengertian. Terima kasih karena selalu berusaha memahami aku, bahkan di saat aku sendiri sulit memahami diriku. Terima kasih karena tetap memilih untuk bertahan, mendengarkan, dan menyayangiku dengan caramu sendiri. Kehadiranmu membuat aku belajar bahwa dicintai dengan tulus adalah perasaan yang begitu hangat dan menenangkan. Aku benar-benar bersyukur dipertemukan dengan seseorang sebaik kamu.",
  "Di hari spesialmu ini, izinkan aku menitipkan satu doa. Semoga setiap langkah yang sedang kamu perjuangkan dipermudah. Semoga semua proses yang sedang kamu jalani menuju Korea berjalan dengan lancar, dan semoga setiap penantianmu dibalas dengan kabar baik pada waktu yang paling indah. Semoga kamu selalu diberi kesehatan, kekuatan, hati yang tenang, dan rezeki yang melimpah.",
  "Aku percaya semua usaha yang kamu lakukan hari ini tidak akan sia-sia. Semoga suatu hari nanti, kita bisa melihat ke belakang dan tersenyum bangga karena berhasil melewati semua proses ini bersama.",
  "Selamat bertambah usia, sayang. Terima kasih sudah hadir di hidupku. Semoga Tuhan selalu menjaga setiap langkahmu, mengabulkan doa-doamu, dan melindungimu di mana pun kamu berada.",
  "Terima kasih sudah menjadi bagian terindah dalam hidupku.",
  "생일 축하해, 내 세상.",
  "Hari ini, besok, dan seterusnya… Aku akan selalu memilih kamu.",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Chapter One",
    title: "우리의 시작 All Started",
    text:  "Masih inget nggak? Dari orang asing, pelan-pelan kita jadi “rumah” satu sama lain. Aku nggak pernah nyangka, pertemuan yang kelihatannya biasa aja, ternyata jadi salah satu hal terbaik yang pernah Tuhan kasih buat aku. 그날을 아직도 기억해.",
  },
  {
    depth: "8m",
    year:  "Chapter Two",
    title: "작은 행복",
    text:  "Aku suka semua hal kecil tentangmu.Caramu tertawa, caramu manggil aku, caramu bikin hari yang biasa jadi terasa jauh lebih indah. 행복은 거창한 게 아니었어. 행복은 그냥 너였어. Kebahagiaan ternyata bukan sesuatu yang besar. Kebahagiaan itu kamu.",
  },
  {
    depth: "16m",
    year:  "Chapter Three",
    title: "우리 함께",
    text:  "Kita juga pernah capek, pernah salah paham, pernah diam. Tapi setiap kali itu terjadi, aku selalu bersyukur karena pada akhirnya kita tetap memilih untuk kembali. 고마워. 항상 내 곁에 있어 줘서.",
  },
  {
    depth: "24m",
    year:  "Chapter Four",
    title: "내 소원",
    text:  "Aku nggak minta hubungan kita selalu sempurna. Aku cuma berharap, berapa pun umur kita nanti, kita masih bisa tertawa bersama, masih bisa cerita hal-hal receh, dan masih saling menggenggam tangan satu sama lain. 오래오래 함께하자.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga tahun ini lebih banyak tawa daripada air mata. Lebih banyak kabar baik daripada rasa khawatir. Lebih banyak kesehatan daripada rasa lelah. 건강하고 행복하자." },
  { icon: "shell",   text: "Kalau nanti hidup terasa berat,ingat ya..Kamu nggak harus kuat sendirian. Aku akan selalu ada, sejauh apa pun perjalanan kita nanti. 괜찮아. 내가 있잖아." },
  { icon: "star",    text: "Semoga semua impian yang sedang kamu perjuangkan satu per satu menjadi kenyataan. 꿈이 모두 이루어지길 바라." },
  { icon: "compass", text: "Semoga hubungan kita terus bertumbuh, saling menguatkan, dan dipenuhi banyak kenangan indah. 우리 오래오래 함께하자." },
  { icon: "anchor",  text: "Jangan pernah berubah ya..Tetep jadi diri kamu yang sekarang. Karena orang yang aku sayang adalah kamu, apa adanya. 사랑해 애인아." },
  { icon: "heart",   text: "Semoga di ulang tahunmu berikutnya, dan seterusnya, aku masih menjadi rumah tempatmu pulang dan orang yang menggenggam tanganmu. 약속해." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6289624154442";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Hey, I just opened the bottle. Thank you for making my day! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);

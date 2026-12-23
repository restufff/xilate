// SEMUA ISI YANG PERLU KAMU GANTI ADA DI FILE INI.
// Teks ditulis di antara tanda "kutip". Jangan hapus koma di ujung baris.
const ISI = {
  // Ubah jadi false kalau foto aslinya sudah dipasang
  masihContoh: true,

  panggilan: "Sayang",
  judul: "Rumah kecil kita",
  pembuka: "Ada tujuh hal di rumah kita yang perlu dibereskan. Aku sudah coba benerin, malah tambah parah. Tolong, ya. Habis itu tata rumahnya sesukamu.",

  // Penampilan karakter. gaya: "rambut" atau "hijab". Warna pakai kode hex.
  // baju istri digambar sebagai daster, bunga = warna motifnya.
  istri: { gaya: "rambut", rambut: "#29212b", kulit: "#fce3d2", baju: "#5a95d8", bunga: "#ffffff" },
  suami: { rambut: "#241a1c", kulit: "#f5d2b8", baju: "#2a2a33", celana: "#4674ad" },

  // Foto di bingkai. Taruh file di folder foto, lalu tulis "foto/1.jpg". Kosong = gambar pixel.
  // Pilih foto mendatar (landscape) dengan wajah kalian di tengah.
  fotoBingkai: "foto/berdua.jpg",
  masihContohFoto: false,

  // Muncul setelah tiap barang selesai diperbaiki
  cerita: {
    lampu:   { judul: "Terang lagi", isi: "Tadi aku bilang ini gampang. Ternyata gampangnya kalau kamu yang kerjakan." },
    kulkas:  { judul: "Lauk yang disisihkan", isi: "Aku sering lembur, tapi selalu ada lauk yang kamu simpan buat aku. Kotak merah itu tidak pernah kosong." },
    cucian:  { judul: "Cuciannya bagianku", isi: "Aku memang cuma kadang-kadang bantu mencuci. Hari ini kamu cukup buka kerannya, sisanya aku." },
    dapur:   { judul: "Cuci piring berdua", isi: "Kadang kamu yang cuci, aku yang bilas. Kadang aku yang cuci, kamu yang menata. Cuma cuci piring, tapi itu salah satu momen yang paling aku ingat." },
    bingkai: { judul: "Kita berdua", isi: "Sekarang sudah utuh lagi. Aku pajang di dapur, soalnya kita paling sering bareng di situ." },
    ac:      { judul: "Adem lagi", isi: "Kita sering cuci AC bareng. Basah, kotor, berantakan, tapi kalau berdua jadi seru." },
    lukisan: { judul: "Akhirnya selesai", isi: "Kamu kalau melukis suka lupa makan, dan kuasnya jatuh terus. Aku bantu support dengan nyediain air minum hehe." }
  },

  suratJudul: "Selamat ulang tahun, istriku",
  surat: [
    "Kamu tetap masak buat aku walaupun lagi capek. Kamu selalu nyisain lauk, padahal aku sering lembur. Waktu aku sakit, kamu yang gantiin aku cuci piring. Aku perhatikan semuanya, cuma jarang bilang. Jadi hari ini aku bilang: terima kasih. Waktu aku sakit kamu jaga aku dan obatin aku sampe sembuh. Makasih sudah jadi istriku, teman hidupku, dan partnerku di rumah ini.",
    "Kamu suka Monet karena lukisannya indah dari jauh, tapi abstrak dari dekat. Menurutku hari-hari kita juga begitu. Dari dekat isinya cucian, piring, dan aku yang lembur. Tapi kalau dilihat dari jauh, indah karena ada kita yang mengisinya.",
    "Semoga tahun ini kamu sehat, banyak tertawa, bahagia, panjang umur, terus bersama selamanya, saling cinta satu sama lain selamanya dan satu satunya. I love you so much sejagad raya Tanya Apriska Putri."
  ],
  tertanda: "Dari suamimu",

  // Muncul kalau dia menemukan semua kuas yang jatuh di rumah
  rahasia: "Lengkap! Kuasnya boleh jatuh terus, aku yang ambilkan. Lukisannya boleh berhenti gara-gara Marvel, aku yang temenin nonton.",

  hadiah: [
    "Satu hari penuh tanpa masak, cucian, dan nyapu ngepel",
    "Seprei baru tahun depan. Tenang, tahun depan tinggal seminggu lagi",
    "Kue vanilla, yang ini beneran bisa dimakan"
  ]
};

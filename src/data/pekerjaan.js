// Daftar pekerjaan. Satu foto per pekerjaan:
// foto: [{ src: "/foto/pabrik.jpg", caption: "Tumpukan karton siap ke gudang" }]
// File fotonya taruh di folder public/foto/
export const PEKERJAAN = [
  {
    kode: "01",
    peran: "Pekerja Produksi Karton",
    tempat: "Pabrik karton",
    status: "Kontrak sementara",
    periode: "3 bulan",
    warna: "#FFD23F",
    ringkas:
      "Menyiapkan karton untuk wadah raket dan kemasan bulat seperti tabung keripik, dalam tiga ukuran: kecil, sedang, besar.",
    tugas: [
      "Merapikan dan mengikat karton secara berulang.",
      "Menyusun ikatan hingga tinggi, lalu mendorongnya ke gudang untuk disimpan.",
      "Menjaga susunan tetap stabil supaya aman saat dipindahkan.",
    ],
    skill: ["Teliti", "Stamina kuat", "Konsisten", "Aman saat kerja"],
    foto: [
      {
        src: "/foto/pabrik.jpg",
        caption: "Pemotongan serta pengikatan karton.",
        posisi: "center 20%",
      },
    ],
  },
  {
    kode: "02",
    peran: "SPB Mainan",
    tempat: "Ramayana",
    status: "Part-time, Sabtu–Minggu (kadang Jumat)",
    periode: "1 Tahun",
    warna: "#FF5D47",
    ringkas:
      "Menjaga area mainan di toko: dari melayani pembeli sampai memastikan rak selalu siap dijual.",
    tugas: [
      "Melayani dan membantu pembeli memilih mainan.",
      "Merapikan barang gudang dan menata lantai toko (flooran).",
      "Menerima dan memeriksa barang yang datang.",
      "Membuat materi promosi area mainan.",
      "Menyusun catatan bulanan.",
    ],
    skill: [
      "Ramah ke pelanggan",
      "Penataan barang",
      "Administrasi dasar",
      "Promosi",
    ],
    foto: [
      {
        src: "/foto/ramayana.jpg",
        caption: "Foto bersama Koordinator area",
        posisi: "center 65%",
      },
    ],
  },
  {
    kode: "03",
    peran: "Driver Kurir",
    tempat: "GoSend",
    status: "Mitra lepas, khusus pengiriman barang",
    periode: "3 Bulan",
    warna: "#19C2A0",
    ringkas:
      "Fokus mengantar paket dari titik ambil ke tujuan dengan aman dan tepat waktu.",
    tugas: [
      "Mengambil dan mengantar barang sesuai pesanan.",
      "Mengatur rute dan waktu sendiri agar efisien.",
      "Menjaga kondisi barang sampai ke tangan penerima.",
    ],
    skill: ["Manajemen waktu", "Hafal rute", "Mandiri", "Komunikatif"],
    foto: [
      {
        src: "/foto/gosend.jpg",
        caption: "Siap mengantar paket",
        posisi: "center 30%",
      },
    ],
  },
];

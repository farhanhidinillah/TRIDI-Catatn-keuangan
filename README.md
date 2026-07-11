# TRIDI - Catatan Keuangan

Aplikasi web sederhana untuk mencatat keuangan pribadi (pemasukan & pengeluaran). Dibuat dengan HTML, CSS, dan JavaScript murni tanpa dependensi. Data disimpan secara lokal di browser menggunakan `localStorage`.

## Fitur

- Tambah transaksi pemasukan dan pengeluaran
- Ringkasan total pemasukan, pengeluaran, dan saldo
- Riwayat transaksi dengan tanggal
- Hapus transaksi
- Data tersimpan otomatis di browser (localStorage)
- Format mata uang Rupiah (Rp)

## Cara Menjalankan

Cukup buka file `index.html` di browser. Tidak perlu server atau instalasi.

```
# atau jalankan server lokal sederhana (opsional)
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Struktur Proyek

```
TRIDI-Catatn-keuangan/
├── index.html   # Struktur halaman
├── style.css    # Tampilan
├── app.js       # Logika aplikasi
└── README.md
```

## Lisensi

MIT

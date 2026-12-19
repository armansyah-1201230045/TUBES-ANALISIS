# Perbandingan Efisiensi Pengurutan Harga Berlian: Insertion Sort (Iteratif) vs Merge Sort (Rekursif)

Tugas Besar Analisis Kompleksitas Algoritma, Semester Ganjil 2024/2025

## Anggota Kelompok

| NIM | Nama Lengkap |
|---|---|
| (isi NIM) | (isi nama) |
| (isi NIM) | (isi nama) |

> Catatan: studi kasus ini dipilih mandiri. Cocokkan dengan nomor soal di Bank Soal (pasangan algoritma, dataset, dan fitur) sebelum dikumpulkan. Nomor soal: (isi).

## 1. Deskripsi Studi Kasus

Toko perhiasan menyimpan puluhan ribu data berlian. Agar pelanggan dapat melihat daftar dari yang termurah, data harus diurutkan berdasarkan fitur **price** (harga, dalam USD). Dataset yang dipakai adalah **Diamonds** (53.940 baris, 10 kolom, sumber: repositori `mwaskom/seaborn-data`, berkas `src/diamonds.csv`). Fitur yang diurutkan adalah kolom `price`.

Pertanyaan yang dijawab: seberapa besar perbedaan waktu antara algoritma pengurutan yang sederhana tetapi lambat dengan yang lebih efisien ketika ukuran data bertambah?

## 2. Algoritma yang Dipilih

| | Insertion Sort | Merge Sort |
|---|---|---|
| Versi | Iteratif | Rekursif (top-down) |
| Ide | Ambil elemen satu per satu, sisipkan ke posisi yang benar pada bagian kiri yang sudah terurut. | Bagi array menjadi dua bagian, urutkan masing-masing secara rekursif, lalu gabungkan. |
| Relevansi | Mudah dipahami dan cocok untuk data kecil atau hampir terurut. Menjadi pembanding yang jelas bagi algoritma yang efisien. | Skalabel untuk data besar seperti ribuan data harga berlian dan waktunya tidak bergantung pada urutan awal data. |

Keduanya diimplementasikan sendiri di `src/algorithms.js` tanpa `Array.sort()` atau library pihak ketiga.

## 3. Cara Menjalankan

Prasyarat: browser modern. Node.js hanya untuk benchmark (opsional).

```bash
git clone <url-repositori>
cd <nama-repo>/src
# Aplikasi web: buka lewat server lokal
python3 -m http.server 8000      # lalu buka http://localhost:8000
# Benchmark (opsional, menghasilkan results.json)
node bench.js
```

Di aplikasi: pilih ukuran data lalu klik **Jalankan perbandingan**, atau klik **Uji semua ukuran dan gambar grafik**.

## 4. Screenshot Aplikasi

> Ambil screenshot saat aplikasi berjalan, simpan di folder `screenshots/`, lalu ganti teks ini dengan gambar.

![Tampilan aplikasi setelah klik Jalankan perbandingan](screenshots/aplikasi_perbandingan.png)

Penjelasan: tabel menampilkan waktu kedua algoritma, 10 harga terkecil hasil pengurutan, dan status terurut. Tombol kedua menggambar grafik log-log seluruh ukuran masukan.

![Grafik hasil uji semua ukuran di aplikasi](screenshots/aplikasi_grafik.png)

## 5. Metode Pengujian

- Data uji dari kolom `price` dataset asli. Ukuran n: 100, 1.000, 5.000, 10.000, 50.000, 100.000.
- n <= 53.940: **sampling tanpa pengembalian**. n = 100.000: **bootstrap** (sampling dengan pengembalian) dari data asli.
- Seed acak tetap, sehingga kedua algoritma menerima data yang identik dan hasil dapat diulang. Urutan acak mewakili kasus rata-rata.
- Waktu diukur dengan `performance.now()` hanya di sekitar pemanggilan algoritma.
- Setiap ukuran diuji 3 kali, dilaporkan **median**. Ada satu kali pemanasan (JIT warm-up) sebelum pengukuran.
- Lingkungan: Node.js v22 (mesin V8), Linux.

## 6. Hasil Running Time

| n | Insertion Sort (ms) | Merge Sort (ms) | Rasio |
|---|---|---|---|
| 100 | 0.097 | 0.050 | 1.9x |
| 1.000 | 0.289 | 0.544 | 0.5x |
| 5.000 | 6.674 | 0.617 | 10.8x |
| 10.000 | 26.769 | 1.312 | 20.4x |
| 50.000 | 660.756 | 7.635 | 86.5x |
| 100.000 | 2660.967 | 16.335 | 162.9x |

![Grafik perbandingan running time](screenshots/grafik_running_time.png)

## 7. Kelas Kompleksitas

| Algoritma | Terbaik | Rata-rata | Terburuk | Memori tambahan |
|---|---|---|---|---|
| Insertion Sort (iteratif) | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort (rekursif) | O(n log n) | O(n log n) | O(n log n) | O(n) |

**Insertion Sort.** Perulangan luar berjalan n-1 kali. Pada kasus terburuk (urutan terbalik), perulangan dalam menggeser i elemen, sehingga total $\sum_{i=1}^{n-1} i = n(n-1)/2 \in O(n^2)$. Pada kasus terbaik (sudah terurut), perulangan dalam tidak pernah menggeser, sehingga O(n).

**Merge Sort.** Relasi rekurensinya $T(n) = 2T(n/2) + \Theta(n)$, dengan $T(1) = \Theta(1)$. Berdasarkan Teorema Master (kasus 2), $T(n) = \Theta(n \log n)$ untuk semua kasus.

## 8. Analisis Perbandingan

Estimasi eksponen empiris diperoleh dari kemiringan regresi log-log untuk n >= 5.000: Insertion Sort **2.00** (teori: 2) dan Merge Sort **1.09** (teori: sedikit di atas 1 karena faktor log n). Hasil empiris sesuai dengan teori.

Pengamatan utama:
1. Setiap ukuran data naik 10x (10.000 ke 100.000), waktu Insertion Sort naik sekitar 100x, sedangkan Merge Sort sekitar 12x. Ini ciri khas O(n²) dibanding O(n log n).
2. Selisih makin besar seiring n. Pada n = 100.000, Merge Sort sekitar 163x lebih cepat (sekitar 16 ms vs 2,7 detik).
3. Pada n kecil (100 sampai 1.000) selisihnya tidak konsisten. Pada n = 1.000 Merge Sort terukur lebih lambat. Penyebabnya bukan kompleksitas, melainkan waktu yang sangat singkat (di bawah 1 ms), sehingga pengaruh JIT, alokasi array bantu, dan overhead pemanggilan rekursif lebih dominan daripada kerja algoritmanya. Kompleksitas asimtotik baru terlihat jelas pada n besar.
4. Trade-off: Merge Sort butuh memori tambahan O(n), Insertion Sort hanya O(1).

**Kesimpulan:** untuk data harga berlian berskala puluhan ribu, Merge Sort jauh lebih layak dipakai. Insertion Sort hanya masuk akal untuk data kecil.

## 9. Referensi

1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed., Pearson, 2012.
2. Cormen, T. H., dkk. *Introduction to Algorithms*, 4th ed., MIT Press, 2022.
3. Dataset Diamonds, `mwaskom/seaborn-data`: https://github.com/mwaskom/seaborn-data
4. MDN Web Docs, *Performance.now()*: https://developer.mozilla.org/en-US/docs/Web/API/Performance/now

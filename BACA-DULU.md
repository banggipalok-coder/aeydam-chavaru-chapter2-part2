# Chavaru Chapter 2 Part 2: Suara Ibu dari Dapur

| | |
|---|---|
| Durasi | 140,0 detik (voiceover 136,91 detik dipakai utuh, ditambah 3,1 detik untuk pintu dan spanduk) |
| Jumlah frame | 4200 (30 fps, 1080 x 1920) |
| Shot | 50, kamera selalu bergerak |
| Uji tabrakan | 4200 frame, 4737 siluet, **0 bertabrakan** |
| Suara | -14,05 LUFS, puncak -2,61 dBTP, musik 17 dB di bawah narator, nol mulai detik 133,95 (bisikan terakhir detik 134,54) |
| Subtitle | 1-2 kata, 0 tampilan menimpa wajah atau badan |
| Tangan | putaran tercepat 340 derajat/detik, tekukan pergelangan paling besar 35 derajat |

Yang dirender hanya stills. Gerakan dan suara dinilai dari angka dan potongan frame, belum ditonton atau didengar. Uji 5 detik dulu: `node render.mjs frames 0-149`, lalu bagian akhir `node render.mjs frames 3950-4199`.

## Render di GitHub (untuk Muse)
1. Unggah seluruh isi folder ini ke repo, termasuk `.github` (folder tersembunyi).
2. Actions > `render-chavaru-chapter2-part2` > Run workflow.
3. Hasil akhir ada di artefak `chavaru-chapter2-part2-mp4`.

Alurnya: periksa, lalu 60 bagian x 70 frame, lalu digabung. Bila satu bagian gagal, cukup jalankan ulang bagian itu.

## Render di komputer sendiri
```
npm install
npx playwright-core install chromium      # atau: export CHROME=/lokasi/google-chrome
node check.mjs
RESUME=1 node render.mjs frames 0-4199    # GPU=1 bila ada kartu grafis
bash gabung.sh "chavaru-chapter2-part2.mp4"
```

## Label kiri atas
- Bawaan `subtitles.ass`: CHAPTER 2, "Suara Ibu dari Dapur", Part 2/3. Lengkap 4 detik, lalu mengecil jadi `CHAPTER 2  Part 2/3`.
- Pilihan `subtitles-bagian2.ass`: hanya `BAGIAN 2`. Cara memakainya: `SUB=subtitles-bagian2.ass bash gabung.sh`.

## Kritik jujur
1. **Lubang cerita terbesar: piring nasi.** Di Part 1 ibu sendiri bertanya "Siapa yang memasak ini?" sambil menatap lama. Di Part 2 ibu bilang ia yang meminta Tante Sari mengantar. Dua kalimat itu bertabrakan. Jalan keluar paling kuat: jadikan kebohongan yang disengaja, lalu buka di Part 3 (Ibu Wati sudah bilang "Ibumu tahu"). Jalan paling aman: tambah satu kalimat, misalnya "Ibu baru ingat".
2. **Kepanjangan.** Voiceover 136,9 detik, target 90-120. Paling aman dipotong: detik 44-52 (ibu menjelaskan) dan detik 98-103 (kalimat kesimpulan yang sudah terlihat di gambar).
3. **Pembuka lebih lemah dari Part 1.** Kalimat pertama melaporkan yang tidak terjadi. Gambar menolong dengan tuas pintu yang ditekan dari dalam, tapi kalimatnya sendiri belum menahan jempol.
4. **"Hanya Mada yang mendengar" belum dijawab** dan tidak disebut di voiceover. Utang warung dari kerangka juga tidak masuk naskah; di gambar hanya ada buku utang di tangan Ibu Wati.
5. **Ponsel ibu.** Penonton akan bertanya di mana ponsel ibu saat ia tidur. Itu pertanyaan bagus untuk Part 3, asal benar-benar dijawab.

## Tambahan gambar yang tidak tertulis di naskah
- Tuas pintu ditekan dari dalam, lalu cahaya di celah pintu padam (menyambung akhir Part 1).
- Kenangan: tangan Tante Sari menaruh piring dan mengetuk pintu. Wajahnya sengaja tidak diperlihatkan.
- Ibu waktu gadis tampak belakang di depan pintu yang sama, jepit kambojanya sama.
- Dua gelombang suara dibandingkan di layar ponsel: kata, jeda, bunyi piring.
- Pintu kamar ibu kuning dengan rangkaian kamboja, sandal ibu di depannya sebagai bukti ibu di dalam.
- Setelah bisikan terakhir, gerendel dapur bergeser sendiri dan pintu terbuka.
- Mada memakai kaus rumah hijau di malam terakhir. Wajah dan ciri lain tetap.

## Library dan aset
Tidak ada library atau aset baru yang harus dicari. Semua sudah ada di dalam zip, kecuali yang ditandai *unduh*.
- three.js r160 (`web/lib`, lisensi MIT)
- Font Anton (subtitle dan papan), DejaVu Serif Bold Italic (`web/font/Tulis.ttf`, tulisan surat)
- Dua tekstur foto lama: `web/tex/leafy_grass.jpg`, `web/tex/mossy_rock.jpg`
- *Unduh*: `playwright-core` (lewat npm install), Chrome/Chromium, Node 22, ffmpeg. Di GitHub Actions semuanya otomatis.
- Semua bunyi dan musik disintesis dari kode, tanpa sampel.

## Berkas penting
| Berkas | Isi |
|---|---|
| `web/animasi.js` | 50 shot: waktu, kamera, cahaya, akting |
| `web/peristiwa.js` | satu daftar waktu kejadian, dipakai gambar dan bunyi |
| `web/set3.js` | rumah Mada, pintu dapur, pintu kamar ibu, piring, ponsel, spanduk (`SPANDUK2`) |
| `web/tokoh2.js` | kaus rumah Mada, ibu waktu gadis, tangan Tante Sari, pose baru |
| `web/ibu.js`, `web/makro4.js`, `web/luwes.js` | Ibu Mada, layar ponsel, gerak lengan |
| `web/tokoh.js`, `sisi.js`, `gerak.js` | tokoh terkunci, tidak diubah |
| `buat-suara.mjs`, `buat-subtitle.mjs` | suara dan subtitle |
| `tabrakan.mjs`, `check.mjs` | uji tabrakan dan gerbang sebelum render |

// peristiwa.js — SATU daftar kejadian Chapter 2 Part 2 (detik voiceover). Gambar (animasi.js), bunyi (buat-suara.mjs), dan pemeriksa memakai angka yang sama, jadi bunyi jatuh tepat di frame sentuhan.
// jenis: kontak = dua benda bersentuhan di layar | gerak = benda bergerak | suasana = ruang. sebab = apa yang terlihat di gambar pada frame itu.
export const AKHIR = 140.0;
const dering = [...Array(9)].map((_, i) => 123.92 + i * 1.12);
export const P = {
  tuas: [[.06, .34], [.62, .90]], padam: 1.86, subuh: 7.10, dengus: 6.20, keranjang: 10.85, uap: 14.6, taruh: 21.62, ketuk: [24.02, 24.32, 24.62], tahan: 39.30, sentuhT: 58.35, halaman: 66.70, putar: 77.95, bisik: [80.32, 113.31, 134.54], dekat: [.25, .72, 1], sadar: 83.95,
  putar2: 86.20, piring: 90.55, sama: [92.42, 93.76, 95.30], tirai: 101.6, padamI: 105.30, detik: 108.90, dering, akhirDering: 133.9, bulu: 130.05, lampuD: 129.80, detak: [131.95, 132.65, 133.30], musikMati: 133.95, slot: [136.86, 137.04], pintu: 137.10, pintuH: 137.96, spanduk: 138.15,
};
export const SIKLUS = 26 / 30;
export const JALAN = [[73.75, 76.20, 'tanah', .1]];          // [mulai, selesai, permukaan, fase]: Mada pulang ke rumah
export const tapakan = ([a, b, w, f]) => { const o = []; for (let n = Math.ceil((f + .02) * 2); ; n++) { const t = a + (n / 2 - f) * SIKLUS; if (t > b - .05) break; if (t > a + .05) o.push([t, w]); } return o; };
const E = (t, bunyi, jenis, sebab, o = {}) => ({ t, bunyi, jenis, sebab, ...o });
export const PERISTIWA = [
  ...P.tuas.map(([a], i) => E(a, 'tuasP', 'gerak', 'tuas pintu dapur ditekan dari dalam', { k: 1 - .25 * i })), E(P.padam, 'saklar', 'kontak', 'cahaya di celah pintu padam', { k: .8 }), E(P.dengus, 'lonK', 'gerak', 'telinga Oyen bergerak, loncengnya berbunyi', { k: .5 }), E(P.subuh, 'ayam', 'suasana', 'jendela berubah dari biru malam ke jingga subuh'),
  E(P.keranjang, 'anyam', 'kontak', 'keranjang pasar berayun di tangan ibu'), E(P.uap, 'uapP', 'gerak', 'uap naik dari nasi'), E(P.taruh, 'piringT', 'kontak', 'tangan Tante Sari menaruh piring di meja'), ...P.ketuk.map((t, i) => E(t, 'ketukP', 'kontak', 'buku jari Tante Sari mengetuk pintu depan', { k: 1 - .08 * i })),
  E(P.tahan, 'senyapT', 'gerak', 'tangan ibu berhenti di atas piring'), E(P.halaman, 'uapP', 'gerak', 'debu di kenangan rumah lama', { k: .5 }), E(P.putar, 'ketukL', 'kontak', 'jempol Mada menekan tombol putar'),
  ...P.bisik.map((t, i) => E(t - .30, 'bisikN', 'gerak', ['suara dari ponsel di telinga Mada', 'kamera dari arah pintu dapur mendekati Mada', 'pintu dapur di belakang ponsel'][i], { k: .45 + .5 * P.dekat[i], lama: i === 2 ? 2.5 : 2.3, dekat: P.dekat[i] })),
  E(P.putar2, 'ketukL', 'kontak', 'jempol Mada menekan pesan suara lama', { k: .9 }), E(P.piring, 'piringT', 'kontak', 'tangan ibu menaruh piring saat merekam pesan minggu lalu', { k: .8 }), ...P.sama.map((t, i) => E(t, i === 2 ? 'piringT' : 'gelembung', i === 2 ? 'kontak' : 'gerak', ['bagian kata menyala di dua gelombang', 'bagian jeda menyala di dua gelombang', 'bunyi piring menyala di dua gelombang'][i], { k: .9 })),
  E(P.tirai, 'kainS', 'gerak', 'tirai pintu kamar Mada bergerak'), E(P.padamI, 'saklar', 'kontak', 'lampu kamar ibu padam', { k: .6 }), ...[0, 1, 2, 3].map(i => E(P.detik + i * .5, 'detikJ', 'kontak', 'jarum detik jam melompat', { k: i % 2 ? .8 : 1 })),
  ...P.dering.map((t, i) => E(t, 'getarP', 'kontak', i < 2 ? 'ponsel bergetar di atas bangku kayu' : 'ponsel bergetar di tangan Mada', { lama: .46, k: i < 2 ? 1 : .55 })), E(P.lampuD, 'saklar', 'kontak', 'lampu dapur menyala sendiri di balik pintu'), E(P.bulu, 'buluB', 'gerak', 'bulu punggung Oyen naik'), ...P.detak.map(t => E(t, 'jantung', 'gerak', 'kamera berdenyut bersama dada Mada')),
  E(P.slot[1], 'gerendelP', 'kontak', 'gerendel bergeser sendiri sampai mentok'), E(P.pintu, 'deritPintu', 'gerak', 'pintu dapur terbuka pelan di belakang ponsel', { lama: P.pintuH - P.pintu, k: .8 }), E(P.spanduk, 'kainS', 'gerak', 'spanduk tertiup angin'),
].sort((a, b) => a.t - b.t);

# UI Component Vault — Panduan Logo Singkat

Simbol "Pintu Terbuka": panel solid + pintu brankas yang mengayun terbuka,
satu komponen (kotak lime) mengintip dari dalam. Ceritanya: vault yang isinya
bisa diambil — persis fungsi katalog ini.

## File

| File | Pakai untuk |
|---|---|
| `vault-symbol-color.svg` | Simbol utama (ink + kotak lime) di latar terang |
| `vault-symbol-black.svg` | Satu warna hitam (cetak, stempel, latar terang) |
| `vault-symbol-white.svg` | Satu warna putih, untuk latar gelap |
| `vault-symbol-small.svg` | Ukuran ≤ 24 px (kotak komponen dihilangkan) |
| `vault-lockup-horizontal.svg` | Simbol + wordmark VAULT, untuk header/sampul |
| `vault-lockup-stacked.svg` | Simbol di atas wordmark, untuk kartu/poster |
| `vault-favicon.svg` | Favicon / app icon (tile ink + mark paper + kotak lime) |

## Warna

- Ink `#111110` — warna utama mark
- Paper `#F4F3EF` — latar terang
- Lime `#D9F24F` — hanya untuk kotak komponen (satu aksen fungsional)

## Aturan

- Ruang kosong (clear space) minimal setinggi kotak komponen (32 unit) di
  semua sisi.
- Ukuran minimum simbol: 24 px (di bawah itu pakai `vault-symbol-small.svg`
  atau favicon tile).
- Versi warna hanya di latar terang (paper/putih). Di latar gelap pakai
  versi putih; kotak lime tetap boleh dipakai di tile favicon.
- Jangan: mengubah warna kotak lime, memutar mark, menambah gradien/bayangan,
  menaruh versi warna di atas latar lime, atau memisahkan kotak dari mark.

## Catatan teknis

- Master masih memakai stroke (pintu brankas). Untuk cetak/potong (vinyl,
  bordir), jalankan *Outline Stroke* + *Unite* di vector editor dulu.
- Wordmark VAULT pada lockup digambar sebagai path geometris (tanpa `<text>`),
  jadi tidak bergantung pada font yang terinstal.
- Tidak ada jaminan merek dagang — sebelum dipakai komersial, cek database
  merek dan reverse image search.

# Panduan Dewi's Little World

## Susunan folder
- `index.html` (Home, kat luar)
- `pages/` : biodata, education, experience, skills, achievements, projects, hobby, family, gallery, contact, sitemap
- `images/`, `audio/`, `video/`
- `css/` : fail CSS untuk setiap page (cth `skills.html` guna `css/skills.css`), sebab setiap page ada tema sendiri
- `js/script.js` : satu fail JavaScript untuk semua page

## 1. Tukar gambar
1. Buka folder `images/`. Semua gambar sekarang placeholder.
2. Ganti dengan gambar you guna **nama fail yang sama**: `profile.jpg`, `family.jpg`, `hobby1-3.jpg`, `gallery1-6.jpg`, `thumb1-3.jpg`, `poster.jpg`, `hero.jpg`.
3. `hero.jpg` ada 3 zon boleh klik (image map). Kekalkan saiz 900x450.

## 2. Tukar teks
Dalam Notepad++ tekan Ctrl+Shift+F (Find in Files), cari `[Edit`. Tukar juga emel kat footer.

## 3. Tukar warna
Cari kod warna (cth `#e63946`) guna Find in Files, lepas tu Replace in Files supaya semua page berubah sekali.

## 4. Muzik dan video
- `audio/chime.wav` dah siap.
- Letak video you dalam `video/` dan namakan `intro.mp4`.

## 5. GitHub Pages
1. Buat repository baru, upload semua isi folder (`index.html` kat luar).
2. Settings > Pages > Deploy from a branch > `master` (atau `main`) > `/ (root)` > Save.
3. Link: `https://username-you.github.io/nama-repo/`

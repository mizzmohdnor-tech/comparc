# Dashboard Computer Architecture — Pelan Penambahbaikan

## Gambaran Keseluruhan

Tujuan plan ini adalah untuk menambah baik dashboard sedia ada (`index.html`, `style.css`, `app.js`) dengan menambah ciri-ciri berikut:

1. Carta visual donut di tab Progress (guna Chart.js via CDN)
2. Penambahbaikan UX quiz — lock selepas jawab, butang Cuba Semula, markah terus dalam card
3. Dark mode toggle (simpan pilihan dalam localStorage)
4. Countdown deadline di tab Pengumuman
5. Penapisan abjad di tab Glossary
6. Animasi fade-in bila tukar tab
7. Warna progress bar dinamik (merah → kuning → hijau)

Semua perubahan dilaksanakan dalam 3 fail yang sama tanpa menambah fail baru. Data kekal statik (tiada backend).

---

## Sub-Task 1 — Carta Visual Donut di Tab Progress

**Status:** [x] done

### Intent
Tambah carta donut menggunakan Chart.js untuk menggambarkan nisbah topik Selesai / Dalam Progres / Belum Buka secara visual di bawah stats grid.

### Expected Outcomes
- Chart.js dimuatkan melalui CDN `<script>` dalam `index.html`
- Elemen `<canvas id="progress-chart">` ditambah dalam `#tab-progress` di bawah `.stats-grid`
- Fungsi `renderProgressChart()` dibuat dalam `app.js` yang lukis carta donut dengan 3 segmen berwarna
- Carta dikemaskini setiap kali `updateProgressBar()` dipanggil
- Warna: Selesai = hijau (#10b981), Dalam Progres = kuning (#f59e0b), Belum Buka = kelabu (#e5e7eb)

### Todo List
- [ ] Tambah `<script src="https://cdn.jsdelivr.net/npm/chart.js">` dalam `index.html` sebelum `app.js`
- [ ] Tambah `<canvas id="progress-chart" width="200" height="200">` dalam `#tab-progress` selepas `.stats-grid`
- [ ] Tambah div pembungkus carta dengan CSS supaya carta berpusat dan tidak terlalu besar
- [ ] Tulis fungsi `renderProgressChart(done, inprogress, locked)` dalam `app.js`
- [ ] Panggil `renderProgressChart()` di dalam `updateProgressBar()` dengan nilai terkini
- [ ] Tambah style carta dalam `style.css` (wrapper, max-width, padding)

### Relevant Context
- Fungsi utama: `updateProgressBar()` dalam `app.js` baris 178
- Elemen target: `#tab-progress` dalam `index.html` baris 68–96
- Chart.js CDN: `https://cdn.jsdelivr.net/npm/chart.js`

---

## Sub-Task 2 — Warna Progress Bar Dinamik

**Status:** [x] done

### Intent
Tukar warna progress bar secara automatik berdasarkan peratusan — merah untuk rendah, kuning untuk sederhana, hijau untuk tinggi. Ini memberi maklum balas visual segera kepada pelajar.

### Expected Outcomes
- 0–33%: progress bar berwarna merah (#ef4444)
- 34–66%: progress bar berwarna kuning (#f59e0b)
- 67–100%: progress bar berwarna hijau (#10b981)
- Perubahan warna menggunakan CSS transition yang lancar

### Todo List
- [ ] Dalam `updateProgressBar()` di `app.js`, tambah logik untuk tetapkan `style.background` pada `#progress-bar` berdasarkan nilai `percent`
- [ ] Pastikan CSS transition pada `.progress-bar-fill` merangkumi `background-color` juga

### Relevant Context
- Elemen: `#progress-bar` dalam `index.html` baris 75
- CSS `.progress-bar-fill` dalam `style.css` baris 258–261
- Fungsi: `updateProgressBar()` dalam `app.js` baris 178

---

## Sub-Task 3 — Quiz UX — Lock, Cuba Semula, Markah Dalam Card

**Status:** [x] done

### Intent
Tingkatkan pengalaman quiz dengan (1) mengunci soalan selepas dijawab supaya jawapan tidak boleh ditukar, (2) butang "Cuba Semula" untuk reset, dan (3) papar markah ringkas terus dalam card quiz selepas submit tanpa perlu pergi ke tab Skor.

### Expected Outcomes
- Selepas submit, semua radio button dalam quiz tersebut jadi `disabled`
- Butang "Hantar Jawapan" bertukar kepada butang "🔄 Cuba Semula"
- Butang "Cuba Semula" akan padam skor quiz tersebut dari localStorage, render semula quiz, dan scroll ke card tersebut
- Selepas submit, ringkasan markah (cth: "Anda mendapat 2/3 (67%)") dipaparkan dalam card quiz
- Quiz yang sudah dijawab ditunjukkan dengan latar belakang yang sedikit berbeza (cth: border kiri berwarna)

### Todo List
- [ ] Dalam `submitQuiz()` di `app.js`, selepas skor disimpan, disable semua radio button dalam quiz tersebut
- [ ] Tambah div ringkasan markah `#quiz-result-{qi}` dalam HTML quiz card
- [ ] Dalam `submitQuiz()`, kemaskini div ringkasan dengan teks markah
- [ ] Tukar butang "Hantar Jawapan" kepada "🔄 Cuba Semula" selepas submit
- [ ] Tambah fungsi `resetQuiz(qi)` yang padam skor dari localStorage untuk quiz tersebut dan render semula
- [ ] Tambah style CSS untuk card yang sudah dijawab (cth: border-left berwarna hijau/merah)
- [ ] Dalam `renderQuiz()`, semak jika quiz sudah ada skor — jika ya, render terus dalam keadaan locked

### Relevant Context
- Fungsi: `renderQuiz()` dalam `app.js` baris 206
- Fungsi: `submitQuiz(qi)` dalam `app.js` baris 241
- Fungsi: `saveQuizScore()` dalam `app.js` baris 99
- CSS `.quiz-card` dalam `style.css` baris 301

---

## Sub-Task 4 — Countdown Deadline di Tab Pengumuman

**Status:** [x] done

### Intent
Papar kiraan hari berbaki sehingga tarikh setiap pengumuman/tugasan untuk membantu pelajar merancang masa mereka.

### Expected Outcomes
- Setiap pengumuman-card menunjukkan teks "⏰ X hari lagi" atau "✅ Sudah lepas" berdasarkan tarikh semasa
- Jika tarikh hari ini sama dengan tarikh pengumuman, papar "⚠️ Hari ini!"
- Countdown dipapar dalam warna merah jika ≤ 3 hari, kuning jika ≤ 7 hari, hijau jika > 7 hari

### Todo List
- [ ] Tulis fungsi pembantu `hitungHariLagi(tarikhStr)` dalam `app.js` yang kira beza hari antara tarikh semasa dan tarikh diberikan
- [ ] Dalam `renderPengumuman()`, gunakan fungsi ini untuk jana teks countdown
- [ ] Tambah elemen HTML countdown dalam `.pengumuman-card` template
- [ ] Tambah style CSS untuk warna countdown (merah, kuning, hijau)

### Relevant Context
- Fungsi: `renderPengumuman()` dalam `app.js` baris 352
- Data: `pengumumanData` dalam `app.js` baris 70
- CSS `.pengumuman-tarikh` dalam `style.css` baris 386

---

## Sub-Task 5 — Penapisan Abjad di Tab Glossary

**Status:** [x] done

### Intent
Tambah bar navigasi A–Z di atas senarai glossary supaya pelajar boleh tapis istilah mengikut huruf pertama dengan cepat.

### Expected Outcomes
- Satu baris butang A–Z dipapar di bawah search input dalam tab Glossary
- Klik pada huruf akan tapis senarai kepada istilah bermula dengan huruf tersebut
- Butang "Semua" untuk paparkan balik semua istilah
- Huruf aktif ditunjukkan dengan highlight
- Penapisan abjad dan search input berfungsi secara bebas (mana-mana yang terakhir digunakan menentukan hasil)

### Todo List
- [ ] Tambah div `<div id="glossary-alpha">` dalam `index.html` antara search input dan `#glossary-list`
- [ ] Tulis fungsi `renderAlphaFilter()` dalam `app.js` yang jana butang A–Z dan "Semua"
- [ ] Tambah event listener pada setiap butang abjad — set pemboleh ubah `activeAlpha` dan panggil `renderGlossary()`
- [ ] Ubah suai `renderGlossary(filter)` untuk juga ambil kira `activeAlpha` semasa menapis
- [ ] Tambah style CSS untuk butang abjad (kecil, kompak, boleh scroll pada mobile)

### Relevant Context
- Fungsi: `renderGlossary()` dalam `app.js` baris 322
- Fungsi: `initGlossarySearch()` dalam `app.js` baris 345
- Elemen: `#tab-glossary` dalam `index.html` baris 117–123
- CSS `.glossary-search` dalam `style.css` baris 357

---

## Sub-Task 6 — Animasi Fade-In Bila Tukar Tab

**Status:** [x] done

### Intent
Tambah animasi ringkas fade-in pada kandungan tab supaya peralihan antara tab kelihatan lebih halus dan profesional.

### Expected Outcomes
- Setiap kali tab bertukar, kandungan baru muncul dengan animasi `fadeIn` (opacity 0 → 1)
- Animasi berlangsung kira-kira 0.25s
- Tiada flickering atau tab yang kelihatan kosong semasa peralihan

### Todo List
- [ ] Tambah keyframe CSS `@keyframes fadeIn` dalam `style.css`
- [ ] Dalam `initTabs()` di `app.js`, selepas tab baru diaktifkan, tambah class `fade-in` pada tab element
- [ ] Buang class `fade-in` selepas animasi selesai (guna event `animationend`)
- [ ] Tambah CSS `.tab-content.fade-in` yang apply animation `fadeIn`

### Relevant Context
- Fungsi: `initTabs()` dalam `app.js` baris 106
- CSS `.tab-content` dalam `style.css` baris 239

---

## Sub-Task 7 — Dark Mode Toggle

**Status:** [x] done

### Intent
Tambah toggle dark mode yang menukar warna keseluruhan dashboard kepada tema gelap. Pilihan disimpan dalam localStorage supaya kekal selepas refresh.

### Expected Outcomes
- Butang toggle 🌙/☀️ dipapar di bahagian kanan topbar
- Klik butang akan toggle class `dark` pada `<body>`
- Semua warna utama (background, card, text, sidebar, border) ada nilai dark mode melalui CSS variables atau class `body.dark`
- Pilihan dark/light disimpan dalam `localStorage` dengan key `ca-theme`
- Pada muatmuat halaman, tema yang disimpan dimuatkan semula

### Todo List
- [ ] Tukar semua nilai warna statik dalam `style.css` kepada CSS custom properties (variables) dalam `:root`
- [ ] Tambah blok `body.dark` dalam `style.css` yang override semua CSS variables kepada nilai tema gelap
- [ ] Tambah butang toggle `<button id="theme-toggle">` dalam topbar `index.html`
- [ ] Tambah style CSS untuk butang toggle dalam topbar
- [ ] Tulis fungsi `initTheme()` dalam `app.js` yang baca localStorage dan apply tema
- [ ] Tambah event listener pada butang toggle untuk switch tema dan simpan ke localStorage
- [ ] Panggil `initTheme()` semasa halaman dimuatkan

### Relevant Context
- Topbar: `index.html` baris 60–63
- CSS warna utama yang perlu dijadikan variable: `#1e3a5f`, `#f0f4f8`, `#ffffff`, `#e5e7eb`, `#1f2328`, `#57606a`, `#3b82d4`
- CSS `.topbar` dalam `style.css` baris 199
- Fungsi init di `app.js` baris 377–386

---

## Susunan Pelaksanaan

Sub-task dilaksanakan mengikut urutan berikut (dari paling mudah/asas kepada paling kompleks):

1. Sub-Task 2 — Warna progress bar dinamik (paling ringkas, risiko rendah)
2. Sub-Task 6 — Animasi fade-in tab
3. Sub-Task 4 — Countdown deadline
4. Sub-Task 5 — Penapisan abjad glossary
5. Sub-Task 1 — Carta donut Chart.js
6. Sub-Task 3 — Quiz UX lock + Cuba Semula
7. Sub-Task 7 — Dark mode (paling kompleks kerana melibatkan semua CSS)

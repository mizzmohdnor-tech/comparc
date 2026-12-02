// ===== CHART INSTANCE =====
var progressChartInstance = null;

// ===== TOAST NOTIFICATION =====
function showToast(msg, type) {
  // type: 'success' | 'error' | 'info'
  var icons = { success: "✅", error: "❌", info: "ℹ️" };
  var t = type || "info";
  var container = document.getElementById("toast-container");
  var toast = document.createElement("div");
  toast.className = "toast toast-" + t;
  toast.innerHTML = '<span class="toast-icon">' + icons[t] + '</span><span class="toast-msg">' + msg + '</span>';
  container.appendChild(toast);
  setTimeout(function () {
    toast.classList.add("hiding");
    toast.addEventListener("animationend", function () { toast.remove(); }, { once: true });
  }, 3000);
}

// ===== TEMA (DARK MODE) =====
function initTheme() {
  var saved = localStorage.getItem("ca-theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
    document.getElementById("theme-toggle").textContent = "☀️";
  }
  document.getElementById("theme-toggle").addEventListener("click", function () {
    var isDark = document.body.classList.toggle("dark");
    this.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("ca-theme", isDark ? "dark" : "light");
    // Kemaskini warna carta jika ada
    if (progressChartInstance) {
      progressChartInstance.data.datasets[0].borderColor = isDark ? "#161b22" : "#ffffff";
      progressChartInstance.update();
    }
  });
}

// ===== DATA PELAJAR =====
const student = {
  name: "Ahmad Farhan bin Azmi",
  id: "STM2024001",
  kelas: "IT1A",
  pensyarah: "Pn. Siti Norzahirah"
};

// ===== DATA TOPIK =====
const defaultTopics = [
  { id: 1, title: "Pengenalan Computer Architecture", description: "Konsep asas, sejarah, dan komponen utama sistem komputer.", status: "done" },
  { id: 2, title: "Komponen CPU (ALU, CU, Register)", description: "Fungsi Unit Aritmetik-Logik, Unit Kawalan, dan daftar (registers).", status: "done" },
  { id: 3, title: "Sistem Memori (RAM, ROM, Cache)", description: "Hierarki memori, jenis-jenis memori, dan cara data disimpan.", status: "done" },
  { id: 4, title: "Input/Output Devices", description: "Peranti input/output, bas sistem, dan cara CPU berkomunikasi.", status: "in-progress" },
  { id: 5, title: "Instruction Set Architecture (ISA)", description: "Arahan mesin, mod pengalamatan, dan set arahan RISC vs CISC.", status: "in-progress" },
  { id: 6, title: "Sistem Nombor & Pengekodan", description: "Binari, Heksadesimal, BCD, ASCII, dan penukaran sistem nombor.", status: "locked" },
  { id: 7, title: "Pipeline & Pemprosesan Selari", description: "Teknik pipeline CPU, peringkat pelaksanaan, dan hazard.", status: "locked" },
  { id: 8, title: "Organisasi Storan Sekunder", description: "Cakera keras, SSD, optical disk, dan hierarki storan.", status: "locked" }
];

// ===== DATA QUIZ =====
const quizData = [
  {
    topik: "Pengenalan Computer Architecture",
    soalan: [
      { soal: "Apakah komponen utama dalam sebuah sistem komputer?", pilihan: ["CPU, Memori, I/O", "Monitor, Papan Kekunci, Tetikus", "RAM, ROM, HDD", "ALU, CU, Cache"], jawapan: 0 },
      { soal: "Apakah fungsi CPU dalam sistem komputer?", pilihan: ["Menyimpan data", "Memproses arahan dan data", "Memaparkan output", "Menghubungkan peranti"], jawapan: 1 },
      { soal: "Siapakah yang mencipta komputer moden pertama?", pilihan: ["Bill Gates", "Steve Jobs", "John von Neumann", "Alan Turing"], jawapan: 2 }
    ]
  },
  {
    topik: "Komponen CPU",
    soalan: [
      { soal: "Apakah singkatan ALU?", pilihan: ["Arithmetic Logic Unit", "Automatic Load Unit", "Array Logic Unit", "Arithmetic Loop Unit"], jawapan: 0 },
      { soal: "Apakah fungsi Register dalam CPU?", pilihan: ["Menyimpan data sementara", "Menghantar data ke monitor", "Menguruskan kuasa", "Memproses grafik"], jawapan: 0 },
      { soal: "Unit Kawalan (CU) bertanggungjawab untuk?", pilihan: ["Mengira nombor", "Mengawal aliran arahan", "Menyimpan fail", "Melarikan program"], jawapan: 1 }
    ]
  },
  {
    topik: "Sistem Memori",
    soalan: [
      { soal: "RAM bermaksud?", pilihan: ["Read Access Memory", "Random Access Memory", "Rapid Array Memory", "Read Array Module"], jawapan: 1 },
      { soal: "Memori manakah yang paling laju?", pilihan: ["HDD", "RAM", "Cache", "ROM"], jawapan: 2 },
      { soal: "ROM adalah singkatan untuk?", pilihan: ["Random Output Memory", "Read Only Memory", "Rapid Output Module", "Read Open Memory"], jawapan: 1 }
    ]
  }
];

// ===== DATA GLOSSARY =====
const glossaryData = [
  { istilah: "ALU", definisi: "Arithmetic Logic Unit — bahagian CPU yang menjalankan operasi aritmetik dan logik." },
  { istilah: "Cache", definisi: "Memori berkelajuan tinggi yang terletak berdekatan CPU untuk menyimpan data yang kerap digunakan." },
  { istilah: "CPU", definisi: "Central Processing Unit — otak komputer yang memproses semua arahan." },
  { istilah: "CU", definisi: "Control Unit — bahagian CPU yang mengawal dan menyelaraskan aliran arahan." },
  { istilah: "HDD", definisi: "Hard Disk Drive — storan sekunder menggunakan cakera magnetik untuk simpanan jangka panjang." },
  { istilah: "ISA", definisi: "Instruction Set Architecture — set arahan yang difahami oleh sesuatu CPU." },
  { istilah: "RAM", definisi: "Random Access Memory — memori utama yang menyimpan data sementara semasa komputer beroperasi." },
  { istilah: "RISC", definisi: "Reduced Instruction Set Computer — seni bina CPU dengan set arahan yang ringkas dan seragam." },
  { istilah: "CISC", definisi: "Complex Instruction Set Computer — seni bina CPU dengan set arahan yang kompleks dan pelbagai." },
  { istilah: "ROM", definisi: "Read Only Memory — memori kekal yang tidak boleh diubah, biasanya menyimpan firmware." },
  { istilah: "SSD", definisi: "Solid State Drive — storan sekunder menggunakan cip flash, lebih laju daripada HDD." },
  { istilah: "Register", definisi: "Storan kecil berkelajuan sangat tinggi di dalam CPU untuk menyimpan data semasa pemprosesan." },
  { istilah: "Bus", definisi: "Laluan komunikasi yang menghubungkan komponen dalam sistem komputer." },
  { istilah: "Pipeline", definisi: "Teknik memproses pelbagai arahan secara selari untuk meningkatkan prestasi CPU." },
  { istilah: "Bit", definisi: "Unit maklumat terkecil dalam komputer, bernilai 0 atau 1." },
  { istilah: "Byte", definisi: "Kumpulan 8 bit, unit asas penyimpanan data dalam komputer." }
];

// ===== DATA PENGUMUMAN =====
const pengumumanData = [
  { jenis: "tugasan", tajuk: "Tugasan 1: Lukis Rajah CPU", tarikh: "2024-12-10", penerangan: "Lukis dan labelkan semua komponen utama CPU. Hantar dalam format PDF.", status: "aktif" },
  { jenis: "ujian", tajuk: "Ujian Pertengahan Semester", tarikh: "2024-12-15", penerangan: "Merangkumi Topik 1 hingga Topik 4. Bawa kad pelajar.", status: "aktif" },
  { jenis: "maklumat", tajuk: "Kelas Ganti — 18 Disember", tarikh: "2024-12-18", penerangan: "Kelas akan diadakan pada pukul 2:00 petang di Makmal Komputer 2.", status: "aktif" },
  { jenis: "tugasan", tajuk: "Tugasan 2: Jadual Perbandingan Memori", tarikh: "2024-12-22", penerangan: "Buat jadual perbandingan antara RAM, ROM, Cache, dan HDD.", status: "akan-datang" },
  { jenis: "maklumat", tajuk: "Peperiksaan Akhir Semester", tarikh: "2025-01-15", penerangan: "Merangkumi semua topik. Jadual penuh akan diumumkan minggu depan.", status: "akan-datang" }
];

// ===== SIMPAN / MUATKAN PROGRESS =====
function loadProgress() {
  const saved = localStorage.getItem("ca-progress");
  if (saved) {
    const savedTopics = JSON.parse(saved);
    savedTopics.forEach(function (s) {
      const topic = defaultTopics.find(function (t) { return t.id === s.id; });
      if (topic) topic.status = s.status;
    });
  }
}

function saveProgress() {
  localStorage.setItem("ca-progress", JSON.stringify(defaultTopics));
}

// ===== SIMPAN / MUATKAN SKOR QUIZ =====
function loadQuizScores() {
  return JSON.parse(localStorage.getItem("ca-quiz-scores") || "{}");
}

function saveQuizScore(topikIndex, skor, jumlah) {
  const scores = loadQuizScores();
  scores[topikIndex] = { skor: skor, jumlah: jumlah, tarikh: new Date().toLocaleDateString("ms-MY") };
  localStorage.setItem("ca-quiz-scores", JSON.stringify(scores));
}

// ===== TAB NAVIGATION =====
function initTabs() {
  document.querySelectorAll(".pill-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".pill-item").forEach(function (b) { b.classList.remove("active"); });
      document.querySelectorAll(".tab-content").forEach(function (c) { c.classList.remove("active"); });
      btn.classList.add("active");
      var tabEl = document.getElementById(btn.dataset.tab);
      tabEl.classList.add("active");
      tabEl.classList.remove("fade-in");
      void tabEl.offsetWidth; // reflow untuk trigger animation semula
      tabEl.classList.add("fade-in");
      tabEl.addEventListener("animationend", function () {
        tabEl.classList.remove("fade-in");
      }, { once: true });
    });
  });
}

// ===== TUKAR STATUS TOPIK =====
function advanceStatus(id) {
  const topic = defaultTopics.find(function (t) { return t.id === id; });
  if (!topic) return;
  if (topic.status === "locked") {
    topic.status = "in-progress";
    showToast(topic.title + " — Dalam Progres", "info");
  } else if (topic.status === "in-progress") {
    topic.status = "done";
    showToast(topic.title + " — Selesai! ✓", "success");
  }
  saveProgress();
  renderTopics();
  updateProgressBar();
}

// ===== NOTA PERIBADI =====
function loadNota(topikId) {
  var notaData = JSON.parse(localStorage.getItem("ca-nota") || "{}");
  return notaData[topikId] || "";
}

function saveNota(topikId, text) {
  var notaData = JSON.parse(localStorage.getItem("ca-nota") || "{}");
  notaData[topikId] = text;
  localStorage.setItem("ca-nota", JSON.stringify(notaData));
}

// ===== RENDER TOPIK =====
function renderTopics() {
  const list = document.getElementById("topics-list");
  list.innerHTML = "";
  defaultTopics.forEach(function (topic) {
    const icon = topic.status === "done" ? "✅" : topic.status === "in-progress" ? "🔄" : "🔒";
    const label = topic.status === "done" ? "Selesai" : topic.status === "in-progress" ? "Dalam Progres" : "Belum Buka";
    var notaAda = loadNota(topic.id) ? " 📝" : "";

    const card = document.createElement("div");
    card.className = "topic-card " + topic.status;

    // Main card content
    var mainDiv = document.createElement("div");
    mainDiv.style.cssText = "display:flex;align-items:center;gap:16px;width:100%;";
    mainDiv.innerHTML =
      '<div class="topic-number">' + topic.id + "</div>" +
      '<div class="topic-info">' +
        '<div class="topic-title">' + topic.title + "</div>" +
        '<div class="topic-desc">' + topic.description + "</div>" +
        '<span class="status-badge ' + topic.status + '">' + label + "</span>" +
      "</div>" +
      '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0;">' +
        '<div class="topic-status-icon">' + icon + "</div>" +
        '<button class="nota-toggle" data-id="' + topic.id + '">📝 Nota' + notaAda + "</button>" +
      "</div>";

    // Nota panel
    var notaPanel = document.createElement("div");
    notaPanel.className = "nota-panel";
    notaPanel.id = "nota-panel-" + topic.id;
    notaPanel.innerHTML =
      '<div class="nota-label">📝 Nota Peribadi</div>' +
      '<textarea class="nota-textarea" id="nota-' + topic.id + '" placeholder="Tulis nota anda di sini...">' +
        loadNota(topic.id) +
      "</textarea>" +
      '<div class="nota-saved" id="nota-saved-' + topic.id + '"></div>';

    card.appendChild(mainDiv);
    card.appendChild(notaPanel);

    // Status advance — only on mainDiv click (not nota button/textarea)
    if (topic.status !== "done") {
      mainDiv.style.cursor = "pointer";
      mainDiv.addEventListener("click", function (e) {
        if (e.target.classList.contains("nota-toggle") || e.target.closest(".nota-toggle")) return;
        advanceStatus(topic.id);
      });
    }

    // Nota toggle button
    mainDiv.querySelector(".nota-toggle").addEventListener("click", function (e) {
      e.stopPropagation();
      notaPanel.classList.toggle("open");
    });

    // Auto-save nota on input
    notaPanel.querySelector(".nota-textarea").addEventListener("input", function () {
      saveNota(topic.id, this.value);
      var savedEl = document.getElementById("nota-saved-" + topic.id);
      savedEl.textContent = "Disimpan ✓";
      savedEl.style.opacity = "1";
      clearTimeout(this._saveTimer);
      this._saveTimer = setTimeout(function () {
        savedEl.style.opacity = "0";
      }, 1800);
    });

    list.appendChild(card);
  });
}

// ===== RENDER PROGRESS CHART =====
function renderProgressChart(done, inprogress, locked) {
  var ctx = document.getElementById("progress-chart").getContext("2d");
  if (progressChartInstance) {
    progressChartInstance.data.datasets[0].data = [done, inprogress, locked];
    progressChartInstance.update();
    return;
  }
  progressChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Selesai", "Dalam Progres", "Belum Buka"],
      datasets: [{
        data: [done, inprogress, locked],
        backgroundColor: ["#10b981", "#f59e0b", "#e5e7eb"],
        borderWidth: 2,
        borderColor: "#ffffff"
      }]
    },
    options: {
      cutout: "65%",
      plugins: {
        legend: { position: "bottom", labels: { font: { size: 12 }, padding: 16 } }
      },
      responsive: true,
      maintainAspectRatio: true
    }
  });
}

// ===== KEMASKINI PROGRESS BAR + STATS =====
function updateProgressBar() {
  const total = defaultTopics.length;
  const done = defaultTopics.filter(function (t) { return t.status === "done"; }).length;
  const inprogress = defaultTopics.filter(function (t) { return t.status === "in-progress"; }).length;
  const locked = defaultTopics.filter(function (t) { return t.status === "locked"; }).length;
  const percent = Math.round((done / total) * 100);

  document.getElementById("progress-text").textContent = done + " / " + total + " Topik Selesai";
  document.getElementById("progress-percent").textContent = percent + "%";
  var bar = document.getElementById("progress-bar");
  bar.style.width = percent + "%";
  bar.style.backgroundColor = percent <= 33 ? "#ef4444" : percent <= 66 ? "#f59e0b" : "#10b981";
  document.getElementById("stat-done").textContent = done;
  document.getElementById("stat-inprogress").textContent = inprogress;
  document.getElementById("stat-locked").textContent = locked;

  // Purata skor quiz
  const scores = loadQuizScores();
  const keys = Object.keys(scores);
  if (keys.length > 0) {
    const avg = keys.reduce(function (sum, k) {
      return sum + Math.round((scores[k].skor / scores[k].jumlah) * 100);
    }, 0) / keys.length;
    document.getElementById("stat-quiz-avg").textContent = Math.round(avg) + "%";
  } else {
    document.getElementById("stat-quiz-avg").textContent = "-";
  }

  renderProgressChart(done, inprogress, locked);
}

// ===== RENDER QUIZ =====
function renderQuiz() {
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";
  const scores = loadQuizScores();

  quizData.forEach(function (q, qi) {
    const scoreInfo = scores[qi];
    const isAnswered = !!scoreInfo;
    const pct = isAnswered ? Math.round((scoreInfo.skor / scoreInfo.jumlah) * 100) : 0;

    const scoreLabel = isAnswered
      ? '<span class="quiz-score-badge">' + scoreInfo.skor + "/" + scoreInfo.jumlah + " (" + pct + "%)</span>"
      : '<span class="quiz-score-badge pending">Belum Cuba</span>';

    const soalanHTML = q.soalan.map(function (s, si) {
      const pilihanHTML = s.pilihan.map(function (p, pi) {
        var checked = "";
        var labelClass = "pilihan-label";
        if (isAnswered) {
          if (pi === s.jawapan) labelClass += " pilihan-betul";
        }
        return '<label class="' + labelClass + '"><input type="radio" name="q' + qi + "_" + si + '" value="' + pi + '"' + (isAnswered ? " disabled" : "") + checked + ' /> ' + p + "</label>";
      }).join("");
      var mbText = "";
      var mbClass = "soalan-maklumbalas";
      return '<div class="soalan-block" id="soalan-' + qi + "-" + si + '">' +
        '<p class="soalan-text">' + (si + 1) + ". " + s.soal + "</p>" +
        '<div class="pilihan-group">' + pilihanHTML + "</div>" +
        '<p class="' + mbClass + '" id="mb-' + qi + "-" + si + '">' + mbText + "</p>" +
        "</div>";
    }).join("");

    var resultHTML = isAnswered
      ? '<div class="quiz-result ' + (pct >= 60 ? "quiz-result-pass" : "quiz-result-fail") + '">' +
          'Anda mendapat <strong>' + scoreInfo.skor + "/" + scoreInfo.jumlah + "</strong> (" + pct + "%)" +
        "</div>"
      : '<div class="quiz-result" id="quiz-result-' + qi + '"></div>';

    var actionBtn = isAnswered
      ? '<button class="btn-reset" onclick="resetQuiz(' + qi + ')">🔄 Cuba Semula</button>'
      : '<button class="btn-submit" onclick="submitQuiz(' + qi + ')">Hantar Jawapan</button>';

    const card = document.createElement("div");
    card.className = "quiz-card" + (isAnswered ? " quiz-answered" : "");
    card.innerHTML =
      '<div class="quiz-header">' +
        '<span class="quiz-topik">📚 ' + q.topik + "</span>" +
        scoreLabel +
      "</div>" +
      '<div class="quiz-body" id="quiz-body-' + qi + '">' + soalanHTML + "</div>" +
      resultHTML +
      actionBtn;
    container.appendChild(card);
  });
}

function submitQuiz(qi) {
  const q = quizData[qi];
  let betul = 0;
  let semua = true;

  q.soalan.forEach(function (s, si) {
    const selected = document.querySelector('input[name="q' + qi + "_" + si + '"]:checked');
    const mb = document.getElementById("mb-" + qi + "-" + si);
    if (!selected) { semua = false; return; }
    const val = parseInt(selected.value);
    if (val === s.jawapan) {
      betul++;
      mb.textContent = "✅ Betul!";
      mb.className = "soalan-maklumbalas betul";
    } else {
      mb.textContent = "❌ Salah. Jawapan betul: " + s.pilihan[s.jawapan];
      mb.className = "soalan-maklumbalas salah";
    }
  });

  if (!semua) {
    showToast("Sila jawab semua soalan terlebih dahulu.", "error");
    return;
  }

  saveQuizScore(qi, betul, q.soalan.length);
  var pctResult = Math.round((betul / q.soalan.length) * 100);
  showToast("Quiz selesai! Markah: " + betul + "/" + q.soalan.length + " (" + pctResult + "%)", pctResult >= 60 ? "success" : "info");
  renderQuiz();
  renderSkor();
  updateProgressBar();
}

function resetQuiz(qi) {
  var scores = loadQuizScores();
  delete scores[qi];
  localStorage.setItem("ca-quiz-scores", JSON.stringify(scores));
  showToast("Quiz telah direset. Cuba semula!", "info");
  renderQuiz();
  renderSkor();
  updateProgressBar();
}

// ===== RENDER SKOR =====
function renderSkor() {
  const container = document.getElementById("skor-container");
  const scores = loadQuizScores();
  container.innerHTML = "";

  if (Object.keys(scores).length === 0) {
    container.innerHTML = '<p class="empty-msg">Belum ada quiz yang dicuba. Pergi ke tab Quiz untuk mula!</p>';
    return;
  }

  // Ringkasan
  const keys = Object.keys(scores);
  const avg = keys.reduce(function (sum, k) {
    return sum + Math.round((scores[k].skor / scores[k].jumlah) * 100);
  }, 0) / keys.length;

  const summary = document.createElement("div");
  summary.className = "skor-summary";
  summary.innerHTML =
    '<div class="skor-summary-item"><span class="skor-big">' + keys.length + '</span><span>Quiz Selesai</span></div>' +
    '<div class="skor-summary-item"><span class="skor-big">' + Math.round(avg) + '%</span><span>Purata Markah</span></div>';
  container.appendChild(summary);

  // Senarai per quiz
  const list = document.createElement("div");
  list.className = "skor-list";
  quizData.forEach(function (q, qi) {
    const s = scores[qi];
    if (!s) return;
    const pct = Math.round((s.skor / s.jumlah) * 100);
    const grade = pct >= 80 ? "A" : pct >= 60 ? "B" : pct >= 40 ? "C" : "D";
    const gradeClass = pct >= 80 ? "grade-a" : pct >= 60 ? "grade-b" : pct >= 40 ? "grade-c" : "grade-d";
    const item = document.createElement("div");
    item.className = "skor-item";
    item.innerHTML =
      '<div class="skor-item-info">' +
        '<div class="skor-item-topik">' + q.topik + "</div>" +
        '<div class="skor-item-tarikh">Dicuba: ' + s.tarikh + "</div>" +
      "</div>" +
      '<div class="skor-item-right">' +
        '<span class="skor-markah">' + s.skor + "/" + s.jumlah + "</span>" +
        '<span class="skor-grade ' + gradeClass + '">' + grade + "</span>" +
      "</div>";
    list.appendChild(item);
  });
  container.appendChild(list);
}

// ===== RENDER GLOSSARY =====
var activeAlpha = "";

function renderGlossary(filter) {
  var searchVal = filter !== undefined ? filter : document.getElementById("glossary-input").value;
  const list = document.getElementById("glossary-list");
  list.innerHTML = "";
  const kata = (searchVal || "").toLowerCase();
  var filtered = glossaryData.filter(function (g) {
    var matchSearch = g.istilah.toLowerCase().includes(kata) || g.definisi.toLowerCase().includes(kata);
    var matchAlpha = activeAlpha === "" || g.istilah.toUpperCase().startsWith(activeAlpha);
    return matchSearch && matchAlpha;
  });

  if (filtered.length === 0) {
    list.innerHTML = '<p class="empty-msg">Tiada istilah dijumpai.</p>';
    return;
  }

  filtered.forEach(function (g) {
    const item = document.createElement("div");
    item.className = "glossary-item";
    item.innerHTML =
      '<span class="glossary-term">' + g.istilah + "</span>" +
      '<span class="glossary-def">' + g.definisi + "</span>";
    list.appendChild(item);
  });
}

function renderAlphaFilter() {
  var container = document.getElementById("glossary-alpha");
  var letters = ["Semua", "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
  container.innerHTML = "";
  var wrap = document.createElement("div");
  wrap.className = "alpha-filter";
  letters.forEach(function (letter) {
    var btn = document.createElement("button");
    btn.className = "alpha-btn" + (letter === "Semua" && activeAlpha === "" ? " active" : letter === activeAlpha ? " active" : "");
    btn.textContent = letter;
    btn.addEventListener("click", function () {
      activeAlpha = letter === "Semua" ? "" : letter;
      renderAlphaFilter();
      renderGlossary();
    });
    wrap.appendChild(btn);
  });
  container.appendChild(wrap);
}

function initGlossarySearch() {
  document.getElementById("glossary-input").addEventListener("input", function () {
    renderGlossary(this.value);
  });
}

// ===== KIRAAN HARI LAGI =====
function hitungHariLagi(tarikhStr) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var target = new Date(tarikhStr);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

// ===== RENDER PENGUMUMAN =====
function renderPengumuman() {
  const container = document.getElementById("pengumuman-list");
  container.innerHTML = "";

  pengumumanData.forEach(function (p) {
    const jenisIcon = p.jenis === "tugasan" ? "📋" : p.jenis === "ujian" ? "✍️" : "📢";
    const jenisLabel = p.jenis === "tugasan" ? "Tugasan" : p.jenis === "ujian" ? "Ujian" : "Maklumat";
    const statusClass = p.status === "aktif" ? "status-aktif" : "status-akan-datang";
    const statusLabel = p.status === "aktif" ? "Aktif" : "Akan Datang";

    var hari = hitungHariLagi(p.tarikh);
    var countdownText, countdownClass;
    if (hari < 0) {
      countdownText = "✅ Sudah lepas";
      countdownClass = "countdown-lepas";
    } else if (hari === 0) {
      countdownText = "⚠️ Hari ini!";
      countdownClass = "countdown-urgent";
    } else if (hari <= 3) {
      countdownText = "⏰ " + hari + " hari lagi";
      countdownClass = "countdown-urgent";
    } else if (hari <= 7) {
      countdownText = "⏰ " + hari + " hari lagi";
      countdownClass = "countdown-soon";
    } else {
      countdownText = "⏰ " + hari + " hari lagi";
      countdownClass = "countdown-ok";
    }

    const card = document.createElement("div");
    card.className = "pengumuman-card";
    card.innerHTML =
      '<div class="pengumuman-header">' +
        '<span class="pengumuman-jenis">' + jenisIcon + " " + jenisLabel + "</span>" +
        '<span class="pengumuman-status ' + statusClass + '">' + statusLabel + "</span>" +
      "</div>" +
      '<div class="pengumuman-tajuk">' + p.tajuk + "</div>" +
      '<div class="pengumuman-penerangan">' + p.penerangan + "</div>" +
      '<div class="pengumuman-tarikh">📅 ' + new Date(p.tarikh).toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric" }) + "</div>" +
      '<div class="pengumuman-countdown ' + countdownClass + '">' + countdownText + "</div>";
    container.appendChild(card);
  });
}

// ===== MOD FLASHCARD =====
function initFlashcard() {
  var deck = [];
  var remaining = [];
  var wrong = [];
  var currentIndex = 0;
  var totalInSession = 0;
  var correctCount = 0;
  var isFlipped = false;

  var overlay    = document.getElementById("flashcard-overlay");
  var modal      = document.querySelector(".fc-modal");
  var resultEl   = document.getElementById("fc-result");
  var card       = document.getElementById("fc-card");
  var termEl     = document.getElementById("fc-term");
  var defEl      = document.getElementById("fc-def");
  var counterEl  = document.getElementById("fc-counter");
  var fillEl     = document.getElementById("fc-progress-fill");
  var flipBtn    = document.getElementById("fc-flip-btn");
  var yesBtn     = document.getElementById("fc-yes");
  var noBtn      = document.getElementById("fc-no");
  var closeBtn   = document.getElementById("fc-close");
  var retryBtn   = document.getElementById("fc-retry");
  var doneBtn    = document.getElementById("fc-done");
  var startBtn   = document.getElementById("btn-flashcard");

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function startSession(cards) {
    deck = shuffle(cards);
    remaining = deck.slice();
    wrong = [];
    currentIndex = 0;
    totalInSession = remaining.length;
    correctCount = 0;
    overlay.style.display = "flex";
    modal.style.display = "block";
    resultEl.style.display = "none";
    showCard();
  }

  function showCard() {
    if (remaining.length === 0) {
      showResult();
      return;
    }
    var item = remaining[currentIndex];
    termEl.textContent = item.istilah;
    defEl.textContent  = item.definisi;
    isFlipped = false;
    card.classList.remove("flipped");
    var shown = totalInSession - remaining.length + 1;
    counterEl.textContent = shown + " / " + totalInSession;
    var pct = ((shown - 1) / totalInSession) * 100;
    fillEl.style.width = pct + "%";
  }

  function showResult() {
    modal.style.display = "none";
    resultEl.style.display = "flex";
    var pct = Math.round((correctCount / totalInSession) * 100);
    document.getElementById("fc-result-score").textContent =
      correctCount + " / " + totalInSession + " Istilah Tahu";
    document.getElementById("fc-result-pct").textContent = pct + "%";
    document.getElementById("fc-result-emoji").textContent =
      pct === 100 ? "🏆" : pct >= 75 ? "🎉" : pct >= 50 ? "😊" : "💪";
    setTimeout(function () {
      document.getElementById("fc-result-bar").style.width = pct + "%";
    }, 100);
    retryBtn.style.display = wrong.length > 0 ? "block" : "none";
  }

  function closeOverlay() {
    overlay.style.display = "none";
  }

  flipBtn.addEventListener("click", function () {
    isFlipped = !isFlipped;
    card.classList.toggle("flipped", isFlipped);
  });

  yesBtn.addEventListener("click", function () {
    if (!isFlipped) return;
    correctCount++;
    remaining.splice(currentIndex, 1);
    if (currentIndex >= remaining.length) currentIndex = 0;
    showCard();
  });

  noBtn.addEventListener("click", function () {
    if (!isFlipped) return;
    var item = remaining[currentIndex];
    wrong.push(item);
    remaining.splice(currentIndex, 1);
    if (currentIndex >= remaining.length) currentIndex = 0;
    showCard();
  });

  closeBtn.addEventListener("click", closeOverlay);
  doneBtn.addEventListener("click", closeOverlay);

  retryBtn.addEventListener("click", function () {
    startSession(wrong);
  });

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeOverlay();
  });

  startBtn.addEventListener("click", function () {
    startSession(glossaryData);
  });
}

// ===== MULAKAN HALAMAN =====
loadProgress();
initTheme();
initTabs();
renderTopics();
updateProgressBar();
renderQuiz();
renderSkor();
renderAlphaFilter();
renderGlossary();
initGlossarySearch();
renderPengumuman();
initFlashcard();

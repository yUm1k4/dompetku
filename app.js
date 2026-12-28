(function () {
  "use strict";

  var WAITLIST_EMBED_URL =
    "https://docs.google.com/forms/d/e/1FAIpQLSdswOdLEbCg8eRb5fjTdy6BD0N8gvjscuO2AmlPdxW08Edj2Q/viewform?embedded=true";

  var FEATURES = [
    {
      img: "assets/screenshots/01_beranda_promo.png",
      altId: "Tampilan Beranda DompetKu",
      altEn: "DompetKu Home Dashboard",
      capKey: "tab0_caption",
    },
    {
      img: "assets/screenshots/02_transaksi_catat_cepat_promo.png",
      altId: "Daftar Transaksi dan Net Harian DompetKu",
      altEn: "DompetKu Transactions and Daily Net",
      capKey: "tab1_caption",
    },
    {
      img: "assets/screenshots/03_wawasan_kesehatan_promo.png",
      altId: "Skor Kesehatan Keuangan dan Tren 6 Siklus DompetKu",
      altEn: "DompetKu Financial Health Score and 6-Cycle Trend",
      capKey: "tab2_caption",
    },
    {
      img: "assets/screenshots/04_anggaran_tagihan_promo.png",
      altId: "Anggaran dan Langganan DompetKu",
      altEn: "DompetKu Budgets and Subscriptions",
      capKey: "tab3_caption",
    },
    {
      img: "assets/screenshots/05_tabungan_aset_promo.png",
      altId: "Portofolio Tabungan dan Aset DompetKu",
      altEn: "DompetKu Savings and Assets Portfolio",
      capKey: "tab4_caption",
    },
    {
      img: "assets/screenshots/06_asisten_ai_promo.png",
      altId: "Scan Struk Offline dan Asisten AI DompetKu",
      altEn: "DompetKu Offline Receipt OCR and AI Assistant",
      capKey: "tab5_caption",
    },
    {
      img: "assets/screenshots/07_widget_pengingat_promo.png",
      altId: "Widget Layar Utama dan Pengingat Lokal DompetKu",
      altEn: "DompetKu Home Screen Widgets and Local Reminders",
      capKey: "tab6_caption",
    },
    {
      img: "assets/screenshots/08_cadangan_privasi_promo.png",
      altId: "Cadangan Google Drive Pribadi dan Export Laporan DompetKu",
      altEn: "DompetKu Personal Google Drive Backup and Exports",
      capKey: "tab7_caption",
    },
  ];

  var I18N = {
    id: {
      page_title: "DompetKu — Catatan Keuangan Offline, Tanpa Iklan & Privat",
      skip_link: "Loncat ke konten utama",
      nav_features: "Fitur",
      nav_waitlist: "Early Access",
      nav_privacy: "Privasi",
      nav_faq: "FAQ",
      header_cta: "Daftar Waitlist",
      hero_eyebrow: "Android • Early Access (v0.12.2)",
      hero_title: "Catatan keuangan pribadi yang cepat, lengkap, dan benar-benar milik Anda.",
      hero_lead:
        "100% gratis, tanpa iklan yang mengganggu saat mencatat, tanpa paywall riwayat atau backup, dan tanpa server pengembang. Dilengkapi Bagikan Struk dari WhatsApp, Widget Layar Utama, dan Cadangan Google Drive pribadi.",
      hero_cta_primary: "Daftar Early Access (20 Detik)",
      hero_cta_secondary: "Grup Telegram (Opsional)",
      hero_note:
        "Tidak wajib gabung grup — cukup isi Gmail Play Store Anda untuk menerima 1× email undangan saat Closed Testing dibuka.",
      spec_no_ads: "0 Iklan",
      spec_offline: "100% Offline-First",
      spec_no_tracker: "0 Pelacak & Heatmap",
      spec_size: "~22 MB Ringan",
      chip_home: "Beranda",
      chip_transactions: "Transaksi",
      chip_insights: "Wawasan",
      chip_ocr: "OCR & AI",
      why_label: "Kenapa DompetKu?",
      why_title: "Dibangun untuk mengatasi keluhan terbesar aplikasi keuangan",
      why_subtitle:
        "Tanpa iklan video yang memotong alur catat belanja, tanpa menyandera riwayat transaksi Anda sendiri.",
      pillar1_title: "0 Iklan Selamanya",
      pillar1_desc:
        "Catat kopi, makan siang, atau transfer dalam hitungan detik tanpa pop-up atau iklan video 15 detik yang mengganggu.",
      pillar2_title: "0 Paywall Data & Backup",
      pillar2_desc:
        "Lihat seluruh riwayat tahunan, export Excel/CSV/PDF, dan cadangkan ke Google Drive pribadi Anda gratis tanpa langganan.",
      pillar3_title: "Privat Tanpa Server Developer",
      pillar3_desc:
        "Semua catatan tersimpan lokal di HP Anda. Kami tidak menanam SDK analitik, pelacak, atau perekam layar pihak ketiga.",
      feat_label: "Eksplorasi Fitur",
      feat_title: "Ringkas dipakai harian, lengkap untuk portofolio",
      feat_subtitle:
        "Pilih fitur di bawah untuk melihat tampilan asli DompetKu (menggunakan Mode Demo aman tanpa data pribadi).",
      tab0_title: "Beranda, Arus Kas & Input Cepat",
      tab0_desc:
        "Pantau Kekayaan Bersih, catat 1 baris atau suara Bahasa Indonesia (0 izin mikrofon), plus tombol sembunyikan saldo.",
      tab0_caption:
        "Tampilan Beranda dengan Kekayaan Bersih, arus kas siklus, dan pencatatan cepat.",
      tab1_title: "Transaksi, Net Harian & Share QRIS",
      tab1_desc:
        "Selisih harian (pemasukan dikurangi pengeluaran) di header tanggal, transfer biaya admin fleksibel, dan terima share bukti QRIS dari WhatsApp.",
      tab1_caption:
        "Daftar transaksi harian lengkap dengan net harian, kalender, dan filter kategori.",
      tab2_title: "Wawasan & Skor Kesehatan Keuangan",
      tab2_desc:
        "Skor kesehatan otomatis, tren 6 siklus terakhir, dan ringkasan kebiasaan belanja langsung dari data lokal Anda.",
      tab2_caption:
        "Skor Kesehatan Keuangan, grafik tren 6 siklus, dan insight personal lokal.",
      tab3_title: "Anggaran, Rollover & Langganan",
      tab3_desc:
        "Batas belanja per kategori, rollover sisa, peringatan 80% dan 100%, serta pelacak tagihan rutin dan cicilan.",
      tab3_caption:
        "Kendalikan anggaran bulanan dengan rollover otomatis dan daftar tagihan rutin.",
      tab4_title: "Portofolio 10 Tipe Tabungan & Aset",
      tab4_desc:
        "Kelola Tabungan, Deposito/SBN, Reksadana, Emas (gram), Valas, hingga Saham/ETF lengkap dengan grafik alokasi dan Nilai vs Modal.",
      tab4_caption:
        "Pantau alokasi aset, untung/rugi belum terealisasi, serta tren Nilai vs Modal.",
      tab5_title: "Scan Struk Offline & 4 AI BYOK",
      tab5_desc:
        "Baca struk belanja dan QRIS secara offline dengan mode Hemat Token, plus opsi Gemini, OpenAI, Claude, atau DeepSeek memakai kunci pribadi.",
      tab5_caption:
        "Pindai struk offline atau hubungkan kunci AI pribadi (Gemini, OpenAI, Claude, DeepSeek).",
      tab6_title: "Widget Layar Utama & Pengingat Lokal",
      tab6_desc:
        "Widget Catat Cepat (4×1) dan Ringkasan Hari Ini (4×2) dengan sensor privasi otomatis, serta pengingat tagihan H-3, H-1, dan Hari-H.",
      tab6_caption:
        "Dua widget layar utama dengan pratinjau langsung dan opsi sensor angka saat terkunci.",
      tab7_title: "Cadangan Drive Pribadi & Export Lengkap",
      tab7_desc:
        "Cadangan lokal dan Google Drive pribadi (terenkripsi opsional), export Excel, CSV, PDF bulanan, serta integrasi Bot Telegram opsional.",
      tab7_caption:
        "Simpan cadangan di Google Drive pribadi, lokal, atau export ke Excel, CSV, dan PDF.",
      latest_tag: "Baru di v0.12.2",
      latest_title: "Makin praktis untuk penggunaan sehari-hari",
      new1_title: "Bagikan dari WhatsApp",
      new1_desc:
        "Kirim foto struk, screenshot QRIS/m-Banking, atau teks chat langsung ke DompetKu untuk diisi otomatis.",
      new2_title: "2 Widget Layar Utama",
      new2_desc:
        "Widget Catat Cepat (4×1) dan Ringkasan Hari Ini (4×2) lengkap dengan sensor privasi otomatis.",
      new3_title: "Pusat Pengingat Lokal",
      new3_desc:
        "Pengingat catat sesuai hari pilihan, tagihan H-3/H-1/Hari-H, dan batas anggaran 100% tanpa Telegram.",
      new4_title: "Cadangan Google Drive",
      new4_desc:
        "Opsional simpan otomatis ke ruang pribadi di Drive Anda sendiri, lengkap dengan kunci kata sandi.",
      wl_label: "Early Access & Closed Testing",
      wl_title: "Ikut coba lebih awal sesuai kenyamanan Anda",
      wl_subtitle:
        "Saat ini kami menunggu verifikasi akun Google Play Console sebelum membuka Closed Testing (14 hari). Anda bebas memilih jalur yang paling nyaman.",
      t1_kicker: "Jalur Utama • Tanpa Wajib Gabung Grup",
      t1_title: "Daftar lewat Email (20 Detik)",
      t1_desc:
        "Cocok bagi Anda yang tidak ingin ramai notifikasi grup. Cukup tinggalkan alamat Gmail Play Store Anda.",
      t1_li1: "Menerima 1× email undangan begitu akses Closed Testing dibuka.",
      t1_li2: "Email hanya dipakai untuk daftar akses Google Play — bebas spam.",
      t1_li3: "Bisa pilih ikut jadi tester 14 hari atau tunggu rilis publik v1.0.",
      t1_btn: "Isi Form Gmail Waitlist",
      t1_embed_btn: "Tampilkan Form di Sini",
      t1_embed_hide: "Sembunyikan Form",
      t2_kicker: "Opsional • Komunitas Kecil",
      t2_title: "Grup Telegram Tester (Private)",
      t2_desc:
        "Khusus bagi yang senang melihat perkembangan fitur baru, berdiskusi singkat, atau membantu memberi masukan cepat.",
      t2_li1: "Grup privat — nomor HP Anda tetap tersembunyi & bebas spam bot.",
      t2_li2: "Info rilis terbaru & ruang usul fitur langsung ke developer.",
      t2_li3: "100% opsional — pastikan tetap mengisi Form Gmail di sebelah.",
      t2_btn: "Gabung Grup Telegram",
      wl_hint:
        'Sudah mencoba versi Beta dan menemukan kendala atau saran? Kirim lewat <a href="https://forms.gle/Y7aFtmwzi9RnNBEr9" target="_blank" rel="noopener noreferrer" style="color: var(--emerald-700); font-weight: 600; text-decoration: underline;">Form Feedback Tester</a>.',
      priv_label: "Janji Privasi",
      priv_title: "Catatan uang Anda bukan barang dagangan kami",
      priv_desc:
        "DompetKu dirancang dengan arsitektur offline-first tanpa backend pengembang, sesuai prinsip UU Pelindungan Data Pribadi (UU No. 27/2022).",
      priv_link: "Baca Kebijakan Privasi Lengkap",
      pp1_t: "Lokal di Perangkat Anda",
      pp1_d: "Database transaksi tersimpan di memori internal HP, bukan server luar.",
      pp2_t: "Drive Pribadi Masing-Masing",
      pp2_d: "Hanya memakai ruang khusus aplikasi di Google Drive milik Anda sendiri (opsional).",
      pp3_t: "PIN, Biometrik & Blokir Screenshot",
      pp3_d: "Kunci PIN & token rahasia tidak pernah ikut masuk file cadangan.",
      pp4_t: "0 SDK Pelacak / Heatmap",
      pp4_d: "Tidak ada analitik pihak ketiga atau perekam layar yang mengintip angka Anda.",
      faq_title: "Pertanyaan yang sering diajukan",
      q1: "Apakah DompetKu benar-benar gratis dan tanpa iklan?",
      a1: "Ya. Seluruh fitur keuangan, riwayat transaksi tanpa batas, export Excel/CSV/PDF, widget, dan backup selalu gratis tanpa iklan. Dukungan biaya pengembangan murni bersifat sukarela (seperti traktir kopi).",
      q2: "Apakah data transaksi saya disimpan di server developer?",
      a2: "Tidak. Kami tidak mengoperasikan server penyimpan data pengguna. Jika Anda mengaktifkan Cadangan Google Drive, file tersimpan langsung di ruang tersembunyi khusus aplikasi pada akun Google Drive pribadi Anda sendiri.",
      q3: "Kenapa perlu mengisi alamat Gmail Play Store di Form Waitlist?",
      a3: "Google Play mewajibkan akun developer baru menjalankan Closed Testing (minimal 12 akun Gmail yang terdaftar selama 14 hari berturut-turut) sebelum aplikasi bisa tampil publik. Email Anda hanya dipakai untuk membuka akses uji coba resmi tersebut dan mengirim 1× undangan rilis.",
      q4: "Apakah saya wajib bergabung ke Grup Telegram?",
      a4: "Tidak wajib sama sekali. Anda cukup mengisi Form Gmail Waitlist saja; kami akan mengirim undangan lewat email saat akses Play Store dibuka. Grup Telegram bersifat 100% opsional bagi yang ingin diskusi fitur lebih cepat.",
      q5: "Kalau ganti HP, apakah data bisa dipindahkan dengan aman?",
      a5: "Bisa. Anda dapat memindahkan seluruh data gratis lewat file cadangan lokal maupun Cadangan Google Drive pribadi (lengkap dengan pratinjau isi sebelum memulihkan dan opsi kunci kata sandi).",
      sup_title: "Suka dengan misi aplikasi tanpa iklan?",
      sup_desc:
        "DompetKu dikembangkan secara independen oleh Yumika Software. Seluruh fitur keuangan akan tetap gratis selamanya — jika merasa terbantu, Anda dapat mendukung pengembangan secara sukarela lewat SociaBuzz TRIBE.",
      sup_btn: "Dukung via SociaBuzz",
      ft_waitlist: "Form Waitlist",
      ft_feedback: "Form Feedback",
      ft_privacy: "Kebijakan Privasi",
      ft_rights: "Dibuat dengan fokus privasi & kecepatan.",
      ft_note: "Offline-first • 0 Iklan • Tanpa server pengembang",
    },
    en: {
      page_title: "DompetKu — Offline-First, Ad-Free & Private Expense Tracker",
      skip_link: "Skip to main content",
      nav_features: "Features",
      nav_waitlist: "Early Access",
      nav_privacy: "Privacy",
      nav_faq: "FAQ",
      header_cta: "Join Waitlist",
      hero_eyebrow: "Android • Early Access (v0.12.2)",
      hero_title: "Personal finance that is fast, complete, and truly yours.",
      hero_lead:
        "100% free with zero ads interrupting your entry, zero paywalls on history or backups, and zero developer servers. Includes WhatsApp Receipt Sharing, Home Screen Widgets, and personal Google Drive backups.",
      hero_cta_primary: "Join Early Access (20 sec)",
      hero_cta_secondary: "Telegram Group (Optional)",
      hero_note:
        "No group required — simply leave your Play Store Gmail to receive one invite email when Closed Testing opens.",
      spec_no_ads: "0 Ads",
      spec_offline: "100% Offline-First",
      spec_no_tracker: "0 Trackers & Heatmaps",
      spec_size: "~22 MB Lightweight",
      chip_home: "Home",
      chip_transactions: "Transactions",
      chip_insights: "Insights",
      chip_ocr: "OCR & AI",
      why_label: "Why DompetKu?",
      why_title: "Built to fix what frustrates users most in finance apps",
      why_subtitle:
        "No unskippable 15-second video ads while logging coffee, and no ransom over your own transaction history.",
      pillar1_title: "Zero Ads, Forever",
      pillar1_desc:
        "Log expenses, income, or transfers in seconds without pop-ups or forced video ads breaking your habit.",
      pillar2_title: "No Data or Backup Paywalls",
      pillar2_desc:
        "Keep full multi-year history, export Excel/CSV/PDF, and back up to your own Google Drive free without subscriptions.",
      pillar3_title: "Private, Zero Developer Servers",
      pillar3_desc:
        "Your ledger stays locally on your phone. We never embed third-party analytics SDKs, trackers, or session recorders.",
      feat_label: "Feature Tour",
      feat_title: "Simple for daily logging, deep enough for wealth tracking",
      feat_subtitle:
        "Select a feature below to preview real DompetKu screens (captured in reversible Demo Mode with zero personal data).",
      tab0_title: "Home, Cashflow & Quick Entry",
      tab0_desc:
        "Track Net Worth, log in one line or via voice (zero microphone permission), and mask amounts in public with one tap.",
      tab0_caption:
        "Home dashboard featuring Net Worth, cycle cashflow, and one-line quick entry.",
      tab1_title: "Transactions, Daily Net & QRIS Share",
      tab1_desc:
        "See daily net cashflow on every date header, choose transfer fee bearer (source or destination), and share QRIS proofs straight from WhatsApp.",
      tab1_caption:
        "Daily transaction list with net headers, calendar toggle, and category filters.",
      tab2_title: "Financial Insights & Health Score",
      tab2_desc:
        "Automated health score, 6-cycle income vs. expense trend, and personal spending summaries computed locally on your phone.",
      tab2_caption:
        "Financial Health Score, 6-cycle trend chart, and local spending insights.",
      tab3_title: "Budgets, Rollover & Subscriptions",
      tab3_desc:
        "Set category budgets with rollover, automatic 80% and 100% warnings, and track recurring bills and installments.",
      tab3_caption:
        "Monthly budget tracking with rollover plus recurring bill and subscription schedules.",
      tab4_title: "10-Type Savings & Asset Portfolio",
      tab4_desc:
        "Track Cash Savings, Deposits/Bonds, Mutual Funds, Gold (grams), Forex, and Stocks/ETFs with allocation and Value vs. Cost charts.",
      tab4_caption:
        "Portfolio allocation charts, unrealized P/L, and Value vs. Cost history.",
      tab5_title: "Offline Receipt OCR & 4 AI BYOK",
      tab5_desc:
        "Scan receipts and QRIS screenshots offline with Token Saver mode, plus optional Gemini, OpenAI, Claude, or DeepSeek using your own key.",
      tab5_caption:
        "Hybrid offline OCR with optional BYOK AI (Gemini, OpenAI, Claude, DeepSeek).",
      tab6_title: "Home Widgets & Local Reminders",
      tab6_desc:
        "Quick Add (4×1) and Today Summary (4×2) widgets with privacy masking, plus local D-3, D-1, and D-day bill reminders.",
      tab6_caption:
        "Two home screen widgets with live preview and optional privacy masking when locked.",
      tab7_title: "Personal Drive Backup & Full Exports",
      tab7_desc:
        "Local backup and optional encrypted personal Google Drive folder, Excel, CSV, monthly PDF reports, plus optional Telegram bot sync.",
      tab7_caption:
        "Back up to your own Google Drive, local storage, or export Excel, CSV, and PDF.",
      latest_tag: "New in v0.12.2",
      latest_title: "Even faster for everyday money habits",
      new1_title: "Share from WhatsApp",
      new1_desc:
        "Share receipt photos, bank/QRIS screenshots, or chat text straight into DompetKu to pre-fill transactions.",
      new2_title: "2 Home Screen Widgets",
      new2_desc:
        "Quick Add (4×1) and Today Summary (4×2) widgets with automatic privacy masking.",
      new3_title: "Local Reminder Center",
      new3_desc:
        "Flexible logging days, D-3/D-1/D-day bill alerts, and budget warnings — 100% locally without Telegram.",
      new4_title: "Google Drive Backup",
      new4_desc:
        "Optional auto-backups inside your own hidden Drive app folder, with optional password encryption.",
      wl_label: "Early Access & Closed Testing",
      wl_title: "Join early on your own terms",
      wl_subtitle:
        "We are waiting for Google Play Console verification before starting Closed Testing (14 days). Pick the option that suits you best.",
      t1_kicker: "Primary • No Group Required",
      t1_title: "Join via Email (20 Seconds)",
      t1_desc:
        "Ideal if you prefer quiet notifications. Simply leave the Gmail address linked to your Google Play Store.",
      t1_li1: "Receive a single invite email as soon as Closed Testing opens.",
      t1_li2: "Used solely for Google Play test access — zero spam.",
      t1_li3: "Choose to help test for 14 days or get notified for v1.0 launch.",
      t1_btn: "Open Gmail Waitlist Form",
      t1_embed_btn: "Show Form Inline",
      t1_embed_hide: "Hide Form",
      t2_kicker: "Optional • Small Community",
      t2_title: "Telegram Tester Group (Private)",
      t2_desc:
        "Optional space for those who enjoy sneak peeks, short chats, and suggesting features directly.",
      t2_li1: "Private group — your phone number stays hidden & bot-spam free.",
      t2_li2: "Early update notes and direct feedback loop with the developer.",
      t2_li3: "100% optional — remember to submit the Gmail form too.",
      t2_btn: "Join Telegram Group",
      wl_hint:
        'Already trying the Beta and spotted a bug or idea? Share it via our <a href="https://forms.gle/Y7aFtmwzi9RnNBEr9" target="_blank" rel="noopener noreferrer" style="color: var(--emerald-700); font-weight: 600; text-decoration: underline;">Tester Feedback Form</a>.',
      priv_label: "Privacy Promise",
      priv_title: "Your financial records are never our product",
      priv_desc:
        "DompetKu is architected offline-first with zero developer backend, aligned with modern privacy standards including Indonesia's UU PDP (No. 27/2022).",
      priv_link: "Read Full Privacy Policy",
      pp1_t: "Local on Your Device",
      pp1_d: "Your database lives in internal device storage, never on external servers.",
      pp2_t: "Your Own Google Drive",
      pp2_d: "Optional backups use only the hidden app-specific space in your own Drive.",
      pp3_t: "PIN, Biometrics & Screen Guard",
      pp3_d: "PINs, bot tokens, and API keys are never written into backup files.",
      pp4_t: "0 Tracker / Heatmap SDKs",
      pp4_d: "No third-party analytics or session recorders watching your numbers.",
      faq_title: "Frequently asked questions",
      q1: "Is DompetKu really free with no ads?",
      a1: "Yes. Every finance feature, unlimited history, Excel/CSV/PDF exports, widgets, and backups stay free forever without ads. Supporting development is strictly voluntary (like buying a coffee).",
      q2: "Do you store my transactions on a developer server?",
      a2: "No. We do not operate a backend database. When you enable Google Drive Backup, files are written straight to the hidden app folder inside your own Google Drive account.",
      q3: "Why do you ask for my Play Store Gmail on the waitlist?",
      a3: "Google Play requires new personal developer accounts to run a 14-day Closed Test with at least 12 opted-in Gmail accounts before going public. Your email is only used to unlock that official test invite and notify you once.",
      q4: "Do I have to join the Telegram group?",
      a4: "Not at all. Submitting the Gmail Waitlist Form is enough — we will email you when the Play Store invite opens. The Telegram group is completely optional.",
      q5: "Can I move my data safely when switching phones?",
      a5: "Yes. Transfer everything free using local backup files or optional personal Google Drive backups, complete with a dry-run preview before restoring and optional password encryption.",
      sup_title: "Like the zero-ad mission?",
      sup_desc:
        "DompetKu is independently built by Yumika Software. All finance features remain free forever — if the app helps you, voluntary support is available via SociaBuzz TRIBE.",
      sup_btn: "Support via SociaBuzz",
      ft_waitlist: "Waitlist Form",
      ft_feedback: "Feedback Form",
      ft_privacy: "Privacy Policy",
      ft_rights: "Built for privacy & speed.",
      ft_note: "Offline-first • 0 Ads • Zero developer servers",
    },
  };

  var currentLang = "id";
  try {
    var saved = localStorage.getItem("dompetku_lang");
    if (saved === "en" || saved === "id") currentLang = saved;
  } catch (_) {}

  var activeFeatureIdx = 0;

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    document.documentElement.lang = currentLang;
    var dict = I18N[currentLang];
    document.title = dict.page_title;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        if (key === "wl_hint") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    }

    var toggleLabel = document.getElementById("lang-toggle-label");
    if (toggleLabel) toggleLabel.textContent = currentLang === "id" ? "EN" : "ID";

    var embedBtn = document.getElementById("embed-toggle-btn");
    var embedBox = document.getElementById("form-embed-container");
    if (embedBtn && embedBox) {
      embedBtn.textContent = embedBox.hidden ? dict.t1_embed_btn : dict.t1_embed_hide;
    }

    updateShowcase(activeFeatureIdx);

    try {
      localStorage.setItem("dompetku_lang", currentLang);
    } catch (_) {}
  }

  function updateShowcase(index) {
    var item = FEATURES[index];
    if (!item) return;
    activeFeatureIdx = index;

    var img = document.getElementById("showcase-img");
    var caption = document.getElementById("showcase-caption");
    var tabs = document.querySelectorAll(".feature-tab");

    for (var i = 0; i < tabs.length; i++) {
      var isActive = i === index;
      tabs[i].classList.toggle("active", isActive);
      tabs[i].setAttribute("aria-selected", isActive ? "true" : "false");
    }

    if (img) {
      if (img.getAttribute("src") !== item.img) {
        img.style.opacity = "0.35";
        setTimeout(function () {
          img.setAttribute("src", item.img);
          img.setAttribute("alt", currentLang === "en" ? item.altEn : item.altId);
          img.style.opacity = "1";
        }, 90);
      } else {
        img.setAttribute("alt", currentLang === "en" ? item.altEn : item.altId);
      }
    }
    if (caption) {
      caption.textContent = I18N[currentLang][item.capKey] || "";
    }
  }

  function init() {
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLanguage(currentLang === "id" ? "en" : "id");
      });
    }

    // Hero quick preview switcher
    var heroImg = document.getElementById("hero-preview-img");
    var heroChips = document.querySelectorAll(".preview-chip");
    for (var h = 0; h < heroChips.length; h++) {
      heroChips[h].addEventListener("click", function () {
        var targetSrc = this.getAttribute("data-hero-img");
        for (var j = 0; j < heroChips.length; j++) {
          heroChips[j].classList.remove("active");
        }
        this.classList.add("active");
        if (heroImg && targetSrc) {
          heroImg.style.opacity = "0.35";
          setTimeout(function () {
            heroImg.setAttribute("src", targetSrc);
            heroImg.style.opacity = "1";
          }, 90);
        }
      });
    }

    // Feature showcase tabs
    var tabs = document.querySelectorAll(".feature-tab");
    for (var t = 0; t < tabs.length; t++) {
      tabs[t].addEventListener("click", function () {
        var idx = parseInt(this.getAttribute("data-index"), 10);
        if (!isNaN(idx)) updateShowcase(idx);
      });
    }

    // On-demand inline waitlist form embed
    var embedBtn = document.getElementById("embed-toggle-btn");
    var embedBox = document.getElementById("form-embed-container");
    var iframe = document.getElementById("waitlist-iframe");
    if (embedBtn && embedBox && iframe) {
      embedBtn.addEventListener("click", function () {
        var willShow = embedBox.hidden;
        if (willShow && !iframe.getAttribute("src")) {
          iframe.setAttribute("src", WAITLIST_EMBED_URL);
        }
        embedBox.hidden = !willShow;
        embedBtn.setAttribute("aria-expanded", willShow ? "true" : "false");
        embedBtn.textContent = willShow
          ? I18N[currentLang].t1_embed_hide
          : I18N[currentLang].t1_embed_btn;
        if (willShow) {
          embedBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }

    // FAQ accordion
    var faqItems = document.querySelectorAll(".faq-item");
    for (var f = 0; f < faqItems.length; f++) {
      (function (item) {
        var trigger = item.querySelector(".faq-trigger");
        var panel = item.querySelector(".faq-panel");
        if (!trigger || !panel) return;
        trigger.addEventListener("click", function () {
          var isOpen = item.classList.contains("open");
          // Close others for cleaner reading
          for (var k = 0; k < faqItems.length; k++) {
            faqItems[k].classList.remove("open");
            var otherBtn = faqItems[k].querySelector(".faq-trigger");
            var otherPanel = faqItems[k].querySelector(".faq-panel");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            if (otherPanel) otherPanel.style.maxHeight = null;
          }
          if (!isOpen) {
            item.classList.add("open");
            trigger.setAttribute("aria-expanded", "true");
            panel.style.maxHeight = panel.scrollHeight + "px";
          }
        });
      })(faqItems[f]);
    }

    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

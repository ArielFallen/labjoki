// ====== NAVBAR MOBILE TOGGLE ======
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Tutup menu ketika salah satu link diklik (di HP)
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });
}

// ====== NAVBAR SHADOW ON SCROLL ======
window.addEventListener("scroll", () => {
  if (!navbar) return;
  if (window.scrollY > 10) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ====== SMOOTH SCROLL FUNCTION ======
function smoothScrollTo(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const offset = 70; // tinggi approx navbar + banner
  const targetPosition =
    target.getBoundingClientRect().top + window.pageYOffset - offset;

  window.scrollTo({
    top: targetPosition,
    behavior: "smooth",
  });
}

// Anchor dengan href="#..."
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href && href.length > 1) {
      e.preventDefault();
      smoothScrollTo(href);
    }
  });
});

// Tombol dengan data-scroll (Pesan Sekarang, Konsultasi)
document.querySelectorAll(".btn-main[data-scroll]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-scroll");
    if (target) smoothScrollTo(target);
  });
});

// ====== SCROLL REVEAL ANIMATION ======
const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((el) => revealObserver.observe(el));

// ====== PRELOADER ======
const preloader = document.getElementById("preloader");
window.addEventListener("load", () => {
  if (preloader) {
    preloader.classList.add("fade-out");
    setTimeout(() => {
      if (preloader && preloader.parentNode) {
        preloader.parentNode.removeChild(preloader);
      }
    }, 600);
  }
});

// ====== DARK MODE TOGGLE ======
const themeToggle = document.querySelector(".theme-toggle");
const bodyEl = document.body;

function applyTheme(theme) {
  if (theme === "dark") {
    bodyEl.classList.add("dark");
  } else {
    bodyEl.classList.remove("dark");
  }
}

function updateThemeToggleIcon() {
  if (!themeToggle) return;
  if (bodyEl.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
}

// Tentukan tema awal (localStorage > prefers-color-scheme > default light)
(function initTheme() {
  try {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark" || storedTheme === "light") {
      applyTheme(storedTheme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  } catch {
    applyTheme("light");
  }
  updateThemeToggleIcon();
})();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const newTheme = bodyEl.classList.contains("dark") ? "light" : "dark";
    applyTheme(newTheme);
    updateThemeToggleIcon();
    try {
      localStorage.setItem("theme", newTheme);
    } catch {
      // abaikan jika storage tidak tersedia
    }
  });
}

// ====== HERO PARALLAX (MOUSE MOVE) ======
const heroVisual = document.querySelector(".hero-visual");

if (heroVisual) {
  heroVisual.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 900) return; // disable di layar kecil
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const card = heroVisual.querySelector(".hero-card");
    const floating = heroVisual.querySelector(".hero-floating");
    const orbit = heroVisual.querySelector(".hero-orbit");

    const moveX = x * 14;
    const moveY = y * 14;

    if (card) {
      card.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }
    if (floating) {
      floating.style.transform = `translate(${moveX * 0.6}px, ${moveY * 0.6}px)`;
    }
    if (orbit) {
      orbit.style.transform = `translate(${moveX * 0.3}px, ${moveY * 0.3}px)`;
    }
  });

  heroVisual.addEventListener("mouseleave", () => {
    const card = heroVisual.querySelector(".hero-card");
    const floating = heroVisual.querySelector(".hero-floating");
    const orbit = heroVisual.querySelector(".hero-orbit");
    if (card) card.style.transform = "";
    if (floating) floating.style.transform = "";
    if (orbit) orbit.style.transform = "";
  });
}

// ====== NAVBAR ACTIVE LINK BERDASARKAN SECTION ======
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

if (sections.length && navAnchors.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach((link) => {
            const href = link.getAttribute("href");
            if (href === `#${id}`) {
              link.classList.add("active");
            } else {
              link.classList.remove("active");
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
}

// ====== TESTIMONI AUTO SLIDER ======
const testiCards = document.querySelectorAll(".testi-card");
if (testiCards.length > 0) {
  let testiIndex = 0;

  // Set default active
  testiCards.forEach((card, idx) => {
    if (idx === 0) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });

  setInterval(() => {
    if (!testiCards.length) return;
    testiCards[testiIndex].classList.remove("active");
    testiIndex = (testiIndex + 1) % testiCards.length;
    testiCards[testiIndex].classList.add("active");
  }, 5000);
}

// ====== FAQ ACCORDION ======
const faqItems = document.querySelectorAll(".faq-item");

if (faqItems.length) {
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Tutup semua
      faqItems.forEach((i) => i.classList.remove("open"));

      // Jika sebelumnya tertutup, buka item yang diklik
      if (!isOpen) {
        item.classList.add("open");
      }
    });
  });
}

// ====== TRANSLATIONS (ID / EN) ======
const translations = {
  id: {
    banner_text:
      "Info: Slot joki skripsi & tugas besar bulan ini terbatas. Segera booking jadwalmu sekarang!",
    qo_title: "Quick Order – Langsung Chat Admin",
    qo_desc:
      "Isi form singkat di bawah, lalu klik tombol. Kami akan menyiapkan pesan otomatis ke WhatsApp admin.",
    qo_label_name: "Nama kamu",
    qo_label_service: "Jenis layanan",
    qo_label_level: "Tingkat / jenjang",
    qo_label_deadline: "Deadline",
    qo_label_detail: "Detail singkat (opsional)",
    qo_detail_placeholder:
      "Tuliskan mata kuliah, jumlah halaman/slide, atau instruksi khusus.",
    qo_btn: "Buat Pesan WhatsApp",
    cta_title: "Butuh bantuan tugas atau desain hari ini?",
    cta_desc:
      "Kirim brief kamu sekarang, dan biarkan tim LabJoki bantu selesaikan dengan rapi, cepat, dan profesional.",
    // Template pesan WA
    qo_msg_header: "Halo Admin LabJoki, saya",
    qo_msg_service: "Ingin joki:",
    qo_msg_level: "Tingkat:",
    qo_msg_deadline: "Deadline:",
    qo_msg_detail: "Detail:",
    qo_msg_footer: "Dikirim dari Quick Order LabJoki."
  },
  en: {
    banner_text:
      "Info: Slots for thesis and big projects this month are limited. Book your schedule now!",
    qo_title: "Quick Order – Chat Admin Instantly",
    qo_desc:
      "Fill in the short form below, then click the button. We will prepare an automatic WhatsApp message for the admin.",
    qo_label_name: "Your name",
    qo_label_service: "Service type",
    qo_label_level: "Level / degree",
    qo_label_deadline: "Deadline",
    qo_label_detail: "Short details (optional)",
    qo_detail_placeholder:
      "Write the course, number of pages/slides, or any special instructions.",
    qo_btn: "Create WhatsApp Message",
    cta_title: "Need help with tasks or design today?",
    cta_desc:
      "Send us your brief now and let the LabJoki team handle it neatly, quickly, and professionally.",
    qo_msg_header: "Hello LabJoki Admin, my name is",
    qo_msg_service: "I would like to order:",
    qo_msg_level: "Level:",
    qo_msg_deadline: "Deadline:",
    qo_msg_detail: "Details:",
    qo_msg_footer: "Sent from LabJoki Quick Order."
  }
};

let currentLang = "id";
const langToggle = document.querySelector(".lang-toggle");

function applyTranslations() {
  // Text content
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const text = translations[currentLang]?.[key];
    if (text) {
      el.textContent = text;
    }
  });

  // Placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const text = translations[currentLang]?.[key];
    if (text) {
      el.placeholder = text;
    }
  });

  // Update lang toggle label
  if (langToggle) {
    langToggle.textContent = currentLang === "id" ? "ID" : "EN";
  }
}

function initLanguage() {
  try {
    const storedLang = localStorage.getItem("labjoki_lang");
    if (storedLang === "id" || storedLang === "en") {
      currentLang = storedLang;
    }
  } catch {
    // abaikan jika localStorage tidak tersedia
  }
  applyTranslations();
}

initLanguage();

if (langToggle) {
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "id" ? "en" : "id";
    applyTranslations();
    try {
      localStorage.setItem("labjoki_lang", currentLang);
    } catch {
      // abaikan
    }
  });
}

// ====== TOP BANNER DISMISS ======
const topBanner = document.getElementById("top-banner");
const topBannerClose = document.querySelector(".top-banner-close");

if (topBanner && topBannerClose) {
  try {
    const dismissed = localStorage.getItem("labjoki_banner_dismissed") === "1";
    if (dismissed) {
      topBanner.style.display = "none";
    }
  } catch {
    // abaikan
  }

  topBannerClose.addEventListener("click", () => {
    topBanner.style.display = "none";
    try {
      localStorage.setItem("labjoki_banner_dismissed", "1");
    } catch {
      // abaikan
    }
  });
}

// ====== QUICK ORDER – WA PREFILL ======
const quickOrderForm = document.getElementById("quick-order-form");

if (quickOrderForm) {
  quickOrderForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("qo-name")?.value.trim();
    const service = document.getElementById("qo-service")?.value;
    const level = document.getElementById("qo-level")?.value;
    const deadline = document.getElementById("qo-deadline")?.value;
    const detail = document.getElementById("qo-detail")?.value.trim();

    if (!name || !service || !level || !deadline) {
      alert(
        currentLang === "id"
          ? "Mohon lengkapi semua field wajib."
          : "Please fill in all required fields."
      );
      return;
    }

    const t = translations[currentLang];

    let msg = `${t.qo_msg_header} ${name}\n\n`;
    msg += `${t.qo_msg_service} ${service}\n`;
    msg += `${t.qo_msg_level} ${level}\n`;
    msg += `${t.qo_msg_deadline} ${deadline}\n`;
    if (detail) {
      msg += `${t.qo_msg_detail} ${detail}\n`;
    }
    msg += `\n${t.qo_msg_footer}`;

    const waNumber = "6281234567890"; // ganti kalau perlu
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;

    window.open(waUrl, "_blank");
  });
}

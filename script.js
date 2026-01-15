// Animation on Scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.1 }
);
// entries = semua elemen yang ada diamati
// entry.isIntersecting === true
// elemen terlihat di layar
// { threshold: 0.1 }
// animasi mulai saat 10% elemen terlihat

document.querySelectorAll(".card").forEach((card) => observer.observe(card));

// Typing Effect
const dynamicEl = document.getElementById("dynamic-text");
const phrases = ["desain futuristik.", "animasi halus.", "performa optimal."];
let pIdx = 0, // index kata
  charIdx = 0, // index huruf
  isDeleting = false; // mode hapus/ketik

function type() {
  // Menampilkan teks perhuruf
  const current = phrases[pIdx];
  dynamicEl.textContent = current.substring(0, charIdx);

  if (!isDeleting && charIdx < current.length) {
    charIdx++;
    setTimeout(type, 100);
    // Mode mengetik kode mulai if, tambah 1 huruf dan dikasi delay 100ms agar ketikannya smooth
  } else if (isDeleting && charIdx > 0) {
    charIdx--;
    setTimeout(type, 50);
    // Mode menghapus kode mulai else if
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) pIdx = (pIdx + 1) % phrases.length;
    setTimeout(type, isDeleting ? 1200 : 500);
  }
  // Pergantian mode kode mulai dari else
}
type();

// Mobile Navigation
const burger = document.getElementById("hamburger");
const nav = document.getElementById("navLinks");

[burger, nav].forEach((el) =>
  el.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.classList.toggle("active");
  })
);

// Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;

    document.querySelectorAll(".faq-item").forEach((otherItem) => {
      if (otherItem !== item) otherItem.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});

// Form Handling
const form = document.getElementById("contactForm");
form.onsubmit = (e) => {
  e.preventDefault();
  const data = { name: form.name.value, email: form.email.value, message: form.message.value };
  console.log("Form Submitted:", data);
  alert("Pesan terkirim! 🚀");
  e.target.reset();
};

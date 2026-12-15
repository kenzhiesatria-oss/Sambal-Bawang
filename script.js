/* =====================================================
   SAMBEL BAWANG V5 — INTERACTIVE FEATURES
===================================================== */

"use strict";

// Helper: ambil elemen berdasarkan ID
const $ = (id) => document.getElementById(id);

// 1. NAVIGASI RESPONSIF
const menuToggle = $("menuToggle");
const mainNav = $("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// 2. IDENTITAS KELOMPOK: BUKA/TUTUP 7 ANGGOTA
const openTeamButton = $("openTeam");
const teamGrid = $("teamGrid");
const teamHint = $("teamHint");

openTeamButton.addEventListener("click", () => {
  const isOpen = teamGrid.classList.toggle("is-open");

  openTeamButton.innerHTML = isOpen
    ? 'Tutup Daftar Anggota <span>−</span>'
    : 'Lihat 7 Anggota <span>＋</span>';

  teamHint.textContent = isOpen
    ? "Inilah tujuh anggota kelompok Sambel Bawang."
    : 'Tekan tombol “Lihat 7 Anggota” untuk membuka daftar anggota.';

  if (isOpen) {
    setTimeout(() => teamGrid.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    }), 120);
  }
});

// 3. ANIMASI SAAT SECTION MUNCUL
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// 4. TOMBOL KEMBALI KE ATAS
const backToTop = $("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 5. TOAST / NOTIFIKASI KECIL
let toastTimer;

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// 6. JURNAL PENGAMATAN
// Data disimpan lokal pada browser perangkat menggunakan localStorage.
const STORAGE_KEY = "sambelBawangV5Observations";

function getObservations() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    console.warn("Data pengamatan tidak dapat dibaca:", error);
    return [];
  }
}

function saveObservations(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderObservations() {
  const container = $("observationResults");
  const observations = getObservations();

  if (observations.length === 0) {
    container.innerHTML =
      '<div class="empty-state">Belum ada catatan pengamatan. Tambahkan catatan pertama kelompok kalian!</div>';
    return;
  }

  container.innerHTML = observations.map((item) => `
    <article class="observation-entry">
      <div>
        <b>${escapeHTML(item.date)} · ${escapeHTML(item.condition)}</b>
        <p>Tinggi: ${escapeHTML(item.height)} cm</p>
        <p>${escapeHTML(item.notes || "Tidak ada catatan tambahan.")}</p>
      </div>
      <button class="delete-entry" data-delete="${item.id}" aria-label="Hapus catatan">Hapus</button>
    </article>
  `).join("");
}

// Mencegah teks input pengguna dibaca sebagai HTML.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

$("observationForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const date = $("obsDate").value;
  const height = $("obsHeight").value;
  const condition = $("obsCondition").value;
  const notes = $("obsNotes").value.trim();

  if (!date || height === "" || Number(height) < 0) {
    showToast("Lengkapi tanggal dan tinggi tanaman terlebih dahulu.");
    return;
  }

  const observations = getObservations();

  observations.unshift({
    id: Date.now(),
    date,
    height: Number(height),
    condition,
    notes
  });

  try {
    saveObservations(observations);
    renderObservations();
    $("observationForm").reset();
    showToast("Catatan pengamatan berhasil disimpan!");
  } catch (error) {
    showToast("Penyimpanan gagal. Periksa ruang penyimpanan browser.");
  }
});

$("observationResults").addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;

  const id = Number(button.dataset.delete);
  const remaining = getObservations().filter((item) => item.id !== id);

  saveObservations(remaining);
  renderObservations();
  showToast("Catatan pengamatan dihapus.");
});

// 7. TANGGAL DEFAULT PADA FORM
const today = new Date();
const localDate = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().slice(0, 10);

$("obsDate").value = localDate;

// 8. TAHUN FOOTER OTOMATIS
document.querySelector(".footer-bottom span").textContent =
  `© ${new Date().getFullYear()} Sambel Bawang`;

// 9. MUAT CATATAN LAMA
renderObservations();

console.log("🌶️ SAMBEL BAWANG V5 berhasil dimuat.");

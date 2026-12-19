// alamat kuis (aplikasi 3A)
const URL_KUIS = "https://yugoalfrzi.github.io/belajarPas---Kuis/";
const KUNCI_UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

// alamat kuis ditambah utm yang ada di alamat halaman ini
function buatUrlKuis() {
  const url = new URL(URL_KUIS);
  const paramSekarang = new URLSearchParams(window.location.search);

  KUNCI_UTM.forEach((kunci) => {
    const nilai = paramSekarang.get(kunci);
    if (nilai) url.searchParams.set(kunci, nilai);
  });

  return url.toString();
}

// kalau js gagal, tombol tetap jalan karena href di html sudah benar
function aturTautanTombol() {
  const urlAkhir = buatUrlKuis();
  document.querySelectorAll("[data-cta]").forEach((tombol) => {
    tombol.href = urlAkhir;
  });
}

// semua event lewat sini. kalau pixel belum dipasang, cukup dicatat di console
function catatEvent(namaEvent, param = {}) {
  if (typeof window.fbq === "function") {
    window.fbq("track", namaEvent, param);
  } else {
    console.log("[tracking latihan]", namaEvent, param);
  }
}

// viewcontent dikirim sekali, saat bagian manfaat terlihat
// pageview tidak dipanggil di sini karena sudah dikirim kode dasar pixel
function aturViewContent() {
  const target = document.querySelector("[data-viewcontent]");
  if (!target) return;

  let sudahTerkirim = false;

  function kirim() {
    if (sudahTerkirim) return;
    sudahTerkirim = true;
    catatEvent("ViewContent", { content_name: "BelajarPas - Kuis Gaya Belajar" });
  }

  // browser lama tanpa IntersectionObserver
  if (!("IntersectionObserver" in window)) {
    kirim();
    return;
  }

  const pengamat = new IntersectionObserver((daftar) => {
    daftar.forEach((item) => {
      if (item.isIntersecting) {
        kirim();
        pengamat.disconnect();
      }
    });
  }, { threshold: 0.4 });

  pengamat.observe(target);
}

function aturProgresScroll() {
  const bar = document.getElementById("scrollProgress");
  const header = document.querySelector(".site-header");
  if (!bar) return;

  // tinggi header dipakai css untuk min-height hero
  function simpanTinggiHeader() {
    const tinggi = header ? header.getBoundingClientRect().height : 53;
    document.documentElement.style.setProperty("--header-height", tinggi + "px");
  }

  simpanTinggiHeader();
  window.addEventListener("resize", simpanTinggiHeader, { passive: true });

  window.addEventListener("scroll", () => {
    const tinggiDokumen = document.documentElement.scrollHeight - window.innerHeight;
    const persen = tinggiDokumen > 0 ? (window.scrollY / tinggiDokumen) * 100 : 0;
    bar.style.width = persen + "%";
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  aturTautanTombol();
  aturViewContent();
  aturProgresScroll();
});
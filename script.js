$(document).ready(function () {
  // 🔹 Inisialisasi flipbook (disiapkan tapi belum tampil)
  $("#flipbook").turn({
    width: 900,
    height: 600,
    autoCenter: true,
  });

  // 🔹 Tombol "Buka Buku" → tampilkan flipbook
  $("#openBook").click(function () {
    $("#welcomeScreen").fadeOut(500, function () {
      $("#bookContainer").fadeIn(800);
    });
  });

  // 🔹 Tombol "Menu Utama" → kembali ke layar awal
  $("#backToMenu").click(function () {
    $("#bookContainer").fadeOut(500, function () {
      $("#welcomeScreen").fadeIn(800);
    });
  });

  // 🔹 Variabel kontrol untuk teks pembuka
  let introShown = true;

  // 🔹 Tombol "Berikutnya"
  $("#nextPage").click(function () {
    const currentPage = $("#flipbook").turn("page");

    // Jika masih di halaman pertama, sembunyikan teks dulu
    if (introShown && currentPage === 1) {
      $("#introText").addClass("hidden"); // sembunyikan teks pembuka
      introShown = false;
      setTimeout(() => {
        $("#flipbook").turn("next");
      }, 600);
    } else {
      $("#flipbook").turn("next");
    }
  });

  // 🔹 Tombol "Sebelumnya"
  $("#prevPage").click(function () {
    $("#flipbook").turn("previous");

    // Jika kembali ke halaman pertama, tampilkan teks lagi
    setTimeout(() => {
      const currentPage = $("#flipbook").turn("page");
      if (currentPage === 1 && !introShown) {
        $("#introText").removeClass("hidden");
        introShown = true;
      }
    }, 400);
  });
});

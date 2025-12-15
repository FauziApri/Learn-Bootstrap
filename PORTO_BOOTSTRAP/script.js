document.addEventListener("click", function (event) {
  const navbar = document.querySelector("#navbarNav"); // elemen collapse
  const toggler = document.querySelector(".navbar-toggler"); // tombol hamburger

  // cek kalau navbar lagi terbuka
  if (navbar.classList.contains("show")) {
    // kalau kliknya bukan di dalam navbar dan bukan di tombol hamburger
    if (!navbar.contains(event.target) && !toggler.contains(event.target)) {
      // tutup navbar
      new bootstrap.Collapse(navbar).hide();
    }
  }
});

document.querySelectorAll("nav a").forEach((link) => {
  if (link.getAttribute("href") === location.pathname.split("/").pop()) {
    link.classList.add("active");
  }
});

document.querySelectorAll(".toggle-solution").forEach((btn) => {
  btn.addEventListener("click", () => {
    const sol = btn.nextElementSibling;
    sol.classList.toggle("show");
    btn.textContent = sol.classList.contains("show")
      ? "OK j’ai triché"
      : "Montre-moi la solution (je promets de pas copier)";
  });
});

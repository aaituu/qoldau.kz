const header = document.querySelector(".header");

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;

    event.preventDefault();
    const headerHeight = header ? header.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight + 4;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

document.querySelectorAll(".more-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".service-card");
    if (!card) return;

    const open = card.classList.toggle("is-open");
    btn.textContent = open ? "Скрыть" : "Подробнее";
  });
});

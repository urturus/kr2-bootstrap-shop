document.documentElement.classList.add("js-enabled");
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#mainNavbar");
if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      menu.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });
}
const orderForm = document.querySelector("main form[data-validate]");
if (orderForm) {
  const id = new URLSearchParams(location.search).get("product");
  if (id && [...orderForm.elements.product.options].some((o) => o.value === id))
    orderForm.elements.product.value = id;
}
// Bootstrap управляет navbar, modal и accordion.
const modal = document.querySelector("#orderModal");
modal?.addEventListener("show.bs.modal", (event) => {
  const form = modal.querySelector("form");
  form.reset();
  const title = event.relatedTarget?.dataset.product;
  const option = [...form.elements.product.options].find(
    (o) => o.textContent === title,
  );
  if (option) form.elements.product.value = option.value;
});
modal?.addEventListener("shown.bs.modal", () =>
  modal.querySelector("input").focus(),
);
const category = document.querySelector("#static-category");
category?.addEventListener("change", () =>
  document.querySelectorAll("[data-static-product]").forEach((card) => {
    card.hidden = Boolean(
      category.value && card.dataset.category !== category.value,
    );
  }),
);

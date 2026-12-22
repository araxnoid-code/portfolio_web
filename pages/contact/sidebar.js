const menu = document.querySelector(".menu");
const menuClose = document.querySelector(".menu-close");
const sidebar = document.querySelector(".sidebar");

menu.addEventListener("click", (e) => {
  sidebar.classList.add("sidebar-open");
});

menuClose.addEventListener("click", (e) => {
  sidebar.classList.remove("sidebar-open");
});

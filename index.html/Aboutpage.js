AOS.init();

const burgerMenu = document.getElementById("menu");
const secondHeader = document.querySelector(".second-header");

burgerMenu.addEventListener("click", () => secondHeader.classList.toggle("active"));

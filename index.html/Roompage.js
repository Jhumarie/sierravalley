AOS.init();

const burgerMenu = document.getElementById("menu");
const secondHeader = document.querySelector(".second-header");

burgerMenu.addEventListener("click", () => secondHeader.classList.toggle("active"));


const personRateBox = document.querySelector(".person-rate-box");
const left = document.getElementById("left");
const right = document.getElementById("right");

personRateBox.addEventListener("wheel", (e) => {
    e.preventDefault();
    personRateBox.scrollLeft += e.deltaY;
});

left.addEventListener("click", () => {
    personRateBox.style.scrollBehavior = "smooth";
    personRateBox.scrollLeft -= 600;
});

right.addEventListener("click", () => {
    personRateBox.style.scrollBehavior = "smooth";
    personRateBox.scrollLeft += 600;
});
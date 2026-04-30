const burger = document.querySelector(".burger-menu");
const navbar = document.querySelector(".navbar");

burger.addEventListener("click", () => {
    navbar.classList.toggle("active");
});
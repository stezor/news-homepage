const overlay = document.querySelector(".overlay");
const openMenuBtn = document.querySelector("#open-menu-btn");
const closeMenuBtn = document.querySelector("#close-menu-btn");
const navMenu = document.querySelector(".nav-menu");

const toggleClasses = () => {
  overlay.classList.toggle("overlay--show");
  navMenu.classList.toggle("nav-menu--show");
};
openMenuBtn.addEventListener("click", toggleClasses);
closeMenuBtn.addEventListener("click", toggleClasses);
overlay.addEventListener("click", toggleClasses);

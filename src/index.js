import "./styles.css";
import { displayHome } from "./home.js";
import { displayAbout } from "./about.js";
import { displayMenu } from "./menu.js";

const home = document.querySelector(".home");
const menu = document.querySelector(".menu");
const about = document.querySelector(".about");

displayHome();

home.addEventListener("click", displayHome);
menu.addEventListener("click", displayMenu);
about.addEventListener("click", displayAbout);

console.log("AKALA EL WALADO EL TOUFA7A");


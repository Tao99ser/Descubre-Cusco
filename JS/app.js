console.log("JS cargado 😑");
document.addEventListener("DOMContentLoaded", () => {

  const submenu = document.querySelector(".submenu");
  const item = document.querySelector(".has-submenu");

  item.addEventListener("mouseover", () => {
    submenu.classList.add("activo");
  });

  item.addEventListener("mouseout", () => {
    submenu.classList.remove("activo");
  });

});

let indexHero = 0;
const slidesHero = document.querySelectorAll(".hero-slider .slide");

function cambiarSlideHero() {
  slidesHero[indexHero].classList.remove("activa");
  indexHero = (indexHero + 1) % slidesHero.length;
  slidesHero[indexHero].classList.add("activa");
}

setInterval(cambiarSlideHero, 4000);

const mensaje = document.getElementById("mensaje-dinamico");

const hora = new Date().getHours();
let saludo = "";

if (hora < 12) {
  saludo = "¡Buenos días, viajero! Cusco te espera.";
} else if (hora < 18) {
  saludo = "Buenas tardes, aventurero. ¿Listo para explorar Cusco?";
} else {
  saludo = "Buenas noches. Cusco sigue brillando incluso bajo las estrellas.";
}

mensaje.textContent = saludo;

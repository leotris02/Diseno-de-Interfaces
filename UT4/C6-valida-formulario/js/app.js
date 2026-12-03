const preguntas = document.querySelectorAll("details");

preguntas.forEach(function (pregunta) {
  pregunta.addEventListener("toggle", function () {
    if (pregunta.open) {
      preguntas.forEach(function (otra) {
        if (otra !== pregunta) {
          otra.open = false;
        }
      });
    }
  });
});

const pestañas = document.querySelectorAll(".tab");
const paneles = document.querySelectorAll(".panel-tab");

pestañas.forEach(function (boton) {
  boton.addEventListener("click", function () {
    pestañas.forEach(function (pestaña) {
      pestaña.classList.remove("activa");
    });
    paneles.forEach(function (panel) {
      panel.classList.remove("visible");
    });

    boton.classList.add("activa");
    document.getElementById(boton.dataset.tab).classList.add("visible");
  });
});

const imagenes = ["img/cubo-kfc.webp", "img/alitas-kfc.jpg", "img/menu-alitas-kfc.jpg"];
const descripciones = [
  "Cubo de pollo KFC con patatas y salsas",
  "Alita de pollo crujiente KFC",
  "Menú de seis alitas KFC con patatas y bebida"
];
let indiceActual = 0;
const visor = document.querySelector(".carrusel img");

function mostrarImagen(indice) {
  visor.src = imagenes[indice];
  visor.alt = descripciones[indice];
}

document.querySelector(".btn-siguiente").addEventListener("click", function () {
  indiceActual = (indiceActual + 1) % imagenes.length;
  mostrarImagen(indiceActual);
});

document.querySelector(".btn-anterior").addEventListener("click", function () {
  indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
  mostrarImagen(indiceActual);
});

const formulario = document.querySelector("#formulario");
const email = document.querySelector("#email");
const errorEmail = document.querySelector("#error-email");

// El navegador bloquea submit si el campo de correo no es válido.
email.addEventListener("invalid", function () {
  if (email.value !== "" && !email.value.includes("@")) {
    errorEmail.textContent = "El correo debe contener @.";
  } else {
    errorEmail.textContent = "";
  }
});

formulario.addEventListener("submit", function (event) {
  event.preventDefault();
  errorEmail.textContent = "";
});

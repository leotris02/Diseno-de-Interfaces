// Menú móvil
const menu = document.querySelector(".menu-lateral");
const botonMenu = menu.querySelector(".abrir-menu");
menu.classList.add("interactivo");

function abrirMenu(abierto) {
  menu.classList.toggle("abierto", abierto);
  botonMenu.setAttribute("aria-expanded", abierto);
}

botonMenu.addEventListener("click", () => abrirMenu(!menu.classList.contains("abierto")));
menu.addEventListener("keydown", evento => {
  if (evento.key === "Escape" && menu.classList.contains("abierto")) {
    abrirMenu(false);
    botonMenu.focus();
  }
});

// Datos de cada pista
document.querySelectorAll(".ver-detalles").forEach(boton => {
  const datos = document.getElementById(boton.getAttribute("aria-controls"));
  boton.hidden = false;
  datos.hidden = true;
  boton.textContent = "Ver detalles";
  boton.setAttribute("aria-expanded", "false");

  boton.addEventListener("click", () => {
    datos.hidden = !datos.hidden;
    boton.setAttribute("aria-expanded", !datos.hidden);
    boton.textContent = datos.hidden ? "Ver detalles" : "Ocultar detalles";
  });
});

// Carrusel manual de Inicio
const carrusel = document.querySelector(".carrusel");
if (carrusel) {
  const fotos = carrusel.querySelectorAll(".diapositiva");
  let actual = 0;
  carrusel.classList.add("interactivo");
  carrusel.querySelector(".controles").hidden = false;

  function mostrarFoto(indice) {
    actual = (indice + fotos.length) % fotos.length;
    fotos.forEach((foto, i) => foto.classList.toggle("activa", i === actual));
    document.querySelector("#posicion").textContent = (actual + 1) + " de " + fotos.length;
  }

  document.querySelector("#anterior").addEventListener("click", () => mostrarFoto(actual - 1));
  document.querySelector("#siguiente").addEventListener("click", () => mostrarFoto(actual + 1));
  mostrarFoto(0);
}

// Validación de las cuatro páginas de reserva
const formulario = document.querySelector("#reserva");
if (formulario) {
  const campos = formulario.querySelectorAll("input");
  const resultado = document.querySelector("#resultado");
  const fecha = document.querySelector("#fecha");
  const ahora = new Date();
  const hoy = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000);
  fecha.min = hoy.toISOString().slice(0, 10);

  function validar(campo) {
    let mensaje = "";
    if (campo.validity.badInput) {
      mensaje = "Introduce una fecha completa.";
    } else if (campo.validity.valueMissing) {
      mensaje = "Completa este campo.";
    } else if (campo.id === "nombre" && campo.value.trim().length < 2) {
      mensaje = "Escribe al menos dos caracteres sin contar los espacios exteriores.";
    } else if (campo.type === "email" && (!campo.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(campo.value))) {
      mensaje = "Usa un correo como nombre@ejemplo.com.";
    } else if (campo.validity.rangeUnderflow) {
      mensaje = "Elige hoy o una fecha posterior.";
    }
    document.getElementById("error-" + campo.id).textContent = mensaje;
    campo.setAttribute("aria-invalid", mensaje !== "");
    return mensaje === "";
  }

  campos.forEach(campo => {
    campo.addEventListener("invalid", evento => {
      evento.preventDefault();
      validar(campo);
      if (campo === formulario.querySelector(":invalid")) campo.focus();
    });
    campo.addEventListener("input", () => {
      resultado.textContent = "";
      if (campo.getAttribute("aria-invalid") === "true") validar(campo);
    });
  });

  formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    const errores = Array.from(campos).filter(campo => !validar(campo));
    if (errores.length > 0) {
      errores[0].focus();
      return;
    }
    const pista = document.querySelector(".detalle h2").textContent;
    const hora = document.querySelector(".detalle > p").textContent.split(": ")[1];
    const dia = fecha.value.split("-").reverse().join("/");
    resultado.textContent = "Reserva simulada para " + formulario.elements.nombre.value.trim() +
      ". " + pista + " · " + dia + " a las " + hora + " No se han enviado datos.";
  });
}

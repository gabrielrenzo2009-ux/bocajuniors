alert("Bienvenidos a la pagina de Pastas Caseras!");

function infoPagina() {
  alert("Recetas de pastas caseras y salsas tradicionales");
}

function modoNoche() {
  document.body.style.backgroundColor = "#1f2937";
}

function tipPasta() {
  var caja = document.getElementById("caja-tip");
  if (caja) {
    caja.classList.toggle("oculto");
  }
}

function verCreador() {
  alert("Autor: Gabriel Ochicua");
}

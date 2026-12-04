const elementoHoras = document.getElementById("horas");
const elementoMinutos = document.getElementById("minutos");
const elementoSegundos = document.getElementById("segundos");
const elementoFecha = document.getElementById("elementoFecha");
const saludo = document.getElementById("saludo");
const mensaje = document.getElementById("mensaje");

function actualizarReloj(){
    const time = new Date();

    elementoHoras.textContent = String(time.getHours()).padStart(2, "0");
    elementoMinutos.textContent = String(time.getMinutes()).padStart(2, "0");
    elementoSegundos.textContent = String(time.getSeconds()).padStart(2, "0");

    const fecha = time.toLocaleDateString("es-ES");

    elementoFecha.textContent = fecha;
   if (time.getHours() < 5) {
      saludo.textContent = "Aún puedes dormir";

      if (mensaje) {
         mensaje.textContent = "¿Qué haces despierto a estas horas?";
      }

   } else if (time.getHours() < 12) {
      saludo.textContent = "Buenos días";

      if (mensaje) {
         mensaje.textContent = "El café no se va a preparar solo. Triste, pero cierto.";
      }

   } else if (time.getHours() < 18) {
      saludo.textContent = "Buenas tardes";

      if (mensaje) {
         mensaje.textContent = "Recuerda hidratarte y fingir que tienes todo bajo control.";
      }

   } else {
      saludo.textContent = "Buenas noches";

      if (mensaje) {
         mensaje.textContent = "Lo que queda es problema para el tú de mañana. Descansa.";
      }
   }
}

actualizarReloj();

setInterval(actualizarReloj, 1000);


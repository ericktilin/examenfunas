document.getElementById("formulario").addEventListener("submit", function(event) {
  event.preventDefault(); // evitar envío automático

  // Obtener campos
  var nombre = document.getElementById("name");
  var email = document.getElementById("email");
  var edad = document.getElementById("edad");
  var pais = document.getElementById("pais");
  var mensaje = document.getElementById("mensaje");

  // Limpiar mensajes y estilos previos
  mensaje.textContent = "";
  mensaje.classList.remove("exito");
  nombre.classList.remove("error");
  email.classList.remove("error");
  edad.classList.remove("error");
  pais.classList.remove("error");

  var hayError = false;

  // Validar cada campo individualmente
  if (nombre.value === "") {
    nombre.classList.add("error");
    hayError = true;
  }
  if (email.value === "") {
    email.classList.add("error");
    hayError = true;
  }
  if (edad.value === "") {
    edad.classList.add("error");
    hayError = true;
  }
  if (pais.value === "") {
    pais.classList.add("error");
    hayError = true;
  }

  if (hayError) {
    mensaje.textContent = "Faltan campos por completar.";
  } else {
    mensaje.textContent = "Formulario enviado correctamente. ¡Gracias!";
    mensaje.classList.add("exito");
    // Aquí podrías hacer submit si quieres o limpiar formulario:
    // this.submit(); // para enviar formulario si fuera necesario
  }
});

function cambiarMensaje() {
    document.getElementById("mensaje").innerHTML = "¡Gracias por hacer clic!";
  }


function saludar() {
    let nombre = document.getElementById("nombre").value;
    if (nombre === "") {
      document.getElementById("resultado").innerHTML = "Por favor, escribe tu nombre.";
    } else {
      document.getElementById("resultado").innerHTML = "¡Hola, " + nombre + "!";
    }
  }
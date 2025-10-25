const pantalla = document.getElementById("pantalla");

function insertar(valor) {
  pantalla.value += valor;
}

function borrarTodo() {
  pantalla.value = "";
}

function borrarUno() {
  pantalla.value = pantalla.value.slice(0, -1);
}

function calcular() {
  try {
    pantalla.value = eval(pantalla.value);
  } catch (error) {
    pantalla.value = "Error";
  }
}

function obtenerLista() {
  const texto = document.getElementById("inputLista").value;
  return texto.split(/[\n,]+/).map(item => item.trim()).filter(item => item !== "");
}

// Función 1: Quitar la S
function quitarS() {
  const lista = obtenerLista();
  const resultado = lista.map(item => item.replace(/^S/, ""));
  document.getElementById("resultado").textContent = resultado.join("\n");
}

// Función 2: Agregar la S
function agregarS() {
  const lista = obtenerLista();
  const resultado = lista.map(item => {
    return item.startsWith("S") ? item : "S" + item;
  });
  document.getElementById("resultado").textContent = resultado.join("\n");
}

// Función 3: Borrar todo
function borrarTodo() {
  document.getElementById("inputLista").value = "";
  document.getElementById("resultado").textContent = "";
}
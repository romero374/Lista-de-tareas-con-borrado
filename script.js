const input = document.getElementById("tarea");
const boton = document.getElementById("agregar");
const lista = document.getElementById("lista");

boton.addEventListener("click", () => {
  if (input.value.trim() === "") return;
  const li = document.createElement("li");
  li.textContent = input.value;

  const borrar = document.createElement("button");
  borrar.textContent = "❌";
  borrar.onclick = () => li.remove();

  li.appendChild(borrar);
  lista.appendChild(li);
  input.value = "";
});

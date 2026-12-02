import "./style.css";
import { agregarTarea, toggleTarea, borrarTarea, borrarCompletadas } from "./tareas.js";
import { render } from "./dom.js";
import { estado } from "./estado";

// console.table(estado.tareas);

const titulo = document.querySelector("h1");

titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

render();

function cambiarTema(){
  const btnTema = document.querySelector("#btn-tema");
  document.body.classList.toggle("oscuro");
  btnTema.textContent = (document.body.classList.contains("oscuro")? "☀️ Modo claro" : "🌙 Modo oscuro");
}

const btnTema = document.querySelector("#btn-tema");

btnTema.addEventListener("click", (e) => cambiarTema());

addEventListener("keydown", (e) => {
  if(e.code == 'Escape' && document.body.classList.contains("oscuro")) cambiarTema(); 
});

const form = document.querySelector("#form-tarea");
/** @type {HTMLInputElement} */ // sin esto, vscode muestra errores
const inputTarea = document.querySelector("#input-tarea");

form.addEventListener("submit", (e) => { // el submit es un evento especifico para los formularios, no es un click
  e.preventDefault(); // detener la recarga automática

  const errorForm = document.querySelector("#error-form");
  inputTarea.focus();

  const texto = inputTarea.value.trim();
  if(!texto){
    errorForm.textContent = "Escribe una tarea antes de añadir";
    return;
  }
  
  // comprobar si la tarea ya existe
  const tareasPrevias = estado.tareas.map(t => t.texto.toLowerCase());
  if(tareasPrevias.includes(texto.toLowerCase())) {
    errorForm.textContent = "Esa tarea ya está en la lista.";
    return;
  }

  estado.tareas = agregarTarea(estado.tareas, texto);

  inputTarea.value = "";
  errorForm.textContent = "";
  render(); // mostrar tarea nueva
});

const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
  // 1. ¿El elemento pulsado (e.target) es o está dentro de un botón con data-accion?
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return; // Clic en el texto o fuera de los botones: ignoramos

  // 2. Subimos al <li> más cercano para leer su dataset.id:
  const li = boton.closest("li");
  const id = Number(li.dataset.id); // Convertimos siempre a Number
  const accion = boton.dataset.accion;

  if (accion === "toggle") {
    estado.tareas = toggleTarea(estado.tareas, id);
    render();
  } else if (accion === "borrar") {
    estado.tareas = borrarTarea(estado.tareas, id);
    render();
  }
});

const btnLimpiar = document.querySelector("#btn-limpiar");

btnLimpiar.addEventListener("click", (e) => {
  estado.tareas = borrarCompletadas(estado.tareas);
  render();
});
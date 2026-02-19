import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


let quien = ['El perro', 'Mi abuela', 'El cartero', 'Mi pájaro'];
let accion = ['comió', 'orinó', 'aplastó', 'rompió'];
let que = ['mi tarea', 'mi teléfono', 'el coche'];
let cuando = ['antes de clase', 'cuando dormía', 'mientras hacía ejercicio', 'durante mi almuerzo', 'mientras rezaba'];

window.onload = function() {
  //write your code here
  let excusa = document.getElementById("excuse");

  let quien1 = quien[Math.floor(Math.random() * quien.length)];
  let accion1 =accion[Math.floor(Math.random() * accion.length)];
  let que1 = que[Math.floor(Math.random() * que.length)];
  let cuando1 = cuando[Math.floor(Math.random() * cuando.length)];

  excusa.innerHTML = quien1 + " " + accion1 + " " + que1 + " " + cuando1;
 
};

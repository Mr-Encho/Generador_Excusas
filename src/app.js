import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function generateExcuse() {
      let who = ['El Perro', 'Mi abuela', 'El cartero', 'Mi pájaro'];
      let action = ['se comió', 'se orinó en', 'aplastó', 'rompió'];
      let what = ['mi tarea', 'mi teléfono', 'el coche'];
      let when = ['antes de la clase', 'cuando estaba durmiendo', 'mientras estaba haciendo ejercicio', 'durante mi almuerzo', 'mientras estaba rezando'];

      let randomWho = who[Math.floor(Math.random() * who.length)];
      let randomAction = action[Math.floor(Math.random() * action.length)];
      let randomWhat = what[Math.floor(Math.random() * what.length)];
      let randomWhen = when[Math.floor(Math.random() * when.length)];

      let excuse = `${randomWho} ${randomAction} ${randomWhat} ${randomWhen}.`;

      document.getElementById("excusa").innerHTML = excuse;
    };

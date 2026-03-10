// Principal.ts
import Cl_juego from "./Cl_juego.js";
import Cl_equipo from "./Cl_equipo.js";

const juego1 = new Cl_juego(1);
const juego2 = new Cl_juego(0);
const juego3 = new Cl_juego(1);
const juego4 = new Cl_juego(0);
const juego5 = new Cl_juego(1);
const juego6 = new Cl_juego(1);
const equipo = new Cl_equipo();

equipo.procesarJuego(juego1);
equipo.procesarJuego(juego2);
equipo.procesarJuego(juego3);
equipo.procesarJuego(juego4);
equipo.procesarJuego(juego5);
equipo.procesarJuego(juego6);

let body = document.getElementById("body");
if (body) {
  body.innerHTML = `<strong>El Porcentaje de Juegos Ganados es: </strong> ${equipo.porcentaje().toFixed(2)}%`;
}

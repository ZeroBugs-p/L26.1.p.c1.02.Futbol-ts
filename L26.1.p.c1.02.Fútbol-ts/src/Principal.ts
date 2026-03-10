// Principal.ts

import Cl_juego from "./Cl_juego.js";
import Cl_equipo from "./Cl_equipo.js";

const juego1: Cl_juego = new Cl_juego(1);
const juego2: Cl_juego = new Cl_juego(0);
const juego3: Cl_juego = new Cl_juego(1);
const juego4: Cl_juego = new Cl_juego(0);
const juego5: Cl_juego = new Cl_juego(1);
const juego6: Cl_juego = new Cl_juego(1);

const equipo: Cl_equipo = new Cl_equipo();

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

// Cl_equipo.ts

import Cl_juego from "./Cl_juego.js";

export default class Cl_equipo {
    private cntJuego: number
    private cntGanado: number

    constructor () {
        this.cntJuego = 0;
        this.cntGanado = 0;
    }

        procesarJuego(j: Cl_juego) {
            
            // Contador de Juegos
                this.cntJuego ++

            // Contador de Juegos Ganados
                if (j.resultado > 0) {
                    this.cntGanado ++   } }

        porcentaje(): number {
            if (this.cntJuego > 0) {
                return (this.cntGanado / this.cntJuego) * 100   }

            else return 0   }
                      
}
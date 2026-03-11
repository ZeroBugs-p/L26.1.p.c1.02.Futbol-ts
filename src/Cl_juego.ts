// Cl_juego.ts

export default class Cl_juego {
    private _resultado = 0 

    constructor (resultado: number) {
        this.resultado = resultado
    }

        set resultado (r:number) {
            this._resultado = +r    }

        get resultado () {
            return this._resultado
        }
}

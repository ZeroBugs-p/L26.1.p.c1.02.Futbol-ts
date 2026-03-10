// Cl_juego.ts
export default class Cl_juego {
  constructor(resultado) {
    this._resultado = 0;
    this.resultado = resultado;
  }
  set resultado(r) {
    this._resultado = +r;
  }
  get resultado() {
    return this._resultado;
  }
}

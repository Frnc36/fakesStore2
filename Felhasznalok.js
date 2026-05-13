import Felhasznalo from "./Felhasznalo.js";

export default class Felhasznalok {
  #lista = [];
  constructor(lista, szuloElem) {
    this.#lista = lista;
    this.szuloElem = szuloElem;
    this.megjelenit();
  }

  megjelenit() {
    this.#lista.forEach(
      (felhasznalo) => new Felhasznalo(felhasznalo, this.szuloElem),
    );
  }
}

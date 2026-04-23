export default class Felhasznalo {
  #obj = {};
  constructor(obj, szuloElem) {
    this.#obj = obj;
    this.szuloElem = szuloElem;
    this.megjelenit();
  }

  megjelenit() {
    let a = `<div class="card">
      <img src="${this.#obj.image}" alt="${this.#obj.title}" title="${this.#obj.title}">
      <h2>${this.#obj.title}</h2>
      <p>${this.#obj.email}</p>
      <p>${this.#obj.id}</p>
      <p>${this.#obj.description}</p>
    </div>`;

    this.szuloElem.insertAdjacentHTML("beforeend", a);
  }
}

import Felhasznalok from "./Felhasznalok.js";
import Services from "./Services.js";
import Termekek from "./Termekek.js";

const taroloElem = document.querySelector(".tartalom");
const termekekElem = document.querySelector("#termekek");
const felhasznalokElem = document.querySelector("#felhasznalok");

let lista = [];

const services = new Services();

termekekElem.addEventListener("click", () => {
  services.getAdat("https://fakestoreapi.com/products", termekMegjelenit);
});

function termekMegjelenit(data) {
  console.log(data);
  lista = data;
  console.log(lista);
  new Termekek(data, taroloElem);
}

felhasznalokElem.addEventListener("click", () => {
  /* ide írd ami kell */
  services.getAdat("https://fakestoreapi.com/users", felhasznaloMegjelenit);
});

function felhasznaloMegjelenit(data) {
  console.log(data);
  lista = data;
  console.log(lista);
  new Felhasznalok(data, taroloElem);
}

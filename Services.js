export default class Services {
  constructor() {}
  getAdat(vegpont, callback) {
    //callback - bármi lehet
    //asszikron meghívás, nem lineáris a végra ahjtási mód
    fetch(vegpont)
      //asszikron hívás esetén használhatunk callback függvény, Ami csak akkor fut le amikor beérkezi az adat
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        //itt érkeznek meg az adatok? Hogy kerülnek az index.js oldlara?
        callback(data);
      })
      .catch((error) => console.log(error));//console.log() helyett div-be hiba üzenet
  }
}

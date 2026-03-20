"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    comer() {
        console.log(this.nombre + " esta comiendo");
    }
}
class Perro extends Animal {
    hacerSonido() {
        console.log("GUAU");
    }
}
class Gato extends Animal {
    hacerSonido() {
        console.log("MIAU");
    }
}
const perro = new Perro("Firulais");
perro.comer();
perro.hacerSonido();
//# sourceMappingURL=ejercicio1.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehiculo {
    constructor(tipo) {
        this.tipo = tipo;
    }
}
class Carro extends Vehiculo {
    mover() {
        console.log("El carro de mueve a 50km/h");
    }
}
class bicicleta extends Vehiculo {
    mover() {
        console.log("la bicicleta se mueve a 15km/h");
    }
}
class motocicleta extends Vehiculo {
    mover() {
        console.log("la motocicleta se mueve a 150km/h");
    }
}
const coche = new Carro("Toyota");
coche.mover();
//# sourceMappingURL=ejercicio2.js.map
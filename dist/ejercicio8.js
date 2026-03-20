"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    constructor(precio) {
        this.precio = precio;
    }
}
class Electronico extends Producto {
    calcularPresioFinal() {
        let impuesto = parseFloat(this.precio) * 0.13;
        let total = parseFloat(this.precio) + impuesto;
        console.log("Laptop precio total: $" + total);
    }
    mostrarInformacion() {
        console.log("Producto: Laptop, precio: $" + this.precio);
    }
}
class Ropa extends Producto {
    calcularPresioFinal() {
        let descuento = parseFloat(this.precio) * 0.10;
        let total = parseFloat(this.precio) - descuento;
        console.log("pantalon precio total: $" + total);
    }
    mostrarInformacion() {
        console.log("Producto: pantalon, precio: $" + this.precio);
    }
}
class Alimento extends Producto {
    calcularPresioFinal() {
        let total = parseFloat(this.precio);
        console.log("sopa, precio total: $" + total);
    }
    mostrarInformacion() {
        console.log("Producto: sopa, precio: $" + this.precio);
    }
}
let L = new Electronico("100");
let P = new Ropa("50");
let S = new Alimento("20");
L.mostrarInformacion();
L.calcularPresioFinal();
P.mostrarInformacion();
P.calcularPresioFinal();
S.mostrarInformacion();
S.calcularPresioFinal();
//# sourceMappingURL=ejercicio8.js.map
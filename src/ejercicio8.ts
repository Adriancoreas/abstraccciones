abstract class Producto {
    precio: string;

    constructor(precio: string){
        this.precio = precio
    }

    abstract calcularPresioFinal(): void;
    abstract mostrarInformacion(): void;

}

class Electronico extends Producto {
    calcularPresioFinal(): void {
        let impuesto = parseFloat(this.precio) * 0.13;
        let total = parseFloat(this.precio) + impuesto
        console.log("Laptop precio total: $" + total);
    }

    mostrarInformacion(): void {
        console.log("Producto: Laptop, precio: $" + this.precio);
    }
}

class Ropa extends Producto {
    calcularPresioFinal(): void {
        let descuento = parseFloat(this.precio) * 0.10;
        let total = parseFloat(this.precio) - descuento;
        console.log("pantalon precio total: $" + total)
    }

    mostrarInformacion(): void {
        console.log("Producto: pantalon, precio: $" + this.precio);
    }
}

class Alimento extends Producto {
    calcularPresioFinal(): void {
        let total = parseFloat(this.precio);
        console.log("sopa, precio total: $" + total);
    }

    mostrarInformacion(): void {
        console.log("Producto: sopa, precio: $" + this.precio)
    }
}

let L = new Electronico("100");
let P  = new Ropa("50");
let S  = new Alimento("20");

L.mostrarInformacion();
L.calcularPresioFinal();

P.mostrarInformacion();
P.calcularPresioFinal();

S.mostrarInformacion();
S.calcularPresioFinal();


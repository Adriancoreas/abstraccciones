abstract class Transporte {
    costo: string;

    constructor(costo: string){
        this.costo = costo 
    }

    abstract calcularCosto(distancia: string): void;

}

class Taxi extends Transporte {
    calcularCosto(distancia: string): void {
        let total = parseFloat(this.costo) * parseFloat(distancia);
        console.log("Taxi cobra: $" + total);
    }
}

class autobus extends Transporte {
    calcularCosto(distancia: string): void {
        let total = parseFloat(this.costo) * parseFloat(distancia);
        console.log("autobus cobra: $" + total);
    }
}

class uber extends Transporte {
    calcularCosto(distancia: string): void {
        let total = (parseFloat(this.costo) * parseFloat(distancia) + 2 );
        console.log("uber cobra: $" + total);
    }
}

let t = new Taxi("5");
let a = new autobus("1")
let u = new uber("6");

t.calcularCosto("10");
a.calcularCosto("10");
u.calcularCosto("10");

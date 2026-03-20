"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class pago {
    constructor(total) {
        this.total = total;
    }
}
class efectivo extends pago {
    ProcesarPago(efectivo) {
        let exec = parseFloat(efectivo) - parseFloat(this.total);
        console.log("cambio de: $ " + exec);
    }
}
class tarjeta extends pago {
    ProcesarPago(saldo) {
        if (saldo >= this.total) {
            let exec = parseFloat(saldo) - parseFloat(this.total);
            let nuevoSaldo = exec;
            console.log("su nuevo saldo es de: $ " + nuevoSaldo);
        }
        else {
            console.log("Declinada");
        }
    }
}
class tranferencia extends pago {
    ProcesarPago(saldo) {
        let exec = parseFloat(this.total) - parseFloat(this.total);
        console.log("cuenta a: $ " + exec);
    }
}
let rand = "25";
let a = new efectivo(rand);
let b = new tarjeta(rand);
let c = new tranferencia(rand);
a.ProcesarPago("30");
b.ProcesarPago("45");
c.ProcesarPago("25");
//# sourceMappingURL=ejercicio5.js.map
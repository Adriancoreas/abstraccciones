abstract class pago{ 
    total : string;

    constructor(total: string){
        this.total = total;
    }

    abstract ProcesarPago(a: string): void;
}

class efectivo extends pago {
    ProcesarPago(efectivo: string): void {
        let exec =parseFloat(efectivo) - parseFloat(this.total)
        console.log("cambio de: $ " + exec)
    }
}

class tarjeta extends pago {
    ProcesarPago(saldo: string): void {
        if (saldo >= this.total){
            let exec = parseFloat(saldo) - parseFloat(this.total)
            let nuevoSaldo = exec
            console.log("su nuevo saldo es de: $ " + nuevoSaldo)
            
        } else {
            console.log("Declinada")
        }
    }
}

class tranferencia extends pago {
    ProcesarPago(saldo: string): void {
        let exec = parseFloat(this.total) - parseFloat(this.total)
        console.log("cuenta a: $ " + exec)
    }
}

let rand = "25"
let a = new efectivo(rand);
let b = new tarjeta(rand);
let c = new tranferencia(rand);

a.ProcesarPago("30");
b.ProcesarPago("45");
c.ProcesarPago("25");



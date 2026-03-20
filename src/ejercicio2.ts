abstract class Vehiculo {
    tipo: string;

    constructor(tipo: string){
        this.tipo = tipo;
    }

    abstract mover(): void;

}

class Carro extends Vehiculo {
    mover(): void {
        console.log("El carro de mueve a 50km/h")
    }
}

class bicicleta extends Vehiculo {
   mover(): void {
       console.log("la bicicleta se mueve a 15km/h")
   }
}

class motocicleta extends Vehiculo {
   mover(): void {
       console.log("la motocicleta se mueve a 150km/h")
   }
}

const coche = new Carro("Toyota");
coche.mover();
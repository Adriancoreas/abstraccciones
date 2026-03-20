"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Figura {
}
class rectangulo extends Figura {
    // constructor(base: string, altura: string){
    //     super(base,altura);
    // }
    area(base, altura) {
        const are = parseFloat(base) * parseFloat(altura);
        console.log(are);
    }
}
class circulo extends Figura {
    area(pi, r) {
        const are = parseFloat(pi) * (parseFloat(r) * parseFloat(r));
        console.log(are);
    }
}
class cuadrado extends Figura {
    // constructor(base: string, altura: string){
    //         super(base,altura);
    //     }
    area(l) {
        const are = parseFloat(l) * parseFloat(l);
        console.log(are);
    }
}
const rec = new rectangulo();
const cua = new cuadrado();
const cir = new circulo();
rec.area("10", "12");
cua.area("10");
cir.area("3.1416", "24");
//# sourceMappingURL=ejercicio3.js.map
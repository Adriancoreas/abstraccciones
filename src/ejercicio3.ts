abstract class Figura {


    abstract area(a: string, b: string): void;
    // abstract perimetro(): void;

}

class rectangulo extends Figura {
    // constructor(base: string, altura: string){
    //     super(base,altura);
    // }
   area(base: string, altura: string): void {
       const are = parseFloat(base)*parseFloat(altura);
       console.log(are)
   }
 }

class circulo extends Figura {
   area(pi: string, r: string): void {
       const are = parseFloat(pi)* (parseFloat(r) * parseFloat(r))
       console.log(are)
   }
}

class cuadrado extends Figura {
// constructor(base: string, altura: string){
//         super(base,altura);
//     }
   area(l: string): void {
       const are = parseFloat(l)*parseFloat(l);
       console.log(are)
   }


   }


   const rec = new rectangulo();
   const cua = new cuadrado();
   const cir = new circulo();

   rec.area("10","12");
   cua.area("10");
   cir.area("3.1416", "24")

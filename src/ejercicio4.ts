abstract class Empleados {
    Salario: string;

    constructor(Salario: string){
        this.Salario = Salario;
    }

    abstract calcularSalario(a: string): void; 

}

class empleadosHora extends Empleados {

    calcularSalario(horas:string): void {
        let sueldo = parseFloat(this.Salario) * parseFloat(horas)
    }
}

class empleadosComision extends Empleados {
    calcularSalario(porcentaje: string): void {
        let sueldo = parseFloat(this.Salario) * parseFloat(porcentaje)
    }
}

class empleadosFijos extends Empleados {
    calcularSalario(): void {
        console.log("El empleado gana: $ " + this.Salario)
    }
}

let rand = "200"
let ob1 = new empleadosHora(rand);
let ob2 = new empleadosFijos(rand);
let ob3 = new empleadosComision(rand);

ob1.calcularSalario("45");
ob2.calcularSalario();
ob3.calcularSalario("0.3");


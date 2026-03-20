"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Empleados {
    constructor(Salario) {
        this.Salario = Salario;
    }
}
class empleadosHora extends Empleados {
    calcularSalario(horas) {
        let sueldo = parseFloat(this.Salario) * parseFloat(horas);
    }
}
class empleadosComision extends Empleados {
    calcularSalario(porcentaje) {
        let sueldo = parseFloat(this.Salario) * parseFloat(porcentaje);
    }
}
class empleadosFijos extends Empleados {
    calcularSalario() {
        console.log("El empleado gana: $ " + this.Salario);
    }
}
let rand = "200";
let ob1 = new empleadosHora(rand);
let ob2 = new empleadosFijos(rand);
let ob3 = new empleadosComision(rand);
ob1.calcularSalario("45");
ob2.calcularSalario();
ob3.calcularSalario("0.3");
//# sourceMappingURL=ejercicio4.js.map
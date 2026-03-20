"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Notificacion {
    constructor(mensaje) {
        this.mensaje = mensaje;
    }
}
class Email extends Notificacion {
    enviar() {
        console.log("MENSAJE EMAIL");
        console.log("Asunto: mensaje");
        console.log(this.mensaje);
    }
}
class SMS extends Notificacion {
    enviar() {
        console.log("Mensaje SMS");
        console.log("El contacto #### te a enviado un mensaje: " + this.mensaje);
    }
}
class WhatsApp extends Notificacion {
    enviar() {
        console.log("WhatsApp");
        console.log("contacto");
        console.log(this.mensaje);
    }
}
const a = new Email("hola");
const b = new SMS("hola");
const c = new WhatsApp("hola");
a.enviar();
b.enviar();
c.enviar();
//# sourceMappingURL=ejercicio6.js.map
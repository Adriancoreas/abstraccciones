abstract class Notificacion{ 
    mensaje : string;

    constructor(mensaje: string){
        this.mensaje = mensaje;
    }

    abstract enviar(): void;
}

class Email extends Notificacion {
    enviar(): void {
        console.log("MENSAJE EMAIL");
        console.log("Asunto: mensaje")
        console.log(this.mensaje)
    }
}

class SMS extends Notificacion {
enviar(): void {
    console.log("Mensaje SMS")
    console.log("El contacto #### te a enviado un mensaje: " + this.mensaje)
}
}

class WhatsApp extends Notificacion {
 enviar(): void {
    console.log("WhatsApp")
     console.log("contacto");
     console.log(this.mensaje)
 }
}

const a = new Email("hola");
const b = new SMS("hola");
const c = new WhatsApp("hola");

a.enviar();
b.enviar();
c.enviar();

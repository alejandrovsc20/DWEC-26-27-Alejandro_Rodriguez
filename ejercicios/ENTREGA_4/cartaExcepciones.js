
class ExcepcionesCarta {

    static comprobarNumero(numero) {
        if (numero < 1 || numero > 13 || !Number.isInteger(numero)) {
            throw new Error("El número no es correcto");
        }
    }

    static comprobarPalo(palo) {
        if (!['t', 'r', 'p', 'c'].includes(palo)) {
            throw new Error("El palo no es correcto");
        }
    }
}


class Carta {

    constructor(numero, palo) {

        // Comprobar que los valores sean correctos
        ExcepcionesCarta.comprobarNumero(numero);
        ExcepcionesCarta.comprobarPalo(palo);

        this.numero = numero;
        this.palo = palo;
    }

    // Getters
    getNumero() {
        return this.numero;
    }

    getPalo() {
        return this.palo;
    }

    // Mostrar carta
    mostrarCarta() {

        let nombreNumero;
        let nombrePalo;

        switch (this.numero) {
            case 1:
                nombreNumero = "As";
                break;
            case 11:
                nombreNumero = "Jack";
                break;
            case 12:
                nombreNumero = "Reina";
                break;
            case 13:
                nombreNumero = "Rey";
                break;
            default:
                nombreNumero = this.numero;
        }

        switch (this.palo) {
            case 'c':
                nombrePalo = "Corazones";
                break;
            case 'p':
                nombrePalo = "Picas";
                break;
            case 'r':
                nombrePalo = "Rombos";
                break;
            case 't':
                nombrePalo = "Treboles";
                break;
        }

        console.log(`Es el ${nombreNumero} de ${nombrePalo}`);
    }
}


// PRUEBAS

console.log("=== PRUEBA 1: CARTA CORRECTA ===");

try {

    let c1 = new Carta(1, "c");
    c1.mostrarCarta();

} catch(e) {

    console.log(e.message);

}


console.log("=== PRUEBA 2: PALO INCORRECTO ===");

try {

    let c2 = new Carta(1, "manzanas");
    c2.mostrarCarta();

} catch(e) {

    console.log(e.message);

}


console.log("=== PRUEBA 3: NUMERO INCORRECTO ===");

try {

    let c3 = new Carta(-5, "r");
    c3.mostrarCarta();

} catch(e) {

    console.log(e.message);

}


console.log("=== PRUEBA 4: CARTA CORRECTA ===");

try {

    let c4 = new Carta(12, "t");
    c4.mostrarCarta();

} catch(e) {

    console.log(e.message);

}

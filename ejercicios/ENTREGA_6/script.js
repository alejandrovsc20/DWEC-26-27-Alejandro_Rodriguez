class Carta {
    constructor(numero, palo, robada = false) {
        this.numero = numero;
        this.palo = palo;
        this.robada = robada;
    }
}

class Baraja {
    constructor(tipo = "francesa") {
        this.cartas = [];

        if (tipo === "francesa") {
            // Orden: corazones, rombos, picas y tréboles.
            const palos = ["c", "r", "p", "t"];

            for (let palo of palos) {
                for (let numero = 1; numero <= 13; numero++) {
                    this.cartas.push(new Carta(numero, palo));
                }
            }
        } else if (tipo === "espanola") {
            const palos = ["oros", "copas", "espadas", "bastos"];

            for (let palo of palos) {
                for (let numero = 1; numero <= 12; numero++) {
                    this.cartas.push(new Carta(numero, palo));
                }
            }
        } else {
            throw new Error("Tipo de baraja no válido");
        }
    }

    // Devuelve una copia de la primera carta que no esté robada.
    robar() {
        for (let carta of this.cartas) {
            if (carta.robada === false) {
                carta.robada = true;

                return new Carta(carta.numero, carta.palo, true);
            }
        }

        return null; // No quedan cartas.
    }

    numCartas() {
        let contador = 0;

        for (let carta of this.cartas) {
            if (carta.robada === false) {
                contador++;
            }
        }

        return contador;
    }

    // Realiza tantos intercambios aleatorios como cartas tiene la baraja.
    barajar() {
        for (let i = 0; i < this.cartas.length; i++) {
            let posicion1 = Math.floor(Math.random() * this.cartas.length);
            let posicion2 = Math.floor(Math.random() * this.cartas.length);

            let auxiliar = this.cartas[posicion1];
            this.cartas[posicion1] = this.cartas[posicion2];
            this.cartas[posicion2] = auxiliar;
        }
    }

    cortar() {
        let posicion = Math.floor(Math.random() * (this.cartas.length - 1)) + 1;

        let primerBloque = this.cartas.slice(0, posicion);
        let segundoBloque = this.cartas.slice(posicion);

        this.cartas = segundoBloque.concat(primerBloque);
    }
}

let baraja = null;

const botonCrear = document.getElementById("crear");
const botonBarajar = document.getElementById("barajar");
const botonCortar = document.getElementById("cortar");
const botonRobar = document.getElementById("robar");

const cartasRestantes = document.getElementById("cartasRestantes");
const cartasRobadas = document.getElementById("cartasRobadas");
const mensaje = document.getElementById("mensaje");

function actualizarContador() {
    cartasRestantes.textContent = "Cartas restantes: " + baraja.numCartas();
    botonRobar.disabled = baraja.numCartas() === 0;
    botonBarajar.disabled = false;
    botonCortar.disabled = false;
}

function crearBaraja() {
    baraja = new Baraja("francesa");

    cartasRobadas.innerHTML = "";
    mensaje.textContent = "Se ha creado una baraja nueva y ordenada.";

    actualizarContador();
}

function mostrarCarta(carta) {
    const imagen = document.createElement("img");
    imagen.classList.add("carta-robada");
    imagen.src = "imagenes/" + carta.palo + carta.numero + ".jpg";
    imagen.alt = "Carta " + carta.numero + " del palo " + carta.palo;

    // Si una imagen no se encuentra, mostramos una alternativa textual.
    imagen.onerror = function () {
        const alternativa = document.createElement("div");
        alternativa.classList.add("carta-texto");
        alternativa.textContent = carta.numero + " - " + carta.palo;
        imagen.replaceWith(alternativa);
    };

    cartasRobadas.appendChild(imagen);
}

botonCrear.addEventListener("click", crearBaraja);

botonBarajar.addEventListener("click", function () {
    if (baraja === null) {
        mensaje.textContent = "Primero debes crear una baraja.";
        return;
    }

    baraja.barajar();
    mensaje.textContent = "La baraja se ha barajado.";
});

botonCortar.addEventListener("click", function () {
    if (baraja === null) {
        mensaje.textContent = "Primero debes crear una baraja.";
        return;
    }

    baraja.cortar();
    mensaje.textContent = "Se ha realizado un corte en la baraja.";
});

botonRobar.addEventListener("click", function () {
    if (baraja === null) {
        mensaje.textContent = "Primero debes crear una baraja.";
        return;
    }

    const carta = baraja.robar();

    if (carta === null) {
        mensaje.textContent = "Ya no quedan cartas en la baraja.";
        return;
    }

    mostrarCarta(carta);
    mensaje.textContent = "Has robado una carta.";
    actualizarContador();
});

botonBarajar.disabled = true;
botonCortar.disabled = true;
botonRobar.disabled = true;

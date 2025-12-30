class Sumatoria {
  constructor(base) {
    this.base = base;
    this.actual = 0;

    // Primera línea generada por el constructor
    console.log(`Base aleatoria: ${this.base}`);
    document.getElementById("sumatoria").innerText =
      `Base aleatoria: ${this.base}`;
  }

  sumar() {
    this.actual += this.base;

    console.log(`Resultado: ${this.actual}`);
    document.getElementById("sumatoria").innerText +=
      `\nResultado: ${this.actual}`;
  }
}

// Número aleatorio entre 1 y 10
const numeroBase = Math.floor(Math.random() * 10) + 1;

// Objeto Sumatoria
const sumatoria = new Sumatoria(numeroBase);

// Función para el botón
function ejecutarSumatoria() {
  sumatoria.sumar();
}


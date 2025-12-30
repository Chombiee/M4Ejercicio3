// Clase base que representa un producto genérico de Sony
class ProductoSony {

  // Constructor: se ejecuta al crear un objeto
  constructor(nombre, modelo, precio, categoria) {
    this.nombre = nombre;       // Nombre del producto
    this.modelo = modelo;       // Modelo del producto
    this.precio = precio;       // Precio del producto
    this.categoria = categoria; // Categoría del producto
  }

  // Método que muestra la información del producto en consola
  mostrarInfo() {
    console.log(`Producto: ${this.nombre}`);
    console.log(`Modelo: ${this.modelo}`);
    console.log(`Precio: $${this.precio}`);
    console.log(`Categoría: ${this.categoria}`);
  }
}

// Clase Televisor que hereda de ProductoSony
class Televisor extends ProductoSony {

  // Constructor del televisor
  constructor(nombre, modelo, precio, pulgadas) {
    // Llama al constructor de la clase padre
    super(nombre, modelo, precio, "Televisor");
    this.pulgadas = pulgadas; // Tamaño del televisor en pulgadas
  }

  // Método que muestra la información del televisor
  mostrarInfo() {
    super.mostrarInfo(); // Muestra la información base
    console.log(`Pulgadas: ${this.pulgadas}"`);
  }
}

// Clase Camara que hereda de ProductoSony
class Camara extends ProductoSony {

  // Constructor de la cámara
  constructor(nombre, modelo, precio, tipo) {
    super(nombre, modelo, precio, "Cámara");
    this.tipo = tipo; // Tipo de cámara (réflex, mirrorless, etc.)
  }

  // Método que muestra la información de la cámara
  mostrarInfo() {
    super.mostrarInfo();
    console.log(`Tipo: ${this.tipo}`);
  }
}

// Clase Consola que hereda de ProductoSony
class Consola extends ProductoSony {

  // Constructor de la consola
  constructor(nombre, modelo, precio) {
    super(nombre, modelo, precio, "Consola");
  }
}

// Creación de objetos (instancias)
const tv = new Televisor("Bravia", "XR-55", 899990, 55);
const camara = new Camara("Alpha", "A6400", 749990, "Mirrorless");
const consola = new Consola("PlayStation 5", "PS5", 649990);

// Mostrar información en consola
tv.mostrarInfo();
console.log("--------------");
camara.mostrarInfo();
console.log("--------------");
consola.mostrarInfo();

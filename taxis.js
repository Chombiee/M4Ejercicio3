// Clase padre
class Taxi {
  constructor(tipoVehiculo, licenciaConductor) {
    this.tipoVehiculo = tipoVehiculo;
    this.licenciaConductor = licenciaConductor;
  }

  mostrarInfo() {
    console.log(`Vehículo: ${this.tipoVehiculo}`);
    console.log(`Licencia: ${this.licenciaConductor}`);
  }
}

// Taxi Tradicional
class TaxiTradicional extends Taxi {
  constructor() {
    super("Auto con techo amarillo", "Licencia A1");
  }
}

// Taxi particular (Clase base)

class TaxiParticular extends Taxi {
  constructor(tipoAuto) {
    super(tipoAuto, "Licencia Clase B");
  }
}

// Taxi Express
class TaxiExpress extends TaxiParticular {
  constructor() {
    super("Auto típico");
  }
}

// Taxi Premium

class TaxiPremium extends TaxiParticular {
  constructor() {
    super("Auto de alta gama");
  }
}

// Taxi de carga
class TaxiCargo extends Taxi {
  constructor() {
    super("Vehículo de carga", "Licencia Clase B");
  }
}



const tradicional = new TaxiTradicional();
tradicional.mostrarInfo();

const express = new TaxiExpress();
express.mostrarInfo();

const premium = new TaxiPremium();
premium.mostrarInfo();

const cargo = new TaxiCargo();
cargo.mostrarInfo();

/**
 * VEHICLE INTERFACE
 * Contrato que todas las implementaciones de vehículos deben cumplir.
 * 
 * PRINCIPIOS SOLID:
 * - LSP: Todas las implementaciones son intercambiables
 * - ISP: Interfaz específica, solo métodos esenciales
 * - DIP: Código de alto nivel depende de esta abstracción
 */
export interface Vehicle {
  id: string;
  name: string;
  gas: number;
  isOn: boolean;
  config: VehicleConfig;
  startEngine(): void;
  stopEngine(): void;
  addGas(): void;
}

/**
 * VEHICLE CONFIGURATION
 * Contiene todas las propiedades configurables de un vehículo.
 * 
 * REQUISITO DE NEGOCIO:
 * 20+ propiedades por defecto, extensibles para futuros sprints.
 * Año debe calcularse automáticamente.
 */
export interface VehicleConfig {
  year: number;           // Calculado automáticamente (requisito)
  color: string;
  vin: string;
  brand: string;
  model: string;
  mileage: number;
  [key: string]: any;     // Permite extensión ilimitada (OCP)
}

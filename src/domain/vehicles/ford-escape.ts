import { Vehicle, VehicleConfig } from '../vehicle.interface';
import { randomUUID } from 'crypto';

/**
 * FORD ESCAPE - Entidad de Dominio
 * 
 * REQUISITO DE NEGOCIO:
 * Color: Red, Marca: Ford, Modelo: Escape
 * 
 * PRINCIPIOS SOLID APLICADOS:
 * - LSP (Liskov Substitution): Puede sustituir a Vehicle sin romper funcionalidad
 * - OCP (Open/Closed): Extendible sin modificar clase base Vehicle
 * - ISP (Interface Segregation): Implementa solo métodos necesarios
 * 
 * PATRÓN:
 * La configuración (incluyendo color rojo) se aplica en VehicleFactory
 * usando Strategy Pattern, no se hardcodea aquí (OCP)
 */
export class FordEscape implements Vehicle {
  id: string;
  name = 'Ford Escape';
  gas = 0;
  isOn = false;
  config: VehicleConfig;

  constructor(config: VehicleConfig) {
    this.id = randomUUID();
    this.config = config; // Recibe configuración con color rojo del Factory
  }

  startEngine() {
    // Regla de negocio: No se puede arrancar sin gasolina
    if (this.gas <= 0) throw new Error(`${this.name} needs gas`);
    this.isOn = true;
  }

  stopEngine() {
    this.isOn = false;
  }

  addGas() {
    this.gas += 10;
  }
}

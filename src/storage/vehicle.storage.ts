import { Injectable } from '@nestjs/common';
import { Vehicle } from '../domain/vehicle.interface';

/**
 * REPOSITORY PATTERN
 * Abstrae la lógica de persistencia de datos, permitiendo cambiar
 * la implementación sin afectar el resto del sistema (DIP).
 * 
 * RESTRICCIÓN DE PROYECTO:
 * Base de datos no está lista, por lo que se usa almacenamiento en memoria.
 * Cuando el esquema esté listo, se creará DatabaseVehicleStorage
 * implementando la misma interfaz (LSP - Liskov Substitution Principle).
 */
@Injectable()
export class VehicleStorage {
  // Map proporciona operaciones O(1) y es thread-safe en Node.js event loop
  private vehicles = new Map<string, Vehicle>();

  /**
   * Agrega un vehículo al storage
   */
  add(vehicle: Vehicle): void {
    this.vehicles.set(vehicle.id, vehicle);
  }

  /**
   * Busca un vehículo por su ID
   */
  findById(id: string): Vehicle | undefined {
    return this.vehicles.get(id);
  }

  /**
   * Retorna todos los vehículos almacenados
   */
  getAll(): Vehicle[] {
    return Array.from(this.vehicles.values());
  }
}

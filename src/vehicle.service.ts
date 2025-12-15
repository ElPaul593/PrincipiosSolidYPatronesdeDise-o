import { Injectable, NotFoundException } from '@nestjs/common';
import { VehicleFactory } from './factories/vehicle.factory';
import { VehicleStorage } from './storage/vehicle.storage';
import { Vehicle } from './domain/vehicle.interface';

/**
 * SERVICE LAYER PATTERN (FACADE)
 * Encapsula la lógica de negocio, coordinando Factory y Storage.
 * 
 * PRINCIPIOS SOLID APLICADOS:
 * - SRP: Solo responsable de lógica de negocio, no maneja HTTP ni persistencia
 * - DIP: Depende de abstracciones (interfaces) no de implementaciones concretas
 * - OCP: Abierto para extensión (nuevos métodos) cerrado para modificación
 * 
 * PROBLEMA RESUELTO:
 * El controlador original violaba SRP al contener lógica de negocio.
 * Ahora los controladores solo manejan HTTP y delegan a este servicio.
 */
@Injectable()
export class VehicleService {
  /**
   * DEPENDENCY INJECTION
   * Las dependencias se inyectan por constructor (no se crean con 'new')
   * Esto permite testing con mocks y elimina acoplamiento fuerte
   */
  constructor(
    private factory: VehicleFactory,
    private storage: VehicleStorage
  ) {}

  /**
   * Crea un vehículo usando el Factory y lo persiste en Storage
   */
  addVehicle(type: string): Vehicle {
    const vehicle = this.factory.create(type);
    this.storage.add(vehicle);
    return vehicle;
  }

  /**
   * Arranca el motor de un vehículo (valida existencia y gasolina)
   */
  startEngine(id: string): void {
    const vehicle = this.findVehicle(id);
    vehicle.startEngine(); // Puede lanzar error si no hay gasolina
  }

  /**
   * Detiene el motor de un vehículo
   */
  stopEngine(id: string): void {
    const vehicle = this.findVehicle(id);
    vehicle.stopEngine();
  }

  /**
   * Agrega gasolina a un vehículo (10 galones por defecto)
   */
  addGas(id: string): void {
    const vehicle = this.findVehicle(id);
    vehicle.addGas();
  }

  /**
   * Retorna todos los vehículos almacenados
   */
  getAllVehicles(): Vehicle[] {
    return this.storage.getAll();
  }

  /**
   * Método privado para buscar vehículos con manejo de errores
   */
  private findVehicle(id: string): Vehicle {
    const vehicle = this.storage.findById(id);
    if (!vehicle) throw new NotFoundException(`Vehicle ${id} not found`);
    return vehicle;
  }
}

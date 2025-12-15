import { Injectable } from '@nestjs/common';
import { Vehicle } from '../domain/vehicle.interface';
import { FordMustang } from '../domain/vehicles/ford-mustang';
import { FordExplorer } from '../domain/vehicles/ford-explorer';
import { FordEscape } from '../domain/vehicles/ford-escape';
import { createDefaultConfig } from '../config/vehicle.config';

/**
 * FACTORY METHOD PATTERN
 * Centraliza la creación de vehículos, permitiendo agregar nuevos modelos
 * sin modificar el código cliente (principio Open/Closed - OCP)
 */
@Injectable()
export class VehicleFactory {
  /**
   * Crea instancias de vehículos según el tipo especificado
   * @param type - Tipo de vehículo a crear (mustang, explorer, escape)
   * @returns Instancia de Vehicle con configuración por defecto aplicada
   */
  create(type: string): Vehicle {
    switch (type.toLowerCase()) {
      case 'mustang':
        return new FordMustang(createDefaultConfig({ model: 'Mustang' }));
      
      case 'explorer':
        return new FordExplorer(createDefaultConfig({ model: 'Explorer' }));
      
      case 'escape':
        // Requisito de negocio: Ford Escape debe ser de color rojo
        return new FordEscape(createDefaultConfig({ 
          model: 'Escape',
          color: 'Red'
        }));
      
      default:
        throw new Error(`Unknown vehicle type: ${type}`);
    }
  }
}

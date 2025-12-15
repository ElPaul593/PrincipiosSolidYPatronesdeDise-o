import { VehicleConfig } from '../domain/vehicle.interface';
import { randomUUID } from 'crypto';

/**
 * STRATEGY PATTERN
 * Centraliza la estrategia de configuración por defecto de vehículos.
 * Permite extender propiedades sin modificar código existente (OCP).
 * 
 * REQUISITOS DE NEGOCIO:
 * - Año actual automático (sin intervención manual)
 * - 20+ propiedades por defecto extensibles
 * - Parámetro 'overrides' permite personalizar configuración específica
 */
export const createDefaultConfig = (overrides: Partial<VehicleConfig> = {}): VehicleConfig => {
  // Calcula automáticamente el año actual (requisito de negocio)
  const year = new Date().getFullYear();
  
  return {
    // Propiedades obligatorias
    year,
    color: 'Black',
    vin: `VIN-${year}-${randomUUID().substring(0, 8).toUpperCase()}`,
    brand: 'Ford',
    model: 'Unknown',
    mileage: 0,
    
    // 20+ propiedades extensibles (requisito para futuros sprints)
    warrantyYears: 3,
    engineType: 'V6',
    horsePower: 300,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    fuelEfficiency: 25.5,
    seatingCapacity: 5,
    
    // Spread operator permite sobrescribir propiedades específicas
    ...overrides
  };
};

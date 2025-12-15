import { Module } from '@nestjs/common';
import { VehicleController } from './vehicle.controller';
import { VehicleService } from './vehicle.service';
import { VehicleFactory } from './factories/vehicle.factory';
import { VehicleStorage } from './storage/vehicle.storage';
import { HomeController } from './home.controller';

/**
 * DEPENDENCY INJECTION CONTAINER
 * NestJS IoC Container gestiona el ciclo de vida de todos los componentes.
 * 
 * PRINCIPIO DIP (Dependency Inversion Principle):
 * Los módulos de alto nivel (Controllers) no dependen de módulos de bajo nivel,
 * ambos dependen de abstracciones. El container inyecta dependencias automáticamente.
 * 
 * BENEFICIOS:
 * - Elimina acoplamiento fuerte (no hay 'new' en controllers)
 * - Facilita testing (se pueden inyectar mocks)
 * - Gestión automática de singletons thread-safe
 */
@Module({
  // Controladores que manejan peticiones HTTP
  controllers: [VehicleController, HomeController],
  
  // Providers registrados como singletons (una instancia compartida)
  providers: [VehicleService, VehicleFactory, VehicleStorage],
})
export class VehicleModule {}

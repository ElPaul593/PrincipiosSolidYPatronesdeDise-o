import { Vehicle, VehicleConfig } from '../vehicle.interface';
import { randomUUID } from 'crypto';

export class FordExplorer implements Vehicle {
  id: string;
  name = 'Ford Explorer';
  gas = 0;
  isOn = false;
  config: VehicleConfig;

  constructor(config: VehicleConfig) {
    this.id = randomUUID();
    this.config = config;
  }

  startEngine() {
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

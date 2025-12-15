import { Controller, Get, Post, Body, Param, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { VehicleService } from './vehicle.service';

@ApiTags('vehicles')
@Controller('api/vehicles')
export class VehicleController {
  constructor(private service: VehicleService) {}

  @Get()
  @ApiOperation({ summary: 'Get all vehicles' })
  getAll() {
    const vehicles = this.service.getAllVehicles();
    return vehicles.map(v => ({
      id: v.id,
      name: v.name,
      gas: v.gas,
      isOn: v.isOn,
      config: v.config
    }));
  }

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Add vehicle (Mustang/Explorer/Escape)' })
  add(@Body() dto: { type: string }) {
    const vehicle = this.service.addVehicle(dto.type);
    return {
      id: vehicle.id,
      name: vehicle.name,
      gas: vehicle.gas,
      isOn: vehicle.isOn,
      config: vehicle.config
    };
  }

  @Post(':id/start')
  @ApiOperation({ summary: 'Start engine' })
  start(@Param('id') id: string) {
    this.service.startEngine(id);
    return { message: 'Engine started' };
  }

  @Post(':id/stop')
  @ApiOperation({ summary: 'Stop engine' })
  stop(@Param('id') id: string) {
    this.service.stopEngine(id);
    return { message: 'Engine stopped' };
  }

  @Post(':id/gas')
  @ApiOperation({ summary: 'Add gas' })
  gas(@Param('id') id: string) {
    this.service.addGas(id);
    return { message: 'Gas added' };
  }
}

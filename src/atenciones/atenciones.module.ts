import { Module } from '@nestjs/common';
import { AtencionesMapper } from '../utils/atenciones-mapper.js';
import { AtencionesController } from './atenciones.controller.js';
import { AtencionesService } from './atenciones.service.js';

@Module({
  controllers: [AtencionesController],
  providers: [AtencionesService, AtencionesMapper],
})
export class AtencionesModule {}

import { Controller, Get, Param } from '@nestjs/common';
import { Atencion } from '../dto/atencion.js';
import { AtencionesMapper } from '../utils/atenciones-mapper.js';
import { AtencionesService } from './atenciones.service.js';

@Controller('atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly mapper: AtencionesMapper,
  ) {}

  @Get()
  async getAtenciones(): Promise<Atencion[]> {
    const atencionesApi = await this.atencionesService.getAtenciones();
    return atencionesApi.map((item) => this.mapper.toAtencion(item));
  }

  @Get(':id')
  async getAtencionById(@Param('id') id: string): Promise<Atencion> {
    const atencionApi = await this.atencionesService.getAtencionById(id);
    return this.mapper.toAtencion(atencionApi);
  }
}

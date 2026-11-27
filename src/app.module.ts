import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AtencionesModule } from './atenciones/atenciones.module.js';

@Module({
  imports: [AtencionesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Injectable } from '@nestjs/common';
import { Atencion } from '../dto/atencion.js';
import { AtencionApi } from '../dto/atencion-api.js';

@Injectable()
export class AtencionesMapper {
  public toAtencion(api: AtencionApi): Atencion {
    const atencion = new Atencion();

    atencion.id = api.id;
    atencion.paciente = this.formatearNombre(
      api.pacienteNombre,
      api.pacienteApellido,
    );
    atencion.medico = this.formatearNombre(
      api.medicoNombre,
      api.medicoApellido,
    );
    atencion.especialidad = (api.especialidad ?? '').toLowerCase();
    atencion.fechaHora = api.fechaHora;
    atencion.prevision = api.prevision;
    atencion.copago = this.calcularCopago(api.prevision, api.valorConsulta);
    atencion.estado = api.estado;

    return atencion;
  }

  private formatearNombre(nombre?: string, apellido?: string): string {
    const nom = (nombre ?? '').trim();
    const ape = (apellido ?? '').trim();
    if (!nom) return ape;
    if (!ape) return `${nom.charAt(0).toUpperCase()}.`;
    return `${nom.charAt(0).toUpperCase()}. ${ape}`;
  }

  private calcularCopago(prevision?: string, valorConsulta = 0): number {
    const prev = (prevision ?? '').toUpperCase().trim();
    if (prev === 'FONASA') {
      return Math.round(valorConsulta * 0.2);
    }
    if (prev === 'ISAPRE') {
      return Math.round(valorConsulta * 0.3);
    }
    return valorConsulta;
  }
}

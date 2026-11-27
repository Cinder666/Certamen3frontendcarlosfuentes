import { Atencion } from '../dto/atencion.js';
import { AtencionApi } from '../dto/atencion-api.js';
export declare class AtencionesMapper {
    toAtencion(api: AtencionApi): Atencion;
    private formatearNombre;
    private calcularCopago;
}

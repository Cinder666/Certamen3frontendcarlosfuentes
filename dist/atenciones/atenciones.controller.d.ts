import { Atencion } from '../dto/atencion.js';
import { AtencionesService } from './atenciones.service.js';
export declare class AtencionesController {
    private readonly atencionesService;
    private readonly mapper;
    constructor(atencionesService: AtencionesService);
    getAtenciones(): Promise<Atencion[]>;
    getAtencionById(id: string): Promise<Atencion>;
}

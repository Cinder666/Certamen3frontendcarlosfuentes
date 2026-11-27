import { AtencionApi } from '../dto/atencion-api.js';
export declare class AtencionesService {
    private readonly baseUrl;
    getAtenciones(): Promise<AtencionApi[]>;
    getAtencionById(id: string): Promise<AtencionApi>;
}

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, InternalServerErrorException, NotFoundException, } from '@nestjs/common';
import axios from 'axios';
let AtencionesService = class AtencionesService {
    baseUrl = process.env.MOCKOON_BASE_URL ?? 'http://localhost:3001/api/atenciones';
    async getAtenciones() {
        try {
            const response = await axios.get(this.baseUrl);
            return response.data;
        }
        catch {
            throw new InternalServerErrorException('Error al obtener las atenciones desde el servidor central');
        }
    }
    async getAtencionById(id) {
        try {
            const response = await axios.get(`${this.baseUrl}/${encodeURIComponent(id)}`);
            return response.data;
        }
        catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                throw new NotFoundException(`Atención médica ${id} no encontrada`);
            }
            throw new InternalServerErrorException('Error al consultar la atención en el servidor central');
        }
    }
};
AtencionesService = __decorate([
    Injectable()
], AtencionesService);
export { AtencionesService };
//# sourceMappingURL=atenciones.service.js.map
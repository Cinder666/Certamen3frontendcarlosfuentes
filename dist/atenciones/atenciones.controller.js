var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Get, Param } from '@nestjs/common';
import { AtencionesMapper } from '../utils/atenciones-mapper.js';
import { AtencionesService } from './atenciones.service.js';
let AtencionesController = class AtencionesController {
    atencionesService;
    mapper = new AtencionesMapper();
    constructor(atencionesService) {
        this.atencionesService = atencionesService;
    }
    async getAtenciones() {
        const atencionesApi = await this.atencionesService.getAtenciones();
        return atencionesApi.map((item) => this.mapper.toAtencion(item));
    }
    async getAtencionById(id) {
        const atencionApi = await this.atencionesService.getAtencionById(id);
        return this.mapper.toAtencion(atencionApi);
    }
};
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AtencionesController.prototype, "getAtenciones", null);
__decorate([
    Get(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AtencionesController.prototype, "getAtencionById", null);
AtencionesController = __decorate([
    Controller('atenciones'),
    __metadata("design:paramtypes", [AtencionesService])
], AtencionesController);
export { AtencionesController };
//# sourceMappingURL=atenciones.controller.js.map
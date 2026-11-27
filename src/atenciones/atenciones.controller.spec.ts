import { Test, TestingModule } from '@nestjs/testing';
import { AtencionApi } from '../dto/atencion-api.js';
import { AtencionesMapper } from '../utils/atenciones-mapper.js';
import { AtencionesController } from './atenciones.controller.js';
import { AtencionesService } from './atenciones.service.js';

describe('AtencionesController', () => {
  let controller: AtencionesController;
  const mockService = {
    getAtenciones: vi.fn(),
    getAtencionById: vi.fn(),
  };

  const sampleApi: AtencionApi = {
    id: 'AT-101',
    pacienteRut: '19876543-2',
    pacienteNombre: 'Constanza',
    pacienteApellido: 'Valenzuela',
    medicoNombre: 'Roberto',
    medicoApellido: 'Munoz',
    especialidad: 'CARDIOLOGIA',
    fechaHora: '2026-12-01T09:30:00Z',
    prevision: 'FONASA',
    valorConsulta: 45000,
    estado: 'CONFIRMADA',
    boxAtencion: 'Box 304 - Piso 3',
    observacionesInternas: 'Observación confidencial',
    sucursal: 'Clínica Viña del Mar',
    codigoArancelario: 'CARD-01-FON',
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AtencionesController],
      providers: [
        AtencionesMapper,
        { provide: AtencionesService, useValue: mockService },
      ],
    }).compile();

    controller = module.get<AtencionesController>(AtencionesController);
  });

  it('maps list of atenciones to BFF DTO', async () => {
    mockService.getAtenciones.mockResolvedValue([sampleApi]);

    const result = await controller.getAtenciones();

    expect(result).toEqual([
      {
        id: 'AT-101',
        paciente: 'C. Valenzuela',
        medico: 'R. Munoz',
        especialidad: 'cardiologia',
        fechaHora: '2026-12-01T09:30:00Z',
        prevision: 'FONASA',
        copago: 9000,
        estado: 'CONFIRMADA',
      },
    ]);
  });

  it('maps single atencion to BFF DTO', async () => {
    mockService.getAtencionById.mockResolvedValue(sampleApi);

    const result = await controller.getAtencionById('AT-101');

    expect(mockService.getAtencionById).toHaveBeenCalledWith('AT-101');
    expect(result.copago).toBe(9000);
    expect(result.paciente).toBe('C. Valenzuela');
  });
});

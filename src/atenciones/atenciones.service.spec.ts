import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import axios, { AxiosError, AxiosHeaders } from 'axios';
import { AtencionApi } from '../dto/atencion-api.js';
import { AtencionesService } from './atenciones.service.js';

describe('AtencionesService', () => {
  let service: AtencionesService;

  const mockItem: AtencionApi = {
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
    observacionesInternas: 'Paciente con antecedentes de hipertensión arterial',
    sucursal: 'Clínica Viña del Mar',
    codigoArancelario: 'CARD-01-FON',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AtencionesService],
    }).compile();

    service = module.get<AtencionesService>(AtencionesService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the list of atenciones from upstream', async () => {
    const getSpy = vi
      .spyOn(axios, 'get')
      .mockResolvedValue({ data: [mockItem] });

    const result = await service.getAtenciones();

    expect(getSpy).toHaveBeenCalledWith('http://localhost:3001/api/atenciones');
    expect(result).toEqual([mockItem]);
  });

  it('throws InternalServerErrorException when upstream fails on list', async () => {
    vi.spyOn(axios, 'get').mockRejectedValue(new Error('ECONNREFUSED'));

    await expect(service.getAtenciones()).rejects.toThrow(
      InternalServerErrorException,
    );
  });

  it('returns a single atencion by id', async () => {
    const getSpy = vi
      .spyOn(axios, 'get')
      .mockResolvedValue({ data: mockItem });

    const result = await service.getAtencionById('AT-101');

    expect(getSpy).toHaveBeenCalledWith(
      'http://localhost:3001/api/atenciones/AT-101',
    );
    expect(result).toEqual(mockItem);
  });

  it('throws NotFoundException when upstream returns 404', async () => {
    const headers = new AxiosHeaders();
    const axios404 = new AxiosError(
      'Not Found',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        status: 404,
        statusText: 'Not Found',
        headers,
        config: { headers },
        data: { statusCode: 404, message: 'Atención médica no encontrada' },
      },
    );
    vi.spyOn(axios, 'get').mockRejectedValue(axios404);

    await expect(service.getAtencionById('AT-999')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('throws InternalServerErrorException when upstream is down on detail', async () => {
    vi.spyOn(axios, 'get').mockRejectedValue(new Error('ECONNREFUSED'));

    await expect(service.getAtencionById('AT-101')).rejects.toThrow(
      InternalServerErrorException,
    );
  });
});

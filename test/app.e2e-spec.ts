import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import axios, { AxiosError, AxiosHeaders } from 'axios';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { AtencionApi } from './../src/dto/atencion-api.js';

describe('Atenciones BFF (e2e)', () => {
  let app: INestApplication<App>;

  const sampleList: AtencionApi[] = [
    {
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
    },
    {
      id: 'AT-102',
      pacienteRut: '17654321-K',
      pacienteNombre: 'Diego',
      pacienteApellido: 'Martinez',
      medicoNombre: 'Camila',
      medicoApellido: 'Fernandez',
      especialidad: 'TRAUMATOLOGIA',
      fechaHora: '2026-12-01T11:00:00Z',
      prevision: 'ISAPRE',
      valorConsulta: 60000,
      estado: 'PENDIENTE',
      boxAtencion: 'Box 102 - Piso 1',
      observacionesInternas: 'Revisión radiografía de tobillo izquierdo',
      sucursal: 'Centro Médico Reñaca',
      codigoArancelario: 'TRAUM-04-ISA',
    },
    {
      id: 'AT-103',
      pacienteRut: '20123456-7',
      pacienteNombre: 'Valentina',
      pacienteApellido: 'Rivas',
      medicoNombre: 'Matias',
      medicoApellido: 'Sepulveda',
      especialidad: 'PEDIATRIA',
      fechaHora: '2026-12-01T14:15:00Z',
      prevision: 'PARTICULAR',
      valorConsulta: 50000,
      estado: 'REALIZADA',
      boxAtencion: 'Box 208 - Piso 2',
      observacionesInternas: 'Control de niño sano 4 años',
      sucursal: 'Clínica Viña del Mar',
      codigoArancelario: 'PED-02-PART',
    },
  ];

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableCors();
    await app.init();
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/atenciones (GET) returns transformed list with 200 OK', async () => {
    vi.spyOn(axios, 'get').mockResolvedValue({ data: sampleList });

    const res = await request(app.getHttpServer())
      .get('/atenciones')
      .expect(200);

    expect(res.body).toEqual([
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
      {
        id: 'AT-102',
        paciente: 'D. Martinez',
        medico: 'C. Fernandez',
        especialidad: 'traumatologia',
        fechaHora: '2026-12-01T11:00:00Z',
        prevision: 'ISAPRE',
        copago: 18000,
        estado: 'PENDIENTE',
      },
      {
        id: 'AT-103',
        paciente: 'V. Rivas',
        medico: 'M. Sepulveda',
        especialidad: 'pediatria',
        fechaHora: '2026-12-01T14:15:00Z',
        prevision: 'PARTICULAR',
        copago: 50000,
        estado: 'REALIZADA',
      },
    ]);
  });

  it('/atenciones/AT-101 (GET) returns transformed detail with 200 OK', async () => {
    vi.spyOn(axios, 'get').mockResolvedValue({ data: sampleList[0] });

    const res = await request(app.getHttpServer())
      .get('/atenciones/AT-101')
      .expect(200);

    expect(res.body).toEqual({
      id: 'AT-101',
      paciente: 'C. Valenzuela',
      medico: 'R. Munoz',
      especialidad: 'cardiologia',
      fechaHora: '2026-12-01T09:30:00Z',
      prevision: 'FONASA',
      copago: 9000,
      estado: 'CONFIRMADA',
    });
  });

  it('/atenciones/AT-999 (GET) returns 404 Not Found when upstream returns 404', async () => {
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

    await request(app.getHttpServer())
      .get('/atenciones/AT-999')
      .expect(404);
  });

  it('/atenciones (GET) returns 500 Internal Server Error when upstream is down', async () => {
    vi.spyOn(axios, 'get').mockRejectedValue(new Error('ECONNREFUSED'));

    await request(app.getHttpServer())
      .get('/atenciones')
      .expect(500);
  });
});

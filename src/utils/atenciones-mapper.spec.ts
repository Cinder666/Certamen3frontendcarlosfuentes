import { AtencionApi } from '../dto/atencion-api.js';
import { AtencionesMapper } from './atenciones-mapper.js';

describe('AtencionesMapper', () => {
  const mapper = new AtencionesMapper();

  const makeApiItem = (overrides: Partial<AtencionApi> = {}): AtencionApi => ({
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
    ...overrides,
  });

  it('transforms and reduces fields while calculating FONASA 20% copay', () => {
    const result = mapper.toAtencion(makeApiItem());

    expect(result).toEqual({
      id: 'AT-101',
      paciente: 'C. Valenzuela',
      medico: 'R. Munoz',
      especialidad: 'cardiologia',
      fechaHora: '2026-12-01T09:30:00Z',
      prevision: 'FONASA',
      copago: 9000,
      estado: 'CONFIRMADA',
    });

    expect(result).not.toHaveProperty('pacienteRut');
    expect(result).not.toHaveProperty('boxAtencion');
    expect(result).not.toHaveProperty('observacionesInternas');
    expect(result).not.toHaveProperty('sucursal');
    expect(result).not.toHaveProperty('codigoArancelario');
    expect(result).not.toHaveProperty('valorConsulta');
  });

  it('calculates ISAPRE 30% copay and lowercases specialty', () => {
    const result = mapper.toAtencion(
      makeApiItem({
        id: 'AT-102',
        pacienteNombre: 'Diego',
        pacienteApellido: 'Martinez',
        medicoNombre: 'Camila',
        medicoApellido: 'Fernandez',
        especialidad: 'TRAUMATOLOGIA',
        prevision: 'ISAPRE',
        valorConsulta: 60000,
        estado: 'PENDIENTE',
      }),
    );

    expect(result.paciente).toBe('D. Martinez');
    expect(result.medico).toBe('C. Fernandez');
    expect(result.especialidad).toBe('traumatologia');
    expect(result.copago).toBe(18000);
  });

  it('calculates PARTICULAR 100% copay', () => {
    const result = mapper.toAtencion(
      makeApiItem({
        id: 'AT-103',
        prevision: 'PARTICULAR',
        valorConsulta: 50000,
        especialidad: 'PEDIATRIA',
      }),
    );

    expect(result.especialidad).toBe('pediatria');
    expect(result.copago).toBe(50000);
  });
});

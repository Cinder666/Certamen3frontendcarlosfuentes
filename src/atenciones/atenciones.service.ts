import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApi } from '../dto/atencion-api.js';

@Injectable()
export class AtencionesService {
  private readonly baseUrl =
    process.env.MOCKOON_BASE_URL ?? 'http://localhost:3001/api/atenciones';

  async getAtenciones(): Promise<AtencionApi[]> {
    try {
      const response = await axios.get<AtencionApi[]>(this.baseUrl);
      return response.data;
    } catch {
      throw new InternalServerErrorException(
        'Error al obtener las atenciones desde el servidor central',
      );
    }
  }

  async getAtencionById(id: string): Promise<AtencionApi> {
    try {
      const response = await axios.get<AtencionApi>(
        `${this.baseUrl}/${encodeURIComponent(id)}`,
      );
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException(`Atención médica ${id} no encontrada`);
      }
      throw new InternalServerErrorException(
        'Error al consultar la atención en el servidor central',
      );
    }
  }
}

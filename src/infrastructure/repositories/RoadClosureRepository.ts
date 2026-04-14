
import { IRoadClosureRepository } from '../../domain/repositories/IRoadClosureRepository';
import { RoadClosure } from '../../domain/entities/RoadClosure';
import { RoadClosureApi } from '../api/RoadClosureApi';
import { RoadClosureMapper } from '../mappers/RoadClosureMapper';

export class RoadClosureRepository implements IRoadClosureRepository {
  constructor(private api: RoadClosureApi) {}

  async getAll(): Promise<RoadClosure[]> {
    const closures = await this.api.fetchClosures();

    return closures.map((closure) =>
      RoadClosureMapper.fromApi(closure)
    );
  }

  async getActive(): Promise<RoadClosure[]> {
    const closures = await this.getAll();

    return closures.filter((closure) => closure.active);
  }
}
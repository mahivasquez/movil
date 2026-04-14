import { RoadClosure } from '../../domain/entities/RoadClosure';

export class RoadClosureMapper {
  static fromApi(data: any): RoadClosure {
    return {
      id: String(data.id),
      title: data.title,
      description: data.description,
      latitude: Number(data.latitude),
      longitude: Number(data.longitude),
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate),
      zone: data.zone,
      active: data.active,
    };
  }
}
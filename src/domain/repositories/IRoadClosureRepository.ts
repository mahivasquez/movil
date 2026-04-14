import { RoadClosure } from '../entities/RoadClosure';

export interface IRoadClosureRepository {
  getAll(): Promise<RoadClosure[]>;
  getActive(): Promise<RoadClosure[]>;
}
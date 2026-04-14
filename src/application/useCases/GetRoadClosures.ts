import { IRoadClosureRepository } from '../../domain/repositories/IRoadClosureRepository';

export class GetRoadClosures {
  constructor(private repository: IRoadClosureRepository) {}

  async execute() {
    return this.repository.getAll();
  }
}
import { IRoadClosureRepository } from '../../domain/repositories/IRoadClosureRepository';

export class GetActiveRoadClosures {
  constructor(private repository: IRoadClosureRepository) {}

  async execute() {
    return this.repository.getActive();
  }
}
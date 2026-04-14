import { useState } from 'react';
import { FirebaseRoadClosureRepository } from '../../infrastructure/repositories/FirebaseRoadClosureRepository';
import { CreateRoadClosure } from '../../application/useCases/CreateRoadClosure';
import { RoadClosure } from '../../domain/entities/RoadClosure';

export function useReportClosureViewModel() {
  const [description, setDescription] = useState('');

  async function submit() {
    const repository = new FirebaseRoadClosureRepository();
    const createRoadClosure = new CreateRoadClosure(repository);

    const newClosure = new RoadClosure(
      Date.now().toString(),
      'Nuevo cierre reportado',
      description,
      7.8939,
      -72.5078
    );

    await createRoadClosure.execute(newClosure);
  }

  return {
    description,
    setDescription,
    submit,
  };
}
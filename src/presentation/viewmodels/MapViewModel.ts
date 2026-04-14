import { useEffect, useState } from 'react';
import { GetActiveRoadClosures } from '../../application/useCases/GetActiveRoadClosures';
import { RoadClosureApi } from '../../infrastructure/api/RoadClosureApi';
import { RoadClosureRepository } from '../../infrastructure/repositories/RoadClosureRepository';
import { ExpoLocationService } from '../../infrastructure/location/ExpoLocationService';
import { GetCurrentLocation } from '../../application/useCases/GetCurrentLocation';
import { RoadClosure } from '../../domain/entities/RoadClosure';

export function useMapViewModel() {
  const [closures, setClosures] = useState<RoadClosure[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<any>(null);

   useEffect(() => {
    const load = async () => {
      try {
        const locationService = new ExpoLocationService();
        const getCurrentLocation = new GetCurrentLocation(locationService);
        const currentLocation = await getCurrentLocation.execute();
        setLocation(currentLocation);
        const api = new RoadClosureApi();
        const repository = new RoadClosureRepository(api);
        const useCase = new GetActiveRoadClosures(repository);

        const data = await useCase.execute();
        setClosures(data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return {
  location,
  closures,
  loading,
  error,
};
}
export interface RoadClosure {
  id: string;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  startDate: Date;
  endDate: Date;
  zone: string;
  active: boolean;
}
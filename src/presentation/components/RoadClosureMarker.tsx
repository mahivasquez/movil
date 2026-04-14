import React from 'react';
import { Marker } from 'react-native-maps';

type Props = {
  closure: {
    id: string;
    title: string;
    description: string;
    latitude: number;
    longitude: number;
  };
};

export function RoadClosureMarker({ closure }: Props) {
  return (
    <Marker
      coordinate={{
        latitude: closure.latitude,
        longitude: closure.longitude,
      }}
      title={closure.title}
      description={closure.description}
      pinColor="red"
    />
  );
}
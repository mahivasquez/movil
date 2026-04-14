import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import MapView from 'react-native-maps';

import { useMapViewModel } from '../viewmodels/MapViewModel';
import { RoadClosureMarker } from '../components/RoadClosureMarker';
import { ReportButton } from '../components/ReportButton';

export default function MapScreen({ navigation }: any) {
  const { location, closures, loading, error } = useMapViewModel();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
        showsUserLocation
      >
        {closures.map((closure: any) => (
          <RoadClosureMarker
            key={closure.id}
            closure={closure}
          />
        ))}
      </MapView>

      <ReportButton
        onPress={() => navigation.navigate('Reportar')}
      />
    </View>
  );
}
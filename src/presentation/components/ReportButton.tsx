import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

type Props = {
  onPress: () => void;
};

export function ReportButton({ onPress }: Props) {
  return (
    <View style={styles.container}>
      <Button title="Reportar cierre" onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
});
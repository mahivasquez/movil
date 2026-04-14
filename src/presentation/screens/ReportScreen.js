import React from 'react';
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from 'react-native';

import { useReportClosureViewModel } from '../viewmodels/useReportClosureViewModel';

export default function ReportScreen({ navigation }) {
  // Datos y acciones que vienen del ViewModel
  const {
    description,
    setDescription,
    submit,
  } = useReportClosureViewModel();

  // Función que se ejecuta al presionar "Enviar reporte"
  async function handleSubmit() {
    // Guarda el nuevo cierre vial
    await submit();

    // Muestra mensaje de éxito
    Alert.alert(
      'Reporte enviado',
      'Gracias por contribuir',
    );

    // Regresa a la pantalla anterior
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Descripción del cierre..."
        value={description}
        onChangeText={setDescription}
        style={styles.input}
        multiline
      />

      <Button
        title="Enviar reporte"
        onPress={handleSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    minHeight: 100,
    textAlignVertical: 'top',
  },
});
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const ConfigScreen = ({ navigation }) => {
  
  const limpiarStackYSalir = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Inicio' }],
    });
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Configuración General</Text>
      <Text style={styles.subtitulo}>Modificaciones internas del sistema</Text>
      <Pressable 
        style={[styles.boton, styles.botonGris]}
        onPress={limpiarStackYSalir}
      >
        <Text style={styles.botonTexto}>Salir y volver al inicio</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitulo: { fontSize: 16, marginBottom: 30, textAlign: 'center' },
  boton: { paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10 },
  botonGris: { backgroundColor: '#64748B' },
  botonTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', textTransform: 'uppercase' }
});

export default ConfigScreen;
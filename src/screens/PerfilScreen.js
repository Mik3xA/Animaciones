import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const PerfilScreen = ({ navigation }) => {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Área de usuario</Text>
      <Text style={styles.subtitulo}>Aquí puedes gestionar tus datos</Text>
      
      {/* Segundo paso del stack: Ajustes del sistema */}
      <Pressable 
        style={[styles.boton, styles.botonVerde]}
        onPress={() => navigation.navigate('Configuracion')}
      >
        <Text style={styles.botonTexto}>Ajustes del sistema</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
    contenedor: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC', padding: 20 },
    titulo: { fontSize: 26, fontWeight: 'bold', color: '#0F172A', marginBottom: 10 },
    subtitulo: { fontSize: 16, color: '#475569', marginBottom: 30, textAlign: 'center' },
    boton: { paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10 },
    botonVerde: { backgroundColor: '#10B981' },
    botonTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', textTransform: 'uppercase' }
});

export default PerfilScreen;
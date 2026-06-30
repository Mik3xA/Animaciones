import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

const DATA = [
  { titulo: 'Nucleo de Tareas', data: ['Fase Transpilacion', 'Compilacion Nativa'] }
];

const Animaciones4 = () => {
  const [animacion] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(animacion, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const interpolacion = animacion.interpolate({
    inputRange: [0, 1],
    outputRange: ['-8deg', '0deg']
  });

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.subtitulo}>Componente SectionList (Neon Purple)</Text>
      <Animated.SectionList
        sections={DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.texto}>{item}</Text>
          </View>
        )}
        renderSectionHeader={({ section: { titulo } }) => (
          <Text style={styles.header}>{titulo}</Text>
        )}
        style={{ transform: [{ rotate: interpolacion }] }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#131A2A',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#8B5CF6',
    elevation: 8,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  subtitulo: {
    fontSize: 13,
    fontWeight: '800',
    color: '#8B5CF6',
    marginBottom: 15,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textAlign: 'center'
  },
  item: {
    backgroundColor: '#0F1422',
    padding: 12,
    marginVertical: 5,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#8B5CF6'
  },
  header: {
    fontSize: 12,
    fontWeight: '900',
    color: '#A78BFA',
    paddingVertical: 6,
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  texto: {
    color: '#CBD5E1',
    fontSize: 14,
    fontWeight: '600'
  }
});

export default Animaciones4;
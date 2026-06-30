import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet, View, Text } from 'react-native';

const Animaciones1 = () => {
  const [opacidad] = useState(new Animated.Value(0));
  const [escala] = useState(new Animated.Value(0.4));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacidad, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(escala, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.subtitulo}>Componente Image (Neon Cyan)</Text>
      <Animated.Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={[styles.imagen, { opacity: opacidad, transform: [{ scale: escala }] }]}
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
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#06B6D4',
    elevation: 8,
    shadowColor: '#06B6D4',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  subtitulo: {
    fontSize: 13,
    fontWeight: '800',
    color: '#06B6D4',
    marginBottom: 15,
    textTransform: 'uppercase',
    letterSpacing: 1.5
  },
  imagen: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#06B6D4'
  }
});

export default Animaciones1;
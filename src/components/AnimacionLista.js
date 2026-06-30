import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet, View, Text } from 'react-native';

export default function AnimacionLista() {
  const [posicionY] = useState(new Animated.Value(0));
  const [escala] = useState(new Animated.Value(1));

  useEffect(() => {
    Animated.sequence([
      Animated.timing(posicionY, {
        toValue: 150,
        duration: 1000,
        useNativeDriver: true
      }),
      Animated.spring(escala, {
        toValue: 10,
        friction: 2,
        tension: 40,
        useNativeDriver: true
      }),
      Animated.spring(escala, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true
      }),
      Animated.timing(posicionY, {
        toValue: 400,
        duration: 1000,
        useNativeDriver: true
      })
    ]).start();
  }, [posicionY, escala]);

  const estiloAnimacion = {
    transform: [
      { translateY: posicionY },
      { scale: escala }
    ]
  };

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>Animacion Lista</Text>
      <View style={styles.zonaAnimacion}>
        <Animated.View style={[styles.caja, estiloAnimacion]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 15,
    padding: 20,
    height: 480,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  titulo: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 15,
    textTransform: 'uppercase',
    letterSpacing: 1,
    textAlign: 'center'
  },
  zonaAnimacion: {
    flex: 1,
    alignItems: 'center'
  },
  caja: {
    width: 15,
    height: 15,
    backgroundColor: 'blue',
    borderRadius: 2
  }
});
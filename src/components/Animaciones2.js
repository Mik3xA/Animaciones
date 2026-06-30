import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

const Animaciones2 = () => {
  const [posicionX] = useState(new Animated.Value(-150));
  const [opacidad] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(posicionX, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(opacidad, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.subtitulo}>Componente ScrollView (Neon Neon)</Text>
      <Animated.ScrollView 
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.scroll, { opacity: opacidad, transform: [{ translateX: posicionX }] }]}
      >
        <View style={[styles.caja, { borderColor: '#E91E63' }]}>
          <Text style={styles.textoCaja}>MODULO ALPHA</Text>
        </View>
        <View style={[styles.caja, { borderColor: '#9C27B0' }]}>
          <Text style={styles.textoCaja}>MODULO BETA</Text>
        </View>
        <View style={[styles.caja, { borderColor: '#3F51B5' }]}>
          <Text style={styles.textoCaja}>MODULO GAMMA</Text>
        </View>
      </Animated.ScrollView>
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
    borderColor: '#D946EF',
    elevation: 8,
    shadowColor: '#D946EF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  subtitulo: {
    fontSize: 13,
    fontWeight: '800',
    color: '#D946EF',
    marginBottom: 15,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textAlign: 'center'
  },
  scroll: {
    flexDirection: 'row'
  },
  caja: {
    width: 140,
    height: 70,
    marginRight: 15,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F1422',
    borderWidth: 2,
  },
  textoCaja: {
    fontWeight: '900',
    fontSize: 13,
    color: '#FFF',
    letterSpacing: 0.5
  }
});

export default Animaciones2;
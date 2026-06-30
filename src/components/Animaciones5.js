import React, { useState } from 'react';
import { Animated, StyleSheet, Text, View, TouchableWithoutFeedback } from 'react-native';

const Animaciones5 = () => {
  const [animacion] = useState(new Animated.Value(1));

  const presionarBtn = () => {
    Animated.spring(animacion, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const soltarBtn = () => {
    Animated.spring(animacion, {
      toValue: 1,
      friction: 2,
      tension: 45,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.contenedor}>
      <TouchableWithoutFeedback
        onPressIn={presionarBtn}
        onPressOut={soltarBtn}
      >
        <Animated.View style={[styles.btn, { transform: [{ scale: animacion }] }]}>
          <Text style={styles.texto}>Inicializar Sistema</Text>
        </Animated.View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    marginVertical: 15,
    paddingHorizontal: 20
  },
  btn: {
    backgroundColor: '#00F0FF',
    width: '100%',
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    elevation: 12,
    shadowColor: '#00F0FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
  },
  texto: {
    color: '#090F1C',
    fontWeight: '900',
    textTransform: 'uppercase',
    fontSize: 16,
    letterSpacing: 2
  }
});

export default Animaciones5;
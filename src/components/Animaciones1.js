import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet } from 'react-native';

const Animaciones1 = () => {
  const [animacion] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(animacion, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.Image
      source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
      style={[styles.imagen, { opacity: animacion }]}
    />
  );
};

const styles = StyleSheet.create({
  imagen: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginTop: 20
  }
});

export default Animaciones1;
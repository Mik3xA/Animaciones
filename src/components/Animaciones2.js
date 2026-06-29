import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

const Animaciones2 = () => {
  const [animacion] = useState(new Animated.Value(-200));

  useEffect(() => {
    Animated.timing(animacion, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.ScrollView style={[styles.scroll, { transform: [{ translateY: animacion }] }]}>
      <View style={styles.caja}>
        <Text style={styles.texto}>Elemento Scroll 1</Text>
      </View>
      <View style={styles.caja}>
        <Text style={styles.texto}>Elemento Scroll 2</Text>
      </View>
    </Animated.ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    margin: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    height: 120
  },
  caja: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc'
  },
  texto: {
    textAlign: 'center',
    fontSize: 16
  }
});

export default Animaciones2;
import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

const DATA = [
  { titulo: 'Seccion 1', data: ['Item A', 'Item B'] }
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
    outputRange: ['-90deg', '0deg']
  });

  return (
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
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#4CAF50',
    padding: 10,
    marginVertical: 4,
    marginHorizontal: 20
  },
  header: {
    fontSize: 18,
    backgroundColor: '#2E7D32',
    color: '#fff',
    padding: 5,
    marginHorizontal: 20,
    textAlign: 'center'
  },
  texto: {
    color: '#fff',
    textAlign: 'center'
  }
});

export default Animaciones4;
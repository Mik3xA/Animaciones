import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

const DATA = [
  { id: '1', title: 'Item FlatList 1' },
  { id: '2', title: 'Item FlatList 2' }
];

const Animaciones3 = () => {
  const [animacion] = useState(new Animated.Value(0.1));

  useEffect(() => {
    Animated.spring(animacion, {
      toValue: 1,
      friction: 3,
      tension: 20,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.texto}>{item.title}</Text>
    </View>
  );

  return (
    <Animated.FlatList
      data={DATA}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      style={{ transform: [{ scale: animacion }] }}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: 'tomato',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 20,
    borderRadius: 5
  },
  texto: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});

export default Animaciones3;
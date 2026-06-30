import React, { useState, useEffect } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

const DATA = [
  { id: '1', title: 'Cyber Security Protocol', level: 'SEC-01' },
  { id: '2', title: 'Quantum Encryption', level: 'ENC-09' }
];

const Animaciones3 = () => {
  const [escala] = useState(new Animated.Value(0.3));

  useEffect(() => {
    Animated.spring(escala, {
      toValue: 1,
      friction: 4,
      tension: 35,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View>
        <Text style={styles.textoItem}>{item.title}</Text>
        <Text style={styles.tagItem}>{item.level}</Text>
      </View>
      <View style={styles.indicadorGlow} />
    </View>
  );

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.subtitulo}>Componente FlatList (Neon Lime)</Text>
      <Animated.FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={{ transform: [{ scale: escala }] }}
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
    borderColor: '#10B981',
    elevation: 8,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  subtitulo: {
    fontSize: 13,
    fontWeight: '800',
    color: '#10B981',
    marginBottom: 15,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textAlign: 'center'
  },
  item: {
    backgroundColor: '#0F1422',
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
  },
  textoItem: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700'
  },
  tagItem: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 3,
    letterSpacing: 1
  },
  indicadorGlow: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 5
  }
});

export default Animaciones3;
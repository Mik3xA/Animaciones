import React from 'react';
import { StyleSheet, SafeAreaView, ScrollView, View, Text } from 'react-native';
import Animaciones1 from './src/components/Animaciones1';
import Animaciones2 from './src/components/Animaciones2';
import Animaciones3 from './src/components/Animaciones3';
import Animaciones4 from './src/components/Animaciones4';
import Animaciones5 from './src/components/Animaciones5';
import AnimacionLista from './src/components/AnimacionLista';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerGlobal}>
          <Text style={styles.tituloGlobal}>Panel de Animaciones</Text>
          <Text style={styles.infoGlobal}>Módulo 3 • Avance 1</Text>
        </View>
        <Animaciones1 />
        <Animaciones2 />
        <Animaciones3 />
        <Animaciones4 />
        <Animaciones5 />
        <AnimacionLista />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  headerGlobal: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    alignItems: 'center'
  },
  tituloGlobal: {
    fontSize: 26,
    fontWeight: '900',
    color: '#1E293B',
  },
  infoGlobal: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 4
  }
});
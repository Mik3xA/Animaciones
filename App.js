import React from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import Animaciones1 from './src/components/Animaciones1';
import Animaciones2 from './src/components/Animaciones2';
import Animaciones3 from './src/components/Animaciones3';
import Animaciones4 from './src/components/Animaciones4';
import Animaciones5 from './src/components/Animaciones5';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Animaciones1 />
        <Animaciones2 />
        <Animaciones3 />
        <Animaciones4 />
        <Animaciones5 />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40
  }
});
import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
      <ImageBackground
        source={require('../../assets/background.png')}
        style={styles.backgroundImg}
      >
    <SafeAreaView style={styles.container}>

        <Image style={styles.gates} source={require('../../assets/welcome/image.png')} />
        <Image style={styles.procent} source={require('../../assets/welcome/100.png')} />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, justifyContent: 'flex-end', alignItems: 'center'}}
        style={{alignSelf: 'stretch'}}
      >
        <View style={styles.wrapperText}>
          <Text style={[styles.title, {fontFamily: fonts.regular }]}>Track Matches</Text>
          <Text style={[styles.text, {fontFamily: fonts.regular }]}>
            Choose your sport and start scoring in seconds — soccer, basketball, tennis & more!
          </Text>
        </View>
        <View style={styles.wrapperFeatures}>
          <Text style={[styles.titleFeatures, {fontFamily: fonts.regular }]}>Features</Text>
          <Text style={[styles.textFeatures, {fontFamily: fonts.regular }]}>⏱️ Live match timer with controls</Text>
          <Text style={[styles.textFeatures, {fontFamily: fonts.regular }]}>📊 Complete match history tracking</Text>
          <Text style={[styles.textFeatures, {fontFamily: fonts.regular }]}>📈 Detailed gaming statistics</Text>
          <Text style={[styles.textFeatures, {fontFamily: fonts.regular }]}>🎮 Multiple sports support</Text>
        </View>
        <TouchableOpacity style={styles.startButton} onPress={() => navigation.navigate('Home')}>
          <Image source={require('../../assets/welcome/start.png')} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: 30,
  },
  gates: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  procent: {
    zIndex: 999,
  },
  title: {
    fontSize: 28,
    color: '#007AFF',
    textAlign: 'center',
    fontWeight: 900,
  },
  wrapperText: {
    padding: 10,
    borderRadius: 12,
  },
  text: {
    fontSize: 16,
    color: '#1C1C1C',
    textAlign: 'center',
    marginVertical: 20,
  },
  wrapperFeatures: {
    alignItems: 'center',
    marginBottom: 100,
  },
  titleFeatures: {
    fontSize: 12,
    color: '#1C1C1C',
    textAlign: 'center',
    fontWeight: 900,
    marginBottom: 10,
  },
  textFeatures: {
    fontSize: 12,
    color: '#1C1C1C',
    textAlign: 'center',
  },
  startButton: {
    marginTop: 20,
  },
});

export default WelcomeScreen;
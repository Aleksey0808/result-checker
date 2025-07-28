import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  TextInput,
  FlatList,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTrack } from '../context/TrackContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { height, width } = Dimensions.get('window');

const SettingsScreen = ({ navigation, route }) => {
  const { matches, clearHistory } = useTrack();
  const fonts = useFont();

  const handlePolicy = () => {
    Linking.openURL('https://yraruequity.icu/onewaywintracker-policy');
  };

  const handleTerms = () => {
    Linking.openURL('https://yraruequity.icu/onewaywintracker-terms');
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        title={'Settings'}
        date={'App Configuration'}
      />
      <SafeAreaView style={styles.container}>
        <Image source={require('../../assets/match/cup.png')} />
        <Text style={[styles.title, {fontFamily: fonts.regular }]}>Track live sports scores </Text>
        <View style={styles.wrapperFeatures}>
          <Text style={[styles.titleFeatures, {fontFamily: fonts.regular }]}>Features</Text>
          <Text style={[styles.textFeatures, {fontFamily: fonts.regular }]}>⏱️ Live match timer with controls</Text>
          <Text style={[styles.textFeatures, {fontFamily: fonts.regular }]}>📊 Complete match history tracking</Text>
          <Text style={[styles.textFeatures, {fontFamily: fonts.regular }]}>📈 Detailed gaming statistics</Text>
          <Text style={[styles.textFeatures, {fontFamily: fonts.regular }]}>🎮 Multiple sports support</Text>
        </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={() => {
               handlePolicy()
            }} 
            style={styles.button}>
              <Text style={[styles.title, { fontFamily: fonts.regular }]}>Privacy policy</Text>
            </TouchableOpacity>
            <TouchableOpacity 
            onPress={() => {
               handleTerms()
            }} 
            style={styles.button}>
              <Text style={[styles.title, { fontFamily: fonts.regular }]}>Terms Of Use</Text>
            </TouchableOpacity>
          </View>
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
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    color: '#1C1C1C',
    textAlign: 'center',
    fontWeight: 900,
    marginBottom: 10,
    marginVertical: 10,
  },
  wrapperFeatures: {
    alignItems: 'center',
    marginBottom: 100,
  },
  titleFeatures: {
    fontSize: 14,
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
  buttonContainer: {
    // gap: 20,
  },
});

export default SettingsScreen;
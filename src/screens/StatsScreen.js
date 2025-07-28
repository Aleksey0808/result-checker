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
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTrack } from '../context/TrackContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { height, width } = Dimensions.get('window');

const StatsScreen = ({ navigation, route }) => {
  const { matches, clearHistory } = useTrack();
  const fonts = useFont();

  const favoriteSport = (() => {
  if (!matches.length) return '-';
  const count = {};
  matches.forEach(m => {
    if (m.sports) count[m.sports] = (count[m.sports] || 0) + 1;
  });
  return Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];
})();

const longestMatch = (() => {
  if (!matches.length) return '-';
  const toSec = (str) => {
    if (!str) return 0;
    const [min, sec] = str.split(':').map(Number);
    return (min || 0) * 60 + (sec || 0);
  };
  const max = matches.reduce((acc, m) => {
    const sec = toSec(m.matchTime);
    return sec > acc.sec ? { sec, match: m } : acc;
  }, { sec: 0, match: null });
  return max.match ? max.match.matchTime : '-';
})();

  const totalGoals = matches.reduce((sum, match) => {
    return sum + (Number(match.scoreA) || 0) + (Number(match.scoreB) || 0);
  }, 0);

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        title={'Statistics'}
        date={'Your Gaming Analytics'}
      />
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapperStart}>
          <View style={styles.wrapperFootball}> 
            <Image source={require('../../assets/home/matches.png')} />
            <View style={styles.wrapperQuick}>
              <Text style={styles.text}>Total Matches</Text>
              <Text style={styles.sportTotal}>{matches.length} game player</Text>
            </View>
          </View>
            <View style={styles.wrapperFootball}> 
            <Image source={require('../../assets/home/goals.png')} />
            <View style={styles.wrapperQuick}>
              <Text style={styles.text}>Total Goals</Text>
              <Text style={styles.sportTotal}>{totalGoals} scores recorded</Text>
            </View>
          </View>
        </View>
          <Text style={styles.sportTotal}>Achievements</Text>
        <View style={styles.wrapperStart}>
          <Text style={styles.sportTotal}>🏆 Favorite Sport</Text>
          <Text style={styles.sportTotal}>{favoriteSport}</Text>
        </View>
        <View style={styles.wrapperStart}>
          <Text style={styles.sportTotal}>⏱️ Longest Match</Text>
          <Text style={styles.sportTotal}>{longestMatch}</Text>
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
  wrapperStart: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 20,
  },
  wrapperSports: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between', 
    marginTop: 20,
    gap: 10
  },
  wrapperQuick: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4
  },
  wrapperFootball: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#0088FF',
    padding: 10,
    // width: 180,
  },
  sportTotal: {
    color: '##171B27',
    fontSize: 12,
    fontWeight: 700
  },
  sportNameActive: {
    color: '#fff'
  },
  text: {
    color: '#171B27',
    fontSize: 12,
    fontWeight: 900,
    fontSize: 16
  },
});

export default StatsScreen;
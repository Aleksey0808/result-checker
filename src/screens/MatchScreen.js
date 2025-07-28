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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTrack } from '../context/TrackContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { height, width } = Dimensions.get('window');

const MatchScreen = ({ navigation, route }) => {
  const { addMatch } = useTrack();
  const fonts = useFont();

  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  const [timer, setTimer] = useState(0); 
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const formatTime = (sec) => {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
};

useEffect(() => {
  if (isRunning) {
    intervalRef.current = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);
  } else if (intervalRef.current) {
    clearInterval(intervalRef.current);
  }
  return () => clearInterval(intervalRef.current);
}, [isRunning]);

const handleStartPause = () => setIsRunning((prev) => !prev);
const handleResetTimer = () => {
  setIsRunning(false);
  setTimer(0);
};

  // Сбросить счёт
  const reset = () => {
    setScoreA(0);
    setScoreB(0);
  };

  // Сохранить матч
  const saveMatch = () => {
    if (!teamA || !teamB) return;
    addMatch({
      sports: route.params.title,
      teamA,
      teamB,
      scoreA,
      scoreB,
      matchTime: formatTime(timer)
    });
    navigation.goBack();
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        title={`${route.params.title} Match`}
        date={''}
      />
      <SafeAreaView style={styles.container}>
        <View style={styles.timeWrapper}>
          <Text style={styles.time}>{formatTime(timer)}</Text>
          <View style={styles.wrapper}>
            <TouchableOpacity onPress={() => { handleStartPause()}}>
              <Image source={require('../../assets/match/play.png')} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { handleResetTimer() }}>
              <Image source={require('../../assets/match/replay.png')} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.wrapper}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={[styles.input, { fontFamily: fonts.regular }]}
              value={teamA}
              onChangeText={setTeamA}
              placeholder="Team A"
              placeholderTextColor="#000"
            />
            <Image source={require('../../assets/match/edit.png')} />
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              style={[styles.input, { fontFamily: fonts.regular }]}
              value={teamB}
              onChangeText={setTeamB}
              placeholder="Team B"
              placeholderTextColor="#000"
            />
            <Image source={require('../../assets/match/edit.png')} />
          </View>
        </View>
        <View style={styles.containerTeam}>
          <View style={[styles.wrapperTeam, { borderColor: '#c4494d'}]}>
            <Image source={require('../../assets/match/team1.png')} />
            <Text style={[styles.nameTeam, {color: '#fc090b'}]}>Home Team</Text>
            <Text style={styles.goalText}>{scoreA}</Text>
            <TouchableOpacity onPress={() => setScoreA(scoreA + 1)}>
              <Image source={require('../../assets/match/gaoal1.png')} />
            </TouchableOpacity>
          </View>
          <View style={[styles.wrapperTeam, { borderColor: '#6890cf'}]}>
            <Image source={require('../../assets/match/team2.png')} />
            <Text style={[styles.nameTeam, {color: '#1680fb'}]}>Away Team</Text>
            <Text style={styles.goalText}>{scoreB}</Text>
            <TouchableOpacity onPress={() => setScoreB(scoreB + 1)}>
              <Image source={require('../../assets/match/goal2.png')} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={[styles.wrapper, { marginTop: 40 }]}>
          <TouchableOpacity onPress={reset}>
            <Image source={require('../../assets/match/reset.png')} />
          </TouchableOpacity>
          <TouchableOpacity onPress={saveMatch}>
            <Image source={require('../../assets/match/save.png')} />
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
  timeWrapper: {
    alignItems: 'center',
    gap: 10,
    marginTop: -40,
    marginBottom: 40,
  },
  time: {
    color: '#1566C2',
    fontSize: 32,
    fontWeight: 900,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    paddingRight: 40,
    color: '#171B27',
    fontSize: 16,
    // marginBottom: 10,
    // width: '100%',
  },
  containerTeam: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    gap: 4
  },
  wrapperTeam: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    // backgroundColor: '#192A5980',
    // borderColor: '#284E8A1A',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 10,
    flex: 1,               
    minWidth: 0,
  },
  nameTeam: {
    fontSize: 12
  },
  goalText: {
    color: '#171B27',
    fontSize: 32,
    fontWeight: 900
  }
});

export default MatchScreen;
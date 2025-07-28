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

const HistoryScreen = ({ navigation, route }) => {
  const { matches, clearHistory } = useTrack();
  const fonts = useFont();
  console.log(matches)

const MatchCard = ({ match }) => {
  // console.log(match)
  return(
  <View style={styles.card}>
    <View style={[styles.wrapper, {marginBottom: 10}]}>
      <View style={styles.dateWrapper}>
        <Image source={require('../../assets/home/smallBall.png')} />
        <Text style={styles.title}>{match.sports} Match</Text>
      </View>
      <View style={[styles.dateWrapper, { borderColor: '#6890cf'}]}>
        <Image source={require('../../assets/home/calendar.png')} />
        <Text style={styles.title}>{new Date(match.createdAt).toLocaleDateString()}</Text>
      </View>
    </View>
    <View style={styles.containerTeam}>
      <View style={[styles.wrapperTeam, { borderColor: '#c4494d'}]}>
        <Image source={require('../../assets/match/team1.png')} />
        <Text style={[styles.nameTeam, {color: '#fc090b'}]}>{match.teamA}</Text>
        <Text style={styles.goalText}>{match.scoreA}</Text>
      </View>
      <View style={styles.wrapperVs}>
        <Text style={styles.title}>VS</Text>
      <View style={[styles.dateWrapper, { borderColor: '#6890cf'}]}>
        <Image source={require('../../assets/match/time.png')} />  
        <Text style={styles.title}>{match ? match.matchTime : "00:00"}</Text>
      </View>
      </View>
      <View style={[styles.wrapperTeam, { borderColor: '#6890cf'}]}>
        <Image source={require('../../assets/match/team2.png')} />
        <Text style={[styles.nameTeam, {color: '#1680fb'}]}>{match.teamB}</Text>
        <Text style={styles.goalText}>{match.scoreB}</Text>
      </View>
    </View>
      {match.scoreA > match.scoreB ?
        <View style={styles.winWrapper}>
          <Image source={require('../../assets/match/win.png')} />
          <Text style={styles.winText}>Home Team Wins!</Text>
        </View>
        :
        <View style={styles.winWrapper}>
          <Image source={require('../../assets/match/win.png')} />
          <Text style={styles.winText}>Away Team Wins!</Text>
        </View>
      }
  </View>
  )
};

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        title={'Match History'}
        date={'Your Gaming Records'}
      />
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
            <Text style={[styles.title, {fontSize: 16}]}>🏆 Total Matches</Text>
            <Text style={[styles.title, {fontWeight: 500}]}>{matches.length} epic battles</Text>
        </View>
        <View style={styles.wrapper}>
            <Text style={[styles.title, {fontSize: 12}]}>🏆 Recent Matches</Text>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearHistory}
            disabled={matches.length === 0}
          >
            <Text style={styles.clearButtonText}>Clear History</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={[...matches].reverse()}
          keyExtractor={(item, idx) => item.id || idx.toString()}
          ListEmptyComponent={
            <View style={styles.wrapperEmpty}>
              <Text style={styles.titleEmpty}>Empty</Text>
              <Text style={styles.textEmpty}>
                No battles have been recorded yet.
                Start a match to write!
              </Text>
            </View>
          }
          renderItem={({ item }) => <MatchCard match={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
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
  card: {
    // width: '100%',
    // backgroundColor: '#1E3660',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6890cf',
    padding: 16,
    marginBottom: 16,
  },
  title: {
    color: '#161616',
    fontWeight: 'bold',
    fontSize: 16,
  },
  clearButton: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#3662FF',
    padding: 8,
  },
  clearButtonText: {
    fontSize: 12,
    color: '#1566C2',
    fontWeight: 900,
  },
  text: {
    color: '#fff',
    marginTop: 4,
  },
  date: {
    color: '#fff',
    marginTop: 4,
    fontSize: 12,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  list: {
    paddingBottom: 80,
  },
  dateWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  containerTeam: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  wrapperTeam: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: '#fa9ceb80',
    // borderColor: '#284E8A1A',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  nameTeam: {
    fontSize: 12
  },
  goalText: {
    color: '#171B27',
    fontSize: 32,
    fontWeight: 900
  },
  wrapperVs: {
    alignItems: 'center',
  },
  winWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: '#2A04FF',
    borderRadius: 26,
    marginTop: 10,
  },
  winText: {
    color: '#fff',  
    fontSize: 12,
  },
  wrapperEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  titleEmpty: {
    fontSize: 22,
    color: '#9b0707',
    fontWeight: 900
  },
  textEmpty: {
    fontSize: 18,
    color: '000',
    textAlign: 'center',
    fontWeight: 900
  },
});

export default HistoryScreen;
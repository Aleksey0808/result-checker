import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTrack } from '../context/TrackContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { height, width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { matches } = useTrack();
  const fonts = useFont();
  const [selectedSport, setSelectedSport] = useState(null);
  // console.log('height', height)

const getTodayShort = () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const now = new Date();
  const day = now.getDate();
  const month = months[now.getMonth()];
  return `${day}${month}`;
};

const totalGoals = matches.reduce((sum, match) => {
    return sum + (Number(match.scoreA) || 0) + (Number(match.scoreB) || 0);
  }, 0);

const getLastMatchInfo = () => {
  if (!matches.length) {
    return {
      date: 'No matches yet',
      teamA: '-',
      teamB: '-',
      scoreA: 0,
      scoreB: 0,
      matchTime: '-',
      sports: '-'
    };
  }
  const lastMatch = matches[matches.length - 1];
  const dateObj = new Date(lastMatch.createdAt || Date.now());
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const date = `${dateObj.getDate()}${months[dateObj.getMonth()]}`;
  return {
    date,
    teamA: lastMatch.teamA || '-',
    teamB: lastMatch.teamB || '-',
    scoreA: lastMatch.scoreA ?? 0,
    scoreB: lastMatch.scoreB ?? 0,
    matchTime: lastMatch.matchTime || '-',
    sports: lastMatch.sports || '-'
  };
};

const lastMatch = getLastMatchInfo();

  const sports = [
    {id: 1, image: require('../../assets/home/soccer.png'), name: 'Soccer'},  
    {id: 2, image: require('../../assets/home/football.png'), name: 'Footbal'},
    {id: 3, image: require('../../assets/home/basketball.png'), name: 'Basketball'},
    {id: 4, image: require('../../assets/home/cricket.png'), name: 'Cricket'},
    {id: 5, image: require('../../assets/home/tennis.png'), name: 'Tennis'},
    {id: 6, image: require('../../assets/home/voleyball.png'), name: 'Voleyball'},
  ]

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header
        navigation={navigation}
        title={"GameScore"}
        date={getTodayShort()}
      />
      <ScrollView style={{flex: 1,}}>
      <SafeAreaView style={[styles.container, {paddingBottom: height < 650 ? 120 : 60,}]}>
        <View style={styles.wrapperReady}>
          <View style={{width: '40%', gap: 10, justifyContent: 'flex-start'}}>
            <View style={styles.wrapperFootball}>
              <Image source={require('../../assets/home/smallBall.png')} />
              <Text style={styles.textFootball}>Football</Text>
            </View>
            <Text style={styles.title}>Ready to Track?</Text>
            <Text style={styles.text}>Start scoring and earn points with every goal!</Text>
          </View>
          <Image style={styles.gates} source={require('../../assets/home/gates2.png')} />
        </View>
        <View style={styles.wrapperStart}>
          <Text style={styles.title}>Select a Sport to Start</Text>
          <TouchableOpacity 
            disabled={!selectedSport}
            style={styles.startButton} 
            onPress={() => {
              navigation.navigate('Match', {title: selectedSport.name})
            }}>
            {selectedSport ?
              <Image source={require('../../assets/home/startActive.png')} />
              :
              <Image source={require('../../assets/home/start.png')} />
            }
          </TouchableOpacity>
        </View>
        <View style={styles.wrapperSports}>
          {sports.map((item) => {
            return(
            <TouchableOpacity 
            key={item.id} 
            style={[
                styles.sportButton,
                selectedSport?.id === item.id && styles.sportButtonActive, 
              ]}
            onPress={() => {
              setSelectedSport(item)
            }}>
              <Image source={item.image} />
              <Text style={[
                styles.sportName,
                 selectedSport?.id === item.id && styles.sportNameActive, 
                ]}>{item.name}</Text>
            </TouchableOpacity>
            )
          })}
        </View>
        <Text style={styles.titleQuick}>Quick Stats</Text>
        <View style={styles.wrapperStart}>
          <View style={styles.wrapperFootball}> 
            <Image source={require('../../assets/home/matches.png')} />
            <View style={styles.wrapperQuick}>
              <Text style={styles.text}>Total Matches</Text>
              <Text style={styles.sportName}>{matches.length} game player</Text>
            </View>
          </View>
           <View style={styles.wrapperFootball}> 
            <Image source={require('../../assets/home/goals.png')} />
            <View style={styles.wrapperQuick}>
              <Text style={styles.text}>Total Goals</Text>
              <Text style={styles.sportName}>{totalGoals} scores recorded</Text>
            </View>
          </View>
        </View>
        <Text style={styles.titleQuick}>🏆 Recent Matches</Text>
        <View style={styles.wrapperStart}>
          <View style={styles.wrapperFootball}>
            <Image source={require('../../assets/home/smallBall.png')} />
            <Text style={styles.title}>{matches ? lastMatch.sports : "Sport"} Match</Text>
          </View>
          <View style={styles.wrapperFootball}>
            <Image source={require('../../assets/home/calendar.png')} />
            <Text style={styles.title}>{matches ? lastMatch.date : "No Date"}</Text>
          </View>
        </View>
         <View style={styles.containerTeam}>
          <View style={[styles.wrapperTeam, {backgroundColor: '#192A5950', borderColor: '#284E8A1A'}]}>
            <Image source={require('../../assets/home/team2.png')} />
            <Text style={[styles.nameTeam, {color: '#1680fb'}]}>{matches ? lastMatch.teamA : "Home Team"}</Text>
          </View>
          <View style={styles.wrapperQuick}>
            <Text style={styles.title}>VS</Text>
            <Text style={styles.title}>{matches ? lastMatch.matchTime : "00:00"}</Text>
          </View>
          <View style={[styles.wrapperTeam, {backgroundColor: '#5A171C50', borderColor: '#AC35391A'}]}>
            <Image source={require('../../assets/home/team1.png')} />
            <Text style={[styles.nameTeam, {color: '#fc090b'}]}>{matches ? lastMatch.teamB : "Home Team"}</Text>
          </View>
         </View>
      </SafeAreaView>
       </ScrollView>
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
  wrapperReady: {
    marginTop: -40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    // marginBottom: 20,
    borderWidth: 1,
    borderColor: '#688eca',
    borderRadius: 8,
    padding: 10,
  },
  wrapperFootball: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  textFootball: {
    color: '#007AFF',
    fontSize: 12
  },
  title: {
    color: '#171B27',
    fontSize: 14,
    fontWeight: 900,
    textAlign: 'left',
  },
  titleQuick: {
    color: '#171B27',
    fontSize: 14,
    fontWeight: 900,
    textAlign: 'left',
    width: '100%'
  },
  text: {
    color: '#171B27',
    fontSize: 12,
    fontWeight: 900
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
  sportButton: {
    width: '30%', 
    alignItems: 'center',
    borderRadius: 16,
    padding: 8,
    gap: 10,
  },
  sportButtonActive: {
    backgroundColor: '#1E3660'
  },
  sportName: {
    color: '##171B27',
    fontSize: 16,
    fontWeight: 700
  },
  sportNameActive: {
    color: '#fff'
  },
  wrapperQuick: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4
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
    // backgroundColor: '#192A5980',
    // borderColor: '#284E8A1A',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 40,
  },
  nameTeam: {
    fontSize: 12
  }
});

export default HomeScreen;
import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const Header = ({ navigation, title, date }) => {
  const fonts = useFont();
  console.log(date.length)
  return (
    <View style={styles.container}>
      <View style={[styles.wrapper, {flexDirection: date.length === 0 ? null : 'row', justifyContent: date.length === 0 ? null : 'space-between', }]}>
       <Text style={styles.title}>{title}</Text>
       {/* {date.length !== 0 && */}
         <Text style={styles.title}>{date}</Text>
      {/* } */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 999,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  wrapper: {
    width: '100%',
    // flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
  },
  title: {
    color: '##1C1C1C',
    fontSize: 14,
    fontWeight: 800,
    textAlign: 'center',
  },
});

export default Header;

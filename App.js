
import { View, Image, StyleSheet, StatusBar, AppState } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { FontProvider } from "./src/context/FontContext";
import { TrackProvider } from "./src/context/TrackContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import MatchScreen from "./src/screens/MatchScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import StatsScreen from "./src/screens/StatsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const match = require("./assets/tab/match.png");
const statistics = require("./assets/tab/statistics.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconTintColor = focused ? "#FFBB00" : "#FFFFFF";

          if (route.name === "HomeTab") {
            icon = home;
          } else if (route.name === "History") {
            icon = match;
          } else if (route.name === "Stats") {
            icon = statistics;
          } else if (route.name === "Settings") {
            icon = settings;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { tintColor: iconTintColor }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarActiveTintColor: '#FCA111',  
        tabBarInactiveTintColor: '#FFFFFF', 
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false, tabBarLabel: 'Home' }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ headerShown: false, tabBarLabel: 'Match' }} />
      <Tab.Screen name="Stats" component={StatsScreen} options={{ headerShown: false, tabBarLabel: 'Statistics' }} />
       <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false, tabBarLabel: 'Settings' }} />
    </Tab.Navigator>
  );
};

export default function App() {

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <FontProvider>
    <TrackProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />  
          <Stack.Screen name="Match" component={MatchScreen} options={{ headerShown: false }} /> 
        </Stack.Navigator>
      </NavigationContainer>
    </TrackProvider>
    </FontProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#18396C", 
    position: "absolute",
    bottom: 0,
    height: 80,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
  tabBarLabel: {
    // color: "#FFFFFF",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
  },
});


import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TrackContext = createContext();

export const TrackProvider = ({ children }) => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const loadMatches = async () => {
      try {
        const storedMatches = await AsyncStorage.getItem('matches');
        if (storedMatches) setMatches(JSON.parse(storedMatches));
      } catch (error) {
        console.error('Failed to load matches:', error);
      }
    };
    loadMatches();
  }, []);

  useEffect(() => {
    const saveMatches = async () => {
      try {
        await AsyncStorage.setItem('matches', JSON.stringify(matches));
      } catch (error) {
        console.error('Failed to save matches:', error);
      }
    };
    saveMatches();
  }, [matches]);

  const addMatch = ({sports, teamA, teamB, scoreA, scoreB, matchTime }) => {
    const newMatch = {
      id: Date.now().toString(),
      sports,
      teamA,
      teamB,
      scoreA,
      scoreB,
      matchTime, 
      createdAt: new Date().toISOString(),
    };
    setMatches((prev) => [...prev, newMatch]);
  };

  const editMatch = (id, updatedFields) => {
    setMatches((prev) =>
      prev.map((match) =>
        match.id === id ? { ...match, ...updatedFields } : match
      )
    );
  };

  const deleteMatch = (id) => {
    setMatches((prev) => prev.filter((match) => match.id !== id));
  };

  const clearHistory = (id) => {
    setMatches([]);
  };


  return (
    <TrackContext.Provider
      value={{
        matches,
        addMatch,
        editMatch,
        deleteMatch,
        clearHistory
      }}
    >
      {children}
    </TrackContext.Provider>
  );
};
  
  export const useTrack = () => useContext(TrackContext);

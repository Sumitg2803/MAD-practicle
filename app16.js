// 16. To retrieve previously stored user data from AsyncStorage and display it in the application.

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [theme, setTheme] = useState('');

  const getPreference = async () => {
    try {
      const value = await AsyncStorage.getItem('userTheme');
      setTheme(value || 'No preference found');
    } catch (error) {
      setTheme('Error retrieving data');
    }
  };

  useEffect(() => {
    getPreference();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Saved User Preference</Text>

      <Text>Selected Theme: {theme || 'Loading...'}</Text>

      <Button title="Retrieve Data" onPress={getPreference} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 20
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold'
  }
});

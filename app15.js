// 15. To store user preferences locally using AsyncStorage.

import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [theme, setTheme] = useState('Light');
  const [message, setMessage] = useState('');

  const savePreference = async () => {
    try {
      await AsyncStorage.setItem('userTheme', theme);
      setMessage('Preference Saved Successfully!');
    } catch (error) {
      setMessage('Error saving preference');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>User Preferences</Text>

      <Text>Selected Theme: {theme}</Text>

      <Button title="Light Theme"
        onPress={() => setTheme('Light')} />

      <Button title="Dark Theme"
        onPress={() => setTheme('Dark')} />

      <Button title="Save Preference"
        onPress={savePreference} />

      <Text>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 15
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold'
  }
});

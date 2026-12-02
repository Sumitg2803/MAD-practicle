// 4. To create a simple interactive application using TextInput, buttons, and state to accept and display user input.

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet
} from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  const [displayName, setDisplayName] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>User Input App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Button
        title="Submit"
        onPress={() => setDisplayName(name)}
      />

      <Text style={styles.result}>
        Entered Name: {displayName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 12,
    marginBottom: 15,
    borderRadius: 5,
  },
  result: {
    fontSize: 18,
    marginTop: 20,
    textAlign: 'center',
  },
});

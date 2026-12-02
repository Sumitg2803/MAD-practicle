// 1. To develop a Student Profile screen using React Native components such as View, Text, and Image.

import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Student Profile
      </Text>

      <Image
        source={{
          uri: 'https://i.pravatar.cc/300'
        }}
        style={styles.profileImage}
      />

      <Text style={styles.name}>
        Sumit Gaikwad
      </Text>

      <Text style={styles.details}>
        Student ID: 101
      </Text>

      <Text style={styles.details}>
        Course: B.Tech Computer Science
      </Text>

      <Text style={styles.details}>
        Year: Third Year
      </Text>

      <Text style={styles.details}>
        College: PCU
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  details: {
    fontSize: 16,
    marginBottom: 8,
  },
});

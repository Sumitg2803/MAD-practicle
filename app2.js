// 2. To create a reusable React Native component and pass student information using props.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Reusable Component
function StudentCard(props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{props.name}</Text>
      <Text>Roll No: {props.rollNo}</Text>
      <Text>Course: {props.course}</Text>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student Details</Text>

      <StudentCard
        name="Sumit Gaikwad"
        rollNo="101"
        course="Computer Science"
      />

      <StudentCard
        name="Rahul Sharma"
        rollNo="102"
        course="Information Technology"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 15,
    borderRadius: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});

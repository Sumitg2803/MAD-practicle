// 6. To create a course attendance application with an interactive button to increment attendance.

import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet
} from 'react-native';

export default function App() {
  const [attendance, setAttendance] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Course Attendance
      </Text>

      <Text style={styles.course}>
        Course: React Native
      </Text>

      <Text style={styles.count}>
        Attendance: {attendance}
      </Text>

      <Button
        title="Mark Attendance"
        onPress={() => setAttendance(attendance + 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  course: {
    fontSize: 18,
    marginBottom: 15,
  },
  count: {
    fontSize: 22,
    marginBottom: 20,
  },
});

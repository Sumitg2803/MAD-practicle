// 3. To implement state management using useState to display and update a student's attendance count.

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
        Student Attendance
      </Text>

      <Text style={styles.count}>
        Attendance Count: {attendance}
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
  count: {
    fontSize: 20,
    marginBottom: 20,
  },
});

// 5. To develop a dynamic course list using ScrollView and JavaScript array methods.

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet
} from 'react-native';

const courses = [
  { id: 1, name: 'React Native', duration: '3 Months' },
  { id: 2, name: 'Python Programming', duration: '2 Months' },
  { id: 3, name: 'Java Programming', duration: '3 Months' },
  { id: 4, name: 'Web Development', duration: '4 Months' },
  { id: 5, name: 'Data Science', duration: '5 Months' },
];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Available Courses</Text>

      <ScrollView>
        {courses.map((course) => (
          <View key={course.id} style={styles.card}>
            <Text style={styles.name}>{course.name}</Text>
            <Text>Duration: {course.duration}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});

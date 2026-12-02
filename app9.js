// 9. To fetch data from a public REST API using JavaScript fetch() and display the response in the application.

import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet
} from 'react-native';

export default function App() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts/1'
      );

      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>REST API Data</Text>

      <Button title="Fetch Data" onPress={fetchData} />

      {data && (
        <View style={styles.result}>
          <Text style={styles.text}>ID: {data.id}</Text>
          <Text style={styles.text}>Title: {data.title}</Text>
          <Text style={styles.text}>Body: {data.body}</Text>
        </View>
      )}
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
  result: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
});

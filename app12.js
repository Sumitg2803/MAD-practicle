// 12. To create an animated user interface with a button that triggers or replays an animation.

import React, { useRef } from 'react';
import {
  View,
  Text,
  Button,
  Animated,
  StyleSheet
} from 'react-native';

export default function App() {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const startAnimation = () => {
    scaleAnim.setValue(0.5);

    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }],
        }}
      >
        <Text style={styles.text}>Hello React Native!</Text>
      </Animated.View>

      <Button
        title="Play Animation"
        onPress={startAnimation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
});

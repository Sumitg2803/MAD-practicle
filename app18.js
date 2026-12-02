// 18. To capture a photograph using the device camera and display the captured image in the application.

import React, { useRef, useState } from 'react';
import {
  View, Text, Button, Image, StyleSheet
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);

  const takePicture = async () => {
    const result = await cameraRef.current.takePictureAsync();
    setPhoto(result.uri);
  };

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Camera permission is required</Text>
        <Button title="Grant Permission" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Capture Photograph</Text>

      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
      />

      <Button title="Capture Photo" onPress={takePicture} />

      {photo && (
        <Image source={{ uri: photo }} style={styles.image} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
    gap: 15,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  camera: {
    height: 300,
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
});

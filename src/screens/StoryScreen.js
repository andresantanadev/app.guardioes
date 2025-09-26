import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, StatusBar } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const StoryScreen = () => {
  const navigation = useNavigation();
  const video = useRef(null);
  const [status, setStatus] = useState({});

  useEffect(() => {
    if (status.didJustFinish) {
      navigation.goBack();
    }
  }, [status.didJustFinish]);

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      <Video
        ref={video}
        style={styles.video}
        // --- CORREÇÃO AQUI ---
        // O caminho correto sobe apenas um nível para a pasta 'src'
        source={require('../assets/videos/historia.mp4')}
        useNativeControls={false}
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay
        onPlaybackStatusUpdate={status => setStatus(() => status)}
      />
      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.skipButton} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>PULAR</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.playPauseButton} onPress={() =>
            status.isPlaying ? video.current.pauseAsync() : video.current.playAsync()
          }>
          {status.isPlaying ? (
            <Ionicons name="pause" size={48} color="white" />
          ) : (
            <Ionicons name="play" size={48} color="white" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
  controlsContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  playPauseButton: {
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 50,
  },
  skipButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default StoryScreen;
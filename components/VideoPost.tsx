import { Ionicons } from '@expo/vector-icons';
import { ResizeMode, Video } from 'expo-av';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function VideoPost({ item, isVisible, height }) {
  const videoRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isVisible && !isPaused) {
      videoRef.current.playAsync();
    } else {
      videoRef.current.pauseAsync();
      if (!isVisible) {
         videoRef.current.setPositionAsync(0);
      }
    }
  }, [isVisible, isPaused]);

  useEffect(() => {
    if (!isVisible) setIsPaused(false);
  }, [isVisible]);

  return (
    <Pressable 
      style={[styles.container, { height: height }]} 
      onPress={() => setIsPaused(!isPaused)}
    >
      <Video
        ref={videoRef}
        style={styles.video}
        source={{ uri: item.url }}
        resizeMode={ResizeMode.CONTAIN} 
        isLooping
        shouldPlay={isVisible && !isPaused}
      />

      {isPaused && (
        <View style={styles.pauseContainer}>
          <Ionicons name="play" size={80} color="rgba(255,255,255,0.5)" />
        </View>
      )}
      
      <View style={styles.sideBar}>
        <Ionicons name="heart" size={40} color="white" />
        <Text style={styles.iconText}>12.5k</Text>
        <Ionicons name="chatbubble-ellipses" size={40} color="white" />
        <Text style={styles.iconText}>340</Text>
        <Ionicons name="share-social" size={40} color="white" />
      </View>

      <View style={styles.bottomBar}>
        <Text style={styles.userName}>{item.user}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { 
    width: '100%', 
    backgroundColor: 'black',
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  video: { width: '100%', height: '100%' },
  pauseContainer: { position: 'absolute', zIndex: 1 },
  sideBar: { position: 'absolute', right: 10, bottom: 80, alignItems: 'center' },
  iconText: { color: 'white', marginBottom: 15 },
  bottomBar: { position: 'absolute', left: 10, bottom: 20, width: '80%' },
  userName: { color: 'white', fontWeight: 'bold', fontSize: 16, textShadowColor: 'rgba(0,0,0,0.8)', textShadowRadius: 4 },
  description: { color: 'white', marginTop: 5, textShadowColor: 'rgba(0,0,0,0.8)', textShadowRadius: 4 },
});
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  StatusBar,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    navigation.navigate('HomeScreen');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      
      <LinearGradient
        colors={['#0a0a0a', '#1a1a2e', '#16213e']}
        style={styles.gradient}
      >
        {/* Background Music Notes Animation */}
        <View style={styles.backgroundNotes}>
          <Ionicons name="musical-notes" size={30} color="rgba(255,255,255,0.1)" style={styles.note1} />
          <Ionicons name="musical-notes" size={25} color="rgba(255,255,255,0.08)" style={styles.note2} />
          <Ionicons name="musical-notes" size={35} color="rgba(255,255,255,0.06)" style={styles.note3} />
          <Ionicons name="musical-notes" size={20} color="rgba(255,255,255,0.05)" style={styles.note4} />
        </View>

        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { scale: scaleAnim },
              ],
            },
          ]}
        >
          {/* App Icon/Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Ionicons name="globe" size={60} color="#4fc3f7" />
            </View>
            <View style={styles.logoRing} />
          </View>

          {/* App Name */}
          <Text style={styles.appName}>MusicMap</Text>
          <Text style={styles.tagline}>Discover Artists from Around the World</Text>

          {/* Description */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.description}>
              Explore the global music scene like never before. Zoom into any region of the world and discover amazing artists, from chart-topping superstars to hidden gems in your local scene.
            </Text>
          </View>

          {/* Get Started Button */}
          <TouchableOpacity
            style={styles.getStartedButton}
            onPress={handleGetStarted}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#4fc3f7', '#29b6f6', '#03a9f4']}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Get Started</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" style={styles.buttonIcon} />
            </LinearGradient>
          </TouchableOpacity>

          {/* Features Preview */}
          <View style={styles.featuresContainer}>
            <View style={styles.feature}>
              <Ionicons name="globe-outline" size={20} color="#4fc3f7" />
              <Text style={styles.featureText}>Interactive 3D Globe</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="musical-note" size={20} color="#4fc3f7" />
              <Text style={styles.featureText}>Global Artist Discovery</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="search" size={20} color="#4fc3f7" />
              <Text style={styles.featureText}>Zoom to Explore</Text>
            </View>
          </View>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  backgroundNotes: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  note1: {
    position: 'absolute',
    top: '15%',
    left: '10%',
    transform: [{ rotate: '15deg' }],
  },
  note2: {
    position: 'absolute',
    top: '25%',
    right: '15%',
    transform: [{ rotate: '-20deg' }],
  },
  note3: {
    position: 'absolute',
    bottom: '30%',
    left: '5%',
    transform: [{ rotate: '45deg' }],
  },
  note4: {
    position: 'absolute',
    bottom: '20%',
    right: '20%',
    transform: [{ rotate: '-30deg' }],
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  logoContainer: {
    position: 'relative',
    marginBottom: 30,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(79, 195, 247, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(79, 195, 247, 0.3)',
  },
  logoRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: 'rgba(79, 195, 247, 0.2)',
    top: -10,
    left: -10,
  },
  appName: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 18,
    color: '#b0bec5',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '300',
  },
  descriptionContainer: {
    marginBottom: 50,
    paddingHorizontal: 20,
  },
  description: {
    fontSize: 16,
    color: '#e0e0e0',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '300',
  },
  getStartedButton: {
    marginBottom: 40,
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#4fc3f7',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 40,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 10,
  },
  buttonIcon: {
    marginLeft: 5,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 20,
  },
  feature: {
    alignItems: 'center',
    flex: 1,
  },
  featureText: {
    color: '#b0bec5',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '300',
  },
});

export default WelcomeScreen;

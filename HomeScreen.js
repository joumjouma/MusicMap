import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import MapView, { Marker, Callout } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

// Enhanced artist data with more granular popularity levels
const ARTISTS_DATA = [
  // Global superstars (visible at all zoom levels)
  { id: 1, name: 'Taylor Swift', country: 'USA', lat: 39.8283, lng: -98.5795, popularity: 'global', genre: 'Pop' },
  { id: 2, name: 'Drake', country: 'Canada', lat: 56.1304, lng: -106.3468, popularity: 'global', genre: 'Hip-Hop' },
  { id: 3, name: 'BTS', country: 'South Korea', lat: 35.9078, lng: 127.7669, popularity: 'global', genre: 'K-Pop' },
  { id: 4, name: 'Ed Sheeran', country: 'UK', lat: 55.3781, lng: -3.4360, popularity: 'global', genre: 'Pop' },
  { id: 5, name: 'Ariana Grande', country: 'USA', lat: 25.7617, lng: -80.1918, popularity: 'global', genre: 'Pop' },
  { id: 6, name: 'The Weeknd', country: 'Canada', lat: 45.5017, lng: -73.5673, popularity: 'global', genre: 'R&B' },
  { id: 7, name: 'Billie Eilish', country: 'USA', lat: 34.0522, lng: -118.2437, popularity: 'global', genre: 'Alternative' },
  
  // Major regional stars (visible at medium-high zoom)
  { id: 8, name: 'Stromae', country: 'Belgium', lat: 50.5039, lng: 4.4699, popularity: 'major_regional', genre: 'Electronic' },
  { id: 9, name: 'Angèle', country: 'Belgium', lat: 50.8503, lng: 4.3517, popularity: 'major_regional', genre: 'Pop' },
  { id: 10, name: 'Aya Nakamura', country: 'France', lat: 46.2276, lng: 2.2137, popularity: 'major_regional', genre: 'Afrobeat' },
  { id: 11, name: 'J Balvin', country: 'Colombia', lat: 4.7110, lng: -74.0721, popularity: 'major_regional', genre: 'Reggaeton' },
  { id: 12, name: 'Bad Bunny', country: 'Puerto Rico', lat: 18.2208, lng: -66.5901, popularity: 'major_regional', genre: 'Reggaeton' },
  { id: 13, name: 'Rosalía', country: 'Spain', lat: 40.4168, lng: -3.7038, popularity: 'major_regional', genre: 'Flamenco' },
  { id: 14, name: 'Blackpink', country: 'South Korea', lat: 37.5665, lng: 126.9780, popularity: 'major_regional', genre: 'K-Pop' },
  
  // Regional stars (visible at medium zoom)
  { id: 15, name: 'Sigrid', country: 'Norway', lat: 59.9139, lng: 10.7522, popularity: 'regional', genre: 'Pop' },
  { id: 16, name: 'Tones and I', country: 'Australia', lat: -37.8136, lng: 144.9631, popularity: 'regional', genre: 'Indie' },
  { id: 17, name: 'Maneskin', country: 'Italy', lat: 41.9028, lng: 12.4964, popularity: 'regional', genre: 'Rock' },
  { id: 18, name: 'Dua Lipa', country: 'UK', lat: 51.5074, lng: -0.1278, popularity: 'regional', genre: 'Pop' },
  { id: 19, name: 'Lana Del Rey', country: 'USA', lat: 40.7128, lng: -74.0060, popularity: 'regional', genre: 'Alternative' },
  { id: 20, name: 'Tame Impala', country: 'Australia', lat: -31.9505, lng: 115.8605, popularity: 'regional', genre: 'Psychedelic' },
  
  // Local stars (visible at high zoom)
  { id: 21, name: 'Local Band A', country: 'Germany', lat: 51.1657, lng: 10.4515, popularity: 'local_star', genre: 'Rock' },
  { id: 22, name: 'Local Artist B', country: 'Japan', lat: 36.2048, lng: 138.2529, popularity: 'local_star', genre: 'J-Pop' },
  { id: 23, name: 'Local Band C', country: 'Brazil', lat: -14.2350, lng: -51.9253, popularity: 'local_star', genre: 'Samba' },
  { id: 24, name: 'Local Artist D', country: 'Australia', lat: -25.2744, lng: 133.7751, popularity: 'local_star', genre: 'Indie' },
  { id: 25, name: 'Local Band E', country: 'India', lat: 20.5937, lng: 78.9629, popularity: 'local_star', genre: 'Bollywood' },
  { id: 26, name: 'Local Band F', country: 'Mexico', lat: 23.6345, lng: -102.5528, popularity: 'local_star', genre: 'Mariachi' },
  { id: 27, name: 'Local Artist G', country: 'Nigeria', lat: 9.0765, lng: 7.3986, popularity: 'local_star', genre: 'Afrobeats' },
  
  // Emerging artists (visible at very high zoom)
  { id: 28, name: 'Emerging Artist A', country: 'Sweden', lat: 59.3293, lng: 18.0686, popularity: 'emerging', genre: 'Electronic' },
  { id: 29, name: 'Emerging Band B', country: 'Iceland', lat: 64.9631, lng: -19.0208, popularity: 'emerging', genre: 'Post-Rock' },
  { id: 30, name: 'Emerging Artist C', country: 'Chile', lat: -35.6751, lng: -71.5430, popularity: 'emerging', genre: 'Folk' },
  { id: 31, name: 'Emerging Band D', country: 'New Zealand', lat: -40.9006, lng: 174.8860, popularity: 'emerging', genre: 'Indie' },
  { id: 32, name: 'Emerging Artist E', country: 'South Africa', lat: -30.5595, lng: 22.9375, popularity: 'emerging', genre: 'World' },
  { id: 33, name: 'Emerging Band F', country: 'Portugal', lat: 39.3999, lng: -8.2245, popularity: 'emerging', genre: 'Fado' },
  { id: 34, name: 'Emerging Artist G', country: 'Thailand', lat: 15.8700, lng: 100.9925, popularity: 'emerging', genre: 'Pop' },
  
  // Underground artists (visible at maximum zoom)
  { id: 35, name: 'Underground A', country: 'Finland', lat: 61.9241, lng: 25.7482, popularity: 'underground', genre: 'Metal' },
  { id: 36, name: 'Underground B', country: 'Poland', lat: 51.9194, lng: 19.1451, popularity: 'underground', genre: 'Electronic' },
  { id: 37, name: 'Underground C', country: 'Argentina', lat: -38.4161, lng: -63.6167, popularity: 'underground', genre: 'Tango' },
  { id: 38, name: 'Underground D', country: 'Greece', lat: 39.0742, lng: 21.8243, popularity: 'underground', genre: 'Rebetiko' },
  { id: 39, name: 'Underground E', country: 'Morocco', lat: 31.6295, lng: -7.9811, popularity: 'underground', genre: 'Gnawa' },
  { id: 40, name: 'Underground F', country: 'Vietnam', lat: 14.0583, lng: 108.2772, popularity: 'underground', genre: 'Traditional' },
];

const HomeScreen = ({ navigation }) => {
  const [region, setRegion] = useState({
    latitude: 20,
    longitude: 0,
    latitudeDelta: 100,
    longitudeDelta: 100,
  });
  const [visibleArtists, setVisibleArtists] = useState([]);
  const [selectedArtist, setSelectedArtist] = useState(null);

  // Calculate visible artists based on zoom level with more granular filtering
  useEffect(() => {
    const delta = region.latitudeDelta;
    let filteredArtists = [];
    
    if (delta <= 5) {
      // Maximum zoom - show all artists including underground
      filteredArtists = ARTISTS_DATA;
    } else if (delta <= 10) {
      // Very high zoom - show up to emerging artists
      filteredArtists = ARTISTS_DATA.filter(artist => 
        ['global', 'major_regional', 'regional', 'local_star', 'emerging'].includes(artist.popularity)
      );
    } else if (delta <= 20) {
      // High zoom - show up to local stars
      filteredArtists = ARTISTS_DATA.filter(artist => 
        ['global', 'major_regional', 'regional', 'local_star'].includes(artist.popularity)
      );
    } else if (delta <= 40) {
      // Medium-high zoom - show major regional and above
      filteredArtists = ARTISTS_DATA.filter(artist => 
        ['global', 'major_regional', 'regional'].includes(artist.popularity)
      );
    } else if (delta <= 80) {
      // Medium zoom - show regional and above
      filteredArtists = ARTISTS_DATA.filter(artist => 
        ['global', 'major_regional'].includes(artist.popularity)
      );
    } else {
      // Low zoom - show only global superstars
      filteredArtists = ARTISTS_DATA.filter(artist => 
        artist.popularity === 'global'
      );
    }
    
    setVisibleArtists(filteredArtists);
  }, [region]);

  const handleArtistPress = (artist) => {
    setSelectedArtist(artist);
    Alert.alert(
      artist.name,
      `${artist.genre} • ${artist.country}\n\nTap to learn more about this artist!`,
      [
        { text: 'Close', style: 'cancel' },
        { text: 'Learn More', onPress: () => console.log('Learn more about', artist.name) }
      ]
    );
  };

  const showHelp = () => {
    Alert.alert(
      'How to Use MusicMap',
      '🌍 Pan: Drag to explore different regions\n\n🔍 Zoom: Pinch to zoom in and out\n\n🎵 Artists: Tap on markers to learn about artists\n\n📍 Discovery: The more you zoom in, the more artists appear!\n\n• Global stars: Always visible\n• Major regional: Medium zoom\n• Regional: Higher zoom\n• Local stars: High zoom\n• Emerging: Very high zoom\n• Underground: Maximum zoom',
      [{ text: 'Got it!', style: 'default' }]
    );
  };

  const getMarkerColor = (popularity) => {
    switch (popularity) {
      case 'global': return '#ff6b6b';           // Red - Global superstars
      case 'major_regional': return '#ffa726';   // Orange - Major regional stars
      case 'regional': return '#4ecdc4';         // Teal - Regional stars
      case 'local_star': return '#45b7d1';       // Blue - Local stars
      case 'emerging': return '#ab47bc';         // Purple - Emerging artists
      case 'underground': return '#66bb6a';      // Green - Underground artists
      default: return '#ff6b6b';
    }
  };

  const getMarkerSize = (popularity) => {
    switch (popularity) {
      case 'global': return 0.12;           // Largest - Global superstars
      case 'major_regional': return 0.10;   // Large - Major regional stars
      case 'regional': return 0.08;         // Medium - Regional stars
      case 'local_star': return 0.06;       // Small - Local stars
      case 'emerging': return 0.05;         // Smaller - Emerging artists
      case 'underground': return 0.04;      // Smallest - Underground artists
      default: return 0.08;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Music Map</Text>
        <TouchableOpacity style={styles.helpButton} onPress={showHelp}>
          <Ionicons name="help-circle-outline" size={24} color="#4fc3f7" />
        </TouchableOpacity>
      </View>

      {/* Map */}
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        mapType="standard"
        showsUserLocation={false}
        showsMyLocationButton={false}
      >
        {visibleArtists.map((artist) => (
          <Marker
            key={artist.id}
            coordinate={{
              latitude: artist.lat,
              longitude: artist.lng,
            }}
            title={artist.name}
            description={`${artist.genre} • ${artist.country}`}
            onPress={() => handleArtistPress(artist)}
          >
            <View style={[
              styles.markerContainer,
              { backgroundColor: getMarkerColor(artist.popularity) }
            ]}>
              <Ionicons name="musical-note" size={16} color="#fff" />
            </View>
            <Callout onPress={() => handleArtistPress(artist)}>
              <View style={styles.calloutContainer}>
                <Text style={styles.calloutTitle}>{artist.name}</Text>
                <Text style={styles.calloutSubtitle}>{artist.genre} • {artist.country}</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#ff6b6b' }]} />
          <Text style={styles.legendText}>Global</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#ffa726' }]} />
          <Text style={styles.legendText}>Major</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#4ecdc4' }]} />
          <Text style={styles.legendText}>Regional</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#45b7d1' }]} />
          <Text style={styles.legendText}>Local</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#ab47bc' }]} />
          <Text style={styles.legendText}>Emerging</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#66bb6a' }]} />
          <Text style={styles.legendText}>Underground</Text>
        </View>
      </View>

      {/* Artist Count and Zoom Level */}
      <View style={styles.artistCount}>
        <Text style={styles.artistCountText}>
          {visibleArtists.length} artists visible
        </Text>
        <Text style={styles.zoomLevelText}>
          Zoom: {region.latitudeDelta <= 5 ? 'Maximum' : 
                 region.latitudeDelta <= 10 ? 'Very High' :
                 region.latitudeDelta <= 20 ? 'High' :
                 region.latitudeDelta <= 40 ? 'Medium-High' :
                 region.latitudeDelta <= 80 ? 'Medium' : 'Low'}
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
    backgroundColor: 'rgba(10, 10, 10, 0.9)',
    zIndex: 1000,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  helpButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(79, 195, 247, 0.1)',
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  calloutContainer: {
    width: 150,
    padding: 10,
  },
  calloutTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  calloutSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  legend: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
    marginVertical: 2,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  legendText: {
    color: '#fff',
    fontSize: 12,
  },
  artistCount: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingVertical: 10,
    borderRadius: 10,
  },
  artistCountText: {
    color: '#4fc3f7',
    fontSize: 14,
    fontWeight: '500',
  },
  zoomLevelText: {
    color: '#81c784',
    fontSize: 12,
    fontWeight: '400',
    marginTop: 2,
  },
});

export default HomeScreen;
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  PermissionsAndroid,
  Platform,
  ActivityIndicator,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';

const Part1Ques2 = ({ navigation }) => {
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ask for location permission
  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'App requires access to your location.',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  // Get current location
  const getCurrentLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      Alert.alert('Permission denied', 'Location access is required.');
      return;
    }

    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        setLatitude(latitude.toString());
        setLongitude(longitude.toString());
      },
      error => {
        console.error('Location error:', error);
        Alert.alert('Error', 'Failed to get location.');
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        forceRequestLocation: true,
        showLocationDialog: true,
      }
    );
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const handleNext = async () => {
    if (isSubmitting) return;

    if (!latitude || !longitude) {
      Alert.alert('Missing Data', 'Latitude or Longitude is empty.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Save logic placeholder
      console.log('Saving lat/long:', latitude, longitude);
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigation.navigate('Part1Ques3');
    } catch (error) {
      console.error('Error while saving:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Question 2</Text>
      <Text style={styles.title}>Latitude and Longitude</Text>
      <Text style={styles.title}>(अक्षांश और देशांतर)</Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Latitude (अक्षांश):</Text>
        <Text style={styles.value}>{latitude || 'Fetching...'}</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Longitude (देशांतर):</Text>
        <Text style={styles.value}>{longitude || 'Fetching...'}</Text>
      </View>

      <TouchableOpacity
        style={[styles.button, isSubmitting && { backgroundColor: '#ccc' }]}
        onPress={handleNext}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Next Page</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Part1Ques2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color:"black"
  },
  infoBox: {
    marginBottom: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#f1f1f1',
  },
  label: {
    fontSize: 16,
    color: '#555',
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});

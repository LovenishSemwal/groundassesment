import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  PermissionsAndroid,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { launchCamera } from 'react-native-image-picker';

const Part1Ques23 = ({ navigation }) => {
  const [answer, setAnswer] = useState('');
  const [transmissionName, setTransmissionName] = useState('');
  const [lat, setLat] = useState('');
  const [long, setLong] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);

  const requestLocation = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        Geolocation.getCurrentPosition(
          position => {
            setLat(position.coords.latitude.toString());
            setLong(position.coords.longitude.toString());
          },
          error => {
            Alert.alert('Location Error', error.message);
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      } else {
        Alert.alert('Permission Denied', 'Location access is required.');
      }
    } catch (err) {
      Alert.alert('Error', 'Could not request location permission.');
    }
  };

  useEffect(() => {
    if (answer === 'Yes') {
      requestLocation();
    } else {
      setTransmissionName('');
      setLat('');
      setLong('');
      setImageUri(null);
    }
  }, [answer]);

  const openCamera = () => {
    launchCamera(
      { mediaType: 'photo', cameraType: 'back', saveToPhotos: true },
      response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Camera Error', response.errorMessage || 'Error opening camera');
          return;
        }
        if (response.assets && response.assets.length > 0) {
          setImageUri(response.assets[0].uri);
        }
      }
    );
  };

  const handleNext = async () => {
    if (loading) return;
    setLoading(true);

    // Simulate saving and throttling
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Part1Ques24'); 
    }, 2000);
  };

  const isNextEnabled =
    answer === 'No' || (answer === 'Yes' && transmissionName.trim() !== '');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.innerContainer} keyboardShouldPersistTaps="handled">
        <Text style={styles.question}>क्या आपको कोई Transmission Line का टावर नज़र आ रहा है?</Text>
        <Text style={styles.question}>(Do you see any Transmission Line Tower in the area?)</Text>

        <TouchableOpacity
          style={[styles.optionButton, answer === 'No' && styles.selectedOption]}
          onPress={() => setAnswer('No')}
        >
          <Text style={[styles.optionText, answer === 'No' && { color: '#fff' }]}>
            No (नहीं)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionButton, answer === 'Yes' && styles.selectedOption]}
          onPress={() => setAnswer('Yes')}
        >
          <Text style={[styles.optionText, answer === 'Yes' && { color: '#fff' }]}>
            Yes (हाँ)
          </Text>
        </TouchableOpacity>

        {answer === 'Yes' && (
          <>
            <TextInput
              placeholder="Enter Transmission name"
              value={transmissionName}
              onChangeText={setTransmissionName}
              style={styles.input}
              placeholderTextColor="black"
              
            />

            <View style={styles.coordContainer}>
              <Text style={styles.label}>Latitude:</Text>
              <Text style={styles.coord}>{lat || 'Fetching...'}</Text>
            </View>

            <View style={styles.coordContainer}>
              <Text style={styles.label}>Longitude:</Text>
              <Text style={styles.coord}>{long || 'Fetching...'}</Text>
            </View>

            <TouchableOpacity style={styles.cameraButton} onPress={openCamera}>
              <Text style={styles.cameraButtonText}>📷 Open Camera</Text>
            </TouchableOpacity>

            {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
          </>
        )}

        <TouchableOpacity
          onPress={handleNext}
          disabled={!isNextEnabled || loading}
          style={[styles.nextButton, { opacity: isNextEnabled && !loading ? 1 : 0.5 }]}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.nextButtonText}>Next</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Part1Ques23;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  innerContainer: { padding: 24, flexGrow: 1 },
  question: { fontSize: 18, fontWeight: '600', marginBottom: 16, textAlign: 'center', color:"black" },
  optionButton: {
    backgroundColor: '#ccc',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  selectedOption: { backgroundColor: '#007bff' },
  optionText: { color: '#000', fontSize: 16, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    color:"black"
  },
  coordContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  label: { fontWeight: 'bold', marginRight: 8, fontSize: 16, color:"black" },
  coord: { fontSize: 16, color: '#333' },
  cameraButton: {
    backgroundColor: '#f0ad4e',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  cameraButtonText: { color: '#fff', fontSize: 16 },
  image: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginTop: 16,
    alignSelf: 'center',
  },
  nextButton: {
    backgroundColor: '#28a745',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  nextButtonText: { color: '#fff', fontSize: 18 },
});

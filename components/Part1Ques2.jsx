// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
//   PermissionsAndroid,
//   Platform,
//   ActivityIndicator,
// } from 'react-native';
// import Geolocation from 'react-native-geolocation-service';

// const Part1Ques2 = ({ navigation }) => {
//   const [latitude, setLatitude] = useState('');
//   const [longitude, setLongitude] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Ask for location permission
//   const requestLocationPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         const granted = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//           {
//             title: 'Location Permission',
//             message: 'App requires access to your location.',
//             buttonPositive: 'OK',
//           }
//         );
//         return granted === PermissionsAndroid.RESULTS.GRANTED;
//       } catch (err) {
//         console.warn(err);
//         return false;
//       }
//     }
//     return true;
//   };

//   // Get current location
//   const getCurrentLocation = async () => {
//     const hasPermission = await requestLocationPermission();
//     if (!hasPermission) {
//       Alert.alert('Permission denied', 'Location access is required.');
//       return;
//     }

//     Geolocation.getCurrentPosition(
//       position => {
//         const { latitude, longitude } = position.coords;
//         setLatitude(latitude.toString());
//         setLongitude(longitude.toString());
//       },
//       error => {
//         console.error('Location error:', error);
//         Alert.alert('Error', 'Failed to get location.');
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 15000,
//         maximumAge: 10000,
//         forceRequestLocation: true,
//         showLocationDialog: true,
//       }
//     );
//   };

//   useEffect(() => {
//     getCurrentLocation();
//   }, []);

//   const handleNext = async () => {
//     if (isSubmitting) return;

//     if (!latitude || !longitude) {
//       Alert.alert('Missing Data', 'Latitude or Longitude is empty.');
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       // Save logic placeholder
//       console.log('Saving lat/long:', latitude, longitude);
//       await new Promise(resolve => setTimeout(resolve, 1000));
//       navigation.navigate('Part1Ques3');
//     } catch (error) {
//       console.error('Error while saving:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Question 2</Text>
//       <Text style={styles.title}>Latitude and Longitude</Text>
//       <Text style={styles.title}>(अक्षांश और देशांतर)</Text>

//       <View style={styles.infoBox}>
//         <Text style={styles.label}>Latitude (अक्षांश):</Text>
//         <Text style={styles.value}>{latitude || 'Fetching...'}</Text>
//       </View>

//       <View style={styles.infoBox}>
//         <Text style={styles.label}>Longitude (देशांतर):</Text>
//         <Text style={styles.value}>{longitude || 'Fetching...'}</Text>
//       </View>

//       <TouchableOpacity
//         style={[styles.button, isSubmitting && { backgroundColor: '#ccc' }]}
//         onPress={handleNext}
//         disabled={isSubmitting}
//       >
//         {isSubmitting ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.buttonText}>Next Page</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Part1Ques2;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 24,
//     justifyContent: 'center',
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginBottom: 20,
//     color:"black"
//   },
//   infoBox: {
//     marginBottom: 20,
//     padding: 12,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     backgroundColor: '#f1f1f1',
//   },
//   label: {
//     fontSize: 16,
//     color: '#555',
//   },
//   value: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#333',
//     marginTop: 4,
//   },
//   button: {
//     backgroundColor: '#007bff',
//     padding: 14,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginTop: 30,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 18,
//   },
// });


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
import axios from 'axios';

// Backend base URL
const BASE_URL = 'https://apicombo5.pollfirst.in/api/TblPart1Question2';

const Part1Ques2 = ({ navigation, route }) => {
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [existingRecordId, setExistingRecordId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Extract passed params from route
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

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
        // console.warn(err);
        return false;
      }
    }
    return true;
  };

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
        // console.error('Location error:', error);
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

  const fetchExistingData = async () => {
    if (!researcherMobile) return;
    try {
      const response = await axios.get(`${BASE_URL}/GetByResearcherMobile/${researcherMobile}`);
      if (response.data.success && response.data.data.length > 0) {
        const record = response.data.data.find(
          item =>
            item.shape_Id === shapeId &&
            item.village_Name === village &&
            item.state === state &&
            item.dist === district
        );

        if (record) {
          setExistingRecordId(record.id);
          setLatitude(record.lat || '');
          setLongitude(record.long || '');
        }
      }
    } catch (error) {
      // console.warn('No previous data found or error occurred.', error);
    }
  };

  useEffect(() => {
    getCurrentLocation();
    fetchExistingData();
  }, []);

  const handleNext = async () => {
    if (isSubmitting) return;
    if (!latitude || !longitude) {
      Alert.alert('Missing Data', 'Latitude or Longitude is empty.');
      return;
    }

    setIsSubmitting(true);

    const isUpdate = !!existingRecordId;
    const apiUrl = isUpdate ? `${BASE_URL}/update` : `${BASE_URL}`;

    const payload = {
      id: isUpdate ? existingRecordId : 0,
      question: 'Latitude/Longitude',
      lat: latitude,
      long: longitude,
      state,
      dist: district,
      village_Name: village,
      shape_Id: shapeId,
      researcher_Mobile: researcherMobile,
      created_At: new Date().toISOString(),
      updated_At: new Date().toISOString(),
    };

    try {
      const response = await axios.post(apiUrl, payload);
      if (response.data.success) {
        Alert.alert('Success', isUpdate ? 'Record updated.' : 'Record inserted.');
        if (!isUpdate && response.data.data?.id) {
          setExistingRecordId(response.data.data.id);
        }
        navigation.navigate('Part1Ques3', {
          state,
          district,
          village,
          shapeId,
          researcherMobile,
        });
      } else {
        Alert.alert('Error', response.data.message || 'Failed to save.');
      }
    } catch (error) {
      // console.error('Save error:', error);
      Alert.alert('Error', 'Failed to save data.');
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
    color:"black"
  },
  infoBox: {
    marginVertical: 10,
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#ccc',
    color:"black"
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    color:"black"
  },
  value: {
    fontSize: 16,
    color:"black"
  },
  button: {
    marginTop: 20,
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default Part1Ques2;
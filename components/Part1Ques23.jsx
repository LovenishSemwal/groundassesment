// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   PermissionsAndroid,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import Geolocation from 'react-native-geolocation-service';
// import { launchCamera } from 'react-native-image-picker';

// const Part1Ques23 = ({ navigation }) => {
//   const [answer, setAnswer] = useState('');
//   const [transmissionName, setTransmissionName] = useState('');
//   const [lat, setLat] = useState('');
//   const [long, setLong] = useState('');
//   const [imageUri, setImageUri] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const requestLocation = async () => {
//     try {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
//       );
//       if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//         Geolocation.getCurrentPosition(
//           position => {
//             setLat(position.coords.latitude.toString());
//             setLong(position.coords.longitude.toString());
//           },
//           error => {
//             Alert.alert('Location Error', error.message);
//           },
//           { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
//         );
//       } else {
//         Alert.alert('Permission Denied', 'Location access is required.');
//       }
//     } catch (err) {
//       Alert.alert('Error', 'Could not request location permission.');
//     }
//   };

//   useEffect(() => {
//     if (answer === 'Yes') {
//       requestLocation();
//     } else {
//       setTransmissionName('');
//       setLat('');
//       setLong('');
//       setImageUri(null);
//     }
//   }, [answer]);

//   const openCamera = () => {
//     launchCamera(
//       { mediaType: 'photo', cameraType: 'back', saveToPhotos: true },
//       response => {
//         if (response.didCancel) return;
//         if (response.errorCode) {
//           Alert.alert('Camera Error', response.errorMessage || 'Error opening camera');
//           return;
//         }
//         if (response.assets && response.assets.length > 0) {
//           setImageUri(response.assets[0].uri);
//         }
//       }
//     );
//   };

//   const handleNext = async () => {
//     if (loading) return;
//     setLoading(true);

//     // Simulate saving and throttling
//     setTimeout(() => {
//       setLoading(false);
//       navigation.navigate('Part1Ques24'); 
//     }, 2000);
//   };

//   const isNextEnabled =
//     answer === 'No' || (answer === 'Yes' && transmissionName.trim() !== '');

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       style={styles.container}
//     >
//       <ScrollView contentContainerStyle={styles.innerContainer} keyboardShouldPersistTaps="handled">
//         <Text style={styles.question}>क्या आपको कोई Transmission Line का टावर नज़र आ रहा है?</Text>
//         <Text style={styles.question}>(Do you see any Transmission Line Tower in the area?)</Text>

//         <TouchableOpacity
//           style={[styles.optionButton, answer === 'No' && styles.selectedOption]}
//           onPress={() => setAnswer('No')}
//         >
//           <Text style={[styles.optionText, answer === 'No' && { color: '#fff' }]}>
//             No (नहीं)
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.optionButton, answer === 'Yes' && styles.selectedOption]}
//           onPress={() => setAnswer('Yes')}
//         >
//           <Text style={[styles.optionText, answer === 'Yes' && { color: '#fff' }]}>
//             Yes (हाँ)
//           </Text>
//         </TouchableOpacity>

//         {answer === 'Yes' && (
//           <>
//             <TextInput
//               placeholder="Enter Transmission name"
//               value={transmissionName}
//               onChangeText={setTransmissionName}
//               style={styles.input}
//               placeholderTextColor="black"

//             />

//             <View style={styles.coordContainer}>
//               <Text style={styles.label}>Latitude:</Text>
//               <Text style={styles.coord}>{lat || 'Fetching...'}</Text>
//             </View>

//             <View style={styles.coordContainer}>
//               <Text style={styles.label}>Longitude:</Text>
//               <Text style={styles.coord}>{long || 'Fetching...'}</Text>
//             </View>

//             <TouchableOpacity style={styles.cameraButton} onPress={openCamera}>
//               <Text style={styles.cameraButtonText}>📷 Open Camera</Text>
//             </TouchableOpacity>

//             {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
//           </>
//         )}

//         <TouchableOpacity
//           onPress={handleNext}
//           disabled={!isNextEnabled || loading}
//           style={[styles.nextButton, { opacity: isNextEnabled && !loading ? 1 : 0.5 }]}
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.nextButtonText}>Next</Text>
//           )}
//         </TouchableOpacity>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default Part1Ques23;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#fff' },
//   innerContainer: { padding: 24, flexGrow: 1 },
//   question: { fontSize: 18, fontWeight: '600', marginBottom: 16, textAlign: 'center', color:"black" },
//   optionButton: {
//     backgroundColor: '#ccc',
//     padding: 14,
//     borderRadius: 8,
//     marginBottom: 12,
//   },
//   selectedOption: { backgroundColor: '#007bff' },
//   optionText: { color: '#000', fontSize: 16, textAlign: 'center' },
//   input: {
//     borderWidth: 1,
//     borderColor: '#aaa',
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 16,
//     marginBottom: 16,
//     color:"black"
//   },
//   coordContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
//   label: { fontWeight: 'bold', marginRight: 8, fontSize: 16, color:"black" },
//   coord: { fontSize: 16, color: '#333' },
//   cameraButton: {
//     backgroundColor: '#f0ad4e',
//     paddingVertical: 10,
//     borderRadius: 8,
//     marginTop: 12,
//     alignItems: 'center',
//   },
//   cameraButtonText: { color: '#fff', fontSize: 16 },
//   image: {
//     width: 200,
//     height: 200,
//     borderRadius: 12,
//     marginTop: 16,
//     alignSelf: 'center',
//   },
//   nextButton: {
//     backgroundColor: '#28a745',
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 24,
//   },
//   nextButtonText: { color: '#fff', fontSize: 18 },
// });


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
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import axios from 'axios';

const API_BASE_URL = 'https://apicombo5.pollfirst.in/api/TblPart1Question23';

const Part1Ques23 = ({ navigation, route }) => {
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const [answer, setAnswer] = useState('');
  const [transmissionName, setTransmissionName] = useState('');
  const [lat, setLat] = useState('');
  const [long, setLong] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState(null);

  // New state to track if data has loaded once
  const [hasLoaded, setHasLoaded] = useState(false);

  // New state to track if user is currently editing/just took the photo
  const [isEditingPhoto, setIsEditingPhoto] = useState(false);

  useEffect(() => {
    if (researcherMobile && state && district && village && shapeId && !hasLoaded) {
      fetchExistingRecord();
    }
  }, [researcherMobile, state, district, village, shapeId, hasLoaded]);

  const clearForm = () => {
    setAnswer('');
    setTransmissionName('');
    setLat('');
    setLong('');
    setImageUri(null);
    setHasLoaded(false); // reset load flag on clear
    setIsEditingPhoto(false);
  };

  const fetchExistingRecord = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/GetByResearcherMobile/${researcherMobile}`);

      if (res.data && Array.isArray(res.data)) {
        const record = res.data.find(
          r =>
            r.state === state &&
            r.dist === district &&
            r.village_Name === village &&
            String(r.shape_Id) === String(shapeId)
        );

        if (record) {
          setRecordId(record.id);

          const ans = record.answer ? record.answer.trim().toLowerCase() : '';
          setAnswer(ans === 'yes' ? 'Yes' : ans === 'no' ? 'No' : '');

          setTransmissionName(record.describe_The_Structure || '');

          setLat(record.lat || '');
          setLong(record.long || '');

          if (record.photo) {
            setImageUri(`https://apicombo5.pollfirst.in/${record.photo}`);
            setIsEditingPhoto(false); // Photo from server, so show Done
          } else {
            setImageUri(null);
            setIsEditingPhoto(false);
          }

          setHasLoaded(true); // mark as loaded to prevent resetting input
        } else {
          setRecordId(null);
          clearForm();
        }
      } else {
        setRecordId(null);
        clearForm();
      }
    } catch (error) {
      Alert.alert('Error fetching data', error.message);
      setRecordId(null);
      clearForm();
    } finally {
      setLoading(false);
    }
  };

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
    }
  }, [answer]);

  useEffect(() => {
    if (answer === 'No') {
      setTransmissionName('');
      setLat('');
      setLong('');
      setImageUri(null);
      setIsEditingPhoto(false);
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
          setIsEditingPhoto(true);  // User just took new photo — show preview
        }
      }
    );
  };

  const openGallery = () => {
    launchImageLibrary(
      { mediaType: 'photo', selectionLimit: 1 },
      (response) => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Gallery Error', response.errorMessage || 'Error opening gallery');
          return;
        }
        if (response.assets && response.assets.length > 0) {
          setImageUri(response.assets[0].uri);
          setIsEditingPhoto(true); // gallery se li hai to bhi preview mode
        }
      }
    );
  };

  const addRecord = async () => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append('Question', 'Do you see any Transmission Line Tower in the area?');
      formData.append('Answer', answer);
      formData.append('Transmission_Name', transmissionName);
      formData.append('Lat', lat);
      formData.append('Long', long);
      formData.append('State', state || '');
      formData.append('Dist', district || '');
      formData.append('Village_Name', village || '');
      formData.append('Shape_Id', shapeId || '');
      formData.append('Researcher_Mobile', researcherMobile ? researcherMobile.toString() : '0');

      if (imageUri && !imageUri.startsWith('http')) {
        const fileName = imageUri.split('/').pop();
        const match = /\.(\w+)$/.exec(fileName);
        const type = match ? `image/${match[1]}` : `image`;

        formData.append('file', {
          uri: imageUri,
          name: fileName,
          type,
        });
      }

      const response = await axios.post(`${API_BASE_URL}/Add`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data && response.data.success) {
        Alert.alert('Success', 'Record added successfully');
        setRecordId(response.data.data.id);
        setIsEditingPhoto(false); // Reset editing photo mode on successful save
        return true;
      } else {
        Alert.alert('Failed', response.data.message || 'Failed to add record');
        return false;
      }
    } catch (error) {
      Alert.alert('Error', error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateRecord = async () => {
    if (!recordId) {
      Alert.alert('Error', 'Record ID missing for update');
      return false;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append('Id', recordId.toString());
      formData.append('Question', 'Do you see any Transmission Line Tower in the area?');
      formData.append('Answer', answer);
      formData.append('Transmission_Name', transmissionName);
      formData.append('Lat', lat);
      formData.append('Long', long);
      formData.append('State', state || '');
      formData.append('Dist', district || '');
      formData.append('Village_Name', village || '');
      formData.append('Shape_Id', shapeId || '');
      formData.append('Researcher_Mobile', researcherMobile ? researcherMobile.toString() : '0');

      if (imageUri && !imageUri.startsWith('http')) {
        const fileName = imageUri.split('/').pop();
        formData.append('photo', {
          uri: imageUri,
          name: fileName,
          type: 'image/jpeg',
        });
      }

      const response = await axios.post(`${API_BASE_URL}/Update`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data && response.data.success) {
        Alert.alert('Success', 'Record updated successfully');
        setIsEditingPhoto(false); // Reset editing photo mode on successful update
        return true;
      } else {
        Alert.alert('Failed', response.data.message || 'Failed to update record');
        return false;
      }
    } catch (error) {
      Alert.alert('Error', error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (loading) return;

    let success = false;

    if (recordId) {
      success = await updateRecord();
    } else {
      success = await addRecord();
    }

    if (success) {
      setIsEditingPhoto(false);
      navigation.navigate('Part1Ques24', {
        state,
        district,
        village,
        shapeId,
        researcherMobile,
      });
    }
  };

  const isNextEnabled = answer === 'No' || (answer === 'Yes' && transmissionName.trim() !== '');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.innerContainer} keyboardShouldPersistTaps="handled">
        <Text style={styles.question}>क्या आपको कोई Transmission Line का टावर नज़र आ रहा है?</Text>
        <Text style={styles.question}>(Do you see any Transmission Line Tower in the area?)</Text>

        <TouchableOpacity
          style={[styles.optionButton, answer.toLowerCase() === 'no' && styles.selectedOption]}
          onPress={() => setAnswer('No')}
        >
          <Text style={[styles.optionText, answer.toLowerCase() === 'no' && { color: '#fff' }]}>
            No (नहीं)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionButton, answer.toLowerCase() === 'yes' && styles.selectedOption]}
          onPress={() => setAnswer('Yes')}
        >
          <Text style={[styles.optionText, answer.toLowerCase() === 'yes' && { color: '#fff' }]}>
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

            <TouchableOpacity style={styles.cameraButton} onPress={openGallery}>
              <Text style={styles.cameraButtonText}>🖼 Choose from Gallery</Text>
            </TouchableOpacity>

            {imageUri && isEditingPhoto ? (
              <Image source={{ uri: imageUri }} style={styles.image} />
            ) : imageUri && !isEditingPhoto ? (
              <View style={styles.doneContainer}>
                <Text style={styles.doneText}>Done</Text>
              </View>
            ) : null}
          </>
        )}

        <TouchableOpacity
          onPress={handleNext}
          disabled={!isNextEnabled || loading}
          style={[styles.nextButton, { opacity: isNextEnabled && !loading ? 1 : 0.5 }]}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.nextButtonText}>Next</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Part1Ques23;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  innerContainer: { padding: 24, flexGrow: 1 },
  question: { fontSize: 18, fontWeight: '600', marginBottom: 16, textAlign: 'center', color: 'black' },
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
    color: 'black',
  },
  coordContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  label: { fontWeight: 'bold', marginRight: 8, fontSize: 16, color: 'black' },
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
  doneContainer: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginTop: 16,
    alignSelf: 'center',
    backgroundColor: '#d4edda', // light green background
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#28a745',
  },
  doneText: {
    fontSize: 24,
    color: '#28a745',
    fontWeight: 'bold',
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

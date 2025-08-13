// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Image,
//   ScrollView,
//   Alert,
//   Platform,
//   ActivityIndicator
// } from 'react-native';
// import { useForm, Controller } from 'react-hook-form';
// import { launchCamera } from 'react-native-image-picker';

// const Part1Ques10 = ({ navigation, route }) => {
//   const [count, setCount] = useState(0);
//   const [photos, setPhotos] = useState([]);
//   const [treeCountInput, setTreeCountInput] = useState('0');
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const { control, handleSubmit, setValue } = useForm();

//   const handleCountChange = (num) => {
//     setCount(num);
//     setPhotos(Array(num).fill(null));
//     for (let i = 0; i < num; i++) {
//       setValue(`input_${i}`, '');
//     }
//   };

//   const handlePhoto = (index) => {
//     const options = { mediaType: 'photo', saveToPhotos: true, cameraType: 'back', quality: 1 };

//     launchCamera(options, (response) => {
//       if (response.didCancel) {
//         console.log('User cancelled camera');
//       } else if (response.errorCode) {
//         console.log('Camera error:', response.errorMessage);
//       } else {
//         let uri = response.assets?.[0]?.uri || null;
//         if (Platform.OS === 'android' && uri && !uri.startsWith('file://')) {
//           uri = 'file://' + uri;
//         }

//         const updatedPhotos = [...photos];
//         updatedPhotos[index] = uri;
//         setPhotos(updatedPhotos);
//       }
//     });
//   };

//   const onSubmit = async (data) => {
//     setIsSubmitting(true);

//     // Simulate data save delay
//     setTimeout(() => {
//       setIsSubmitting(false);
//       navigation.navigate('Part1Ques11', route.params);
//     }, 1000);
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Enter Number of Trees</Text>
//       <Text style={styles.title}>(पेड़ों की संख्या दर्ज करें)</Text>

//       <View style={[styles.countInputRow, { gap: 10 }]}>
//         <TextInput
//           style={styles.countInput}
//           placeholder="Enter a number"
//           placeholderTextColor="black"
//           keyboardType="numeric"
//           value={treeCountInput}
//           onChangeText={setTreeCountInput}
//         />
//         <TouchableOpacity
//           style={styles.setButton}
//           onPress={() => {
//             const num = parseInt(treeCountInput, 10);
//             if (!isNaN(num) && num >= 0) {
//               handleCountChange(num);
//             } else {
//               Alert.alert('Please enter a valid number');
//             }
//           }}
//         >
//           <Text style={styles.setButtonText}>Set</Text>
//         </TouchableOpacity>
//       </View>

//       <Text style={styles.title}>What types of trees are there – name and photo</Text>
//       <Text style={styles.title}>(किस तरह के पेड़ हैं - नाम तथा फोटो)</Text>

//       {Array.from({ length: count }).map((_, index) => (
//         <View key={index} style={styles.inputRow}>
//           <Controller
//             control={control}
//             name={`input_${index}`}
//             render={({ field: { onChange, value } }) => (
//               <TextInput
//                 style={styles.input}
//                 placeholder={`Tree Name ${index + 1}`}
//                 placeholderTextColor="black"
//                 value={value}
//                 onChangeText={onChange}
//               />
//             )}
//           />
//           <TouchableOpacity style={styles.photoButton} onPress={() => handlePhoto(index)}>
//             <Text style={styles.photoText}>📷</Text>
//           </TouchableOpacity>
//           {photos[index] && <Image source={{ uri: photos[index] }} style={styles.imagePreview} />}
//         </View>
//       ))}

//       {(count >= 0) && (
//         <TouchableOpacity
//           style={[styles.submitButton, { opacity: isSubmitting ? 0.6 : 1 }]}
//           disabled={
//             isSubmitting ||
//             (count > 0 &&
//               Array.from({ length: count }).some((_, i) => {
//                 const fieldValue = control._formValues?.[`input_${i}`];
//                 return !fieldValue || fieldValue.trim() === '';
//               })
//             )
//           }
//           onPress={handleSubmit(onSubmit)}
//         >
//           <Text style={styles.submitButtonText}>
//             {isSubmitting ? (
//               <ActivityIndicator color="#fff" />
//             ) : (
//               <Text style={styles.nextButtonText}>Next</Text>
//             )}
//           </Text>
//         </TouchableOpacity>
//       )}
//     </ScrollView>
//   );
// };

// export default Part1Ques10;

// const styles = StyleSheet.create({
//   container: {
//     padding: 24,
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 20,
//     marginBottom: 16,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     color: 'black',
//   },
//   countInputRow: {
//     marginBottom: 20,
//     flexDirection: 'row',
//     justifyContent: 'center',
//   },
//   countInput: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     fontSize: 16,
//     width: 150,
//     textAlign: 'center',
//     color: 'black',
//   },
//   setButton: {
//     backgroundColor: '#007BFF',
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     borderRadius: 8,
//   },
//   setButtonText: {
//     color: 'white',
//     fontSize: 16,
//   },
//   inputRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     color: 'black',
//   },
//   input: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     color: 'black',
//   },
//   photoButton: {
//     marginLeft: 10,
//     backgroundColor: '#007BFF',
//     borderRadius: 6,
//     padding: 10,
//   },
//   photoText: {
//     color: '#fff',
//     fontSize: 16,
//   },
//   imagePreview: {
//     marginLeft: 10,
//     width: 60,
//     height: 60,
//     borderRadius: 8,
//     borderColor: '#999',
//     borderWidth: 1,
//   },
//   submitButton: {
//     marginTop: 32,
//     backgroundColor: '#28A745',
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   submitButtonText: {
//     color: '#fff',
//     fontSize: 18,
//   },
//   nextButtonText: {
//     color: '#fff',
//     fontSize: 18,
//   },
// });



import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  Platform,
  ActivityIndicator
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import axios from 'axios';

const API_BASE_URL = 'https://apicombo5.pollfirst.in/api/TblPart1Question10';

const Part1Ques10 = ({ navigation, route }) => {
  const [count, setCount] = useState(0);
  const [photos, setPhotos] = useState([]);
  const [treeCountInput, setTreeCountInput] = useState('0');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recordIds, setRecordIds] = useState([]); // For update - store each tree's record id

  const { control, handleSubmit, setValue, getValues } = useForm();

  const {
    state = '',
    district = '',
    village = '',
    shapeId = '',
    researcherMobile = '',
    recordId = null,
  } = route.params || {};

  useEffect(() => {
    if (researcherMobile) {
      fetchDataByResearcherMobile(researcherMobile);
    }
  }, []);

  const fetchDataByResearcherMobile = async (mobile) => {
    try {
      const res = await axios.get(`${API_BASE_URL}/GetByResearcherMobile/${mobile}`);
      if (res.data.success) {
        const records = res.data.data;

        // Filter frontend me ShapeId se
        const filteredRecords = records.filter(
          (record) => record.shapeId === shapeId
        );

        if (filteredRecords.length > 0) {
          let treeNames = [];
          let ids = [];

          filteredRecords.forEach(record => {
            ids.push(record.id);
            if (record.treeName) {
              try {
                const parsed = JSON.parse(record.treeName);
                if (Array.isArray(parsed)) {
                  treeNames.push(...parsed);
                } else {
                  treeNames.push(record.treeName);
                }
              } catch {
                treeNames.push(record.treeName);
              }
            }
          });

          // Remove duplicates
          treeNames = [...new Set(treeNames)];

          setRecordIds(ids);
          setCount(treeNames.length);
          setPhotos(Array(treeNames.length).fill(null));
          treeNames.forEach((name, i) => setValue(`input_${i}`, name));
          setTreeCountInput(treeNames.length.toString());
        } else {
          Alert.alert('No records found for this village');
        }
      } else {
        Alert.alert('No records found');
      }
    } catch (error) {
      Alert.alert('Failed to fetch data');
    }
  };


  const uploadMultiple = async () => {
    setIsSubmitting(true);
    try {
      if (count === 0) {
        // Sirf ek default tree insert karo
        const formData = new FormData();
        formData.append('TreeName', JSON.stringify([]));
        formData.append('Question', 'Some default question text');
        formData.append('State', state);
        formData.append('Dist', district);
        formData.append('VillageName', village);
        formData.append('ShapeId', shapeId);
        formData.append('ResearcherMobile', researcherMobile);

        const res = await axios.post(`${API_BASE_URL}/upload`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        if (!res.data.success) {
          Alert.alert('Error', 'Failed to upload');
          return;
        }
      } else {
        // Pehle wala multi-tree loop
        for (let i = 0; i < count; i++) {
          const formData = new FormData();
          formData.append('TreeName', JSON.stringify([getValues(`input_${i}`)]));
          formData.append('Question', 'Some default question text');
          formData.append('State', state);
          formData.append('Dist', district);
          formData.append('VillageName', village);
          formData.append('ShapeId', shapeId);
          formData.append('ResearcherMobile', researcherMobile);

          if (photos[i]) {
            let uri = photos[i];
            const filename = uri.split('/').pop();
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : 'image/jpeg';
            if (Platform.OS === 'android' && !uri.startsWith('file://')) {
              uri = 'file://' + uri;
            }
            formData.append('treePhoto', { uri, name: filename, type });
          }

          const res = await axios.post(`${API_BASE_URL}/upload`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });

          if (!res.data.success) {
            Alert.alert('Error', `Failed to upload tree ${i + 1}`);
            return;
          }
        }
      }

      Alert.alert('Success', 'Uploaded successfully');
      navigation.navigate('Part1Ques11', { state, district, village, shapeId, researcherMobile });
    } catch (error) {
      Alert.alert('Upload failed', error.message);
    } finally {
      setIsSubmitting(false);
    }
  };


  const updateMultiple = async () => {
    if (count === 0) {
      Alert.alert("No trees to update");
      return;
    }

    if (recordIds.length !== count) {
      Alert.alert("Mismatch between record IDs and tree count");
      return;
    }

    setIsSubmitting(true);

    try {
      for (let i = 0; i < count; i++) {
        const formData = new FormData();

        formData.append('Id', recordIds[i].toString());
        formData.append('TreeName', JSON.stringify([getValues(`input_${i}`)]));
        formData.append('Question', 'Some default question text');
        formData.append('State', state);
        formData.append('Dist', district);
        formData.append('VillageName', village);
        formData.append('ShapeId', shapeId);
        formData.append('ResearcherMobile', researcherMobile);

        if (photos.length > 0 && photos[i]) {
          let uri = photos[i];
          const filename = uri.split('/').pop();
          const match = /\.(\w+)$/.exec(filename);
          const type = match ? `image/${match[1]}` : 'image/jpeg';

          if (Platform.OS === 'android' && !uri.startsWith('file://')) {
            uri = 'file://' + uri;
          }

          formData.append('treePhoto', {
            uri,
            name: filename,
            type,
          });
        }

        const res = await axios.post(`${API_BASE_URL}/update`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        if (!res.data.success) {
          Alert.alert('Error', `Failed to update tree ${i + 1}`);
          setIsSubmitting(false);
          return;
        }
      }

      Alert.alert('Success', 'All trees updated successfully');
      navigation.navigate('Part1Ques11', { state, district, village, shapeId, researcherMobile });
    } catch (error) {
      Alert.alert('Update failed', error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmit = () => {
    if (recordId) {
      updateMultiple();
    } else {
      uploadMultiple();
    }
  };

  const handleCountChange = (num) => {
    setCount(num);
    setPhotos(Array(num).fill(null));
    for (let i = 0; i < num; i++) {
      setValue(`input_${i}`, '');
    }
  };

  const handlePhoto = (index) => {
    const options = { mediaType: 'photo', saveToPhotos: true, cameraType: 'back', quality: 1 };

    launchCamera(options, (response) => {
      if (response.didCancel) {
        // console.log('User cancelled camera');
      } else if (response.errorCode) {
        // console.log('Camera error:', response.errorMessage);
      } else {
        let uri = response.assets?.[0]?.uri || null;
        if (Platform.OS === 'android' && uri && !uri.startsWith('file://')) {
          uri = 'file://' + uri;
        }

        const updatedPhotos = [...photos];
        updatedPhotos[index] = uri;
        setPhotos(updatedPhotos);
      }
    });
  };


  // Gallery se image pick karne ka function
  const pickImageFromGallery = (index) => {
    const options = { mediaType: 'photo', quality: 1 };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorMessage) {
        console.log('Image Picker Error: ', response.errorMessage);
      } else {
        let uri = response.assets[0].uri;
        if (Platform.OS === 'android' && uri && !uri.startsWith('file://')) {
          uri = 'file://' + uri;
        }

        const updatedPhotos = [...photos];
        updatedPhotos[index] = uri;
        setPhotos(updatedPhotos);
      }
    });
  };



  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Enter Number of Trees</Text>
      <Text style={styles.title}>(पेड़ों की संख्या दर्ज करें)</Text>

      <View style={[styles.countInputRow, { gap: 10 }]}>
        <TextInput
          style={styles.countInput}
          placeholder="Enter a number"
          placeholderTextColor="black"
          keyboardType="numeric"
          value={treeCountInput}
          onChangeText={setTreeCountInput}
        />
        <TouchableOpacity
          style={styles.setButton}
          onPress={() => {
            const num = parseInt(treeCountInput, 10);
            if (!isNaN(num) && num >= 0) {
              handleCountChange(num);
            } else {
              Alert.alert('Please enter a valid number');
            }
          }}
        >
          <Text style={styles.setButtonText}>Set</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>What types of trees are there – name and photo</Text>
      <Text style={styles.title}>(किस तरह के पेड़ हैं - नाम तथा फोटो)</Text>

      {Array.from({ length: count }).map((_, index) => (
        <View key={index} style={styles.inputRow}>
          <Controller
            control={control}
            name={`input_${index}`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder={`Tree Name ${index + 1}`}
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          <TouchableOpacity
            style={styles.photoButton}
            onPress={() => handlePhoto(index)}
          >
            <Text style={styles.photoText}>📷</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.photoButton}
            onPress={() => pickImageFromGallery(index)}
          >
            <Text style={styles.photoText}>🖼</Text>
          </TouchableOpacity>

          {photos[index] && <Image source={{ uri: photos[index] }} style={styles.imagePreview} />}
        </View>
      ))}

      {(count >= 0) && (
        <TouchableOpacity
          style={[styles.submitButton, { opacity: isSubmitting ? 0.6 : 1 }]}
          disabled={
            isSubmitting ||
            (count > 0 &&
              Array.from({ length: count }).some((_, i) => {
                const fieldValue = control._formValues?.[`input_${i}`];
                return !fieldValue || fieldValue.trim() === '';
              }))
          }
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? <ActivityIndicator color="#fff" /> : 'Next'}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

export default Part1Ques10;

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    marginBottom: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'black',
  },
  countInputRow: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  countInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    width: 150,
    textAlign: 'center',
    color: 'black',
  },
  setButton: {
    backgroundColor: '#007BFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  setButtonText: {
    color: 'white',
    fontSize: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    color: 'black',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: 'black',
  },
  photoButton: {
    marginLeft: 10,
    backgroundColor: '#007BFF',
    borderRadius: 6,
    padding: 10,
  },
  photoText: {
    color: '#fff',
    fontSize: 16,
  },
  imagePreview: {
    marginLeft: 10,
    width: 60,
    height: 60,
    borderRadius: 8,
    borderColor: '#999',
    borderWidth: 1,
  },
  submitButton: {
    marginTop: 32,
    backgroundColor: '#28A745',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
  },
});

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ActivityIndicator,
//   StyleSheet,
//   PermissionsAndroid,
//   Platform,
// } from 'react-native';
// import { useForm, Controller } from 'react-hook-form';
// import Geolocation from 'react-native-geolocation-service';
// import { useNavigation } from '@react-navigation/native';

// const Part1Ques25 = () => {
//   const navigation = useNavigation();
//   const { control, handleSubmit, watch, setValue } = useForm();
//   const [loading, setLoading] = useState(false);
//   const roadCrossing = watch('roadCrossing');

//   useEffect(() => {
//     if (roadCrossing === 'Yes') {
//       getLocation();
//     }
//   }, [roadCrossing]);

//   const requestLocationPermission = async () => {
//     if (Platform.OS === 'android') {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//         {
//           title: 'Location Permission',
//           message: 'This app needs access to your location',
//           buttonNeutral: 'Ask Me Later',
//           buttonNegative: 'Cancel',
//           buttonPositive: 'OK',
//         }
//       );
//       return granted === PermissionsAndroid.RESULTS.GRANTED;
//     }
//     return true;
//   };

//   const getLocation = async () => {
//     const hasPermission = await requestLocationPermission();
//     if (!hasPermission) {
//       console.warn('Location permission denied');
//       return;
//     }

//     Geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;
//         setValue('latitude', String(latitude));
//         setValue('longitude', String(longitude));
//       },
//       (error) => {
//         console.error('Location error:', error);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 15000,
//         maximumAge: 10000,
//         forceRequestLocation: true,
//       }
//     );
//   };

//   const onSubmit = async (data) => {
//     if (loading) return;
//     setLoading(true);

//     try {
//       console.log('Saving Q25 data:', data);
//       await new Promise((resolve) => setTimeout(resolve, 1500));
//       navigation.navigate('Part1Ques26');
//     } catch (error) {
//       console.error('Save failed', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.form}>
//         <Text style={styles.label}>Road Crossing</Text>

//         <View style={styles.radioGroup}>
//           <Controller
//             control={control}
//             name="roadCrossing"
//             defaultValue=""
//             rules={{ required: true }}
//             render={({ field: { onChange, value } }) => (
//               <>
//                 <TouchableOpacity
//                   style={[
//                     styles.radioButton,
//                     value === 'No' && styles.selectedRadio,
//                   ]}
//                   onPress={() => onChange('No')}
//                 >
//                   <Text style={styles.radioText(value === 'No')}>No</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   style={[
//                     styles.radioButton,
//                     value === 'Yes' && styles.selectedRadio,
//                   ]}
//                   onPress={() => onChange('Yes')}
//                 >
//                   <Text style={styles.radioText(value === 'Yes')}>Yes</Text>
//                 </TouchableOpacity>
//               </>
//             )}
//           />
//         </View>

//         {roadCrossing === 'Yes' && (
//           <>
//             {/* <Text style={styles.labelfields}>Name</Text>
//             <Controller
//               control={control}
//               name="name"
//               defaultValue=""
//               render={({ field: { onChange, value } }) => (
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Enter name"
//                   placeholderTextColor="black"
//                   value={value}
//                   onChangeText={onChange}
//                 />
//               )}
//             /> */}

//             <Text style={styles.labelfields}>Latitude</Text>
//             <Controller
//               control={control}
//               name="latitude"
//               defaultValue=""
//               render={({ field: { value } }) => (
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Latitude"
//                   placeholderTextColor="black"
//                   value={value}
//                   editable={false}
//                 />
//               )}
//             />

//             <Text style={styles.labelfields}>Longitude</Text>
//             <Controller
//               control={control}
//               name="longitude"
//               defaultValue=""
//               render={({ field: { value } }) => (
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Longitude"
//                   placeholderTextColor="black"
//                   value={value}
//                   editable={false}
//                 />
//               )}
//             />
//           </>
//         )}

//         <TouchableOpacity
//           style={styles.nextButton}
//           onPress={handleSubmit(onSubmit)}
//           disabled={loading}
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.nextText}>Next</Text>
//           )}
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default Part1Ques25;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center', // vertically center
//     alignItems: 'center',     // horizontally center
//     backgroundColor: '#f7f9fc',
//   },
//   form: {
//     width: '90%',
//     padding: 20,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 5,
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginTop: 16,
//     marginBottom: 6,
//     color: '#333',
//     textAlign:"center"
//   },
//   labelfields: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginTop: 16,
//     marginBottom: 6,
//     color: '#333',
//   },
//   radioGroup: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginVertical: 12,
//   },
//   radioButton: {
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#007AFF',
//     backgroundColor: '#fff',
//   },
//   selectedRadio: {
//     backgroundColor: '#007AFF',
//   },
//   radioText: (selected) => ({
//     color: selected ? '#fff' : '#007AFF',
//     fontWeight: '600',
//   }),
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 12,
//     borderRadius: 8,
//     backgroundColor: '#f9f9f9',
//     marginTop: 6,
//     color:"black"
//   },
//   nextButton: {
//     backgroundColor: '#007AFF',
//     marginTop: 30,
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   nextText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
// });

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import Geolocation from 'react-native-geolocation-service';
import { useNavigation, useRoute } from '@react-navigation/native'; // 
import axios from 'axios';

const BASE_URL = 'https://apicombo5.pollfirst.in/api/TblPart1Question25'; // backend URL

const Part1Ques25 = () => {
  const navigation = useNavigation();
  const route = useRoute();  // route access karo
  const {
    state = '',
    district = '',
    village = '',
    shapeId = '',
    researcherMobile = '',  // Dashboard se milega yeh
  } = route.params || {};  // default empty object agar kuch na aaye toh

  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      roadCrossing: '',
      latitude: '',
      longitude: '',
      researcherMobile: researcherMobile,  // yahan set karo jo route se aaya
    },
  });

  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('insert');
  const [updateId, setUpdateId] = useState(null);

  const roadCrossing = watch('roadCrossing');

  useEffect(() => {
    if (roadCrossing === 'Yes') {
      getLocation();
    }
  }, [roadCrossing]);

  useEffect(() => {
    if (researcherMobile && researcherMobile.length === 10) {
      // console.log("Fetching records for mobile:", researcherMobile);
      fetchRecordsByMobile(researcherMobile);
    }
  }, [researcherMobile]); // Sirf tab chale jab valid mobile aaye

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const getLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      // console.warn('Location permission denied');
      return;
    }

    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setValue('latitude', String(latitude));
        setValue('longitude', String(longitude));
      },
      (error) => {
        // console.error('Location error:', error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const fetchRecordsByMobile = async (mobile) => {
    if (!mobile) return; // safety check
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/researcher/${mobile}`);
      if (Array.isArray(res.data) && res.data.length > 0) {
        // ✅ extra filter lagao
        const rec = res.data.find(
          (item) =>
            item.question === 'Road Crossing' &&
            item.state === state &&
            item.dist === district &&
            item.village_name === village &&
            item.shape_id === shapeId
        );

        if (rec) {
          setValue('roadCrossing', rec.answer || '');
          setValue('latitude', rec.lat || '');
          setValue('longitude', rec.long || '');
          setUpdateId(rec.id);
          setMode('update');
        } else {
          // Agar match na mile toh insert mode rakho
          setMode('insert');
          setUpdateId(null);
          setValue('roadCrossing', '');
          setValue('latitude', '');
          setValue('longitude', '');
        }
      } else {
        // No record found — reset fields
        setMode('insert');
        setUpdateId(null);
        setValue('roadCrossing', '');
        setValue('latitude', '');
        setValue('longitude', '');
      }
    } catch (error) {
      if (error.response?.status === 404) {
        setMode('insert');
        setUpdateId(null);
      } else {
        Alert.alert('Error', 'Failed to fetch records');
      }
    } finally {
      setLoading(false);
    }
  };


  const insertRecord = async (data) => {
    try {
      const payload = {
        question: 'Road Crossing',
        answer: data.roadCrossing,
        lat: data.latitude || null,
        long: data.longitude || null,
        researcher_mobile: Number(data.researcherMobile),
        state: state,         // extra params backend ko bhi bhej sakte ho agar chaho
        dist: district,
        village_name: village,
        shape_id: shapeId,
      };
      const res = await axios.post(BASE_URL, payload);
      Alert.alert('Success', 'Data inserted successfully');
      setUpdateId(res.data.data.id);
      setMode('update');
    } catch (error) {
      Alert.alert('Error', 'Failed to insert data');
      // console.error(error);
    }
  };

  const updateRecord = async (data) => {
    try {
      const payload = {
        id: updateId,
        question: 'Road Crossing',
        answer: data.roadCrossing,
        lat: data.latitude || null,
        long: data.longitude || null,
        researcher_mobile: Number(data.researcherMobile),
        state: state,
        dist: district,
        village_name: village,
        shape_id: shapeId,
      };
      await axios.post(`${BASE_URL}/update`, payload);
      Alert.alert('Success', 'Data updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update data');
      // console.error(error);
    }
  };

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);

    try {
      if (mode === 'insert') {
        await insertRecord(data);
      } else {
        await updateRecord(data);
      }
      navigation.navigate('Part1Ques26', {
        state,
        district,
        village,
        shapeId,
        researcherMobile,
      }); // aage bhi bhej do params
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
      // console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Road Crossing</Text>
        <View style={styles.radioGroup}>
          <Controller
            control={control}
            name="roadCrossing"
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <>
                <TouchableOpacity
                  style={[styles.radioButton, value === 'No' && styles.selectedRadio]}
                  onPress={() => onChange('No')}
                >
                  <Text style={styles.radioText(value === 'No')}>No</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.radioButton, value === 'Yes' && styles.selectedRadio]}
                  onPress={() => onChange('Yes')}
                >
                  <Text style={styles.radioText(value === 'Yes')}>Yes</Text>
                </TouchableOpacity>
              </>
            )}
          />
        </View>

        {roadCrossing === 'Yes' && (
          <>
            <Text style={styles.labelfields}>Latitude</Text>
            <Controller
              control={control}
              name="latitude"
              render={({ field: { value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Latitude"
                  placeholderTextColor="black"
                  value={value}
                  editable={false}
                />
              )}
            />
            <Text style={styles.labelfields}>Longitude</Text>
            <Controller
              control={control}
              name="longitude"
              render={({ field: { value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Longitude"
                  placeholderTextColor="black"
                  value={value}
                  editable={false}
                />
              )}
            />
          </>
        )}

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.nextText}>{mode === 'insert' ? 'Submit' : 'Update & Next'}</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Part1Ques25;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // vertically center
    alignItems: 'center', // horizontally center
    backgroundColor: '#f7f9fc',
  },
  form: {
    width: '90%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
    color: '#333',
    textAlign: 'center',
  },
  labelfields: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
    color: '#333',
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
  },
  radioButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    backgroundColor: '#fff',
  },
  selectedRadio: {
    backgroundColor: '#007AFF',
  },
  radioText: (selected) => ({
    color: selected ? '#fff' : '#007AFF',
    fontWeight: '600',
  }),
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    marginTop: 6,
    color: 'black',
  },
  nextButton: {
    backgroundColor: '#007AFF',
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});  
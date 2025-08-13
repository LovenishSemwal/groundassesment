// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator,
//   StyleSheet,
// } from 'react-native';
// import { useForm, useFieldArray, Controller } from 'react-hook-form';
// import { useNavigation } from '@react-navigation/native';

// const Part2Ques8 = () => {
//   const navigation = useNavigation();
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const { control, handleSubmit } = useForm({
//     defaultValues: {
//       people: [{ name: '', background: '', mobile: '', reason: '' }],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: 'people',
//   });

//   const onSubmit = async (data) => {
//     if (isSubmitting) return;

//     setIsSubmitting(true);

//     try {
//       // Simulate storing data
//       await new Promise((resolve) => setTimeout(resolve, 2000));

//       console.log('Form Data:', data);

//       // Navigate to next screen
//       navigation.navigate('Part2Ques9');
//     } catch (error) {
//       console.error('Error saving data:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.heading}>कौन से लोग जमीन अधिग्रहण में समस्या खड़ी कर सकते हैं?</Text>

//       {fields.map((item, index) => (
//         <View key={item.id} style={styles.card}>
//           {fields.length > 1 && (
//             <TouchableOpacity
//               style={styles.removeButton}
//               onPress={() => remove(index)}
//             >
//               <Text style={styles.removeButtonText}>❌</Text>
//             </TouchableOpacity>
//           )}

//           <Text style={styles.label}>नाम (Name):</Text>
//           <Controller
//             control={control}
//             name={`people[${index}].name`}
//             render={({ field: { onChange, value } }) => (
//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter name"
//                 placeholderTextColor="black"
//                 value={value}
//                 onChangeText={onChange}
//               />
//             )}
//           />

//           <Text style={styles.label}>क्या काम करते हैं? (Background and work):</Text>
//           <Controller
//             control={control}
//             name={`people[${index}].background`}
//             render={({ field: { onChange, value } }) => (
//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter background and work"
//                 placeholderTextColor="black"
//                 value={value}
//                 onChangeText={onChange}
//               />
//             )}
//           />

//           <Text style={styles.label}>Mobile Number:</Text>
//           <Controller
//             control={control}
//             name={`people[${index}].mobile`}
//             render={({ field: { onChange, value } }) => (
//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter mobile number"
//                 placeholderTextColor="black"
//                 keyboardType="phone-pad"
//                 value={value}
//                 onChangeText={onChange}
//               />
//             )}
//           />

//           <Text style={styles.label}>वजह (Reason):</Text>
//           <Controller
//             control={control}
//             name={`people[${index}].reason`}
//             render={({ field: { onChange, value } }) => (
//               <TextInput
//                 style={styles.inputArea}
//                 placeholder="Enter reason"
//                 placeholderTextColor="black"
//                 multiline
//                 numberOfLines={6}
//                 value={value}
//                 onChangeText={onChange}
//               />
//             )}
//           />
//         </View>
//       ))}

//       <TouchableOpacity
//         style={styles.addButton}
//         onPress={() =>
//           append({ name: '', background: '', mobile: '', reason: '' })
//         }
//       >
//         <Text style={styles.addButtonText}>+ Add More</Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={styles.nextButton}
//         onPress={handleSubmit(onSubmit)}
//         disabled={isSubmitting}
//       >
//         {isSubmitting ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.nextButtonText}>Next</Text>
//         )}
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// export default Part2Ques8;

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     paddingBottom: 40,
//   },
//   heading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     color:"black"
//   },
//   card: {
//     backgroundColor: '#f1f1f1',
//     borderRadius: 10,
//     padding: 16,
//     marginBottom: 16,
//     position: 'relative',
//   },
//   removeButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     zIndex: 1,
//   },
//   removeButtonText: {
//     fontSize: 18,
//     color: 'red',
//   },
//   label: {
//     marginTop: 8,
//     fontWeight: '600',
//     color:"black"
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 8,
//     borderRadius: 6,
//     marginTop: 4,
//     color:"black"
//   },
//   inputArea: {
//     height:150,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 8,
//     borderRadius: 6,
//     marginTop: 4,
//     textAlignVertical: 'top',
//     color:"black"
//   },
//   addButton: {
//     backgroundColor: '#007bff',
//     padding: 12,
//     borderRadius: 6,
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   addButtonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   nextButton: {
//     backgroundColor: '#28a745',
//     padding: 14,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
//   nextButtonText: {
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
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const API_BASE_URL = 'https://apicombo5.pollfirst.in/api/tblPart2Question8';

const Part2Ques8 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  // React Hook Form setup
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      people: [{ name: '', background: '', mobile: '', reason: '' }],
    },
  });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'people',
  });

  // --- READ API: Load existing data by researcher mobile on component mount
  useEffect(() => {
    if (researcherMobile && village && shapeId) {
      fetchExistingData(researcherMobile, village, shapeId);
    } else {
      // Reset form if required params missing
      replace([{ name: '', background: '', mobile: '', reason: '' }]);
      setEditMode(false);
    }
  }, [researcherMobile, village, shapeId]);


  const fetchExistingData = async (mobile, village, shapeId) => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/mobile/${mobile}`);
      const dataFromApi = response.data;

      if (dataFromApi && dataFromApi.length > 0) {
        // Filter locally on village and shapeId
        const filteredData = dataFromApi.filter(item =>
          item.village_name === village && item.shape_id === shapeId
        );

        const peopleData = filteredData.map((item) => ({
          name: item.name || '',
          background: item.background_and_work || '',
          mobile: item.mobile || '',
          reason: item.reason || '',
          id: item.id,
        }));

        replace(peopleData);
        setEditMode(peopleData.length > 0);
      } else {
        // No data for this village & shapeId, reset form
        replace([{ name: '', background: '', mobile: '', reason: '' }]);
        setEditMode(false);
      }
    } catch (error) {
      // console.log('No previous data found or error:', error);
      replace([{ name: '', background: '', mobile: '', reason: '' }]);
      setEditMode(false);
    } finally {
      setIsLoading(false);
    }
  };



  // --- CREATE or UPDATE: on form submit
  const onSubmit = async (data) => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      if (editMode) {
        // UPDATE logic
        for (const person of data.people) {
          // If id is available, update that record, else create new
          if (person.id) {
            const updatePayload = {
              id: person.id,
              question: "कौन से लोग जमीन अधिग्रहण में समस्या खड़ी कर सकते हैं?", // Set if you want
              answer: "",
              name: person.name,
              background_and_work: person.background,
              mobile: person.mobile,
              reason: person.reason,
              state: state || "",
              dist: district || "",
              village_name: village || "",
              shape_id: shapeId || "",
              researcher_mobile: researcherMobile || null,
            };

            await axios.post(`${API_BASE_URL}/update`, updatePayload);
          } else {
            // New record, POST create
            const createPayload = {
              question: "कौन से लोग जमीन अधिग्रहण में समस्या खड़ी कर सकते हैं?",
              answer: "",
              name: person.name,
              background_and_work: person.background,
              mobile: person.mobile,
              reason: person.reason,
              state: state || "",
              dist: district || "",
              village_name: village || "",
              shape_id: shapeId || "",
              researcher_mobile: researcherMobile || null,
            };

            await axios.post(API_BASE_URL, createPayload);
          }
        }
        Alert.alert('Success', 'Data updated successfully.');
      } else {
        // CREATE logic
        for (const person of data.people) {
          const payload = {
            question: "कौन से लोग जमीन अधिग्रहण में समस्या खड़ी कर सकते हैं?",
            answer: "",
            name: person.name,
            background_and_work: person.background,
            mobile: person.mobile,
            reason: person.reason,
            state: state || "",
            dist: district || "",
            village_name: village || "",
            shape_id: shapeId || "",
            researcher_mobile: researcherMobile || null,
          };

          await axios.post(API_BASE_URL, payload);
        }
        Alert.alert('Success', 'Data inserted successfully.');
      }

      // Navigate to next question with params
      navigation.navigate('Part2Ques9', {
        state,
        district,
        village,
        shapeId,
        researcherMobile,
      });
    } catch (error) {
      console.error('Error saving data:', error);
      Alert.alert('Error', 'Failed to save data. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', flex: 1 }]}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>कौन से लोग जमीन अधिग्रहण में समस्या खड़ी कर सकते हैं?</Text>

      {fields.map((item, index) => (
        <View key={item.id} style={styles.card}>
          {fields.length > 1 && (
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => remove(index)}
            >
              <Text style={styles.removeButtonText}>❌</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.label}>नाम (Name):</Text>
          <Controller
            control={control}
            name={`people[${index}].name`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder="Enter name"
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          <Text style={styles.label}>क्या काम करते हैं? (Background and work):</Text>
          <Controller
            control={control}
            name={`people[${index}].background`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder="Enter background and work"
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          <Text style={styles.label}>Mobile Number:</Text>
          <Controller
            control={control}
            name={`people[${index}].mobile`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder="Enter mobile number"
                placeholderTextColor="black"
                keyboardType="phone-pad"
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          <Text style={styles.label}>वजह (Reason):</Text>
          <Controller
            control={control}
            name={`people[${index}].reason`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.inputArea}
                placeholder="Enter reason"
                placeholderTextColor="black"
                multiline
                numberOfLines={6}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
        </View>
      ))}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          append({ name: '', background: '', mobile: '', reason: '' })
        }
      >
        <Text style={styles.addButtonText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.nextButton, isSubmitting && { backgroundColor: '#6c757d' }]}
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.nextButtonText}>{editMode ? 'Update' : 'Next'}</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Part2Ques8;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: "black",
  },
  card: {
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    position: 'relative',
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
  },
  removeButtonText: {
    fontSize: 18,
    color: 'red',
  },
  label: {
    marginTop: 8,
    fontWeight: '600',
    color: "black",
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    marginTop: 4,
    color: "black",
  },
  inputArea: {
    height: 150,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    marginTop: 4,
    textAlignVertical: 'top',
    color: "black",
  },
  addButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  nextButton: {
    backgroundColor: '#28a745',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

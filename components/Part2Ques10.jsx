// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   TextInput,
//   StyleSheet,
//   ActivityIndicator,
// } from 'react-native';
// import { useForm, Controller } from 'react-hook-form';
// import { useNavigation } from '@react-navigation/native';

// const Part2Ques10 = () => {
//   const navigation = useNavigation();
//   const { control, handleSubmit, watch } = useForm({
//     defaultValues: {
//       Status: '',
//       Details: '',
//     },
//   });

//   const Status = watch('Status');
//   const [loading, setLoading] = useState(false);

//   const onSubmit = async (data) => {
//     if (loading) return;
//     setLoading(true);

//     try {
//       console.log('Form data:', data);
//       await new Promise((res) => setTimeout(res, 1000)); // Simulate API
//       navigation.navigate('InitScreen');
//     } catch (err) {
//       console.error('Error saving:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.questionText}>
//          क्या गाँव में कोई टकराव या संघर्ष हुआ है? (जैसे जातीय हिंसा, समुदायों के बीच झगड़े आदि){"\n"}
//         Has there been any conflict in the village? (e.g., caste violence, sectarian clashes, etc.)
//       </Text>

//       {/* Radio Buttons */}
//       <Controller
//         control={control}
//         name="Status"
//         render={({ field: { value, onChange } }) => (
//           <View style={styles.optionsContainer}>
//             <TouchableOpacity
//               style={[styles.optionButton, value === 'No' && styles.selected]}
//               onPress={() => onChange('No')}
//             >
//               <Text style={styles.optionText}>नहीं (No)</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={[styles.optionButton, value === 'Yes' && styles.selected]}
//               onPress={() => onChange('Yes')}
//             >
//               <Text style={styles.optionText}>हाँ (Yes)</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       />

//       {/* Conditional Details Field */}
//       {Status === 'Yes' && (
//         <Controller
//           control={control}
//           name="Details"
//           render={({ field: { value, onChange } }) => (
//             <TextInput
//               style={styles.textArea}
//               placeholder="Enter details..."
//               placeholderTextColor="black"
//               multiline
//               numberOfLines={4}
//               value={value}
//               onChangeText={onChange}
//             />
//           )}
//         />
//       )}

//       {/* Next Button */}
//       <TouchableOpacity
//         style={styles.nextButton}
//         onPress={handleSubmit(onSubmit)}
//         disabled={loading}
//       >
//         {loading ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.nextButtonText}>Next</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Part2Ques10;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#fff',
//   },
//   questionText: {
//     fontSize: 18,
//     fontWeight: '500',
//     marginBottom: 20,
//     color:"black"
//   },
//   optionsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 20,
//   },
//   optionButton: {
//     padding: 12,
//     borderWidth: 1,
//     borderColor: '#333',
//     borderRadius: 8,
//     backgroundColor: '#f0f0f0',
//   },
//   selected: {
//     backgroundColor: '#4CAF50',
//     borderColor: '#4CAF50',
//   },
//   optionText: {
//     fontSize: 16,
//     color: '#000',
//   },
//   textArea: {
//     borderColor: '#888',
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 10,
//     textAlignVertical: 'top',
//     marginBottom: 20,
//     minHeight: 100,
//     color:"black"
//   },
//   nextButton: {
//     backgroundColor: '#007bff',
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   nextButtonText: {
//     color: '#fff',
//     fontSize: 16,
//   },
// });

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const API_BASE = 'https://apicombo5.pollfirst.in/api/tblPart2Question10'; // Update your API endpoint here

const Part2Ques10 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Extracting params from route (similar to Part2Ques6)
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const { control, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      Status: '',
      Details: '',
    },
  });

  const Status = watch('Status');
  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState(null);

  // Fetch existing data on mount
  useEffect(() => {
    const fetchExistingData = async () => {
      if (!researcherMobile) return;

      try {
        const res = await axios.get(`${API_BASE}/mobile/${researcherMobile}`);
        if (res.data && res.data.length > 0) {
          // Find record matching question and location params
          const existing = res.data.find(
            (item) =>
              item.question ===
                'क्या गाँव में कोई टकराव या संघर्ष हुआ है? (जैसे जातीय हिंसा, समुदायों के बीच झगड़े आदि)' &&
              item.state === state &&
              item.dist === district &&
              item.village_name === village &&
              item.shape_id === shapeId
          );

          if (existing) {
            setRecordId(existing.id);
            setValue('Status', existing.answer);
            setValue('Details', existing.details || '');
          }
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch existing data');
      }
    };

    fetchExistingData();
  }, [researcherMobile, state, district, village, shapeId, setValue]);

  // Validation and submission
  const onSubmit = async (data) => {
    if (!data.Status) {
      Alert.alert('Validation', 'Please select an option');
      return;
    }
    if (data.Status === 'Yes' && (!data.Details || data.Details.trim() === '')) {
      Alert.alert('Validation', 'Please enter details');
      return;
    }

    setLoading(true);

    const payload = {
      question: 'क्या गाँव में कोई टकराव या संघर्ष हुआ है? (जैसे जातीय हिंसा, समुदायों के बीच झगड़े आदि)',
      answer: data.Status,
      details: data.Status === 'Yes' ? data.Details.trim() : '',
      state,
      dist: district,
      village_name: village,
      shape_id: shapeId,
      researcher_mobile: researcherMobile,
    };

    try {
      if (recordId) {
        await axios.post(`${API_BASE}/update`, { ...payload, id: recordId });
      } else {
        const res = await axios.post(`${API_BASE}`, payload);
        setRecordId(res.data.item.id);
      }

      Alert.alert('Success', 'Data saved successfully!', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Part2Ques11', {
              state,
              district,
              village,
              shapeId,
              researcherMobile,
            }),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.questionText}>
        क्या गाँव में कोई टकराव या संघर्ष हुआ है? (जैसे जातीय हिंसा, समुदायों के बीच झगड़े आदि){"\n"}
        Has there been any conflict in the village? (e.g., caste violence, sectarian clashes, etc.)
      </Text>

      {/* Radio Buttons */}
      <Controller
        control={control}
        name="Status"
        render={({ field: { value, onChange } }) => (
          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[styles.optionButton, value === 'No' && styles.selected]}
              onPress={() => {
                onChange('No');
                setValue('Details', ''); // Clear details if No
              }}
              disabled={loading}
            >
              <Text style={styles.optionText}>नहीं (No)</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.optionButton, value === 'Yes' && styles.selected]}
              onPress={() => onChange('Yes')}
              disabled={loading}
            >
              <Text style={styles.optionText}>हाँ (Yes)</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Conditional Details Field */}
      {Status === 'Yes' && (
        <Controller
          control={control}
          name="Details"
          render={({ field: { value, onChange } }) => (
            <TextInput
              style={styles.textArea}
              placeholder="Enter details..."
              placeholderTextColor="black"
              multiline
              numberOfLines={4}
              value={value}
              onChangeText={onChange}
              editable={!loading}
            />
          )}
        />
      )}

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.nextButton, loading && styles.nextButtonDisabled]}
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.nextButtonText}>Next</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Part2Ques10;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  questionText: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 20,
    color: 'black',
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  optionButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  selected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  optionText: {
    fontSize: 16,
    color: '#000',
  },
  textArea: {
    borderColor: '#888',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: 'top',
    marginBottom: 20,
    minHeight: 100,
    color: 'black',
  },
  nextButton: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: '#A5D6A7',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});


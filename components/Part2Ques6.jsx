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

// const Part2Ques6 = () => {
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
//       navigation.navigate('Part2Ques7');
//     } catch (err) {
//       console.error('Error saving:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.questionText}>
//          क्या यहाँ कोई NGO, यूनियन या स्थानीय समूह हैं जो प्रोजेक्ट का विरोध करते हैं?{"\n"}
//         (Are there active NGOs, unions, or groups opposing infrastructure projects?)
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

// export default Part2Ques6;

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
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const API_BASE = 'https://apicombo5.pollfirst.in/api/tblPart2Question6'; // Your actual API endpoint

const Part2Ques6 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const [selectedOption, setSelectedOption] = useState(null);
  const [details, setDetails] = useState('');
  const [recordId, setRecordId] = useState(null);
  const [loading, setLoading] = useState(false);

  const options = [
    { key: 'No', label: 'नहीं (No)' },
    { key: 'Yes', label: 'हाँ (Yes)' },
  ];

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
              'क्या यहाँ कोई NGO, यूनियन या स्थानीय समूह हैं जो प्रोजेक्ट का विरोध करते हैं?' &&
              item.state === state &&
              item.dist === district &&
              item.village_name === village &&
              item.shape_id === shapeId
          );

          if (existing) {
            setRecordId(existing.id);
            setSelectedOption(existing.answer);
            setDetails(existing.details || '');
          }
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch existing data');
      }
    };

    fetchExistingData();
  }, [researcherMobile, state, district, village, shapeId]);

  const handleSubmit = async () => {
    if (!selectedOption) {
      Alert.alert('Validation', 'Please select an option');
      return;
    }
    if (selectedOption === 'Yes' && details.trim() === '') {
      Alert.alert('Validation', 'Please enter details');
      return;
    }

    setLoading(true);

    const payload = {
      question: 'क्या यहाँ कोई NGO, यूनियन या स्थानीय समूह हैं जो प्रोजेक्ट का विरोध करते हैं?',
      answer: selectedOption,
      details: selectedOption === 'Yes' ? details.trim() : '',
      state,
      dist: district,
      village_name: village,
      shape_id: shapeId,
      researcher_mobile: researcherMobile,
    };

    console.log('Submitting payload:', payload);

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
          onPress: () =>
            navigation.navigate('Part2Ques7', {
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
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.question}>
        क्या यहाँ कोई NGO, यूनियन या स्थानीय समूह हैं जो प्रोजेक्ट का विरोध करते हैं?{"\n"}
        (Are there active NGOs, unions, or groups opposing infrastructure projects?)
      </Text>

      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionButton,
              selectedOption === option.key && styles.selectedButton,
            ]}
            onPress={() => {
              setSelectedOption(option.key);
              if (option.key === 'No') setDetails(''); // Clear details if No selected
            }}
            disabled={loading}
          >
            <Text
              style={[
                styles.optionText,
                selectedOption === option.key && styles.selectedText,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>

        ))}
      </View>

      {selectedOption === 'Yes' && (
        <TextInput
          style={styles.textArea}
          multiline
          numberOfLines={4}
          placeholder="Enter details..."
          placeholderTextColor="black"
          value={details}
          onChangeText={setDetails}
          editable={!loading}
        />
      )}

      <TouchableOpacity
        style={[styles.nextButton, loading && styles.nextButtonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.nextButtonText}>Next</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexGrow: 1,
    backgroundColor: '#f2f2f2',
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  optionsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  selectedButton: {
    backgroundColor: '#4CAF50',
    borderColor: '#388E3C',
  },
  optionText: {
    fontSize: 16,
    color: '#000',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textArea: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#888',
    padding: 10,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 20,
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

export default Part2Ques6;

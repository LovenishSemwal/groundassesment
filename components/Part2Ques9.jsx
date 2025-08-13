// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   TextInput,
//   ActivityIndicator,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// const Part2Ques9 = () => {
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [otherText, setOtherText] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigation = useNavigation();

//   const options = [
//     { key: 'a', label: 'Inadequate Compensation will be given (उचित मुआवजा नहीं मिलेगा)' },
//     { key: 'b', label: 'Negative Impact on our land (हमारी जमीन पर खराब असर पड़ेगा)' },
//     { key: 'c', label: 'Health concerns - risk of disease (स्वास्थ्य पर प्रभाव, इससे बीमारी का खतरा है)' },
//     { key: 'd', label: 'Long-term impact on crops (फसल पर दीर्घकालिक असर)' },
//     { key: 'e', label: 'Fear of pollution (प्रदूषण का डर)' },
//     { key: 'f', label: 'Other (please specify) (अन्य (कृपया उल्लेख करें))' },
    
//   ];

//   const handleNext = async () => {
//     if (!selectedOption || isSubmitting) return;

//     if (selectedOption === 'f' && !otherText.trim()) {
//       alert('Please enter details for "Others"');
//       return;
//     }

//     setIsSubmitting(true);
//     try {
//       // Simulate saving data
//       const response = {
//         selected: selectedOption,
//         otherDetails: selectedOption === 'f' ? otherText : null,
//       };
//       console.log('Saving response:', response);

//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       navigation.navigate('Part2Ques10');
//     } catch (error) {
//       console.error('Failed to save response:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.question}>
//         Solar/Wind/Power पररयोजना को लेकर उनकी धचिंताएँ क्या हैं  (Concern regarding the project)
//       </Text>

//       <View style={styles.optionsContainer}>
//         {options.map((option) => (
//           <TouchableOpacity
//             key={option.key}
//             style={[
//               styles.optionButton,
//               selectedOption === option.key && styles.selectedButton,
//             ]}
//             onPress={() => setSelectedOption(option.key)}
//             disabled={isSubmitting}
//           >
//             <Text
//               style={[
//                 styles.optionText,
//                 selectedOption === option.key && styles.selectedText,
//               ]}
//             >
//               {option.label}
//             </Text>
//           </TouchableOpacity>
//         ))}

//         {/* Show TextArea for "Others" */}
//         {selectedOption === 'f' && (
//           <TextInput
//             style={styles.textArea}
//             placeholder="Please specify (कृपया उल्लेख करें)"
//             placeholderTextColor="black"
//             multiline
//             numberOfLines={4}
//             value={otherText}
//             onChangeText={setOtherText}
//             editable={!isSubmitting}
//           />
//         )}
//       </View>

//       <TouchableOpacity
//         style={[
//           styles.nextButton,
//           (!selectedOption || isSubmitting) && styles.nextButtonDisabled,
//         ]}
//         onPress={handleNext}
//         disabled={!selectedOption || isSubmitting}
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

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     flexGrow: 1,
//     justifyContent: 'flex-start',
//     backgroundColor: '#f2f2f2',
//   },
//   question: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 20,
//     textAlign: 'center',
//     color: '#333',
//   },
//   optionsContainer: {
//     width: '100%',
//   },
//   optionButton: {
//     backgroundColor: '#fff',
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     marginBottom: 12,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     alignItems: 'center',
//   },
//   selectedButton: {
//     backgroundColor: '#2196F3',
//     borderColor: '#1976D2',
//   },
//   optionText: {
//     fontSize: 16,
//     color: '#000',
//   },
//   selectedText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   textArea: {
//     backgroundColor: '#fff',
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 12,
//     marginTop: 10,
//     minHeight: 100,
//     textAlignVertical: 'top',
//     color:"black"
//   },
//   nextButton: {
//     marginTop: 30,
//     backgroundColor: '#4CAF50',
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   nextButtonDisabled: {
//     backgroundColor: '#A5D6A7',
//   },
//   nextButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default Part2Ques9;


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const API_BASE = 'https://apicombo5.pollfirst.in/api/tblPart2Question9'; // apni API endpoint yahan dalein

const Part2Ques9 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const options = [
    { key: 'a', label: 'Inadequate Compensation will be given (उचित मुआवजा नहीं मिलेगा)' },
    { key: 'b', label: 'Negative Impact on our land (हमारी जमीन पर खराब असर पड़ेगा)' },
    { key: 'c', label: 'Health concerns - risk of disease (स्वास्थ्य पर प्रभाव, इससे बीमारी का खतरा है)' },
    { key: 'd', label: 'Long-term impact on crops (फसल पर दीर्घकालिक असर)' },
    { key: 'e', label: 'Fear of pollution (प्रदूषण का डर)' },
    { key: 'f', label: 'Other (please specify) (अन्य (कृपया उल्लेख करें))' },
  ];

  const [selectedOption, setSelectedOption] = useState(null);
  const [otherText, setOtherText] = useState('');
  const [recordId, setRecordId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchExistingData = async () => {
      if (!researcherMobile) return;

      try {
        const res = await axios.get(`${API_BASE}/mobile/${researcherMobile}`);
        if (res.data && res.data.length > 0) {
          const existing = res.data.find(
            (item) =>
              item.question ===
                'Solar/Wind/Power पररयोजना को लेकर उनकी धचिंताएँ क्या हैं  (Concern regarding the project)' &&
              item.state === state &&
              item.dist === district &&
              item.village_name === village &&
              item.shape_id === shapeId
          );

          if (existing) {
            setRecordId(existing.id);

            const matchedOption = options.find((opt) => opt.label === existing.answer);
            if (matchedOption) {
              setSelectedOption(matchedOption.key);
              setOtherText(''); // clear others text if option matches
            } else {
              setSelectedOption('f'); // 'Other' key
              setOtherText(existing.details || '');
            }

            if (existing.answer === 'Other (please specify) (अन्य (कृपया उल्लेख करें))') {
              setOtherText(existing.details || '');
            }
          }
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch existing data');
      }
    };

    fetchExistingData();
  }, [researcherMobile, state, district, village, shapeId]);

  const handleOptionSelect = (key) => {
    setSelectedOption(key);
    if (key !== 'f') {
      setOtherText('');
    }
  };

  const handleNext = async () => {
    if (!selectedOption) {
      Alert.alert('Validation', 'Please select an option');
      return;
    }
    if (selectedOption === 'f' && otherText.trim() === '') {
      Alert.alert('Validation', 'Please enter details for "Others"');
      return;
    }

    setLoading(true);

    const payload = {
      question: 'Solar/Wind/Power पररयोजना को लेकर उनकी धचिंताएँ क्या हैं  (Concern regarding the project)',
      answer:
        selectedOption === 'f'
          ? 'Other (please specify) (अन्य (कृपया उल्लेख करें))'
          : options.find((opt) => opt.key === selectedOption)?.label || '',
      details: selectedOption === 'f' ? otherText.trim() : '',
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
          onPress: () =>
            navigation.navigate('Part2Ques10', {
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
        Solar/Wind/Power पररयोजना को लेकर उनकी धचिंताएँ क्या हैं  (Concern regarding the project)
      </Text>

      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[styles.optionButton, selectedOption === option.key && styles.selectedButton]}
            onPress={() => handleOptionSelect(option.key)}
            disabled={loading}
          >
            <Text style={[styles.optionText, selectedOption === option.key && styles.selectedText]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}

        {selectedOption === 'f' && (
          <TextInput
            style={styles.textArea}
            placeholder="Please specify (कृपया उल्लेख करें)"
            placeholderTextColor="black"
            multiline
            numberOfLines={4}
            value={otherText}
            onChangeText={setOtherText}
            editable={!loading}
          />
        )}
      </View>

      <TouchableOpacity
        style={[styles.nextButton, (loading || !selectedOption) && styles.nextButtonDisabled]}
        onPress={handleNext}
        disabled={loading || !selectedOption}
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.nextButtonText}>Next</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexGrow: 1,
    justifyContent: 'flex-start',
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
  },
  optionButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#2196F3',
    borderColor: '#1976D2',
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
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    minHeight: 100,
    textAlignVertical: 'top',
    color: 'black',
  },
  nextButton: {
    marginTop: 30,
    backgroundColor: '#4CAF50',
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
    fontWeight: 'bold',
  },
});

export default Part2Ques9;

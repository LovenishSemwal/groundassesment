// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   ActivityIndicator,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// const Part1Ques11 = () => {
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigation = useNavigation();

//   const options = [
//     { key: 'a', label: 'No land used (कोई ज़मीन इस्तेमाल नहीं की गई)' },
//     { key: 'b', label: 'Yes, acquired (हाँ, इस्तेमाल की गई है)' },

//   ];

//   const handleNext = async () => {
//     if (!selectedOption || isSubmitting) return;

//     setIsSubmitting(true);

//     try {
//       // Simulate saving data
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       // Once data is saved, navigate to the next screen
//       navigation.navigate('Part1Ques12');
//     } catch (error) {
//       console.error('Failed to save response:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.question}>क्या आस-पास की जमीन किसी प्रोजेक्ट के लिए इस्तेमाल की गई थी?</Text>
//       <Text style={styles.question}>(Has the nearby land been used for any project?)</Text>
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

// export default Part1Ques11;


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

// API base URL
const API_BASE = 'https://apicombo5.pollfirst.in/api/TblPart1Question11';

const Part1Ques11 = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recordId, setRecordId] = useState(null);

  const navigation = useNavigation();
  const route = useRoute();

  // ✅ Get params from previous screen
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const options = [
    { key: 'a', label: 'No land used (कोई ज़मीन इस्तेमाल नहीं की गई)' },
    { key: 'b', label: 'Yes, acquired (हाँ, इस्तेमाल की गई है)' },
  ];

  // ✅ Fetch old data from server for this researcher & village
  const fetchExistingData = async () => {
  try {
    const res = await axios.get(`${API_BASE}/researcher/${researcherMobile}`);
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      const existing = res.data.find(
        item => item.shape_id === shapeId && item.village_name === village
      );
      if (existing) {
        setRecordId(existing.id);
        const matchedOption = options.find(o => o.label === existing.answer);
        if (matchedOption) {
          setSelectedOption(matchedOption.key);
        }
      }
    }
  } catch (err) {
    // console.log('No existing data found or error fetching data:', err.message);
  }
};


  useEffect(() => {
    if (researcherMobile) {
      fetchExistingData();
    }
  }, [researcherMobile]);

  // ✅ Save or Update
  const handleNext = async () => {
    if (!selectedOption || isSubmitting) return;

    setIsSubmitting(true);

    // ✅ key se label nikalna
    const selectedLabel = options.find(o => o.key === selectedOption)?.label || '';

    try {
      if (recordId) {
        // UPDATE existing record
        const updatePayload = {
          id: recordId,
          question: 'Has the nearby land been used for any project?',
          answer: selectedLabel, // ✅ ab label store hoga
          state: state,
          dist: district,
          village_name: village,
          shape_id: shapeId,
          researcher_mobile: researcherMobile
        };

        const res = await axios.post(`${API_BASE}/update`, updatePayload);
        // console.log('Update Success:', res.data);
        Alert.alert('Success', 'Response updated successfully');
      } else {
        // CREATE new record
        const createPayload = {
          question: 'Has the nearby land been used for any project?',
          answer: selectedLabel, // ✅ ab label store hoga
          state: state,
          dist: district,
          village_name: village,
          shape_id: shapeId,
          researcher_mobile: researcherMobile
        };

        const res = await axios.post(API_BASE, createPayload);
        console.log('Insert Success:', res.data);
        setRecordId(res.data.data.id);
        Alert.alert('Success', 'Response saved successfully');
      }

      navigation.navigate('Part1Ques12', {
        state,
        district,
        village,
        shapeId,
        researcherMobile
      });

    } catch (error) {
      // console.error('Failed to save response:', error);
      Alert.alert('Error', 'Failed to save data');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.question}>क्या आस-पास की जमीन किसी प्रोजेक्ट के लिए इस्तेमाल की गई थी?</Text>
      <Text style={styles.question}>(Has the nearby land been used for any project?)</Text>

      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionButton,
              selectedOption === option.key && styles.selectedButton,
            ]}
            onPress={() => setSelectedOption(option.key)}
            disabled={isSubmitting}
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

      <TouchableOpacity
        style={[
          styles.nextButton,
          (!selectedOption || isSubmitting) && styles.nextButtonDisabled,
        ]}
        onPress={handleNext}
        disabled={!selectedOption || isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.nextButtonText}>
            {recordId ? 'Update & Next' : 'Save & Next'}
          </Text>
        )}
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

export default Part1Ques11;

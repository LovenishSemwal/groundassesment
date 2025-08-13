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

// const Part2Ques5 = () => {
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigation = useNavigation();

//   const options = [
//     { key: 'a', label: 'परियोजना का समर्थन (Support)' },
//     { key: 'b', label: 'तटस्थ (Neutral) ' },
//     { key: 'c', label: 'परियोजना का विरोध (Opposed)' },
//   ];

//   const handleNext = async () => {
//     if (!selectedOption || isSubmitting) return;

//     setIsSubmitting(true);

//     try {
//       // Simulate saving data
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       // Once data is saved, navigate to the next screen
//       navigation.navigate('Part2Ques6');
//     } catch (error) {
//       console.error('Failed to save response:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.question}>
//         गांव में विंड पॉवर  प्रोजेक्ट के बारे में धारणा {"\n"}
//         (Perception about wind  power project in the village)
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

// export default Part2Ques5;

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const API_BASE = 'https://apicombo5.pollfirst.in/api/tblPart2Question5'; // <-- change to your actual API for Q5

const Part2Ques5 = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recordId, setRecordId] = useState(null);

  const navigation = useNavigation();
  const route = useRoute();

  // Params from previous screen
  const {
    state,
    district,
    village,
    shapeId,
    researcherMobile,
  } = route.params || {};

  const options = [
    { key: 'a', label: 'परियोजना का समर्थन (Support)' },
    { key: 'b', label: 'तटस्थ (Neutral)' },
    { key: 'c', label: 'परियोजना का विरोध (Opposed)' },
  ];

  // Fetch existing saved answer on mount
  useEffect(() => {
    const fetchExistingData = async () => {
      if (!researcherMobile) return;

      try {
        const res = await axios.get(`${API_BASE}/mobile/${researcherMobile}`);
        if (res.data && res.data.length > 0) {
          const existing = res.data.find(
            (item) =>
              item.question === 'गांव में विंड पॉवर  प्रोजेक्ट के बारे में धारणा' &&
              item.state === state &&
              item.dist === district &&
              item.village_name === village &&
              item.shape_id === shapeId
          );

          if (existing) {
            setRecordId(existing.id);
            const selected = options.find((opt) => opt.label === existing.answer);
            if (selected) setSelectedOption(selected.key);
          }
        }
      } catch (err) {
        Alert.alert('Error', 'No data available');
      }
    };

    fetchExistingData();
  }, [researcherMobile, state, district, village, shapeId]);

  const handleNext = async () => {
  if (!selectedOption || isSubmitting) return;

  setIsSubmitting(true);

  const selectedLabel = options.find((opt) => opt.key === selectedOption)?.label;

  const payload = {
    question: 'गांव में विंड पॉवर  प्रोजेक्ट के बारे में धारणा',
    answer: selectedLabel,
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

    navigation.navigate('Part2Ques6', {
      state,
      district,
      village,
      shapeId,
      researcherMobile,
    });
  } catch (error) {
    console.error('Failed to save response:', error);
    Alert.alert('Error', 'Something went wrong while saving your answer.');
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.question}>
        गांव में विंड पॉवर  प्रोजेक्ट के बारे में धारणा {"\n"}
        (Perception about wind  power project in the village)
      </Text>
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

export default Part2Ques5;

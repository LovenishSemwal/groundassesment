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

// const Part1Ques5 = () => {
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigation = useNavigation();

//   const options = [
//     { key: 'a', label: 'घनी आबादी वाला गांव (Densely Populated – Village)' },
//     { key: 'b', label: 'कम/विरल आबादी वाला गांव (Sparsely Populated – Village)' },
//     { key: 'c', label: 'घनी आबादी वाला कस्बा (Densely Populated – Town)' },
//     { key: 'd', label: 'कम/विरल आबादी वाला कस्बा (Sparsely Populated – Town) ' },
//   ];

//   const handleNext = async () => {
//     if (!selectedOption || isSubmitting) return;

//     setIsSubmitting(true);

//     try {
//       // Simulate saving data
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       // Once data is saved, navigate to the next screen
//       navigation.navigate('Part1Ques6');
//     } catch (error) {
//       console.error('Failed to save response:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.question}>आबादी कैसी है? (How is the population?)</Text>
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

// export default Part1Ques5;


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import axios from 'axios';
import { useNavigation, useRoute } from '@react-navigation/native';

const Part1Ques5 = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingId, setExistingId] = useState(0);

  const navigation = useNavigation();
  const route = useRoute();

  // ✅ Receive data from DashboardPart1
  const {
    state,
    district,
    village,
    shapeId,
    researcherMobile,
  } = route.params || {};

  const API_BASE = 'https://apicombo5.pollfirst.in/api/TblPart1Question5'; // 🔁 Replace with actual URL

  const options = [
    { key: 'a', label: 'घनी आबादी वाला गांव (Densely Populated – Village)' },
    { key: 'b', label: 'कम/विरल आबादी वाला गांव (Sparsely Populated – Village)' },
    { key: 'c', label: 'घनी आबादी वाला कस्बा (Densely Populated – Town)' },
    { key: 'd', label: 'कम/विरल आबादी वाला कस्बा (Sparsely Populated – Town) ' },
  ];

  // Yeh ek hi kaafi hai
useEffect(() => {
  const fetchExisting = async () => {
    try {
      const response = await axios.get(`${API_BASE}/GetByResearcherMobile/${researcherMobile}`);
      const data = response.data;
      if (data && data.length > 0) {
        const record = data.find(
          (r) =>
            r.shape_Id === shapeId &&
            r.village_Name === village &&
            r.question === 'आबादी कैसी है? (How is the population?)'
        );

        if (record) {
          const matchedOption = options.find(opt => opt.label === record.answer);
          if (matchedOption) setSelectedOption(matchedOption.key);
          setExistingId(record.id);
        }
      }
    } catch (error) {
      // console.log('Error fetching:', error.response?.data || error.message);
    }
  };

  if (researcherMobile) fetchExisting();
}, [researcherMobile, village, shapeId]);


  // 🔁 handleNext: Save full label instead of key
  const handleNext = async () => {
    if (!selectedOption || isSubmitting) return;
    setIsSubmitting(true);

    try {
      const selectedLabel = options.find(opt => opt.key === selectedOption)?.label || '';

      const payload = {
        Id: existingId,
        Question: 'आबादी कैसी है? (How is the population?)',
        Answer: selectedLabel, //Save label, not key
        State: state,
        Dist: district,
        Village_Name: village,
        Shape_Id: shapeId,
        Researcher_Mobile: researcherMobile,
      };

      const response = await axios.post(`${API_BASE}/InsertOrUpdate`, payload);

      if (response.data?.success) {
        Alert.alert('Success', response.data.message);
        navigation.navigate('Part1Ques6', {
          state,
          district,
          village,
          shapeId,
          researcherMobile,
        });
      } else {
        Alert.alert('Error', response.data?.message || 'Something went wrong');
      }

    } catch (error) {
      // console.error('Failed to save response:', error);
      Alert.alert('Error', 'API Error occurred while saving');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.question}>आबादी कैसी है? (How is the population?)</Text>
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

export default Part1Ques5;

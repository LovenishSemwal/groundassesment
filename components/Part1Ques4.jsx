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

// const Part1Ques4 = () => {
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigation = useNavigation();

//   const options = [
//     { key: 'a', label: 'खाली (Empty)' },
//     { key: 'b', label: 'कृषि (Agricultural)' },
//     { key: 'c', label: 'जंगल (Forest)' },
//     { key: 'd', label: 'आवासीय (Residential)' },
//   ];

//   const handleNext = async () => {
//     if (!selectedOption || isSubmitting) return;

//     setIsSubmitting(true);

//     try {
//       // Simulate saving data
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       // Once data is saved, navigate to the next screen
//       navigation.navigate('Part1Ques5');
//     } catch (error) {
//       console.error('Failed to save response:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.question}>क्षेत्र कैसा है? (What is the nature of the area?)</Text>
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

// export default Part1Ques4;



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
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const API_BASE_URL = 'https://apicombo5.pollfirst.in/api/TblPart1Question4'; 

const Part1Ques4 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Receive params from DashboardPart1
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingId, setExistingId] = useState(0);

  const options = [
    { key: 'a', label: 'खाली (Empty)' },
    { key: 'b', label: 'कृषि (Agricultural)' },
    { key: 'c', label: 'जंगल (Forest)' },
    { key: 'd', label: 'आवासीय (Residential)' },
  ];

  // Fetch existing data when screen loads
  useEffect(() => {
    const fetchExistingData = async () => {
      try {
        if (!researcherMobile) return;

        const res = await axios.get(`${API_BASE_URL}/GetByResearcherMobile/${researcherMobile}`);
        if (res.data.success && res.data.data.length > 0) {
          const record = res.data.data.find(
            (r) =>
              r.shape_Id === shapeId &&
              r.village_Name === village &&
              r.question === 'क्षेत्र कैसा है?'
          );

          if (record) {
            setExistingId(record.id);
            setSelectedOption(mapAnswerToKey(record.answer));
          }
        }
      } catch (error) {
        // console.error('Error fetching existing data:', error);
      }
    };

    fetchExistingData();
  }, [researcherMobile, shapeId, village]);

  // Convert full answer label to key
  const mapAnswerToKey = (answer) => {
    const found = options.find((opt) => opt.label === answer);
    return found ? found.key : null;
  };

  const handleNext = async () => {
    if (!selectedOption || isSubmitting) return;

    setIsSubmitting(true);

    const selectedLabel = options.find((opt) => opt.key === selectedOption)?.label;

    const payload = {
      id: existingId, // 0 if insert, otherwise update
      question: 'क्षेत्र कैसा है?',
      answer: selectedLabel,
      state: state || '', // fallback in case param missing
      dist: district || '',
      village_Name: village || '',
      shape_Id: shapeId || '',
      researcher_Mobile: researcherMobile || null,
    };

    try {
      const res = await axios.post(`${API_BASE_URL}/InsertOrUpdate`, payload);
      if (res.data.success) {
        Alert.alert('Success', res.data.message);

        // Pass same params forward
        navigation.navigate('Part1Ques5', {
          state,
          district,
          village,
          shapeId,
          researcherMobile,
        });
      } else {
        Alert.alert('Error', 'Something went wrong');
      }
    } catch (error) {
      // console.error('Failed to save response:', error);
      Alert.alert('Error', 'Failed to submit data');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.question}>क्षेत्र कैसा है? (What is the nature of the area?)</Text>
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

export default Part1Ques4;

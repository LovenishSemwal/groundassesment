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

// const Part1Ques7 = () => {
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigation = useNavigation();

//   const options = [
//     { key: 'a', label: 'Yes' },
//     { key: 'b', label: 'No' },
//   ];

//   const handleNext = async () => {
//     if (!selectedOption || isSubmitting) return;

//     setIsSubmitting(true);

//     try {
//       // Simulate saving data
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       // Once data is saved, navigate to the next screen
//       navigation.navigate('Part1Ques8');
//     } catch (error) {
//       console.error('Failed to save response:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.question}>क्या फसल उगती है? (Do Crops grow?)</Text>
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

// export default Part1Ques7;


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const Part1Ques7 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // ✅ Receive params from previous screen
  const {
    state,
    district,
    village,
    shapeId,
    researcherMobile,
  } = route.params || {};

  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingId, setExistingId] = useState(0);

  const options = [
    { key: 'a', label: 'Yes' },
    { key: 'b', label: 'No' },
  ];

  // Fetch existing record by mobile
  useEffect(() => {
    const fetchExistingData = async () => {
      try {
        const res = await axios.get(
          `https://apicombo5.pollfirst.in/api/TblPart1Question7/GetByResearcherMobile/${researcherMobile}`
        );
        if (res.data.length > 0) {
          // Filter record matching current village + state + district + shapeId
          const matched = res.data.find(
            (item) =>
              item.village_name === village &&
              item.state === state &&
              item.dist === district &&
              item.shape_id === shapeId
          );

          if (matched) {
            setExistingId(matched.id);
            if (matched.answer === 'Yes') setSelectedOption('a');
            else if (matched.answer === 'No') setSelectedOption('b');
          }
        }
      } catch (error) {
        if (error.response?.status !== 404) {
          // console.error('Error fetching existing data:', error);
        }
      }
    };

    if (researcherMobile) {
      fetchExistingData();
    }
  }, [researcherMobile]);

  const handleNext = async () => {
    if (!selectedOption || isSubmitting) return;
    setIsSubmitting(true);

    const label = options.find((opt) => opt.key === selectedOption)?.label;

    const payload = {
      id: existingId,
      question: 'क्या फसल उगती है? (Do Crops grow?)',
      answer: label,
      state,
      dist: district,
      village_name: village,
      shape_id: shapeId,
      researcher_mobile: parseInt(researcherMobile),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    try {
      await axios.post('https://apicombo5.pollfirst.in/api/TblPart1Question7', payload);

      // ✅ Send same params to next screen
      navigation.navigate('Part1Ques8', {
        state,
        district,
        village,
        shapeId,
        researcherMobile,
      });
    } catch (error) {
      // console.error('Failed to save response:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.question}>क्या फसल उगती है? (Do Crops grow?)</Text>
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

export default Part1Ques7;

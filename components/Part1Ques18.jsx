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

// const Part1Ques18 = () => {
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
//       navigation.navigate('Part1Ques19');
//     } catch (err) {
//       console.error('Error saving:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.questionText}>
//         क्या क्षेत्र Wildlife Corridors (विशेष रूप से Great Indian Bustard) में आता है?  {"\n"}
//         (Does the area fall within wildlife corridors, especially Great Indian Bustard)?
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

// export default Part1Ques18;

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


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const API_BASE = 'https://apicombo5.pollfirst.in/api/TblPart1Question18'; // <-- apna backend URL daal

const Part1Ques18 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Receive params from DashboardPart1 or previous screen
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      Status: '',
      Details: '',
    },
  });

  const Status = watch('Status');
  const [loading, setLoading] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  // Fetch existing record on mount
  useEffect(() => {
    fetchExistingRecord();
  }, []);

  const fetchExistingRecord = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/researcher/${researcherMobile}`);
      if (res.data && res.data.length > 0) {
        const record = res.data.find(r => r.shape_id === shapeId);
        if (!record) {
          setEditingRecord(null);
          setValue('Status', '');
          setValue('Details', '');
          return;
        }
        setEditingRecord(record);
        setValue('Status', record.answer || '');
        setValue('Details', record.details || '');
      }
    } catch (err) {
      // console.log('No existing record found or error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);

    try {
      const payload = {
        question: 'क्या क्षेत्र Wildlife Corridors (विशेष रूप से Great Indian Bustard) में आता है?', // question text updated
        answer: data.Status,
        details: data.Details,
        state: state,
        dist: district,
        village_name: village,
        shape_id: shapeId,
        researcher_mobile: researcherMobile,
      };

      if (editingRecord) {
        payload.id = editingRecord.id;
        const res = await axios.post(`${API_BASE}/update`, payload);
        // console.log('Updated:', res.data);
      } else {
        const res = await axios.post(API_BASE, payload);
        // console.log('Inserted:', res.data);
      }

      // Navigate to next question screen with same params
      navigation.navigate('Part1Ques19', {
        state,
        district,
        village,
        shapeId,
        researcherMobile,
      });
    } catch (err) {
      // console.error('Error saving:', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.questionText}>
        क्या क्षेत्र Wildlife Corridors (विशेष रूप से Great Indian Bustard) में आता है? {'\n'}
        (Does the area fall within wildlife corridors, especially Great Indian Bustard)?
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
                setValue('Details', ''); // clear details if No selected
              }}
            >
              <Text style={styles.optionText}>नहीं (No)</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.optionButton, value === 'Yes' && styles.selected]}
              onPress={() => onChange('Yes')}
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
            />
          )}
        />
      )}

      {/* Next Button */}
      <TouchableOpacity
        style={styles.nextButton}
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

export default Part1Ques18;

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
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

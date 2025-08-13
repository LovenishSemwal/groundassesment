// // Part1Ques21.tsx

// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ActivityIndicator,
//   StyleSheet,
// } from 'react-native';

// export default function Part1Ques21({ navigation }) {
//   const [ownership, setOwnership] = useState('');
//   const [name, setName] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [details, setDetails] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleNext = async () => {
//     if (loading) return;
//     setLoading(true);

//     const data = {
//       ownership,
//       name,
//       mobile,
//       details,
//     };

//     console.log('Saving data:', data);

//     // Simulate API or DB save
//     setTimeout(() => {
//       setLoading(false);
//       navigation.navigate('Part1Ques22');
//     }, 1500);
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.question}>
//         क्या यह ज़मीन या आस-पास की ज़मीन किसी स्थानीय नेता या प्रभावशाली व्यक्ति की है? {"\n"}
//         (Is this land or nearby land owned by any local leader or influential person?)
//       </Text>

//       <View style={styles.options}>
//         <TouchableOpacity
//           style={[styles.option, ownership === 'No' && styles.selected]}
//           onPress={() => setOwnership('No')}
//         >
//           <Text style={styles.optionText}>No</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.option, ownership === 'Yes' && styles.selected]}
//           onPress={() => setOwnership('Yes')}
//         >
//           <Text style={styles.optionText}>Yes</Text>
//         </TouchableOpacity>
//       </View>

//       {ownership === 'Yes' && (
//         <>
//           <TextInput
//             style={styles.input}
//             placeholder="Name of the person (व्यक्ति का नाम):"
//             placeholderTextColor="black"
//             value={name}
//             onChangeText={setName}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Mobile Number (मोबाइल नंबर):"
//             placeholderTextColor="black"
//             value={mobile}
//             onChangeText={setMobile}
//             keyboardType="phone-pad"
//           />
//           <TextInput
//             style={[styles.input, { height: 80 }]}
//             placeholder="Details (विवरण)"
//             placeholderTextColor="black"
//             value={details}
//             onChangeText={setDetails}
//             multiline
//           />
//         </>
//       )}

//       <TouchableOpacity
//         style={styles.button}
//         onPress={handleNext}
//         disabled={loading}
//       >
//         {loading ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.buttonText}>Next</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
//   question: { fontSize: 16, marginBottom: 16, color: "black" },
//   options: { flexDirection: 'row', marginBottom: 16, gap: 10, color: "black" },
//   option: {
//     padding: 10,
//     borderWidth: 1,
//     borderColor: '#888',
//     borderRadius: 8,
//     paddingHorizontal: 20,
//     color: "black"
//   },
//   optionText: {
//     color: "black",
//     fontSize: 16,
//   },
//   selected: { backgroundColor: '#cce5ff', borderColor: '#3399ff' },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 12,
//     color: "black"
//   },
//   button: {
//     marginTop: 20,
//     backgroundColor: '#007bff',
//     padding: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   buttonText: { color: '#fff', fontSize: 16 },
// });


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';

const API_BASE = 'https://apicombo5.pollfirst.in/api/TblPart1Question21'; // backend for Q21

const Part1Ques21 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      ownership: '',
      name: '',
      mobile: '',
      details: '',
    },
  });

  const ownership = watch('ownership');
  const [loading, setLoading] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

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
          setValue('ownership', '');
          setValue('name', '');
          setValue('mobile', '');
          setValue('details', '');
          return;
        }
        setEditingRecord(record);
        setValue('ownership', record.answer || '');
        setValue('name', record.name || '');
        setValue('mobile', record.mobile || '');
        setValue('details', record.details || '');
      }
    } catch (err) {
      // console.log('No existing record or error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);

    try {
      const payload = {
        question: 'क्या यह ज़मीन या आस-पास की ज़मीन किसी स्थानीय नेता या प्रभावशाली व्यक्ति की है?',
        answer: data.ownership,
        name: data.name,
        mobile: data.mobile,
        details: data.details,
        state,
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

      navigation.navigate('Part1Ques22', {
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
      <Text style={styles.question}>
        क्या यह ज़मीन या आस-पास की ज़मीन किसी स्थानीय नेता या प्रभावशाली व्यक्ति की है? {'\n'}
        (Is this land or nearby land owned by any local leader or influential person?)
      </Text>

      <Controller
        control={control}
        name="ownership"
        render={({ field: { value, onChange } }) => (
          <View style={styles.options}>
            <TouchableOpacity
              style={[styles.option, value === 'No' && styles.selected]}
              onPress={() => {
                onChange('No');
                // Clear fields when No selected
                setValue('name', '');
                setValue('mobile', '');
                setValue('details', '');
              }}
            >
              <Text style={styles.optionText}>No</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.option, value === 'Yes' && styles.selected]}
              onPress={() => onChange('Yes')}
            >
              <Text style={styles.optionText}>Yes</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {ownership === 'Yes' && (
        <>
          <Controller
            control={control}
            name="name"
            render={({ field: { value, onChange } }) => (
              <TextInput
                style={styles.input}
                placeholder="Name of the person (व्यक्ति का नाम):"
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          <Controller
            control={control}
            name="mobile"
            render={({ field: { value, onChange } }) => (
              <TextInput
                style={styles.input}
                placeholder="Mobile Number (मोबाइल नंबर):"
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
                keyboardType="phone-pad"
              />
            )}
          />
          <Controller
            control={control}
            name="details"
            render={({ field: { value, onChange } }) => (
              <TextInput
                style={[styles.input, { height: 80 }]}
                placeholder="Details (विवरण)"
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
                multiline
              />
            )}
          />
        </>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Next</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  question: { fontSize: 16, marginBottom: 16, color: 'black' },
  options: { flexDirection: 'row', marginBottom: 16, gap: 10 },
  option: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    paddingHorizontal: 20,
  },
  optionText: {
    color: 'black',
    fontSize: 16,
  },
  selected: { backgroundColor: '#cce5ff', borderColor: '#3399ff' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    color: 'black',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16 },
});

export default Part1Ques21;

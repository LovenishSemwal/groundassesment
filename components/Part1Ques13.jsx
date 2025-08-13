// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   TextInput,
// } from 'react-native';
// import { useForm, Controller } from 'react-hook-form';
// import { useNavigation } from '@react-navigation/native';

// const Part1Ques13 = () => {
//   const { control, handleSubmit, formState: { errors } } = useForm();
//   const navigation = useNavigation();
//   const [loading, setLoading] = useState(false);

//   const onSubmit = async (data) => {
//     if (loading) return;
//     setLoading(true);

//     try {
//       console.log('Submitted Data:', data);
//       await new Promise((resolve) => setTimeout(resolve, 2000));
//       navigation.navigate('Part1Ques14');
//     } catch (error) {
//       console.error('Submission error:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>Date of Acquire/Lease (अधिग्रहण/पट्टे की तिथि):</Text>

//       <Controller
//         control={control}
//         name="acquireDate"
//         rules={{
//           required: true,
//           pattern: {
//             value: /^\d{2}-\d{2}-\d{4}$/, // DD-MM-YYYY
//             message: 'Date must be in DD-MM-YYYY format',
//           },
//         }}
//         render={({ field: { onChange, value } }) => (
//           <TextInput
//             style={styles.input}
//             placeholder="DD-MM-YYYY"
//             placeholderTextColor="black"
//             value={value}
//             onChangeText={onChange}
//             editable={!loading}
//             keyboardType="numbers-and-punctuation"
//           />
//         )}
//       />

//       {errors.acquireDate && (
//         <Text style={styles.errorText}>{errors.acquireDate.message}</Text>
//       )}

//       <TouchableOpacity
//         style={[styles.button, loading && styles.buttonDisabled]}
//         onPress={handleSubmit(onSubmit)}
//         disabled={loading}
//       >
//         {loading ? (
//           <ActivityIndicator size="small" color="#fff" />
//         ) : (
//           <Text style={styles.buttonText}>Next</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Part1Ques13;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     justifyContent: 'center',
//     backgroundColor: '#fff',
//   },
//   label: {
//     fontSize: 18,
//     marginBottom: 10,
//     color:"black"
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 15,
//     borderRadius: 8,
//     marginBottom: 5,
//     color:"black"
//   },
//   errorText: {
//     color: 'red',
//     marginBottom: 10,
//   },
//   button: {
//     backgroundColor: '#3b82f6',
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 30,
//   },
//   buttonDisabled: {
//     backgroundColor: '#999',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//   },
// });


import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  Alert,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";

const API_BASE = "https://apicombo5.pollfirst.in/api/TblPart1Question13";

const Part1Ques13 = () => {
  const { control, handleSubmit, formState: { errors }, setValue } = useForm();
  const navigation = useNavigation();
  const route = useRoute();
  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState(null);

  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  // Existing data fetch karne ka kaam
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}/researcher/${researcherMobile}`);
        if (Array.isArray(res.data) && res.data.length > 0) {
          const existingRecord = res.data.find(r => r.shape_id === shapeId);
          if (existingRecord) {
            setRecordId(existingRecord.id);
            setValue("acquireDate", existingRecord.answer || "");
          }
        }
      } catch (err) {
        // console.log("No previous record found for this researcher.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [researcherMobile, shapeId, setValue]);

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);

    try {
      let res;
      if (recordId) {
        // Update existing record
        res = await axios.post(`${API_BASE}/update`, {
          id: recordId,
          question: "Date of Acquire/Lease",
          answer: data.acquireDate,
          state,
          dist: district,
          village_name: village,
          shape_id: shapeId,
          researcher_mobile: researcherMobile,
        });
      } else {
        // Create new record
        res = await axios.post(API_BASE, {
          question: "Date of Acquire/Lease",
          answer: data.acquireDate,
          state,
          dist: district,
          village_name: village,
          shape_id: shapeId,
          researcher_mobile: researcherMobile,
        });
      }

      Alert.alert("Success", res.data.message || "Saved successfully");

      navigation.navigate("Part1Ques14", {
        state,
        district,
        village,
        shapeId,
        researcherMobile,
      });
    } catch (error) {
      // console.error("Submit error:", error.response?.data || error.message);
      Alert.alert("Error", error.response?.data?.message || "Failed to submit data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Date of Acquire/Lease (अधिग्रहण/पट्टे की तिथि):
      </Text>

      <Controller
        control={control}
        name="acquireDate"
        rules={{
          required: "Date is required",
          pattern: {
            value: /^\d{2}-\d{2}-\d{4}$/, // DD-MM-YYYY
            message: "Date must be in DD-MM-YYYY format",
          },
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="DD-MM-YYYY"
            placeholderTextColor="black"
            value={value}
            onChangeText={onChange}
            editable={!loading}
            keyboardType="numbers-and-punctuation"
          />
        )}
      />

      {errors.acquireDate && (
        <Text style={styles.errorText}>{errors.acquireDate.message}</Text>
      )}

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            {recordId ? "Update & Next" : "Save & Next"}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Part1Ques13;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    color: "black",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    borderRadius: 8,
    marginBottom: 5,
    color: "black",
  },
  errorText: {
    color: "red",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#3b82f6",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 30,
  },
  buttonDisabled: {
    backgroundColor: "#999",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});

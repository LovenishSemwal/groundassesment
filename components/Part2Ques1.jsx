// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
// } from "react-native";
// import { useForm, Controller } from "react-hook-form";
// import { useNavigation } from "@react-navigation/native";

// const Part2Ques1 = () => {
//   const navigation = useNavigation();
//   const { control, handleSubmit, formState: { errors } } = useForm();
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const onSubmit = async (data) => {
//     if (isSubmitting) return; // Prevent double press
//     setIsSubmitting(true);

//     try {
//       console.log("Form data:", data);
//       // TODO: Store data in SQLite or hit API here

//       // Simulate wait
//       setTimeout(() => {
//         setIsSubmitting(false);
//         navigation.navigate("Part2Ques2");
//       }, 1000);
//     } catch (err) {
//       console.error("Error saving data", err);
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>
//        राजनीतिक झुकाव (Political Inclination):
//       </Text>

//       <Controller
//         control={control}
//         name="areaProblem"
//         defaultValue=""
//         rules={{ required: "Details Required" }}
//         render={({ field: { onChange, onBlur, value } }) => (
//           <TextInput
//             style={styles.textarea}
//             multiline
//             numberOfLines={6}
//             placeholder="Details..."
//             placeholderTextColor='black'
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             textAlignVertical="top"
//           />
//         )}
//       />

//       {errors.areaProblem && (
//         <Text style={styles.errorText}>{errors.areaProblem.message}</Text>
//       )}

//       <TouchableOpacity
//         style={[styles.button, isSubmitting && styles.buttonDisabled]}
//         onPress={handleSubmit(onSubmit)}
//         disabled={isSubmitting}
//       >
//         {isSubmitting ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.buttonText}>Next</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Part2Ques1;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: "#fff",
//   },
//   label: {
//     fontSize: 18,
//     marginBottom: 12,
//     color: "#333",
//     textAlign:"center"
//   },
//   textarea: {
//     height: 150,
//     borderColor: "#ccc",
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 10,
//     fontSize: 16,
//     backgroundColor: "#f9f9f9",
//     color:"black"
//   },
//   errorText: {
//     color: "red",
//     marginTop: 4,
//     marginBottom: 10,
//   },
//   button: {
//     backgroundColor: "#007AFF",
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: "center",
//     marginTop: 20,
//   },
//   buttonDisabled: {
//     opacity: 0.6,
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//   },
// });

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";

const API_BASE = "https://apicombo5.pollfirst.in/api/TblPart2Question1"; // <-- Part2Ques1 API URL

const Part2Ques1 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Receive params from previous screen (Dashboard or wherever)
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const { control, handleSubmit, setValue } = useForm({
    defaultValues: {
      Details: "",
    },
  });

  const [loading, setLoading] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  useEffect(() => {
    fetchExistingRecord();
  }, []);

  const fetchExistingRecord = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/mobile/${researcherMobile}`);
      if (res.data && res.data.length > 0) {
        const record = res.data.find((r) => r.shape_id === shapeId);
        if (record) {
          setEditingRecord(record);
          setValue("Details", record.details || record.answer || "");
        } else {
          setEditingRecord(null);
          setValue("Details", "");
        }
      }
    } catch (err) {
      // console.log("Fetch error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);

    try {
      const payload = {
        question: "राजनीतिक झुकाव (Political Inclination):",
        answer: data.Details,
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
        console.log("Updated:", res.data);
      } else {
        const res = await axios.post(API_BASE, payload);
        console.log("Inserted:", res.data);
      }

      navigation.navigate("Part2Ques2", {
        state,
        district,
        village,
        shapeId,
        researcherMobile,
      });
    } catch (err) {
      console.error("Save error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>राजनीतिक झुकाव (Political Inclination):</Text>

      <Controller
        control={control}
        name="Details"
        rules={{ required: "Details Required" }}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
          <>
            <TextInput
              style={[styles.textarea, error && { borderColor: "red" }]}
              multiline
              numberOfLines={6}
              placeholder="Details..."
              placeholderTextColor="black"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              textAlignVertical="top"
            />
            {error && <Text style={styles.errorText}>{error.message}</Text>}
          </>
        )}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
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

export default Part2Ques1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 18,
    marginBottom: 12,
    color: "#333",
    textAlign: "center",
  },
  textarea: {
    height: 150,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    color: "black",
  },
  errorText: {
    color: "red",
    marginTop: 4,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});


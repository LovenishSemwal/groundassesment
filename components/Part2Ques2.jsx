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

// const Part2Ques2 = () => {
//   const navigation = useNavigation();
//   const { control, handleSubmit, formState: { errors } } = useForm();
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const onSubmit = async (data) => {
//     if (isSubmitting) return; // Prevent double press
//     setIsSubmitting(true);

//     try {
//       console.log("Form data:", data);

//       // Simulate wait
//       setTimeout(() => {
//         setIsSubmitting(false);
//         navigation.navigate("Part2Ques3");
//       }, 1000);
//     } catch (err) {
//       console.error("Error saving data", err);
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>
//        पंचायत के 5 सबसे प्रभावशाली परिवार (5 Most Influential Families in Panchayat)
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

// export default Part2Ques2;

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
  Alert,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";

const API_BASE_URL = "https://apicombo5.pollfirst.in/api/tblPart2Question2";

const Part2Ques2 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const { control, handleSubmit, formState: { errors }, setValue } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingRecordId, setExistingRecordId] = useState(null);

  // POST (Create new record)
  const createRecord = async (data) => {
    try {
      const response = await axios.post(API_BASE_URL, data);
      console.log("Create response:", response.data);
      Alert.alert("Success", "Data inserted successfully");
      return response.data.item; // Return inserted item (with id)
    } catch (error) {
      console.error("Create error:", error);
      Alert.alert("Error", "Failed to insert data");
      throw error;
    }
  };

  //  GET by Researcher Mobile (example usage, optional)
  const fetchByResearcherMobile = async (mobile) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/mobile/${mobile}`);
      // console.log("Fetch data by researcher mobile:", response.data);
      // Optional: pre-fill form or do something
      return response.data;
    } catch (error) {
      // console.error("Fetch error:", error);
      return null;
    }
  };

  //  POST Update record (optional)
  const updateRecord = async (data) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/update`, data);
      console.log("Update response:", response.data);
      Alert.alert("Success", "Record updated successfully");
      return response.data.data;
    } catch (error) {
      console.error("Update error:", error);
      Alert.alert("Error", "Failed to update record");
      throw error;
    }
  };



  useEffect(() => {
  setExistingRecordId(null);
  setValue("areaProblem", "");

  if (researcherMobile) {
    fetchByResearcherMobile(researcherMobile).then(data => {
      if (data && data.length > 0) {
        // Backend se mila data hai, lekin check karo ki location params match karte hain ya nahi
        const matchedRecord = data.find(item => 
          item.state === state &&
          item.dist === district &&
          item.village_name === village &&
          item.shape_id === shapeId
        );

        if (matchedRecord) {
          setValue("areaProblem", matchedRecord.name || "");
          setExistingRecordId(matchedRecord.id);
        } else {
          // Agar koi matching record nahi mila to form clear hi rahega (new record create hoga)
          setValue("areaProblem", "");
          setExistingRecordId(null);
        }
      }
    });
  }
}, [researcherMobile, village, district, state, shapeId]);





  const onSubmit = async (formData) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const payload = {
      question: "पंचायत के 5 सबसे प्रभावशाली परिवार",
      name: formData.areaProblem,
      mobile: null,
      state: state || null,
      dist: district || null,
      village_name: village || null,
      shape_id: shapeId || null,
      researcher_mobile: researcherMobile || null,
    };

    try {
      if (existingRecordId) {
        // Update existing record only if existingRecordId is set
        payload.id = existingRecordId;
        await updateRecord(payload);
      } else {
        // Otherwise, create new record
        const createdItem = await createRecord(payload);
        setExistingRecordId(createdItem.id);
      }

      navigation.navigate("Part2Ques3", {
        state,
        district,
        village,
        shapeId,
        researcherMobile,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };




  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        पंचायत के 5 सबसे प्रभावशाली परिवार (5 Most Influential Families in Panchayat)
      </Text>

      <Controller
        control={control}
        name="areaProblem"
        defaultValue=""
        rules={{ required: "Details Required" }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.textarea}
            multiline
            numberOfLines={6}
            placeholder="Details..."
            placeholderTextColor="black"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            textAlignVertical="top"
          />
        )}
      />

      {errors.areaProblem && (
        <Text style={styles.errorText}>{errors.areaProblem.message}</Text>
      )}

      <TouchableOpacity
        style={[styles.button, isSubmitting && styles.buttonDisabled]}
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Next</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Part2Ques2;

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

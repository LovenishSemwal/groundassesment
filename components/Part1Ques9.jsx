// import React, { useState, useCallback } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   ActivityIndicator,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";

// const Part1Ques9 = () => {
//   const navigation = useNavigation();

//   const [numberOfCrops, setNumberOfCrops] = useState("");
//   const [cropNames, setCropNames] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const isFormFilled = numberOfCrops.trim() !== "" || cropNames.trim() !== "";

//   const handleNext = useCallback(() => {
//     if (isSubmitting || !isFormFilled) return;

//     setIsSubmitting(true);

//     // Simulate saving
//     setTimeout(() => {
//       // storeData({ numberOfCrops, cropNames });
//       setIsSubmitting(false);
//       navigation.navigate("Part1Ques10"); 
//     }, 1000);
//   }, [isSubmitting, numberOfCrops, cropNames]);

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.select({ ios: "padding", android: null })}
//     >
//       <Text style={styles.questionText}>कितने प्रकार की फसलें? (How many types of crops?)</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Number of crop types"
//         placeholderTextColor="black"
//         keyboardType="numeric"
//         value={numberOfCrops}
//         onChangeText={setNumberOfCrops}
//       />

//       <TextInput
//         style={styles.textArea}
//         placeholder="Enter crop names"
//         placeholderTextColor="black"
//         value={cropNames}
//         onChangeText={setCropNames}
//         multiline
//         numberOfLines={4}
//       />

//       <TouchableOpacity
//         style={[
//           styles.nextButton,
//           (!isFormFilled || isSubmitting) && styles.nextButtonDisabled,
//         ]}
//         onPress={handleNext}
//         disabled={!isFormFilled || isSubmitting}
//       >
//         {isSubmitting ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.nextButtonText}>Next</Text>
//         )}
//       </TouchableOpacity>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     justifyContent: "center",
//     backgroundColor: "#fff",
//   },
//   questionText: {
//     fontSize: 18,
//     marginBottom: 20,
//     textAlign: "center",
//     fontWeight: "bold",
//     color:"black"
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 20,
//     fontSize: 16,
//     color:"black"
//   },
//   textArea: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     fontSize: 16,
//     height: 120,
//     textAlignVertical: "top",
//     marginBottom: 20,
//     color:"black"
//   },
//   nextButton: {
//     backgroundColor: "#007bff",
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: "center",
//   },
//   nextButtonDisabled: {
//     backgroundColor: "#aaa",
//   },
//   nextButtonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });

// export default Part1Ques9;


import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";

// 🔁 Set your actual backend URL here
const BASE_URL = "https://apicombo5.pollfirst.in";

const Part1Ques9 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // 🔁 Receive params from previous screen (DashboardPart1)
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  const [numberOfCrops, setNumberOfCrops] = useState("");
  const [cropNames, setCropNames] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recordId, setRecordId] = useState(0); // For update

  const isFormFilled = numberOfCrops.trim() !== "" || cropNames.trim() !== "";

  // ✅ GET API Call - Load existing data by mobile number
  const fetchData = useCallback(async () => {
  try {
    const res = await axios.get(
      `${BASE_URL}/api/TblPart1Question9/GetByResearcherMobile/${researcherMobile}`
    );

    if (res.data?.success && Array.isArray(res.data?.data)) {
      const filtered = res.data.data.find(
        item =>
          item.village_Name === village &&
          item.shape_Id === shapeId
      );

      if (filtered) {
        setRecordId(filtered.id);
        setNumberOfCrops(filtered.question || "");
        setCropNames(filtered.answer || "");
      } else {
        // No matching record — it's a new entry
        setRecordId(0);
        setNumberOfCrops("");
        setCropNames("");
      }
    }
  } catch (error) {
    // console.log("GET Error:", error?.response?.data || error.message);
  }
}, [researcherMobile, village, shapeId]);




  useEffect(() => {
    if (researcherMobile) {
      fetchData();
    }
  }, [fetchData]);

  // ✅ POST API Call - Save or Update data
  const handleNext = useCallback(async () => {
    if (isSubmitting || !isFormFilled) return;

    setIsSubmitting(true);

    const payload = {
      Id: recordId, // 0 for insert, otherwise update
      Question: numberOfCrops,
      Answer: cropNames,
      State: state || "", // coming from params
      Dist: district || "",
      Village_Name: village || "",
      Shape_Id: shapeId || "",
      Researcher_Mobile: researcherMobile || 0,
    };

    try {
      const res = await axios.post(`${BASE_URL}/api/TblPart1Question9`, payload);

      if (res.data?.success) {
        Alert.alert("Success", res.data.message);

        // ✅ Navigate to next screen and pass the same params forward
        navigation.navigate("Part1Ques10", {
          state,
          district,
          village,
          shapeId,
          researcherMobile,
        });
      } else {
        Alert.alert("Error", "Something went wrong.");
      }
    } catch (error) {
      // console.log("POST Error:", error?.response?.data || error.message);
      Alert.alert("Error", "Failed to save data.");
    } finally {
      setIsSubmitting(false);
    }
  }, [
    isSubmitting,
    isFormFilled,
    numberOfCrops,
    cropNames,
    recordId,
    state,
    district,
    village,
    shapeId,
    researcherMobile,
    navigation,
  ]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: "padding", android: null })}
    >
      <Text style={styles.questionText}>
        कितने प्रकार की फसलें? (How many types of crops?)
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Number of crop types"
        placeholderTextColor="black"
        keyboardType="numeric"
        value={numberOfCrops}
        onChangeText={setNumberOfCrops}
      />

      <TextInput
        style={styles.textArea}
        placeholder="Enter crop names"
        placeholderTextColor="black"
        value={cropNames}
        onChangeText={setCropNames}
        multiline
        numberOfLines={4}
      />

      <TouchableOpacity
        style={[
          styles.nextButton,
          (!isFormFilled || isSubmitting) && styles.nextButtonDisabled,
        ]}
        onPress={handleNext}
        disabled={!isFormFilled || isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.nextButtonText}>Next</Text>
        )}
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  questionText: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
    color: "black",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
    color: "black",
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    height: 120,
    textAlignVertical: "top",
    marginBottom: 20,
    color: "black",
  },
  nextButton: {
    backgroundColor: "#007bff",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  nextButtonDisabled: {
    backgroundColor: "#aaa",
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default Part1Ques9;

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   Alert,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";

// export default function Part2Ques12() {
//   const navigation = useNavigation();

//   const [sarpanchName, setSarpanchName] = useState("");
//   const [sarpanchPhone, setSarpanchPhone] = useState("");
//   const [isSaving, setIsSaving] = useState(false); // for throttling

//   const handleNext = async () => {
//     if (!sarpanchName.trim() || !sarpanchPhone.trim()) {
//       Alert.alert("Validation Error", "Please fill all fields.");
//       return;
//     }

//     setIsSaving(true); // Disable button and show loader

//     try {
//       // Simulate API or local save
//       await new Promise((resolve) => setTimeout(resolve, 2000));

//       Alert.alert("Success", "Data saved successfully!");

//       // Navigate to next page
//       navigation.navigate("InitScreen"); // change to your next screen name
//     } catch (error) {
//       Alert.alert("Error", "Something went wrong!");
//     } finally {
//       setIsSaving(false); // Enable button after saving
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>Sarpanch Name (सरपंच का नाम)</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter name"
//         placeholderTextColor="black"
//         value={sarpanchName}
//         onChangeText={setSarpanchName}
//       />

//       <Text style={styles.label}>
//         Sarpanch Phone number (सरपंच का फोन नंबर)
//       </Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter contact number"
//         placeholderTextColor="black"
//         keyboardType="phone-pad"
//         value={sarpanchName}
//         onChangeText={setSarpanchPhone}
//       />

//       <TouchableOpacity
//         style={[styles.button, isSaving && styles.buttonDisabled]}
//         onPress={handleNext}
//         disabled={isSaving}
//       >
//         {isSaving ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.buttonText}>Next</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: "#fff",
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: "bold",
//     marginTop: 20,
//     color:"black"
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     marginTop: 8,
//     color: "black"
//   },
//   button: {
//     backgroundColor: "#007BFF",
//     padding: 15,
//     borderRadius: 8,
//     marginTop: 30,
//     alignItems: "center",
//   },
//   buttonDisabled: {
//     backgroundColor: "#999",
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "bold",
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
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";

export default function Part2Ques12() {
  const navigation = useNavigation();
  const route = useRoute();

  // Get params from previous screen
  const {
    state: routeState,
    district: routeDistrict,
    village: routeVillage,
    shapeId: routeShapeId,
    researcherMobile: routeResearcherMobile,
  } = route.params || {};

  const [sarpanchName, setSarpanchName] = useState("");
  const [sarpanchPhone, setSarpanchPhone] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [recordId, setRecordId] = useState(null);

  const baseURL = "https://apicombo5.pollfirst.in/api/tblPart2Question12"; // Backend URL - update accordingly

  // Fetch existing data if researcherMobile exists
  useEffect(() => {
    if (routeResearcherMobile) {
      fetchByResearcherMobile(routeResearcherMobile);
    }
  }, [routeResearcherMobile]);

  const fetchByResearcherMobile = async (mobile) => {
    try {
      setIsSaving(true);
      const response = await axios.get(`${baseURL}/mobile/${mobile}`);
      if (response.data && response.data.length > 0) {
        const filtered = response.data.filter(
          (item) =>
            item.village_name === routeVillage &&
            item.dist === routeDistrict &&
            item.state === routeState
        );
        if (filtered.length > 0) {
          const item = filtered[0];
          setSarpanchName(item.sarpanch_name || "");
          setSarpanchPhone(item.mobile_no || "");
          setRecordId(item.id || null);
        } else {
          Alert.alert("Info", "No data found for this village and researcher.");
          setSarpanchName("");
          setSarpanchPhone("");
          setRecordId(null);
        }
      } else {
        Alert.alert("Info", "No data found for this researcher mobile.");
        setSarpanchName("");
        setSarpanchPhone("");
        setRecordId(null);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to fetch data.");
    } finally {
      setIsSaving(false);
    }
  };


  const saveData = async () => {
    if (!sarpanchName.trim() || !sarpanchPhone.trim()) {
      Alert.alert("Validation Error", "Please fill all fields.");
      return;
    }
    setIsSaving(true);
    try {
      const payload = {
        sarpanch_name: sarpanchName,
        mobile_no: sarpanchPhone,
        state: routeState,
        dist: routeDistrict,
        village_name: routeVillage,
        shape_id: routeShapeId,
        researcher_mobile: routeResearcherMobile,
      };

      const response = await axios.post(baseURL, payload);
      const savedItem = response.data.item;

      if (savedItem) {
        setSarpanchName(savedItem.name_of_sarpanch || "");
        setSarpanchPhone(savedItem.mobile_no || "");
        setRecordId(savedItem.id || null);
      }

      Alert.alert("Success", response.data.message || "Data saved successfully!");
      navigation.navigate("Part2Ques13", {
        state: routeState,
        district: routeDistrict,
        village: routeVillage,
        shapeId: routeShapeId,
        researcherMobile: routeResearcherMobile,
      });
    } catch (error) {
      Alert.alert("Error", "Something went wrong while saving.");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const updateData = async () => {
    if (!recordId) {
      Alert.alert("Error", "No record found to update.");
      return;
    }
    if (!sarpanchName.trim() || !sarpanchPhone.trim()) {
      Alert.alert("Validation Error", "Please fill all fields.");
      return;
    }
    setIsSaving(true);
    try {
      const payload = {
        id: recordId,
        sarpanch_name: sarpanchName,
        mobile_no: sarpanchPhone,
        state: routeState,
        dist: routeDistrict,
        village_name: routeVillage,
        shape_id: routeShapeId,
        researcher_mobile: routeResearcherMobile,
      };

      const response = await axios.post(`${baseURL}/update`, payload);
      const updatedItem = response.data.data;

      if (updatedItem) {
        setSarpanchName(updatedItem.sarpanch_name || "");
        setSarpanchPhone(updatedItem.mobile_no || "");
        setRecordId(updatedItem.id || null);
      }

      Alert.alert("Success", response.data.message || "Record updated successfully!");
      navigation.navigate("Part2Ques13", {
        state: routeState,
        district: routeDistrict,
        village: routeVillage,
        shapeId: routeShapeId,
        researcherMobile: routeResearcherMobile,
      });
    } catch (error) {
      Alert.alert("Error", "Something went wrong while updating.");
    } finally {
      setIsSaving(false);
    }
  };


  // Decide save or update based on recordId
  const handleNext = () => {
    if (recordId) {
      updateData();
    } else {
      saveData();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Sarpanch Name (सरपंच का नाम)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter name"
        placeholderTextColor="black"
        value={sarpanchName}
        onChangeText={setSarpanchName}
      />

      <Text style={styles.label}>Sarpanch Phone number (सरपंच का फोन नंबर)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter contact number"
        placeholderTextColor="black"
        keyboardType="phone-pad"
        value={sarpanchPhone}
        onChangeText={setSarpanchPhone}
      />

      <TouchableOpacity
        style={[styles.button, isSaving && styles.buttonDisabled]}
        onPress={handleNext}
        disabled={isSaving}
      >
        {isSaving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Next</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 20,
    color: "black",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
    color: "black",
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    marginTop: 30,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#999",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});


// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
// } from "react-native";
// import { useForm, Controller } from "react-hook-form";
// import { useNavigation } from "@react-navigation/native";

// const Part1Ques22 = () => {
//   const { control, handleSubmit, formState: { errors } } = useForm();
//   const navigation = useNavigation();
//   const [isLoading, setIsLoading] = useState(false);

//   const onSubmit = (data) => {
//     console.log("Saving Market Rate:", data);
//     setIsLoading(true);

//     // Simulate saving delay
//     setTimeout(() => {
//       setIsLoading(false);
//       navigation.navigate("Part1Ques23");
//     }, 1500);
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>
//         इस क्षेत्र का ज़मीन का मार्केट रेट क्या चल रहा है? {"\n"}
//         (What is the market rate of land ? )
//       </Text>

//       <Controller
//         control={control}
//         name="MarketRate"
//         rules={{
//           required: "This field is required",
//           pattern: {
//             value: /^[0-9]+$/,
//             message: "Only numbers are allowed",
//           },
//         }}
//         render={({ field: { onChange, value } }) => (
//           <View style={styles.inputContainer}>
//             <TextInput
//               style={styles.input}
//               value={value}
//               onChangeText={onChange}
//               placeholder="Enter rate"
//               placeholderTextColor="black"
//               keyboardType="numeric"
//             />
//             <Text style={styles.rupee}>₹</Text>
//           </View>
//         )}
//       />

//       {errors.MarketRate && (
//         <Text style={styles.error}>{errors.MarketRate.message}</Text>
//       )}

//       <TouchableOpacity
//         style={[styles.button, isLoading && styles.buttonDisabled]}
//         onPress={handleSubmit(onSubmit)}
//         disabled={isLoading}
//       >
//         {isLoading ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.buttonText}>Next</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Part1Ques22;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//   },
//   label: {
//     fontSize: 18,
//     marginBottom: 12,
//     fontWeight: "bold",
//     color:"black"
//   },
//   inputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#ccc",
//     paddingHorizontal: 10,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   input: {
//     flex: 1,
//     height: 40,
//     fontSize: 16,
//     color:"black"
//   },
//   rupee: {
//     fontSize: 18,
//     paddingLeft: 8,
//     color:"black"
//   },
//   error: {
//     color: "red",
//     marginBottom: 10,
//   },
//   button: {
//     backgroundColor: "#007bff",
//     padding: 14,
//     borderRadius: 8,
//     alignItems: "center",
//     marginTop: 20,
//   },
//   buttonDisabled: {
//     backgroundColor: "#7aa8db",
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
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";

const API_BASE = "https://apicombo5.pollfirst.in/api/TblPart1Question22";

const Part1Ques22 = () => {
  const { control, handleSubmit, formState: { errors }, setValue } = useForm();
  const navigation = useNavigation();
  const route = useRoute();

  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState(null);

  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  // Pehle se saved data fetch karna
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}/researcher/${researcherMobile}`);
        if (Array.isArray(res.data) && res.data.length > 0) {
          const existingRecord = res.data.find(r => r.shape_id === shapeId);
          if (existingRecord) {
            setRecordId(existingRecord.id);
            setValue("MarketRate", existingRecord.answer || "");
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
        // Update
        res = await axios.post(`${API_BASE}/update`, {
          id: recordId,
          question: "इस क्षेत्र का ज़मीन का मार्केट रेट क्या चल रहा है?",
          answer: data.MarketRate,
          state,
          dist: district,
          village_name: village,
          shape_id: shapeId,
          researcher_mobile: researcherMobile,
        });
      } else {
        // Create new
        res = await axios.post(API_BASE, {
          question: "इस क्षेत्र का ज़मीन का मार्केट रेट क्या चल रहा है?",
          answer: data.MarketRate,
          state,
          dist: district,
          village_name: village,
          shape_id: shapeId,
          researcher_mobile: researcherMobile,
        });
      }

      Alert.alert("Success", res.data.message || "Saved successfully");

      navigation.navigate("Part1Ques23", {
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
        इस क्षेत्र का ज़मीन का मार्केट रेट क्या चल रहा है? {"\n"}
        (What is the market rate of land?)
      </Text>

      <Controller
        control={control}
        name="MarketRate"
        rules={{
          required: "This field is required",
          pattern: {
            value: /^[0-9]+$/,
            message: "Only numbers are allowed",
          },
        }}
        render={({ field: { onChange, value } }) => (
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              placeholder="Enter rate"
              placeholderTextColor="black"
              keyboardType="numeric"
              editable={!loading}
            />
            <Text style={styles.rupee}>₹</Text>
          </View>
        )}
      />

      {errors.MarketRate && (
        <Text style={styles.error}>{errors.MarketRate.message}</Text>
      )}

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            {recordId ? "Update & Next" : "Save & Next"}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Part1Ques22;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  label: {
    fontSize: 18,
    marginBottom: 12,
    fontWeight: "bold",
    color: "black"
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: "black"
  },
  rupee: {
    fontSize: 18,
    paddingLeft: 8,
    color: "black"
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: "#7aa8db",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const Part1Ques9 = () => {
  const navigation = useNavigation();

  const [numberOfCrops, setNumberOfCrops] = useState("");
  const [cropNames, setCropNames] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isFormFilled = numberOfCrops.trim() !== "" || cropNames.trim() !== "";

  const handleNext = useCallback(() => {
    if (isSubmitting || !isFormFilled) return;

    setIsSubmitting(true);

    // Simulate saving
    setTimeout(() => {
      // storeData({ numberOfCrops, cropNames });
      setIsSubmitting(false);
      navigation.navigate("Part1Ques10"); 
    }, 1000);
  }, [isSubmitting, numberOfCrops, cropNames]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: "padding", android: null })}
    >
      <Text style={styles.questionText}>कितने प्रकार की फसलें? (How many types of crops?)</Text>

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
    color:"black"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
    color:"black"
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
    color:"black"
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

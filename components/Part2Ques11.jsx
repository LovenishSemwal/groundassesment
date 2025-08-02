import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Part2Ques11() {
  const navigation = useNavigation();

  const [zilaParishadName, setZilaParishadName] = useState("");
  const [zilaParishadPhone, setZilaParishadPhone] = useState("");
  const [isSaving, setIsSaving] = useState(false); // for throttling

  const handleNext = async () => {
    if (!zilaParishadName.trim() || !zilaParishadPhone.trim()) {
      Alert.alert("Validation Error", "Please fill all fields.");
      return;
    }

    setIsSaving(true); // Disable button and show loader

    try {
      // Simulate API or local save
      await new Promise((resolve) => setTimeout(resolve, 2000));

      Alert.alert("Success", "Data saved successfully!");

      // Navigate to next page
      navigation.navigate("InitScreen"); // change to your next screen name
    } catch (error) {
      Alert.alert("Error", "Something went wrong!");
    } finally {
      setIsSaving(false); // Enable button after saving
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name of Zila Parishad (ज़िला पार्षद का नाम)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter name"
        placeholderTextColor="black"
        value={zilaParishadName}
        onChangeText={setZilaParishadName}
      />

      <Text style={styles.label}>
        Contact Number of the Zila Parishad (ज़िला पार्षद का फ़ोन नंबर)
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter contact number"
        placeholderTextColor="black"
        keyboardType="phone-pad"
        value={zilaParishadPhone}
        onChangeText={setZilaParishadPhone}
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
    color:"black"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
    color: "black"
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

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";

const Part1Ques15 = () => {
  const { control, handleSubmit, formState: { errors } } = useForm();
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = (data) => {
    console.log("Saving Compensation Rate:", data);
    setIsLoading(true);

    // Simulate saving delay
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate("Part1Ques16");
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Compensation Rate (₹)</Text>

      <Controller
        control={control}
        name="compensationRate"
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
            />
            <Text style={styles.rupee}>₹</Text>
          </View>
        )}
      />

      {errors.compensationRate && (
        <Text style={styles.error}>{errors.compensationRate.message}</Text>
      )}

      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={handleSubmit(onSubmit)}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Next</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Part1Ques15;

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
    color:"black"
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
    color:"black"
  },
  rupee: {
    fontSize: 18,
    paddingLeft: 8,
    color:"black"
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

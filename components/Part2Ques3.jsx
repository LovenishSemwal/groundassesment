import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";

const Part2Ques3 = () => {
  const navigation = useNavigation();
  const { control, handleSubmit, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data) => {
    if (isSubmitting) return; // Prevent double press
    setIsSubmitting(true);

    try {
      console.log("Form data:", data);
      // TODO: Store data in SQLite or hit API here

      // Simulate wait
      setTimeout(() => {
        setIsSubmitting(false);
        navigation.navigate("Part2Ques4");
      }, 1000);
    } catch (err) {
      console.error("Error saving data", err);
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        प्रभावशाली समाज और जातियाँ ( Influential Communities and Castes)
      </Text>

      <Text style={styles.labelfields}>Communities:</Text>
      <Controller
        control={control}
        name="communities" // changed from areaProblem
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

      <Text style={styles.labelfields}>Casts:</Text>
      <Controller
        control={control}
        name="castes" // changed from areaProblem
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


      {errors.communities && (
        <Text style={styles.errorText}>{errors.communities.message}</Text>
      )}
      {errors.castes && (
        <Text style={styles.errorText}>{errors.castes.message}</Text>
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

export default Part2Ques3;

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
    textAlign: "center"
  },
  labelfields: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
    color: '#333',
  },
  textarea: {
    height: 150,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    color:"black"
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

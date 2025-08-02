import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';

const Part2Ques8 = () => {
  const navigation = useNavigation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit } = useForm({
    defaultValues: {
      people: [{ name: '', background: '', mobile: '', reason: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'people',
  });

  const onSubmit = async (data) => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      // Simulate storing data
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log('Form Data:', data);

      // Navigate to next screen
      navigation.navigate('Part2Ques9');
    } catch (error) {
      console.error('Error saving data:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>कौन से लोग जमीन अधिग्रहण में समस्या खड़ी कर सकते हैं?</Text>

      {fields.map((item, index) => (
        <View key={item.id} style={styles.card}>
          {fields.length > 1 && (
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => remove(index)}
            >
              <Text style={styles.removeButtonText}>❌</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.label}>नाम (Name):</Text>
          <Controller
            control={control}
            name={`people[${index}].name`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder="Enter name"
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          <Text style={styles.label}>क्या काम करते हैं? (Background and work):</Text>
          <Controller
            control={control}
            name={`people[${index}].background`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder="Enter background and work"
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          <Text style={styles.label}>Mobile Number:</Text>
          <Controller
            control={control}
            name={`people[${index}].mobile`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder="Enter mobile number"
                placeholderTextColor="black"
                keyboardType="phone-pad"
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          <Text style={styles.label}>वजह (Reason):</Text>
          <Controller
            control={control}
            name={`people[${index}].reason`}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.inputArea}
                placeholder="Enter reason"
                placeholderTextColor="black"
                multiline
                numberOfLines={6}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
        </View>
      ))}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          append({ name: '', background: '', mobile: '', reason: '' })
        }
      >
        <Text style={styles.addButtonText}>+ Add More</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.nextButton}
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.nextButtonText}>Next</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Part2Ques8;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color:"black"
  },
  card: {
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    position: 'relative',
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
  },
  removeButtonText: {
    fontSize: 18,
    color: 'red',
  },
  label: {
    marginTop: 8,
    fontWeight: '600',
    color:"black"
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    marginTop: 4,
    color:"black"
  },
  inputArea: {
    height:150,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    marginTop: 4,
    textAlignVertical: 'top',
    color:"black"
  },
  addButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  nextButton: {
    backgroundColor: '#28a745',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

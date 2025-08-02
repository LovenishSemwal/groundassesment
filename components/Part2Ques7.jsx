import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Part2Ques7 = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [otherText, setOtherText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigation = useNavigation();

  const options = [
    { key: 'a', label: 'Road (सड़क)' },
    { key: 'b', label: 'Rail (रेल)' },
    { key: 'c', label: 'Airport (हवाई अड्डा)' },
    { key: 'd', label: 'Power Line (पॉवर लाइन)' },
    { key: 'e', label: 'Solar (सोलर)' },
    { key: 'f', label: 'Wind Mills (पवन चक्की)' },
    { key: 'g', label: 'Others (अन्य)' }, // Added option
  ];

  const handleNext = async () => {
    if (!selectedOption || isSubmitting) return;

    if (selectedOption === 'g' && !otherText.trim()) {
      alert('Please enter details for "Others"');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate saving data
      const response = {
        selected: selectedOption,
        otherDetails: selectedOption === 'g' ? otherText : null,
      };
      console.log('Saving response:', response);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      navigation.navigate('Part2Ques8');
    } catch (error) {
      console.error('Failed to save response:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.question}>
        (क्या आस-पास कोई मौजूदा या प्रस्तावित आधारभूत संरचना (इन्फ्रास्ट्रक्चर) परियोजनाएँ हैं?) {"\n"}
        Are there any existing or upcoming infrastructure projects nearby?
      </Text>

      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionButton,
              selectedOption === option.key && styles.selectedButton,
            ]}
            onPress={() => setSelectedOption(option.key)}
            disabled={isSubmitting}
          >
            <Text
              style={[
                styles.optionText,
                selectedOption === option.key && styles.selectedText,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Show TextArea for "Others" */}
        {selectedOption === 'g' && (
          <TextInput
            style={styles.textArea}
            placeholder="Please specify (कृपया उल्लेख करें)"
            placeholderTextColor="black"
            multiline
            numberOfLines={4}
            value={otherText}
            onChangeText={setOtherText}
            editable={!isSubmitting}
          />
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.nextButton,
          (!selectedOption || isSubmitting) && styles.nextButtonDisabled,
        ]}
        onPress={handleNext}
        disabled={!selectedOption || isSubmitting}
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

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexGrow: 1,
    justifyContent: 'flex-start',
    backgroundColor: '#f2f2f2',
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  optionsContainer: {
    width: '100%',
  },
  optionButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#2196F3',
    borderColor: '#1976D2',
  },
  optionText: {
    fontSize: 16,
    color: '#000',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textArea: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    minHeight: 100,
    textAlignVertical: 'top',
    color:"black"
  },
  nextButton: {
    marginTop: 30,
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: '#A5D6A7',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Part2Ques7;

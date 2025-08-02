import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  Platform,
  ActivityIndicator
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { launchCamera } from 'react-native-image-picker';

const Part1Ques10 = ({ navigation, route }) => {
  const [count, setCount] = useState(0);
  const [photos, setPhotos] = useState([]);
  const [treeCountInput, setTreeCountInput] = useState('0');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit, setValue } = useForm();

  const handleCountChange = (num) => {
    setCount(num);
    setPhotos(Array(num).fill(null));
    for (let i = 0; i < num; i++) {
      setValue(`input_${i}`, '');
    }
  };

  const handlePhoto = (index) => {
    const options = { mediaType: 'photo', saveToPhotos: true, cameraType: 'back', quality: 1 };

    launchCamera(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled camera');
      } else if (response.errorCode) {
        console.log('Camera error:', response.errorMessage);
      } else {
        let uri = response.assets?.[0]?.uri || null;
        if (Platform.OS === 'android' && uri && !uri.startsWith('file://')) {
          uri = 'file://' + uri;
        }

        const updatedPhotos = [...photos];
        updatedPhotos[index] = uri;
        setPhotos(updatedPhotos);
      }
    });
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    // Simulate data save delay
    setTimeout(() => {
      setIsSubmitting(false);
      navigation.navigate('Part1Ques11', route.params);
    }, 1000);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Enter Number of Trees</Text>
      <Text style={styles.title}>(पेड़ों की संख्या दर्ज करें)</Text>

      <View style={[styles.countInputRow, { gap: 10 }]}>
        <TextInput
          style={styles.countInput}
          placeholder="Enter a number"
          placeholderTextColor="black"
          keyboardType="numeric"
          value={treeCountInput}
          onChangeText={setTreeCountInput}
        />
        <TouchableOpacity
          style={styles.setButton}
          onPress={() => {
            const num = parseInt(treeCountInput, 10);
            if (!isNaN(num) && num >= 0) {
              handleCountChange(num);
            } else {
              Alert.alert('Please enter a valid number');
            }
          }}
        >
          <Text style={styles.setButtonText}>Set</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>What types of trees are there – name and photo</Text>
      <Text style={styles.title}>(किस तरह के पेड़ हैं - नाम तथा फोटो)</Text>

      {Array.from({ length: count }).map((_, index) => (
        <View key={index} style={styles.inputRow}>
          <Controller
            control={control}
            name={`input_${index}`}
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder={`Tree Name ${index + 1}`}
                placeholderTextColor="black"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          <TouchableOpacity style={styles.photoButton} onPress={() => handlePhoto(index)}>
            <Text style={styles.photoText}>📷</Text>
          </TouchableOpacity>
          {photos[index] && <Image source={{ uri: photos[index] }} style={styles.imagePreview} />}
        </View>
      ))}

      {(count > 0) && (
        <TouchableOpacity
          style={[styles.submitButton, { opacity: isSubmitting ? 0.6 : 1 }]}
          disabled={
            isSubmitting ||
            Array.from({ length: count }).some((_, i) => {
              const fieldValue = control._formValues?.[`input_${i}`];
              return !fieldValue || fieldValue.trim() === '';
            })
          }
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.nextButtonText}>Next</Text>
            )}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

export default Part1Ques10;

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    marginBottom: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color:"black"
  },
  countInputRow: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  countInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    width: 150,
    textAlign: 'center',
    color: 'black',
  },
  setButton: {
    backgroundColor: '#007BFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  setButtonText: {
    color: 'white',
    fontSize: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    color:"black"
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color:"black"
  },
  photoButton: {
    marginLeft: 10,
    backgroundColor: '#007BFF',
    borderRadius: 6,
    padding: 10,
  },
  photoText: {
    color: '#fff',
    fontSize: 16,
  },
  imagePreview: {
    marginLeft: 10,
    width: 60,
    height: 60,
    borderRadius: 8,
    borderColor: '#999',
    borderWidth: 1,
  },
  submitButton: {
    marginTop: 32,
    backgroundColor: '#28A745',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
  },
});

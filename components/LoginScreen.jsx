import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';

const LoginScreen = ({ navigation }) => {
  const { control, handleSubmit } = useForm();

  const onSubmit = data => {
    const { phone } = data;
    if (phone.length === 10) {
      navigation.navigate('DataScreen');
    } else {
      Alert.alert('Invalid number', 'Please enter a 10-digit phone number');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      {/* Main heading*/}
      <View style={styles.topHeader}>
        <Text style={styles.headingmain}>Ground Assessment</Text>
        <View style={styles.underline} />
      </View>

      {/* Login section */}
      <View style={styles.innerContainer}>
        <Text style={styles.heading}>Login</Text>

        <View style={styles.inputContainer}>
          <Controller
            control={control}
            name="phone"
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                placeholder="Enter phone number"
                placeholderTextColor="black"
                keyboardType="numeric"
                maxLength={10}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  topHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headingmain: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  underline: {
    marginTop: 8,
    height: 3,
    width: 140,
    backgroundColor: '#007AFF',
    borderRadius: 10,
  },
  innerContainer: {
    width: '100%',
    alignItems: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 30,
    color: '#333',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    color:"black"
  },
  button: {
    width: '100%',
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});

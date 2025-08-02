// Part1Ques21.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function Part1Ques21({ navigation }) {
  const [ownership, setOwnership] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    if (loading) return;
    setLoading(true);

    const data = {
      ownership,
      name,
      mobile,
      details,
    };

    console.log('Saving data:', data);

    // Simulate API or DB save
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Part1Ques22');
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>
        क्या यह ज़मीन या आस-पास की ज़मीन किसी स्थानीय नेता या प्रभावशाली व्यक्ति की है? {"\n"}
        (Is this land or nearby land owned by any local leader or influential person?)
      </Text>

      <View style={styles.options}>
        <TouchableOpacity
          style={[styles.option, ownership === 'No' && styles.selected]}
          onPress={() => setOwnership('No')}
        >
          <Text style={styles.optionText}>No</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.option, ownership === 'Yes' && styles.selected]}
          onPress={() => setOwnership('Yes')}
        >
          <Text style={styles.optionText}>Yes</Text>
        </TouchableOpacity>
      </View>

      {ownership === 'Yes' && (
        <>
          <TextInput
            style={styles.input}
            placeholder="Name of the person (व्यक्ति का नाम):"
            placeholderTextColor="black"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Mobile Number (मोबाइल नंबर):"
            placeholderTextColor="black"
            value={mobile}
            onChangeText={setMobile}
            keyboardType="phone-pad"
          />
          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="Details (विवरण)"
            placeholderTextColor="black"
            value={details}
            onChangeText={setDetails}
            multiline
          />
        </>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleNext}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Next</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  question: { fontSize: 16, marginBottom: 16, color: "black" },
  options: { flexDirection: 'row', marginBottom: 16, gap: 10, color: "black" },
  option: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    paddingHorizontal: 20,
    color: "black"
  },
  optionText: {
    color: "black",
    fontSize: 16,
  },
  selected: { backgroundColor: '#cce5ff', borderColor: '#3399ff' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    color: "black"
  },
  button: {
    marginTop: 20,
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16 },
});

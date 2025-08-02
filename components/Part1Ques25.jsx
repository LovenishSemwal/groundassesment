import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import Geolocation from 'react-native-geolocation-service';
import { useNavigation } from '@react-navigation/native';

const Part1Ques25 = () => {
  const navigation = useNavigation();
  const { control, handleSubmit, watch, setValue } = useForm();
  const [loading, setLoading] = useState(false);
  const roadCrossing = watch('roadCrossing');

  useEffect(() => {
    if (roadCrossing === 'Yes') {
      getLocation();
    }
  }, [roadCrossing]);

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const getLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      console.warn('Location permission denied');
      return;
    }

    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setValue('latitude', String(latitude));
        setValue('longitude', String(longitude));
      },
      (error) => {
        console.error('Location error:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        forceRequestLocation: true,
      }
    );
  };

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);

    try {
      console.log('Saving Q25 data:', data);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      navigation.navigate('Part1Ques26');
    } catch (error) {
      console.error('Save failed', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Road Crossing</Text>

        <View style={styles.radioGroup}>
          <Controller
            control={control}
            name="roadCrossing"
            defaultValue=""
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <>
                <TouchableOpacity
                  style={[
                    styles.radioButton,
                    value === 'No' && styles.selectedRadio,
                  ]}
                  onPress={() => onChange('No')}
                >
                  <Text style={styles.radioText(value === 'No')}>No</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.radioButton,
                    value === 'Yes' && styles.selectedRadio,
                  ]}
                  onPress={() => onChange('Yes')}
                >
                  <Text style={styles.radioText(value === 'Yes')}>Yes</Text>
                </TouchableOpacity>
              </>
            )}
          />
        </View>

        {roadCrossing === 'Yes' && (
          <>
            {/* <Text style={styles.labelfields}>Name</Text>
            <Controller
              control={control}
              name="name"
              defaultValue=""
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Enter name"
                  placeholderTextColor="black"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            /> */}

            <Text style={styles.labelfields}>Latitude</Text>
            <Controller
              control={control}
              name="latitude"
              defaultValue=""
              render={({ field: { value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Latitude"
                  placeholderTextColor="black"
                  value={value}
                  editable={false}
                />
              )}
            />

            <Text style={styles.labelfields}>Longitude</Text>
            <Controller
              control={control}
              name="longitude"
              defaultValue=""
              render={({ field: { value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Longitude"
                  placeholderTextColor="black"
                  value={value}
                  editable={false}
                />
              )}
            />
          </>
        )}

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.nextText}>Next</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Part1Ques25;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // vertically center
    alignItems: 'center',     // horizontally center
    backgroundColor: '#f7f9fc',
  },
  form: {
    width: '90%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
    color: '#333',
    textAlign:"center"
  },
  labelfields: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
    color: '#333',
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
  },
  radioButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    backgroundColor: '#fff',
  },
  selectedRadio: {
    backgroundColor: '#007AFF',
  },
  radioText: (selected) => ({
    color: selected ? '#fff' : '#007AFF',
    fontWeight: '600',
  }),
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    marginTop: 6,
    color:"black"
  },
  nextButton: {
    backgroundColor: '#007AFF',
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

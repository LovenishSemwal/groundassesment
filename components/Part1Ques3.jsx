import React, { useState } from "react";
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    PermissionsAndroid,
    Platform,
    ScrollView
} from "react-native";
import { launchCamera } from "react-native-image-picker";
import Video from 'react-native-video';
import { useNavigation } from "@react-navigation/native";

const Part1Ques3 = () => {
    const [photo, setPhoto] = useState(null);
    const [video, setVideo] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation();

    const requestCameraPermission = async () => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: 'Camera Permission',
                    message: 'App needs access to your camera',
                    buttonPositive: 'OK',
                    buttonNegative: 'Cancel',
                },
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true;
    };

    const openCamera = async (mediaType) => {
        const hasPermission = await requestCameraPermission();
        if (!hasPermission) {
            console.warn('Camera permission denied');
            return;
        }

        launchCamera(
            {
                mediaType,
                cameraType: "back",
                videoQuality: "low",
                durationLimit: 30,
            },
            (response) => {
                if (response.didCancel) return;
                if (response.errorCode) {
                    console.warn("Camera error: ", response.errorMessage);
                    return;
                }

                const asset = response.assets?.[0];
                if (!asset) return;

                if (asset.type.startsWith("image")) {
                    setPhoto(asset);
                } else if (asset.type.startsWith("video")) {
                    setVideo(asset);
                }
            }
        );
    };

    const handleNext = async () => {
        if (loading) return;
        setLoading(true);

        try {
            // Simulate saving data to DB or API
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Navigate to next screen (Part1Ques4)
            navigation.navigate("Part1Ques4");
        } catch (error) {
            console.error("Error saving data:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>जमीन की फोटो और वीडियो</Text>

            <View style={styles.buttonsRow}>
                <TouchableOpacity style={styles.mediaButton} onPress={() => openCamera("photo")}>
                    <Text style={styles.buttonText}>Take Photo</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.mediaButton} onPress={() => openCamera("video")}>
                    <Text style={styles.buttonText}>Record Video</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.preview}>
                {photo && (
                    <>
                        <Text style={styles.label}>Photo Preview</Text>
                        <Image source={{ uri: photo.uri }} style={styles.mediaPreview} />
                    </>
                )}

                {video && (
                    <>
                        <Text style={styles.label}>Video Preview</Text>
                        <Video
                            source={{ uri: video.uri }}
                            style={styles.mediaPreview}
                            controls
                            resizeMode="contain"
                        />
                    </>
                )}
            </View>

            <TouchableOpacity style={styles.nextButton} onPress={handleNext} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.nextButtonText}>Next</Text>}
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: "#f8f8f8",
        flexGrow: 1,
        justifyContent: "center"
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
        color:"black"
    },
    buttonsRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginBottom: 20
    },
    mediaButton: {
        backgroundColor: "#007bff",
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 10,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16
    },
    preview: {
        alignItems: "center",
        marginVertical: 20
    },
    mediaPreview: {
        width: 300,
        height: 300,
        borderRadius: 10,
        marginVertical: 10
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 5
    },
    nextButton: {
        backgroundColor: "#28a745",
        padding: 15,
        alignItems: "center",
        borderRadius: 10,
        marginTop: 20
    },
    nextButtonText: {
        color: "#fff",
        fontSize: 18
    }
});

export default Part1Ques3;

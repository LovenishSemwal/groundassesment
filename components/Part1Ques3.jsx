// import React, { useState } from "react";
// import {
//     View,
//     Text,
//     Image,
//     StyleSheet,
//     TouchableOpacity,
//     ActivityIndicator,
//     PermissionsAndroid,
//     Platform,
//     ScrollView
// } from "react-native";
// import { launchCamera } from "react-native-image-picker";
// import Video from 'react-native-video';
// import { useNavigation } from "@react-navigation/native";

// const Part1Ques3 = () => {
//     const [photo, setPhoto] = useState(null);
//     const [video, setVideo] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const navigation = useNavigation();

//     const requestCameraPermission = async () => {
//         if (Platform.OS === 'android') {
//             const granted = await PermissionsAndroid.request(
//                 PermissionsAndroid.PERMISSIONS.CAMERA,
//                 {
//                     title: 'Camera Permission',
//                     message: 'App needs access to your camera',
//                     buttonPositive: 'OK',
//                     buttonNegative: 'Cancel',
//                 },
//             );
//             return granted === PermissionsAndroid.RESULTS.GRANTED;
//         }
//         return true;
//     };

//     const openCamera = async (mediaType) => {
//         const hasPermission = await requestCameraPermission();
//         if (!hasPermission) {
//             console.warn('Camera permission denied');
//             return;
//         }

//         launchCamera(
//             {
//                 mediaType,
//                 cameraType: "back",
//                 videoQuality: "low",
//                 durationLimit: 30,
//             },
//             (response) => {
//                 if (response.didCancel) return;
//                 if (response.errorCode) {
//                     console.warn("Camera error: ", response.errorMessage);
//                     return;
//                 }

//                 const asset = response.assets?.[0];
//                 if (!asset) return;

//                 if (asset.type.startsWith("image")) {
//                     setPhoto(asset);
//                 } else if (asset.type.startsWith("video")) {
//                     setVideo(asset);
//                 }
//             }
//         );
//     };

//     const handleNext = async () => {
//         if (loading) return;
//         setLoading(true);

//         try {
//             // Simulate saving data to DB or API
//             await new Promise(resolve => setTimeout(resolve, 2000));

//             // Navigate to next screen (Part1Ques4)
//             navigation.navigate("Part1Ques4");
//         } catch (error) {
//             console.error("Error saving data:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <ScrollView contentContainerStyle={styles.container}>
//             <Text style={styles.title}>जमीन की फोटो और वीडियो</Text>

//             <View style={styles.buttonsRow}>
//                 <TouchableOpacity style={styles.mediaButton} onPress={() => openCamera("photo")}>
//                     <Text style={styles.buttonText}>Take Photo</Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity style={styles.mediaButton} onPress={() => openCamera("video")}>
//                     <Text style={styles.buttonText}>Record Video</Text>
//                 </TouchableOpacity>
//             </View>

//             <View style={styles.preview}>
//                 {photo && (
//                     <>
//                         <Text style={styles.label}>Photo Preview</Text>
//                         <Image source={{ uri: photo.uri }} style={styles.mediaPreview} />
//                     </>
//                 )}

//                 {video && (
//                     <>
//                         <Text style={styles.label}>Video Preview</Text>
//                         <Video
//                             source={{ uri: video.uri }}
//                             style={styles.mediaPreview}
//                             controls
//                             resizeMode="contain"
//                         />
//                     </>
//                 )}
//             </View>

//             <TouchableOpacity style={styles.nextButton} onPress={handleNext} disabled={loading}>
//                 {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.nextButtonText}>Next</Text>}
//             </TouchableOpacity>
//         </ScrollView>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         padding: 20,
//         backgroundColor: "#f8f8f8",
//         flexGrow: 1,
//         justifyContent: "center"
//     },
//     title: {
//         fontSize: 22,
//         fontWeight: "bold",
//         marginBottom: 20,
//         textAlign: "center",
//         color:"black"
//     },
//     buttonsRow: {
//         flexDirection: "row",
//         justifyContent: "space-around",
//         marginBottom: 20
//     },
//     mediaButton: {
//         backgroundColor: "#007bff",
//         paddingVertical: 12,
//         paddingHorizontal: 18,
//         borderRadius: 10,
//     },
//     buttonText: {
//         color: "#fff",
//         fontSize: 16
//     },
//     preview: {
//         alignItems: "center",
//         marginVertical: 20
//     },
//     mediaPreview: {
//         width: 300,
//         height: 300,
//         borderRadius: 10,
//         marginVertical: 10
//     },
//     label: {
//         fontSize: 16,
//         fontWeight: "600",
//         marginBottom: 5
//     },
//     nextButton: {
//         backgroundColor: "#28a745",
//         padding: 15,
//         alignItems: "center",
//         borderRadius: 10,
//         marginTop: 20
//     },
//     nextButtonText: {
//         color: "#fff",
//         fontSize: 18
//     }
// });

// export default Part1Ques3;


// import React, { useEffect, useState } from "react";
// import {
//     View, Text, Image, StyleSheet, TouchableOpacity,
//     ActivityIndicator, PermissionsAndroid, Platform,
//     ScrollView, Alert
// } from "react-native";
// import { launchCamera } from "react-native-image-picker";
// import Video from 'react-native-video';
// import { useNavigation, useRoute } from "@react-navigation/native";
// import axios from "axios";

// const API_BASE = "https://apicombo5.pollfirst.in";

// const Part1Ques3 = () => {
//     const [photo, setPhoto] = useState(null);
//     const [video, setVideo] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const [existingData, setExistingData] = useState(null);

//     const navigation = useNavigation();
//     const route = useRoute();
//     const { state, district, village, shapeId, researcherMobile } = route.params || {};

//     useEffect(() => {
//         if (researcherMobile) {
//             fetchExistingData();
//         }
//     }, [researcherMobile]);

//     const fetchExistingData = async () => {
//         try {
//             const res = await axios.get(`${API_BASE}/api/Part1Question3/GetByResearcherMobile/${researcherMobile}`);
//             if (res.status === 200 && res.data?.success && res.data?.data?.length > 0) {
//                 const record = res.data.data[0];
//                 setExistingData(record);

//                 // Prefill preview if old files exist
//                 if (record.land_Photo) {
//                     setPhoto({ uri: `${API_BASE}/${record.land_Photo}` });
//                 }
//                 if (record.land_Video) {
//                     setVideo({ uri: `${API_BASE}/${record.land_Video}` });
//                 }
//             } else {
//                 setExistingData(null);
//             }
//         } catch (err) {
//             // console.error("Error fetching existing data:", err?.response?.status || err);
//             setExistingData(null);
//         }
//     };

//     const requestCameraPermission = async () => {
//         if (Platform.OS === 'android') {
//             const granted = await PermissionsAndroid.request(
//                 PermissionsAndroid.PERMISSIONS.CAMERA,
//                 {
//                     title: 'Camera Permission',
//                     message: 'App needs camera permission to take photos/videos',
//                 }
//             );
//             return granted === PermissionsAndroid.RESULTS.GRANTED;
//         }
//         return true;
//     };

//     const openCamera = async (mediaType) => {
//         const granted = await requestCameraPermission();
//         if (!granted) return;

//         launchCamera(
//             {
//                 mediaType,
//                 cameraType: "back",
//                 videoQuality: "low",
//                 durationLimit: 30,
//             },
//             (response) => {
//                 if (response.didCancel || response.errorCode) return;
//                 const asset = response.assets?.[0];
//                 if (!asset) return;

//                 if (asset.type?.startsWith("image")) setPhoto(asset);
//                 if (asset.type?.startsWith("video")) setVideo(asset);
//             }
//         );
//     };

//     const handleSubmit = async () => {
//         setLoading(true);

//         if (!photo && !video && !existingData) {
//             Alert.alert("Validation Error", "Please capture a photo or video before submitting.");
//             setLoading(false);
//             return;
//         }

//         try {
//             const formData = new FormData();
//             formData.append("Id", existingData?.Id || existingData?.id || 0); // important: match backend property
//             formData.append("Question", "जमीन की फोटो और वीडियो");
//             formData.append("State", state || existingData?.state || "");
//             formData.append("Dist", district || existingData?.dist || "");
//             formData.append("Village_Name", village || existingData?.village_Name || "");
//             formData.append("Shape_Id", shapeId || existingData?.shape_Id || "");
//             formData.append("Researcher_Mobile", researcherMobile);

//             if (photo?.uri && !photo.uri.includes("Uploads/Part1Question3")) {
//                 formData.append("land_photo", {
//                     uri: photo.uri,
//                     name: "land_photo.jpg",
//                     type: "image/jpeg",
//                 });
//             }

//             if (video?.uri && !video.uri.includes("Uploads/Part1Question3")) {
//                 formData.append("land_video", {
//                     uri: video.uri,
//                     name: "land_video.mp4",
//                     type: "video/mp4",
//                 });
//             }

//             const res = await axios.post(
//                 `${API_BASE}/api/Part1Question3/PostOrUpdate`,
//                 formData,
//                 { headers: { "Content-Type": "multipart/form-data" } }
//             );

//             console.log("Server response:", res.data);

//             if (res.data.success) {
//                 Alert.alert("Success", "Data saved successfully.");
//                 navigation.navigate("Part1Ques4", {
//                     state, district, village, shapeId, researcherMobile,
//                 });
//             } else {
//                 Alert.alert("Failed", res.data?.message || "Server error occurred.");
//             }
//         } catch (err) {
//             console.error("Error in submission:", err?.response?.data || err);
//             Alert.alert("Error", "Submission failed.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <ScrollView contentContainerStyle={styles.container}>
//             <Text style={styles.title}>जमीन की फोटो और वीडियो</Text>

//             <View style={styles.buttonsRow}>
//                 <TouchableOpacity style={styles.mediaButton} onPress={() => openCamera("photo")}>
//                     <Text style={styles.buttonText}>Take Photo</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.mediaButton} onPress={() => openCamera("video")}>
//                     <Text style={styles.buttonText}>Record Video</Text>
//                 </TouchableOpacity>
//             </View>

//             <View style={styles.preview}>
//                 {photo && <Image source={{ uri: photo.uri }} style={styles.mediaPreview} />}
//                 {video && <Video source={{ uri: video.uri }} style={styles.mediaPreview} controls resizeMode="contain" />}
//             </View>

//             <TouchableOpacity
//                 style={styles.nextButton}
//                 onPress={handleSubmit}
//                 disabled={loading}
//             >
//                 {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.nextButtonText}>Next</Text>}
//             </TouchableOpacity>
//         </ScrollView>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         padding: 20,
//         backgroundColor: "#f8f8f8",
//         flexGrow: 1,
//         justifyContent: "center",
//     },
//     title: {
//         fontSize: 22,
//         fontWeight: "bold",
//         marginBottom: 20,
//         textAlign: "center",
//         color: "black",
//     },
//     buttonsRow: {
//         flexDirection: "row",
//         justifyContent: "space-around",
//         marginBottom: 20,
//     },
//     mediaButton: {
//         backgroundColor: "#007bff",
//         paddingVertical: 12,
//         paddingHorizontal: 18,
//         borderRadius: 10,
//     },
//     buttonText: {
//         color: "#fff",
//         fontSize: 16,
//     },
//     preview: {
//         alignItems: "center",
//         marginVertical: 20,
//     },
//     mediaPreview: {
//         width: 300,
//         height: 300,
//         borderRadius: 10,
//         marginVertical: 10,
//     },
//     nextButton: {
//         backgroundColor: "#28a745",
//         padding: 15,
//         alignItems: "center",
//         borderRadius: 10,
//         marginTop: 20,
//     },
//     nextButtonText: {
//         color: "#fff",
//         fontSize: 18,
//     },
// });

// export default Part1Ques3;




import React, { useEffect, useState } from "react";
import {
    View, Text, Image, StyleSheet, TouchableOpacity,
    ActivityIndicator, PermissionsAndroid, Platform,
    ScrollView, Alert
} from "react-native";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import Video from 'react-native-video';
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";

const API_BASE = "https://apicombo5.pollfirst.in";

const normalizePath = (path) => {
    if (!path) return "";
    return path.replace(/\\/g, "/");
};

const Part1Ques3 = () => {
    const [photo, setPhoto] = useState(null);
    const [video, setVideo] = useState(null);
    const [photoFresh, setPhotoFresh] = useState(false);
    const [videoFresh, setVideoFresh] = useState(false);
    const [loading, setLoading] = useState(false);
    const [existingData, setExistingData] = useState(null);

    const navigation = useNavigation();
    const route = useRoute();
    const { state, district, village, shapeId, researcherMobile } = route.params || {};

    useEffect(() => {
        if (researcherMobile) {
            fetchExistingData();
        }
    }, [researcherMobile]);

    const fetchExistingData = async () => {
        try {
            const res = await axios.get(`${API_BASE}/api/Part1Question3/GetByResearcherMobile/${researcherMobile}`);

            if (res.status === 200 && res.data?.success && Array.isArray(res.data?.data)) {
                // Filter data for current shapeId
                const filtered = res.data.data.find(
                    item => item.shape_Id?.toString() === shapeId?.toString()
                );

                if (filtered) {
                    setExistingData(filtered);
                    setPhoto(null);
                    setVideo(null);
                    setPhotoFresh(false);
                    setVideoFresh(false);
                } else {
                    setExistingData(null);
                    setPhoto(null);
                    setVideo(null);
                }
            } else {
                setExistingData(null);
                setPhoto(null);
                setVideo(null);
            }
        } catch (err) {
            setExistingData(null);
            setPhoto(null);
            setVideo(null);
        }
    };


    const requestCameraPermission = async () => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: 'Camera Permission',
                    message: 'App needs camera permission to take photos/videos',
                }
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true;
    };

    const openCamera = async (mediaType) => {
        const granted = await requestCameraPermission();
        if (!granted) return;

        launchCamera(
            {
                mediaType,
                cameraType: "back",
                videoQuality: "low",
                durationLimit: 30,
            },
            (response) => {
                if (response.didCancel || response.errorCode) return;
                const asset = response.assets?.[0];
                if (!asset) return;

                if (asset.type?.startsWith("image")) {
                    setPhoto(asset);
                    setPhotoFresh(true);
                }
                if (asset.type?.startsWith("video")) {
                    setVideo(asset);
                    setVideoFresh(true);
                }
            }
        );
    };

    const openGallery = (mediaType) => {
        launchImageLibrary(
            {
                mediaType,
                selectionLimit: 1,
            },
            (response) => {
                if (response.didCancel || response.errorCode) return;
                const asset = response.assets?.[0];
                if (!asset) return;

                if (asset.type?.startsWith("image")) {
                    setPhoto(asset);
                    setPhotoFresh(true);
                }
                if (asset.type?.startsWith("video")) {
                    setVideo(asset);
                    setVideoFresh(true);
                }
            }
        );
    };

    const handleSubmit = async () => {
        setLoading(true);

        if (!photo && !video && !existingData) {
            Alert.alert("Validation Error", "Please capture a photo or video before submitting.");
            setLoading(false);
            return;
        }

        try {
            const formData = new FormData();
            formData.append("Id", existingData?.Id || existingData?.id || 0);
            formData.append("Question", "जमीन की फोटो और वीडियो");
            formData.append("State", state || existingData?.state || "");
            formData.append("Dist", district || existingData?.dist || "");
            formData.append("Village_Name", village || existingData?.village_Name || "");
            formData.append("Shape_Id", shapeId || existingData?.shape_Id || "");
            formData.append("Researcher_Mobile", researcherMobile);

            if (photo?.uri && !photo.uri.includes("Uploads/Part1Question3")) {
                formData.append("land_photo", {
                    uri: photo.uri,
                    name: "land_photo.jpg",
                    type: "image/jpeg",
                });
            }

            if (video?.uri && !video.uri.includes("Uploads/Part1Question3")) {
                formData.append("land_video", {
                    uri: video.uri,
                    name: "land_video.mp4",
                    type: "video/mp4",
                });
            }

            const res = await axios.post(
                `${API_BASE}/api/Part1Question3/PostOrUpdate`,
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            // console.log("Server response:", res.data);

            if (res.data.success) {
                Alert.alert("Success", "Data saved successfully.");
                // Reset fresh flags so next load shows Done label again
                setPhotoFresh(false);
                setVideoFresh(false);
                // Update existingData to latest saved data (optional)
                setExistingData(res.data.data);
                setPhoto(null);
                setVideo(null);

                navigation.navigate("Part1Ques4", {
                    state, district, village, shapeId, researcherMobile,
                });
            } else {
                Alert.alert("Failed", res.data?.message || "Server error occurred.");
            }
        } catch (err) {
            // console.error("Error in submission:", err?.response?.data || err);
            Alert.alert("Error", "Submission failed.");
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

            {/* New gallery buttons */}
            <View style={styles.buttonsRow}>
                <TouchableOpacity style={styles.mediaButton} onPress={() => openGallery("photo")}>
                    <Text style={styles.buttonText}>Choose Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.mediaButton} onPress={() => openGallery("video")}>
                    <Text style={styles.buttonText}>Choose Video</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.preview}>
                {/* Photo preview or Done */}
                {photoFresh && photo && (
                    <Image source={{ uri: photo.uri }} style={styles.mediaPreview} />
                )}
                {!photoFresh && existingData?.land_Photo && (
                    <View style={styles.doneLabel}>
                        <Text style={styles.texcol}>Photo: Done</Text>
                    </View>
                )}

                {/* Video preview or Done */}
                {videoFresh && video && (
                    <Video source={{ uri: video.uri }} style={styles.mediaPreview} controls resizeMode="contain" />
                )}
                {!videoFresh && existingData?.land_Video && (
                    <View style={styles.doneLabel}>
                        <Text style={styles.texcol}>Video: Done</Text>
                    </View>
                )}
            </View>

            <TouchableOpacity
                style={styles.nextButton}
                onPress={handleSubmit}
                disabled={loading}
            >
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
        justifyContent: "center",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
        color: "black",
    },
    texcol: {
        color: "black"
    },
    buttonsRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginBottom: 20,
    },
    mediaButton: {
        backgroundColor: "#007bff",
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 10,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
    },
    preview: {
        alignItems: "center",
        marginVertical: 20,
    },
    mediaPreview: {
        width: 300,
        height: 300,
        borderRadius: 10,
        marginVertical: 10,
    },
    doneLabel: {
        width: 300,
        height: 300,
        borderRadius: 10,
        marginVertical: 10,
        backgroundColor: "#d4edda",
        justifyContent: "center",
        alignItems: "center",
        borderColor: "#155724",
        borderWidth: 1,
        color: "black"
    },
    nextButton: {
        backgroundColor: "#28a745",
        padding: 15,
        alignItems: "center",
        borderRadius: 10,
        marginTop: 20,
    },
    nextButtonText: {
        color: "#fff",
        fontSize: 18,
    },
});

export default Part1Ques3;

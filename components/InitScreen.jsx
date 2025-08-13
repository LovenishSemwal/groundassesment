// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     StyleSheet,
//     ScrollView,
//     Alert
// } from 'react-native';
// import { pick, types, isCancel } from '@react-native-documents/picker';

// const InitScreen = ({ navigation }) => {
//     const [selectedPDF, setSelectedPDF] = useState(null);

//     const handlePDFUpload = async () => {
//         try {
//             const res = await pick({
//                 type: [types.pdf],
//             });
//             setSelectedPDF(res[0]); // Store picked PDF
//             console.log('Picked PDF:', res[0]);
//             Alert.alert('Success', `PDF selected: ${res[0].name}`);
//         } catch (err) {
//             if (isCancel(err)) {
//                 console.log('User cancelled document picker');
//             } else {
//                 console.error('Unknown error:', err);
//                 Alert.alert('Error', 'Failed to pick PDF');
//             }
//         }
//     };

//     return (
//         <ScrollView contentContainerStyle={styles.main}>
//             <View style={styles.container}>
//                 {/* Main heading */}
//                 <View style={styles.topHeader}>
//                     <Text style={styles.headingmain}>Ground Assessment</Text>
//                     <View style={styles.underline} />
//                 </View>

//                 <Text style={styles.heading}>Choose Survey Part</Text>

//                 <TouchableOpacity
//                     style={styles.button}
//                     onPress={() => navigation.navigate('DashboardPart1')}
//                 >
//                     <Text style={styles.buttonText}>Part One (Ground Report)</Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={styles.button}
//                     onPress={() => navigation.navigate('DashboardPart2')}
//                 >
//                     <Text style={styles.buttonText}>Part Two (Village Report)</Text>
//                 </TouchableOpacity>

//                 {/* Upload PDF Button */}
//                 <TouchableOpacity
//                     style={[styles.button, styles.uploadButton]}
//                     onPress={handlePDFUpload}
//                 >
//                     <Text style={styles.buttonText}>Upload PDF</Text>
//                 </TouchableOpacity>

//                 {/* Optional: Show selected PDF name */}
//                 {selectedPDF && (
//                     <View style={styles.pdfInfo}>
//                         <Text style={styles.pdfName}>Selected: {selectedPDF.name}</Text>
//                         <Text style={styles.pdfSize}>Size: {(selectedPDF.size / 1024 / 1024).toFixed(2)} MB</Text>
//                     </View>
//                 )}
//             </View>
//         </ScrollView>
//     );
// };

// export default InitScreen;

// const styles = StyleSheet.create({
//     main: {
//         padding: 24,
//         backgroundColor: '#fff',
//         flexGrow: 1,
//         justifyContent: 'center',
//     },
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         padding: 24,
//         backgroundColor: '#fff',
//     },
//     topHeader: {
//         alignItems: 'center',
//         marginBottom: 40,
//     },
//     headingmain: {
//         fontSize: 40,
//         fontWeight: 'bold',
//         color: '#007AFF',
//         textAlign: 'center',
//         textShadowColor: 'rgba(0, 0, 0, 0.2)',
//         textShadowOffset: { width: 1, height: 1 },
//         textShadowRadius: 4,
//     },
//     underline: {
//         marginTop: 8,
//         height: 3,
//         width: 140,
//         backgroundColor: '#007AFF',
//         borderRadius: 10,
//     },
//     heading: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         marginBottom: 40,
//         textAlign: 'center',
//         color: 'black',
//     },
//     button: {
//         backgroundColor: '#007AFF',
//         padding: 16,
//         borderRadius: 10,
//         marginBottom: 20,
//         alignItems: 'center',
//     },
//     uploadButton: {
//         backgroundColor: '#34C759',
//     },
//     buttonText: {
//         color: '#fff',
//         fontSize: 18,
//     },
//     pdfInfo: {
//         alignItems: 'center',
//         marginTop: 10,
//         padding: 10,
//         backgroundColor: '#f0f0f0',
//         borderRadius: 8,
//     },
//     pdfName: {
//         fontSize: 14,
//         color: '#333',
//         textAlign: 'center',
//         fontWeight: 'bold',
//     },
//     pdfSize: {
//         fontSize: 12,
//         color: '#666',
//         textAlign: 'center',
//         marginTop: 4,
//     },
// });



import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
} from 'react-native';
import { pick, types, isCancel } from '@react-native-documents/picker';
import axios from 'axios';

const InitScreen = ({ navigation, route }) => {
    const [selectedPDF, setSelectedPDF] = useState(null);

    // Step 1: Receive params from previous screen
    const { state, district, village, shapeId, researcherMobile } = route.params || {};

    const handlePDFUpload = async () => {
        try {
            // console.log('Starting PDF upload...');

            const res = await pick({
                type: [types.pdf],
            });

            const file = res[0];
            setSelectedPDF(file);
            // console.log('Picked PDF:', file);

            const formData = new FormData();

            // Add the PDF file
            formData.append('pdf_file', {
                uri: file.uri,
                type: 'application/pdf',
                name: file.name,
            });

            // Add other form fields
            formData.append('State', state || '');
            formData.append('Dist', district || '');
            formData.append('Village_Name', village || '');
            formData.append('Shape_Id', shapeId || '');
            formData.append('Researcher_Mobile', researcherMobile || '');

            // console.log('Sending request...');

            const response = await axios.post(
                'https://apicombo5.pollfirst.in/api/VillagePdf/PostOrUpdate',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );

            // console.log('Response:', response.data);

            if (response.data.success) {
                Alert.alert('Success', 'PDF uploaded successfully');
            } else {
                Alert.alert('Error', 'Upload failed');
            }

        } catch (err) {
            if (isCancel(err)) {
                // console.log('User cancelled');
            } else {
                // console.error('Error:', err);
                Alert.alert('Error', 'Something went wrong');
            }
        }
    };

    //  Step 3: Navigate to Dashboard with all required params
    const goToDashboard = (part) => {
        const screen = part === 1 ? 'DashboardPart1' : 'DashboardPart2';
        navigation.navigate(screen, {
            state,
            district,
            village,
            shapeId,
            researcherMobile,
        });
    };

    return (
        <ScrollView contentContainerStyle={styles.main}>
            <View style={styles.container}>
                {/* Main heading */}
                <View style={styles.topHeader}>
                    <Text style={styles.headingmain}>Ground Assessment</Text>
                    <View style={styles.underline} />
                </View>

                <Text style={styles.heading}>Choose Survey Part</Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => goToDashboard(1)}
                >
                    <Text style={styles.buttonText}>Part One (Ground Report)</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => goToDashboard(2)}
                >
                    <Text style={styles.buttonText}>Part Two (Village Report)</Text>
                </TouchableOpacity>

                {/* Upload PDF Button */}
                <TouchableOpacity
                    style={[styles.button, styles.uploadButton]}
                    onPress={handlePDFUpload}
                >
                    <Text style={styles.buttonText}>Upload PDF</Text>
                </TouchableOpacity>

                {/* Show selected PDF */}
                {selectedPDF && (
                    <View style={styles.pdfInfo}>
                        <Text style={styles.pdfName}>Selected: {selectedPDF.name}</Text>
                        <Text style={styles.pdfSize}>
                            Size: {(selectedPDF.size / 1024 / 1024).toFixed(2)} MB
                        </Text>
                    </View>
                )}
            </View>
        </ScrollView>
    );
};

export default InitScreen;

// 💄 Styling remains unchanged
const styles = StyleSheet.create({
    main: {
        padding: 24,
        backgroundColor: '#fff',
        flexGrow: 1,
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#fff',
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
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 40,
        textAlign: 'center',
        color: 'black',
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 10,
        marginBottom: 20,
        alignItems: 'center',
    },
    uploadButton: {
        backgroundColor: '#34C759',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
    },
    pdfInfo: {
        alignItems: 'center',
        marginTop: 10,
        padding: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
    },
    pdfName: {
        fontSize: 14,
        color: '#333',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    pdfSize: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
        marginTop: 4,
    },
});

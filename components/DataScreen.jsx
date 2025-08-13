// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     StyleSheet,
//     Modal,
//     FlatList,
//     ScrollView,
//     Alert,
// } from 'react-native';

// const stateOptions = ['state 3'];
// const districtOptions = ['District A', 'District B', 'District C'];
// const villageOptions = ['Village X', 'Village Y', 'Village Z'];

// const Dropdown = ({ label, options, selectedValue, onSelect }) => {
//     const [visible, setVisible] = useState(false);

//     return (
//         <View style={styles.dropdownContainer}>
//             <Text style={styles.label}>{label}</Text>

//             <TouchableOpacity
//                 style={styles.dropdownButton}
//                 onPress={() => setVisible(true)}
//             >
//                 <Text style={styles.buttonText}>
//                     {selectedValue || `Select ${label}`}
//                 </Text>
//             </TouchableOpacity>

//             <Modal
//                 visible={visible}
//                 transparent
//                 animationType="fade"
//                 onRequestClose={() => setVisible(false)}
//             >
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modal}>
//                         <FlatList
//                             data={options}
//                             keyExtractor={(item, index) => index.toString()}
//                             renderItem={({ item }) => (
//                                 <TouchableOpacity
//                                     style={styles.optionItem}
//                                     onPress={() => {
//                                         onSelect(item);
//                                         setVisible(false);
//                                     }}
//                                 >
//                                     <Text style={styles.optionText}>{item}</Text>
//                                 </TouchableOpacity>
//                             )}
//                         />
//                     </View>
//                 </View>
//             </Modal>
//         </View>
//     );
// };

// const DataScreen = ({ navigation }) => {
//     const [selectedState, setSelectedState] = useState('');
//     const [selectedDistrict, setSelectedDistrict] = useState('');
//     const [selectedVillage, setSelectedVillage] = useState('');

//     const handleNext = () => {
//         if (selectedDistrict && selectedVillage) {
//             // Navigate to next page
//             navigation.navigate('InitScreen', {
//                 district: selectedDistrict,
//                 village: selectedVillage,
//                 state: selectedState,
//             });
//         } else {
//             Alert.alert('Incomplete', 'Please select both District and Village');
//         }
//     };

//     return (
//         <ScrollView contentContainerStyle={styles.container}>

//             {/* Main heading*/}
//             <View style={styles.topHeader}>
//                 <Text style={styles.headingmain}>Ground Assessment</Text>
//                 <View style={styles.underline} />
//             </View>

//             <Text style={styles.heading}>Enter Details</Text>

//             <Dropdown
//                 label="State Name"
//                 options={stateOptions}
//                 selectedValue={selectedState}
//                 onSelect={setSelectedState}
//             />
//             <Dropdown
//                 label="District Name"
//                 options={districtOptions}
//                 selectedValue={selectedDistrict}
//                 onSelect={setSelectedDistrict}
//             />

//             <Dropdown
//                 label="Village Name"
//                 options={villageOptions}
//                 selectedValue={selectedVillage}
//                 onSelect={setSelectedVillage}
//             />

//             <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
//                 <Text style={styles.nextButtonText}>Next</Text>
//             </TouchableOpacity>
//         </ScrollView>
//     );
// };

// export default DataScreen;


// const styles = StyleSheet.create({
//     container: {
//         padding: 24,
//         backgroundColor: '#fff',
//         flexGrow: 1,
//         justifyContent: 'center',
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
//         marginBottom: 32,
//         textAlign: 'center',
//         color:"black"
//     },
//     dropdownContainer: {
//         marginBottom: 24,
//     },
//     label: {
//         fontSize: 16,
//         marginBottom: 8,
//         color:"black"
//     },
//     dropdownButton: {
//         borderWidth: 1,
//         borderColor: '#aaa',
//         borderRadius: 8,
//         padding: 12,
//         backgroundColor: '#eee',
//     },
//     buttonText: {
//         fontSize: 16,
//         color:"black"
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: 'rgba(0,0,0,0.2)',
//         justifyContent: 'center',
//         padding: 24,
//     },
//     modal: {
//         backgroundColor: '#fff',
//         borderRadius: 8,
//         padding: 12,
//         maxHeight: 300,
//     },
//     optionItem: {
//         paddingVertical: 12,
//         borderBottomWidth: 1,
//         borderBottomColor: '#ddd',
//     },
//     optionText: {
//         fontSize: 16,
//         color:"black"
//     },
//     nextButton: {
//         backgroundColor: '#007AFF',
//         padding: 14,
//         borderRadius: 8,
//         alignItems: 'center',
//         marginTop: 24,
//     },
//     nextButtonText: {
//         color: '#fff',
//         fontSize: 16,
//         fontWeight: 'bold',
//     },
// });



import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    FlatList,
    ScrollView,
    Alert,
} from 'react-native';
import axios from 'axios';

const Dropdown = ({ label, options, selectedValue, onSelect }) => {
    const [visible, setVisible] = useState(false);

    return (
        <View style={styles.dropdownContainer}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity style={styles.dropdownButton} onPress={() => setVisible(true)}>
                <Text style={styles.buttonText}>{selectedValue || `Select ${label}`}</Text>
            </TouchableOpacity>

            <Modal
                visible={visible}
                transparent
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modal}>
                        <FlatList
                            data={options}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.optionItem}
                                    onPress={() => {
                                        onSelect(item);
                                        setVisible(false);
                                    }}
                                >
                                    <Text style={styles.optionText}>{item}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const DataScreen = ({ route, navigation }) => {
    const { userData } = route.params;
    const researcherMobile = userData?.researcher_Mobile?.toString();


    const [selectedState, setSelectedState] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [selectedVillage, setSelectedVillage] = useState('');

    const [states, setStates] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [villages, setVillages] = useState([]);
    const [selectedShapeId, setSelectedShapeId] = useState('');

    const API_BASE = 'https://apicombo5.pollfirst.in/api/VillagesCsvLogin';

    // Fetch states on mount
    useEffect(() => {
        const fetchStates = async () => {
            try {
                const res = await axios.post(`${API_BASE}/unique-states`, {
                    Researcher_Mobile: researcherMobile,
                });
                if (res.data.success) {
                    setStates(res.data.data);
                }
            } catch (err) {
                console.error(err);
                Alert.alert('Error', 'Failed to load states');
            }
        };
        fetchStates();
    }, []);

    // Fetch districts when state changes
    useEffect(() => {
        if (!selectedState) return;

        const fetchDistricts = async () => {
            try {
                const res = await axios.post(`${API_BASE}/unique-districts`, {
                    State: selectedState,
                    Researcher_Mobile: researcherMobile,
                });
                if (res.data.success) {
                    setDistricts(res.data.data);
                }
            } catch (err) {
                console.error(err);
                Alert.alert('Error', 'Failed to load districts');
            }
        };

        setSelectedDistrict('');
        setSelectedVillage('');
        setVillages([]);
        fetchDistricts();
    }, [selectedState]);

    // Fetch villages when district changes
    useEffect(() => {
        if (!selectedDistrict) return;

        const fetchVillages = async () => {
            try {
                const res = await axios.post(`${API_BASE}/villages-by-dist`, {
                    Dist: selectedDistrict,
                    Researcher_Mobile: researcherMobile,
                });
                if (res.data.success) {
                    setVillages(res.data.data);
                }
            } catch (err) {
                console.error(err);
                Alert.alert('Error', 'Failed to load villages');
            }
        };

        setSelectedVillage('');
        setSelectedShapeId('');
        fetchVillages();
    }, [selectedDistrict]);

    useEffect(() => {
        if (!selectedVillage || !villages.length) return;

        const match = villages.find(v => v.villageName === selectedVillage);

        if (match) {
            setSelectedShapeId(match.shapeId);
        } else {
            setSelectedShapeId('');
        }
    }, [selectedVillage]);



    // Handle navigation
    const handleNext = () => {
        if (!selectedState || !selectedDistrict || !selectedVillage) {
            Alert.alert('Incomplete', 'Please select State, District and Village');
            return;
        }

        navigation.navigate('InitScreen', {
            state: selectedState,
            district: selectedDistrict,
            village: selectedVillage,
            shapeId: selectedShapeId,
            researcherMobile,
        });
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.topHeader}>
                <Text style={styles.headingmain}>Ground Assessment</Text>
                <View style={styles.underline} />
            </View>

            <Text style={styles.heading}>Enter Details</Text>

            <Dropdown
                label="State Name"
                options={states}
                selectedValue={selectedState}
                onSelect={setSelectedState}
            />
            <Dropdown
                label="District Name"
                options={districts}
                selectedValue={selectedDistrict}
                onSelect={setSelectedDistrict}
            />
            <Dropdown
                label="Village Name"
                options={villages.map(v => v.villageName)}
                selectedValue={selectedVillage}
                onSelect={setSelectedVillage}
            />


            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default DataScreen;

const styles = StyleSheet.create({
    container: {
        padding: 24,
        backgroundColor: '#fff',
        flexGrow: 1,
        justifyContent: 'center',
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
        marginBottom: 32,
        textAlign: 'center',
        color: "black"
    },
    dropdownContainer: {
        marginBottom: 24,
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        color: "black"
    },
    dropdownButton: {
        borderWidth: 1,
        borderColor: '#aaa',
        borderRadius: 8,
        padding: 12,
        backgroundColor: '#eee',
    },
    buttonText: {
        fontSize: 16,
        color: "black"
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        padding: 24,
    },
    modal: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        maxHeight: 300,
    },
    optionItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    optionText: {
        fontSize: 16,
        color: "black"
    },
    nextButton: {
        backgroundColor: '#007AFF',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 24,
    },
    nextButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
}); 
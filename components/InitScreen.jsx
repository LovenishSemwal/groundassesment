import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView

} from 'react-native';

const InitScreen = ({ navigation }) => {
    return (
        <ScrollView contentContainerStyle={styles.main}>
            <View style={styles.container}>
                {/* Main heading*/}
                <View style={styles.topHeader}>
                    <Text style={styles.headingmain}>Ground Assessment</Text>
                    <View style={styles.underline} />
                </View>

                <Text style={styles.heading}>Choose Survey Part</Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('DashboardPart1')}
                >
                    <Text style={styles.buttonText}>Part One (Ground Report)</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('DashboardPart2')}
                >
                    <Text style={styles.buttonText}>Part Two (Village Report)</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default InitScreen;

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
        color:"black"
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 10,
        marginBottom: 20,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
    },
});

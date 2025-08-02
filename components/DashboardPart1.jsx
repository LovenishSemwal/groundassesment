import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native"; //  Add this

const DashboardPart1 = () => {
  const navigation = useNavigation(); //  Initialize navigation

  const questionTiles = Array.from({ length: 31 }, (_, i) => ({
    id: `Q${i + 1}`,
    count: 0, // Replace later with actual values if needed
  }));

  const handleBoxClick = (questionId) => {
    const screenName = `Part1Ques${questionId.replace("Q", "")}`;
    navigation.navigate(screenName); //  Dynamically navigate to target screen
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Main heading*/}
      <View style={styles.topHeader}>
        <Text style={styles.headingmain}>Ground Assessment</Text>
        <View style={styles.underline} />
      </View>

      <Text style={styles.header}>Part 1 - Questions Dashboard</Text>

      <View style={styles.grid}>
        {questionTiles.map(({ id, count }) => {
          const bgColor = count > 0 ? "#16a34a" : "#dc2626";
          return (
            <TouchableOpacity
              key={id}
              style={[styles.box, { backgroundColor: bgColor }]}
              onPress={() => handleBoxClick(id)}
            >
              <Text style={styles.boxTitle}>{id}</Text>
              <Text style={styles.boxCount}>{count}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center",
  },
  topHeader: {
    alignItems: "center",
    marginBottom: 40,
  },
  headingmain: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  underline: {
    marginTop: 8,
    height: 3,
    width: 140,
    backgroundColor: "#007AFF",
    borderRadius: 10,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1d4ed8",
    marginBottom: 20,
    textAlign: "center",
    width: "100%",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 16,
  },
  box: {
    width: 90,
    height: 90,
    margin: 6,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    padding: 4,
  },
  boxTitle: {
    fontSize: 14,
    color: "white",
    textAlign: "center",
  },
  boxCount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginTop: 4,
  },
});

export default DashboardPart1;

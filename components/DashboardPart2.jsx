import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const DashboardPart2 = ({ route }) => {
  const navigation = useNavigation();

  // Params from previous screen
  const { state, district, village, shapeId, researcherMobile } = route.params || {};

  // State to hold counts for 13 questions
  const [questionTiles, setQuestionTiles] = useState(
    Array.from({ length: 13 }, (_, i) => ({
      id: `Q${i + 1}`,
      count: 0,
    }))
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!shapeId || !researcherMobile) return;

    const fetchCounts = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://apicombo5.pollfirst.in/api/DataCheck/CheckAll?shapeId=${shapeId}&researcherMobile=${researcherMobile}`
        );
        const data = await response.json();

        // Filter for part 2 questions only
        const part2Data = data.filter(item => item.table.startsWith("tbl_part_2_question_"));

        // Map data to update counts
        const updatedTiles = questionTiles.map(({ id }) => {
          // Extract question number from id (Q1 => 1)
          const qNum = parseInt(id.replace("Q", ""), 10);
          const tableName = `tbl_part_2_question_${qNum}`;

          const found = part2Data.find(d => d.table === tableName);
          return {
            id,
            count: found ? found.count : 0,
          };
        });

        setQuestionTiles(updatedTiles);
      } catch (err) {
        console.error(err);
        setError("Failed to load counts");
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, [shapeId, researcherMobile]);

  const handleBoxClick = (questionId) => {
    const screenName = `Part2Ques${questionId.replace("Q", "")}`;
    navigation.navigate(screenName, {
      state,
      district,
      village,
      shapeId,
      researcherMobile,
    });
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", flex: 1 }]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { justifyContent: "center", flex: 1 }]}>
        <Text style={{ color: "red" }}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topHeader}>
        <Text style={styles.headingmain}>Ground Assessment</Text>
        <View style={styles.underline} />
      </View>

      <Text style={styles.header}>Part 2 - Questions Dashboard</Text>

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

export default DashboardPart2;

import { StyleSheet, Text, View, Pressable } from "react-native";

export default function GoalItem({ item, index, deleteItem }) {
  return (
    <View
      style={[
        styles.goalitem,
        { backgroundColor: index % 2 === 0 ? "#256fa0ff" : "#194c6eff" }, // Alternating background colors
      ]}
    >
      <Text style={styles.goals}>{item.text}</Text>
      <Pressable
        onPress={() => deleteItem(item.key)}
        android_ripple={{ color: "#dddddd" }}
        style={({ pressed }) => pressed && { opacity: 0.8 }}
      >
        <View style={styles.deleteButton}>
          <Text style={styles.deleteText}>X</Text>
        </View>
      </Pressable>
    </View>
  );
}

// Styles for the GoalItem component
const styles = StyleSheet.create({
  // Styles for the goal item container
  goalitem: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    margin: 10,
    padding: 15,
    borderRadius: 5,
    backgroundColor: "#5108b0ff",
    color: "white",
  },

  // Styles for the goal text
  goals: {
    color: "white",
    borderRadius: 5,
    fontSize: 16,
    marginBottom: 8,
  },

  // Styles for the delete button
  deleteButton: {
    backgroundColor: "#ff4444",
    paddingVertical: 6,
    paddingHorizontal: 9,
    borderRadius: 4,
  },

  // Styles for the delete button text
  deleteText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },
});

import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import Goalinput from "./Components/Goalinput";
import GoalItem from "./Components/Goalitem";
import { StyleSheet, View, FlatList, Alert, Button } from "react-native";

export default function App() {
  const [goals, setGoals] = useState("");
  const [goalList, setGoalList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  // function to start adding goals and show the modal
  const startAddingGoals = () => {
    console.log("Start adding goals");
    setModalVisible(true);
  };

  // function to cancel the modal
  const cancelled = () => {
    setModalVisible(false);
  };

  // function to handle text input changes
  const addedGoals = (goal) => {
    setGoals(goal);
  };

  // function to add goal to the list and also validate empty input
  const goal_list = () => {
    const trimmedGoal = goals.trim();
    if (trimmedGoal.length === 0) {
      alert("Please enter a valid Ideas.");
      return; // Do not add empty goals
    }
    setGoalList((previous) => [
      ...previous,
      { key: Math.random().toString(36).slice(2), text: goals },
    ]);
    setModalVisible(false);
    setGoals("");
  };

  // function to delete a goal with confirmation alert
  const onDeleteGoal = (goalKey) => {
    Alert.alert(
      "Delete Goal", // Title
      "Are you sure you want to delete this? This action cannot be undone.", // Message
      [
        {
          text: "No",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel", // Standard 'cancel' style (which will be bold on iOS)
        },
        {
          text: "Yes",
          onPress: () => {
            setGoalList((previous) =>
              previous.filter((goal) => goal.key !== goalKey)
            );
          },
          style: "destructive", // Red text color on iOS
        },
      ]
    );
  };

  return (
    // view container

    <View style={styles.container}>
      <Button title="Start adding new goals" onPress={startAddingGoals} />

      {/* input Component imported here  */}

      <Goalinput
        goals={goals}
        addedGoals={addedGoals}
        goal_list={goal_list}
        visibility={modalVisible}
        cancelFunction={cancelled}
      />

      <View style={styles.GoalsContainer}>
        {/* Displaying the list of goals with flatlist and not scrollview to improve User Experience*/}

        <FlatList
          data={goalList}
          keyExtractor={(item) => item.key}
          renderItem={({ item, index }) => (
            <GoalItem item={item} index={index} deleteItem={onDeleteGoal} />
          )}
        />
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

// styles for the app component.

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  GoalsContainer: {
    flex: 5,
    paddingHorizontal: 10,
  },
});

import {
  StyleSheet,
  View,
  TextInput,
  Button,
  Modal,
  Image,
} from "react-native";

import { StatusBar } from "expo-status-bar";

export default function Goalinput({
  goals,
  addedGoals,
  goal_list,
  visibility,
  cancelFunction,
}) {
  return (
    // Modal component to show the input field as a modal
    <Modal visible={visibility} animationType="slide">
      <View style={styles.DummyText}>
        <StatusBar style="auto" />
        <Image
          source={require("../assets/splash-icon.png")}
          style={styles.image}
        />

        <TextInput
          value={goals}
          style={styles.TextInput}
          placeholder="Add your daily plans "
          onChangeText={addedGoals}
        />

        {/* Button container for Add and Cancel buttons */}
        <View style={styles.ButtonContainer}>
          <View style={{ marginRight: 10, borderRadius: 5, marginTop: 10 }}>
            <Button title="Cancel" onPress={cancelFunction} color="red" />
          </View>
          <View style={{ marginLeft: 10, borderRadius: 5, marginTop: 10 }}>
            <Button title="Add Goals" onPress={goal_list} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

// styles for the Goalinput component.

const styles = StyleSheet.create({
  DummyText: {
    flex: 1,
    paddingTop: 10,
    backgroundColor: "#311b6b",
    justifyContent: "center",
    textAlign: "center",
    alignItems: "center",
  },
  TextInput: {
    color: "black",
    backgroundColor: "#e4d0ff",
    height: 45,
    margin: 12,
    width: "95%",
    borderColor: "gray",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },

  ButtonContainer: {
    flexDirection: "row",
    marginTop: 10,
  },

  image: {
    height: 100,
    width: 100,
    margin: 20,
  },
});

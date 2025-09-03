import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";

export default function App() {
  // div , span
  // View => div
  // Text => span
  const [counter, setCounter] = useState(0);

  //  Event loop

  useEffect(() => {
    const id = setInterval(() => {
      setCounter((prevCounter) => prevCounter + 1);
    }, 1000);
    return () => {
      clearInterval(id);
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app! Gabriel Ernesto</Text>
      <StatusBar style="auto" />
      <Text>{counter}</Text>
      <TouchableOpacity
        onPress={() => {
          setCounter((prevCounter) => prevCounter + 1);
        }}
      >
        <View style={styles.button}>
          <Text>Add +</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // flexDirection: column
    // backgroundColor
    alignItems: "center",
    // align-items
    justifyContent: "center",
  },
  button: {
    backgroundColor: "blue",
  },
});

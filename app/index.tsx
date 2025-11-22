// app/index.tsx
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import SplashScreen from "../components/SplashScreen";

export default function IndexScreen() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <View style={styles.root}>
      <Text style={styles.text}>ЭКРАН 2 (языки/логин)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#111",
    fontSize: 16,
  },
});

import React from "react";
import { SafeAreaView, StyleSheet, Image } from "react-native";

// import your other components
import ChatScreen from "./ChatScreen";
import SocialPost from "./SocialPost";



export default function App() {
  return (
<>
      <ChatScreen />
      <SocialPost />
      </>
  )
    }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

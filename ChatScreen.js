import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: "1", text: "hello seccaaaa", sender: "other" },
    { id: "2", text: "hiiiii", sender: "you" },
    { id: "3", text: " iloveyouuuu HAHAHAHHA", sender: "other" },
    { id: "4", text: "woiiii HAHAHAHHA", sender: "you" },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim()) {
      setMessages([...messages, { id: Date.now().toString(), text: input, sender: "you" }]);
      setInput("");
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.message,
              item.sender === "you" ? styles.you : styles.other,
            ]}
          >
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.button}>
          <Text style={{ color: "white" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1b4332", padding: 10 },
  message: { padding: 10, marginVertical: 5, borderRadius: 10, maxWidth: "80%" },
  you: { backgroundColor: "#81c784", alignSelf: "flex-end" },
  other: { backgroundColor: "#fff", alignSelf: "flex-start" },
  text: { fontSize: 16 },
  inputRow: { flexDirection: "row", alignItems: "center", padding: 5 },
  input: { flex: 1, backgroundColor: "white", borderRadius: 20, paddingHorizontal: 10 },
  button: { backgroundColor: "#3b82f6", padding: 10, borderRadius: 20, marginLeft: 5 },
});
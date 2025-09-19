import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

export default function SocialPost() {
  const [comments, setComments] = useState([
    { id: "1", name: "j-Jayzelle", text: "Gwapaha bebs uyy!" },
    { id: "2", name: "Matthy", text: "congrats ninyu both😍" },
    { id: "3", name: "Salve", text: "so excited paras akong bff!" },
  ]);

  const [newComment, setNewComment] = useState("");

  const addComment = () => {
    if (newComment.trim()) {
      setComments([
        { id: Date.now().toString(), name: "You", text: newComment },
        ...comments,
      ]);
      setNewComment("");
    }
  };

  return (
    <View style={styles.post}>
      {/* Header with profile */}
      <View style={styles.header}>
        <Image
          source={require("./assets/Profile.jpeg")}
          style={styles.profilePic}
        />
        <Text style={styles.username}>Jess</Text>
      </View>

      {/* Main Post Image */}
      <Image
        source={require("./assets/Profile.jpeg")}
        style={styles.postImage}
      />

      {/* Likes */}
      <Text style={styles.likes}>❤️ 1.8M Likes</Text>

      {/* Comments */}
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.comment}>
            <Text style={{ fontWeight: "bold" }}>{item.name}: </Text>
            {item.text}
          </Text>
        )}
      />

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          placeholder="Write a comment..."
          value={newComment}
          onChangeText={setNewComment}
          style={styles.input}
        />
        <TouchableOpacity onPress={addComment} style={styles.button}>
          <Text style={{ color: "white", fontWeight: "bold" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  post: {
    padding: 15,
    backgroundColor: "white",
    borderRadius: 10,
    margin: 10,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  username: {
    fontWeight: "bold",
    fontSize: 16,
  },
  postImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 8,
  },
  likes: {
    marginVertical: 8,
    fontWeight: "bold",
  },
  comment: {
    paddingVertical: 4,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: "#3b82f6",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginLeft: 5,
  },
});

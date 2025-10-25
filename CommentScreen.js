// CommentScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Image,
  TouchableOpacity,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function CommentScreen({ navigation }) {
  const [comments, setComments] = useState([
    {
      id: "1",
      user: "doydora",
      text: "Hello everyone",
      avatar: require("./assets/ara.jpg"),
    },
    {
      id: "2",
      user: "delig",
      text: "Hello Ara!",
      avatar: require("./assets/delig.jpg"),
    },
  ]);

  const [inputUser, setInputUser] = useState("");
  const [inputText, setInputText] = useState("");
  const [selectedAvatarUri, setSelectedAvatarUri] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        alert("Sorry, we need camera roll permissions to make this work!");
      }
    })();
  }, []);

  const pickAvatar = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.cancelled) {
      setSelectedAvatarUri(result.uri);
    }
  };

  const handleAddComment = () => {
    if (inputUser.trim().length === 0 || inputText.trim().length === 0) return;

    const avatarSource = selectedAvatarUri
      ? { uri: selectedAvatarUri }
      : inputUser.trim().toLowerCase() === "doydora"
      ? require("./assets/ara.jpg")
      : require("./assets/delig.jpg");

    const newComment = {
      id: (comments.length + 1).toString(),
      user: inputUser.trim(),
      text: inputText.trim(),
      avatar: avatarSource,
    };

    setComments((prev) => [newComment, ...prev]);
    setInputText("");
    setSelectedAvatarUri(null);
    setInputUser("");
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentContainer}>
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.commentContent}>
        <Text style={styles.commentUser}>{item.user}</Text>
        <Text style={styles.commentText}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Comments</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate("Chat")}
        >
          <Text style={styles.headerButtonText}>Chats</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <View style={styles.inputSection}>
          <TouchableOpacity style={styles.avatarPicker} onPress={pickAvatar}>
            {selectedAvatarUri ? (
              <Image
                source={{ uri: selectedAvatarUri }}
                style={styles.avatarSmall}
              />
            ) : (
              <Text style={styles.avatarPickerText}>
                Select Profile Picture
              </Text>
            )}
          </TouchableOpacity>
          <TextInput
            style={styles.inputUser}
            placeholder="Your name"
            value={inputUser}
            onChangeText={setInputUser}
          />
          <TextInput
            style={styles.inputText}
            placeholder="Write a comment..."
            value={inputText}
            onChangeText={setInputText}
          />
          <Button
            title="Add Comment"
            onPress={handleAddComment}
            color="#0084ff"
          />
        </View>

        <FlatList
          data={comments}
          keyExtractor={(item) => item.id}
          renderItem={renderComment}
          contentContainerStyle={styles.commentsList}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    height: 60,
    backgroundColor: "#0084ff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  headerButton: { padding: 8, backgroundColor: "#fff", borderRadius: 5 },
  headerButtonText: { color: "#0084ff", fontSize: 14, fontWeight: "600" },

  container: { flex: 1 },
  inputSection: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  avatarPicker: {
    alignItems: "center",
    marginBottom: 10,
  },
  avatarPickerText: {
    color: "#0084ff",
    fontWeight: "500",
  },
  avatarSmall: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },

  inputUser: {
    height: 40,
    borderColor: "#999",
    borderWidth: 1,
    marginBottom: 5,
    borderRadius: 5,
    paddingHorizontal: 8,
  },
  inputText: {
    height: 80,
    borderColor: "#999",
    borderWidth: 1,
    marginBottom: 5,
    borderRadius: 5,
    paddingHorizontal: 8,
    textAlignVertical: "top",
  },

  commentsList: { padding: 10 },
  commentContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: { width: 45, height: 45, borderRadius: 22.5, marginRight: 10 },
  commentContent: { flex: 1 },
  commentUser: {
    fontWeight: "bold",
    marginBottom: 2,
    fontSize: 16,
    color: "#333",
  },
  commentText: { fontSize: 15, color: "#555" },
});

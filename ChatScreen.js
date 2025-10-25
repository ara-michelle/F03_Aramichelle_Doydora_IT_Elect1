// ChatScreen.js
import React, { useState } from "react";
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

export default function ChatScreen({ navigation }) {
  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hello!",
      fromMe: false,
      avatar: require("./assets/delig.jpg"),
    },
    {
      id: "2",
      text: "Hi, how are you?",
      fromMe: true,
      avatar: require("./assets/ara.jpg"),
    },
    {
      id: "3",
      text: "I am good, thanks!",
      fromMe: false,
      avatar: require("./assets/delig.jpg"),
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim().length === 0) return;
    const newMessage = {
      id: (messages.length + 1).toString(),
      text: input.trim(),
      fromMe: true,
      avatar: require("./assets/ara.jpg"),
    };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  const renderItem = ({ item }) => {
    return (
      <View
        style={[
          styles.messageContainer,
          item.fromMe ? styles.rightContainer : styles.leftContainer,
        ]}
      >
        {!item.fromMe && <Image source={item.avatar} style={styles.avatar} />}
        <View
          style={[
            styles.bubble,
            item.fromMe ? styles.bubbleRight : styles.bubbleLeft,
          ]}
        >
          <Text style={[styles.bubbleText, item.fromMe && { color: "#fff" }]}>
            {item.text}
          </Text>
        </View>
        {item.fromMe && <Image source={item.avatar} style={styles.avatar} />}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* header/navigation button */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chats</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate("Comments")}
        >
          <Text style={styles.headerButtonText}>Go to Comments</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          style={styles.messageList}
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={input}
            onChangeText={setInput}
          />
          <Button title="Send" onPress={handleSend} color="#0084ff" />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    height: 60,
    backgroundColor: "#0084ff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  headerButton: {
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 5,
  },
  headerButtonText: {
    color: "#0084ff",
    fontSize: 14,
    fontWeight: "600",
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  messageList: {
    flex: 1,
    padding: 10,
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 5,
  },
  leftContainer: {
    justifyContent: "flex-start",
  },
  rightContainer: {
    justifyContent: "flex-end",
    alignSelf: "flex-end",
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  bubble: {
    padding: 10,
    borderRadius: 15,
    maxWidth: "70%",
  },
  bubbleLeft: {
    backgroundColor: "#eee",
  },
  bubbleRight: {
    backgroundColor: "#0084ff",
  },
  bubbleText: {
    color: "#000",
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
  },
});

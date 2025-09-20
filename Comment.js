// App.js

import React, { useState } from 'react';
import {View, Text, TextInput, Button, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

export default function CommentSection() {
  const [comments, setComments] = useState([
    { id: '1', user: 'Alice', text: 'This is the first comment' },
    { id: '2', user: 'Bob', text: 'Hello Alice!' },
  ]);

  const [inputUser, setInputUser] = useState('');
  const [inputText, setInputText] = useState('');

  const handleAddComment = () => {
    if (inputUser.trim().length === 0 || inputText.trim().length === 0) {
      return;  // optionally alert user
    }
    const newComment = {
      id: (comments.length + 1).toString(),
      user: inputUser.trim(),
      text: inputText.trim(),
    };
    setComments(prev => [newComment, ...prev]);  // newest at top
    setInputText('');
    // optionally keep user field or reset
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentContainer}>
      <Text style={styles.commentUser}>{item.user}:</Text>
      <Text style={styles.commentText}>{item.text}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        <View style={styles.inputSection}>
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
          <Button title="Add Comment" onPress={handleAddComment} />
        </View>

        <FlatList
          data={comments}
          keyExtractor={item => item.id}
          renderItem={renderComment}
          contentContainerStyle={styles.commentsList}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
  },
  inputSection: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  inputUser: {
    height: 40,
    borderColor: '#999',
    borderWidth: 1,
    marginBottom: 5,
    borderRadius: 5,
    paddingHorizontal: 8,
  },
  inputText: {
    height: 80,
    borderColor: '#999',
    borderWidth: 1,
    marginBottom: 5,
    borderRadius: 5,
    paddingHorizontal: 8,
    textAlignVertical: 'top',  // for Android so text starts at top
  },
  commentsList: {
    padding: 10,
  },
  commentContainer: {
    marginBottom: 10,
    backgroundColor: '#f2f2f2',
    padding: 8,
    borderRadius: 5,
  },
  commentUser: {
    fontWeight: 'bold',
    marginBottom: 2,
  },
  commentText: {
    fontSize: 14,
  },
});

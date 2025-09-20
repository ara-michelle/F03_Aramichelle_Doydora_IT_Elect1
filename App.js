import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ChatScreen from './ChatScreent';
import CommentSection from './CommentSection';
export default function App() {
  return (
    <View style={styles.container}>
      <ChatScreen/>
      <CommentSection/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

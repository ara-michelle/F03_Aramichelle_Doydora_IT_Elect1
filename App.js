import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ColorChanger from './ColorChanger';
import CounterApp from './CounterApp';
export default function App() {
  return (
    <View style={styles.container}>
      <ColorChanger/>
      <CounterApp/>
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

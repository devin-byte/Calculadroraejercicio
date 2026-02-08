import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, SafeAreaView, } from 'react-native';
import ExerciseForm from './ExerciseForm';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ExerciseForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

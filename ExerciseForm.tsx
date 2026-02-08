import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { calculateExercises } from './calculateExercises';
import { ExerciseResult } from './ExerciseResult';

export default function ExerciseForm() {
  const [hoursInput, setHoursInput] = useState('');
  const [targetInput, setTargetInput] = useState('');
  const [result, setResult] = useState<ExerciseResult | null>(null);

  const handleCalculate = () => {
    const dailyHours = hoursInput
      .split(',')
      .map(h => Number(h.trim()));

    const target = Number(targetInput);

    if (dailyHours.length !== 7 || dailyHours.some(isNaN) || isNaN(target)) {
      alert('Ingresa 7 números válidos y un objetivo correcto');
      return;
    }

    const calculation = calculateExercises(dailyHours, target);
    setResult(calculation);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de Ejercicio</Text>

      <Text>Horas diarias (7 días)</Text>
      <TextInput
        style={styles.input}
        placeholder="3,0,2,4.5,0,3,1"
        value={hoursInput}
        onChangeText={setHoursInput}
      />

      <Text>Objetivo diario</Text>
      <TextInput
        style={styles.input}
        placeholder="2"
        keyboardType="numeric"
        value={targetInput}
        onChangeText={setTargetInput}
      />

      <Button title="Calcular" onPress={handleCalculate} />

      {result && (
        <View style={styles.result}>
          <Text>Días del período: {result.periodLength}</Text>
          <Text>Días entrenados: {result.trainingDays}</Text>
          <Text>Objetivo: {result.target} h</Text>
          <Text>Promedio: {result.average.toFixed(2)} h</Text>
          <Text>¿Objetivo cumplido?: {result.success ? 'Sí' : 'No'}</Text>
          <Text>Calificación: {result.rating}</Text>
          <Text>{result.ratingDescription}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 8,
    borderRadius: 5,
  },
  result: {
    marginTop: 15,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 5,
  },
});

import { ExerciseResult } from './ExerciseResult';

export const calculateExercises = (
  dailyHours: number[],
  target: number
): ExerciseResult => {
  const periodLength = dailyHours.length;

  const trainingDays = dailyHours.filter(h => h > 0).length;

  const totalHours = dailyHours.reduce((a, b) => a + b, 0);
  const average = totalHours / periodLength;

  let rating = 1;
  let ratingDescription = 'Necesitas entrenar mucho más';

  if (average >= target) {
    rating = 3;
    ratingDescription = 'Excelente, objetivo alcanzado';
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = 'Buen trabajo, pero puedes mejorar';
  }

  return {
    periodLength,
    trainingDays,
    target,
    average,
    success: average >= target,
    rating,
    ratingDescription,
  };
};

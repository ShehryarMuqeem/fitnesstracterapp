import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Exercise } from '../../types';

const initialState: Exercise[] = [
  {
    id: '1',
    title: 'Push-ups',
    description: '3 sets of 15 reps',
    image: require('../../../../assets/exercises/pushup.png'),
    completed: false,
  },
  {
    id: '2',
    title: 'Squats',
    description: '3 sets of 20 reps',
    image: require('../../../../assets/exercises/squat.png'),
    completed: false,
  },
  {
    id: '3',
    title: 'Plank',
    description: 'Hold for 30 seconds, 3 sets',
    image: require('../../../../assets/exercises/plank.png'),
    completed: false,
  },
  {
    id: '4',
    title: 'Jumping Jacks',
    description: '3 sets of 25 reps',
    image: require('../../../../assets/exercises/jumping_jacks.png'),
    completed: false,
  },
];

const exerciseSlice = createSlice({
  name: 'exercises',
  initialState,
  reducers: {
    addExercise: (state, action: PayloadAction<Exercise>) => {
      state.push({ ...action.payload, completed: false });
    },
    toggleCompleted: (state, action: PayloadAction<string>) => {
      const exercise = state.find((e) => e.id === action.payload);
      if (exercise) {
        exercise.completed = !exercise.completed;
      }
    },
    deleteExercise: (state, action: PayloadAction<string>) => {
      return state.filter((e) => e.id !== action.payload);
    },
  },
});

export const { addExercise, toggleCompleted, deleteExercise } = exerciseSlice.actions;
export default exerciseSlice.reducer;

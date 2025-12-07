import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from './src/store';
import { toggleCompleted } from './src/store/slices/exerciseSlice';

export default function ExerciseDetailScreen() {
  const { exerciseId } = useLocalSearchParams<{ exerciseId: string }>();
  const exercise = useSelector((s: RootState) => s.exercises.find(e => e.id === exerciseId));
  const dispatch = useDispatch<AppDispatch>();

  if (!exercise) return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Exercise not found</Text>
    </View>
  );

  const toggle = () => {
    dispatch(toggleCompleted(exercise.id));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={exercise.image || require('../assets/exercises/pushup.png')} style={styles.image} />
      <View style={styles.card}>
        <Text style={styles.title}>{exercise.title}</Text>
        <Text style={styles.desc}>{exercise.description}</Text>
        <TouchableOpacity style={[styles.toggleBtn, exercise.completed && styles.toggleDone]} onPress={toggle}>
          <Text style={styles.toggleText}>{exercise.completed ? 'Marked Completed' : 'Mark as Completed'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 24 },
  image: { width: '100%', height: 240, backgroundColor: '#eee' },
  card: { backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  desc: { fontSize: 15, color: '#444', lineHeight: 20 },
  toggleBtn: { marginTop: 16, padding: 12, backgroundColor: '#2b8cff', borderRadius: 8, alignItems: 'center' },
  toggleText: { color: '#fff', fontWeight: '600' },
  toggleDone: { backgroundColor: '#4caf50' },
});
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { AppDispatch } from './src/store';
import { addExercise } from './src/store/slices/exerciseSlice';
import { Exercise } from './src/types';

export default function AddExerciseScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useDispatch<AppDispatch>();

  const onSave = () => {
    if (!title.trim()) return Alert.alert('Validation', 'Please enter a title');
    const newItem: Exercise = { 
      id: uuidv4(), 
      title: title.trim(), 
      description: description.trim() || 'No description',
    };
    dispatch(addExercise(newItem));
    router.back();
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.form}>
        <Text style={styles.label}>Title</Text>
        <TextInput value={title} onChangeText={setTitle} style={styles.input} placeholder="e.g. Jumping Jacks" />

        <Text style={styles.label}>Description</Text>
        <TextInput value={description} onChangeText={setDescription} style={[styles.input, { height: 100 }]} placeholder="Short description" multiline />

        <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
          <Text style={styles.saveText}>Save Exercise</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  form: { margin: 16, backgroundColor: '#fff', padding: 12, borderRadius: 12 },
  label: { fontWeight: '600', marginTop: 8 },
  input: { backgroundColor: '#f2f4f8', borderRadius: 8, padding: 10, marginTop: 6 },
  saveBtn: { marginTop: 16, backgroundColor: '#2b8cff', padding: 12, borderRadius: 8, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: '600' },
});
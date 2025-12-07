import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootStackParamList } from './App';
import ExerciseCard from './src/components/ExerciseCard';
import { AppDispatch, RootState } from './src/store';
import { toggleCompleted } from './src/store/slices/exerciseSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const items = useSelector((s: RootState) => s.exercises);
  const dispatch = useDispatch<AppDispatch>();
  const [refreshing, setRefreshing] = useState(false);
  const [quote, setQuote] = useState<string | null>(null);

  const openDetail = (exerciseId: string) => {
    navigation.navigate('Detail', { exerciseId });
  };

  const goAdd = () => navigation.navigate('Add');

  const fetchQuote = async () => {
    try {
      const res = await fetch('https://api.quotable.io/random');
      if (!res.ok) throw new Error('quote fetch failed');
      const data = await res.json();
      setQuote(`${data.content} — ${data.author}`);
    } catch (e) {
      console.warn(e);
      setQuote('Keep going — small steps every day.');
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // no-persist store — refreshing just simulates network
    setTimeout(() => setRefreshing(false), 500);
  }, []);

  const onToggle = (id: string) => dispatch(toggleCompleted(id));

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity onPress={() => openDetail(item.id)}>
      <ExerciseCard item={item} onPress={() => openDetail(item.id)} />
      <View style={styles.rowButtons}>
        <TouchableOpacity style={styles.smallBtn} onPress={() => onToggle(item.id)}>
          <Ionicons name={item.completed ? 'checkbox' : 'square-outline'} size={20} />
          <Text style={styles.smallBtnText}>{item.completed ? 'Completed' : 'Mark'}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Today's Exercises</Text>
        <TouchableOpacity onPress={goAdd} style={styles.addBtn}>
          <Ionicons name="add" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {quote ? (
        <View style={styles.quoteCard}>
          <Text style={styles.quoteText}>{quote}</Text>
        </View>
      ) : null}

      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<Text style={styles.empty}>No exercises yet — add one!</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  header: { fontSize: 20, fontWeight: '700', marginLeft: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  addBtn: { backgroundColor: '#2b8cff', padding: 10, borderRadius: 8, marginRight: 8 },
  quoteCard: { backgroundColor: '#fff', marginHorizontal: 16, padding: 12, borderRadius: 10, marginBottom: 8, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  quoteText: { fontStyle: 'italic', color: '#333' },
  empty: { textAlign: 'center', marginTop: 40, color: '#666' },
  rowButtons: { flexDirection: 'row', justifyContent: 'flex-end', marginRight: 24, marginTop: -12 },
  smallBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#fff', borderRadius: 20 },
  smallBtnText: { marginLeft: 6 },
});

export default HomeScreen;
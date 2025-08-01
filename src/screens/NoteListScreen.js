import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { fetchNotes } from '../lib/db';
import { useNavigation } from '@react-navigation/native';
import { v4 as uuidv4 } from 'uuid';

export default function NoteListScreen() {
  const [notes, setNotes] = useState([]);
  const navigation = useNavigation();
  const domain = 'software_developer'; // could come from store later

  useEffect(() => {
    loadNotes();
    const unsubscribe = navigation.addListener('focus', loadNotes);
    return unsubscribe;
  }, [navigation]);

  function loadNotes() {
    fetchNotes(domain, (rows) => {
      setNotes(rows);
    }, (err) => {
      console.warn('Failed to fetch notes', err);
    });
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('EditNote', { note: item })}
    >
      <Text style={styles.title}>{item.title || 'Untitled'}</Text>
      <Text numberOfLines={2} style={styles.preview}>{item.content}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Notes</Text>
        <Button title="New" onPress={() => navigation.navigate('EditNote', { note: { id: uuidv4(), domain } })} />
      </View>
      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={{ marginTop: 20 }}>No notes yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 24, fontWeight: '600' },
  card: { backgroundColor: 'white', padding: 12, borderRadius: 8, marginVertical: 6 },
  title: { fontWeight: '600', marginBottom: 4 },
  preview: { color: '#444' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
});

import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, Button, Alert } from 'react-native';
import { saveNote } from '../lib/db';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function NoteEditorScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const incoming = route.params?.note || {};
  const [title, setTitle] = useState(incoming.title || '');
  const [content, setContent] = useState(incoming.content || '');
  const domain = incoming.domain || 'software_developer';
  const id = incoming.id;

  const onSave = () => {
    if (!content.trim() && !title.trim()) {
      Alert.alert('Empty', 'Cannot save an empty note.');
      return;
    }
    saveNote(
      { id, title, content, domain },
      () => {
        navigation.goBack();
      },
      (err) => {
        Alert.alert('Error', 'Failed to save note.');
        console.warn(err);
      }
    );
  };

  useEffect(() => {
    navigation.setOptions({ title: incoming.title ? 'Edit Note' : 'New Note' });
  }, [incoming, navigation]);

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.titleInput}
      />
      <TextInput
        placeholder="Write your note here..."
        value={content}
        onChangeText={setContent}
        style={styles.contentInput}
        multiline
      />
      <Button title="Save" onPress={onSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titleInput: {
    fontSize: 20,
    fontWeight: '600',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginBottom: 12,
    padding: 8,
  },
  contentInput: {
    flex: 1,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
});

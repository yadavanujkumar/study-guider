import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { handleUserQuery } from '../utils/qaHandler';
import AnswerCard from '../components/AnswerCard';
import { useAppStore } from '../stores/useAppStore';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [input, setInput] = useState('');
  const [answer, setAnswer] = useState(null);
  const [source, setSource] = useState(null);
  const addQuery = useAppStore(state => state.addQuery);

  const onSubmit = async () => {
    if (!input.trim()) return;
    addQuery(input.trim());
    const res = await handleUserQuery(input.trim());
    setAnswer(res.answer);
    setSource(res.source);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Study Guider</Text>
      <View style={{ flexDirection: 'row', marginBottom: 12, justifyContent: 'space-between' }}>
        <Button title="View Notes" onPress={() => navigation.navigate('Notes')} />
      </View>
      <TextInput
        placeholder="Ask anything about software development..."
        value={input}
        onChangeText={setInput}
        style={styles.input}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
      />
      <TouchableOpacity onPress={onSubmit} style={styles.button}>
        <Text style={styles.buttonText}>Ask</Text>
      </TouchableOpacity>
      {answer && <AnswerCard answer={answer} source={source} query={input} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 8 },
  button: { backgroundColor: '#2563eb', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 16 },
  buttonText: { color: 'white', fontWeight: '600' },
});

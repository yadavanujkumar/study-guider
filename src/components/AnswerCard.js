import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AnswerCard({ answer, source, query }) {
  return (
    <View style={styles.card}>
      <Text style={styles.query}>Q: {query}</Text>
      <Text style={styles.answer}>{answer}</Text>
      <Text style={styles.source}>Source: {source}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 12, borderRadius: 10, marginTop: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 3 },
  query: { fontWeight: '600', marginBottom: 4 },
  answer: { marginBottom: 6 },
  source: { fontSize: 12, color: '#555' },
});

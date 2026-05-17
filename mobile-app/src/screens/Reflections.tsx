import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native'

export default function Reflections() {
  const [entry, setEntry] = useState('')

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Daily Reflection</Text>
        <Text style={styles.subtitle}>Day 12</Text>
      </View>

      <View style={styles.prompt}>
        <Text style={styles.promptTitle}>Today's Prompt</Text>
        <Text style={styles.promptText}>
          Reflect on a moment of gratitude you experienced today. How did it make you feel?
        </Text>
      </View>

      <View style={styles.verse}>
        <Text style={styles.verseText}>
          "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ"
        </Text>
        <Text style={styles.verseTranslation}>
          "And when My servants ask you concerning Me, indeed I am near"
        </Text>
        <Text style={styles.verseReference}>- Surah Al-Baqarah 2:186</Text>
      </View>

      <View style={styles.journal}>
        <Text style={styles.journalTitle}>Your Reflection</Text>
        <TextInput
          style={styles.textarea}
          placeholder="Write your thoughts here..."
          multiline
          numberOfLines={8}
          value={entry}
          onChangeText={setEntry}
          textAlignVertical="top"
        />
        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save Reflection</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.history}>
        <Text style={styles.historyTitle}>Previous Reflections</Text>
        
        <View style={styles.historyItem}>
          <Text style={styles.historyDate}>Day 11</Text>
          <Text style={styles.historyPreview}>Grateful for family iftar together...</Text>
        </View>

        <View style={styles.historyItem}>
          <Text style={styles.historyDate}>Day 10</Text>
          <Text style={styles.historyPreview}>Felt peace during Taraweeh prayers...</Text>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 20,
    backgroundColor: '#10B981',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 5,
  },
  prompt: {
    margin: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  promptTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },
  promptText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 22,
  },
  verse: {
    margin: 20,
    padding: 20,
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  verseText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 10,
  },
  verseTranslation: {
    fontSize: 14,
    color: '#78350F',
    marginBottom: 5,
    fontStyle: 'italic',
  },
  verseReference: {
    fontSize: 12,
    color: '#92400E',
  },
  journal: {
    margin: 20,
  },
  journalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  textarea: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    fontSize: 14,
    height: 150,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  saveButton: {
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  history: {
    margin: 20,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  historyItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  historyDate: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 5,
  },
  historyPreview: {
    fontSize: 14,
    color: '#1F2937',
  },
})

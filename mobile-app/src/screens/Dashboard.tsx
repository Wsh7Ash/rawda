import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import { Smartphone, BookOpen, Users, Settings } from 'lucide-react-native'

export default function Dashboard({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Ramadan Kareem 🌙</Text>
        <Text style={styles.subtitle}>Day 12 of 30</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>2h 15m</Text>
          <Text style={styles.statLabel}>Screen Time Today</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('ScreenTime')}
        >
          <Smartphone size={24} color="#8B5CF6" />
          <Text style={styles.cardTitle}>Screen Time</Text>
          <Text style={styles.cardSubtitle}>Track your usage</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('Reflections')}
        >
          <BookOpen size={24} color="#10B981" />
          <Text style={styles.cardTitle}>Reflections</Text>
          <Text style={styles.cardSubtitle}>Daily journal</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('Challenges')}
        >
          <Users size={24} color="#F59E0B" />
          <Text style={styles.cardTitle}>Challenges</Text>
          <Text style={styles.cardSubtitle}>Community goals</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('Settings')}
        >
          <Settings size={24} color="#6B7280" />
          <Text style={styles.cardTitle}>Settings</Text>
          <Text style={styles.cardSubtitle}>Preferences</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tip}>
        <Text style={styles.tipTitle}>💡 Today's Tip</Text>
        <Text style={styles.tipText}>Try reading Quran for 15 minutes instead of scrolling social media after Iftar.</Text>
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
    backgroundColor: '#8B5CF6',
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
  stats: {
    flexDirection: 'row',
    padding: 20,
    gap: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 5,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 15,
    flex: 1,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  tip: {
    margin: 20,
    padding: 15,
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 5,
  },
  tipText: {
    fontSize: 13,
    color: '#78350F',
  },
})

import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Trophy, Users, Award } from 'lucide-react-native'

export default function Challenges() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Challenges</Text>
        <Text style={styles.subtitle}>Join the community</Text>
      </View>

      <View style={styles.activeChallenge}>
        <View style={styles.challengeHeader}>
          <Trophy size={24} color="#F59E0B" />
          <Text style={styles.challengeTitle}>Ramadan Digital Detox</Text>
        </View>
        <Text style={styles.challengeDescription}>
          Limit screen time to 2 hours daily during Ramadan
        </Text>
        <View style={styles.progress}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '40%' }]} />
          </View>
          <Text style={styles.progressText}>12/30 days</Text>
        </View>
        <View style={styles.participants}>
          <Users size={16} color="#6B7280" />
          <Text style={styles.participantsText}>1,234 participants</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Challenges</Text>

        <TouchableOpacity style={styles.challengeCard}>
          <Award size={24} color="#8B5CF6" />
          <View style={styles.challengeInfo}>
            <Text style={styles.challengeCardTitle}>No Social Media</Text>
            <Text style={styles.challengeCardSubtitle}>7 days without social media</Text>
          </View>
          <Text style={styles.joinButton}>Join</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.challengeCard}>
          <Award size={24} color="#10B981" />
          <View style={styles.challengeInfo}>
            <Text style={styles.challengeCardTitle}>Quran Reading</Text>
            <Text style={styles.challengeCardSubtitle}>Read 1 page daily</Text>
          </View>
          <Text style={styles.joinButton}>Join</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.challengeCard}>
          <Award size={24} color="#3B82F6" />
          <View style={styles.challengeInfo}>
            <Text style={styles.challengeCardTitle}>Family Time</Text>
            <Text style={styles.challengeCardSubtitle}>1 hour offline family time</Text>
          </View>
          <Text style={styles.joinButton}>Join</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.achievements}>
        <Text style={styles.achievementsTitle}>Your Achievements</Text>
        
        <View style={styles.achievementBadge}>
          <Text style={styles.achievementEmoji}>🏆</Text>
          <Text style={styles.achievementTitle}>First Week</Text>
          <Text style={styles.achievementSubtitle}>Completed 7 days</Text>
        </View>

        <View style={styles.achievementBadge}>
          <Text style={styles.achievementEmoji}>⭐</Text>
          <Text style={styles.achievementTitle}>Streak Master</Text>
          <Text style={styles.achievementSubtitle}>5 day streak</Text>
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
    backgroundColor: '#F59E0B',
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
  activeChallenge: {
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
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 10,
  },
  challengeDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 15,
  },
  progress: {
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 5,
  },
  progressFill: {
    height: 8,
    backgroundColor: '#F59E0B',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#6B7280',
  },
  participants: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  participantsText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 5,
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
  challengeCard: {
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
  challengeInfo: {
    flex: 1,
    marginLeft: 15,
  },
  challengeCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  challengeCardSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  joinButton: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B5CF6',
  },
  achievements: {
    padding: 20,
  },
  achievementsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  achievementBadge: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  achievementEmoji: {
    fontSize: 32,
    marginBottom: 5,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  achievementSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
})

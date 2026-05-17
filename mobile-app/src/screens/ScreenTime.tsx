import React from 'react'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import { BarChart } from 'react-native-chart-kit'

export default function ScreenTime() {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [120, 150, 90, 180, 60, 45, 75]
    }]
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Screen Time</Text>
        <Text style={styles.subtitle}>This Week</Text>
      </View>

      <View style={styles.chartContainer}>
        <BarChart
          data={data}
          width={350}
          height={220}
          chartConfig={{
            backgroundColor: '#8B5CF6',
            backgroundGradientFrom: '#8B5CF6',
            backgroundGradientTo: '#6D28D9',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            style: {
              borderRadius: 16
            }
          }}
          style={styles.chart}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Breakdown</Text>
        
        <View style={styles.breakdownItem}>
          <View style={[styles.bar, { width: '50%', backgroundColor: '#EF4444' }]} />
          <Text style={styles.label}>Social Media</Text>
          <Text style={styles.value}>1h 15m</Text>
        </View>

        <View style={styles.breakdownItem}>
          <View style={[styles.bar, { width: '30%', backgroundColor: '#3B82F6' }]} />
          <Text style={styles.label}>Entertainment</Text>
          <Text style={styles.value}>45m</Text>
        </View>

        <View style={styles.breakdownItem}>
          <View style={[styles.bar, { width: '20%', backgroundColor: '#10B981' }]} />
          <Text style={styles.label}>Productivity</Text>
          <Text style={styles.value}>30m</Text>
        </View>
      </View>

      <View style={styles.goal}>
        <Text style={styles.goalTitle}>Daily Goal: 3 hours</Text>
        <Text style={styles.goalSubtitle}>45 minutes remaining</Text>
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
  chartContainer: {
    padding: 20,
    alignItems: 'center',
  },
  chart: {
    borderRadius: 16,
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
  breakdownItem: {
    marginBottom: 15,
  },
  bar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    position: 'absolute',
    right: 0,
  },
  goal: {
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
  goalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  goalSubtitle: {
    fontSize: 14,
    color: '#10B981',
    marginTop: 5,
  },
})

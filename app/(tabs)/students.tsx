import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAttendant } from '@/contexts/AttendantContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function StudentsScreen() {
  const { students, selectedRoute } = useAttendant();

  const busInfo = {
    totalStudents: students.length,
    checkedInStudents: students.filter(s => s.checkedIn).length
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Student Directory</Text>
          <Badge style={styles.totalBadge}>
            <Text style={styles.totalBadgeText}>{busInfo.totalStudents} Students</Text>
          </Badge>
        </View>

        {/* Student List */}
        <Card>
          <Text style={styles.cardTitle}>Students for {selectedRoute} Route</Text>
          
          <View style={styles.studentsContainer}>
            {students.map((student) => (
              <View key={student.id} style={styles.studentCard}>
                <View style={styles.studentInfo}>
                  <Text style={styles.studentPhoto}>{student.photo}</Text>
                  <View style={styles.studentDetails}>
                    <View style={styles.studentHeader}>
                      <Text style={styles.studentName}>{student.name}</Text>
                      <Badge 
                        variant={student.checkedIn ? "default" : "secondary"}
                        style={student.checkedIn ? styles.onBoardBadge : styles.notCheckedBadge}
                      >
                        <Text style={student.checkedIn ? styles.onBoardText : styles.notCheckedText}>
                          {student.checkedIn ? 'On Board' : 'Not Checked In'}
                        </Text>
                      </Badge>
                    </View>
                    <View style={styles.studentDetailsList}>
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Grade:</Text>
                        <Text style={styles.detailValue}>{student.grade}</Text>
                      </View>
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Morning Stop:</Text>
                        <Text style={styles.detailValue}>{student.morningStop}</Text>
                      </View>
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Evening Stop:</Text>
                        <Text style={styles.detailValue}>{student.eveningStop}</Text>
                      </View>
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Current Stop:</Text>
                        <Text style={styles.detailValue}>
                          {selectedRoute === 'morning' ? student.morningStop : student.eveningStop}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* Route Summary */}
        <Card>
          <Text style={styles.cardTitle}>Route Summary</Text>
          <View style={styles.summaryContainer}>
            <View style={[styles.summaryCard, styles.totalSummaryCard]}>
              <Text style={styles.summaryNumber}>{busInfo.totalStudents}</Text>
              <Text style={styles.summaryLabel}>Total Students</Text>
            </View>
            <View style={[styles.summaryCard, styles.onBoardSummaryCard]}>
              <Text style={styles.summaryNumberGreen}>{busInfo.checkedInStudents}</Text>
              <Text style={styles.summaryLabel}>Currently On Board</Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  totalBadge: {
    backgroundColor: '#DBEAFE',
  },
  totalBadgeText: {
    color: '#1D4ED8',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  studentsContainer: {
    gap: 16,
  },
  studentCard: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 8,
  },
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  studentPhoto: {
    fontSize: 24,
  },
  studentDetails: {
    flex: 1,
  },
  studentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  onBoardBadge: {
    backgroundColor: '#D1FAE5',
  },
  onBoardText: {
    color: '#065F46',
  },
  notCheckedBadge: {
    backgroundColor: '#F3F4F6',
  },
  notCheckedText: {
    color: '#374151',
  },
  studentDetailsList: {
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    minWidth: 100,
  },
  detailValue: {
    fontSize: 14,
    color: '#111827',
  },
  summaryContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  summaryCard: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
  },
  totalSummaryCard: {
    backgroundColor: '#EFF6FF',
  },
  onBoardSummaryCard: {
    backgroundColor: '#ECFDF5',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 4,
  },
  summaryNumberGreen: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
});
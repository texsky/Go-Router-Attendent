import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User } from 'lucide-react-native';
import { useAttendant } from '@/contexts/AttendantContext';
import { Card } from '@/components/ui/Card';
import { CustomSwitch } from '@/components/ui/CustomSwitch';
import { SimpleLineIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Actions } from '@/utils/redux-store';

export default function SettingsScreen() {
  const { students } = useAttendant();

  const dispatch = useDispatch();

  const handleLogOut = async () =>{
    await AsyncStorage.removeItem('access_token');
    await AsyncStorage.removeItem('user_id')
    dispatch(Actions.setAuth(false));
    router.push('/login');
  }


  const busInfo = {
    number: 'B-42',
    completedStops: 3,
    totalStudents: students.length,
    checkedInStudents: students.filter(s => s.checkedIn).length
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

        {/* Today's Statistics */}
        <Card style={styles.lastCard}>
          <Text style={styles.cardTitle}>Today's Statistics</Text>
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, styles.greenStat]}>
              <Text style={styles.statNumber}>{busInfo.checkedInStudents}</Text>
              <Text style={styles.statLabel}>Students Checked In</Text>
            </View>
            <View style={[styles.statCard, styles.blueStat]}>
              <Text style={styles.statNumberBlue}>{busInfo.completedStops}</Text>
              <Text style={styles.statLabel}>Stops Completed</Text>
            </View>
            <View style={[styles.statCard, styles.yellowStat]}>
              <Text style={styles.statNumberYellow}>{busInfo.totalStudents}</Text>
              <Text style={styles.statLabel}>Total Students</Text>
            </View>
            <View style={[styles.statCard, styles.purpleStat]}>
              <Text style={styles.statNumberPurple}>2</Text>
              <Text style={styles.statLabel}>Trips Today</Text>
            </View>
          </View>
        </Card>
        {/* Attendant Profile */}
        <Card>
          <Text style={styles.cardTitle}>Attendant Profile</Text>
          <View style={styles.profileContainer}>
            <View style={styles.avatar}>
              <User size={32} color="#ffffff" />
            </View>
            <View style={styles.profileFields}>
              <TextInput
                style={styles.input}
                value="Sarah Martinez"
                placeholder="Full Name"
              />
              <TextInput
                style={styles.input}
                value="Bus Attendant"
                placeholder="Job Title"
              />
            </View>
          </View>

          <View style={styles.fieldsContainer}>
            <View style={styles.fieldRow}>
              <View style={styles.fieldHalf}>
                <Text style={styles.fieldLabel}>Employee ID</Text>
                <TextInput
                  style={styles.input}
                  value="BA-1245"
                  placeholder="Employee ID"
                />
              </View>
              <View style={styles.fieldHalf}>
                <Text style={styles.fieldLabel}>Bus Number</Text>
                <TextInput
                  style={styles.input}
                  value={busInfo.number}
                  placeholder="Bus Number"
                />
              </View>
            </View>
            <View>
              <Text style={styles.fieldLabel}>Contact Number</Text>
              <TextInput
                style={styles.input}
                value="+1 (555) 123-4567"
                placeholder="Contact Number"
              />
            </View>
          </View>
        </Card>

        {/* Route Management */}
        <Card>
          <Text style={styles.cardTitle}>Route Management</Text>
          <View style={styles.fieldsContainer}>
            <View>
              <Text style={styles.fieldLabel}>Primary Route</Text>
              <TextInput
                style={styles.input}
                value="Route A"
                placeholder="Primary Route"
              />
            </View>
            <View>
              <Text style={styles.fieldLabel}>Backup Route</Text>
              <TextInput
                style={styles.input}
                value="Route B"
                placeholder="Backup Route"
              />
            </View>
            <View style={styles.fieldRow}>
              <View style={styles.fieldHalf}>
                <Text style={styles.fieldLabel}>Morning Start Time</Text>
                <TextInput
                  style={styles.input}
                  value="7:00 AM"
                  placeholder="Morning Start"
                />
              </View>
              <View style={styles.fieldHalf}>
                <Text style={styles.fieldLabel}>Evening Start Time</Text>
                <TextInput
                  style={styles.input}
                  value="3:00 PM"
                  placeholder="Evening Start"
                />
              </View>
            </View>
          </View>
        </Card>

        {/* Notification Templates */}
        <Card>
          <Text style={styles.cardTitle}>Quick Alert Templates</Text>
          <View style={styles.fieldsContainer}>
            <View>
              <Text style={styles.fieldLabel}>Delay Message</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value="Bus is running approximately 10 minutes late due to traffic. We will update you shortly."
                multiline={true}
                numberOfLines={3}
                placeholder="Delay Message Template"
              />
            </View>
            <View>
              <Text style={styles.fieldLabel}>Arrival Message</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value="Bus has safely arrived at school. All students have been dropped off."
                multiline={true}
                numberOfLines={3}
                placeholder="Arrival Message Template"
              />
            </View>
            <View>
              <Text style={styles.fieldLabel}>Emergency Message</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value="Please contact the school immediately. There is an urgent situation requiring your attention."
                multiline={true}
                numberOfLines={3}
                placeholder="Emergency Message Template"
              />
            </View>
          </View>
        </Card>

        {/* App Preferences */}
        <Card>
          <Text style={styles.cardTitle}>App Preferences</Text>
          <View style={styles.preferencesContainer}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Auto-notify parents on pickup</Text>
                <Text style={styles.preferenceDesc}>Send automatic notifications when students board</Text>
              </View>
              <CustomSwitch value={true} onValueChange={() => { }} />
            </View>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Sound alerts for QR scans</Text>
                <Text style={styles.preferenceDesc}>Play sound when QR code is successfully scanned</Text>
              </View>
              <CustomSwitch value={true} onValueChange={() => { }} />
            </View>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>GPS tracking active</Text>
                <Text style={styles.preferenceDesc}>Share real-time location with parents</Text>
              </View>
              <CustomSwitch value={true} onValueChange={() => { }} />
            </View>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Offline mode</Text>
                <Text style={styles.preferenceDesc}>Continue working when internet is unavailable</Text>
              </View>
              <CustomSwitch value={false} onValueChange={() => { }} />
            </View>
          </View>
        </Card>
        <TouchableOpacity onPress={handleLogOut}>
          <Card>
            <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text>Logout</Text>
              <SimpleLineIcons name="logout" size={20} color="red" />
            </View>
          </Card>
        </TouchableOpacity>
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
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileFields: {
    flex: 1,
    gap: 8,
  },
  fieldsContainer: {
    gap: 16,
  },
  fieldRow: {
    flexDirection: 'row',
    gap: 12,
  },
  fieldHalf: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#ffffff',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  preferencesContainer: {
    gap: 16,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  preferenceText: {
    flex: 1,
    marginRight: 16,
  },
  preferenceTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  preferenceDesc: {
    fontSize: 12,
    color: '#6B7280',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statCard: {
    width: '47%',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
  },
  greenStat: {
    backgroundColor: '#ECFDF5',
  },
  blueStat: {
    backgroundColor: '#EFF6FF',
  },
  yellowStat: {
    backgroundColor: '#FFFBEB',
  },
  purpleStat: {
    backgroundColor: '#F5F3FF',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 4,
  },
  statNumberBlue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 4,
  },
  statNumberYellow: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D97706',
    marginBottom: 4,
  },
  statNumberPurple: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7C3AED',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  lastCard: {
    marginBottom: 20,
  },
});
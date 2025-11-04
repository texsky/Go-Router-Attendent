import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Clock, CircleCheck as CheckCircle, TriangleAlert as AlertTriangle, MessageSquare, Bell, Calendar } from 'lucide-react-native';
import { useAttendant } from '@/contexts/AttendantContext';
import { Card } from '@/components/ui/Card';

export default function NotificationsScreen() {
  const { notifications, sendAlert } = useAttendant();

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={16} color="#059669" />;
      case 'warning':
        return <AlertTriangle size={16} color="#D97706" />;
      case 'request':
        return <MessageSquare size={16} color="#2563EB" />;
      case 'info':
        return <Calendar size={16} color="#7C3AED" />;
      default:
        return <Bell size={16} color="#6B7280" />;
    }
  };

  const getNotificationBgColor = (type: string) => {
    switch (type) {
      case 'success':
        return '#ECFDF5';
      case 'warning':
        return '#FFFBEB';
      case 'request':
        return '#EFF6FF';
      case 'info':
        return '#F5F3FF';
      default:
        return '#F9FAFB';
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Alert Templates */}
        <Card>
          <Text style={styles.cardTitle}>Send Quick Alert</Text>
          <View style={styles.alertGrid}>
            <TouchableOpacity 
              style={styles.alertButton}
              onPress={() => sendAlert('delay')}
            >
              <Clock size={20} color="#6B7280" />
              <Text style={styles.alertButtonText}>Bus Delayed</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.alertButton}
              onPress={() => sendAlert('arrived')}
            >
              <CheckCircle size={20} color="#6B7280" />
              <Text style={styles.alertButtonText}>Arrived at School</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.alertButton}
              onPress={() => sendAlert('emergency')}
            >
              <AlertTriangle size={20} color="#6B7280" />
              <Text style={styles.alertButtonText}>Emergency</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.alertButton}
              onPress={() => sendAlert('breakdown')}
            >
              <MessageSquare size={20} color="#6B7280" />
              <Text style={styles.alertButtonText}>Breakdown</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Message History */}
        <View style={styles.messageHistory}>
          <Text style={styles.sectionTitle}>Recent Messages</Text>
          {notifications.map((notification) => (
            <Card key={notification.id} style={styles.notificationCard}>
              <View style={styles.notificationContent}>
                <View style={[
                  styles.notificationIcon,
                  { backgroundColor: getNotificationBgColor(notification.type) }
                ]}>
                  {getNotificationIcon(notification.type)}
                </View>
                <View style={styles.notificationText}>
                  <Text style={styles.notificationMessage}>{notification.message}</Text>
                  <Text style={styles.notificationTime}>{notification.time}</Text>
                </View>
              </View>
            </Card>
          ))}
        </View>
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
  alertGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  alertButton: {
    width: '48%',
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    gap: 4,
  },
  alertButtonText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  messageHistory: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  notificationCard: {
    marginBottom: 12,
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  notificationIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationText: {
    flex: 1,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#111827',
    lineHeight: 20,
  },
  notificationTime: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
});
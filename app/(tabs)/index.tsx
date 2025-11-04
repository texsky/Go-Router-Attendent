import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { Play, Square, CircleCheck as CheckCircle, Clock, Camera, QrCode, Search, X } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAttendant } from '@/contexts/AttendantContext';
import { CustomSwitch } from '@/components/ui/CustomSwitch';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { useLocalSearchParams } from 'expo-router';
import tw from 'twrnc';
import api from '../../api/base';

const { width, height } = Dimensions.get('window');

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  grade: string;
  student_id: string;
  qr_code: string;
  route_id: number;
  parent_id: number;
  school_id: number;
  date_of_birth: string;
  emergency_contact: string;
  is_active: boolean;
  created_at: string;
  checkedIn?: boolean;
}

const RouteScreen = () => {
  const {
    tripActive,
    selectedRoute,
    scanMode,
    students,
    setSelectedRoute,
    setScanMode,
    handleStartTrip,
    handleEndTrip,
    toggleStudentStatus,
    handleQRScan,
    sendAlert
  } = useAttendant();

  const [apiStudents, setApiStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter students based on search query
  const filteredStudents = apiStudents.filter(student => {
    const fullName = `${student.first_name} ${student.last_name}`.toLowerCase();
    const query = searchQuery.toLowerCase();
    return fullName.includes(query) || student.student_id.toLowerCase().includes(query);
  });

  const busInfo = {
    number: 'B-42',
    route: `Route A - ${selectedRoute === 'morning' ? 'Morning' : 'Evening'}`,
    totalStops: selectedRoute === 'morning' ? 8 : 7,
    completedStops: 3,
    totalStudents: apiStudents.length,
    checkedInStudents: apiStudents.filter(s => s.checkedIn).length
  };

  const { school_id } = useLocalSearchParams();

  const morningStops = ['Home Base', 'Oak Street', 'Pine Avenue', 'Maple Drive', 'Cedar Lane', 'Elm Street', 'Birch Avenue', 'School'];
  const eveningStops = ['School', 'Elm Street', 'Cedar Lane', 'Maple Drive', 'Pine Avenue', 'Oak Street', 'Home Base'];

  // ref
  const bottomSheetRef = useRef<BottomSheet>(null);

  // callbacks
  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/students/`, {
        params: { school_id },
      });
      
      // Transform API data to include checkedIn status
      const studentsWithStatus = response.data.map((student: Student) => ({
        ...student,
        checkedIn: false
      }));
      
      setApiStudents(studentsWithStatus);
    } catch (error: any) {
      if (error.response) {
        console.error('Server error:', error.response.data);
        console.error('Status:', error.response.status);
        Alert.alert('Error', `Failed to fetch students: ${error.response.status}`);
      } else {
        console.error('Network error:', error.message);
        Alert.alert('Error', 'Network error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleApiStudentStatus = (studentId: number) => {
    setApiStudents(prev =>
      prev.map(student =>
        student.id === studentId
          ? { ...student, checkedIn: !student.checkedIn }
          : student
      )
    );
  };

  const handleApiQRScan = (studentId: number) => {
    setApiStudents(prev =>
      prev.map(student =>
        student.id === studentId
          ? { ...student, checkedIn: true }
          : student
      )
    );
    Alert.alert('Success', 'Student checked in via QR scan');
  };

  useEffect(() => {
    if (school_id) {
      fetchStudents();
    } else {
      setLoading(false);
    }
  }, [school_id]);

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      <MapView
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: 37.78825,
          longitude: -122.4324,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        style={tw`absolute inset-0`}
      />
      <GestureHandlerRootView style={tw`flex-1`}>
        <BottomSheet
          ref={bottomSheetRef}
          onChange={handleSheetChanges}
          snapPoints={['40%', '90%']}
          index={0}
          enablePanDownToClose={false}
          enableOverDrag={false}
          handleIndicatorStyle={tw`bg-gray-300`}
          backgroundStyle={tw`bg-white rounded-t-4`}
        >
          <BottomSheetScrollView
            contentContainerStyle={tw`px-4 pb-20`}
            showsVerticalScrollIndicator={true}
          >
            {/* Route Selection */}
            <View style={tw`mb-4 mt-2`}>
              <Text style={tw`text-base font-semibold text-gray-900 mb-4`}>Select Route</Text>
              <View style={tw`flex-row bg-gray-100 rounded-lg p-1 mb-4`}>
                <TouchableOpacity
                  style={tw`flex-1 py-3 items-center rounded-md ${selectedRoute === 'morning' ? 'bg-white shadow-sm' : ''}`}
                  onPress={() => setSelectedRoute('morning')}
                >
                  <Text style={tw`text-sm font-medium ${selectedRoute === 'morning' ? 'text-gray-900' : 'text-gray-500'}`}>
                    Morning Route
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={tw`flex-1 py-3 items-center rounded-md ${selectedRoute === 'evening' ? 'bg-white shadow-sm' : ''}`}
                  onPress={() => setSelectedRoute('evening')}
                >
                  <Text style={tw`text-sm font-medium ${selectedRoute === 'evening' ? 'text-gray-900' : 'text-gray-500'}`}>
                    Evening Route
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Trip Control */}
            <LinearGradient
              colors={tripActive ? ['#10B981', '#059669'] : ['#3B82F6', '#2563EB']}
              style={tw`rounded-lg p-4 mb-4`}
            >
              <View style={tw`flex-row justify-between items-start mb-4`}>
                <View>
                  <Text style={tw`text-lg font-semibold text-white`}>Bus {busInfo.number}</Text>
                  <Text style={tw`text-sm text-white opacity-90`}>{busInfo.route}</Text>
                </View>
                <View style={tw`w-12 h-12 bg-white bg-opacity-20 rounded-full items-center justify-center`}>
                  {tripActive ? <Play size={24} color="#fff" /> : <Square size={24} color="#fff" />}
                </View>
              </View>

              <View style={tw`flex-row justify-between items-center mb-4`}>
                <View style={tw`flex-row items-center`}>
                  <View style={tw`w-3 h-3 rounded-full mr-2 ${tripActive ? 'bg-green-200' : 'bg-gray-400'}`} />
                  <Text style={tw`text-sm text-white`}>
                    {tripActive ? 'Trip Active' : 'Trip Inactive'}
                  </Text>
                </View>
                <Text style={tw`text-xs text-white opacity-90`}>
                  Stop {busInfo.completedStops}/{busInfo.totalStops}
                </Text>
              </View>

              <TouchableOpacity
                style={tw`bg-white rounded-lg py-4`}
                onPress={tripActive ? handleEndTrip : handleStartTrip}
              >
                <View style={tw`flex-row items-center justify-center`}>
                  {tripActive ? <Square size={16} color="#DC2626" /> : <Play size={16} color="#10B981" />}
                  <Text style={tw`text-base font-semibold ml-2 ${tripActive ? 'text-red-600' : 'text-green-600'}`}>
                    {tripActive ? 'End Trip' : `Start ${selectedRoute} Trip`}
                  </Text>
                </View>
              </TouchableOpacity>
            </LinearGradient>

            {/* Route Progress */}
            <View style={tw`bg-white rounded-lg p-4 mb-4 border border-gray-100`}>
              <Text style={tw`text-base font-semibold text-gray-900 mb-4`}>Route Progress</Text>
              <View style={tw`gap-3`}>
                {(selectedRoute === 'morning' ? morningStops : eveningStops).map((stop, index) => (
                  <View key={index} style={tw`flex-row items-center gap-3`}>
                    <View style={tw`w-6 h-6 rounded-full items-center justify-center ${index < busInfo.completedStops ? 'bg-green-500' : 'bg-gray-200'}`}>
                      {index < busInfo.completedStops ? (
                        <CheckCircle size={16} color="#fff" />
                      ) : (
                        <Text style={tw`text-xs font-semibold text-gray-500`}>{index + 1}</Text>
                      )}
                    </View>
                    <View style={tw`flex-1`}>
                      <Text style={tw`text-sm ${index < busInfo.completedStops ? 'font-medium text-gray-900' : 'text-gray-500'}`}>
                        {stop}
                      </Text>
                    </View>
                    {index < busInfo.completedStops && (
                      <View style={tw`bg-green-100 px-2 py-1 rounded`}>
                        <Text style={tw`text-xs text-green-700`}>Completed</Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            </View>

            {/* Quick Actions */}
            <View style={tw`flex-row gap-3 mb-4`}>
              <TouchableOpacity
                style={tw`flex-1 h-16 items-center justify-center bg-white border border-gray-200 rounded-lg gap-1`}
                onPress={() => sendAlert('delay')}
              >
                <Clock size={20} color="#6B7280" />
                <Text style={tw`text-xs text-gray-500`}>Report Delay</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={tw`flex-1 h-16 items-center justify-center bg-white border border-gray-200 rounded-lg gap-1`}
                onPress={() => sendAlert('arrived')}
              >
                <CheckCircle size={20} color="#6B7280" />
                <Text style={tw`text-xs text-gray-500`}>Arrived at School</Text>
              </TouchableOpacity>
            </View>

            {/* Student Attendance */}
            <View style={tw`bg-white rounded-lg p-4 mb-4 border border-gray-100`}>
              <View style={tw`flex-row justify-between items-center mb-4`}>
                <Text style={tw`text-base font-semibold text-gray-900`}>Student Attendance</Text>
                <View style={tw`bg-blue-100 px-2 py-1 rounded`}>
                  <Text style={tw`text-xs text-blue-700`}>
                    {busInfo.checkedInStudents}/{busInfo.totalStudents} On Board
                  </Text>
                </View>
              </View>

              {/* Scan Mode Toggle */}
              <View style={tw`flex-row justify-between items-center p-3 bg-blue-50 rounded-lg mb-4`}>
                <View style={tw`flex-1`}>
                  <Text style={tw`text-sm font-medium text-gray-900`}>QR Scan Mode</Text>
                  <Text style={tw`text-xs text-gray-500`}>Scan student QR codes for quick attendance</Text>
                </View>
                <CustomSwitch
                  value={scanMode}
                  onValueChange={setScanMode}
                />
              </View>

              {scanMode && (
                <View style={tw`p-4 bg-blue-100 rounded-lg mb-4`}>
                  <View style={tw`flex-row items-center gap-2 mb-3`}>
                    <Camera size={24} color="#2563EB" />
                    <View style={tw`flex-1`}>
                      <Text style={tw`text-sm font-semibold text-blue-900`}>QR Scanner Active</Text>
                      <Text style={tw`text-xs text-blue-700`}>Point camera at student QR code</Text>
                    </View>
                  </View>
                  <View style={tw`h-24 bg-blue-50 rounded-lg border-2 border-blue-300 border-dashed items-center justify-center`}>
                    <QrCode size={32} color="#93C5FD" />
                  </View>
                </View>
              )}

              {/* Search Bar */}
              <View style={tw`mb-4`}>
                <View style={tw`flex-row items-center bg-gray-50 rounded-lg px-3 py-2 border border-gray-200`}>
                  <Search size={18} color="#9CA3AF" />
                  <TextInput
                    style={tw`flex-1 ml-2 text-sm text-gray-900`}
                    placeholder="Search by name or ID..."
                    placeholderTextColor="#9CA3AF"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                  {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                      <X size={18} color="#9CA3AF" />
                    </TouchableOpacity>
                  )}
                </View>
                {searchQuery.length > 0 && (
                  <Text style={tw`text-xs text-gray-500 mt-2`}>
                    Found {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''}
                  </Text>
                )}
              </View>

              {loading ? (
                <View style={tw`py-8 items-center justify-center`}>
                  <ActivityIndicator size="large" color="#3B82F6" />
                  <Text style={tw`text-sm text-gray-500 mt-2`}>Loading students...</Text>
                </View>
              ) : filteredStudents.length === 0 ? (
                <View style={tw`py-8 items-center justify-center`}>
                  <Text style={tw`text-sm text-gray-500`}>
                    {searchQuery ? 'No students found matching your search' : 'No students found'}
                  </Text>
                </View>
              ) : (
                <View style={tw`gap-3`}>
                  {filteredStudents.map((student) => (
                    <View key={student.id} style={tw`flex-row justify-between items-center p-3 border border-gray-100 rounded-lg`}>
                      <View style={tw`flex-row items-center flex-1 gap-3`}>
                        <View style={tw`w-10 h-10 rounded-full bg-blue-100 items-center justify-center`}>
                          <Text style={tw`text-lg font-semibold text-blue-600`}>
                            {student.first_name.charAt(0)}{student.last_name.charAt(0)}
                          </Text>
                        </View>
                        <View style={tw`flex-1`}>
                          <Text style={tw`text-sm font-medium text-gray-900`}>
                            {student.first_name} {student.last_name}
                          </Text>
                          <Text style={tw`text-xs text-gray-500`}>
                            {student.grade} • ID: {student.student_id}
                          </Text>
                        </View>
                      </View>
                      <View style={tw`flex-row items-center gap-3`}>
                        <View style={tw`px-2 py-1 rounded ${student.checkedIn ? 'bg-green-100' : 'bg-gray-100'}`}>
                          <Text style={tw`text-xs ${student.checkedIn ? 'text-green-700' : 'text-gray-600'}`}>
                            {student.checkedIn ? 'On Board' : 'Waiting'}
                          </Text>
                        </View>
                        {/* Manual toggle - always shown */}
                        <CustomSwitch
                          value={student.checkedIn}
                          onValueChange={() => toggleApiStudentStatus(student.id)}
                          disabled={!tripActive}
                        />
                        {/* QR Scan button - only shown in scan mode */}
                        {scanMode && (
                          <TouchableOpacity
                            style={tw`bg-blue-500 p-2 rounded ${!tripActive ? 'opacity-50' : ''}`}
                            onPress={() => handleApiQRScan(student.id)}
                            disabled={!tripActive}
                          >
                            <QrCode size={16} color="#fff" />
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </BottomSheetScrollView>
        </BottomSheet>
      </GestureHandlerRootView>
    </View>
  );
}

export default RouteScreen;
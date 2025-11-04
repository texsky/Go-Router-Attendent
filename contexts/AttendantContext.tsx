import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Student {
  id: number;
  name: string;
  grade: string;
  stop: string;
  checkedIn: boolean;
  status: string;
  photo: string;
  morningStop: string;
  eveningStop: string;
}

interface Notification {
  id: number;
  message: string;
  time: string;
  type: string;
}

interface AttendantContextType {
  tripActive: boolean;
  selectedRoute: 'morning' | 'evening';
  scanMode: boolean;
  students: Student[];
  notifications: Notification[];
  setTripActive: (active: boolean) => void;
  setSelectedRoute: (route: 'morning' | 'evening') => void;
  setScanMode: (mode: boolean) => void;
  setStudents: (students: Student[]) => void;
  toggleStudentStatus: (studentId: number) => void;
  handleStartTrip: () => void;
  handleEndTrip: () => void;
  sendAlert: (type: string) => void;
  handleQRScan: (studentId: number) => void;
}

const AttendantContext = createContext<AttendantContextType | undefined>(undefined);

export const useAttendant = () => {
  const context = useContext(AttendantContext);
  if (!context) {
    throw new Error('useAttendant must be used within an AttendantProvider');
  }
  return context;
};

interface AttendantProviderProps {
  children: ReactNode;
}

export const AttendantProvider: React.FC<AttendantProviderProps> = ({ children }) => {
  const [tripActive, setTripActive] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<'morning' | 'evening'>('morning');
  const [scanMode, setScanMode] = useState(false);
  const [students, setStudents] = useState<Student[]>([]);

  const notifications: Notification[] = [
    { id: 1, message: 'Emma Johnson\'s parent requested pickup confirmation', time: '2 mins ago', type: 'request' },
    { id: 2, message: 'Traffic reported on Pine Avenue', time: '5 mins ago', type: 'warning' },
    { id: 3, message: 'All students checked in successfully', time: '1 hour ago', type: 'info' },
    { id: 4, message: 'Trip started successfully', time: '15 mins ago', type: 'success' }
  ];

  const handleStartTrip = () => {
    setTripActive(true);
  };

  const handleEndTrip = () => {
    setTripActive(false);
    setStudents(prev => prev.map(student => ({ ...student, checkedIn: false, status: 'waiting' })));
  };

  const toggleStudentStatus = (studentId: number) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId 
        ? { 
            ...student, 
            checkedIn: !student.checkedIn,
            status: !student.checkedIn ? 'onboard' : 'waiting'
          }
        : student
    ));
  };

  const sendAlert = (type: string) => {
    console.log(`Sending ${type} alert to parents`);
  };

  const handleQRScan = (studentId: number) => {
    console.log(`QR scanned for student ${studentId}`);
    toggleStudentStatus(studentId);
  };

  const value: AttendantContextType = {
    tripActive,
    selectedRoute,
    scanMode,
    students,
    notifications,
    setTripActive,
    setSelectedRoute,
    setScanMode,
    setStudents,
    toggleStudentStatus,
    handleStartTrip,
    handleEndTrip,
    sendAlert,
    handleQRScan,
  };

  return <AttendantContext.Provider value={value}>{children}</AttendantContext.Provider>;
};
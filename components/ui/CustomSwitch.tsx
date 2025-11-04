import React from 'react';
import { Switch, Platform } from 'react-native';

interface CustomSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({ 
  value, 
  onValueChange, 
  disabled = false 
}) => {
  return (
    <Switch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: '#E5E7EB', true: '#10B981' }}
      thumbColor={Platform.OS === 'ios' ? undefined : value ? '#ffffff' : '#ffffff'}
      ios_backgroundColor="#E5E7EB"
    />
  );
};
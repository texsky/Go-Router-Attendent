import React from 'react';
import { View, Text, ViewStyle, TextStyle, StyleSheet } from 'react-native';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default', 
  style,
  textStyle 
}) => {
  return (
    <View style={[
      styles.badge,
      variant === 'secondary' && styles.secondary,
      style
    ]}>
      <Text style={[
        styles.text,
        variant === 'secondary' && styles.secondaryText,
        textStyle
      ]}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  secondary: {
    backgroundColor: '#E5E7EB',
  },
  text: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  secondaryText: {
    color: '#374151',
  },
});
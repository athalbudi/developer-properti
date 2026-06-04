import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { CountUpNumber } from './ui';
import { c } from '../theme/colors';

interface MetricCardProps {
  label: string;
  value: number | string;
  suffix?: string;
  prefix?: string;
  animate?: boolean;
  tone?: 'default' | 'warning' | 'danger' | 'success';
  icon?: string;
  style?: ViewStyle;
}

export function MetricCard({
  label,
  value,
  suffix,
  prefix,
  animate = false,
  tone = 'default',
  icon,
  style,
}: MetricCardProps) {
  const toneColor = {
    default: c.primary,
    warning: c.warning.text,
    danger: c.danger.text,
    success: c.success.text,
  }[tone];

  return (
    <View
      style={[
        {
          flex: 1,
          minWidth: 140,
          backgroundColor: '#ffffff',
          borderRadius: 12,
          padding: 16,
          borderWidth: 1,
          borderColor: c.neutral100,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        },
        style,
      ]}
    >
      {icon ? (
        <Text style={{ fontSize: 22, marginBottom: 8 }}>{icon}</Text>
      ) : null}

      {animate && typeof value === 'number' ? (
        <CountUpNumber
          value={value}
          suffix={suffix}
          prefix={prefix}
          style={{
            fontSize: 28,
            fontWeight: '800',
            color: toneColor,
            marginBottom: 4,
          }}
        />
      ) : (
        <Text
          style={{
            fontSize: 28,
            fontWeight: '800',
            color: toneColor,
            marginBottom: 4,
          }}
        >
          {prefix}{value}{suffix}
        </Text>
      )}

      <Text
        style={{
          fontSize: 12,
          color: c.neutral500,
          fontWeight: '500',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
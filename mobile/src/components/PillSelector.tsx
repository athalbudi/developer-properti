import React from 'react';
import { View, Text, Pressable, ViewStyle } from 'react-native';
import { c } from '../theme/colors';
import * as Haptics from 'expo-haptics';

interface PillOption<T extends string> {
  value: T;
  label: string;
  emoji?: string;
}

interface PillSelectorProps<T extends string> {
  options: PillOption<T>[];
  selected: T | null;
  onChange: (value: T) => void;
  multiSelect?: boolean;
  style?: ViewStyle;
  pillStyle?: ViewStyle;
  wrap?: boolean;
}

export function PillSelector<T extends string>({
  options,
  selected,
  onChange,
  style,
  pillStyle,
  wrap = true,
}: PillSelectorProps<T>) {
  const isSelected = (value: T) => selected === value;

  const handlePress = (value: T) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onChange(value);
  };

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          flexWrap: wrap ? 'wrap' : 'nowrap',
          gap: 8,
        },
        style,
      ]}
    >
      {options.map((opt) => {
        const active = isSelected(opt.value);
        return (
          <Pressable
            key={opt.value}
            onPress={() => handlePress(opt.value)}
            style={({ pressed }) => [
              {
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 20,
                borderWidth: 1.5,
                borderColor: active ? c.primary : c.neutral200,
                backgroundColor: active ? c.primary : 'transparent',
                opacity: pressed ? 0.82 : 1,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
              },
              pillStyle,
            ]}
          >
            {opt.emoji ? (
              <Text style={{ fontSize: 14 }}>{opt.emoji}</Text>
            ) : null}
            <Text
              style={{
                fontSize: 13,
                fontWeight: active ? '600' : '400',
                color: active ? '#ffffff' : c.neutral600,
              }}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, ui } from './ui';

type ChoiceProps = {
  text: string;
  variant?: 'date' | 'time' | 'filter';
  selected: boolean;
  disabled?: boolean;
  onPress: () => void;
};

export function Choice({ text, variant = 'filter', selected, disabled, onPress }: ChoiceProps) {
  const [weekday, day] = text.split(' ');
  return (
    <Pressable accessibilityLabel={text} onPress={onPress} disabled={disabled} accessibilityRole="button"
      accessibilityState={{ selected, disabled: !!disabled }}
      style={[styles.choice, styles[variant], selected && styles.selected, disabled && ui.faded]}>
      {variant === 'date' && <Text style={[styles.weekday, selected && styles.selectedText]}>{weekday}</Text>}
      <Text style={[ui.label, selected && styles.selectedText]}>{variant === 'date' ? day : text}</Text>
    </Pressable>
  );
}

type StepperProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
};

export function Stepper({ label, value, min, max, onChange }: StepperProps) {
  return (
    <View style={ui.row}>
      <Pressable accessibilityRole="button" accessibilityLabel={'Decrease ' + label}
        disabled={value <= min} accessibilityState={{ disabled: value <= min }}
        style={[styles.step, value <= min && ui.faded]} onPress={() => onChange(value - 1)}>
        <Text style={ui.section}>−</Text>
      </Pressable>
      <Text style={ui.label} accessibilityLiveRegion="polite">{value}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={'Increase ' + label}
        disabled={value >= max} accessibilityState={{ disabled: value >= max }}
        style={[styles.step, value >= max && ui.faded]} onPress={() => onChange(value + 1)}>
        <Text style={ui.section}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  choice: {
    backgroundColor: colors.white, paddingHorizontal: 14, minHeight: 50,
    paddingVertical: 12, justifyContent: 'center', borderWidth: 1, borderColor: colors.edge, borderRadius: 14,
  },
  date: { minWidth: 44, flexBasis: '12.8%', flexGrow: 1, paddingHorizontal: 1, paddingVertical: 6, alignItems: 'center' },
  time: { flexBasis: '30%', flexGrow: 1, alignItems: 'center' },
  filter: { paddingHorizontal: 15, flexGrow: 1, alignItems: 'center' },
  weekday: { fontSize: 14, color: colors.muted },
  selected: { backgroundColor: colors.teal, borderColor: colors.teal },
  selectedText: { color: colors.white },
  step: { backgroundColor: colors.mint, minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 16 },
});

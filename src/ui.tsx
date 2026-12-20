import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = {
  ink: '#192F29', teal: '#10483F', muted: '#53655B', paper: '#FAF7EF',
  white: '#FFFFFF', edge: '#DADDD1', mint: '#E2F0E7', clay: '#984025', sand: '#FBE8CB',
};

export function Page({ children, tab = false }: { children: ReactNode; tab?: boolean }) {
  return (
    <SafeAreaView style={ui.page} edges={tab ? ['top', 'left', 'right'] : ['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={ui.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={ui.scroll}>
          <View style={ui.content}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type ActionProps = {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
};

export function Action({ title, onPress, secondary, disabled }: ActionProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!disabled }}
      onPress={onPress} disabled={disabled}
      style={({ pressed }) => [ui.action, secondary && ui.outline, (pressed || disabled) && ui.faded]}>
      <Text style={[ui.actionText, secondary && ui.darkText]}>{title}</Text>
    </Pressable>
  );
}

export function Back({ onPress, label = 'Back' }: { onPress: () => void; label?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={ui.back}>
      <Text style={ui.link}>‹  {label}</Text>
    </Pressable>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return <Text accessibilityRole="header" style={ui.title}>{children}</Text>;
}

export function Notice({ children }: { children: ReactNode }) {
  return <Text accessibilityRole="alert" style={ui.notice}>{children}</Text>;
}

export const ui = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.paper },
  scroll: { flexGrow: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: 600, paddingHorizontal: 20, paddingVertical: 22, gap: 16 },
  title: {
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' }),
    color: colors.teal, fontWeight: '700', fontSize: 34,
  },
  eyebrow: { color: colors.clay, fontSize: 14, fontWeight: '800', letterSpacing: 1.6 },
  section: { color: colors.ink, fontSize: 21, fontWeight: '700' },
  label: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  body: { color: colors.muted, fontSize: 16, lineHeight: 24 },
  price: { color: colors.teal, fontSize: 17, fontWeight: '700' },
  action: {
    backgroundColor: colors.teal, minHeight: 56, padding: 14, alignItems: 'center',
    justifyContent: 'center', borderRadius: 16, borderWidth: 1.5, borderColor: colors.teal,
  },
  actionText: { color: colors.white, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  outline: { backgroundColor: colors.paper },
  darkText: { color: colors.teal },
  faded: { opacity: 0.55 },
  back: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center', paddingRight: 20 },
  link: { fontWeight: '700', fontSize: 18, color: colors.teal },
  panel: {
    gap: 12, borderRadius: 20, padding: 16, backgroundColor: colors.white,
    borderColor: colors.edge, borderWidth: 1,
  },
  notice: { fontSize: 16, color: colors.clay, backgroundColor: colors.sand, borderRadius: 14, padding: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  spread: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' },
  grow: { flex: 1, gap: 5 },
  group: { gap: 10 },
  divider: { height: 1, backgroundColor: colors.edge },
});

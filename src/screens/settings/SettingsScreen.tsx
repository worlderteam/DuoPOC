import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as React from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { DuoSheet, useDuoInsets, useDuoLayout, useDuoPosture } from '../../duo';
import type { SettingsStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<SettingsStackParamList, 'Settings'>;

// Live readout for checking each mode in Device Hub.
export function SettingsScreen({ navigation }: Readonly<Props>) {
  const layout = useDuoLayout();
  const insets = useDuoInsets();
  const posture = useDuoPosture();

  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [nickname, setNickname] = React.useState('');

  const rows: [string, string][] = [
    ['Width tier', layout.widthTier],
    ['Height tier', layout.heightTier],
    ['Two panes', layout.isTwoPane ? 'yes' : 'no'],
    ['Orientation', layout.orientation],
    ['Window', `${Math.round(layout.width)} x ${Math.round(layout.height)} pt`],
    ['Content width', `${Math.round(layout.contentWidth)} pt`],
    [
      'Insets (t r b l)',
      `${insets.top} ${insets.right} ${insets.bottom} ${insets.left}`,
    ],
    ['Font scale', layout.fontScale.toFixed(2)],
    ['Posture', posture.supported ? posture.posture : 'not supported'],
    ['Nickname (sheet)', nickname || '-'],
  ];

  return (
    <SafeAreaView edges={['left', 'right']} style={styles.root}>
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <View style={styles.content}>
          <Text style={styles.heading}>Duo layout</Text>
          <View style={styles.card}>
            {rows.map(([label, value]) => (
              <View key={label} style={styles.infoRow}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.value} numberOfLines={1}>
                  {value}
                </Text>
              </View>
            ))}
          </View>

          <Pressable
            style={styles.button}
            onPress={() => setSheetOpen(true)}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Open DuoSheet</Text>
          </Pressable>
          <Pressable
            style={styles.button}
            onPress={() => navigation.navigate('OrientationLock')}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Orientation lock demo</Text>
          </Pressable>
        </View>
      </ScrollView>

      <DuoSheet visible={sheetOpen} onClose={() => setSheetOpen(false)}>
        <Text style={styles.heading}>Nickname</Text>
        <TextInput
          value={nickname}
          onChangeText={setNickname}
          placeholder="Type, then fold the device"
          style={styles.input}
        />
        <Pressable
          style={styles.button}
          onPress={() => setSheetOpen(false)}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>Done</Text>
        </Pressable>
      </DuoSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create(theme => ({
  root: { flex: 1, backgroundColor: theme.colors.background },
  content: {
    width: '100%',
    maxWidth: theme.maxWidth.form,
    alignSelf: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  heading: { fontSize: 20, fontWeight: '700', color: theme.colors.text },
  card: {
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    paddingVertical: theme.spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  label: { fontSize: 15, color: theme.colors.muted, flexShrink: 0 },
  value: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.text,
    textAlign: 'right',
  },
  button: {
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderRadius: 12,
    backgroundColor: theme.colors.accent,
  },
  buttonText: { fontSize: 16, fontWeight: '600', color: '#ffffff' },
  input: {
    marginVertical: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.text,
  },
}));

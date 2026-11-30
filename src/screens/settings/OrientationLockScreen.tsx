import * as React from 'react';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useDuoLayout, useOrientationLock } from '../../duo';

// Portrait lock on the outer display only; the inner display ignores locks.
export function OrientationLockScreen() {
  useOrientationLock('portrait');
  const { widthTier } = useDuoLayout();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Portrait lock</Text>
      <Text style={styles.body}>
        {widthTier === 'compact'
          ? 'Locked to portrait. Try rotating the outer display.'
          : 'Not locked: the inner display always rotates.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create(theme => ({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  title: { fontSize: 22, fontWeight: '700', color: theme.colors.text },
  body: {
    fontSize: 16,
    color: theme.colors.muted,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
}));

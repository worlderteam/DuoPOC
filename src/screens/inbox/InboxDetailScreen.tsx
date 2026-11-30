import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as React from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { MESSAGES } from '../../data/sample';
import type { InboxStackParamList } from '../../navigation/types';
import { useDraftStore } from '../../stores/draftStore';

type Props = NativeStackScreenProps<InboxStackParamList, 'InboxDetail'>;

export function InboxDetailScreen({ route }: Readonly<Props>) {
  const message = MESSAGES.find(m => m.id === route.params.id);
  // In a store: this screen remounts when it moves between panes.
  const draft = useDraftStore(state => state.replies[route.params.id] ?? '');
  const setReply = useDraftStore(state => state.setReply);

  if (!message) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Message not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView edges={['left', 'right']} style={styles.root}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="interactive"
      >
        <View style={styles.content}>
          <Text style={styles.subject}>{message.subject}</Text>
          <Text style={styles.muted}>From {message.from}</Text>
          <Text style={styles.body}>{message.body}</Text>
          <TextInput
            value={draft}
            onChangeText={text => setReply(message.id, text)}
            placeholder="Write a reply. Fold the device: it stays."
            multiline
            style={styles.input}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create(theme => ({
  root: { flex: 1, backgroundColor: theme.colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: {
    width: '100%',
    maxWidth: theme.maxWidth.text,
    alignSelf: 'center',
    padding: { compact: theme.spacing.md, medium: theme.spacing.lg },
    gap: theme.spacing.sm,
  },
  subject: { fontSize: 22, fontWeight: '700', color: theme.colors.text },
  muted: { fontSize: 14, color: theme.colors.muted },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
  },
  input: {
    minHeight: 120,
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
    textAlignVertical: 'top',
  },
}));

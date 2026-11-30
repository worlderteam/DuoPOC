import { useNavigation } from '@react-navigation/native';
import * as React from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MAX_FORM_WIDTH = 560;

export function InboxComposeScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [to, setTo] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [body, setBody] = React.useState('');
  const [sending, setSending] = React.useState(false);

  const isDirty = to.length > 0 || subject.length > 0 || body.length > 0;
  const canSend = to.trim().length > 0 && body.trim().length > 0 && !sending;

  const close = React.useCallback(() => {
    if (!isDirty) {
      navigation.goBack();
      return;
    }
    Alert.alert('Discard message?', 'Your draft will be lost.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: () => navigation.goBack() },
    ]);
  }, [isDirty, navigation]);

  const send = React.useCallback(async () => {
    if (!canSend) return;
    setSending(true);
    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 500));
      navigation.goBack();
    } catch {
      Alert.alert('Could not send', 'Please try again.');
    } finally {
      setSending(false);
    }
  }, [canSend, navigation]);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingStart: insets.left + 16, paddingEnd: insets.right + 16 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          <Text style={styles.label}>To</Text>
          <TextInput
            value={to}
            onChangeText={setTo}
            placeholder="name@example.com"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            textContentType="emailAddress"
            returnKeyType="next"
            style={styles.input}
            accessibilityLabel="Recipient"
          />

          <Text style={styles.label}>Subject</Text>
          <TextInput
            value={subject}
            onChangeText={setSubject}
            placeholder="Subject"
            returnKeyType="next"
            style={styles.input}
            accessibilityLabel="Subject"
          />

          <Text style={styles.label}>Message</Text>
          <TextInput
            value={body}
            onChangeText={setBody}
            placeholder="Write your message"
            multiline
            textAlignVertical="top"
            style={[styles.input, styles.body]}
            accessibilityLabel="Message body"
          />
        </View>
      </ScrollView>

      <View
        style={[
          styles.actionBar,
          {
            paddingStart: insets.left + 16,
            paddingEnd: insets.right + 16,
            paddingBottom: Math.max(insets.bottom, 12),
          },
        ]}
      >
        <View style={[styles.form, styles.actionRow]}>
          <Pressable
            onPress={close}
            accessibilityRole="button"
            style={({ pressed }) => [styles.button, styles.secondary, pressed && styles.pressed]}
          >
            <Text style={styles.secondaryText}>Cancel</Text>
          </Pressable>

          <Pressable
            onPress={send}
            disabled={!canSend}
            accessibilityRole="button"
            accessibilityState={{ disabled: !canSend, busy: sending }}
            style={({ pressed }) => [
              styles.button,
              styles.primary,
              !canSend && styles.disabled,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.primaryText}>{sending ? 'Sending…' : 'Send'}</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    paddingTop: 16,
    paddingBottom: 24,
    alignItems: 'center',
  },
  form: {
    width: '100%',
    maxWidth: MAX_FORM_WIDTH,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b6b6b',
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    fontSize: 17,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#c7c7cc',
    backgroundColor: '#ffffff',
  },
  body: {
    minHeight: 200,
  },
  actionBar: {
    paddingTop: 12,
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#c7c7cc',
    backgroundColor: '#f9f9f9',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  button: {
    minHeight: 44,
    minWidth: 96,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: '#007aff' },
  primaryText: { color: '#ffffff', fontSize: 17, fontWeight: '600' },
  secondary: { backgroundColor: 'transparent' },
  secondaryText: { color: '#007aff', fontSize: 17 },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.7 },
});

import { useNavigation, useNavigationState } from '@react-navigation/native';
import * as React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { type Message, MESSAGES } from '../../data/sample';
import { useDuoLayout, useShowDetail } from '../../duo';
import type { InboxStackParamList } from '../../navigation/types';
import { InboxListNavigation } from '../../navigation/RootNavigator';

export function InboxListScreen() {
  const navigation = useNavigation<InboxListNavigation>();
  const { isTwoPane } = useDuoLayout();
  const showDetail = useShowDetail<InboxStackParamList>();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      unstable_headerRightItems: () => [
        {
          type: 'button',
          label: 'New message',
          icon: { type: 'sfSymbol', name: 'square.and.pencil' },
          onPress: () => navigation.navigate('InboxCompose'),
        },
      ],
    });
  }, [navigation]);

  const selectedId = useNavigationState(state => {
    const focused = state?.routes[state.index];
    return focused?.name === 'InboxDetail'
      ? (focused.params as { id: string }).id
      : undefined;
  });

  const renderItem = React.useCallback(
    ({ item }: { item: Message }) => {
      const selected = isTwoPane && item.id === selectedId;
      return (
        <Pressable
          onPress={() => showDetail('InboxDetail', { id: item.id })}
          accessibilityRole="button"
          accessibilityState={{ selected }}
          style={[styles.row, selected && styles.rowSelected]}
        >
          <Text style={styles.from}>{item.from}</Text>
          <Text style={styles.subject}>{item.subject}</Text>
          <Text style={styles.preview} numberOfLines={1}>
            {item.preview}
          </Text>
        </Pressable>
      );
    },
    [isTwoPane, selectedId, showDetail],
  );

  return (
    <SafeAreaView edges={['left', 'right']} style={styles.root}>
      <FlatList
        data={MESSAGES}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        extraData={selectedId}
        contentInsetAdjustmentBehavior="automatic"
        ItemSeparatorComponent={Separator}
      />
    </SafeAreaView>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create(theme => ({
  root: { flex: 1, backgroundColor: theme.colors.background },
  row: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  rowSelected: { backgroundColor: theme.colors.selected },
  from: { fontSize: 15, fontWeight: '600', color: theme.colors.text },
  subject: {
    fontSize: 15,
    color: theme.colors.text,
    marginTop: theme.spacing.xs,
  },
  preview: {
    fontSize: 14,
    color: theme.colors.muted,
    marginTop: theme.spacing.xs,
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginStart: theme.spacing.md,
  },
}));

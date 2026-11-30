import * as React from 'react';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { type Product, PRODUCTS } from '../../data/sample';
import { chunk, usePaneTier } from '../../duo';

const PER_ROW = { compact: 1, medium: 2, expanded: 4 } as const;

// Rows of 1, 2 or 4 cards instead of changing numColumns.
export function ProductsScreen() {
  const tier = usePaneTier();
  const perRow = PER_ROW[tier];
  const rows = React.useMemo(() => chunk(PRODUCTS, perRow), [perRow]);

  const renderRow = React.useCallback(
    ({ item: row }: { item: Product[] }) => (
      <View style={styles.row}>
        {row.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
        {Array.from({ length: perRow - row.length }, (_, i) => (
          <View key={`spacer-${i}`} style={styles.spacer} />
        ))}
      </View>
    ),
    [perRow],
  );

  return (
    <SafeAreaView edges={['left', 'right']} style={styles.root}>
      <FlatList
        data={rows}
        keyExtractor={row => row.map(p => p.id).join('-')}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.list}
        renderItem={renderRow}
      />
    </SafeAreaView>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <View style={styles.card}>
      <View style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create(theme => ({
  root: { flex: 1, backgroundColor: theme.colors.background },
  list: { padding: theme.spacing.md, gap: theme.spacing.md },
  row: { flexDirection: 'row', gap: theme.spacing.md },
  spacer: { flex: 1 },
  card: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
  },
  image: {
    aspectRatio: 4 / 3,
    borderRadius: 8,
    backgroundColor: theme.colors.border,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
  },
  price: {
    fontSize: 14,
    color: theme.colors.muted,
    marginTop: theme.spacing.xs,
  },
}));

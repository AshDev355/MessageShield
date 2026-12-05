import React, { useCallback, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import * as store from '../lib/store';
import { confirmAction } from '../lib/confirm';
import { colors, levelColor } from '../theme';
import { Card, Body, H1, Button } from '../components/ui';

export default function HistoryScreen() {
  const [scans, setScans] = useState([]);
  useFocusEffect(useCallback(() => { setScans(store.listScans()); }, []));

  const clearAll = () => confirmAction('Clear history?', 'This deletes all your saved scans.', () => { store.clearScans(); setScans([]); });

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 20 }}>
      <H1>History</H1>
      <Body style={{ marginBottom: 14 }}>Only the result is saved, never the message.</Body>
      <FlatList data={scans} keyExtractor={(i) => String(i.id)}
        ListEmptyComponent={<Body>Nothing here yet. Analyze a message and the result will show up here.</Body>}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 12, flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 8, height: 44, borderRadius: 4, backgroundColor: levelColor(item.risk_level), marginRight: 14 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 16, color: colors.text }}>{item.risk_level} · score {item.score}</Text>
              <Text style={{ color: colors.muted, marginTop: 2 }} numberOfLines={1}>{item.signs?.length ? item.signs.join(', ') : 'No warning signs'}</Text>
              <Text style={{ color: colors.muted, fontSize: 12, marginTop: 2 }}>{new Date(item.created_at).toLocaleString()}</Text>
            </View>
          </Card>
        )} />
      {scans.length > 0 && <Button kind="soft" title="Clear history" onPress={clearAll} />}
    </View>
  );
}

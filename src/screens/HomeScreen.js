import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as store from '../lib/store';
import { colors, radius, shadow } from '../theme';
import { Card, Button } from '../components/ui';

export default function HomeScreen({ navigation, name }) {
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 18 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.muted, fontSize: 15 }}>Hello{name ? `, ${name}` : ''}</Text>
          <Text style={{ fontSize: 28, fontWeight: '700', color: colors.text }}>Got a strange message?</Text>
        </View>
        <TouchableOpacity onPress={store.signOut} accessibilityLabel="Sign out">
          <Ionicons name="log-out-outline" size={26} color={colors.muted} />
        </TouchableOpacity>
      </View>

      <View style={{ backgroundColor: colors.primary, borderRadius: radius.card, padding: 20, marginBottom: 16, ...shadow }}>
        <Ionicons name="shield-checkmark" size={36} color={colors.chip} />
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700', marginTop: 10 }}>Paste it here and see the warning signs.</Text>
        <Text style={{ color: '#CFE5D6', marginTop: 6, marginBottom: 16, lineHeight: 21 }}>We look for pressure, fake authority, prizes, and requests for codes.</Text>
        <Button kind="soft" title="Analyze a message" onPress={() => navigation.navigate('Analyze')} />
      </View>

      <Card>
        <Text style={{ fontWeight: '700', fontSize: 16, color: colors.text, marginBottom: 6 }}>Your privacy</Text>
        <Text style={{ color: colors.muted, lineHeight: 22 }}>
          Messages are checked on your device and links are never opened. Only the risk level and warning signs are saved to your history. Avoid pasting passwords or card numbers.
        </Text>
      </Card>
    </ScrollView>
  );
}

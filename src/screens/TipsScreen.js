import React from 'react';
import { Text, ScrollView, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import { Card, Body, H1 } from '../components/ui';

const tips = [
  ['key-outline', 'Never share codes', 'Banks and apps never ask for your OTP, PIN, or password by message.'],
  ['call-outline', 'Verify independently', 'Call the number on the official website or your card, not the one in the message.'],
  ['link-outline', 'Do not open strange links', 'Type the website address yourself instead of tapping.'],
  ['time-outline', 'Slow down', 'Pressure to act right now is a warning sign on its own.'],
  ['people-outline', 'Ask someone', 'A quick word with family or a friend often exposes a scam.'],
];

export default function TipsScreen() {
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20 }}>
      <H1>Safety tips</H1>
      <Body style={{ marginBottom: 16 }}>Simple habits that protect you from most scam messages.</Body>
      {tips.map(([icon, title, text]) => (
        <Card key={title} style={{ marginBottom: 12, flexDirection: 'row' }}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center', marginRight: 14 }}>
            <Ionicons name={icon} size={22} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '700', fontSize: 16, color: colors.text }}>{title}</Text>
            <Body>{text}</Body>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

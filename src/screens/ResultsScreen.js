import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { colors, levelText } from '../theme';
import { Card, Body, Button, Chip } from '../components/ui';
import RiskBar from '../components/RiskBar';

export default function ResultsScreen({ route, navigation }) {
  const { result } = route.params;
  const headline = result.level === 'Unsure' ? 'Not enough to judge' : `${result.level} risk`;
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Card style={{ marginBottom: 16 }}>
        <Text style={{ fontSize: 30, fontWeight: '700', color: levelText(result.level) }}>{headline}</Text>
        <Text style={{ color: colors.muted, marginTop: 2, marginBottom: 24 }}>Score {result.score} of 10</Text>
        <RiskBar level={result.level} score={result.score} />
        {!!result.note && <Body style={{ marginTop: 14 }}>{result.note}</Body>}
      </Card>

      {result.signs.length > 0 && <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 10 }}>Warning signs found</Text>}
      {result.signs.map((s, i) => (
        <Card key={i} style={{ marginBottom: 12 }}>
          <Text style={{ fontWeight: '700', fontSize: 16, color: colors.text }}>{s.category}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
            {s.matched.map((m, j) => <Chip key={j} label={m} />)}
          </View>
          <Body>{s.explanation}</Body>
        </Card>
      ))}

      <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text, marginVertical: 10 }}>What to do</Text>
      <Card style={{ marginBottom: 20 }}>
        {result.advice.map((a, i) => <Text key={i} style={{ color: colors.text, lineHeight: 22, marginBottom: 8 }}>• {a}</Text>)}
      </Card>
      <Body style={{ marginBottom: 16 }}>This is a warning based on visible patterns, not proof that a message is safe or fake.</Body>
      <Button title="Check another message" onPress={() => navigation.navigate('Tabs', { screen: 'Analyze' })} />
    </ScrollView>
  );
}

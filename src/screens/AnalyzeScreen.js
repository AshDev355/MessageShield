import React, { useState } from 'react';
import { Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import * as store from '../lib/store';
import { colors } from '../theme';
import { Body, H1, Button, Input } from '../components/ui';
import { analyzeMessage } from '../analyzer/analyzeMessage';

export default function AnalyzeScreen({ navigation }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const analyze = () => {
    if (!text.trim()) return setError('Please enter a message to analyze.');
    setError('');
    try {
      const result = analyzeMessage(text);
      store.addScan(result); // saves summary only, never the message text
      navigation.getParent().navigate('Results', { result });
    } catch (e) {
      setError('Something went wrong. Try again.');
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <H1>Analyze a message</H1>
        <Body style={{ marginBottom: 16 }}>Paste the text you received. We never open links in it.</Body>
        <Input multiline placeholder="Paste or type the message here" value={text} onChangeText={(v) => { setText(v); setError(''); }}
          style={{ minHeight: 200, textAlignVertical: 'top', borderRadius: 22, borderColor: colors.light }} />
        {!!error && <Text style={{ color: colors.dangerText, marginBottom: 12 }}>{error}</Text>}
        <Button title="Analyze" onPress={analyze} />
        <Text onPress={() => { setText(''); setError(''); }} style={{ textAlign: 'center', marginTop: 16, color: colors.primary, fontWeight: '600' }}>Clear</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

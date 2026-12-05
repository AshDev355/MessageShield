import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as store from '../lib/store';
import { colors } from '../theme';
import { Screen, Card, H1, Body, Button, Input } from '../components/ui';

export default function AuthScreen() {
  const [signUp, setSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError('');
    if (!email.trim() || !password || (signUp && !name.trim())) return setError('Fill in all fields.');
    if (password.length < 6) return setError('Use a password with at least 6 characters.');
    setBusy(true);
    try { signUp ? await store.signUp(name.trim(), email, password) : await store.signIn(email, password); }
    catch (e) { setError(e.message); }
    setBusy(false);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <Screen style={{ justifyContent: 'center' }}>
          <View style={{ alignItems: 'center', marginBottom: 28 }}>
            <View style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              <Ionicons name="shield-checkmark" size={44} color={colors.primary} />
            </View>
            <H1>MessageShield</H1>
            <Body>Check a message before you trust it.</Body>
          </View>
          <Card>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text, marginBottom: 14 }}>{signUp ? 'Create your account' : 'Welcome back'}</Text>
            {signUp && <Input placeholder="Your name" value={name} onChangeText={setName} />}
            <Input placeholder="name@email.com" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
            <Input placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry onSubmitEditing={submit} />
            {!!error && <Text style={{ color: colors.dangerText, marginBottom: 10 }}>{error}</Text>}
            <Button title={busy ? 'Just a moment…' : signUp ? 'Create account' : 'Sign in'} onPress={submit} disabled={busy} />
            <Text onPress={() => { setSignUp(!signUp); setError(''); }} style={{ textAlign: 'center', marginTop: 16, color: colors.primary, fontWeight: '600' }}>
              {signUp ? 'Already have an account? Sign in' : 'New here? Create an account'}
            </Text>
          </Card>
        </Screen>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

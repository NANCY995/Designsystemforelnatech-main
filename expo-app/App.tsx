import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { login, signup } from './src/services/authService';
import { upsertProfile } from './src/services/dbService';
import Constants from 'expo-constants';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const cred = await login(email, password);
      setUserEmail(cred.user?.email ?? 'user');
      // Upsert profile into Supabase
      await upsertProfile(cred.user);
    } catch (e) {
      console.error('Login error', e);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    try {
      setLoading(true);
      const cred = await signup(email, password);
      setUserEmail(cred.user?.email ?? 'user');
      await upsertProfile(cred.user);
    } catch (e) {
      console.error('Signup error', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expo App - Auth Demo</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      <View style={styles.row}>
        <Button title="Login" onPress={handleLogin} disabled={loading} />
        <Button title="Signup" onPress={handleSignup} disabled={loading} />
      </View>
      {userEmail && (
        <Text style={styles.status}>Connecté en tant que: {userEmail}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, marginTop: 50 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  input: { height: 40, borderColor: '#ccc', borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, marginVertical: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  status: { marginTop: 12, fontSize: 14 },
});

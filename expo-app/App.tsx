import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      // Simulation d'un login
      setTimeout(() => {
        setUserEmail(email);
        setLoading(false);
      }, 1000);
    } catch (e) {
      console.error('Login error', e);
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    try {
      setLoading(true);
      // Simulation d'un signup
      setTimeout(() => {
        setUserEmail(email);
        setLoading(false);
      }, 1000);
    } catch (e) {
      console.error('Signup error', e);
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🎨 Design System Elna Tech</Text>
        <Text style={styles.subtitle}>Application Mobile Demo</Text>
        
        <View style={styles.form}>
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
          <View style={styles.buttonRow}>
            <Button 
              title="Login" 
              onPress={handleLogin} 
              disabled={loading}
              color="#10B981"
            />
            <Button 
              title="Signup" 
              onPress={handleSignup} 
              disabled={loading}
              color="#3B82F6"
            />
          </View>
        </View>

        {userEmail && (
          <View style={styles.statusCard}>
            <Text style={styles.statusTitle}>✅ Connecté!</Text>
            <Text style={styles.statusText}>Bienvenue: {userEmail}</Text>
          </View>
        )}

        <View style={styles.features}>
          <Text style={styles.featuresTitle}>🚀 Fonctionnalités</Text>
          <Text style={styles.featureItem}>• Design System moderne</Text>
          <Text style={styles.featureItem}>• Interface responsive</Text>
          <Text style={styles.featureItem}>• Navigation intuitive</Text>
          <Text style={styles.featureItem}>• Composants réutilisables</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    color: '#6b7280',
  },
  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 24,
  },
  input: {
    height: 48,
    borderColor: '#e5e7eb',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginVertical: 8,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  statusCard: {
    backgroundColor: '#ecfdf5',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#10b981',
    marginBottom: 24,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#065f46',
    marginBottom: 4,
  },
  statusText: {
    fontSize: 16,
    color: '#047857',
  },
  features: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1f2937',
  },
  featureItem: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4b5563',
    marginBottom: 4,
  },
});

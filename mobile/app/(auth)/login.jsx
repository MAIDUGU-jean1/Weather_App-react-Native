import React, { useState } from 'react';
import { View, Text, TextInput,useColorScheme, TouchableOpacity, StyleSheet } from 'react-native';
import { Link, useRouter } from 'expo-router';
import {Colors} from '../../constants/Color'
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Importing themed components
import ThemedView from '../../components/ThemedView'
import ThemedInput from '../../components/ThemedInput'
import ThemedText from '../../components/ThemedText';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [Success, setsuccess] = useState('')

  const router = useRouter()
const handleLogin = async () => {
  try {
    console.log('Logging in with:', { email, password });
    setLoading(true)

    const response = await axios.post('http://192.168.43.83:8000/api/login', {
      email,
      password,
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const token = response.data.token;
    setsuccess('Loagin Successfull')

    if (!token) {
      console.log("No token received");
      return;
    }

    await AsyncStorage.setItem("auth_token", token);

    console.log("Login Success:", response.data);
    router.push('/(dashboard)/main');
  } catch (error) {
    if (error.response) {
      console.log("Login Failed:", error.response.data);
      setError('Registration fail please try again ')
    } else {
      console.log("Error:", error.message);
      setError('Registration fail please try again ')

    }
  }
  setLoading(false)
};

  return (
    <ThemedView style={styles.container}>

      <Text style={[styles.title]}>Login</Text>
    {error && <Text style={{color:'red'}}>{error}</Text>}
    {Success && <Text style={{color:'green'}}>{Success}</Text>}

      <ThemedInput 
        placeholder="Email"
        placeholderTextColor={theme.text}
        style={styles.input} 
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <ThemedInput 
        placeholder="Password" 
        placeholderTextColor={theme.text}
        style={styles.input} 
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>
           {loading ? ' Login...' : 'Login' }
          </Text>
      </TouchableOpacity>

        <ThemedText style={styles.switchText} title={true}>
          Don’t have an account? <Link href="/register" style={styles.link}>Register</Link>
        </ThemedText>
    </ThemedView>
  );
}

const ORANGE = 'orangered';

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: ORANGE, marginBottom: 20, textAlign: 'center' },
  input: { 
    borderWidth: 1, 
    borderColor: '#b60909ff', 
    borderRadius: 8, 
    padding: 12, 
    marginBottom: 15 
  },
  button: { backgroundColor: ORANGE, padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 15 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  switchText: { textAlign: 'center', color: '#333' },
  link: { color: ORANGE, fontWeight: 'bold' },
});

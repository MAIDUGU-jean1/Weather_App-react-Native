import React, { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet,ActivityIndicator, useColorScheme } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '../../constants/Color';
import axios from 'axios';

// Importing themed components
import ThemedView from '../../components/ThemedView';
import ThemedInput from '../../components/ThemedInput';
import ThemedText from '../../components/ThemedText';

export default function Register() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');


  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await axios.post('http://192.168.43.83:8000/api/register', {
        name,
        email,
        password
      });
      console.log("Success:", response.data);
      setMessage('registration Successfull please login')
    } catch (error) {
      if (error.response) {
        console.log("Axios error status:", error.response.status); 
        console.log("Axios error data:", error.response.data);
        setError('Erro while registering please try again')   
      } else if (error.request) {
        console.log("No response received:", error.request);
        setError('Erro while registering please try again')   
      } else {
        console.log("Error:", error.message);
        setError('Erro while registering please try again')   

      }
    }
      setLoading(false);

  };



  return (
    <ThemedView style={styles.container}>
      <Text style={styles.title}>Register</Text>
        {message && <Text style={{ color: 'green' }}>{message}</Text>}
        {error && <Text style={{color: 'red'}} > {error}</Text>}

      <ThemedInput
        placeholder="Name"
        style={styles.input}
        placeholderTextColor={theme.text}
        onChangeText={(text) => setName(text)}
        value={name}
        name="name"
      />
      <ThemedInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        placeholderTextColor={theme.text}
        onChangeText={setEmail}
        value={email}
        name= 'email'
      />
      <ThemedInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        placeholderTextColor={theme.text}
        onChangeText={setPassword}
        value={password}
        name = 'password'
      />

    <TouchableOpacity 
      style={styles.button} 
      onPress={handleSubmit} 
      disabled={loading}
    >
      <Text style={styles.buttonText}>
        {loading ? "Register..." : "Register"}
      {/* {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Register</Text>} */}
      </Text>
    </TouchableOpacity>




      <ThemedText style={styles.switchText}>
        Already have an account?{' '}
        <Link href="/login" style={styles.link}>
          Login
        </Link>
      </ThemedText>

      {/* <Text style={styles.preview}>You typed: {email}</Text> */}
    </ThemedView>
  );
}

const ORANGE = 'orangered';

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: ORANGE,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d30000a1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: ORANGE,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  switchText: { textAlign: 'center', color: '#333' },
  link: { color: ORANGE, fontWeight: 'bold' },
  preview: { textAlign: 'center', marginTop: 10, color: '#555' },
});

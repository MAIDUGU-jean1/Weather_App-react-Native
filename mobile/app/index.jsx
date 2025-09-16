import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { Link } from 'expo-router';
import ThemedView from '../components/ThemedView';
import { Colors } from '../constants/Color';


export default function Index() {
return (

  <ThemedView style={styles.overlay}>
    <Text style={styles.title}>🌤️ Weatherly</Text>
    <Text style={styles.subtitle}>Stay updated with real-time weather info anywhere, anytime.</Text>


<View style={styles.buttons}>
  <Link href="/(auth)/login" style={styles.buttonWrapper}>
    <Text style={styles.loginButton}>Login</Text>
  </Link>

  <Link href="/(auth)/register" style={styles.buttonWrapper}>
    <Text style={styles.registerButton}>Register</Text>
  </Link>
</View>

  </ThemedView>
);
}
 

const ORANGE = 'orangered';


const styles = StyleSheet.create({
overlay: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  // backgroundColor: 'rgba(0,0,0,0.45)',
  paddingHorizontal: 24,
},

title: { 
  fontSize: 42, fontWeight: '800', color: '#fff', marginBottom: 8 
},

subtitle: {
  color: '#fff', fontSize: 16, textAlign: 'center', marginBottom: 28, maxWidth: 320 
},

buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  buttonWrapper: {
    flex: 1,              
    marginHorizontal: 5,     
  },
  loginButton: {
    backgroundColor: ORANGE,
    color: '#fff',
    paddingVertical: 20,    
    fontWeight: '700',
    textAlign: 'center',
    borderRadius: 12,
    fontSize: 18,          
  },
  registerButton: {
    backgroundColor: '#fff',
    color: ORANGE,
    paddingVertical: 16,
    fontWeight: '700',
    textAlign: 'center',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: ORANGE,
    fontSize: 18,
  },


});
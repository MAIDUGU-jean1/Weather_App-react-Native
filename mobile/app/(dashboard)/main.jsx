import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, ImageBackground, ScrollView } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Dashboard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");

  const API_KEY = "98ca54d897eb02bfe199b58c36dfc4bbc0f6ad8b75ad5d0f2352f270f302326e"; 

  const fetchUserData = async () => {
    try {
      const token = await AsyncStorage.getItem("auth_token");
      if (!token) {
        console.log("No auth token found");
        return;
      }

      const response = await axios.get("http://192.168.43.83:8000/api/fetch", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      setName(response.data.user.name);
      console.log("User Data:", response.data);
    } catch (error) {
      if (error.response) {
        console.log("Error fetching user data:", error.response.data);
      } else {
        console.log("Error:", error.message);
      }
    }
  };

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await axios.get(
          "https://serpapi.com/search?engine=google&q=weather%20in%20Bamenda&api_key=" + API_KEY
        );

        const data = res.data;
        const weatherData = data.answer_box;

        if (weatherData) {
          setWeather(weatherData);
        } else {
          console.log("No weather data found");
        }
      } catch (err) {
        console.error("Error fetching weather:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    fetchUserData();
  }, []);

  if (loading) return <ActivityIndicator size="large" color="orangered" style={{flex: 1}} />;

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1200&q=80' }}
      style={styles.background}
      blurRadius={2}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {name ? <Text style={styles.welcome}>Welcome, {name} 👋</Text> : null}

        {weather ? (
          <>
            <Text style={styles.city}>{weather.location}</Text>
            <Text style={styles.temp}>{weather.temperature}°{weather.unit}</Text>
            <Text style={styles.condition}>{weather.weather}</Text>

            <View style={styles.detailsBox}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Humidity</Text>
                <Text style={styles.detailValue}>{weather.humidity}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Wind</Text>
                <Text style={styles.detailValue}>{weather.wind}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Precipitation</Text>
                <Text style={styles.detailValue}>{weather.precipitation}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Condition</Text>
                <Text style={styles.detailValue}>{weather.weather}</Text>
              </View>
            </View>
          </>
        ) : (
          <Text style={{ color: 'white', textAlign: 'center' }}>No weather data available</Text>
        )}
      </ScrollView>
    </ImageBackground>
  );
}

const ORANGE = 'orangered';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  welcome: {
    fontSize: 24,
    color: 'white',
    fontWeight: "bold",
    marginBottom: 20,
  },
  city: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  temp: {
    fontSize: 44,
    fontWeight: 'bold',
    color: ORANGE,
    marginBottom: 8,
  },
  condition: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 24,
  },
  detailsBox: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 5,
  },
  detailValue: {
    color: ORANGE,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

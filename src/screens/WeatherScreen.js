import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

// 🔙 Fixed BackButton
const BackButton = ({ navigation }) => (
  <TouchableOpacity
    style={{
      position: 'absolute',
      top: 40,
      left: 20,
      backgroundColor: '#f44336',
      padding: 10,
      borderRadius: 5,
      width: 150,
      alignItems: 'center',
      zIndex: 10,
    }}
    onPress={() => navigation.goBack()}
  >
    <Text style={{ color: '#fff', fontSize: 16 }}>Back to Home</Text>
  </TouchableOpacity>
);

export default function WeatherScreen({ navigation }) {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    if (!city.trim()) return;

    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setWeather({ error: 'City not found' });
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const data = await res.json();

      if (data.current_weather) {
        setWeather({
          ...data.current_weather,
          name,
          country,
        });
      } else {
        setWeather({ error: 'No weather data available' });
      }
    } catch (err) {
      setWeather({ error: 'Error fetching data' });
    }
  };

  return (
    <View style={styles.container}>
      <BackButton navigation={navigation} />
      <Header title="Weather Info" />

      <TextInput
        style={styles.input}
        placeholder="Enter City Name"
        value={city}
        onChangeText={setCity}
      />

      <CustomButton title="Get Weather" onPress={fetchWeather} />

      {weather && weather.error && <Text style={styles.error}>{weather.error}</Text>}

      {weather && !weather.error && (
        <View style={styles.weatherBox}>
          <Text style={styles.city}>{weather.name}, {weather.country}</Text>
          <Text style={styles.temp}>{weather.temperature}°C</Text>
          <Text style={styles.details}>Wind: {weather.windspeed} km/h</Text>
          <Text style={styles.details}>Weather Code: {weather.weathercode}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 100, alignItems: 'center', backgroundColor: '#f5f5f5' }, // ⚡ paddingTop added
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 10,
    width: '80%',
    marginVertical: 15,
    backgroundColor: '#fff',
  },
  weatherBox: {
    marginTop: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 4,
    width: '80%',
  },
  city: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  temp: { fontSize: 26, color: '#2196F3', marginVertical: 8 },
  details: { fontSize: 16, color: '#555' },
  error: { color: 'red', marginTop: 20, fontSize: 16 },
});

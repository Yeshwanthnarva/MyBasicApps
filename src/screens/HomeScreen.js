import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function HomeScreen({ navigation }) {
  const apps = [
    { name: 'Calculator', screen: 'Calculator' },
    { name: 'To-Do List', screen: 'To-Do List' },
    { name: 'Weather Info', screen: 'Weather Info' },
    { name: 'Tic-Tac-Toe', screen: 'Tic-Tac-Toe' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Mini Apps</Text>
      {apps.map((app) => (
        <CustomButton
          key={app.screen}
          title={app.name}
          onPress={() => navigation.navigate(app.screen)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  title: { fontSize:28, fontWeight:'bold', marginBottom:30 },
});

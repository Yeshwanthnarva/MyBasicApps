import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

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

export default function CalculatorScreen({ navigation }) {
  const [input, setInput] = useState('');

  const handlePress = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput('');
  };

  const handleEqual = () => {
    try {
      const result = eval(input); // simple calculation
      setInput(result.toString());
    } catch (err) {
      setInput('Error');
    }
  };

  const buttons = [
    ['7','8','9','/'],
    ['4','5','6','*'],
    ['1','2','3','-'],
    ['0','.','=','+'],
  ];

  return (
    <View style={styles.container}>
      <BackButton navigation={navigation} />

      <Text style={styles.title}>Calculator</Text>
      <View style={styles.display}>
        <Text style={styles.displayText}>{input}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={styles.button}
                onPress={() => {
                  if (btn === '=') handleEqual();
                  else handlePress(btn);
                }}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
        <TouchableOpacity style={[styles.button, {backgroundColor:'#f44336'}]} onPress={handleClear}>
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems:'center', paddingTop:100, backgroundColor:'#fff', paddingHorizontal:20 }, // ⚡ paddingTop added
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 20 },
  display: { width:'100%', height: 80, backgroundColor:'#eee', justifyContent:'center', alignItems:'flex-end', padding:10, borderRadius:5, marginBottom:20 },
  displayText: { fontSize:32 },
  buttonsContainer: { width:'100%' },
  row: { flexDirection:'row', justifyContent:'space-between', marginBottom:10 },
  button: { flex:1, margin:5, backgroundColor:'#2196F3', justifyContent:'center', alignItems:'center', height:60, borderRadius:5 },
  buttonText: { fontSize:24, color:'#fff' },
});

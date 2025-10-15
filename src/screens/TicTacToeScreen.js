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

export default function TicTacToeScreen({ navigation }) {
  const [board, setBoard] = useState(Array(9).fill(''));
  const [turn, setTurn] = useState('X');
  const [winner, setWinner] = useState(null);

  const checkWinner = (b) => {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    for(let line of lines){
      const [a,bIndex,c] = line;
      if(b[a] && b[a] === b[bIndex] && b[a] === b[c]){
        return b[a];
      }
    }
    return b.includes('') ? null : 'Draw';
  }

  const handlePress = (index) => {
    if(board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);
    const win = checkWinner(newBoard);
    if(win) setWinner(win);
    setTurn(turn === 'X' ? 'O' : 'X');
  }

  const resetGame = () => {
    setBoard(Array(9).fill(''));
    setTurn('X');
    setWinner(null);
  }

  return (
    <View style={styles.container}>
      <BackButton navigation={navigation} />

      <Text style={styles.title}>Tic-Tac-Toe</Text>
      <View style={styles.board}>
        {board.map((cell,i) => (
          <TouchableOpacity key={i} style={styles.cell} onPress={() => handlePress(i)}>
            <Text style={styles.cellText}>{cell}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {winner && <Text style={styles.winner}>{winner === 'Draw' ? "It's a Draw!" : winner + ' Wins!'}</Text>}
      <TouchableOpacity style={styles.button} onPress={resetGame}>
        <Text style={styles.buttonText}>Restart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, alignItems:'center', paddingTop:100, backgroundColor:'#fff'}, // ⚡ paddingTop added
  title:{fontSize:24,fontWeight:'bold',marginBottom:20},
  board:{width:300,height:300,flexDirection:'row',flexWrap:'wrap'},
  cell:{width:'33.33%',height:'33.33%',borderWidth:1,alignItems:'center',justifyContent:'center'},
  cellText:{fontSize:32},
  winner:{fontSize:20,margin:20,color:'green'},
  button:{backgroundColor:'#2196F3',padding:10,borderRadius:5,marginTop:10},
  buttonText:{color:'#fff'}
});

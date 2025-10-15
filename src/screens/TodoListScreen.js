import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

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

export default function TodoListScreen({ navigation }) {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== '') {
      setTasks([{ id: Date.now().toString(), text: task, done: false }, ...tasks]);
      setTask('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <View style={styles.container}>
      <BackButton navigation={navigation} />

      <Text style={styles.title}>To-Do List</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Task"
        value={task}
        onChangeText={setTask}
      />

      <TouchableOpacity style={styles.addButton} onPress={addTask}>
        <Text style={styles.addButtonText}>Add Task</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskRow}>
            <TouchableOpacity onPress={() => toggleTask(item.id)}>
              <Text style={[styles.taskText, item.done && styles.done]}>{item.text}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 100, paddingHorizontal: 20, backgroundColor: '#fff' }, // ⚡ paddingTop added
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  addButton: { backgroundColor: '#2196F3', padding: 10, alignItems: 'center', borderRadius: 5, marginBottom: 10 },
  addButtonText: { color: '#fff', fontSize: 18 },
  taskRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, borderBottomWidth: 1, borderColor: '#ccc' },
  taskText: { fontSize: 18 },
  done: { textDecorationLine: 'line-through', color: '#999' },
  deleteText: { color: 'red' },
});

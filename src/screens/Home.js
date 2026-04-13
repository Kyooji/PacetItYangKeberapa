import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Data dummy untuk tes UI Task Breakdown
const dummyTasks = [
  { id: '1', title: 'Bab 1: Revisi Latar Belakang', priority: 'Tinggi', isCompleted: false },
  { id: '2', title: 'Cari Jurnal Referensi', priority: 'Sedang', isCompleted: false },
  { id: '3', title: 'Bikin Mockup Figma', priority: 'Tinggi', isCompleted: true },
];

const HomeScreen = () => {
  const renderTask = ({ item }) => (
    <TouchableOpacity style={[styles.taskCard, item.isCompleted && styles.taskCompleted]}>
      <View style={styles.taskInfo}>
        <Icon 
          name={item.isCompleted ? "check-circle" : "checkbox-blank-circle-outline"} 
          size={24} 
          color={item.isCompleted ? "#4CAF50" : "#757575"} 
        />
        <Text style={[styles.taskTitle, item.isCompleted && styles.taskTitleCompleted]}>
          {item.title}
        </Text>
      </View>
      <View style={[styles.priorityBadge, { backgroundColor: item.priority === 'Tinggi' ? '#FFEbee' : '#E3F2FD' }]}>
        <Text style={[styles.priorityText, { color: item.priority === 'Tinggi' ? '#F44336' : '#2196F3' }]}>
          {item.priority}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Halo, Hery! 👋</Text>
          <Text style={styles.subtitle}>Yuk, fokus selesaikan hari ini.</Text>
        </View>
        
        {/* Streak Badge */}
        <View style={styles.streakBadge}>
          <Icon name="fire" size={20} color="#FF9800" />
          <Text style={styles.streakText}>3 Hari</Text>
        </View>
      </View>

      {/* Task List Section */}
      <View style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Tugas Harianmu</Text>
        <FlatList
          data={dummyTasks}
          keyExtractor={item => item.id}
          renderItem={renderTask}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Floating Action Button (FAB) untuk tambah tugas */}
      <TouchableOpacity style={styles.fab}>
        <Icon name="plus" size={30} color="#FFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA', // Warna background yang soft agar mata tidak lelah
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  streakText: {
    marginLeft: 4,
    fontWeight: 'bold',
    color: '#FF9800',
  },
  listContainer: {
    flex: 1,
    padding: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  taskCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2, // Shadow untuk Android
    shadowColor: '#000', // Shadow untuk iOS
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  taskCompleted: {
    opacity: 0.6,
  },
  taskInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskTitle: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 30,
    backgroundColor: '#4CAF50',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
  },
});

export default HomeScreen;
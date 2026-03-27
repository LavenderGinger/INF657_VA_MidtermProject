import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import taskData from './TaskData';
import Card from '../Shared/Card';
import { useNavigation } from '@react-navigation/native';
import { Swipeable } from 'react-native-gesture-handler';

const TaskList = ({ tasks, toggleTask, deleteTask }) => {
  const navigation = useNavigation();
  const renderRightActions = (item) => {
    return (
      <TouchableOpacity
        style={styles.deleteAction}
        onPress={() => {
          /*Confirmation before deleting the task*/
          Alert.alert('Delete Task', 'Are you 101% sure you want to delete this task?', [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: () => {
                console.log('Deleting task:', item.id);
                deleteTask(item.id);
              },
            },
          ]);
        }}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    );
  };

  const renderTaskItem = ({ item }) => (
    <Swipeable renderRightActions={() => renderRightActions(item)}>
      <TouchableOpacity
        style={styles.touchable}
        onPress={() => {
          console.log('Task tapped:', item.id);
          navigation.navigate('TaskDetails', { task: item });
        }}
      >
        <Card>
          <View style={styles.taskContent}>
            <Image source={item.image} style={styles.image} />
            <Text style={[styles.title, item.completed && styles.completedTitle]}>
              {item.title}
            </Text>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.category}>Category: {item.category}</Text>
            <TouchableOpacity
              style={[styles.completeButton, item.completed && styles.completedButton]}
              onPress={() => toggleTask(item.id)}
            >
              <Text style={styles.completeButtonText}>
                {item.completed ? 'Done' : 'Tap to Mark as Completed'}
              </Text>
            </TouchableOpacity>
          </View>
        </Card>
      </TouchableOpacity>
    </Swipeable>
  );

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderTaskItem}
      extraData={tasks}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  touchable: {
    marginBottom: 15,
  },
  taskContent: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#071c83',
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#061169',
    opacity: 0.4,
  },
  description: {
    fontSize: 14,
    color: '#1d1d2a',
    marginBottom: 6,
    lineHeight: 20,
  },
  category: {
    fontSize: 13,
    color: '#3a3a55',
    marginBottom: 10,
    fontWeight: '600',
  },
  completeButton: {
    backgroundColor: '#00c3e5',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    alignSelf: 'flex-start',
  },
  completedButton: {
    backgroundColor: '#4ac3a7',
  },
  completeButtonText: {
    color: '#041359',
    fontSize: 12,
    fontWeight: 'bold',
  },
  deleteAction: {
    backgroundColor: '#2851d6',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    marginTop: 10,
    marginBottom: 35,
    borderRadius: 35,
  },
  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default TaskList;
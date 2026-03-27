import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React, { useState } from 'react';
import Header from './Header'
import Profile from './Profile';
import GreetingButton from './GreetingButton';
import TaskList from './components/Task/TaskList';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TaskDetails from './components/Task/TaskDetails';
import taskData from './components/Task/TaskData';
import AddTask from './components/Task/NewTask';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator();

export default function App() {
  const [tasks, setTasks] = useState(taskData.map(task => ({ ...task, completed: false })));

  const toggleTask = (taskId) => {
    console.log('Toggling task with id:', taskId);
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const addTask = (newTask) => {
    console.log('Adding new task:', newTask);
    setTasks(prevTasks => [
      {
        ...newTask,
        id: Date.now().toString(),
        completed: false,
      },
      ...prevTasks,
    ]);
  };

  const deleteTask = (taskId) => {
    console.log('Deleting task with id:', taskId);
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  return (
    <GestureHandlerRootView style={{ flex: 1}}>
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home">
              {({ navigation }) => (
                <View style={styles.container}>
                  <Header />
                  <Profile image={require('./assets/profile.png')} />
                  <Text
                    style={styles.addTaskLink}
                    onPress={() => navigation.navigate('AddTask')}
                  >
                    + Add New Task
                  </Text>

                  <Text style={styles.sectionTitle}>My Tasks</Text>
                  <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
                </View>
              )}
            </Stack.Screen>

            <Stack.Screen name="AddTask">
              {({ navigation }) => (
                <AddTask
                  onAddTask={addTask}
                  onGoBack={() => navigation.goBack()}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="TaskDetails" component={TaskDetails} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#91d7f3',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0e0d1e',
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  addTaskLink: {
    backgroundColor: '#1f2489',
    color: 'cyan',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    paddingHorizontal: 35,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 25,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
});
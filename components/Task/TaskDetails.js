import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import Card from '../Shared/Card';

const TaskDetails = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { task } = route.params;

  console.log('Task received in TaskDetails:', task);

  return (
    <View style={styles.container}>
      <Card>
        <Image source={task.image} style={styles.image} />
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.description}>{task.description}</Text>
        <Text style={styles.label}>Category</Text>
        <Text style={styles.detailText}>{task.category}</Text>
        <Text style={styles.label}>Date & Time</Text>
        <Text style={styles.detailText}>{task.dateTime}</Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back to Tasks</Text>
        </TouchableOpacity>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#91d7f3',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0f186c',
  },
  description: {
    fontSize: 16,
    color: '#272732',
    lineHeight: 22,
    marginBottom: 8,
  },
  backButton: {
    backgroundColor: '#1f2489',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'cyan',
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2489',
    marginTop: 10,
    marginBottom: 4,
  },
  detailText: {
    fontSize: 16,
    color: '#272732',
    marginBottom: 8,
  },
});

export default TaskDetails;
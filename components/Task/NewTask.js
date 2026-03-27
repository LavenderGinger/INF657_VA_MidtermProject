import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DropDownPicker from 'react-native-dropdown-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Card from '../Shared/Card';

const AddTask = ({ onAddTask, onGoBack }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState(null);
  const [items, setItems] = useState([
    /*Includes the available labels*/
    { label: 'Home', value: 'Home' },
    { label: 'Work', value: 'Work' },
    { label: 'Errands', value: 'Errands' },
    { label: 'School', value: 'School' },
    { label: 'Other', value: 'Other' },
  ]);
  /*Date and time pickers*/
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickerMode, setPickerMode] = useState('date');

  const showDate = () => {
    setPickerMode('date');
    setShowDatePicker(true);
  };

  const showTime = () => {
    setPickerMode('time');
    setShowDatePicker(true);
  };

  const handleChange = (event, selectedDate) => {
    if (event?.type === 'dismissed') {
      setShowDatePicker(false);
      return;
    }
    if (selectedDate) {
      setDate(selectedDate);
    }
    setShowDatePicker(false);
  };

  const handleSubmit = () => {
    if (title && description && category && date) {
      const newTask = {
        title,
        description,
        category,
        dateTime: date.toLocaleString(),
        image: require('../../assets/taskimage.png'),
      };

      console.log('New task created:', newTask);
      onAddTask(newTask);
      setTitle('');
      setDescription('');
      setCategory(null);
      setDate(new Date());
      onGoBack();
    } else {
      Alert.alert('Please fill in all fields.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Card>
          <Text style={styles.title}>Create Task</Text>
          <TextInput
            style={styles.input}
            placeholder="Task Title"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Task Description"
            value={description}
            onChangeText={setDescription}
            multiline
          />
          <View style={styles.dropdownWrapper}>
            <DropDownPicker
              open={open}
              value={category}
              items={items}
              setOpen={setOpen}
              setValue={setCategory}
              setItems={setItems}
              placeholder="Task Category"
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
            />
          </View>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={showDate}
            activeOpacity={0.8}
          >
            <Text style={styles.dateButtonText}>Select Date</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={showTime}
            activeOpacity={0.8}
          >
            <Text style={styles.dateButtonText}>Select Time</Text>
          </TouchableOpacity>
          <Text style={styles.selectedDate}>
            Selected: {date ? date.toLocaleString() : 'None'}
          </Text>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode={pickerMode}
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleChange}
            />
          )}

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Add Task</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={onGoBack}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </Card>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#91d7f3',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#91d7f3',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f186c',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#b3c8ff',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  dropdownWrapper: {
    zIndex: 1000,
    marginBottom: 12,
  },
  dropdown: {
    borderColor: '#b3c8ff',
  },
  dropdownContainer: {
    borderColor: '#b3c8ff',
  },
  dateButton: {
    backgroundColor: '#1f2489',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  dateButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  selectedDate: {
    marginTop: 10,
    color: '#272732',
    fontSize: 14,
  },
  submitButton: {
    backgroundColor: '#00c3e5',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  submitButtonText: {
    color: '#041359',
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelButtonText: {
    color: '#1f2489',
    fontWeight: 'bold',
  },
});

export default AddTask;
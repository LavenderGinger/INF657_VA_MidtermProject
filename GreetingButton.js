/*The greeting button won't be used in this project*/
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const GreetingButton = ({ onToggleGreeting }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onToggleGreeting}>
      <Text style={styles.buttonText}>Change Greeting</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1f2489',
    paddingHorizontal: 35,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: 'cyan',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default GreetingButton;
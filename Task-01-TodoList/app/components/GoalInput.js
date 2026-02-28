/**
 * GoalInput.js - Goal Input Component
 *
 * This component renders the text input field and the "Add Goal"
 * button. It receives the current input text, a handler for text
 * changes, and a handler for the button press from the parent.
 *
 * Props:
 *   - enteredGoal (string):         The current value of the text input
 *   - onChangeText (function):      Callback when input text changes
 *   - onAddGoal (function):         Callback when "Add Goal" button is pressed
 */

import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Colors from '../styles/colors';

const GoalInput = ({ enteredGoal, onChangeText, onAddGoal }) => {
  return (
    <View style={styles.inputContainer}>
      {/* Text Input for entering a goal title */}
      <TextInput
        style={styles.textInput}
        placeholder="Enter your goal..."
        placeholderTextColor={Colors.textSecondary}
        value={enteredGoal}
        onChangeText={onChangeText}
      />

      {/* Add Goal Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddGoal}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>+ Add Goal</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  // Container that holds the input field and button side by side
  inputContainer: {
    flexDirection: 'row',         // Horizontal layout
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },

  // Text input field styling
  textInput: {
    flex: 1,                       // Take up remaining space
    height: 50,
    backgroundColor: Colors.inputBg,
    borderRadius: 14,
    paddingHorizontal: 18,
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Colors.textPrimary,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginRight: 12,               // Space between input and button
  },

  // "Add Goal" button styling
  addButton: {
    height: 50,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    // Shadow for iOS
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    // Shadow for Android
    elevation: 5,
  },

  // Button text styling
  addButtonText: {
    color: Colors.white,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 15,
  },
});

export default GoalInput;

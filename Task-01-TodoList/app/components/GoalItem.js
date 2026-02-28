/**
 * GoalItem.js - Reusable Goal Item Component
 *
 * This component renders a single goal in the FlatList.
 * It displays the goal text with a numbered indicator and
 * a delete button to remove the goal from the list.
 *
 * Props:
 *   - text (string):       The goal title text to display
 *   - index (number):      The position number of the goal (1-based)
 *   - onDelete (function): Callback function to delete this goal
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from '../styles/colors';

const GoalItem = ({ text, index, onDelete }) => {
  return (
    <View style={styles.goalItem}>
      {/* Left section: number badge + goal text */}
      <View style={styles.leftSection}>
        {/* Circular number indicator */}
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{index}</Text>
        </View>

        {/* Goal title text */}
        <Text style={styles.goalText} numberOfLines={2}>
          {text}
        </Text>
      </View>

      {/* Delete button (✕) to remove the goal */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={onDelete}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  // Card container for each goal item
  goalItem: {
    flexDirection: 'row',          // Layout: horizontal (text + delete button)
    alignItems: 'center',          // Vertically center items
    justifyContent: 'space-between', // Push delete button to the right
    backgroundColor: Colors.card,  // White card background
    padding: 16,
    marginVertical: 6,             // Vertical spacing between cards
    marginHorizontal: 20,          // Horizontal margin from screen edges
    borderRadius: 14,              // Rounded corners
    // Shadow for iOS
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    // Shadow for Android
    elevation: 3,
  },

  // Container for number badge + text (left side)
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,                       // Take up remaining space
    marginRight: 10,
  },

  // Circular badge showing the goal number
  numberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,              // Makes it circular
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  // Number text inside the badge
  numberText: {
    color: Colors.white,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },

  // Goal title text
  goalText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: Colors.textPrimary,
    flex: 1,                       // Allow text to wrap
  },

  // Delete button (circular red button)
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Delete button "✕" text
  deleteText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default GoalItem;

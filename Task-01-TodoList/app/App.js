/**
 * App.js - Main Entry Point for the To-Do List App
 *
 * This is the root component of the application.
 * It manages two pieces of state:
 *   1) enteredGoal - the current text in the input field
 *   2) goals       - the array of goals added by the user
 *
 * It loads custom Poppins fonts using expo-font, then renders:
 *   - A styled header with the app title
 *   - A GoalInput component (text input + add button)
 *   - A FlatList that renders GoalItem components
 *
 * Key Concepts Used:
 *   - Functional Components
 *   - React Hooks: useState, useCallback
 *   - Custom Fonts with expo-font
 *   - FlatList for efficient scrollable lists
 *   - Reusable child components (GoalInput, GoalItem)
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import GoalInput from './components/GoalInput';
import GoalItem from './components/GoalItem';
import Colors from './styles/colors';

// Prevent the splash screen from auto-hiding so we can
// wait until custom fonts are loaded before showing the app.
SplashScreen.preventAutoHideAsync();

export default function App() {
  // -------------------------------------------------------
  // STATE 1: Stores the current text typed in the input field
  // -------------------------------------------------------
  const [enteredGoal, setEnteredGoal] = useState('');

  // -------------------------------------------------------
  // STATE 2: Stores the list of goals (array of objects)
  // Each goal has a unique 'id' and a 'text' value.
  // -------------------------------------------------------
  const [goals, setGoals] = useState([]);

  // -------------------------------------------------------
  // Load Custom Fonts (Poppins) using expo-font
  // useFonts returns [fontsLoaded, fontError]
  // -------------------------------------------------------
  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
    'Poppins-SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
    'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
  });

  // Once fonts are loaded (or failed), hide the splash screen
  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // -------------------------------------------------------
  // FUNCTION: Handles the "Add Goal" button press
  // - Validates that the input is not empty
  // - Adds a new goal object to the goals array
  // - Clears the input field after adding
  // -------------------------------------------------------
  const addGoalHandler = () => {
    // Don't add empty goals
    if (enteredGoal.trim().length === 0) {
      Alert.alert('Oops!', 'Please enter a goal before adding.');
      return;
    }

    // Add the new goal to the goals array using the updater form
    // This ensures we always work with the latest state
    setGoals((currentGoals) => [
      ...currentGoals,
      {
        id: Math.random().toString(),  // Unique ID for FlatList key
        text: enteredGoal.trim(),      // The goal text
      },
    ]);

    // Clear the input field after adding
    setEnteredGoal('');
  };

  // -------------------------------------------------------
  // FUNCTION: Removes a goal by its unique ID
  // Filters out the goal that matches the given id
  // -------------------------------------------------------
  const deleteGoalHandler = (goalId) => {
    setGoals((currentGoals) =>
      currentGoals.filter((goal) => goal.id !== goalId)
    );
  };

  // -------------------------------------------------------
  // Wait for fonts to load before rendering the app
  // -------------------------------------------------------
  if (!fontsLoaded && !fontError) {
    return null; // Show nothing while fonts are loading
  }

  // -------------------------------------------------------
  // RENDER: Main App Layout
  // -------------------------------------------------------
  return (
    <SafeAreaView style={styles.safeArea} onLayout={onLayoutRootView}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.primary}
      />

      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* ====== HEADER SECTION ====== */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>📋</Text>
          <Text style={styles.headerTitle}>My Goals</Text>
          <Text style={styles.headerSubtitle}>
            {goals.length === 0
              ? 'Start adding your goals below!'
              : `You have ${goals.length} goal${goals.length !== 1 ? 's' : ''}`}
          </Text>
        </View>

        {/* ====== INPUT SECTION ====== */}
        {/* GoalInput handles the text input and Add button */}
        <GoalInput
          enteredGoal={enteredGoal}
          onChangeText={setEnteredGoal}
          onAddGoal={addGoalHandler}
        />

        {/* ====== GOAL LIST SECTION ====== */}
        {/* FlatList renders the list of goals efficiently */}
        <View style={styles.listContainer}>
          <FlatList
            data={goals}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <GoalItem
                text={item.text}
                index={index + 1}
                onDelete={() => deleteGoalHandler(item.id)}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              goals.length === 0
                ? styles.emptyListContent
                : styles.listContent
            }
            ListEmptyComponent={
              // Show a friendly message when there are no goals
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>🎯</Text>
                <Text style={styles.emptyText}>No goals yet!</Text>
                <Text style={styles.emptySubText}>
                  Type a goal above and tap "Add Goal"
                </Text>
              </View>
            }
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// -------------------------------------------------------
// STYLES
// -------------------------------------------------------
const styles = StyleSheet.create({
  // SafeAreaView to handle notch / status bar
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primary, // Matches header color
  },

  // Main screen container
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // ---- Header Styles ----
  header: {
    backgroundColor: Colors.primary,
    paddingTop: Platform.OS === 'android' ? 48 : 16,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    // Shadow
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  headerEmoji: {
    fontSize: 32,
    marginBottom: 6,
  },

  headerTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: Colors.white,
  },

  headerSubtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 2,
  },

  // ---- List Styles ----
  listContainer: {
    flex: 1, // Takes remaining vertical space
  },

  listContent: {
    paddingTop: 4,
    paddingBottom: 24,
  },

  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  // ---- Empty State Styles ----
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },

  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },

  emptyText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: Colors.textSecondary,
  },

  emptySubText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});

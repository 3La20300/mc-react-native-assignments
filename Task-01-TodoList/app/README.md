# 📋 To-Do List App — React Native + Expo

A simple, elegant To-Do List application built with **React Native** and **Expo**.  
Created as part of the Mobile Computing course (Task 01).

---

## 📸 Features

- ✅ Add goals via text input + button
- ✅ View all goals in a scrollable FlatList
- ✅ Delete goals with a tap
- ✅ Empty state placeholder when no goals exist
- ✅ Custom font (Poppins) loaded via `expo-font`
- ✅ Consistent color palette throughout the app
- ✅ Clean, beginner-friendly code with comments

---

## 🗂️ Project Structure

```
Task-01-TodoList/
  app/
    App.js                  ← Main entry point
    components/
      GoalInput.js          ← Text input + Add button component
      GoalItem.js           ← Single goal card component (reusable)
    styles/
      colors.js             ← Centralized color palette
    assets/
      fonts/
        Poppins-Regular.ttf
        Poppins-SemiBold.ttf
        Poppins-Bold.ttf
      images/                ← App icons & splash screen
    app.json                 ← Expo configuration
    package.json             ← Dependencies
```

---

## 🚀 Step-by-Step Setup Instructions

### Prerequisites

- **Node.js** (v18 or later) — [Download](https://nodejs.org/)
- **Expo CLI** — Installed globally: `npm install -g expo-cli`
- **Expo Go** app on your phone — [Android](https://play.google.com/store/apps/details?id=host.exp.exponent) | [iOS](https://apps.apple.com/app/expo-go/id982107779)

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd Task-01-TodoList/app
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start the Expo Development Server

```bash
npx expo start
```

### Step 4: Run the App

- **On your phone**: Scan the QR code shown in the terminal using the **Expo Go** app
- **Android emulator**: Press `a` in the terminal
- **iOS simulator** (macOS only): Press `i` in the terminal
- **Web browser**: Press `w` in the terminal

---

## 🎨 Color Palette Used

| Color           | Hex Code    | Usage                          |
| --------------- | ----------- | ------------------------------ |
| Primary         | `#5B67CA`   | Header, buttons, accents       |
| Primary Dark    | `#4A55B0`   | Button pressed states          |
| Accent          | `#43C0B4`   | Highlights                     |
| Background      | `#F0F3FF`   | App background                 |
| Card            | `#FFFFFF`   | Goal item cards                |
| Text Primary    | `#25335F`   | Main text (headings, goals)    |
| Text Secondary  | `#8E99BC`   | Subtitles, hints, placeholders |
| Danger          | `#E84C6A`   | Delete button                  |
| Border          | `#E2E6F5`   | Input field border             |
| Input Bg        | `#F7F8FC`   | Input field background         |

---

## 🔤 Font Used

**Poppins** (Google Fonts) — loaded using `expo-font`

- `Poppins-Regular` — Body text, input fields
- `Poppins-SemiBold` — Buttons, goal numbers
- `Poppins-Bold` — Header title

---

## 🧩 Key Concepts & Techniques

| Concept                | Where Used                   |
| ---------------------- | ---------------------------- |
| Functional Components  | App.js, GoalItem, GoalInput  |
| `useState` Hook        | Input text state, Goals list |
| `FlatList`             | Rendering the list of goals  |
| `expo-font`            | Custom Poppins font loading  |
| Reusable Components    | GoalItem, GoalInput          |
| Props                  | Passing data to child components |

---

## 📱 Expo Snack Compatible Version

To run this project in Expo Snack (browser-based):

1. Go to [snack.expo.dev](https://snack.expo.dev)
2. Create a new Snack
3. Copy the contents of `App.js`, `components/`, and `styles/` into the Snack editor
4. Upload the font files to the `assets/fonts/` folder in Snack
5. The code is fully compatible — no extra libraries needed

---

## 📝 Technical Notes

- **Two States Used**:
  1. `enteredGoal` — tracks the current input text
  2. `goals` — stores the array of goal objects `{ id, text }`
- **One Handler Function**: `addGoalHandler()` validates input and adds goals
- **FlatList** is used (not ScrollView) for efficient rendering of large lists
- **No unnecessary libraries** — only `expo`, `expo-font`, `expo-splash-screen`, `react`, `react-native`

---

## 📄 License

This project is for educational purposes — Mobile Computing Course, Task 01.

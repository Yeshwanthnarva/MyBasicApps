# 📱 My Mini Apps Project

This React Native project is a **collection of small utility apps** built using **React Native** and **Expo**.  
It includes 4 mini-apps:
- 🧮 **Calculator**
- 📝 **To-Do List**
- 🌤️ **Weather Info**
- ❌⭕ **Tic-Tac-Toe Game**

---

## 🚀 Features

✅ Simple and clean UI using React Native components  
✅ Navigation handled with React Navigation  
✅ Each app is modular and reusable  
✅ Fully functional logic for all 4 apps  
✅ Works perfectly on Android and iOS via Expo  

---

## 🧠 How It Works

- The **Home Screen** lists all 4 mini apps.  
- Tap any button to open that screen.  
- Each app maintains its own state and logic.  
- A **custom Back button** navigates safely back to Home.

---

## 🏗️ Project Structure

MyBasicApps/
│
├── 📂 .expo/                      # Expo configuration files
├── 📂 assets/                     # App assets (images, icons, screenshots)
│   └── 📂 screenshots/            # Screenshots of each mini app
│       ├── AppHomeScreen.png
│       ├── CalculatorScreen.png
│       ├── TicTacToe.png
│       ├── ToDoList.png
│       └── WeatherInfo.png
│
├── 📂 node_modules/               # Installed dependencies
│
├── 📂 src/                        # Source code folder
│   ├── 📂 components/             # Reusable UI components
│   │   ├── CustomButton.js
│   │   └── Header.js
│   │
│   └── 📂 screens/                # All app screens
│       ├── HomeScreen.js          # Home screen (main menu)
│       ├── CalculatorScreen.js    # Calculator app
│       ├── TodoListScreen.js      # To-Do List app
│       ├── WeatherScreen.js       # Weather Info app
│       └── TicTacToeScreen.js     # Tic-Tac-Toe game
│
├── .gitignore                     # Files and folders ignored by Git
├── App.js                         # Main app file with navigation setup
├── app.json                       # App configuration for Expo
├── index.js                       # Entry point
├── package.json                   # Project dependencies and scripts
├── package-lock.json              # Dependency lock file
└── README.md                      # Project documentation

---


---

## ⚙️ Tech Stack

- React Native  
- Expo  
- React Navigation  
- JavaScript (ES6)

---

## 🧾 Installation

1️⃣ Clone the repository:
```bash
git clone https://github.com/Yeshwanthnarva/MyBasicApps.git

---

2️⃣ Go to the folder:

cd MyBasicApps


3️⃣ Install dependencies:

npm install


4️⃣ Start with Expo:

npx expo start

---

## 📸 Screenshots

| Home Screen | Calculator | To-Do List | Weather Info | Tic-Tac-Toe |
|--------------|-------------|-------------|---------------|--------------|
| ![Home](assets/screenshots/AppHomeScreen.png) 
| ![Calculator](assets/screenshots/CalculatorScreen.png) 
| ![ToDo](assets/screenshots/ToDoList.png) 
| ![Weather](assets/screenshots/WeatherInfo.png) 
| ![TicTacToe](assets/screenshots/TicTacToe.png) 

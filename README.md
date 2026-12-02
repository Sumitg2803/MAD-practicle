# MAD Practical Exam Solutions (React Native - Expo)

This repository contains all 18 React Native (Expo) practical exam solutions (`app1.js` to `app18.js`) along with the required setup and package installation commands.

To run any practical, copy the contents of the corresponding `app<N>.js` file into `App.js` in your Expo project and run `npx expo start`.

---

## Prerequisites (Node.js & Windows PowerShell)

1. Install **Node.js** (LTS) from https://nodejs.org/ (this includes `npm` and `npx`).
2. On Windows, if `npm` or `npx` is blocked by PowerShell script execution policy after installing Node.js, open PowerShell and run:
   ```powershell
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   ```

---

## Initial Practical Setup – React Native (Expo)

Assuming an empty folder is already open in VS Code, open its integrated terminal and execute:

### Step 1: Initialize Expo project in the current folder
```bash
npx create-expo-app@latest . --template blank
```

### Step 2: Install project dependencies
```bash
npm install
```

### Step 3: Start the Expo development server
```bash
npx expo start
```

### Run Application
1. Install **Expo Go** on your Android/iOS mobile.
2. Connect your laptop and mobile to the same Wi-Fi network.
3. Scan the QR code displayed in the terminal using Expo Go.
4. The application will open on your mobile.

---

## Additional Installations by Practical

Most practicals work out of the box with the base Expo template. Only the following practicals require additional package installations:

| Practical | File | Additional Installation Commands | Notes |
| :--- | :--- | :--- | :--- |
| **Practical 7** | `app7.js` | `npm install @react-navigation/native`<br>`npm install @react-navigation/bottom-tabs`<br>`npx expo install react-native-screens react-native-safe-area-context` | Required for Bottom Tab Navigator. |
| **Practical 8** | `app8.js` | `npm install @react-navigation/native-stack` | Assumes Practical 7 packages (`@react-navigation/native`, `react-native-screens`, `react-native-safe-area-context`) are already installed. If starting fresh, install those too. |
| **Practical 15** | `app15.js` | `npx expo install @react-native-async-storage/async-storage` | Required for `AsyncStorage`. |
| **Practical 16** | `app16.js` | *(Same as Practical 15)* | Uses `@react-native-async-storage/async-storage` installed in Practical 15. |
| **Practical 17** | `app17.js` | `npx expo install expo-camera` | Required for `CameraView` and `useCameraPermissions`. |
| **Practical 18** | `app18.js` | *(Same as Practical 17)* | Uses `expo-camera` installed in Practical 17. |

> **Practicals 1–6 and 9–14** (`app1.js`–`app6.js`, `app9.js`–`app14.js`) require **no additional installations**.

---

## Quick Copy-Paste Commands

### Practical 7 (Bottom Tab Navigation)
```bash
npm install @react-navigation/native
npm install @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
```

### Practical 8 (Stack Navigation)
```bash
npm install @react-navigation/native-stack
```
*(If starting from a fresh project without Practical 7, also run `npm install @react-navigation/native` and `npx expo install react-native-screens react-native-safe-area-context`.)*

### Practical 15 & 16 (AsyncStorage)
```bash
npx expo install @react-native-async-storage/async-storage
```

### Practical 17 & 18 (Expo Camera)
```bash
npx expo install expo-camera
```

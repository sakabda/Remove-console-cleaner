<div align="center">

# 🧹 Smart Console Cleaner

**A Visual Studio Code Extension to instantly remove `console.log` statements from your code.**

[![Version](https://img.shields.io/badge/version-0.0.1-blue.svg)](https://www.npmjs.com/package/smart-console-cleaner)
[![VS Code](https://img.shields.io/badge/VS%20Code-v1.110.0+-blueviolet.svg)](https://code.visualstudio.com/)
[![Node.js](https://img.shields.io/badge/Node.js-required-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-MIT-orange.svg)](#)
[![npm](https://img.shields.io/badge/npm-smart--console--cleaner-red.svg)](https://www.npmjs.com/package/smart-console-cleaner)

Clean debugging logs before pushing to production — in just one command.

</div>

---

## 📖 Overview

**Smart Console Cleaner** helps developers quickly remove all `console.log` statements from their JavaScript and TypeScript projects. No more manually hunting through files before committing your code!

---

## ✨ Features

| Feature | Description |
|---|---|
| ⚡ **Instant Removal** | Removes all `console.log` statements in one click |
| 🎯 **Command Palette** | Accessible via `Ctrl + Shift + P` |
| 🪶 **Lightweight** | Minimal footprint, maximum speed |
| 🔧 **JS / TS Support** | Works seamlessly with JavaScript & TypeScript |

---

## 📦 Install from npm

```bash
npm install smart-console-cleaner
```

🔗 **NPM Package:** [https://www.npmjs.com/package/smart-console-cleaner](https://www.npmjs.com/package/smart-console-cleaner)

---

## 🚀 Installation & Usage

> ⚠️ **Note:** This extension is **not yet published** on the VS Code Marketplace.
> You need to run it locally in **Extension Development Mode**.

### Step 1 — Clone the Repository

```bash
git clone <your-repository-url>
cd smart-console-cleaner
```

### Step 2 — Install Dependencies

```bash
npm install
```

### Step 3 — Launch the Extension

1. Open the project folder in **Visual Studio Code**
2. Press **`F5`**
3. A new **Extension Development Host** window will open automatically

### Step 4 — Run the Command

1. Open any JavaScript or TypeScript file
2. Open the Command Palette:

```
Ctrl + Shift + P
```

3. Type and search for:

```
Smart Console Cleaner
```

4. Press **Enter** or click the command

> ✅ All `console.log` statements will be automatically removed from your file!

---

## 💡 Example

### 🔴 Before Cleaning

```js
console.log("User data:", user);

function test() {
  console.log("Testing...");
}
```

### 🟢 After Cleaning

```js
function test() {

}
```

---

## 🛠️ Requirements

- **Visual Studio Code** `v1.110.0` or higher
- **Node.js** installed on your machine

---

## ⚠️ Known Issues

The current version supports removal of **only** the following statement:

```js
console.log()
```

The following console methods are **not yet supported** in `v0.0.1`:

```js
console.error()
console.warn()
console.debug()
```

> 🔔 Support for additional console methods is planned for a future release.

---

## 📋 Release Notes

### `v0.0.1` — Initial Release

- ✅ Remove all `console.log` statements via Command Palette

---

## 👤 Author

**Sakabda Das**
*Frontend Developer*

---

<div align="center">

Made with ❤️ to keep your code clean and production-ready.

</div>
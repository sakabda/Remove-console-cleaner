# Smart Console Cleaner

**Smart Console Cleaner** is a Visual Studio Code extension that helps developers quickly remove all `console.log` statements from their code.

It is useful when cleaning debugging logs before pushing code to production or committing to a repository.

---

## Features

- Remove all `console.log` statements instantly
- Simple command via Command Palette
- Lightweight and fast
- Works with JavaScript / TypeScript projects

---

## Installation & Usage

> ⚠️ This extension is **not published on the VS Code Marketplace**.
> You need to run it locally in **Extension Development Mode**.

### Step 1 — Download or Clone the Extension

```bash
git clone <your-repository-url>
cd smart-console-cleaner
```

### Step 2 — Install Dependencies

Run the following command inside the project folder:

```bash
npm install
```

### Step 3 — Run the Extension

1. Open the extension project in **Visual Studio Code**
2. Press `F5`
3. A new **Extension Development Host** window will open

### Step 4 — Run the Command

1. Open any project file
2. Press:

```
Ctrl + Shift + P
```

3. Search for:

```
Smart Console Cleaner
```

4. Click the command

The extension will automatically remove all `console.log` statements from your code.

---

## Example

### Before Cleaning

```js
console.log("User data:", user);

function test() {
  console.log("Testing...");
}
```

### After Cleaning

```js
function test() {

}
```

---

## Requirements

- Visual Studio Code **v1.110.0** or higher
- **Node.js** installed

---

## Known Issues

Current version removes only:

```js
console.log()
```

Other console methods like the following are **not yet supported**:

```js
console.error()
console.warn()
console.debug()
```

---

## Release Notes

### 0.0.1

- Initial release
- Remove all `console.log` statements using Command Palette

---

## Author

**Sakabda Das** — Frontend Developer
# 🎮 Tic Tac Toe – Ultimate Edition

A feature-rich, responsive Tic Tac Toe game built with **HTML, CSS, and Vanilla JavaScript**. Play against an intelligent AI, challenge a friend, customize your board, track your performance, and enjoy multiple game modes.

**No external dependencies · No database · No backend required for local gameplay · Offline PWA Support**

## ✨ Features

### 🎯 Game Modes
- **Play vs Computer:** Challenge AI opponents.
- **2 Players:** Play locally with a friend on the same device.
- **Easy AI:** Beginner-friendly opponent.
- **Medium AI:** Balanced gameplay.
- **Hard AI:** Advanced AI opponent.
- **4×4 Board:** Extended Tic Tac Toe gameplay.
- **5×5 Board:** A larger and more challenging board.
- **Challenge Mode:** Play with additional time-based challenges.

### 👤 Player Customization
- Set custom player names.
- Choose player avatars.
- Select X or O.
- Customize player identities and game preferences.

### 🏆 Game Experience
- Undo previous moves.
- Rematch and restart options.
- Game timer.
- Move tracking.
- Winning animations and celebration effects.
- Draw detection.
- Sound effects.
- Responsive game interface.

### 📊 Statistics & Performance
- Match history.
- Win, loss, and draw statistics.
- Win streak tracking.
- Best score tracking.
- Local leaderboard.
- Automatically saved game data.

### 🎨 Personalization
- Multiple professional themes.
- Board customization.
- Sound settings.
- Animation settings.
- Customizable gameplay experience.

### 📱 PWA & Offline Support
- Progressive Web App support.
- Installable on supported devices.
- Offline gameplay after required files are cached.
- Mobile, tablet, and desktop responsive design.
- Local data persistence.

### 💾 Data Management
- Automatic local data saving.
- Export game data.
- Import previously exported data.
- Match history and statistics stored locally.

## 📸 Screenshots

![Tic Tac Toe Screenshot](Screenshot%20of%20tic-tac-toe.png)

## ▶️ Play Online

Open `index.html` in your browser to start playing.

The project can also be hosted using **GitHub Pages**.

## 📲 Install as an App

1. Open the hosted website using a supported browser.
2. Use the browser's Install App option.
3. Install Tic Tac Toe on your device.
4. Launch it like a regular application.

**Note:** PWA installation and service worker functionality require HTTPS or localhost.

## 🌐 Offline Gameplay

Tic Tac Toe supports offline gameplay through its Service Worker.

1. Open the application online at least once.
2. Allow the required files to be cached.
3. Reopen the application without an internet connection.

Previously cached application files will remain available offline.

## 📡 Hotspot Multiplayer

Hotspot Multiplayer requires a Node.js server.

### Requirements
- Node.js 16+
- Two or more devices connected to the same Wi-Fi network or mobile hotspot.

### Setup

1. Enable the mobile hotspot on one device.
2. Connect the second device to the hotspot.
3. Run the server from the project directory:

```bash
node server.js
```

4. On the host device, open:

```text
http://localhost:3000
```

5. Select **Hotspot** mode.
6. Open the displayed Friends address on the second device.
7. Select **Hotspot** mode to join.

> The first two players receive X and O. Additional connected users can watch. If the Friends address displays `localhost`, use the host device's local network IP address instead.

**Note:** Hotspot Multiplayer requires the Node.js server and is separate from the backend-free local gameplay.

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Minimax AI
- LocalStorage
- Progressive Web App (PWA)
- Service Workers
- Node.js (Hotspot Multiplayer only)

## 📂 Project Structure

```text
tic-tac-toe-main/
│
├── index.html
├── style.css
├── manifest.webmanifest
├── icon.svg
├── sw.js
├── README.md
│
├── js/
│   ├── app.js
│   └── logic.js
│
├── package.json
├── server.js
├── LICENSE
└── .gitignore
```

## 🚀 Run Locally

### Option 1: Direct Browser

Open `index.html` in your browser.

### Option 2: Local Development Server

If Python is installed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Option 3: Node.js

```bash
node server.js
```

Then open:

```text
http://localhost:3000
```

## 🚀 Deploy to GitHub Pages

1. Upload the project files to your GitHub repository.
2. Open repository **Settings**.
3. Navigate to **Pages**.
4. Select the `main` branch.
5. Choose the `/ (root)` directory.
6. Save the settings.

Your game will be available at:

```text
https://your-username.github.io/your-repository/
```

## 📤 Push to GitHub

```bash
git init
git add .
git commit -m "Upgrade Tic Tac Toe to Ultimate Edition"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## 🔒 Privacy & Storage

- No database is required.
- Local gameplay data is stored in the browser.
- Match history and statistics remain on the local device.
- Export and import options allow users to manage their saved data.
- Hotspot Multiplayer uses a separate Node.js server.

## 📄 License

See the [LICENSE](LICENSE) file for license information.

---

**Built with ❤️ using HTML, CSS, and JavaScript.**

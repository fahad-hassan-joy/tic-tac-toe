# 🎮 Tic Tac Toe

HTML, CSS, and JavaScript Tic Tac Toe with a minimax AI (Easy, Medium, Hard), 2-player mode, hotspot multiplayer, scoreboard, animations, and sound. **No dependencies.**

## 📸 Screenshots
![Screenshot tic-tac-toe Screenshot 1](<Screenshot of Screenshot tic-tac-toe.png>)

## ▶️ Play
Open `index.html` for **vs Computer** and **2 Players**. These also work on GitHub Pages.

## 📡 Hotspot Multiplayer
Needs Node.js 16+ on one device (on Android: Termux, `pkg install nodejs`).
1. 📶 Turn on the hotspot and connect the second phone to it.
2. 💻 Run `node server.js` in this folder.
3. 🏠 On the host, open `http://localhost:3000` and tap **Hotspot**.
4. 📱 On the other phone, open the **"Friends"** address and tap **Hotspot**.

> 💡 The first two players get ❌ and ⭕; others watch. If the Friends address shows `localhost`, find the host's IP in its network settings.

## 🚀 Push to Git
    ```bash
git init
git add .
git commit -m "Tic Tac Toe"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main

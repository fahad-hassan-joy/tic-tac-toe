# 🎮 Tic Tac Toe

A browser Tic Tac Toe game built with **HTML**, **CSS**, and **Vanilla JavaScript** — featuring a **Minimax AI**, **pass-and-play**, and **real-time offline hotspot multiplayer** with zero frameworks or third-party packages.

## ✨ Key Features

- **Single Player:** **Easy**, **Medium**, and **Hard** AI difficulty levels powered by Minimax
- **Local 2 Players:** Take turns on a single device with pass-and-play support
- **Hotspot Multiplayer:** Real-time play across devices on the same local hotspot network with no internet required
- **Scoreboard:** Wins and draws tracking; local modes are saved in the browser (`localStorage`)
- **Interface:** Hand-drawn style SVG animations, winning line, sound toggle, and responsive layout
- **Accessibility:** Keyboard-usable buttons, live status text, and reduced-motion support

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Structure & UI** | HTML5 (`index.html`), CSS3 (`style.css`) |
| **Game Logic & AI** | Vanilla JavaScript (`js/logic.js`, `js/app.js`), Minimax algorithm |
| **Hotspot Multiplayer** | Node.js 16+ (`server.js`), HTTP `POST /move`, Server-Sent Events (SSE) |
| **Shared Rules** | `js/logic.js` shared across browser and Node.js server |

## 🚀 Quick Start

- **Single device:** Open `index.html` directly in a modern browser
- **Hotspot mode:** Ensure **Node.js 16+** is installed, run `node server.js`, and open `http://localhost:3000`

### Playing Over a Hotspot

Only **one device (the host)** runs the server; the other device only needs a browser.

1. **Prepare the host:**
   - **Laptop:** Install Node.js 16+ and copy the project folder to it
   - **Android:** Install Termux, run `pkg install nodejs`, and move into the project folder
2. **Connect the devices:** Turn on a hotspot and connect the other device to it (either device can host; mobile data is not needed)
3. **Start the server on the host:** Run `node server.js` and check the printed URLs (`http://localhost:3000` for this device and `http://192.168.x.x:3000` for friends)
4. **Join:** Host opens the local address and taps **Hotspot**, friend opens the `192.168.x.x:3000` address and taps **Hotspot** (first joiner is **X**, second is **O**, and later visitors watch)

### How It Works & AI

- **Hotspot sync:** Player browsers send `POST /move` to `server.js`, which validates turns and moves using the shared `js/logic.js` rules and pushes updates via **Server-Sent Events**
- **Minimax AI:** Searches full continuations assuming optimal opponent play — win scores `10 - depth`, loss scores `depth - 10`, and draw scores `0` (no pruning needed for Tic Tac Toe)
- **AI difficulty:** **Easy** picks the optimal move `20%` of the time, **Medium** `70%`, and **Hard** `100%` (otherwise picking a random empty cell)

### Troubleshooting

- **Friend's page does not load:** Check both devices are on the same network; on Windows, allow Node.js through the firewall on private networks
- **Wrong or `localhost` Friends address:** Find the host's IPv4 address in network settings and use `http://<address>:3000`
- **Port 3000 is busy:** On macOS, Linux, or Termux, run `PORT=4000 node server.js`
- **A player shows as watching:** Seats free up `15` seconds after a player disconnects; reload after that

## 📂 Project Structure

```text
tic-tac-toe/
├── index.html
├── style.css
├── js/
│   ├── logic.js
│   └── app.js
├── server.js
├── package.json
└── README.md
```

## 📝 Notes & Limitations

- **From PHP to JavaScript:** Evolved from a PHP session-based game with page reloads and random moves into a reload-free vanilla JS app with Minimax AI, scoreboard, and hotspot multiplayer
- **Current limitations:** One game room per server, hotspot scores reset when the server stops, and no accounts or encryption (built for trusted local networks)
- **Future work:** Multiple rooms, player names, automated tests, and an installable offline app

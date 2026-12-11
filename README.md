<p align="center">
  <img src="assets/banner.png" alt="Aternos Bot - Keep Your Aternos Server Online 24/7!" width="600">
</p>

<p align="center">
  <a href="https://github.com/Rudra-Sarkarr/Aternos-24-7-Online-Bot/stargazers">
    <img src="https://img.shields.io/github/stars/Rudra-Sarkarr/Aternos-24-7-Online-Bot?style=for-the-badge&color=yellow" alt="GitHub stars">
  </a>
  <a href="https://github.com/Rudra-Sarkarr/Aternos-24-7-Online-Bot/network/members">
    <img src="https://img.shields.io/github/forks/Rudra-Sarkarr/Aternos-24-7-Online-Bot?style=for-the-badge&color=orange" alt="GitHub forks">
  </a>
  <a href="https://github.com/Rudra-Sarkarr/Aternos-24-7-Online-Bot/watchers">
    <img src="https://img.shields.io/github/watchers/Rudra-Sarkarr/Aternos-24-7-Online-Bot?style=for-the-badge&color=blue" alt="GitHub watchers">
  </a>
  <a href="https://github.com/Rudra-Sarkarr/Aternos-24-7-Online-Bot/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-red?style=for-the-badge" alt="License">
  </a>
  <a href="https://github.com/Rudra-Sarkarr/Aternos-24-7-Online-Bot/commits/main">
    <img src="https://img.shields.io/github/last-commit/Rudra-Sarkarr/Aternos-24-7-Online-Bot?style=for-the-badge&color=brightgreen" alt="Last Commit">
  </a>
  <a href="https://github.com/Rudra-Sarkarr/Aternos-24-7-Online-Bot">
    <img src="https://img.shields.io/github/languages/code-size/Rudra-Sarkarr/Aternos-24-7-Online-Bot?style=for-the-badge&color=purple" alt="Code Size">
  </a>
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 18+">
  <img src="https://img.shields.io/badge/Mineflayer-4.39.0-44cc11?style=for-the-badge" alt="Mineflayer 4.39.0">
  <img src="https://img.shields.io/badge/Minecraft-1.8%20--%2026.x-62B47A?style=for-the-badge" alt="Minecraft 1.8 - 26.x">
  <img src="https://views-counter.vercel.app/badge?pageId=https%3A%2F%2Fgithub%2Ecom%2FRudra-Sarkarr%2FAternos-24-7-Online-Bot&leftColor=000000&rightColor=0adb3f&type=total&label=TOTAL%20VIEWS&style=lower" alt="Views Counter">
</p>

---

## 🚀 Overview

This is a **lightweight Minecraft AFK & chunk-loader bot** built with [Mineflayer](https://github.com/PrismarineJS/mineflayer), tailored for Aternos, private SMPs, and personal farm servers, featuring:

- **Automatic 100-bot rotation** (`BlueNugget_1` → `BlueNugget_100`) every 20 minutes with a 3-second switch gap
- **Smart Auto-Sleep with 3D A\* bed pathfinding** (`bedWalker.js`) that finds and walks to the nearest unoccupied bed within 32 blocks
- **10-second temporary disconnect fallback** when no reachable bed exists and another player tries to sleep or runs `!sleep`
- **`"Good morning!"` chat greeting** after waking up from a bed or rejoining into morning
- **Minecraft `26.x` / Paper `26.3` compatibility** via strict 1:1 `tick_end` packet flushing
- **Robust auto-reconnect and chat logging** on kicks, disconnects, and server restarts
- **Java-only dependency footprint** — ships a slim `minecraft-data` archive without unused Bedrock version data, reducing the Mineflayer data payload by over 400 MB uncompressed

---

## ✨ Features

| Feature | Description |
|---|---|
| **Bot Rotation** | Rotates cleanly through up to 100 configured usernames (`BlueNugget_1`–`BlueNugget_100`) every 20 minutes (`rotateIntervalMs: 1200000`) with a 3s transition gap. |
| **Smart Auto-Sleep** | Activates when another player tries to sleep (via `entitySleep`, `sleep.players_sleeping`, or action bar / plugin messages) or runs `!sleep` in chat. |
| **3D Bed Pathfinding** | Zero-dependency 3D A* walker (`bedWalker.js`) locates the nearest unoccupied bed within `32` blocks, routes around walls, climbs `+1` blocks, drops `1–3` blocks, opens wooden doors/fence gates, and avoids lava, fire, cactus, water, and fences. |
| **10s Temporary Disconnect Fallback** | If no reachable bed is found when a player tries to sleep, the bot announces it is stepping out, disconnects for `10` seconds (`autoSleepDisconnectMs: 10000`) so night can skip, and rejoins automatically. When nobody is sleeping, it stays online normally. |
| **Morning Greeting** | Sends `"Good morning!"` in chat after waking up from a bed or rejoining into morning (configurable or disableable). |
| **Minecraft 26.x / Paper 26.3 Ready** | Flushes `tick_end` strictly 1:1 with physics ticks to prevent `multiplayer.disconnect.invalid_player_movement` kicks on modern servers. |
| **Auto-Reconnect & Chat Logging** | Reconnects automatically after kicks or disconnects (`10`s default) and logs incoming player chat to the console. |
| **Small-Container Deployment** | Uses a Java-only `minecraft-data` archive to omit unused Bedrock protocol datasets and reduce installation size; works on Windows, Linux, VPS (`pm2`), Pterodactyl, and `bot-hosting.net`. |

---

## 📁 Project Structure

```text
Aternos-24-7-Online-Bot/
├── index.js          # Bot lifecycle, rotation, auto-reconnect, and 1:1 tick_end handling
├── autoSleep.js      # Player-sleep detection, !sleep command, bed fallback, morning greeting
├── bedWalker.js      # Zero-dependency 3D A* pathfinder and movement controller
├── config.json       # Server address, rotating usernames, and auto-sleep settings
├── whitelist.json    # Offline-mode UUID whitelist for BlueNugget_1 – BlueNugget_100
├── package.json      # Mineflayer dependency and Java-only data override
├── package-lock.json # Locked dependency versions
└── vendor/           # Compressed minecraft-data archive without Bedrock datasets
```

---

## ⚙️ Installation

```bash
git clone https://github.com/Rudra-Sarkarr/Aternos-24-7-Online-Bot.git
cd Aternos-24-7-Online-Bot
```

> **Note:** Mineflayer is for Minecraft Java Edition. The repository includes a Java-only `minecraft-data` package archive and pins Mineflayer to it, excluding the unused Bedrock version data (over 400 MB uncompressed). The archive is about 7 MB compressed and installs as part of `npm install` or your host's package installer. On Node.js 24, the full dependency tree installed at about 139 MB in a clean test environment (instead of over 500 MB for the untrimmed data package).

---

## 🧾 Configuration

Edit [`config.json`](config.json) with your server details and preferences:

```json
{
  "host": "your-server.aternos.me",
  "port": 25565,
  "usernames": [
    "BlueNugget_1",
    "BlueNugget_2",
    "BlueNugget_3"
  ],
  "auth": "offline",
  "registerCommand": "/register ${PASSWORD} ${PASSWORD}",
  "loginCommand": "/login ${PASSWORD}",
  "version": false,
  "reconnectDelayMs": 10000,
  "rotateIntervalMs": 1200000,
  "switchDelayMs": 3000,
  "autoSleep": true,
  "autoSleepOnNight": false,
  "autoSleepCommand": "!sleep",
  "autoSleepBedRange": 32,
  "autoSleepWalkToBed": true,
  "autoSleepWalkTimeoutMs": 15000,
  "autoSleepDisconnectMs": 10000,
  "autoSleepAnnounceInChat": true,
  "autoSleepGoodMorningMessage": "Good morning!"
}
```

### Configuration Reference

| Key | Default | Description |
|---|---|---|
| `host` | `"your-server.aternos.me"` | Minecraft server IP or hostname. |
| `port` | `25565` | Minecraft server port (from Aternos **Connect**). |
| `usernames` | `["BlueNugget_1", ..., "BlueNugget_100"]` | List of rotating bot usernames. Falls back to single `username` (`"FarmBot"`) if empty/omitted. |
| `auth` | `"offline"` | Keep `"offline"` for cracked / offline-mode servers. The configured username is the offline account name. |
| `registerCommand` | `""` | Optional auth-plugin command sent after joining; use `${PASSWORD}` as the password placeholder. |
| `loginCommand` | `""` | Optional auth-plugin login command sent after joining; use `${PASSWORD}` as the password placeholder. |

| `version` | `false` | `false` = auto-detect server version. Or set an explicit version such as `"26.1"` or `"1.21.4"`. |
| `reconnectDelayMs` | `10000` | Delay (ms) before reconnecting after an unexpected disconnect (`10000` = 10s). |
| `rotateIntervalMs` | `1200000` | Online duration (ms) per bot before rotating to the next name (`1200000` = 20 minutes). |
| `switchDelayMs` | `3000` | Delay (ms) between old bot quitting and next bot joining during rotation. |
| `autoSleep` | `true` | Enables auto-sleep when another player tries to sleep or runs `!sleep`. |
| `autoSleepOnNight` | `false` | If `true`, passively walks to a nearby bed whenever night/thunderstorm starts (never disconnects on its own). |
| `autoSleepCommand` | `"!sleep"` | Chat command players can type to trigger auto-sleep. |
| `autoSleepBedRange` | `32` | Maximum radius (blocks) to search for an unoccupied bed. |
| `autoSleepWalkToBed` | `true` | Enables 3D A* pathfinding and walking to the nearest reachable bed. |
| `autoSleepWalkTimeoutMs` | `15000` | Maximum time (ms) spent walking to a bed before trying the next bed or falling back to disconnect. |
| `autoSleepDisconnectMs` | `10000` | Temporary disconnect duration (ms) when no reachable bed exists and a player tries to sleep (`10000` = 10s). |
| `autoSleepAnnounceInChat` | `true` | Announces temporary sleep disconnects, daytime `!sleep` notices, and morning greetings in chat. |
| `autoSleepGoodMorningMessage` | `"Good morning!"` | Message sent in chat when waking up or rejoining into morning (`false` disables it). |

For servers using AuthMe or a similar plugin, the included config sends `/register <password> <password>` followed by `/login <password>` after joining. Set the password through the `MINECRAFT_AUTH_PASSWORD` environment variable; never put a real password in `config.json` or commit it. For example, in a Linux shell run `export MINECRAFT_AUTH_PASSWORD='your-secret'` before `npm start` (on Windows PowerShell, use `$env:MINECRAFT_AUTH_PASSWORD='your-secret'`). Change the command templates if your server's plugin uses different syntax. Leave both commands empty when the server does not require plugin authentication. Offline mode does not create a Mojang/Microsoft account; these commands only support the server's own login plugin.

> **Username rules:** Minecraft usernames must be 3–16 characters using only letters, numbers, and underscores (`_`). Do not use the same username as a real player on your server.

---

## ▶️ Running the Bot

### Local PC / Terminal
```bash
npm install
node index.js
```

### 24/7 VPS Hosting (`pm2`)
```bash
sudo npm install -g pm2
pm2 start index.js --name aternos-bot
pm2 save
pm2 startup
```

### Free Panel Hosting (`bot-hosting.net` / Pterodactyl)
1. Upload the project files, including `package.json`, `package-lock.json`, and the `vendor/` folder (or use the updated project ZIP).
2. Edit `config.json` with your server `host` and `port`; set `MINECRAFT_AUTH_PASSWORD` in the host's environment variables if AuthMe is enabled.
3. Let the host install dependencies from `package.json`, then set the startup file to **`index.js`** (`node index.js`) and click **Start**.

---

## ⚡ Advanced Usage

### Server Setup Tips
- **Cracked / Offline Mode:** Enable **Cracked** in Aternos **Options**, or set `online-mode=false` in `server.properties`.
- **Disable Vanilla Idle Kicks:** Set `player-idle-timeout=0` in `server.properties` (or Aternos Options).
- **Farm Spawn Spot:** Set world spawn right at your farm so every rotating bot spawns in the exact spot:
  ```text
  /setworldspawn <x> <y> <z>
  /gamerule spawnRadius 0
  ```
- **Whitelist Support:** If your server has a whitelist enabled, copy entries from [`whitelist.json`](whitelist.json) into your server's `whitelist.json` and run `whitelist reload` (or reduce `usernames` in `config.json` to 5–10 names).

### Customizing Auto-Sleep
- Place an unoccupied bed within `32` blocks of the bot's farm spot so the bot can walk over and sleep automatically instead of disconnecting.
- Set `"autoSleepOnNight": true` if you want the bot to walk to a nearby bed at night even before anyone else sleeps.
- Set `"autoSleepGoodMorningMessage": false` to mute the `"Good morning!"` chat message, or change it to any custom text.

### Server Compatibility & Troubleshooting

| Server Software | Support | Notes |
|---|---|---|
| **Vanilla** | Supported (`1.8 – 26.x`) | Enable `online-mode=false` and `player-idle-timeout=0`. |
| **Paper / Spigot / Purpur** | Supported (`1.8 – 26.3+`) | Tested on **Paper 26.3** (protocol `775`). For newer versions, use ViaVersion + ViaBackwards on the server and set `"version": "26.1"` in `config.json`. |
| **Fabric** | Supported | Supported directly or with ViaFabric for newer versions. |
| **Forge / NeoForge** | Server-side mods only | Servers requiring client-side mods reject vanilla/Mineflayer clients. |

| Issue | Fix |
|---|---|
| `Unsupported protocol version '-1'` / `ECONNRESET` | The Aternos server is offline or still starting up — start the server first. |
| `You are not whitelisted` | Add the bot usernames from `whitelist.json` or disable whitelist. |
| `Failed to verify username` | Enable **Cracked** (Aternos) or set `online-mode=false`. |
| `Connection throttled` | Increase `switchDelayMs` and `reconnectDelayMs` in `config.json`. |

> **Aternos Note:** On free hosts like Aternos, platform-level inactivity shutdowns can still stop a server regardless of `player-idle-timeout=0`.

---

## 🧰 Requirements

- **Node.js `v18+`** (tested on Node.js `v24`).
- **Minecraft Java Edition `1.8 – 26.x`** (tested on `Paper 26.3`, protocol `775`; Bedrock Edition is not supported).
- **Offline / Cracked Mode Enabled:** Set `online-mode=false` in `server.properties`, or enable **Options → Cracked → ON** on Aternos.
- **Version Compatibility Plugins (Optional / Recommended for newer or mixed versions):** Install **ViaVersion**, **ViaBackwards**, and **ViaRewind** on Paper/Spigot/Purpur (or **ViaFabric** on Fabric) for forward/backward version support (e.g., on versions newer than `26.1`, set `"version": "26.1"` in `config.json`).
- **Supported Server Software:** Vanilla, Paper, Spigot, Purpur, Fabric, or server-side-only Forge/NeoForge (servers requiring client-side mods are not supported).
- **Whitelist (if enabled):** Add the bot usernames from [`whitelist.json`](whitelist.json) (or your `usernames` list in `config.json`).
- **Idle Timeout (recommended):** Set `player-idle-timeout=0` in `server.properties` (or Aternos Options) to prevent vanilla idle kicks.

---

## 🧑‍💻 Contributing

Contributions are welcome!
Submit issues and pull requests to improve features, pathfinding, or protocol compatibility.
Please keep changes lightweight and dependency-free for panel hosts.

---

## ⚖️ License

This project is licensed under the **MIT License**.

---

## 💎 Acknowledgments

- [Mineflayer](https://github.com/PrismarineJS/mineflayer)
- [PrismarineJS](https://github.com/PrismarineJS) (`minecraft-protocol`, `minecraft-data`, `vec3`, `prismarine-physics`)

---

## 📞 Contact

Created and maintained by:

- 👤 **Rudra Sarkar** ([@Rudra-Sarkarr](https://github.com/Rudra-Sarkarr))
- 💬 For bugs, questions, or suggestions, open an issue on [GitHub Issues](https://github.com/Rudra-Sarkarr/Aternos-24-7-Online-Bot/issues).
- 💎 Discord Link : ([NEXA](https://discord.gg/vwqnutnYAW))
- ⭐ If you like this project, don’t forget to give it a star!
Your support motivates future updates and improvements. 🌟

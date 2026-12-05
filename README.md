# Minecraft Bot AI Player

A Node.js Mineflayer bot that connects to a Minecraft Java server, reconnects after disconnects, and optionally looks around and jumps in place. It does **not** currently use an AI model or understand natural-language instructions.

## Start

Install Node.js 22 or newer, then run `npm install`. Configure environment variables and start the bot:

```sh
export MC_HOST=your-server.example.com
export MC_USERNAME=MyBot
npm start
```

On Windows Command Prompt, use `set MC_HOST=your-server.example.com` and `set MC_USERNAME=MyBot` instead of `export`.

| Variable | Default | Description |
| --- | --- | --- |
| `MC_HOST` | required | Minecraft server hostname or IP |
| `MC_PORT` | `25565` | Minecraft server port |
| `MC_USERNAME` | `ArenaBot` | Bot username (or Microsoft account identifier) |
| `MC_AUTH` | `offline` | `offline` or `microsoft` |
| `MC_VERSION` | auto-detect | Minecraft Java version, e.g. `1.21.1` |
| `MC_LOGIN_PASSWORD` | unset | Optional server plugin password, sent as `/login` after joining; store as a secret |
| `LOGIN_DELAY_MS` | `3000` | Delay before sending the plugin login command |
| `PORT` | `8080` | HTTP health server port |
| `RECONNECT_MS` | `10000` | Delay between reconnection attempts |
| `MH_PHYSICS` | `true` | Set to `false` to disable local physics when troubleshooting movement kicks; AFK movement also stops |
| `AFK_MOVEMENT` | `false` | Set to `true` to periodically look and jump |
| `ACTION_INTERVAL_MS` | `12000` | Time between AFK actions |

For a server using a login plugin that supports `/login <password>`, set `MC_LOGIN_PASSWORD` as a secret environment variable on your host. The bot sends it after spawning; it does not automatically register an account. Register the bot account separately using your server plugin’s instructions. This password is separate from Microsoft authentication. Only use this feature on a server you trust, because the server receives the password.

For an online-mode server set `MC_AUTH=microsoft`; follow Mineflayer's first-run Microsoft authentication instructions in the terminal. Do not put passwords in the code or commit credentials. Offline authentication only works on servers configured to allow it. Use the bot only on servers where you have permission; AFK movement may violate server rules.

`GET /health` (or `/`) returns JSON with `connecting`, `connected`, `reconnecting`, or `stopping`. The endpoint reports the bot state, not a guarantee that a server is reachable.

## Running continuously

Run `npm start` on an always-on machine or hosting service that supports persistent Node.js processes and outbound Minecraft connections. Use its process manager to restart the application if it exits. The HTTP endpoint alone does not keep a sleeping/free host awake or guarantee 24/7 uptime. Microsoft authentication may require persistent storage for cached credentials. The bot cannot start or keep an offline Minecraft server running.

Run configuration tests with `npm test`.

If the server kicks the bot for invalid movement, try `MC_VERSION=26.1` with a compatible ViaBackwards server and `MH_PHYSICS=false`. This is an experimental workaround, not a guaranteed fix. The bot cannot move while physics is disabled.

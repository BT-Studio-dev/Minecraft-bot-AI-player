'use strict'

const http = require('node:http')
const mineflayer = require('mineflayer')
const { readConfig } = require('./src/config')

let config
try {
  config = readConfig(process.env)
} catch (error) {
  console.error(error.message)
  process.exit(1)
}

let bot
let reconnectTimer
let actionTimer
let stopTimer
let loginTimer
let shuttingDown = false
let state = 'connecting'

const server = http.createServer((req, res) => {
  if (req.url !== '/' && req.url !== '/health') {
    res.writeHead(404).end('Not found')
    return
  }
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ status: state }))
})
server.on('error', error => {
  console.error('Health server error:', error.message)
  process.exitCode = 1
  shutdown()
})
server.listen(config.httpPort, '0.0.0.0', () => console.log(`Health server listening on ${config.httpPort}`))

function clearActions() {
  clearInterval(actionTimer)
  clearTimeout(stopTimer)
  clearTimeout(loginTimer)
  actionTimer = undefined
  stopTimer = undefined
  loginTimer = undefined
}

function connect() {
  if (shuttingDown) return
  state = 'connecting'
  console.log(`Connecting to ${config.host}:${config.port} as ${config.username} (version: ${config.version || 'auto'}, physics: ${config.physicsEnabled})`)
  try {
    bot = mineflayer.createBot({
      host: config.host,
      port: config.port,
      username: config.username,
      auth: config.auth,
      version: config.version || false,
      physicsEnabled: config.physicsEnabled
    })
  } catch (error) {
    console.error('Failed to start bot:', error.message)
    scheduleReconnect()
    return
  }
  const currentBot = bot
  currentBot.on('spawn', () => {
    state = 'connected'
    console.log('Bot spawned')
    clearActions()
    if (config.loginPassword) {
      loginTimer = setTimeout(() => {
        if (currentBot.entity && !shuttingDown) currentBot.chat(`/login ${config.loginPassword}`)
      }, config.loginDelayMs)
    }
    if (!config.afkMovement || !config.physicsEnabled) return
    actionTimer = setInterval(() => {
      if (!currentBot.entity) return
      // Look around and jump in place; walking randomly can put the bot in danger.
      currentBot.look(Math.random() * Math.PI * 2, 0, true).catch(error => console.error('Look failed:', error.message))
      currentBot.setControlState('jump', true)
      stopTimer = setTimeout(() => currentBot.setControlState('jump', false), 500)
    }, config.actionIntervalMs)
  })
  currentBot.on('kicked', reason => console.warn('Kicked:', typeof reason === 'string' ? reason : JSON.stringify(reason)))
  currentBot.on('error', error => console.error('Bot error:', error.message))
  currentBot.on('end', reason => {
    console.log('Disconnected:', reason || 'unknown reason')
    clearActions()
    if (!shuttingDown) scheduleReconnect()
  })
}

function scheduleReconnect() {
  if (shuttingDown || reconnectTimer) return
  state = 'reconnecting'
  reconnectTimer = setTimeout(() => {
    reconnectTimer = undefined
    connect()
  }, config.reconnectMs)
}

function shutdown() {
  if (shuttingDown) return
  shuttingDown = true
  state = 'stopping'
  clearTimeout(reconnectTimer)
  clearActions()
  if (bot) bot.quit()
  server.close()
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
connect()

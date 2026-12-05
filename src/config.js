'use strict'

function integer(value, fallback, name, min, max) {
  if (value === undefined || value === '') return fallback
  if (!/^\d+$/.test(value)) throw new Error(`${name} must be an integer between ${min} and ${max}`)
  const number = Number(value)
  if (!Number.isSafeInteger(number) || number < min || number > max) throw new Error(`${name} must be an integer between ${min} and ${max}`)
  return number
}

function readConfig(env) {
  const host = (env.MC_HOST || '').trim()
  if (!host) throw new Error('Set MC_HOST to your Minecraft server address.')
  const auth = env.MC_AUTH || 'offline'
  if (!['offline', 'microsoft'].includes(auth)) throw new Error('MC_AUTH must be offline or microsoft.')
  const physics = env.MH_PHYSICS || 'true'
  if (!['true', 'false'].includes(physics)) throw new Error('MH_PHYSICS must be true or false.')
  const movement = env.AFK_MOVEMENT || 'false'
  if (!['true', 'false'].includes(movement)) throw new Error('AFK_MOVEMENT must be true or false.')
  return {
    host,
    port: integer(env.MC_PORT, 25565, 'MC_PORT', 1, 65535),
    username: env.MC_USERNAME || 'ArenaBot',
    auth,
    version: env.MC_VERSION || '',
    httpPort: integer(env.PORT, 8080, 'PORT', 1, 65535),
    reconnectMs: integer(env.RECONNECT_MS, 10000, 'RECONNECT_MS', 1000, 3600000),
    actionIntervalMs: integer(env.ACTION_INTERVAL_MS, 12000, 'ACTION_INTERVAL_MS', 1000, 3600000),
    afkMovement: movement === 'true',
    physicsEnabled: physics === 'true',
    loginPassword: env.MC_LOGIN_PASSWORD || '',
    loginDelayMs: integer(env.LOGIN_DELAY_MS, 3000, 'LOGIN_DELAY_MS', 0, 60000)
  }
}

module.exports = { readConfig }

'use strict'
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readConfig } = require('../src/config')

test('requires a server and supplies safe defaults', () => {
  assert.throws(() => readConfig({}), /MC_HOST/)
  const c = readConfig({ MC_HOST: ' example.org ' })
  assert.equal(c.host, 'example.org')
  assert.equal(c.port, 25565)
  assert.equal(c.afkMovement, false)
})
test('accepts configuration and validates bad values', () => {
  const c = readConfig({ MC_HOST: 'example.org', MC_PORT: '12345', MC_AUTH: 'microsoft', AFK_MOVEMENT: 'true' })
  assert.equal(c.port, 12345)
  assert.equal(c.auth, 'microsoft')
  assert.equal(c.afkMovement, true)
  for (const overrides of [{ MC_PORT: '0' }, { PORT: 'bad' }, { RECONNECT_MS: '1' }, { MC_AUTH: 'other' }, { AFK_MOVEMENT: 'yes' }]) {
    assert.throws(() => readConfig({ MC_HOST: 'example.org', ...overrides }))
  }
})

test('configures optional plugin login without requiring a password', () => {
  const c = readConfig({ MC_HOST: 'example.org', MC_LOGIN_PASSWORD: 'example', LOGIN_DELAY_MS: '0' })
  assert.equal(c.loginPassword, 'example')
  assert.equal(c.loginDelayMs, 0)
  assert.equal(readConfig({ MC_HOST: 'example.org' }).loginPassword, '')
  assert.throws(() => readConfig({ MC_HOST: 'example.org', LOGIN_DELAY_MS: '-1' }))
})

test('allows disabling physics for troubleshooting', () => {
  assert.equal(readConfig({ MC_HOST: 'example.org' }).physicsEnabled, true)
  assert.equal(readConfig({ MC_HOST: 'example.org', MH_PHYSICS: 'false' }).physicsEnabled, false)
  assert.throws(() => readConfig({ MC_HOST: 'example.org', MH_PHYSICS: 'no' }))
})

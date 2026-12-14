import assert from 'node:assert/strict'
import { test } from 'node:test'
import api from '../api/index.js'

/** @param {Record<string, string>} headers */
async function lookup(headers = {}) {
  const response = api.fetch(new Request('https://ip.example/', { headers }))
  return { response, body: await response.json() }
}

test('returns the country Vercel detected', async () => {
  const { body } = await lookup({ 'x-vercel-ip-country': 'GB' })
  assert.deepEqual(body, { country_code: 'GB' })
})

test('returns no country when Vercel has none, so the caller uses its default', async () => {
  for (const value of [undefined, '', 'XXX', '1A']) {
    const { body } = await lookup(value === undefined ? {} : { 'x-vercel-ip-country': value })
    assert.deepEqual(body, {}, `header ${JSON.stringify(value)}`)
  }
})

test('lets any origin read it', async () => {
  const { response } = await lookup()
  assert.equal(response.headers.get('access-control-allow-origin'), '*')
})

test('keys every cached copy on the country', async () => {
  const { response } = await lookup()
  assert.equal(response.headers.get('vary'), 'X-Vercel-IP-Country')
})

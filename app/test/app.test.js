'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

const TOKEN = 'test-token-123';
let server; let base;

before(async () => {
  server = createApp({ apiToken: TOKEN }).listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const auth = { authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' };

test('health is public', async () => {
  const r = await fetch(`${base}/health`);
  assert.strictEqual(r.status, 200);
  assert.ok(r.headers.get('content-security-policy'));
  assert.strictEqual(r.headers.get('x-powered-by'), null);
});

test('notes require token', async () => {
  assert.strictEqual((await fetch(`${base}/api/notes`)).status, 401);
  assert.strictEqual((await fetch(`${base}/api/notes`, { headers: { authorization: 'Bearer wrong-token-12' } })).status, 401);
});

test('CRUD with valid token', async () => {
  const c = await fetch(`${base}/api/notes`, { method: 'POST', headers: auth, body: JSON.stringify({ title: 't', content: 'c' }) });
  assert.strictEqual(c.status, 201);
  const note = await c.json();
  assert.strictEqual((await fetch(`${base}/api/notes/${note.id}`, { headers: auth })).status, 200);
  assert.strictEqual((await fetch(`${base}/api/notes/${note.id}`, { method: 'DELETE', headers: auth })).status, 204);
});

test('input validation', async () => {
  const r = await fetch(`${base}/api/notes`, { method: 'POST', headers: auth, body: JSON.stringify({ title: 'x'.repeat(500), content: 'c' }) });
  assert.strictEqual(r.status, 400);
});

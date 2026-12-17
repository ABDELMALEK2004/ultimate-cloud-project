'use strict';
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const crypto = require('node:crypto');

function createApp({ apiToken = process.env.API_TOKEN } = {}) {
  const app = express();
  const notes = new Map();

  app.disable('x-powered-by');
  app.use(helmet({
    contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } },
    hsts: { maxAge: 31536000, includeSubDomains: true },
  }));
  app.use(express.json({ limit: '10kb' }));
  app.use(rateLimit({ windowMs: 60_000, limit: 100, standardHeaders: 'draft-7', legacyHeaders: false }));

  // Authentification par jeton (comparaison à temps constant)
  function auth(req, res, next) {
    const header = req.get('authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!apiToken || token.length !== apiToken.length ||
        !crypto.timingSafeEqual(Buffer.from(token), Buffer.from(apiToken))) {
      return res.status(401).json({ error: 'unauthorized' });
    }
    return next();
  }

  function validNote(body) {
    return body && typeof body.title === 'string' && typeof body.content === 'string' &&
      body.title.length > 0 && body.title.length <= 100 && body.content.length <= 2000;
  }

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  app.get('/api/notes', auth, (_req, res) => res.json([...notes.values()]));

  app.post('/api/notes', auth, (req, res) => {
    if (!validNote(req.body)) return res.status(400).json({ error: 'invalid note' });
    const note = { id: crypto.randomUUID(), title: req.body.title, content: req.body.content, createdAt: new Date().toISOString() };
    notes.set(note.id, note);
    return res.status(201).json(note);
  });

  app.get('/api/notes/:id', auth, (req, res) => {
    const note = notes.get(req.params.id);
    return note ? res.json(note) : res.status(404).json({ error: 'not found' });
  });

  app.delete('/api/notes/:id', auth, (req, res) => {
    return notes.delete(req.params.id) ? res.status(204).end() : res.status(404).json({ error: 'not found' });
  });

  app.use((_req, res) => res.status(404).json({ error: 'not found' }));
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    const status = err.status || 500;
    res.status(status).json({ error: status === 500 ? 'internal error' : err.message });
  });
  return app;
}

module.exports = { createApp };

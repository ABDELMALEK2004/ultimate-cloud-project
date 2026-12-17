'use strict';
const { createApp } = require('./app');

if (!process.env.API_TOKEN) {
  console.error('API_TOKEN manquant');
  process.exit(1);
}
const port = Number(process.env.PORT || 3000);
const server = createApp().listen(port, () => console.log(`listening on ${port}`));
process.on('SIGTERM', () => server.close(() => process.exit(0)));

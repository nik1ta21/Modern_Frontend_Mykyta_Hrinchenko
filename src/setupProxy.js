// Development server forwards API calls to the Game API (Block 2),
// so the backend does not need CORS settings.
const { createProxyMiddleware } = require('http-proxy-middleware');

const GAME_API_URL = process.env.GAME_API_URL || 'http://localhost:8080';

module.exports = function setupProxy(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      changeOrigin: true,
      target: GAME_API_URL,
    }),
  );
};

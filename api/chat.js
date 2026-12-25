'use strict';

// Vercel adapter. The shared implementation stays in the Netlify function so
// both hosting providers use the same Groq prompt, validation and model chain.
const { handler } = require('../netlify/functions/chat');

module.exports = async (req, res) => {
  const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
  const result = await handler({
    httpMethod: req.method,
    headers: req.headers,
    body
  });

  Object.entries(result.headers || {}).forEach(([key, value]) => res.setHeader(key, value));
  res.status(result.statusCode || 200);
  if (!result.body) return res.end();

  try {
    return res.json(JSON.parse(result.body));
  } catch {
    return res.send(result.body);
  }
};

'use strict';

const {
  GROQ_URL,
  getApiKey,
  getGroqPayload,
  validateRequest,
  errorPayload
} = require('../../server/chat-core');

const json = (result) => ({
  statusCode: result.status,
  headers: result.headers,
  body: result.body
});

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: {}, body: '' };
  if (event.httpMethod !== 'POST') return json(errorPayload(405, 'method_not_allowed'));
  const validation = validateRequest(event.body || '{}', event.headers || {});
  if (validation.error) return json(errorPayload(validation.status, validation.error));
  const apiKey = getApiKey();
  if (!apiKey) return json(errorPayload(503, 'not_configured'));

  try {
    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...getGroqPayload(validation.messages), stream: false })
    });
    if (!response.ok) return json(errorPayload(response.status === 429 ? 429 : 502, response.status === 429 ? 'rate_limited' : 'upstream'));
    const data = await response.json();
    const reply = String(data?.choices?.[0]?.message?.content || '').trim();
    if (!reply) return json(errorPayload(502, 'upstream'));
    return { statusCode: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, body: JSON.stringify({ reply }) };
  } catch {
    return json(errorPayload(502, 'upstream'));
  }
};

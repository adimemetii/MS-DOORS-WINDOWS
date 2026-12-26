'use strict';

const {
  GROQ_URL,
  getApiKey,
  getGroqPayload,
  validateRequest,
  errorPayload
} = require('../server/chat-core');

function sendJson(res, result) {
  res.statusCode = result.status;
  Object.entries(result.headers || {}).forEach(([key, value]) => res.setHeader(key, value));
  res.end(result.body);
}

async function streamGroq(req, res, validation) {
  const apiKey = getApiKey();
  if (!apiKey) return sendJson(res, errorPayload(503, 'not_configured'));

  const controller = new AbortController();
  const abort = () => controller.abort();
  req.on?.('close', abort);
  try {
    const upstream = await fetch(GROQ_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(getGroqPayload(validation.messages)),
      signal: controller.signal
    });
    if (!upstream.ok) {
      const status = upstream.status === 429 ? 429 : 502;
      return sendJson(res, errorPayload(status, status === 429 ? 'rate_limited' : upstream.status === 401 || upstream.status === 403 ? 'auth_failed' : 'upstream'));
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const reader = upstream.body?.getReader();
    if (!reader) throw new Error('Groq stream unavailable');
    const decoder = new TextDecoder();
    let buffer = '';
    let sentText = false;
    const emit = (value) => {
      if (!value) return;
      sentText = true;
      res.write(`data: ${JSON.stringify({ delta: value })}\n\n`);
    };
    while (true) {
      const { done, value } = await reader.read();
      buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
      const events = buffer.split(/\r?\n\r?\n/);
      buffer = events.pop() || '';
      for (const event of events) {
        const dataLine = event.split(/\r?\n/).find((line) => line.startsWith('data:'));
        if (!dataLine) continue;
        const data = dataLine.slice(5).trim();
        if (data === '[DONE]') continue;
        try {
          const parsed = JSON.parse(data);
          emit(parsed?.choices?.[0]?.delta?.content || '');
        } catch {
          // Ignore malformed provider frames; the client will receive a friendly fallback if empty.
        }
      }
      if (done) break;
    }
    if (!sentText) throw new Error('Empty Groq response');
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    if (!res.headersSent) return sendJson(res, errorPayload(502, 'upstream'));
    res.write(`data: ${JSON.stringify({ error: 'upstream' })}\n\n`);
    res.end();
  } finally {
    req.off?.('close', abort);
  }
}

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== 'POST') return sendJson(res, errorPayload(405, 'method_not_allowed'));
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
  const validation = validateRequest(rawBody, req.headers || {});
  if (validation.error) return sendJson(res, errorPayload(validation.status, validation.error));
  return streamGroq(req, res, validation);
};

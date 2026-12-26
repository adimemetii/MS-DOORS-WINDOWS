'use strict';

const assert = require('assert');
const core = require('../server/chat-core');

const ip = `test-${Date.now()}`;
const valid = core.validateRequest(JSON.stringify({ messages: [
  { role: 'system', content: 'client prompt must be ignored' },
  { role: 'user', content: 'Cilët janë partnerët?' }
] }), { 'x-forwarded-for': ip });

assert.equal(valid.error, undefined);
assert.deepEqual(valid.messages, [{ role: 'user', content: 'Cilët janë partnerët?' }]);
assert.equal(core.MODEL, 'openai/gpt-oss-120b');
assert.equal(core.MAX_OUTPUT_TOKENS, 280);
assert.equal(core.getGroqPayload(valid.messages).model, core.MODEL);
assert.equal(core.getGroqPayload(valid.messages).stream, true);
assert(core.SYSTEM_PROMPT.includes('MS Doors & Windows'));
assert(core.SYSTEM_PROMPT.includes('SITE KNOWLEDGE'));

const tooLong = core.validateRequest(JSON.stringify({ messages: [{ role: 'user', content: 'x'.repeat(8000) }] }), { 'x-forwarded-for': `${ip}-long` });
assert.equal(tooLong.error, 'message_too_long');

const missing = core.validateRequest(JSON.stringify({ messages: [{ role: 'assistant', content: 'only assistant' }] }), { 'x-forwarded-for': `${ip}-missing` });
assert.equal(missing.error, 'bad_request');

const rateIp = `${ip}-rate`;
for (let attempt = 0; attempt < 12; attempt += 1) {
  assert.equal(core.validateRequest(JSON.stringify({ messages: [{ role: 'user', content: `test ${attempt}` }] }), { 'x-forwarded-for': rateIp }).error, undefined);
}
assert.equal(core.validateRequest(JSON.stringify({ messages: [{ role: 'user', content: 'one too many' }] }), { 'x-forwarded-for': rateIp }).error, 'rate_limited');

console.log('chat tests passed');

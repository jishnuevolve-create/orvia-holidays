import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fullPhone, toISODate, validateEnquiry, type Enquiry } from '../shared/enquiry.ts';
import { handleEnquiry } from './enquiry.ts';

const nextWeek = toISODate(new Date(Date.now() + 7 * 864e5));
const valid: Enquiry = {
  name: 'Test Traveller', dialCode: '+91', phone: '98765 43210', email: 'test@example.com', destination: 'Bali',
  service: 'Honeymoon Packages', travellers: '2', travelDate: '', appointmentDate: nextWeek, appointmentTime: '10:00', message: '',
};
const tempFile = async () => join(await mkdtemp(join(tmpdir(), 'orvia-')), 'nested', 'enquiries.jsonl');

test('stores a valid enquiry with a normalised phone number', async () => {
  const file = await tempFile();
  const result = await handleEnquiry(valid, { ENQUIRY_FILE: file });
  assert.equal(result.status, 200);
  const saved = JSON.parse(await readFile(file, 'utf8'));
  assert.equal(saved.phone, '+919876543210');
  assert.equal(saved.status, 'Appointment requested');
  assert.equal(saved.id, result.body.reference);
});

test('never reports success when nothing accepted the enquiry', async () => {
  assert.equal((await handleEnquiry(valid, {})).status, 503);
  assert.equal((await handleEnquiry(valid, { ENQUIRY_WEBHOOK_URL: 'http://127.0.0.1:1/' })).status, 503);
});

test('webhook delivery, including Google-style HTML error pages', async () => {
  let received: Record<string, string> = {};
  let html = false;
  const server = createServer(async (req, res) => {
    let body = '';
    for await (const c of req) body += c;
    received = JSON.parse(body);
    res.writeHead(200, { 'Content-Type': html ? 'text/html' : 'application/json' }).end('{}');
  }).listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`;
  assert.equal((await handleEnquiry(valid, { ENQUIRY_WEBHOOK_URL: url })).status, 200);
  assert.equal(received.email, valid.email);
  html = true;
  assert.equal((await handleEnquiry(valid, { ENQUIRY_WEBHOOK_URL: url })).status, 503);
  server.close();
});

test('rejects invalid input and names the fields', async () => {
  const bad = { ...valid, email: 'nope', phone: '123', appointmentDate: '2020-01-01', service: 'Free flights' };
  const result = await handleEnquiry(bad, {});
  assert.equal(result.status, 422);
  assert.deepEqual(Object.keys(result.body.errors as object).sort(), ['appointmentDate', 'email', 'phone', 'service']);
  for (const junk of [null, [], 'x', 4]) assert.equal((await handleEnquiry(junk, {})).status, 400);
});

test('drops honeypot submissions without storing them', async () => {
  const file = await tempFile();
  assert.equal((await handleEnquiry({ ...valid, website: 'spam' }, { ENQUIRY_FILE: file })).status, 200);
  await assert.rejects(readFile(file));
});

test('phone and date rules', () => {
  assert.equal(fullPhone({ dialCode: '+91', phone: '+44 7700 900123' }), '+447700900123');
  assert.equal(fullPhone({ dialCode: '+44', phone: '07700 900123' }), '+447700900123');
  assert.ok(validateEnquiry({ ...valid, appointmentDate: '2099-02-31' }, '2026-01-01').appointmentDate);
  assert.ok(validateEnquiry({ ...valid, travellers: '0' }, '2026-01-01').travellers);
});

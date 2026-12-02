import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ALLOWED_PROJECT_TYPES, handleContactRequest } from '../../src/lib/contactHandler.ts';

const lead = {
  name: 'Visita de prueba',
  email: 'visita+prueba@example.com',
  projectType: ALLOWED_PROJECT_TYPES[0],
  message: 'Detalle privado de mi consulta de prueba.',
  privacyAccepted: true,
};

function submitContact(outcomes, payload = lead, allowConfirmation = true) {
  const requests = [];
  const request = new Request('https://baselogic.cl/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://baselogic.cl' },
    body: JSON.stringify(payload),
  });
  const response = handleContactRequest(request, {
    RESEND_API_KEY: 'test-only',
    CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) },
    CONTACT_CONFIRMATION_RATE_LIMITER: { limit: async () => ({ success: allowConfirmation }) },
  }, async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    requests.push({ body: JSON.parse(options.body), headers: new Headers(options.headers) });
    const { status, id } = outcomes[requests.length - 1];
    return Response.json({ id }, { status });
  });
  return { requests, response };
}

test('matches the confirmation, internal email and form using one reference', async () => {
  const { requests, response } = submitContact([
    { status: 200, id: 'internal-1' },
    { status: 200, id: 'confirmation-1' },
  ]);
  const result = await response;
  const { referenceId, emailId, confirmationStatus } = await result.json();
  assert.equal(result.status, 200);
  assert.equal(confirmationStatus, 'accepted');
  assert.equal(emailId, 'internal-1');
  assert.match(referenceId, /^BL-[0-9A-F]{16}$/);
  assert.equal(requests.length, 2);
  const [internal, confirmation] = requests.map(({ body }) => body);
  assert.deepEqual(internal.to, ['contacto@baselogic.cl']);
  assert.equal(internal.reply_to, lead.email);
  assert.deepEqual(confirmation.to, [lead.email]);
  assert.equal(confirmation.reply_to, 'contacto@baselogic.cl');
  assert.equal(confirmation.headers['Auto-Submitted'], 'auto-replied');
  for (const email of [internal, confirmation]) {
    assert.ok(email.subject.includes(referenceId));
    assert.ok(email.text.includes(referenceId));
    assert.ok(email.html.includes(referenceId));
    assert.deepEqual(email.tags[0], { name: 'contact_reference', value: referenceId });
  }
  assert.ok(confirmation.html.includes('mailto:contacto@baselogic.cl?subject='));
  assert.ok(!JSON.stringify(confirmation).includes(lead.message));
  assert.ok(!JSON.stringify(confirmation).includes(lead.name));
});

test('only confirms a consultation accepted by the provider', async () => {
  const { requests, response } = submitContact([{ status: 422 }]);
  assert.equal((await response).status, 502);
  assert.equal(requests.length, 1);
});

test('preserves the received consultation when confirmation is rejected or rate limited', async () => {
  for (const allowConfirmation of [true, false]) {
    const { requests, response } = submitContact([
      { status: 200, id: 'internal-1' },
      { status: 422 },
    ], lead, allowConfirmation);
    const result = await response;
    assert.equal(result.status, 200);
    assert.equal((await result.json()).confirmationStatus, 'unavailable');
    assert.equal(requests.length, allowConfirmation ? 2 : 1);
  }
});

test('retries a transient confirmation failure with the same idempotency key', async () => {
  const { requests, response } = submitContact([
    { status: 200, id: 'internal-1' },
    { status: 429 },
    { status: 200, id: 'confirmation-1' },
  ]);
  assert.equal((await (await response).json()).confirmationStatus, 'accepted');
  assert.equal(requests.length, 3);
  const key = requests[1].headers.get('Idempotency-Key');
  assert.ok(key);
  assert.equal(requests[2].headers.get('Idempotency-Key'), key);
  assert.deepEqual(requests[2].body, requests[1].body);
});

test('does not dispatch an email for a recipient list or a honeypot submission', async () => {
  const invalid = submitContact([], { ...lead, email: 'uno@example.com,dos.example.com' });
  assert.equal((await invalid.response).status, 400);
  assert.equal(invalid.requests.length, 0);

  const honeypot = submitContact([], { ...lead, company_website: 'https://example.com' });
  assert.equal((await honeypot.response).status, 200);
  assert.equal(honeypot.requests.length, 0);
});

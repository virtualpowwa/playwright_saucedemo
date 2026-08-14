import { test, expect } from '@playwright/test';

/**
 * API-level tests against a public test API (reqres.in), kept separate from the UI suite
 * (separate playwright config baseURL scope via request context) to show range beyond
 * browser-driven testing: status codes, response schema, and payload validation.
 */
const API_BASE = 'https://reqres.in/api';

test.describe('Users API', () => {
  test('GET single user returns expected schema and status', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/2`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.data).toMatchObject({
      id: 2,
      email: expect.stringContaining('@'),
      first_name: expect.any(String),
      last_name: expect.any(String),
    });
  });

  test('GET non-existent user returns 404', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/9999`);
    expect(response.status()).toBe(404);
  });

  test('POST creates a user and echoes submitted fields', async ({ request }) => {
    const payload = { name: 'Kevin Wijaya', job: 'QA Automation Engineer' };
    const response = await request.post(`${API_BASE}/users`, { data: payload });
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body.id).toBeDefined();
    expect(body.createdAt).toBeDefined();
  });

  test('PUT updates a user and returns updated timestamp', async ({ request }) => {
    const response = await request.put(`${API_BASE}/users/2`, {
      data: { name: 'Kevin Wijaya', job: 'Senior QA Automation Engineer' },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.job).toBe('Senior QA Automation Engineer');
    expect(body.updatedAt).toBeDefined();
  });
});

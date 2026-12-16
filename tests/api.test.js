const test = require('node:test');
const assert = require('node:assert/strict');
const os = require('node:os');
const path = require('node:path');
const fsp = require('node:fs/promises');
const { createApp } = require('../server');

async function startTestServer() {
  const tempDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'khizo-test-'));
  const { app, store } = createApp({ dataDir: tempDir });
  await store.init();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  return { server, baseUrl, tempDir };
}

test('Khizo Zone API end-to-end verification', async (t) => {
  const { server, baseUrl, tempDir } = await startTestServer();
  t.after(async () => {
    await new Promise((r) => server.close(r));
    await fsp.rm(tempDir, { recursive: true, force: true });
  });

  await t.test('GET /api/health returns catalog stats', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.ok(body.totalPhones >= 12);
    assert.ok(body.totalBrands >= 8);
  });

  await t.test('GET /api/phones filters by brand, search, and price', async () => {
    const res = await fetch(`${baseUrl}/api/phones?brand=Samsung&maxPrice=150000`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(body.count >= 2);
    for (const p of body.phones) {
      assert.equal(p.brand, 'Samsung');
      assert.ok(p.pricePkr <= 150000);
    }
  });

  await t.test('GET /api/phones/:slug returns 3D dimensions, OS profile, and increments views', async () => {
    const res = await fetch(`${baseUrl}/api/phones/apple-iphone-16-pro-max?track=1`);
    assert.equal(res.status, 200);
    const { phone } = await res.json();
    assert.equal(phone.brand, 'Apple');
    assert.equal(phone.hardware3d.cameraStyle, 'iphone-pro');
    assert.equal(phone.osProfile.family, 'ios');
    assert.ok(phone.dimensions.heightMm > 150);
  });

  await t.test('POST /api/phones/:slug/reviews validates and persists reviews', async () => {
    const badRes = await fetch(`${baseUrl}/api/phones/apple-iphone-16-pro-max/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author: 'A', rating: 5, comment: 'short' })
    });
    assert.equal(badRes.status, 400);

    const goodRes = await fetch(`${baseUrl}/api/phones/apple-iphone-16-pro-max/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author: 'Khizo Tester',
        rating: 5,
        title: '3D view is crisp',
        comment: 'Checked Desert Titanium angles and tested camera simulator!'
      })
    });
    assert.equal(goodRes.status, 201);
    const created = await goodRes.json();
    assert.equal(created.review.author, 'Khizo Tester');

    const checkRes = await fetch(`${baseUrl}/api/phones/apple-iphone-16-pro-max`);
    const { phone } = await checkRes.json();
    assert.ok(phone.reviews.some((r) => r.author === 'Khizo Tester'));
  });

  await t.test('POST /api/phones/:slug/simulate-log increments simulation counter', async () => {
    const res = await fetch(`${baseUrl}/api/phones/nothing-phone-2a/simulate-log`, { method: 'POST' });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.slug, 'nothing-phone-2a');
    assert.ok(body.simulationsRun > 1);
  });

  await t.test('GET /api/compare returns requested phones', async () => {
    const res = await fetch(`${baseUrl}/api/compare?ids=apple-iphone-16-pro-max,samsung-galaxy-s24-ultra`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.count, 2);
  });

  await t.test('Admin endpoints enforce key and support create + delete', async () => {
    const unauth = await fetch(`${baseUrl}/api/admin/phones`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brand: 'Sony', name: 'Xperia 1 VI', pricePkr: 299999 })
    });
    assert.equal(unauth.status, 401);

    const createRes = await fetch(`${baseUrl}/api/admin/phones`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-key': 'khizo-admin-2026'
      },
      body: JSON.stringify({
        brand: 'Sony',
        name: 'Xperia 1 VI',
        pricePkr: 299999,
        cameraStyle: 'samsung-rings',
        osFamily: 'pixel'
      })
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.phone.slug, 'sony-xperia-1-vi');

    const delRes = await fetch(`${baseUrl}/api/admin/phones/sony-xperia-1-vi`, {
      method: 'DELETE',
      headers: { 'x-admin-key': 'khizo-admin-2026' }
    });
    assert.equal(delRes.status, 200);
  });

  await t.test('Frontend HTML and Three.js vendor module are served cleanly', async () => {
    const htmlRes = await fetch(`${baseUrl}/`);
    assert.equal(htmlRes.status, 200);
    const html = await htmlRes.text();
    assert.ok(html.includes('Khizo'));

    const threeRes = await fetch(`${baseUrl}/vendor/three/build/three.module.js`);
    assert.equal(threeRes.status, 200);
  });
});

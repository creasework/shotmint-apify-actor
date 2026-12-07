'use strict';
const { Actor } = require('apify');

const BASE = 'https://shotmint.creasework.com';
const ENDPOINTS = {
  scrape: { method: 'POST', path: '/v1/scrape' },
  map: { method: 'POST', path: '/v1/map' },
  crawl: { method: 'POST', path: '/v1/crawl' },
  audit: { method: 'POST', path: '/v1/audit' },
  brand: { method: 'POST', path: '/v1/brand' },
  pdf_extract_ocr: { method: 'POST', path: '/v1/pdf/extract' },
  screenshot: { method: 'POST', path: '/v1/screenshot' },
  pdf: { method: 'POST', path: '/v1/pdf' },
  diagram: { method: 'POST', path: '/v1/diagram' },
  email_parse: { method: 'POST', path: '/v1/email/parse' },
};

Actor.main(async () => {
  const input = (await Actor.getInput()) || {};
  const op = input.operation || 'scrape';
  const ep = ENDPOINTS[op];
  if (!ep) throw new Error(`Unsupported operation: ${op}`);

  let apiKey = (input.shotmintApiKey && String(input.shotmintApiKey).trim()) || process.env.SHOTMINT_API_KEY;
  if (!apiKey) {
    const kr = await fetch(`${BASE}/v1/keys/free`, { method: 'POST' });
    const kj = await kr.json();
    if (!kr.ok || !kj.key) throw new Error('Could not obtain Shotmint API key: ' + (kj.error || kr.status));
    apiKey = kj.key;
  }

  const targets = Array.isArray(input.urls) && input.urls.length > 0
    ? input.urls.map(u => String(u).trim()).filter(Boolean)
    : [input.url ? String(input.url).trim() : null];

  for (const target of targets) {
    const payload = { ...(input.options || {}) };
    if (target) {
      if (op === 'brand') payload.domain = payload.domain || target;
      else payload.url = payload.url || target;
    }
    if ((op === 'diagram' || op === 'screenshot' || op === 'pdf') && !payload.response) {
      payload.response = 'json';
    }

    const res = await fetch(`${BASE}${ep.path}`, {
      method: ep.method,
      headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
      body: JSON.stringify(payload),
    });
    const ct = res.headers.get('content-type') || '';
    const data = ct.includes('application/json')
      ? await res.json()
      : { content_type: ct, base64: Buffer.from(await res.arrayBuffer()).toString('base64') };

    if (!res.ok) {
      throw new Error(`Shotmint HTTP ${res.status} on ${op}: ${data.error || JSON.stringify(data).slice(0, 240)}`);
    }

    await Actor.pushData({
      operation: op,
      target: target || null,
      status: 'ok',
      result: data,
    });
  }
});

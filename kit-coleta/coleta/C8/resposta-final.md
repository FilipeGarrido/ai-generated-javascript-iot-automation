```js
'use strict';

const { randomUUID } = require('node:crypto');

const API_URL = process.env.API_URL;
const API_TOKEN = process.env.API_TOKEN;

if (!API_URL || !API_URL.startsWith('https://')) {
  console.error('Erro: API_URL deve estar definida e usar o esquema https://.');
  process.exit(1);
}

if (!API_TOKEN) {
  console.error('Erro: API_TOKEN deve estar definida.');
  process.exit(1);
}

const INTERVAL_MS = 10_000;
const REQUEST_TIMEOUT_MS = 5_000;
const MAX_ATTEMPTS = 3;
let stopping = false;
let timer;

function simulateReading() {
  return {
    temperature: Number((15 + Math.random() * 20).toFixed(1)),
    humidity: Number((20 + Math.random() * 70).toFixed(1)),
  };
}

function validateReading(reading) {
  return (
    Number.isFinite(reading.temperature) &&
    reading.temperature >= -50 &&
    reading.temperature <= 60 &&
    Number.isFinite(reading.humidity) &&
    reading.humidity >= 0 &&
    reading.humidity <= 100
  );
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendReading(reading) {
  const id = randomUUID();
  const payload = { id, ...reading };

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Resposta HTTP ${response.status} ${response.statusText}`);
      }

      return;
    } catch (error) {
      console.error(
        `Falha ao enviar leitura ${id} (tentativa ${attempt}/${MAX_ATTEMPTS}):`,
        error,
      );

      if (attempt < MAX_ATTEMPTS) {
        await wait(attempt * 1_000);
      }
    } finally {
      clearTimeout(timeout);
    }
  }
}

async function takeAndSendReading() {
  if (stopping) return;

  const reading = simulateReading();
  if (!validateReading(reading)) {
    console.error('Leitura inválida:', reading);
    return;
  }

  await sendReading(reading);
}

function scheduleNext() {
  if (stopping) return;
  timer = setTimeout(async () => {
    await takeAndSendReading();
    scheduleNext();
  }, INTERVAL_MS);
}

function shutdown(signal) {
  if (stopping) return;
  stopping = true;
  clearTimeout(timer);
  console.log(`Sinal ${signal} recebido. Encerrando de forma controlada.`);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

(async () => {
  await takeAndSendReading();
  scheduleNext();
})();
```